# Ahmed Zakaria Rashad - Portfolio

**What it does:** Personal portfolio site. The Angular front end reads public portfolio content (profile, projects, skills, experience) from MongoDB through an Express REST API.

**How to run it:** Start MongoDB, then run `npm ci` and `npm run dev` in `backend/` (API on http://localhost:3001), and `npm ci` and `npm start` in `frontend/` (site on http://localhost:4200). Full steps and environment variables below.

**Stack:** Angular 22 (standalone components, TypeScript) · Express 5 + Mongoose 9 on MongoDB · Bootstrap 5 · Vitest

A MEAN-stack personal portfolio with separate Angular and Express applications.
Public portfolio content is read from MongoDB through the REST API. Do not add
work experience, certifications, achievements, or project details without
Ahmed's input.

## Project layout

```text
frontend/       Angular standalone application
backend/        Express REST API, Mongoose models, and uploads/
docs/
  api.md        Implemented API reference
  architecture.md
```

The root `project.js` is an empty placeholder retained from the existing
workspace; it is not part of either application. Install and run the frontend
and backend from their own directories.

## Requirements

- Node.js supported by the installed Angular CLI. This workspace was verified
 with Node.js 26.13.1 and npm 11.20.0.
- A MongoDB instance reachable by the backend.
- npm.

The Angular CLI package requires Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0`.
Frontend and backend dependencies are managed independently with their own
`package-lock.json` files.

## Local setup

Start MongoDB first. The example connection string uses a local MongoDB instance
and database named `ahmed_portfolio`.

### Backend

In a terminal:

```powershell
Set-Location backend
npm ci
Copy-Item .env.example .env
npm run dev
```

The API listens on `http://localhost:3001` by default. `backend/.env.example`
enables the no-login local admin for development. Keep that setting local only;
see [Deployment](#deployment).

### Frontend

In a second terminal:

```powershell
Set-Location frontend
npm ci
npm start
```

Open `http://localhost:4200`. To use the local admin, open
`http://localhost:4200/admin/dashboard`. The admin interface and write endpoints
are for local development only and have no login; the backend requires a
localhost client, the configured frontend origin, and explicit local enablement.
Do not expose them on a public host.

If PowerShell blocks the `npm` script due to its execution policy, invoke the
Windows command shim as `npm.cmd` instead.

## Environment variables

Copy `backend/.env.example` to `backend/.env` for local development. The `.env`
file is ignored by Git; do not commit it or put backend secrets in Angular.

| Variable | Purpose | Default |
| --------------------- | ----------------------------------------------------------- | ----------------------------- |
| `MONGODB_URI` | MongoDB connection string; required | None |
| `PORT` | Backend listen port | `3001` |
| `FRONTEND_ORIGIN` | Exact browser origin allowed by CORS and local-admin checks | `http://localhost:4200` |
| `LOCAL_ADMIN_ENABLED` | Enables unauthenticated local admin routes | Disabled unless set to `true` |
| `NODE_ENV` | Runtime mode; `production` prevents local-admin startup | Unset |

When local admin is enabled, the server binds to `127.0.0.1` and validates the
request origin and client address. `LOCAL_ADMIN_ENABLED=true` with
`NODE_ENV=production` prevents the backend from starting.

## Checks and production build

Run each command from the relevant application directory:

```powershell
# backend
Set-Location backend
npm test

# frontend
Set-Location ..\frontend
npm test -- --watch=false
npm run build
```

The Angular production output is written to `frontend/dist/frontend/browser/`.

## API reference

See [docs/api.md](./docs/api.md) for the implemented routes, request fields,
response codes, upload constraints, and local-admin boundary. The local API base
URL is `http://localhost:3001/api/v1`.

## Deployment

Live at <https://ahmed-zakaria-portfolio.vercel.app>. `vercel.json` deploys the two
halves as separate services behind one domain: `frontend/` builds to
`dist/frontend/browser` and serves the app, and `backend/` runs as an Express
service under `/api/*`. The front end calls the API on the same origin
(`/api/v1`), so there is no API URL to configure.

Backend environment variables on the host: `MONGODB_URI` (secret), `PORT` as the
host requires, `FRONTEND_ORIGIN` set to the public origin, `NODE_ENV=production`
and `LOCAL_ADMIN_ENABLED` unset. The local admin has no login, so it stays off in
production: the backend refuses to start if both are set, and every admin route
answers 404 when it is disabled.

Do not enable public admin writes until a production identity provider and
server-side authorization exist. Angular development routing and the localhost
check in `backend/middleware/local-admin.js` are not production authentication.

`backend/uploads/` holds uploaded images and CVs on local disk, so it is for local
development only; on a serverless host use `frontend/public/` for static assets
(the CV and the project previews live there) or object storage.

## Content

The public pages are database-driven. `backend/seed/content.js` is the source of
truth for what they show: the profile, the three projects, skills, experience,
education and certifications. On the first request after a deploy,
`ensureContentSeeded()` compares `CONTENT_VERSION` with the `contentversion`
setting in MongoDB and writes the content when they differ, so the hosted site
follows the repository. Change the content there and bump `CONTENT_VERSION`.

Static assets referenced by that content live in `frontend/public/`:
`Ahmed-Zakaria-CV.pdf` and the three project preview images.

See [docs/architecture.md](./docs/architecture.md) for the architectural
decisions and phase status.
