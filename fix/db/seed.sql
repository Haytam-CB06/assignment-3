INSERT INTO locations (name, neighborhood)
VALUES
  ('River Studio', 'Riverside'),
  ('North Hall', 'North Quarter')
ON CONFLICT (name) DO UPDATE
SET neighborhood = EXCLUDED.neighborhood;

INSERT INTO instructors (name, language)
VALUES
  ('Maya Chen', 'English'),
  ('Camille Laurent', 'French')
ON CONFLICT (name) DO UPDATE
SET language = EXCLUDED.language;

INSERT INTO sessions (
  title, sport, location_id, instructor_id, starts_at,
  duration_minutes, capacity, seats_available
)
SELECT
  seed.title,
  seed.sport,
  locations.id,
  instructors.id,
  seed.starts_at::timestamptz,
  seed.duration_minutes,
  seed.capacity,
  seed.seats_available
FROM (VALUES
  ('Steady Start', 'Yoga', 'River Studio', 'Maya Chen', '2026-12-16 17:30:00+02', 45, 12, 8),
  ('Everyday Strength', 'Strength', 'North Hall', 'Camille Laurent', '2026-12-16 18:15:00+02', 60, 10, 4),
  ('Move With Ease', 'Pilates', 'River Studio', 'Camille Laurent', '2026-12-17 09:00:00+02', 50, 10, 6),
  ('A Quiet Hour', 'Yoga', 'North Hall', 'Maya Chen', '2026-12-17 12:00:00+02', 60, 12, 9)
) AS seed(title, sport, location_name, instructor_name, starts_at, duration_minutes, capacity, seats_available)
JOIN locations ON locations.name = seed.location_name
JOIN instructors ON instructors.name = seed.instructor_name
ON CONFLICT (title) DO UPDATE SET
  sport = EXCLUDED.sport,
  location_id = EXCLUDED.location_id,
  instructor_id = EXCLUDED.instructor_id,
  starts_at = EXCLUDED.starts_at,
  duration_minutes = EXCLUDED.duration_minutes,
  capacity = EXCLUDED.capacity,
  seats_available = EXCLUDED.seats_available;
