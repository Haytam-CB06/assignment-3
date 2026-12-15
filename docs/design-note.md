# Preliminary design note — Open Sessions

**Status:** Assignment 3 progress build, 15 December 2026

## Problem and users

Open Sessions is a local class-project demo for finding group fitness sessions by name, sport, location, or instructor language. It continues the Coacheey discovery concept and makes its fictional examples persistent. It is not connected to Coacheey or Eversports and has no booking flow.

## Architecture and data

React and Vite send same-origin requests to a Node HTTP API. Vite proxies `/api` during development. Routes validate filter and create input with Zod, then call the session repository. The repository owns joined reads, counts, pagination, inserts, and safe mapping of known database errors. It uses Drizzle with `pg`. PostgreSQL stores locations, instructors, and sessions with foreign keys and business checks. A migration ledger tracks numbered schema changes. The seed upserts four fictional sessions, two locations, and two instructors. The UI does not import the ORM client.

## Decisions

- **PostgreSQL and Drizzle over browser storage:** real joins, constraints, and persistence are visible and testable; setup takes longer.
- **HTTP routes and a repository over ORM calls in the UI:** request validation and database work stay outside the page and can be tested separately.
- **Separate migration and seed:** schema changes are tracked; repeatable demo records stay independent.
- **Database pagination:** the default page size is two so page changes are easy to show. Both the count and rows come from PostgreSQL.

## Risks and limits

The demo has no authentication, booking flow, or concurrency-safe seat reservation. Compose targets PostgreSQL 17, but Docker Desktop's Linux engine did not start on this host. Migrations, repeatable seeding, repository tests, and the browser flow were verified against a disposable PostgreSQL 18 cluster. Repeat the Compose setup on a working Docker host. Responsive checks are historical; cross-browser and screen-reader checks need a manual pass. Review AI-assisted code, follow course disclosure rules, and rehearse the live demo before submission.
