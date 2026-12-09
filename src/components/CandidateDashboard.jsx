import { useMemo, useState } from "react";
import { getQuestionsForTrack, TRACKS } from "../data/questions.js";
import { fmtDurationVerbose, getInitials } from "../utils/format.js";

const DEMO_CANDIDATE = {
  name: "Priya Sharma",
  email: "priya@acmelabs.io",
  company: "Acme Labs",
};

function isSameCandidate(report, candidate) {
  if (!candidate?.email) return true;
  return report.candidate.email.toLowerCase() === candidate.email.toLowerCase();
}

export default function CandidateDashboard({
  candidate,
  history,
  activeSession,
  onStartAssessment,
  onResumeAssessment,
  onOpenReport,
  onReturnHome,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const profile = candidate || DEMO_CANDIDATE;
  const candidateHistory = useMemo(
    () => history.filter((report) => isSameCandidate(report, profile)),
    [history, profile]
  );
  const activeTrackId = activeSession?.candidate?.track;
  const activeQuestions = activeTrackId ? getQuestionsForTrack(activeTrackId) : [];
  const answeredCount = activeSession?.answers?.filter((answer) => answer !== null).length || 0;
  const progress = activeQuestions.length
    ? Math.round((answeredCount / activeQuestions.length) * 100)
    : 0;

  const visibleTracks = TRACKS.filter((track) => {
    const matchesSearch = track.name.toLowerCase().includes(search.trim().toLowerCase());
    const isInProgress = activeTrackId === track.id;
    const matchesStatus =
      status === "all" ||
      (status === "in-progress" && isInProgress) ||
      (status === "available" && !isInProgress);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="portal-page">
      <header className="portal-topbar">
        <button
          type="button"
          className="portal-brand"
          onClick={activeSession ? onResumeAssessment : onReturnHome}
        >
          <span className="portal-brand-mark">HQ</span>
          <span>HireIQ</span>
        </button>
        <nav className="portal-top-actions" aria-label="Main navigation">
          <button type="button" className="portal-nav-link active">Candidate dashboard</button>
          <button
            type="button"
            className="portal-button secondary compact"
            onClick={activeSession ? onResumeAssessment : onReturnHome}
          >
            {activeSession ? "Continue assessment" : "Back to home"}
          </button>
        </nav>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-welcome">
          <div>
            <span className="portal-eyebrow">Candidate workspace</span>
            <h1>Welcome back, {profile.name}</h1>
            <p>
              {profile.company || "Your assessment workspace"} · Find an assessment or continue
              where you left off.
            </p>
          </div>
          {profile.email && <span className="dashboard-profile">{profile.email}</span>}
        </section>

        <section className="dashboard-toolbar" aria-label="Assessment filters">
          <label className="portal-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search assessments"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search assessments"
            />
          </label>
          <select
            className="portal-select"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter by assessment status"
          >
            <option value="all">All statuses</option>
            <option value="in-progress">In progress</option>
            <option value="available">Available</option>
          </select>
        </section>

        {activeSession && (
          <p className="portal-notice" role="status">
            Your timed assessment is still running. Continue it before starting another track.
          </p>
        )}

        <section className="dashboard-section">
          <div className="portal-section-heading">
            <div>
              <h2>Assessments</h2>
              <p>Choose a track tailored to the role you are preparing for.</p>
            </div>
            <span className="portal-count">{visibleTracks.length} tracks</span>
          </div>
          {visibleTracks.length === 0 ? (
            <div className="portal-empty">No assessments match your search.</div>
          ) : (
            <div className="assessment-grid">
              {visibleTracks.map((track) => {
                const questions = getQuestionsForTrack(track.id);
                const inProgress = activeTrackId === track.id;
                const blockedByOtherSession = activeTrackId && !inProgress;
                return (
                  <article className="assessment-card" key={track.id}>
                    <div className="assessment-card-head">
                      <span className={`status-tag ${inProgress ? "in-progress" : ""}`}>
                        {inProgress ? "In progress" : "Available"}
                      </span>
                      {inProgress && (
                        <span className="assessment-time">{Math.floor(activeSession.timeLeft / 60)} min left</span>
                      )}
                    </div>
                    <div>
                      <h3>{track.name}</h3>
                      <p>{track.durationMinutes} min · {questions.length} questions</p>
                      <p className="assessment-description">{track.description}</p>
                    </div>
                    {inProgress ? (
                      <div className="assessment-progress">
                        <div className="progress-copy">
                          <span>{answeredCount} of {activeQuestions.length} answered</span>
                          <strong>{progress}%</strong>
                        </div>
                        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
                        <button className="portal-button primary full" type="button" onClick={onResumeAssessment}>
                          Continue assessment <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        className="portal-button secondary full"
                        type="button"
                        disabled={Boolean(blockedByOtherSession)}
                        onClick={() => onStartAssessment(track.id)}
                        title={blockedByOtherSession ? "Finish your current assessment first" : undefined}
                      >
                        {blockedByOtherSession ? "Finish current assessment first" : "Start assessment"}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="dashboard-section">
          <div className="portal-section-heading">
            <div>
              <h2>Completed assessments</h2>
              <p>Your saved diagnostic reports and recent activity.</p>
            </div>
            <span className="portal-count">{candidateHistory.length} reports</span>
          </div>
          {candidateHistory.length === 0 ? (
            <div className="portal-empty">
              No completed assessments yet. Your reports will appear here after you submit a test.
            </div>
          ) : (
            <div className="portal-table-wrap">
              <table className="portal-table">
                <thead>
                  <tr>
                    <th>Assessment</th>
                    <th>Completed</th>
                    <th>Score</th>
                    <th>Result</th>
                    <th><span className="visually-hidden">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {candidateHistory.map((report) => (
                    <tr key={report.id}>
                      <td>
                        <div className="table-person">
                          <span className="portal-avatar">{getInitials(report.candidate.name)}</span>
                          <span>{report.trackName}</span>
                        </div>
                      </td>
                      <td>{new Date(report.completedAt).toLocaleDateString()}</td>
                      <td className="table-score">
                        {report.summary.earnedMarks}/{report.summary.totalMarks} · {report.summary.percentage}%
                      </td>
                      <td>
                        <span className="status-tag success">{report.summary.band.label}</span>
                      </td>
                      <td>
                        <button className="table-action" type="button" onClick={() => onOpenReport(report)}>
                          View results
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mobile-report-list">
                {candidateHistory.map((report) => (
                  <article className="mobile-report-card" key={report.id}>
                    <div>
                      <strong>{report.trackName}</strong>
                      <span>{new Date(report.completedAt).toLocaleDateString()} · {fmtDurationVerbose(report.summary.elapsedSeconds)}</span>
                    </div>
                    <strong>{report.summary.percentage}%</strong>
                    <button className="table-action" type="button" onClick={() => onOpenReport(report)}>
                      View results →
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
