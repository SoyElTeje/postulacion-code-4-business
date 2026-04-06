# Sales Scoring App

Small full-stack app to register sales and evaluate each one with a score from 1 to 5.

- Frontend: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui
- Backend: Express, TypeScript, Prisma 7, SQLite
- Orchestration: Docker Compose

## Features

- Create sales with customer, product, and amount
- List sales in a table
- Evaluate sales with a 1-5 star score
- Automatically refresh list and average score after create/evaluate

## Project Structure

- `frontend/`: Next.js UI
- `backend/`: Express API + Prisma + SQLite
- `docker-compose.yml`: local container orchestration

## Quick Setup (Docker)

From the project root:

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend health: http://localhost:4000/health

To run in background:

```bash
docker compose up --build -d
```

To stop:

```bash
docker compose down
```

## Notes

- Backend database file is SQLite (`backend/prisma/dev.db` in local setup).
- In Docker, SQLite data is stored in the `sqlite_data` volume.
- Seed only runs when there are no sales, so restarts do not duplicate seed data.
