import { sql } from 'drizzle-orm';
import { db } from '../../db/client.js';

export async function checkDatabaseConnection() {
  await db.execute(sql`select 1`);
  return true;
}
