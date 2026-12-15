import { z } from 'zod';

export const sportValues = ['Yoga', 'Pilates', 'Strength'];

export const listSessionsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(12).default(2),
  sport: z.enum(sportValues).optional(),
  language: z.string().trim().min(1).max(40).optional(),
  locationId: z.coerce.number().int().positive().optional(),
  query: z.string().trim().max(80).optional(),
});

export const createSessionSchema = z.object({
  title: z.string().trim().min(2).max(80),
  sport: z.enum(sportValues),
  locationId: z.number().int().positive(),
  instructorId: z.number().int().positive(),
  startsAt: z.string().datetime({ offset: true }),
  durationMinutes: z.number().int().min(15).max(240),
  capacity: z.number().int().min(1).max(60),
  seatsAvailable: z.number().int().min(0).max(60),
}).refine((session) => session.seatsAvailable <= session.capacity, {
  message: 'Available seats cannot exceed session capacity.',
  path: ['seatsAvailable'],
});

export function validationFields(zodError) {
  return zodError.issues.reduce((fields, issue) => {
    const field = issue.path[0] ?? 'request';
    fields[field] ??= issue.message;
    return fields;
  }, {});
}
