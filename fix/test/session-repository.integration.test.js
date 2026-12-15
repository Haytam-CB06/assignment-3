import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
let repository;
let errors;
let dbClient;
let schema;
let healthRepository;

if (testDatabaseUrl) {
  const databaseName = new URL(testDatabaseUrl).pathname.slice(1);
  if (databaseName !== 'open_sessions_test') {
    throw new Error('Integration tests only accept the isolated open_sessions_test database.');
  }
  process.env.DATABASE_URL = testDatabaseUrl;
  [repository, errors, dbClient, schema, healthRepository] = await Promise.all([
    import('../lib/repositories/session-repository.js'),
    import('../lib/errors.js'),
    import('../db/client.js'),
    import('../db/schema.js'),
    import('../lib/repositories/health-repository.js'),
  ]);
}

after(async () => {
  if (dbClient?.pool) await dbClient.pool.end();
});

test('repository creates a session, lists database pages, and clamps a stale page', {
  skip: !testDatabaseUrl,
}, async () => {
  const options = await repository.getSessionOptions();
  assert.ok(options.locations.length > 0, 'seed the isolated database before this test');
  assert.ok(options.instructors.length > 0, 'seed the isolated database before this test');

  const title = 'Repository test ' + randomUUID().slice(0, 8);
  const session = await repository.createSession({
    title,
    sport: 'Yoga',
    locationId: options.locations[0].id,
    instructorId: options.instructors[0].id,
    startsAt: '2026-12-19T10:00:00.000Z',
    durationMinutes: 45,
    capacity: 12,
    seatsAvailable: 8,
  });

  try {
    assert.equal(session.title, title);
    assert.equal(session.locationId, options.locations[0].id);
    const firstPage = await repository.listSessions({ page: 1, pageSize: 2 });
    assert.equal(firstPage.items.length, 2);
    assert.ok(firstPage.totalItems >= 5);
    assert.ok(firstPage.totalPages >= 3);

    const stalePage = await repository.listSessions({ page: 999, pageSize: 2 });
    assert.equal(stalePage.page, stalePage.totalPages);
    assert.equal(stalePage.items.length, Math.min(
      stalePage.pageSize,
      stalePage.totalItems - ((stalePage.page - 1) * stalePage.pageSize),
    ));
  } finally {
    await dbClient.db.delete(schema.sessions).where(
      eq(schema.sessions.id, session.id),
    );
  }
});

test('repository maps duplicate session names to a safe conflict', {
  skip: !testDatabaseUrl,
}, async () => {
  const options = await repository.getSessionOptions();
  const title = 'Duplicate test ' + randomUUID().slice(0, 8);
  const input = {
    title,
    sport: 'Pilates',
    locationId: options.locations[0].id,
    instructorId: options.instructors[0].id,
    startsAt: '2026-12-19T11:00:00.000Z',
    durationMinutes: 50,
    capacity: 10,
    seatsAvailable: 7,
  };
  const created = await repository.createSession(input);
  try {
    await assert.rejects(repository.createSession(input), errors.SessionConflictError);
  } finally {
    await dbClient.db.delete(schema.sessions).where(
      eq(schema.sessions.id, created.id),
    );
  }
});

test('health repository confirms database connectivity', {
  skip: !testDatabaseUrl,
}, async () => {
  assert.equal(await healthRepository.checkDatabaseConnection(), true);
});
