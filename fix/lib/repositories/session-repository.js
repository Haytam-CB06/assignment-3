import { and, asc, count, eq, ilike } from 'drizzle-orm';
import { db } from '../../db/client.js';
import { instructors, locations, sessions } from '../../db/schema.js';
import {
  SessionConflictError,
  SessionReferenceError,
  SessionRuleError,
} from '../errors.js';

function filtersWhere(filters) {
  const conditions = [];
  if (filters.sport) conditions.push(eq(sessions.sport, filters.sport));
  if (filters.language) conditions.push(eq(instructors.language, filters.language));
  if (filters.locationId) conditions.push(eq(locations.id, filters.locationId));
  if (filters.query) conditions.push(ilike(sessions.title, `%${filters.query}%`));
  return conditions.length ? and(...conditions) : undefined;
}

function joinedSessions() {
  return db.select({
    id: sessions.id,
    title: sessions.title,
    sport: sessions.sport,
    locationId: locations.id,
    location: locations.name,
    neighborhood: locations.neighborhood,
    instructorId: instructors.id,
    instructor: instructors.name,
    language: instructors.language,
    startsAt: sessions.startsAt,
    durationMinutes: sessions.durationMinutes,
    capacity: sessions.capacity,
    seatsAvailable: sessions.seatsAvailable,
  }).from(sessions)
    .innerJoin(locations, eq(sessions.locationId, locations.id))
    .innerJoin(instructors, eq(sessions.instructorId, instructors.id));
}

export async function listSessions({ page, pageSize, ...filters }) {
  const where = filtersWhere(filters);
  const rowsQuery = joinedSessions();
  const totalQuery = db.select({ total: count() }).from(sessions)
    .innerJoin(locations, eq(sessions.locationId, locations.id))
    .innerJoin(instructors, eq(sessions.instructorId, instructors.id));

  let filteredRows = rowsQuery;
  let filteredTotal = totalQuery;
  if (where) {
    filteredRows = filteredRows.where(where);
    filteredTotal = filteredTotal.where(where);
  }

  const totals = await filteredTotal;
  const totalItems = Number(totals[0]?.total ?? 0);
  const totalPages = Math.ceil(totalItems / pageSize);
  const effectivePage = totalPages === 0 ? 1 : Math.min(page, totalPages);
  const items = await filteredRows.orderBy(asc(sessions.startsAt), asc(sessions.id))
    .limit(pageSize)
    .offset((effectivePage - 1) * pageSize);

  return {
    items,
    page: effectivePage,
    pageSize,
    totalItems,
    totalPages,
  };
}

export async function getSessionOptions() {
  const [availableLocations, availableInstructors] = await Promise.all([
    db.select({ id: locations.id, name: locations.name })
      .from(locations)
      .orderBy(asc(locations.name)),
    db.select({ id: instructors.id, name: instructors.name, language: instructors.language })
      .from(instructors)
      .orderBy(asc(instructors.name)),
  ]);

  return {
    locations: availableLocations,
    instructors: availableInstructors,
    languages: [...new Set(availableInstructors.map(({ language }) => language))].sort(),
  };
}

function mapConstraintError(error) {
  const databaseError = error?.cause ?? error;
  if (databaseError?.code === '23505') throw new SessionConflictError();
  if (databaseError?.code === '23503') throw new SessionReferenceError();
  if (databaseError?.code === '23514') throw new SessionRuleError();
  throw error;
}

export async function createSession(input) {
  try {
    const [created] = await db.insert(sessions).values({
      ...input,
      startsAt: new Date(input.startsAt),
    }).returning({ id: sessions.id });

    const [session] = await joinedSessions().where(eq(sessions.id, created.id));
    return session;
  } catch (error) {
    mapConstraintError(error);
  }
}
