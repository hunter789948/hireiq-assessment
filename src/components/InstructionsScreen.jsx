import { useMemo, useState } from "react";
import { getQuestionsForTrack } from "../data/questions.js";

export default function InstructionsScreen({ candidate, track, onCancel, onStart }) {
  const [accepted, setAccepted] = useState(false);
  const questions = useMemo(() => getQuestionsForTrack(track.id), [track.id]);
  const totalMarks = questions.reduce((total, question) => total + question.marks, 0);

  return (
    <div className="portal-page">
      <header className="portal-topbar">
        <button type="button" className="portal-brand" onClick={onCancel} aria-label="Back to HireIQ">
          <span className="portal-brand-mark">HQ</span>
          <span>HireIQ</span>
        </button>
        <span className="portal-topbar-note">Assessment setup</span>
      </header>

      <main className="instructions-wrap">
        <button type="button" className="portal-back" onClick={onCancel}>
          ← Back
        </button>
        <section className="portal-card instructions-card">
          <div className="instructions-content">
            <header className="instructions-heading">
              <span className="portal-eyebrow">Technical &amp; Design Evaluation</span>
              <h1>{track.name} Assessment</h1>
              <p>
                Welcome, {candidate.name}. Review the assessment details and guidelines before
                starting your timed session.
              </p>
            </header>

            <div className="instructions-stats">
              <div>
                <span>Duration</span>
                <strong>{track.durationMinutes} minutes</strong>
              </div>
              <div>
                <span>Questions</span>
                <strong>{questions.length} single choice</strong>
              </div>
              <div>
                <span>Total marks</span>
                <strong>{totalMarks} points</strong>
              </div>
            </div>

            <section className="instructions-section">
              <h2>Before you begin</h2>
              <ol className="instructions-list">
                <li>
                  <span>01</span>
                  <p>The timer starts as soon as you select Start assessment and cannot be paused.</p>
                </li>
                <li>
                  <span>02</span>
                  <p>Your answers and remaining time are saved in this browser as you work.</p>
                </li>
                <li>
                  <span>03</span>
                  <p>Use the question navigator to review, skip, or mark questions before submitting.</p>
                </li>
                <li>
                  <span>04</span>
                  <p>Your assessment submits automatically when the timer reaches zero.</p>
                </li>
              </ol>
            </section>

            <div className="instructions-notice" role="note">
              <strong>Submission and integrity</strong>
              <p>
                Submissions cannot be changed after confirmation. Switching away from this tab is
                recorded in the session summary.
              </p>
              <p>
                Your session is saved locally in this browser. Score computation is verified
                server-side when you submit.
              </p>
            </div>
          </div>

          <footer className="instructions-footer">
            <label className="instructions-agreement">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(event) => setAccepted(event.target.checked)}
              />
              <span>I have read and understand the assessment guidelines.</span>
            </label>
            <div className="portal-actions">
              <button type="button" className="portal-button secondary" onClick={onCancel}>
                Cancel
              </button>
              <button
                type="button"
                className="portal-button primary"
                disabled={!accepted}
                onClick={onStart}
              >
                Start assessment
              </button>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
