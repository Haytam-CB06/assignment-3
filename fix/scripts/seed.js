import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

try {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');
  const seedSql = await readFile(join(root, 'db', 'seed.sql'), 'utf8');
  await pool.query(seedSql);
  console.log('Seed data applied. Re-running the seed updates the same four sessions.');
} finally {
  await pool.end();
}
