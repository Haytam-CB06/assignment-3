CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  neighborhood VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS instructors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  language VARCHAR(40) NOT NULL
);

CREATE INDEX IF NOT EXISTS instructors_language_idx
  ON instructors (language);

CREATE TABLE IF NOT EXISTS sessions (
  id SERIAL PRIMARY KEY,
  title VARCHAR(80) NOT NULL,
  sport VARCHAR(32) NOT NULL,
  location_id INTEGER NOT NULL REFERENCES locations(id) ON DELETE RESTRICT,
  instructor_id INTEGER NOT NULL REFERENCES instructors(id) ON DELETE RESTRICT,
  starts_at TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  seats_available INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT sessions_title_unique UNIQUE (title),
  CONSTRAINT sessions_sport_allowed CHECK (sport IN ('Yoga', 'Pilates', 'Strength')),
  CONSTRAINT sessions_seats_within_capacity CHECK (seats_available >= 0 AND seats_available <= capacity)
);

CREATE INDEX IF NOT EXISTS sessions_sport_starts_at_idx
  ON sessions (sport, starts_at, id);

CREATE INDEX IF NOT EXISTS sessions_location_starts_at_idx
  ON sessions (location_id, starts_at, id);
