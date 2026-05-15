# Healthcare Dashboard

A full-stack healthcare patient management application built with FastAPI, React Router, and PostgreSQL.

## Stack

- **Backend** — FastAPI, SQLModel, Alembic, PostgreSQL
- **Frontend** — React Router v7, Tailwind CSS, Radix UI

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) and Docker Compose
- [Make](https://www.gnu.org/software/make/)

## Getting Started

### 1. Configure environment variables

Copy the example env files and fill in your values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

**Backend** (`backend/.env`)

| Variable       | Description                                                      |
|----------------|------------------------------------------------------------------|
| `DB_NAME`      | PostgreSQL database name                                         |
| `DB_USERNAME`  | PostgreSQL username                                              |
| `DB_PASSWORD`  | PostgreSQL password                                              |
| `DB_HOST`      | PostgreSQL host (default: `db`)                                  |
| `GROQ_API_KEY` | Groq API key — required for the AI patient summary feature. Get one free at [console.groq.com](https://console.groq.com) |

**Frontend** (`frontend/.env`)

| Variable        | Description                              |
|-----------------|------------------------------------------|
| `VITE_API_URL`  | Base URL of the backend API (e.g. `http://localhost:8000`) |

### 2. Initialize the application

Start the containers in daemon mode, run migrations, and seed the database:

```bash
make init
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:5173      |
| API      | http://localhost:8000      |
| API Docs | http://localhost:8000/docs |

### 3. View logs

Tail the frontend and backend container logs:

```bash
make logs
```

## Make Commands

| Command              | Description                                                                               |
|----------------------|-------------------------------------------------------------------------------------------|
| `make init`          | Start containers in daemon mode, run migrations, and seed the database (default: 30 patients) |
| `make init COUNT=50` | Same as above with a custom seed count                                                    |
| `make migrate`       | Run all pending Alembic migrations                                                        |
| `make seed`          | Seed the database (default: 30 patients)                                                  |
| `make seed COUNT=50` | Seed the database with a custom number of rows                                            |
| `make logs`          | Tail logs for the frontend and backend containers                                         |
| `make stop`          | Stop all containers                                                                     |

> **Note:** The containers must be running before running `make migrate` or `make seed` individually.

## Project Structure

```
├── backend/               # FastAPI application
│   ├── alembic/           # Database migrations
│   ├── src/
│   │   ├── controllers/   # Route handlers
│   │   ├── dto/           # Request/response schemas
│   │   ├── models/        # SQLModel table definitions
│   │   ├── services/      # Business logic
│   │   └── utils/         # Faker factory, logging middleware
│   └── manage.py          # CLI entry point
├── frontend/              # React Router application
│   ├── app/
│   │   ├── components/    # Shared UI components
│   │   ├── patients/      # Patient list view
│   │   └── routes/        # Page-level route components
├── dev/                   # Dockerfiles
└── docker-compose.yaml
```
