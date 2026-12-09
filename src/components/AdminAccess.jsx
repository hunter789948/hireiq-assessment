import { useEffect, useState } from "react";

async function readAdminResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("Admin API is unavailable. Restart the app using npm run dev.");
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Admin request failed.");
  return result;
}

export default function AdminAccess({ children }) {
  const [status, setStatus] = useState("checking");
  const [configured, setConfigured] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const checkSession = async () => {
      setStatus("checking");
      setError("");
      try {
        const response = await fetch("/api/admin/session", {
          credentials: "same-origin",
          signal: controller.signal,
        });
        const result = await readAdminResponse(response);
        setConfigured(Boolean(result.configured));
        setStatus(result.authenticated ? "authenticated" : "locked");
      } catch (requestError) {
        if (requestError.name === "AbortError") return;
        setError(requestError.message || "The admin authentication service is unavailable.");
        setStatus("unavailable");
      }
    };

    checkSession();
    return () => controller.abort();
  }, [retry]);

  useEffect(() => {
    if (status !== "authenticated") return undefined;
    const intervalId = setInterval(async () => {
      try {
        const response = await fetch("/api/admin/session", { credentials: "same-origin" });
        const result = await readAdminResponse(response);
        if (!result.authenticated) {
          setError("Your admin session expired. Sign in again.");
          setStatus("locked");
        }
      } catch (requestError) {
        setError(requestError.message || "The admin authentication service is unavailable.");
        setStatus("unavailable");
      }
    }, 60_000);
    return () => clearInterval(intervalId);
  }, [status]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      await readAdminResponse(response);
      setPassword("");
      setStatus("authenticated");
    } catch (requestError) {
      setError(requestError.message || "The admin authentication service is unavailable.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setError("");
    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      await readAdminResponse(response);
      setStatus("locked");
    } catch (requestError) {
      setError(requestError.message || "Could not sign out.");
    }
  };

  if (status === "authenticated") {
    return children({ onLogout: handleLogout });
  }

  return (
    <main className="admin-access-screen">
      <section className="admin-access-card" aria-labelledby="admin-access-title">
        <a className="portal-brand" href="/">
          <span className="portal-brand-mark">HQ</span>
          <span>HireIQ <small>Admin</small></span>
        </a>
        <span className="portal-eyebrow">Restricted workspace</span>
        <h1 id="admin-access-title">Admin sign in</h1>
        <p>Sign in with the administrator account configured on the server.</p>

        {status === "checking" ? (
          <p role="status">Checking your admin session…</p>
        ) : status === "unavailable" ? (
          <div className="admin-access-error" role="alert">
            {error}
            <button type="button" className="portal-button secondary compact" onClick={() => setRetry((value) => value + 1)}>
              Retry
            </button>
          </div>
        ) : !configured ? (
          <p className="portal-notice" role="status">
            Admin sign-in is disabled. Configure ADMIN_EMAIL and ADMIN_PASSWORD on the server.
          </p>
        ) : (
          <form className="portal-form" onSubmit={handleLogin}>
            <label>
              Admin email
              <input
                type="email"
                name="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            {error && <p className="admin-access-error" role="alert">{error}</p>}
            <button className="portal-button primary" type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in to admin"}
            </button>
          </form>
        )}

        <a className="portal-back" href="/">Return to candidate site</a>
      </section>
    </main>
  );
}
