import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import {
  createSessionSchema,
  listSessionsQuerySchema,
  validationFields,
} from '../lib/validation/sessions.js';
import {
  SessionConflictError,
  SessionReferenceError,
  SessionRuleError,
} from '../lib/errors.js';
import {
  createSession,
  getSessionOptions,
  listSessions,
} from '../lib/repositories/session-repository.js';
import { checkDatabaseConnection } from '../lib/repositories/health-repository.js';
import { closeDatabase } from '../db/client.js';

const port = Number(process.env.PORT ?? 3001);
const bodyLimit = 16 * 1024;

function sendJson(response, status, body) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  response.end(JSON.stringify(body));
}

function sendError(response, status, code, message, fields) {
  sendJson(response, status, {
    error: {
      code,
      message,
      ...(fields ? { fields } : {}),
    },
  });
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > bodyLimit) {
      const error = new Error('Request body is too large.');
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.status = 400;
    throw error;
  }
}

async function handleRequest(request, response) {
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? '127.0.0.1'}`);

  if (url.pathname === '/api/health' && request.method === 'GET') {
    await checkDatabaseConnection();
    sendJson(response, 200, { status: 'ok' });
    return;
  }

  if (url.pathname === '/api/options' && request.method === 'GET') {
    sendJson(response, 200, await getSessionOptions());
    return;
  }

  if (url.pathname === '/api/sessions' && request.method === 'GET') {
    const query = Object.fromEntries(
      [...url.searchParams.entries()].filter(([, value]) => value !== ''),
    );
    const parsed = listSessionsQuerySchema.safeParse(query);
    if (!parsed.success) {
      sendError(response, 400, 'VALIDATION_ERROR', 'Check the page and filter values.', validationFields(parsed.error));
      return;
    }
    sendJson(response, 200, await listSessions(parsed.data));
    return;
  }

  if (url.pathname === '/api/sessions' && request.method === 'POST') {
    const body = await readJson(request);
    const parsed = createSessionSchema.safeParse(body);
    if (!parsed.success) {
      sendError(response, 400, 'VALIDATION_ERROR', 'Check the session details and try again.', validationFields(parsed.error));
      return;
    }
    sendJson(response, 201, { item: await createSession(parsed.data) });
    return;
  }

  if (url.pathname.startsWith('/api/')) {
    sendError(response, 404, 'NOT_FOUND', 'That API route does not exist.');
    return;
  }

  sendError(response, 404, 'NOT_FOUND', 'That page does not exist.');
}

const server = createServer((request, response) => {
  const requestId = randomUUID();
  handleRequest(request, response).catch((error) => {
    if (error.status === 400) {
      sendError(response, 400, 'INVALID_JSON', error.message);
      return;
    }
    if (error.status === 413) {
      sendError(response, 413, 'BODY_TOO_LARGE', 'The request is too large.');
      return;
    }
    if (error instanceof SessionConflictError) {
      sendError(response, 409, 'SESSION_CONFLICT', error.message);
      return;
    }
    if (error instanceof SessionReferenceError) {
      sendError(response, 400, 'INVALID_REFERENCE', error.message);
      return;
    }
    if (error instanceof SessionRuleError) {
      sendError(response, 400, 'BUSINESS_RULE', error.message);
      return;
    }

    console.error('API request failed', requestId, error?.code ?? error?.name ?? 'unknown');
    sendError(response, 500, 'INTERNAL_ERROR', 'The request could not be completed. Try again.');
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Open Sessions API listening at http://127.0.0.1:${port}`);
});

async function shutdown() {
  server.close();
  await closeDatabase();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
