# Sample FastAPI + SQLModel project

This sample project exposes simple CRUD endpoints for `Product` and uses SQLModel for ORM.

Run with Docker Compose (recommended):

1. Copy `.env.example` to `.env` and adjust values if needed.
2. Start services:

```bash
docker compose up --build
```

The API will be available at http://localhost:8000

Notes:
- The `web` service expects `DATABASE_URL` in the environment (see `.env.example`).
- If you run locally without Docker, the app falls back to an SQLite `test.db`.
