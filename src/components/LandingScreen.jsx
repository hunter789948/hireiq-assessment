import { useState } from "react";
import { TRACKS, getQuestionsForTrack } from "../data/questions.js";
import { isValidEmail, fmtDurationVerbose, getInitials } from "../utils/format.js";
import {
  VerifiedIcon,
  CheckCircleIcon,
  KeyboardIcon,
  ShieldIcon,
  TimerIcon,
  TrackIcon,
} from "./Icons.jsx";

const TRACK_ICON_CLASS = {
  fullstack: "var(--primary)",
  frontend: "var(--tertiary)",
  backend: "var(--secondary)",
  design: "var(--rose)",
};

export default function LandingScreen({
  initialCandidate,
  onStart,
  onOpenDashboard,
  history = [],
  onOpenHistoryReport,
  onClearHistory,
}) {
  const [form, setForm] = useState({
    name: initialCandidate?.name || "",
    email: initialCandidate?.email || "",
    company: initialCandidate?.company || "",
    track: initialCandidate?.track || "fullstack",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showAllHistory, setShowAllHistory] = useState(false);

  const selectedTrack = TRACKS.find((t) => t.id === form.track) || TRACKS[0];
  const trackQuestions = getQuestionsForTrack(selectedTrack.id);
  const trackMarks = trackQuestions.reduce((acc, q) => acc + q.marks, 0);

  const validateField = (key, value) => {
    if (key === "name") {
      if (!value.trim() || value.trim().length < 2) {
        return "Please enter your full name (at least 2 characters).";
      }
    } else if (key === "email") {
      if (!isValidEmail(value)) {
        return "Please enter a valid work or personal email address.";
      }
    } else if (key === "company") {
      if (!value.trim()) {
        return "Please enter your company or target organization.";
      }
    }
    return null;
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (touched[key] || errors[key]) {
      const err = validateField(key, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (err) next[key] = err;
        else delete next[key];
        return next;
      });
    }
  };

  const handleBlur = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, form[key]);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[key] = err;
      else delete next[key];
      return next;
    });
  };

  const validateAll = (data) => {
    const next = {};
    ["name", "email", "company"].forEach((key) => {
      const err = validateField(key, data[key]);
      if (err) next[key] = err;
    });
    return next;
  };

  const handleFillDemo = () => {
    setForm((prev) => ({
      ...prev,
      name: "Priya Sharma",
      email: "priya@acmelabs.io",
      company: "Acme Labs",
    }));
    setErrors({});
    setTouched({ name: true, email: true, company: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, company: true });
    const validationErrors = validateAll(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onStart({
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      track: form.track,
    });
  };

  const visibleHistory = showAllHistory ? history : history.slice(0, 3);

  return (
    <div className="hiq-landing">
      <header className="hiq-header">
        <div className="hiq-header-inner">
          <div className="hiq-brand">
            <span className="hiq-brand-mark">HQ</span>
            <div className="hiq-brand-text">
              <span className="hiq-brand-name">HireIQ</span>
              <span className="hiq-brand-sub">Technical &amp; Design Assessment</span>
            </div>
          </div>

          <div className="hiq-header-controls">
            <nav className="hiq-landing-nav" aria-label="Landing page sections">
              <a href="#how-it-works">How it works</a>
              <a href="#features">Features</a>
              <a href="#assessment-process">Assessments</a>
            </nav>
            <div className="hiq-status-pill">
              <span className="hiq-live-dot-wrap" aria-hidden="true">
                <span className="hiq-live-dot-ping" />
                <span className="hiq-live-dot" />
              </span>
              <span>Auto-Saved Session Ready</span>
            </div>
            <button type="button" className="hiq-link-btn" onClick={onOpenDashboard}>
              Candidate Dashboard
            </button>
            <a className="hiq-btn-primary landing-header-cta" href="#candidate-registration">
              Start Assessment
            </a>
          </div>
        </div>
      </header>

      <main className="hiq-landing-main">
        <div className="hiq-landing-grid">
          {/* LEFT COLUMN: EDITORIAL HERO, METRICS, GUIDELINES, HISTORY */}
          <section className="hiq-landing-left">
            <div className="hiq-hero-block">
              <div className="hiq-eyebrow-pill">
                <VerifiedIcon size={15} />
                <span>Candidate Evaluation Platform</span>
              </div>

              <h1 className="hiq-hero-title">
                Prove your craft across{" "}
                <span className="hiq-gradient-text">design, code &amp; systems.</span>
              </h1>

              <p className="hiq-hero-lead">
                A calm, high-signal evaluation environment built for product engineers,
                systems architects, and design leads. Select your track, complete the
                timed assessment, and receive an instant diagnostic breakdown.
              </p>
              <a className="landing-text-link" href="#how-it-works">
                Explore how HireIQ works <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* 4-CARD METRICS STRIP */}
            <div className="hiq-stat-strip">
              <div className="hiq-stat-box">
                <span className="hiq-stat-value neutral">{trackQuestions.length}</span>
                <span className="hiq-stat-label">Questions</span>
              </div>
              <div className="hiq-stat-box">
                <span className="hiq-stat-value sky">{selectedTrack.durationMinutes}m</span>
                <span className="hiq-stat-label">Time Limit</span>
              </div>
              <div className="hiq-stat-box">
                <span className="hiq-stat-value primary">{trackMarks}</span>
                <span className="hiq-stat-label">Total Marks</span>
              </div>
              <div className="hiq-stat-box">
                <span className="hiq-stat-value emerald">0</span>
                <span className="hiq-stat-label">Negative Marks</span>
              </div>
            </div>

            {/* ASSESSMENT GUIDELINES */}
            <section className="hiq-surface-card">
              <div className="hiq-card-header-row">
                <h2 className="hiq-card-title">Assessment Guidelines</h2>
                <span className="hiq-chip-muted">4 Key Rules</span>
              </div>

              <div className="hiq-guidelines-grid">
                <div className="hiq-guideline-item">
                  <CheckCircleIcon size={20} className="hiq-guideline-icon emerald" />
                  <div>
                    <div className="hiq-guideline-title">No Negative Marking</div>
                    <p className="hiq-guideline-desc">
                      Attempt every question freely; unanswered items receive 0 marks without penalty.
                    </p>
                  </div>
                </div>

                <div className="hiq-guideline-item">
                  <KeyboardIcon size={20} className="hiq-guideline-icon primary" />
                  <div>
                    <div className="hiq-guideline-title">Keyboard Shortcuts</div>
                    <p className="hiq-guideline-desc">
                      Press <code className="hiq-inline-code">A</code>–<code className="hiq-inline-code">D</code> or{" "}
                      <code className="hiq-inline-code">1</code>–<code className="hiq-inline-code">4</code> to select,{" "}
                      <code className="hiq-inline-code">←</code>/<code className="hiq-inline-code">→</code> to navigate,{" "}
                      <code className="hiq-inline-code">M</code> to flag.
                    </p>
                  </div>
                </div>

                <div className="hiq-guideline-item">
                  <ShieldIcon size={20} className="hiq-guideline-icon sky" />
                  <div>
                    <div className="hiq-guideline-title">Session Protection</div>
                    <p className="hiq-guideline-desc">
                      Answers and timer auto-save locally; switching browser tabs is logged for integrity.
                    </p>
                  </div>
                </div>

                <div className="hiq-guideline-item">
                  <TimerIcon size={20} className="hiq-guideline-icon error" />
                  <div>
                    <div className="hiq-guideline-title">Auto-Submit at 00:00</div>
                    <p className="hiq-guideline-desc">
                      Selected responses are submitted automatically if the countdown reaches zero.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* RECENT COMPLETED ATTEMPTS */}
            <section className="hiq-surface-card">
              <div className="hiq-card-header-row">
                <h2 className="hiq-card-title">
                  Recent Completed Attempts {history.length > 0 ? `(${history.length})` : ""}
                </h2>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {history.length > 3 && (
                    <button
                      type="button"
                      className="hiq-link-btn"
                      onClick={() => setShowAllHistory((s) => !s)}
                    >
                      {showAllHistory ? "Show Less" : `Show All (${history.length})`}
                    </button>
                  )}
                  {history.length > 0 && (
                    <button
                      type="button"
                      className="hiq-link-btn"
                      onClick={onClearHistory}
                    >
                      Clear History
                    </button>
                  )}
                </div>
              </div>

              {history.length === 0 ? (
                <div className="hiq-empty-history">
                  No completed assessments yet. Complete a track on the right to generate a
                  saved diagnostic report here.
                </div>
              ) : (
                <div className="hiq-history-list">
                  {visibleHistory.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="hiq-history-row"
                      onClick={() => onOpenHistoryReport(item)}
                      title="Open full diagnostic report"
                    >
                      <div className="hiq-history-left">
                        <span
                          className="hiq-avatar-circle"
                          style={{
                            color: item.summary.band.color,
                            background: item.summary.band.bg,
                            border: `1px solid ${item.summary.band.border}`,
                          }}
                        >
                          {getInitials(item.candidate.name)}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div className="hiq-history-name">{item.candidate.name}</div>
                          <div className="hiq-history-meta">
                            {item.trackName} · {fmtDurationVerbose(item.summary.elapsedSeconds)} ·{" "}
                            {item.summary.earnedMarks}/{item.summary.totalMarks} pts
                          </div>
                        </div>
                      </div>

                      <span
                        className="hiq-band-chip"
                        style={{
                          color: item.summary.band.color,
                          background: item.summary.band.bg,
                          borderColor: item.summary.band.border,
                        }}
                      >
                        {item.summary.percentage}% · {item.summary.band.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </section>

          {/* RIGHT COLUMN: CANDIDATE REGISTRATION & TRACK PICKER */}
          <aside className="hiq-form-card" id="candidate-registration">
            <div className="hiq-form-top">
              <div>
                <h2>Candidate Registration</h2>
                <p>Enter your details and select an assessment track to begin.</p>
              </div>
              <button
                type="button"
                className="hiq-link-btn"
                onClick={handleFillDemo}
                title="Autofill sample candidate details"
              >
                Fill Demo
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="hiq-form">
              <div className="hiq-field">
                <label htmlFor="hiq-name">Full Name</label>
                <input
                  id="hiq-name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  className={errors.name && touched.name ? "hiq-input error" : "hiq-input"}
                  autoComplete="name"
                />
                {errors.name && <span className="hiq-error-text">{errors.name}</span>}
              </div>

              <div className="hiq-field">
                <label htmlFor="hiq-email">Email Address</label>
                <input
                  id="hiq-email"
                  type="email"
                  placeholder="alex.rivera@studio.io"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  className={errors.email && touched.email ? "hiq-input error" : "hiq-input"}
                  autoComplete="email"
                />
                {errors.email && <span className="hiq-error-text">{errors.email}</span>}
              </div>

              <div className="hiq-field">
                <label htmlFor="hiq-company">Company / Organization</label>
                <input
                  id="hiq-company"
                  type="text"
                  placeholder="Linearity Labs"
                  value={form.company}
                  onChange={(e) => setField("company", e.target.value)}
                  onBlur={() => handleBlur("company")}
                  className={errors.company && touched.company ? "hiq-input error" : "hiq-input"}
                  autoComplete="organization"
                />
                {errors.company && <span className="hiq-error-text">{errors.company}</span>}
              </div>

              <div className="hiq-field">
                <span className="hiq-field-label">Select Assessment Track</span>
                <div className="hiq-track-grid" role="radiogroup" aria-label="Assessment Track">
                  {TRACKS.map((track) => {
                    const qs = getQuestionsForTrack(track.id);
                    const isActive = form.track === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`hiq-track-card ${isActive ? "active" : ""}`}
                        onClick={() => setField("track", track.id)}
                      >
                        <div className="hiq-track-top">
                          <span style={{ color: TRACK_ICON_CLASS[track.id] || "var(--primary)" }}>
                            <TrackIcon trackId={track.id} size={20} />
                          </span>
                          <span className="hiq-track-dot" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="hiq-track-name">{track.name}</div>
                          <div className="hiq-track-meta">
                            {track.id === "fullstack" ? `${track.badge} · ` : ""}
                            {qs.length} Qs · {track.durationMinutes} min
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="hiq-track-selected-desc">{selectedTrack.description}</p>
              </div>

              <button type="submit" className="hiq-btn-primary hiq-start-btn">
                Start Assessment ({trackQuestions.length} Questions) →
              </button>
            </form>
          </aside>
        </div>

        <section className="landing-extra" id="how-it-works">
          <header className="landing-extra-header">
            <span className="portal-eyebrow">Workflow</span>
            <h2>How it works</h2>
            <p>A clear, consistent process from candidate registration to diagnostic results.</p>
          </header>
          <div className="landing-workflow-grid">
            {[
              ["01", "Select & verify", "Choose a role-specific track and review its timing and assessment guidelines."],
              ["02", "Complete the assessment", "Answer scenario-based questions in a timed workspace with saved progress."],
              ["03", "Review your results", "Get an immediate scorecard with domain-level performance and answer explanations."],
            ].map(([number, title, description]) => (
              <article className="landing-info-card" key={number}>
                <span className="landing-step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-extra" id="features">
          <header className="landing-extra-header">
            <span className="portal-eyebrow">Capabilities</span>
            <h2>Built for thoughtful evaluation</h2>
          </header>
          <div className="landing-feature-grid">
            {[
              ["⌚", "Timed sessions", "A visible countdown automatically submits responses when the assessment ends."],
              ["↻", "Progress recovery", "Answers, question position, and remaining time are saved locally as you work."],
              ["✓", "Diagnostic scoring", "Review weighted scores, competency breakdowns, and question explanations."],
              ["▤", "Admin workspace", "Search the question bank, prepare candidate invitations, and review submissions."],
            ].map(([icon, title, description]) => (
              <article className="landing-info-card feature-card" key={title}>
                <span className="landing-feature-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-extra" id="assessment-process">
          <header className="landing-extra-header">
            <span className="portal-eyebrow">Assessment tracks</span>
            <h2>Choose your assessment</h2>
            <p>Each track uses a focused question set and a clear time limit.</p>
          </header>
          <div className="landing-track-grid">
            {TRACKS.map((track) => {
              const questions = getQuestionsForTrack(track.id);
              return (
                <article className="landing-track-card" key={track.id}>
                  <div>
                    <h3>{track.name}</h3>
                    <p>{questions.length} questions · {track.durationMinutes} minutes</p>
                    <p>{track.description}</p>
                  </div>
                  <button
                    type="button"
                    className="portal-button secondary"
                    onClick={() => {
                      setField("track", track.id);
                      document.getElementById("candidate-registration")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Select track
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
