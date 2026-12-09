# HireIQ

Responsive candidate assessments and an administrator workspace built with React and Vite.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` to private values.
3. Run `npm install`, then `npm run dev`.
4. Candidate experience: `http://localhost:5173/`
5. Locked admin sign-in: `http://localhost:5173/admin`

The admin password is read only by the Node server. Sign-in uses an HTTP-only,
SameSite session cookie, expires after eight hours, and temporarily rate-limits
repeated failed attempts. Sessions are held in memory and end when the server
restarts. Set `NODE_ENV=production` when deploying so the session cookie is
marked Secure; serve the app over HTTPS.

Run `npm run build` and `npm start` to serve the production build.

## Deploy Vercel frontend with Render API

The Vercel deployment serves the candidate and admin screens. The Render web
service runs the Node server and admin API; Vercel proxies `/api/*` requests
to Render and attaches a private origin secret.

1. Create a Render Blueprint from this repository using `render.yaml`. It creates
   the `hireiq-assessment-api-hunter789948` web service and generates
   `ORIGIN_SECRET`.
2. In Render's service environment settings, set `ADMIN_EMAIL` and
   `ADMIN_PASSWORD` to private values. Admin sign-in stays disabled until both
   are configured.
3. Import this repository into Vercel. `vercel.json` configures the Vite build
   and SPA routes.
4. In Vercel's environment settings, add `ORIGIN_SECRET` with the same value
   generated for the Render service, for Production and Preview. Redeploy after
   adding it.

Never commit or share the admin credentials or `ORIGIN_SECRET`. Production
admin API requests are rejected unless they arrive through the Vercel proxy
with the matching secret. The Render free plan may spin down after inactivity,
causing a cold start; the in-memory admin session also ends when the service
restarts. Candidate assessments and reports remain in each candidate's
browser storage rather than shared server storage.

Assessment sessions, invitations, and submitted reports are still stored in the
browser for this demo. Admin authentication does not turn that local data into
shared, server-persisted candidate records.
