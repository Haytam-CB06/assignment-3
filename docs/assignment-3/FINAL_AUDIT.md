# Assignment 3 — Final Audit and Quality Gate

**Audit date:** 15 December 2026
**Specification:** `Assignment 3 Project Progress Presentation (1).pdf`, pages 1–4
**Scope:** Local project copy at `outputs/fieldstudy-assignment3`; the source folder in Downloads was left untouched.

## Executive summary

The project now satisfies the **Challenge-tier artifact requirements**: PostgreSQL with Drizzle ORM, three related domain tables, numbered migration, repeatable seed, repository layer, database pagination, safe errors, repository tests, seven-slide deck, and preliminary design note. The application flow was verified in a real browser against a disposable PostgreSQL 18 database.

**Final compliance is 36/46 (78.3%).** The remaining gaps are environmental or require Haytham’s participation: Docker Desktop’s Linux engine did not start; the one-minute backup recording is absent; timed rehearsal and course-policy confirmation are unverified; and the updated local branch has not been pushed or submitted. The assignment PDF gives a deadline of **15 December 2026 at 16:00**.

The presentation PDF has seven pages, the required six-minute timing, and was rendered and visually inspected page by page. The editable PPTX is also available. The screenshot on slide 1 is a real historical local capture from 10 November, labelled as such. I inspected the final build in the browser, but the browser tool refused to save that current screenshot; no alternate export route was used.

### Readiness snapshot

- **Initial compliance:** 1/46 (2.2%) at baseline commit `cc8991c`, which had six commits and a working React/Vite interface but no Assignment 3 database, repository tests, design note, or progress deck.
- **Final compliance:** 36/46 (78.3%); partial, unverified, and failed rows do not count as passed.
- **Achieved tier:** Challenge artifacts complete; final submission is not ready.
- **Estimated rubric score:** 85/100. This estimates artifacts and verified work; it cannot guarantee the instructor’s grade or oral performance.
- **Critical / high-priority issues:** 0 critical; 3 high-priority items remain (Docker clean start, backup recording, course submission).

## Scope and scoring method

I re-read and rendered all four pages of the supplied PDF. It requires a six-minute live presentation plus two minutes for questions; the seven timed slides; a repository README, numbered migrations, repeatable `db/seed.sql`, `lib/repositories/`, ten meaningful commits, `docs/bugs.md`, and a slides PDF; Core, Stretch, and Challenge evidence; a clean setup; browser verification; and a one-minute backup recording. The matrix below has 46 applicable requirements. Type checking is not applicable because this is a JavaScript project with no TypeScript source or type-check script.

`PASS` means the required behavior or artifact has direct evidence. `PARTIAL` means some evidence exists but a blocker or action remains. `UNVERIFIED` means no current proof exists. `FAIL` means the requested item is absent. Only `PASS` counts toward the percentages.

The initial percentage uses the same 46-row checklist and the tracked baseline at `cc8991c`. The existing UI and accessibility evidence were useful progress, but they did not fully meet the database-backed Assignment 3 requirements. The only fully satisfied row at that baseline was that the repository URL existed.

## Requirement-by-requirement compliance matrix

| # | Requirement | PDF page / tier | Status | Evidence | Remaining action |
|---:|---|---|---|---|---|
| 1 | Deliver six minutes of presentation plus two minutes of Q&A | 2 / All | PARTIAL | `speaker-script.md` totals 6:00; `qa-preparation.md` has 20 answers | Haytham must present and answer questions |
| 2 | Use the seven-slide outline and exact per-slide timing; keep one main idea per slide | 2 / All | PASS | PDF pages 1–7 show 0:30, 1:00, 1:00, 2:00, 0:30, 0:30, 0:30 | None |
| 3 | Snapshot states what the app does, for whom, and includes an application screenshot | 2 / All | PARTIAL | PDF page 1 says the demo discovers fictional sessions; screenshot caption dates the real capture 10 Nov 2026 | Capture and replace with a final-build screenshot manually if desired |
| 4 | Architecture slide explains UI, routes, Zod, repository, ORM, and PostgreSQL | 2 / All | PASS | PDF page 2; `architecture.svg`; `fix/server/index.js`; `fix/lib/repositories/` | None |
| 5 | Data model slide shows keys, relationships, and an intentional constraint | 2 / All | PASS | PDF page 3; `data-model.svg`; `fix/db/schema.js`; migration SQL | None |
| 6 | Demo shows a database-backed feature from create through refresh | 2 / All | PASS | Browser created `Assignment 3 Audit Mobility`; refresh retained it; direct PostgreSQL query found 1 matching row and 5 total sessions | None for the verified local flow |
| 7 | Bug slide explains symptom, boundary, cause, and fix using the Week 7 method | 2 / All | PASS | PDF page 5; `docs/bugs.md` | None |
| 8 | Decision slide compares a choice, an alternative, and the reason | 2–3 / All, Stretch | PASS | PDF page 6 compares PostgreSQL + Drizzle with browser storage and states the tradeoff | None |
| 9 | Plan slide lists exactly three realistic next tasks | 2 / All | PASS | PDF page 7 lists three numbered tasks and calls them future work | None |
| 10 | README lets a new developer install, start the database, migrate, seed, and run the app | 3 / All | PASS | `fix/README.md` has PowerShell setup and run commands | Docker start remains host-blocked; see row 30 |
| 11 | Numbered database migrations exist and run | 3 / All | PASS | `fix/db/migrations/001_initial_schema.sql`; migration runner recorded first apply and second-run skip | Repeat on Docker PostgreSQL 17 when its engine is available |
| 12 | `db/seed.sql` can run again without unintended duplicate rows | 3 / All, Core | PASS | `fix/db/seed.sql`; two seed runs retained 2 locations, 2 instructors, 4 seeded sessions | None for disposable PostgreSQL 18 run |
| 13 | `lib/repositories/` contains genuine database implementations | 3 / All, Core | PASS | `fix/lib/repositories/session-repository.js` implements joins, filtering, counts, pagination, inserts, and error mapping; health query is separate | None |
| 14 | UI/pages do not import the ORM client directly | 3 / All | PASS | `fix/src/main.jsx` calls same-origin API routes; source scan found database imports only in server/repository layers | None |
| 15 | Git history has at least ten genuine, meaningful project commits | 3 / All | PASS | 11 total commits after five scoped audit commits; no backdating or history rewriting | Push the updated branch if the course expects the remote to contain this work |
| 16 | Short `docs/bugs.md` records a lab bug | 3 / All | PASS | `docs/bugs.md` documents the Week 7 label issue and the seats/capacity rule | None |
| 17 | Slides PDF is in the repository or attached to submission | 3 / All | PASS | `docs/assignment-3/assignment-3-progress.pdf` is a seven-page PDF | Attach through course workflow if required |
| 18 | Repository URL is available | 2 / All | PASS | Git remote `origin`: [fieldstudy-2303060049](https://github.com/Haytam-CB06/fieldstudy-2303060049.git) | Confirm the grader can access it |
| 19 | Updated Assignment 3 branch is published to the linked repository | Submission readiness | PARTIAL | Branch `assignment/field-study` has 11 local commits; no push occurred | Push after owner review; no push was authorized here |
| 20 | Core: PostgreSQL is genuinely used through an ORM and repository for at least two tables | 3 / Core | PASS | Drizzle `pg` client; `session-repository.js` joins `sessions`, `locations`, and `instructors`; PostgreSQL 18 connection verified | Docker PostgreSQL 17 path remains to be repeated |
| 21 | Core: seed data exists | 3 / Core | PASS | `fix/db/seed.sql` upserts fictional locations, instructors, and sessions | None |
| 22 | Core: one feature works end to end for create, list, refresh, and persistence | 3 / Core | PASS | Browser create/list/refresh plus direct query against disposable PostgreSQL 18 | None for local demo |
| 23 | Core: architecture and data model diagrams match the code | 3 / Core | PASS | `architecture.svg`, `data-model.svg`, schema, migration, routes, and repository were cross-checked | None |
| 24 | Stretch: at least three related tables have meaningful constraints | 3 / Stretch | PASS | `locations`, `instructors`, `sessions`; foreign keys, unique title, allowed sports, positive duration/capacity, and seat bounds | None |
| 25 | Stretch: pagination uses real database rows | 3 / Stretch | PASS | Repository applies SQL count, order, limit, and offset; browser page 2 showed a different pair | None |
| 26 | Stretch: shared error shape prevents raw database messages reaching the UI | 3 / Stretch | PASS | `sendError()` returns code/message/fields; known constraints map safely; unknown errors log an ID and return generic 500 | None |
| 27 | Challenge: automated test covers at least one repository function | 3 / Challenge | PASS | Three repository integration tests cover create/join/pagination/stale page, duplicate conflict, and health; six total tests passed in DB-backed run | Repeat full suite after Docker engine is available |
| 28 | Challenge: one-page design note includes problem, architecture, key decisions, and risks | 3 / Challenge | PASS | `docs/design-note.md`, 318 words, includes all four required parts | None |
| 29 | Clean dependency installation works from a fresh copy | Audit setup / All | PASS | `npm ci --no-audit` in isolated fresh copy installed 110 packages; exit 0 | None |
| 30 | Docker database starts from the documented clean setup | Audit setup / All | PARTIAL | `docker compose config --services` passed; `docker info` exited 1: `open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified.` | Start Docker Desktop’s Linux engine, then rerun `docker compose up -d --wait postgres` |
| 31 | Migration, initial seed, and second seed succeed | Audit setup / All | PASS | Disposable PostgreSQL 18: migration applied once, second run reported already applied; second seed left baseline counts unchanged | Repeat with Docker PostgreSQL 17 |
| 32 | Application starts and serves the real app | Audit setup / All | PASS | Final build opened at `http://127.0.0.1:5190/`, with API proxy and local PostgreSQL 18 | None for verified local run |
| 33 | Automated repository tests execute successfully | Audit setup / Challenge | PASS | Full DB-backed run: `npm test`, exit 0, 6 passed, 0 failed. A later clean run without `TEST_DATABASE_URL` passed 3 unit tests and skipped the 3 guarded integration tests | Rerun the six-test suite after Docker is available |
| 34 | Lint succeeds | Audit setup / All | PASS | `npm run lint`, exit 0 in clean isolated install | None |
| 35 | Production build succeeds | Audit setup / All | PASS | `npm run build`, exit 0; Vite 8.3.7 generated production assets | None |
| 36 | Browser create and refresh match the PostgreSQL record | Browser audit / All | PASS | Browser created `Assignment 3 Audit Mobility`; after refresh, read-only SQL returned 1 matching row, 5 total | None |
| 37 | Browser pagination changes database-backed results | Browser audit / Stretch | PASS | Page size 2; page 2 showed a different pair; repository uses SQL limit/offset | None |
| 38 | Invalid input and duplicate database conflict are understandable and safe | Browser audit / All | PASS | Capacity > 10 produced native field message; duplicate title returned “A session with this name already exists.” with no SQL text | None |
| 39 | Empty state recovers and browser console has no errors | Browser audit / Quality | PASS | Impossible filter showed “No matching sessions”; “Show all sessions” and Clear filters recovered; no console errors or warnings | None |
| 40 | Responsive behavior is verified on the final build | Browser audit / Quality | UNVERIFIED | Historical 390px capture exists from 10 Nov; final viewport override did not change browser width from 1280px | Recheck mobile width manually on final build |
| 41 | A current final-build browser screenshot is saved as evidence | Browser audit / Quality | PARTIAL | Current screen was visually inspected; browser policy rejected the attempted data-URL save, and no alternate export was used | Capture it manually if a current screenshot is required |
| 42 | Q&A answers match current source code | Prep / All | PASS | 20 answers in `docs/qa-preparation.md`; corrected primary-key and audit-path wording | None |
| 43 | One-minute backup recording exists and is playable | Prep / All | FAIL | `docs/demo-script.md` records that no backup recording is included | Record and play back a one-minute local create/list/refresh demo |
| 44 | Timed presentation was rehearsed twice out loud | Prep / All | UNVERIFIED | No rehearsal evidence exists in this audit | Haytham must rehearse twice with a timer |
| 45 | AI assistance follows the course’s specific integrity rules | Rules / All | UNVERIFIED | AI assistance is disclosed in README and slides; course-specific policy was not available for confirmation | Review course policy and disclose in its required format |
| 46 | Final repository/PDF submission is complete by the stated deadline | Submission / All | PARTIAL | PDF is ready and repository URL exists; updated branch remains local and no LMS submission was made | Push/attach as required and submit before 15 Dec 2026 16:00 |

## Deep technical inspection

**Data flow:** React/Vite calls `/api`; Node routes validate with Zod; routes call repositories; repositories use Drizzle and `pg`; PostgreSQL stores the rows. Health checks also use a repository. UI code has no ORM/database-client import.

**Data integrity:** the three domain tables have primary keys. Sessions have foreign keys to locations and instructors with restricted deletes. PostgreSQL enforces unique titles, allowed sports, positive duration and capacity, and `0 <= seats_available <= capacity`. The Drizzle schema and SQL migration agree. `schema_migrations` records numbered files separately from demo seed data.

**Pagination and errors:** the repository counts filtered joined rows, clamps stale pages, and applies SQL `LIMIT`/`OFFSET`. Zod runs on the server for query and create input. Known unique, foreign-key, and check violations become safe errors. The handler does not serialize database errors or stack traces.

**Tests:** the integration suite uses a guard that only accepts the isolated `open_sessions_test` database. Tests create and clean up their own rows. Validation tests check successful normalization, over-capacity errors, and invalid pagination. The six-test DB-backed run passed. The later clean install test run had no test DB and correctly skipped the three integration tests; that run is not represented as 6/6.

**Static/security scan:** no TODO/FIXME markers, browser-storage persistence, unimplemented runtime placeholders, or committed secret/key files were found in the Assignment 3 source. Fictional sample data is confined to the seed. `.env` is ignored; `.env.example` contains local sample values. The offline npm audit reported zero vulnerabilities; this is not a live registry audit. Type checking is not applicable because the codebase is JavaScript.

## Issues found and corrected

- Added PostgreSQL schema, numbered migration, repeatable seed, Docker Compose definitions, Drizzle client, repository layer, Zod validation, safe API routes, and health repository.
- Connected the React interface to the API; verified create, refresh, pagination, validation, duplicate handling, and empty-state recovery.
- Added repository integration and validation tests, lint configuration, and reproducible setup documentation.
- Added the architecture and ER diagrams, bug note, one-page design note, Q&A, demo instructions, six-minute speaker script, and seven-slide presentation.
- Added five meaningful commits. The resulting local history has 11 commits; no commit was backdated or rewritten.
- Fixed the exported PPTX’s linked screenshot by embedding the actual PNG. Re-exported through PowerPoint after Artifact Tool’s PDF renderer failed in this runtime; all seven final PDF pages were rendered and inspected.
- Shortened the database-constraint strip to avoid an orphaned wrapped word. Corrected the Q&A primary-key wording and audit-report filename.

## Remaining issues by priority

| Priority | Issue | Can it be resolved? |
|---|---|---|
| Critical | None found in the verified code path | — |
| High | Docker Desktop Linux engine cannot start on this host; clean Compose startup and PostgreSQL 17 reproduction remain unverified | Yes, on a working Docker host |
| High | Required one-minute backup recording is absent | Yes, manual recording and playback check |
| High | Updated branch is local and course submission has not been made | Yes, after owner review and before the deadline |
| Medium | Final-build mobile layout was not rechecked; old mobile capture is historical | Yes, test final build at 390 CSS px |
| Medium | No current final-build screenshot file was saved; deck uses an honestly captioned historical capture | Yes, manual capture |
| Medium | Two timed oral rehearsals are unverified | Yes, manual rehearsal |
| Medium | Course-specific AI disclosure rule was not confirmed | Yes, review course instructions |

The screenshot save refusal was explicit. This report does not claim a current saved screenshot or substitute a different screenshot-export path.

## Verification results

| Command / check | Result | Exit |
|---|---|---:|
| `npm ci --no-audit` in a fresh isolated copy | Installed 110 locked packages | 0 |
| `npm test` with disposable PostgreSQL 18 and `TEST_DATABASE_URL` | 6 passed, 0 failed | 0 |
| `npm test` in fresh copy without a database URL | 3 passed, 3 integration tests skipped by guard | 0 |
| `npm run lint` | ESLint passed | 0 |
| `npm run build` | Vite 8.3.7 production build passed | 0 |
| `npm audit --offline --audit-level=moderate` | Found 0 vulnerabilities; offline scan only | 0 |
| `docker compose -f fix/docker-compose.yml config --services` | Parsed `postgres` service | 0 |
| `docker compose -f fix/docker-compose.test.yml config --services` | Parsed `postgres-test` service | 0 |
| `docker info --format '{{.ServerVersion}}'` | Docker API pipe missing: `npipe:////./pipe/dockerDesktopLinuxEngine` | 1 |
| Migration and two seed runs on disposable PostgreSQL 18 | Migration idempotent; seeded baseline stayed at 2 locations, 2 instructors, 4 sessions | 0 |
| Browser create, refresh, and direct row query | 1 matching row; 5 sessions total | PASS |

The application specifies Node.js `>=22.17`; the clean run used Node 24.24.0. The Docker Compose files target PostgreSQL 17, while the disposable manual database was PostgreSQL 18. That version difference is why the Docker path remains partial.

## Browser verification results

- Opened the actual Vite app and same-origin API proxy.
- Created `Assignment 3 Audit Mobility`; it appeared in the list, survived a full refresh, and matched one row in PostgreSQL.
- Confirmed the database held five sessions after adding the record to the four-row seed.
- Confirmed page 2 showed a different result pair from page 1.
- Confirmed over-capacity browser validation and a safe duplicate-title message.
- Confirmed empty-state recovery controls; no browser console errors or warnings were observed.
- Existing controls had accessible labels. Historical 390px screenshots exist, but the final build’s viewport override did not change the browser’s 1280px width; current responsive behavior is unverified.
- Current screen capture was visible during inspection but was not saved because the browser policy rejected the attempted export. The PDF therefore labels its included screenshot as historical.

## Independent grading simulation

| Criterion | Max | Before | After | Evidence and deductions |
|---|---:|---:|---:|---|
| Working progress and demo | 30 | 14 | 27 | Before: working React/Vite interface, no database persistence. After: real create/list/refresh, SQL pagination, validation, and direct row check. Deducted for Docker clean-start gap and lack of a saved current screenshot. |
| Architecture and data model | 20 | 5 | 19 | Before: no database layers or A3 diagrams. After: three related tables, constraints, accurate layer diagram and ERD. Small deduction for the local prototype’s limits. |
| Engineering evidence | 20 | 6 | 16 | Before: six commits and prior UI evidence only. After: migration, seed, repositories, six DB-backed tests, README, bug/design notes, and 11 commits. Deducted for Docker PostgreSQL 17 reproduction and unpublished local branch. |
| Communication | 15 | 5 | 11 | Before: no A3 seven-slide deck. After: seven polished slides, exact timing, 444-word speaker script and 20 source-checked answers. Deducted for no oral rehearsal, absent backup recording, and historical screenshot. |
| Reflection and plan | 15 | 6 | 12 | Before: prior accessibility observations, but no A3 decision/plan. After: bounded bug explanation, explicit tradeoff, three next tasks, and honest risks. Deducted because personal defense and course-policy confirmation remain. |
| **Total** | **100** | **36** | **85** | Estimated rubric result only; actual grade and live performance are not guaranteed. |

## Deliverables and repository

- Repository: [https://github.com/Haytam-CB06/fieldstudy-2303060049.git](https://github.com/Haytam-CB06/fieldstudy-2303060049.git)
- Local branch: `assignment/field-study`; 11 meaningful commits. Assignment 3 commits are not pushed.
- Editable Spaces deck: **Open Sessions — Assignment 3 Progress** (saved as a live presentation).
- PDF in repository: `docs/assignment-3/assignment-3-progress.pdf`.
- PDF output: `outputs/Assignment-3-Progress-Presentation.pdf`.
- Editable PPTX output: `outputs/Assignment-3-Progress-Presentation.pptx`.
- Speaker script: `docs/assignment-3/speaker-script.md`.
- Design note: `docs/design-note.md`.
- Q&A preparation: `docs/qa-preparation.md`.
- Demo instructions: `docs/demo-script.md`.
- Bug note: `docs/bugs.md`.
- Diagrams: `docs/assignment-3/architecture.svg` and `docs/assignment-3/data-model.svg`.
- AI assistance is disclosed in `fix/README.md` and the slides; the owner must still confirm the course’s specific policy.

## Exact commands for the live demonstration

From the repository’s `fix` folder, in the API environment:

```powershell
cd fix
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
docker compose up -d --wait postgres
npm run migrate
npm run seed
npm run seed
```

Open two more PowerShell windows in `fix`. Run the API in one:

```powershell
npm run api
```

Run the Vite interface in another:

```powershell
npm run dev
```

Open the localhost URL Vite prints (normally `http://127.0.0.1:5173`). Use four seeded sessions and page size two. Create a fresh title such as `Demo Mobility December`, search for it, refresh, search again, clear filters, and move to page two. If time permits, submit the same title twice to show the safe conflict message. To show the database row directly:

```powershell
docker compose exec -T postgres psql -U open_sessions -d open_sessions -c "SELECT id, title, starts_at, capacity, seats_available FROM sessions WHERE title = 'Demo Mobility December';"
```

These Docker commands are the documented live-demo commands. They were not executable on this host because the Docker Desktop Linux engine pipe was absent.

## Manual submission checklist

1. Confirm the course’s AI-assistance and attribution rules; review the code and disclose in the required format.
2. Start Docker Desktop’s Linux engine on a working host. Repeat clean setup, migration, seed twice, and the full database-backed test suite.
3. Recheck the final build at mobile width and capture a current screenshot manually if required.
4. Rehearse the six-minute talk twice, including the two-minute create/refresh/pagination demo and Q&A.
5. Record the one-minute backup demo, then play it back to verify it opens.
6. Push `assignment/field-study` if required, submit the repository URL and PDF through the course workflow, and meet the 15 December 2026 16:00 deadline.

## Terminal response

```text
Assignment readiness: 78.3%
Achieved tier: Challenge artifacts complete
Estimated grade: 85/100
Critical issues remaining: 0
High-priority issues remaining: 3
Requirements passed: 36/46
Automated tests passed: 6/6 (database-backed PostgreSQL 18 run)
Production build: PASS
Database persistence: VERIFIED
Live demo: VERIFIED
Presentation PDF: READY
Submission status: NOT READY
Remaining manual actions: verify Docker setup, confirm course policy, rehearse twice, record/play backup, capture current screenshot if required, push updated branch if required, submit before deadline
Final audit report: docs/assignment-3/FINAL_AUDIT.md
```
