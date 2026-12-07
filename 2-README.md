# Portfolio (pro)

A personal portfolio web application: an Angular front end and an Express REST API backed by MongoDB. The API serves the portfolio content (profile, projects, skills, experience, education, certifications) and accepts contact messages.

## Stack

- **Frontend** (`frontend/`): Angular 22, TypeScript, Bootstrap 5, RxJS. Tests with Vitest.
- **Backend** (`backend/`): Node.js, Express 5, Mongoose 9 (MongoDB), Multer for uploads, CORS.

## Layout

```
frontend/   Angular application (core / features / shared)
backend/    Express API (config, middleware, modules, tests)
docs/       api.md and architecture.md
```

## Running it

Backend:

```bash
cd backend
npm install
# create backend/.env with:
#   MONGODB_URI=<your MongoDB connection string>   (required)
#   PORT=3001                                      (optional, defaults to 3001)
#   FRONTEND_ORIGIN=http://localhost:4200          (default)
npm start
```

The API then listens on `http://localhost:3001/api/v1`.

Frontend:

```bash
cd frontend
npm install
npm start
```

The Angular dev server runs on `http://localhost:4200` and calls the API.

The local-admin endpoints used to manage content are off by default. They only answer loopback clients when `LOCAL_ADMIN_ENABLED=true`, and the server refuses to start with them enabled in production.

## API

See `docs/api.md` for the endpoints and response shapes, and `docs/architecture.md` for the structure.
