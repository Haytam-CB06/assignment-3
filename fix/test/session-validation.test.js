import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createSessionSchema,
  listSessionsQuerySchema,
  validationFields,
} from '../lib/validation/sessions.js';

const validSession = {
  title: 'Evening Flow',
  sport: 'Yoga',
  locationId: 1,
  instructorId: 1,
  startsAt: '2026-12-18T17:30:00.000Z',
  durationMinutes: 45,
  capacity: 12,
  seatsAvailable: 8,
};

test('accepts a valid session and normalizes its title', () => {
  const parsed = createSessionSchema.parse({ ...validSession, title: '  Evening Flow  ' });
  assert.equal(parsed.title, 'Evening Flow');
});

test('rejects seats that exceed capacity with a field-level error', () => {
  const parsed = createSessionSchema.safeParse({ ...validSession, seatsAvailable: 13 });
  assert.equal(parsed.success, false);
  assert.deepEqual(validationFields(parsed.error), {
    seatsAvailable: 'Available seats cannot exceed session capacity.',
  });
});

test('rejects non-numeric and out-of-range pagination parameters', () => {
  assert.equal(listSessionsQuerySchema.safeParse({ page: '0' }).success, false);
  assert.equal(listSessionsQuerySchema.safeParse({ page: 'not-a-number' }).success, false);
  assert.equal(listSessionsQuerySchema.safeParse({ pageSize: '50' }).success, false);
  assert.deepEqual(listSessionsQuerySchema.parse({}), { page: 1, pageSize: 2 });
});
