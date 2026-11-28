# CareMate AI — A Little Care, Every Day

CareMate AI is a voice-assisted daily reminder application designed to help people, especially elderly users, manage their everyday tasks and medication reminders.

The application provides an accessible interface with English and Tamil language options, voice-based reminder creation, and persistent reminder storage through a FastAPI backend and MySQL database.

## Features

- Elder-friendly and simple user interface
- English and Tamil language options
- Voice-based reminder creation
- AM/PM clarification for ambiguous times
- Create, view, edit, and delete reminders
- Mark reminders as completed and undo completion
- Backend API integration
- MySQL database persistence
- Reminders remain available after refreshing the page

## Technology Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, FastAPI
- Database: MySQL 8.4
- Containerization: Docker and Docker Compose
- API documentation: Swagger UI

## Requirements

- Docker Desktop with Docker Compose
- Git
- Modern web browser

## Run with Docker (Windows PowerShell)

Run these commands from the repository root.

### 1. Configure environment

```powershell
Copy-Item backend/.env.example backend/.env
```

For local development, you can use the example credentials. For any shared or public deployment, replace them with strong private credentials.

### 2. Start the application

```powershell
docker compose --env-file backend/.env up --build -d
```

### 3. Check containers

```powershell
docker compose --env-file backend/.env ps
```

### 4. Open the application

- Frontend: `http://127.0.0.1:5500/frontend/index.html`
- Backend API: `http://localhost:8000`
- API documentation: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

Serve the frontend using VS Code Live Server on port 5500, or another local web server. The frontend origin must be included in `CORS_ORIGINS`.

### 5. Stop the application

```powershell
docker compose --env-file backend/.env down
```

To remove the database volume and all stored reminder data:

```powershell
docker compose --env-file backend/.env down -v
```

**Warning:** The `-v` command permanently deletes the local database volume.

## Backend API

The backend provides these endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/reminders` | Create reminder |
| GET | `/api/reminders` | List reminders |
| GET | `/api/reminders/{id}` | Retrieve reminder |
| PUT | `/api/reminders/{id}` | Update reminder |
| DELETE | `/api/reminders/{id}` | Delete reminder |
| PATCH | `/api/reminders/{id}/complete` | Mark reminder completed |
| GET | `/health` | Health check |

## Voice Support

The frontend uses browser speech recognition and speech synthesis.

Available language options include:
- English
- Tamil

Voice availability depends on the browser, operating system, and installed speech recognition and speech synthesis voices. If a Tamil speech voice is unavailable on a device, Tamil audio playback may not work on that device.

## Project Structure

```text
CareMeta-AI/
├── backend/
│   ├── app/
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── docker-compose.yml
└── README.md
```

## Security Notes

- Never commit `backend/.env`.
- Keep actual passwords and secrets private.
- `.env.example` contains development example values only.
- This project is intended for demonstration and local development, not production deployment.
- Authentication, authorization, HTTPS, rate limiting, and production secret management should be added before public deployment.

## Project Purpose

CareMate AI aims to make everyday reminders simpler and more accessible through voice interaction and an easy-to-use interface.