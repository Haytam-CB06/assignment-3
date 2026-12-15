# Open Sessions

Open Sessions is a small class project demo for accessible group-session discovery. It keeps the original React and Vite interface, then adds a PostgreSQL-backed create and search flow. All sample instructors, locations and sessions are fictional. The app does not connect to Coacheey, Eversports, accounts or bookings.

## What it demonstrates

- Clear labels and keyboard-operable filters
- Creating a session through a server API
- Server-side Zod validation and safe error responses
- A repository layer backed by Drizzle ORM and PostgreSQL
- Database-side filtering, counting and pagination
- Persistence after browser refresh
- A repeatable seed and numbered migration

## Data flow

The UI in fix/src calls the HTTP API in fix/server. The API validates requests with fix/lib/validation/sessions.js, then calls fix/lib/repositories/session-repository.js. The repository uses Drizzle through fix/db/client.js. PostgreSQL stores locations, instructors and sessions.

UI code does not import the ORM or database client. The repository owns database reads and writes. The API returns one safe error shape:

    { "error": { "code": "...", "message": "...", "fields": {} } }

## Requirements

- Node.js 22.17 or later
- Docker Desktop with the Linux engine running

The runtime dependencies are pinned in package.json and package-lock.json: React, Vite, Drizzle ORM, node-postgres and Zod.

## Configure and start

Open PowerShell in this folder:

~~~powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
docker compose up -d --wait postgres
npm run migrate
npm run seed
~~~

To check that the seed does not add duplicates, run npm run seed again. The Docker named volume preserves records after a container restart.

Open two more PowerShell terminals in this folder. Run the API in one:

~~~powershell
npm run api
~~~

Run the interface in the other:

~~~powershell
npm run dev
~~~

Open the localhost URL printed by Vite. The Vite server binds to 127.0.0.1 and proxies /api to the API at 127.0.0.1:3001.

To stop the database without deleting saved demo data:

~~~powershell
docker compose down
~~~

## Database

The numbered initial migration creates three related domain tables:

- locations stores a session venue and neighborhood.
- instructors stores a name and the language they teach in.
- sessions references one location and one instructor.

The database enforces unique names, valid sports, positive capacity and duration, and seats_available <= capacity. The seat constraint prevents a session from advertising more available seats than its total capacity. Indexes support sport, location and language filters and start-time ordering.

The migration runner records applied filenames in schema_migrations. The repeatable seed upserts the same four sample sessions, two locations and two instructors.

## Tests and build

Unit validation tests use Node's built-in test runner:

~~~powershell
npm test
~~~

Repository integration tests require a separate disposable database. Run them only against open_sessions_test:

~~~powershell
docker compose -p open-sessions-test -f docker-compose.test.yml up -d --wait
$env:TEST_DATABASE_URL = 'postgresql://open_sessions:open_sessions_test_local@127.0.0.1:5433/open_sessions_test'
$env:DATABASE_URL = $env:TEST_DATABASE_URL
npm run migrate
npm run seed
npm run seed
npm test
Remove-Item Env:TEST_DATABASE_URL
Remove-Item Env:DATABASE_URL
docker compose -p open-sessions-test -f docker-compose.test.yml down -v
~~~

The last command removes only the isolated test database volume. Never use it with the normal demo compose project. Build the interface with:

~~~powershell
npm run build
~~~

## Two-minute demonstration

1. Open the existing session list.
2. Add a valid session.
3. Show the new session in the filtered list.
4. Refresh the browser and show that the saved record remains.
5. Clear filters and use Next to show database pagination.
6. If time remains, submit a duplicate title and show the safe conflict message.

The timed steps and recovery instructions are in docs/demo-script.md. Architecture and data model diagrams are in docs/assignment-3/.

## Sources and assistance

Implementation references:

- [Drizzle PostgreSQL setup](https://orm.drizzle.team/docs/get-started/postgresql-new)
- [Drizzle schema declaration](https://orm.drizzle.team/docs/sql-schema-declaration)
- [Zod parsing and validation](https://zod.dev/basics)
- [Node.js test runner](https://nodejs.org/api/test.html)

AI assisted this implementation and its initial local verification. Review and revise the code before submitting. Disclose assistance as the course requires. Only describe a check as passed after you or the instructor can reproduce it from the documented commands.
