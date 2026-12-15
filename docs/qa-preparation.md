# Instructor Q&A preparation

1. **Why did you choose this schema?** A session has one venue and one instructor, and each can be reused by many sessions. The foreign keys avoid repeating venue and instructor details on each session. See `fix/db/schema.js`.

2. **Why do the domain tables use serial primary keys?** The small demo uses stable numeric surrogate keys for joins; names remain readable attributes and can change without changing references. The migration ledger uses its filename as the key. See `fix/db/migrations/001_initial_schema.sql`.

3. **What happens when a required input is empty?** The browser marks required fields, and the API parses the request with Zod. Invalid input returns HTTP 400 with `VALIDATION_ERROR` and field messages. See `fix/src/main.jsx`, `fix/lib/validation/sessions.js`, and `fix/server/index.js`.

4. **Where is a database query implemented?** In `fix/lib/repositories/session-repository.js`. The UI does not import Drizzle.

5. **Why use a repository?** It keeps joins, filters, counts, inserts, and database error mapping out of the HTTP handler and UI. That makes the persistence rules easier to review and test.

6. **Why use Zod?** It checks untrusted JSON at runtime, gives the server one schema for the allowed sports and numeric ranges, and produces field-level feedback. TypeScript types alone would not validate HTTP input. See `fix/lib/validation/sessions.js`.

7. **How does pagination work?** The repository counts matching joined rows, clamps a stale page to the last page, then applies SQL `LIMIT` and `OFFSET`. The client requests each page from the API. See `fix/lib/repositories/session-repository.js` and `fix/server/index.js`.

8. **What happens for an empty result?** The repository returns an empty `items` list with `page: 1` and `totalPages: 0`; the UI shows a recovery message and a “Show all sessions” button.

9. **How do migrations differ from seeding?** Migrations evolve the schema and record applied filenames in `schema_migrations`; the seed inserts or updates known fictional rows. See `fix/scripts/migrate.js` and `fix/db/seed.sql`.

10. **How do you handle database errors?** Known unique, foreign-key, and check violations map to safe conflict, reference, or business-rule messages. Unknown errors are logged by identifier and code; the API sends a generic 500 response. See `fix/lib/repositories/session-repository.js` and `fix/server/index.js`.

11. **How can you prove persistence?** Create a new row, refresh the browser, and search for it again. The row is loaded through the API from PostgreSQL. The repeatable-seed and live-refresh checks are recorded in `docs/assignment-3/FINAL_AUDIT.md`.

12. **What does the repository integration test verify?** It creates a real row, checks the joined fields, confirms two-item database pages and stale-page clamping, and checks duplicate-title mapping. It only runs when `TEST_DATABASE_URL` names the isolated `open_sessions_test` database. See `fix/test/session-repository.integration.test.js`.

13. **Why is `seats_available <= capacity` checked twice?** The Zod check gives immediate, field-specific feedback; the database check protects integrity for any writer that bypasses the API. See `fix/db/migrations/001_initial_schema.sql`.

14. **Why is there a unique session title?** The demo uses the title as its simple duplicate rule so a repeated submission is easy to explain and test. A production booking system would likely use a separate stable slug or allow repeated class names at different times.

15. **How do you keep database errors out of the browser?** `sendError` returns only a code, message, and optional field map. It never serializes the error object or its stack. See `fix/server/index.js`.

16. **Why did you keep the React/Vite application?** It was the working starting point, so adding the API, repository, ORM, and database preserved the existing discovery interface and its brand.

17. **What would you improve with one more week?** First deploy to a shared PostgreSQL environment and repeat the clean-start demo. Then add an atomic booking/seat update and authentication, and expand accessibility and API tests. The current app does not reserve seats or authenticate users.

18. **What was the accessibility bug?** The earlier B5 review recorded empty computed names for the three filters. The demo now associates each visible label with its control. The historical boundary and evidence are in `docs/bugs.md` and `fix/verification/verification.md`.

19. **Is this connected to Coacheey or Eversports?** No. It is a local class-project demo with fictional records. It does not connect to live accounts, bookings, or either service. See `fix/README.md`.

20. **What assistance did you use?** AI assisted with implementation, verification and presentation drafting. I reviewed the resulting materials and will disclose the assistance in the format required by the course. The implementation sources are listed in `fix/README.md`.
