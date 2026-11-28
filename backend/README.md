# CareMate AI Backend

REST API for CareMate AI reminders. The frontend remains in `../frontend`; this backend does not replace its voice interface. Browser speech recognition/transcription stays in the frontend, and the API stores the resulting reminder details.

## Requirements
- Docker Desktop with Docker Compose (recommended), or Python 3.11+
- MySQL 8 if running without Docker

## Docker setup (Windows PowerShell)
1. From the repository root, copy the environment template:
   ```powershell
   Copy-Item backend/.env.example backend/.env
   ```
2. Open `backend/.env` and set strong values for `MYSQL_PASSWORD` and `MYSQL_ROOT_PASSWORD`. Keep the app password in sync with the password inside `DATABASE_URL`. For this development setup, use URL-safe password characters (or URL-encode special characters in the URL).
3. Start the services from the repository root. Because the Compose file reads variables from the selected env file, pass it explicitly:
   ```powershell
   docker compose --env-file backend/.env up --build -d
   docker compose --env-file backend/.env ps
   ```
4. Open http://localhost:8000/docs. Health check: http://localhost:8000/health
5. Stop: `docker compose --env-file backend/.env down`. Data remains in the named volume. To erase the database too, use `docker compose --env-file backend/.env down -v` (destructive).

If MySQL was previously initialized with a different root password, changing the Compose environment variable does not change the password stored in the existing database volume. Use the existing valid credentials to connect and alter the MySQL account, or reset the volume only if its data can safely be deleted.

## Run locally without Docker
Create a virtual environment, install dependencies, set `DATABASE_URL` to a reachable MySQL database, then run:
```powershell
cd backend
py -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
$env:DATABASE_URL="mysql+pymysql://caremate_user:YOUR_PASSWORD@127.0.0.1:3306/caremate_db"
$env:CORS_ORIGINS="http://localhost:5500,http://127.0.0.1:5500"
uvicorn app.main:app --reload
```
The database and user must exist. The API creates the reminders table on startup.

## Tests
From the `backend` directory, run `pip install -r requirements.txt` and then `pytest -q`. The API tests use a temporary in-memory SQLite database and do not modify your MySQL data.

## API
All times are ISO-8601 datetimes. The API stores naive datetimes as supplied; use one consistent timezone (the frontend should send local time consistently for this first version).

- `POST /api/reminders` — create
- `GET /api/reminders` — list; optional `?date=2026-11-28` and/or `?completed=true`
- `GET /api/reminders/{id}` — retrieve one
- `PUT /api/reminders/{id}` — update supplied fields
- `DELETE /api/reminders/{id}` — delete (204)
- `PATCH /api/reminders/{id}/complete` — mark complete
- `GET /health` — API health

Create request:
```json
{
  "title": "Take morning medicine",
  "description": "After breakfast",
  "due_at": "2026-11-29T08:00:00",
  "language": "en"
}
```
Use `"ta"` for Tamil. The frontend can send its existing selected language as `language`.

## Frontend integration
The current frontend stores reminders in browser localStorage. To persist them in MySQL across browsers/devices, the frontend JavaScript must be separately updated to call these endpoints instead of localStorage. This backend commit intentionally leaves all files in `frontend/` unchanged. Serve the frontend from an origin listed in `CORS_ORIGINS` (for example, VS Code Live Server commonly uses port 5500).

## Security notes
- Never commit `.env`; it contains credentials.
- Change the example passwords before running.
- This first version is suitable for local development, not public deployment. Add authentication, authorization, HTTPS, rate limiting, migrations, and production secret management before exposing personal reminders publicly.
