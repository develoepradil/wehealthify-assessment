# WeHealthify — Multi-tenant Patient Outcome Tracker



**Stack:** Node.js, Express, MongoDB (Mongoose), React (Vite), TypeScript.

---

## Quick start (step-by-step)

### 1. Prerequisites

- **Node.js** (v18+)
- **MongoDB** running locally, or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### 2. Install dependencies

```bash
# Backend
cd backend && npm install

# Frontend (from repo root)
cd frontend && npm install
```

### 3. Configure the backend

From the `backend` folder:

```bash
cp .env.example .env
```

Edit `backend/.env` and set:

| Variable       | Description                          | Example (local)                          |
|----------------|--------------------------------------|------------------------------------------|
| `MONGODB_URI`  | MongoDB connection string            | `mongodb://localhost:27017/wehealthify`  |
| `JWT_SECRET`   | Secret for signing auth tokens       | Any long random string                   |
| `PORT`         | Port the API runs on                 | `3001` (frontend proxy expects this)     |

### 4. Run the seed script

This creates two clinics, two users, and sample outcomes.

```bash
cd backend && npm run seed
```

You should see:  
`Seed done. Credentials: alice@alpha.com / password123 (Clinic Alpha), bob@beta.com / password123 (Clinic Beta)`

### 5. Start backend and frontend

**Terminal 1 — API:**

```bash
cd backend && npm run dev
```

**Terminal 2 — UI:**

```bash
cd frontend && npm run dev
```

- **Backend:** http://localhost:3001  
- **Frontend:** http://localhost:5173 (proxies `/api` to the backend)

Open http://localhost:5173, log in with one of the test accounts, and use the outcome form and list.

---

## Test credentials (2 clinics)

After running the seed script, use these to verify multi-tenant isolation:

| User            | Password     | Clinic       |
|-----------------|-------------|--------------|
| `alice@alpha.com` | `password123` | Clinic Alpha |
| `bob@beta.com`    | `password123` | Clinic Beta  |

- Log in as **alice@alpha.com** → you see only Clinic Alpha outcomes.  
- Log in as **bob@beta.com** → you see only Clinic Beta outcomes.  
- Creating an outcome always ties it to the logged-in user’s clinic.

---

## API endpoints

| Method | Path                 | Auth  | Description                          |
|--------|----------------------|-------|--------------------------------------|
| POST   | `/api/v1/auth/login` | No    | Login; returns JWT and user info     |
| GET    | `/api/v1/outcomes`   | Yes   | List outcomes for the user’s clinic  |
| POST   | `/api/v1/outcomes`   | Yes   | Create an outcome (scoped to clinic) |

Auth: send `Authorization: Bearer <token>` for protected routes.

---

## Multi-tenant architecture

**Approach: shared database, tenant key on every record**

- **Tenant = clinic.** Each user belongs to one clinic (`User.clinicId`).  
- **Outcomes** have a required `clinicId`. They are never shared across clinics.  
- **Isolation is enforced in the backend:**  
  - On **login**, the JWT includes `userId` and `clinicId`.  
  - **GET /outcomes** and **POST /outcomes** use the `clinicId` from the token (from `req.user`).  
  - The client never sends `clinicId` for outcomes; the server sets it from the authenticated user.  
- **MongoDB:** One database; collections (`users`, `clinics`, `outcomes`) use `clinicId` (and for outcomes, a compound index `clinicId + dateRecorded`) for fast, tenant-scoped queries.

This keeps the app simple while guaranteeing that **users from Clinic A cannot see or create data for Clinic B**.

---

## Project structure

**Backend (`backend/`)**

`The backend follows a modular architecture, where each domain feature is organized into its own module containing routes, services, and validation logic`.

- `src/config/` — DB connection, env
- `src/models/` — Mongoose schemas (User, Clinic, Outcome)
- `src/modules/auth/` — login, JWT, validators
- `src/modules/outcomes/` — list/create outcomes, validators
- `src/middleware/` — auth, validation, errors, rate limit
- `src/scripts/seed.ts` — seed script

**Frontend (`frontend/`)**
 
`The frontend is built with React and TanStack Router for type-safe routing and better route management.`
- Login page, outcome form, outcome list
- Vite dev server proxies `/api` to `http://localhost:3001`



---

## Troubleshooting

- **“Missing required env”** — Ensure `backend/.env` exists and has `MONGODB_URI`, `JWT_SECRET`, and `PORT`.
- **Frontend can’t reach API** — Start the backend first on port 3001; the frontend proxy targets `http://localhost:3001`.
- **Empty outcome list** — Run `npm run seed` from the `backend` folder and log in with `alice@alpha.com` or `bob@beta.com`.


## Improvements
- We can use Turborepo with TRPC for the iternal-modules of system because it provides the end-to-end type safety and faster development. But for external integrations we have to go with REST or GraphQL.
- We can also implement HTTP-only cookie-based sessions, which allow us to avoid storing tokens in localStorage or any client-side storage, since authentication is handled automatically through cookies.
- Implement refresh token rotation with short-lived access tokens (15min) to reduce JWT hijacking risk
- Add structured logging (e.g., with `pino`) with `clinicId` included in every log entry for easier per-tenant debugging
- Add role-based access control (RBAC) e.g., `admin`, `clinician`, `viewer` roles per clinic so not every user can create/delete records
- Enforce per-tenant rate limiting (not just global) to prevent one clinic from starving others
- Add an audit log collection that records who accessed or mutated which patient records and when
- Encrypt sensitive outcome fields at rest using field-level encryption (MongoDB supports this natively)
