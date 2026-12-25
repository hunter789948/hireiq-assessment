import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer as createHttpServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { QUESTIONS, TRACKS, getTrackById, getQuestionsForTrack, computeAssessmentSummary } from "./src/data/questions.js";

const root = fileURLToPath(new URL(".", import.meta.url));
const production = process.env.NODE_ENV === "production" || process.argv.includes("--production");
const port = Number(process.env.PORT) || 5173;
const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() || "";
const adminPassword = process.env.ADMIN_PASSWORD || "";
const originSecret = process.env.ORIGIN_SECRET || "";
const adminConfigured = Boolean(adminEmail && adminPassword);
const expectedPasswordHash = adminConfigured
  ? scryptSync(adminPassword, adminEmail, 64)
  : null;
if (production && !originSecret) {
  throw new Error("ORIGIN_SECRET must be configured in production.");
}
const sessionLifetimeMs = 8 * 60 * 60 * 1000;
const sessions = new Map();
const loginAttempts = new Map();
const cookieName = "hireiq_admin_session";
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function sendJson(response, status, value, headers = {}) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  response.end(JSON.stringify(value));
}

async function readJsonBody(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 8192) {
      const error = new Error("Request body is too large.");
      error.status = 413;
      throw error;
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.status = 400;
    throw error;
  }
}

function getCookie(request, name) {
  const prefix = `${name}=`;
  const entry = (request.headers.cookie || "")
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : "";
}

function getSession(request) {
  const token = getCookie(request, cookieName);
  const session = sessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  return { token, session };
}

function clearExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(token);
  }
}

function equalHash(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function getLoginLock(ip) {
  const record = loginAttempts.get(ip);
  if (!record) return 0;
  if (record.windowExpiresAt <= Date.now()) {
    loginAttempts.delete(ip);
    return 0;
  }
  return Math.max(0, record.lockedUntil - Date.now());
}

function recordFailedLogin(ip) {
  const previous = loginAttempts.get(ip);
  const now = Date.now();
  const count = previous && previous.windowExpiresAt > now ? previous.count + 1 : 1;
  const lockedUntil = count >= 5 ? Date.now() + 15 * 60 * 1000 : 0;
  loginAttempts.set(ip, {
    count,
    lockedUntil,
    windowExpiresAt: lockedUntil || now + 15 * 60 * 1000,
  });
  return lockedUntil > Date.now();
}

async function handleAdminApi(request, response) {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const method = request.method || "GET";

  if (pathname === "/api/admin/session" && method === "GET") {
    sendJson(response, 200, {
      authenticated: Boolean(getSession(request)),
      configured: adminConfigured,
    });
    return;
  }

  if (pathname === "/api/admin/login" && method === "POST") {
    if (!adminConfigured) {
      sendJson(response, 503, { error: "Admin authentication is not configured on this server." });
      return;
    }
    const forwardedIp = production ? request.headers["x-real-ip"] : "";
    const ip = typeof forwardedIp === "string"
      ? forwardedIp
      : request.socket.remoteAddress || "unknown";
    const retryMs = getLoginLock(ip);
    if (retryMs > 0) {
      sendJson(
        response,
        429,
        { error: "Too many sign-in attempts. Try again later." },
        { "Retry-After": String(Math.ceil(retryMs / 1000)) }
      );
      return;
    }

    let credentials;
    try {
      credentials = await readJsonBody(request);
    } catch (error) {
      sendJson(response, error.status || 400, { error: error.message });
      return;
    }
    if (!credentials || typeof credentials !== "object" || Array.isArray(credentials)) {
      sendJson(response, 400, { error: "Request body must contain email and password fields." });
      return;
    }

    const submittedEmail = typeof credentials.email === "string" ? credentials.email.trim().toLowerCase() : "";
    const submittedPassword = typeof credentials.password === "string" ? credentials.password : "";
    const emailMatches = equalHash(submittedEmail, adminEmail);
    const passwordMatches = scryptSync(submittedPassword, adminEmail, 64);
    if (!emailMatches || !timingSafeEqual(passwordMatches, expectedPasswordHash)) {
      if (recordFailedLogin(ip)) {
        sendJson(
          response,
          429,
          { error: "Too many sign-in attempts. Try again later." },
          { "Retry-After": "900" }
        );
        return;
      }
      sendJson(response, 401, { error: "Invalid email or password." });
      return;
    }

    clearExpiredSessions();
    const token = randomBytes(32).toString("hex");
    sessions.set(token, { expiresAt: Date.now() + sessionLifetimeMs });
    const secureCookie = production ? "; Secure" : "";
    sendJson(
      response,
      200,
      { authenticated: true },
      {
        "Set-Cookie": `${cookieName}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${sessionLifetimeMs / 1000}${secureCookie}`,
      }
    );
    return;
  }

  if (pathname === "/api/admin/logout" && method === "POST") {
    const session = getSession(request);
    if (session) sessions.delete(session.token);
    const secureCookie = production ? "; Secure" : "";
    sendJson(
      response,
      200,
      { authenticated: false },
      { "Set-Cookie": `${cookieName}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secureCookie}` }
    );
    return;
  }

  sendJson(response, 404, { error: "Admin endpoint not found." });
}

function sendStaticFile(request, response) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }

  const dist = resolve(root, "dist");
  const requestedFile = resolve(dist, `.${pathname}`);
  if (requestedFile !== dist && !requestedFile.startsWith(`${dist}${sep}`)) {
    response.writeHead(404);
    response.end();
    return;
  }

  const file = existsSync(requestedFile) && statSync(requestedFile).isFile()
    ? requestedFile
    : resolve(dist, "index.html");
  if (!existsSync(file)) {
    response.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Production build not found. Run npm run build first.");
    return;
  }

  response.writeHead(200, {
    "Cache-Control": file.includes(`${sep}assets${sep}`)
      ? "public, max-age=31536000, immutable"
      : "no-cache",
    "Content-Type": contentTypes[extname(file)] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
}

const vite = production
  ? null
  : await createViteServer({
      appType: "spa",
      server: { middlewareMode: true },
    });

const host = process.env.HOST || (production ? "0.0.0.0" : undefined);
const server = createHttpServer(async (request, response) => {
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "SAMEORIGIN");
  response.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; style-src 'self' https://fonts.googleapis.com; img-src 'self' data:; script-src 'self'; connect-src 'self'; font-src 'self' https://fonts.googleapis.com;"
  );

  if (production) {
    response.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  if (request.url?.startsWith("/api/")) {
    if (production) {
      const requestOriginSecret = request.headers["x-origin-secret"];
      if (
        typeof requestOriginSecret !== "string" ||
        !equalHash(requestOriginSecret, originSecret)
      ) {
        sendJson(response, 403, { error: "Forbidden." });
        return;
      }
    }

    // Assessment verification endpoint — validates score computation server-side
    if (request.method === "POST" && request.url === "/api/assessment/verify") {
      let body = "";
      try {
        for await (const chunk of request) {
          body += chunk;
          if (body.length > 8192) {
            const error = new Error("Request body is too large.");
            error.status = 413;
            throw error;
          }
        }
        let data;
        try {
          data = JSON.parse(body);
        } catch {
          const error = new Error("Request body must be valid JSON.");
          error.status = 400;
          throw error;
        }
        const { track, answers, marked, elapsedSeconds, tabSwitches } = data || {};
        if (!track || answers === undefined || answers.length === 0) {
          sendJson(response, 400, { error: "Track and answers are required." });
          return;
        }
        const trackObj = TRACKS.find((t) => t.id === track) || TRACKS[0];
        const questions = getQuestionsForTrack(trackObj.id);
        const summary = computeAssessmentSummary(
          questions,
          answers,
          marked || Array(questions.length).fill(null),
          typeof elapsedSeconds === "number" ? elapsedSeconds : 0,
          typeof tabSwitches === "number" ? tabSwitches : 0
        );
        sendJson(response, 200, { verified: true, summary });
      } catch (error) {
        const status = error.status || 500;
        if (!response.headersSent) sendJson(response, status, { error: error.message });
        else response.end();
      }
      return;
    }

    try {
      await handleAdminApi(request, response);
    } catch (error) {
      console.error("Admin API request failed:", error);
      if (!response.headersSent) sendJson(response, 500, { error: "Internal server error." });
      else response.end();
    }
    return;
  }

  if (vite) {
    vite.middlewares(request, response, (error) => {
      if (!error) return;
      vite.ssrFixStacktrace(error);
      console.error("Vite request failed:", error);
      if (!response.headersSent) {
        response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Development server error.");
      }
    });
    return;
  }

  sendStaticFile(request, response);
});

const onListening = () => {
  console.log(`HireIQ ${production ? "server" : "development server"} listening on ${host || "localhost"}:${port}`);
  if (!adminConfigured) {
    console.warn("Admin sign-in is disabled. Configure ADMIN_EMAIL and ADMIN_PASSWORD in the server environment.");
  }
};
if (host) server.listen(port, host, onListening);
else server.listen(port, onListening);

async function shutdown() {
  server.close();
  if (vite) await vite.close();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
