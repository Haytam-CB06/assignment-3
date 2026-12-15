# Bug notes

## Week 7 finding carried forward: filters had no accessible names

**Symptom.** In the original Coacheey page review, the location, sport and language filters had an empty computed accessible name. A visitor using a screen reader could hear a control without hearing what it filtered.

**Boundary.** The finding was recorded for the discovery page's filter controls in the Week 7 B5 check. It concerns the relationship between the visible filter label and the native form control; it does not establish a wider accessibility audit.

**Root cause.** The inspected controls had no programmatically associated labels. The saved review records “No associated labels specified in original inspected controls.”

**Fix.** The demo uses explicit `label`/`htmlFor` pairs for the search, location, sport, and session-language fields. The sport shortcuts are native buttons, so they are keyboard focusable. This preserves the discovery flow while making each control's purpose available in the accessibility tree.

**Verification.** The saved local-demo verification records accessible names and label-to-control focus for all four fields, plus Tab and Enter use for the Yoga shortcut. In the Assignment 3 browser check, inspect the corresponding controls in the running demo and test with Tab and Enter. These checks verify this small local demo; they are not a screen-reader certification of the production Coacheey site.

**Evidence.** `fix/verification/verification.md` distinguishes the student-reported B5 baseline from the AI-assisted local demo, and `review/owner-summary.md` describes the keyboard and label issue. Current implementation: `fix/src/main.jsx`.

## Assignment 3 data rule: seats cannot exceed capacity

**Symptom.** A submitted session could otherwise claim more available seats than its stated total capacity, producing an impossible listing.

**Boundary.** The rule is checked at the request boundary by Zod and at the persistence boundary by PostgreSQL. It applies to create-session input and any SQL writer.

**Root cause.** A client-side form limit alone is not a reliable integrity boundary: requests can bypass the browser and other writers can skip its checks.

**Fix.** `createSessionSchema` rejects `seatsAvailable > capacity`; the migration adds `sessions_seats_within_capacity`, which also rejects negative seats and seats above capacity. The repository converts a database check violation into a safe business-rule error.

**Verification.** `fix/test/session-validation.test.js` checks that an over-capacity value is rejected with a field message. The migration is applied by `npm run migrate`. The isolated PostgreSQL repository test and live API behavior are recorded separately in `docs/assignment-3/FINAL_AUDIT.md`.

**Evidence.** `fix/lib/validation/sessions.js`, `fix/db/schema.js`, `fix/db/migrations/001_initial_schema.sql`, `fix/lib/repositories/session-repository.js`.
