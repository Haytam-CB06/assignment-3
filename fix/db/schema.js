import { sql } from 'drizzle-orm';
import {
  check,
  index,
  integer,
  pgTable,
  serial,
  timestamp,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/pg-core';

export const locations = pgTable('locations', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull().unique(),
  neighborhood: varchar('neighborhood', { length: 120 }).notNull(),
});

export const instructors = pgTable('instructors', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull().unique(),
  language: varchar('language', { length: 40 }).notNull(),
}, (table) => [
  index('instructors_language_idx').on(table.language),
]);

export const sessions = pgTable('sessions', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 80 }).notNull(),
  sport: varchar('sport', { length: 32 }).notNull(),
  locationId: integer('location_id').notNull().references(() => locations.id, { onDelete: 'restrict' }),
  instructorId: integer('instructor_id').notNull().references(() => instructors.id, { onDelete: 'restrict' }),
  startsAt: timestamp('starts_at', { withTimezone: true, mode: 'date' }).notNull(),
  durationMinutes: integer('duration_minutes').notNull(),
  capacity: integer('capacity').notNull(),
  seatsAvailable: integer('seats_available').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
}, (table) => [
  check('sessions_sport_allowed', sql`${table.sport} in ('Yoga', 'Pilates', 'Strength')`),
  check('sessions_duration_positive', sql`${table.durationMinutes} > 0`),
  check('sessions_capacity_positive', sql`${table.capacity} > 0`),
  check('sessions_seats_within_capacity', sql`${table.seatsAvailable} >= 0 and ${table.seatsAvailable} <= ${table.capacity}`),
  uniqueIndex('sessions_title_unique').on(table.title),
  index('sessions_sport_starts_at_idx').on(table.sport, table.startsAt, table.id),
  index('sessions_location_starts_at_idx').on(table.locationId, table.startsAt, table.id),
]);
