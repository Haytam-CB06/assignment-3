# Two-minute demo script

## Start the app

Open PowerShell in `fieldstudy-assignment3\fix`:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm ci
docker compose up -d --wait postgres
npm run migrate
npm run seed
```

Run the seed a second time before the demo to show it is repeatable:

```powershell
npm run seed
```

Open two more PowerShell windows in the same folder:

```powershell
npm run api
```

```powershell
npm run dev
```

Open `http://127.0.0.1:5173`. The seeded database has four fictional sessions, two locations, and two instructors. Use a fresh title such as `Demo Mobility December` so it does not conflict with the seed.

## Timed walkthrough

| Time | Action | Expected result |
|---|---|---|
| 0:00–0:20 | Point to the list and the location, sport, and language filters | Two rows appear on page 1; the result count and page indicator come from PostgreSQL |
| 0:20–0:50 | Fill “Session name”; choose Pilates, a location, and an instructor; leave the suggested start time and defaults; save | The API validates the request and the success message appears |
| 0:50–1:10 | Search for the new title and select “Find sessions” | The new row appears with its venue, instructor, time, and seats |
| 1:10–1:25 | Refresh the browser and repeat the search | The record remains, demonstrating database persistence |
| 1:25–1:45 | Clear the search; use Next, then Previous | Page changes are fetched from the repository with a database limit and offset |
| 1:45–2:00 | Optional: submit the same title again | A safe duplicate-name message appears; no SQL error or stack trace reaches the UI |

## If the demo fails

1. Check `http://127.0.0.1:3001/api/health`. It should return `{"status":"ok"}`.
2. If the API is not running, start `npm run api` in a terminal and check the terminal for its listening message.
3. If health fails, confirm Docker Desktop's PostgreSQL container is healthy, then rerun `npm run migrate` and `npm run seed`.
4. Reload `http://127.0.0.1:5173`. If the Vite terminal stopped, restart `npm run dev`.
5. If a record already exists, use a fresh demo title rather than deleting data.
6. Never use `docker compose down -v` on the demo database; that removes its saved volume. The `-v` reset belongs only to the isolated test compose project.

## Backup recording checklist — manual task

No one-minute recording is included. If recording is required, record the same valid create → list → refresh flow, keep the API and Vite terminals visible long enough to show they are running, then show the result after refresh. Avoid recording credentials or personal data. Save the file in `docs/assignment-3/demo-backup.mp4` and label the recording as a local demo, not the live Coacheey service.
