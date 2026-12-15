# Six-minute speaker script

**Total:** 6:00, following the assignment's seven-slide timing. Plan a separate 2:00 for questions.

## Slide 1 — Project snapshot | 0:00–0:30

Open Sessions is a local demo for finding group fitness sessions by name, sport, location, or instructor language. Visitors can create a session, then find it after refresh. React and Vite call a Node API backed by PostgreSQL. All records are fictional. The app is not connected to Coacheey, Eversports, accounts, or bookings.

## Slide 2 — Architecture | 0:30–1:30

Follow a request from left to right. React calls same-origin `/api`; Vite proxies it to Node in development. The route checks query and create input with Zod, then calls `session-repository`. The repository owns joins, filters, counts, inserts, SQL pagination, and safe mapping of known constraint errors. Drizzle and `pg` connect to PostgreSQL. A separate health repository checks the database. The UI never imports the ORM client. This keeps the page focused on interaction and makes data access testable.

## Slide 3 — Data model | 1:30–2:30

Three domain tables separate reusable facts. A location can host many sessions; an instructor can teach many. Each session references one of each. PostgreSQL enforces the foreign keys, sport allowlist, positive duration and capacity, unique titles, and available seats from zero to capacity. A migration ledger tracks schema changes. The seed upserts the same fictional rows, so repeat runs do not duplicate them.

## Slide 4 — Live demonstration | 2:30–4:30

Starting with four seeded rows, I’ll add a future Pilates session. The API validates the POST, then the repository inserts it. I filter to its title, refresh, and search again. The record remains because the page reloads from PostgreSQL. I’ll clear filters and move to page two; SQL count and `LIMIT`/`OFFSET` produce a different page. I’ll finish with a duplicate title to show the safe conflict message. Browser validation also rejects seats above capacity. Slide one’s screenshot is historical; today’s final-build create and refresh were checked separately.

## Slide 5 — A bug fixed | 4:30–5:00

Week 7 B5 found empty accessible names on the location, sport, and language filters. Scope was those controls, not the whole site. Cause was visible labels without links to control IDs. Matching `htmlFor` and `id` fixed the local demo. The browser exposed the names, and label clicks focused each control.

## Slide 6 — Technical decision | 5:00–5:30

I chose PostgreSQL with Drizzle over browser storage. Setup takes longer, but joins, constraints, migrations, SQL pagination, and refresh persistence are real and testable. The repository keeps queries out of the page. This build has no login or booking flow and does not reserve seats.

## Slide 7 — Three next tasks | 5:30–6:00

Three tasks remain. First, repeat the Docker clean start when the Linux engine is available. Second, deploy to shared PostgreSQL and add authentication with atomic seat reservation. Third, broaden API and accessibility checks, record and rehearse the one-minute backup, then submit the branch and PDF. AI assistance is disclosed; I will follow course rules and defend the code.

## Defense preparation

Use [`qa-preparation.md`](../qa-preparation.md) for concise source-linked answers. Rehearse the 2:00 interaction from [`../demo-script.md`](../demo-script.md). The one-minute backup recording is not included in this package and remains a manual task.

## Sources

- Assignment 3 Project Progress Presentation, pages 2–4.
- `fix/server/index.js`, `fix/lib/validation/sessions.js`, `fix/lib/repositories/session-repository.js`, and `fix/lib/repositories/health-repository.js`.
- `fix/db/schema.js`, `fix/db/migrations/001_initial_schema.sql`, and `fix/db/seed.sql`.
- `docs/bugs.md` and `fix/verification/verification.md` for the historical Week 7 accessibility finding and local-demo evidence.
