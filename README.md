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

Assessment sessions, invitations, and submitted reports are still stored in the
browser for this demo. Admin authentication does not turn that local data into
shared, server-persisted candidate records.
