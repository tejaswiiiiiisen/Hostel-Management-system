# Haven Hostel Management System

A MERN residence operations app with admin, student and staff portals. Features include rooms and bed inventory, resident/KYC records, monthly invoices and payment receipts, maintenance assignment, gate passes, a seven-day menu, meal opt-outs and visitor logging.

## Local setup

Requirements: Node.js 20+ and MongoDB (local or Atlas). Configure `server/.env` from `server/.env.example` with a working `MONGODB_URI`, two independent JWT secrets, and `CLIENT_URL=http://localhost:5173`.

Install once from the project root:

```powershell
npm install --prefix server
npm install --prefix client
```

Seed the configured database, then start both services:

```powershell
npm run seed
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). The API health check is `http://localhost:5000/api/health`. Keep the dev terminal running.

## GitHub Pages deployment

Pushing to `main` builds the Vite client and deploys it to GitHub Pages. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The published site is `https://tejaswiiiiiisen.github.io/Hostel-mangemet-system/`.

GitHub Pages hosts only the frontend. To sign in and load live records, deploy the Express API and MongoDB separately, then add a `VITE_API_URL` repository Actions variable containing the API base URL ending in `/api`. The current default API URL is for local development.

## Demo accounts

All seeded demo accounts use `Hostel@123`: `warden@hostel.test`, `staff1@hostel.test` through `staff3@hostel.test`, and `student1@hostel.test` through `student15@hostel.test`.

## Seed contents

The server auto-seeds the database on first startup when the HMS collections are all empty. The seed provides 16 rooms, 13 active residents, one pending profile, one checked-out resident, 20 invoices, 10 maintenance tickets, 10 gate passes, seven menus, meal attendance and 10 visitor logs. Running `npm run seed` explicitly clears and recreates the demo collections; use a dedicated development database and never run it against production records.

## Production work still needed

Before production deployment, add secure KYC file storage, a QR encoding library for resident cards, PDF generation instead of the printable HTML receipt, audit history, durable refresh-token revocation, server-side paginated search at scale, database transactions for bed shifts, email/SMS reminder delivery, and monitoring/backups. The current reminder action is an in-app confirmation only.
