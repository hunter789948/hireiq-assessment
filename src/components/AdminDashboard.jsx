import { useMemo, useState } from "react";
import { getQuestionsForTrack, QUESTIONS, TRACKS } from "../data/questions.js";

const INVITATIONS_KEY = "hireiq_admin_invitations_v1";

function readInvitations() {
  try {
    const value = JSON.parse(localStorage.getItem(INVITATIONS_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function AdminDashboard({ history, activeSession, onOpenReport, onReturnHome, onOpenDashboard, onLogout }) {
  const [tab, setTab] = useState("assessments");
  const [search, setSearch] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invite, setInvite] = useState({ name: "", email: "", track: TRACKS[0].id });
  const [invitations, setInvitations] = useState(readInvitations);
  const [notice, setNotice] = useState("");

  const filteredQuestions = useMemo(
    () => QUESTIONS.filter((question) =>
      `${question.section} ${question.q}`.toLowerCase().includes(search.trim().toLowerCase())
    ),
    [search]
  );
  const filteredHistory = useMemo(
    () => history.filter((report) =>
      `${report.candidate.name} ${report.candidate.email} ${report.trackName}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    ),
    [history, search]
  );
  const averageScore = history.length
    ? Math.round(history.reduce((total, report) => total + report.summary.percentage, 0) / history.length)
    : 0;

  const createInvitation = (event) => {
    event.preventDefault();
    const email = invite.email.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice("Enter a valid candidate email address.");
      return;
    }
    const track = TRACKS.find((item) => item.id === invite.track) || TRACKS[0];
    const next = [{
      id: `${Date.now()}`,
      name: invite.name.trim() || email.split("@")[0],
      email,
      track: track.id,
      trackName: track.name,
      createdAt: new Date().toISOString(),
    }, ...invitations];
    try {
      localStorage.setItem(INVITATIONS_KEY, JSON.stringify(next));
    } catch {
      setNotice("The invitation could not be saved in this browser.");
      return;
    }
    setInvitations(next);
    setInvite({ name: "", email: "", track: TRACKS[0].id });
    setInviteOpen(false);
    setNotice(`Assessment invitation prepared for ${email}.`);
  };

  const exportResults = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hireiq-assessment-results.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderAssessmentRows = () => (
    <div className="portal-table-wrap">
      <table className="portal-table">
        <thead>
          <tr><th>Assessment</th><th>Questions</th><th>Duration</th><th>Question bank</th></tr>
        </thead>
        <tbody>
          {TRACKS.filter((track) => track.name.toLowerCase().includes(search.trim().toLowerCase())).map((track) => (
            <tr key={track.id}>
              <td><strong>{track.name}</strong><span className="table-subtext">{track.description}</span></td>
              <td>{getQuestionsForTrack(track.id).length} questions</td>
              <td>{track.durationMinutes} minutes</td>
              <td><span className="status-tag success">Ready</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <button type="button" className="portal-brand" onClick={onReturnHome}>
          <span className="portal-brand-mark">HQ</span><span>HireIQ <small>Admin</small></span>
        </button>
        <nav className="admin-nav" aria-label="Admin sections">
          {[
            ["assessments", "▤", "Assessments"],
            ["questions", "?", "Question bank"],
            ["candidates", "◎", "Candidates & results"],
          ].map(([id, icon, label]) => (
            <button
              key={id}
              type="button"
              className={`admin-nav-item ${tab === id ? "active" : ""}`}
              onClick={() => { setTab(id); setSearch(""); }}
            >
              <span aria-hidden="true">{icon}</span>{label}
              {id === "candidates" && <span className="admin-nav-count">{history.length}</span>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <p>Local demo workspace</p>
          <button type="button" className="portal-nav-link" onClick={onOpenDashboard}>Candidate view</button>
          <button type="button" className="portal-nav-link" onClick={onReturnHome}>Back to home</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-heading">
          <div>
            <span className="portal-eyebrow">Workspace overview</span>
            <h1>{tab === "assessments" ? "Assessment management" : tab === "questions" ? "Question bank" : "Candidates & submissions"}</h1>
            <p>Manage assessment tracks and review saved candidate results in this browser.</p>
          </div>
          <div className="portal-actions">
            <button type="button" className="portal-button secondary compact admin-candidate-link" onClick={onOpenDashboard}>
              Candidate view
            </button>
            <button type="button" className="portal-button secondary compact" onClick={onLogout}>
              Sign out
            </button>
            <button type="button" className="portal-button secondary" onClick={exportResults}>Export results</button>
            <button type="button" className="portal-button primary" onClick={() => { setInviteOpen(true); setNotice(""); }}>
              + Invite candidate
            </button>
          </div>
        </header>

        <section className="admin-stats">
          <article className="portal-card admin-stat"><span>Assessment tracks</span><strong>{TRACKS.length}</strong><small>Available in the question bank</small></article>
          <article className="portal-card admin-stat"><span>Submissions</span><strong>{history.length}</strong><small>Saved reports in this browser</small></article>
          <article className="portal-card admin-stat"><span>Average score</span><strong>{history.length ? `${averageScore}%` : "—"}</strong><small>Across submitted assessments</small></article>
          <article className="portal-card admin-stat"><span>Active session</span><strong>{activeSession ? "1" : "0"}</strong><small>{activeSession ? "Assessment currently in progress" : "No active assessment"}</small></article>
        </section>

        <section className="portal-card admin-content">
          <div className="admin-tabs" role="tablist" aria-label="Admin content">
            {[
              ["assessments", `Assessments (${TRACKS.length})`],
              ["questions", `Question bank (${QUESTIONS.length})`],
              ["candidates", `Candidates & submissions (${history.length})`],
            ].map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                type="button"
                className={`admin-tab ${tab === id ? "active" : ""}`}
                onClick={() => { setTab(id); setSearch(""); }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="admin-content-toolbar">
            <label className="portal-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={tab === "questions" ? "Search questions or sections" : "Search assessments or candidates"}
                aria-label="Search current admin list"
              />
            </label>
            {tab === "assessments" && <span className="portal-count">{TRACKS.length} active tracks</span>}
          </div>

          {tab === "assessments" && renderAssessmentRows()}
          {tab === "questions" && (
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead><tr><th>Question</th><th>Section</th><th>Difficulty</th><th>Marks</th></tr></thead>
                <tbody>
                  {filteredQuestions.map((question) => (
                    <tr key={question.id}>
                      <td><strong>Q{question.id}. {question.q}</strong></td>
                      <td>{question.section}</td>
                      <td><span className={`status-tag difficulty-${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></td>
                      <td>{question.marks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredQuestions.length === 0 && <div className="portal-empty">No questions match your search.</div>}
            </div>
          )}
          {tab === "candidates" && (
            <>
              {filteredHistory.length ? (
                <div className="portal-table-wrap">
                  <table className="portal-table">
                    <thead><tr><th>Candidate</th><th>Assessment</th><th>Completed</th><th>Score</th><th>Integrity</th><th /></tr></thead>
                    <tbody>
                      {filteredHistory.map((report) => (
                        <tr key={report.id}>
                          <td><strong>{report.candidate.name}</strong><span className="table-subtext">{report.candidate.email}</span></td>
                          <td>{report.trackName}</td>
                          <td>{new Date(report.completedAt).toLocaleDateString()}</td>
                          <td className="table-score">{report.summary.earnedMarks}/{report.summary.totalMarks} · {report.summary.percentage}%</td>
                          <td>{report.summary.tabSwitches} tab switches</td>
                          <td><button className="table-action" type="button" onClick={() => onOpenReport(report)}>Review</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="portal-empty">No submissions yet. Completed assessment reports will appear here.</div>
              )}
              {invitations.length > 0 && (
                <div className="invitation-list">
                  <h3>Prepared invitations</h3>
                  {invitations.map((item) => (
                    <div className="invitation-row" key={item.id}>
                      <span><strong>{item.name}</strong><small>{item.email}</small></span>
                      <span>{item.trackName}</span>
                      <span className="status-tag">Prepared</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
        {notice && <p className="portal-notice" role="status">{notice}</p>}
      </main>

      {inviteOpen && (
        <div className="portal-modal-backdrop" role="presentation" onClick={(event) => {
          if (event.target === event.currentTarget) setInviteOpen(false);
        }}>
          <section className="portal-modal" role="dialog" aria-modal="true" aria-labelledby="invite-title">
            <button className="portal-modal-close" type="button" onClick={() => setInviteOpen(false)} aria-label="Close dialog">×</button>
            <span className="portal-eyebrow">Candidate invitation</span>
            <h2 id="invite-title">Prepare an assessment invite</h2>
            <p>Save a candidate and track assignment to this local demo workspace.</p>
            <form className="portal-form" onSubmit={createInvitation}>
              <label>Candidate name<input value={invite.name} onChange={(event) => setInvite({ ...invite, name: event.target.value })} placeholder="Alex Rivera" /></label>
              <label>Email address<input required type="email" value={invite.email} onChange={(event) => setInvite({ ...invite, email: event.target.value })} placeholder="alex@example.com" /></label>
              <label>Assessment track<select value={invite.track} onChange={(event) => setInvite({ ...invite, track: event.target.value })}>{TRACKS.map((track) => <option value={track.id} key={track.id}>{track.name}</option>)}</select></label>
              <div className="portal-actions">
                <button type="button" className="portal-button secondary" onClick={() => setInviteOpen(false)}>Cancel</button>
                <button type="submit" className="portal-button primary">Save invitation</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
