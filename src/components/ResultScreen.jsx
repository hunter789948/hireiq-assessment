import { useState } from "react";
import { LETTERS, fmtDurationVerbose } from "../utils/format.js";
import { FormattedText } from "../utils/text.jsx";
import {
  CopyIcon,
  JsonIcon,
  PrintIcon,
  PlusCircleIcon,
  VerifiedIcon,
  LayersIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ClockIcon,
  ShieldIcon,
  SectionIcon,
  CancelIcon,
  SkipIcon,
  StarIcon,
} from "./Icons.jsx";

export default function ResultScreen({ report, onRestart }) {
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const {
    candidate,
    trackName,
    completedAt,
    autoSubmitted,
    questions,
    answers,
    marked,
    summary,
  } = report;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset =
    circumference - (summary.percentage / 100) * circumference;

  const filteredQuestions = questions
    .map((q, idx) => ({
      q,
      idx,
      chosen: answers[idx],
      isMarked: Boolean(marked[idx]),
      isAnswered: answers[idx] !== null && answers[idx] !== undefined,
      isCorrect: answers[idx] === q.ans,
    }))
    .filter((item) => {
      if (filter === "correct") return item.isCorrect;
      if (filter === "incorrect") return item.isAnswered && !item.isCorrect;
      if (filter === "skipped") return !item.isAnswered;
      if (filter === "marked") return item.isMarked;
      return true;
    });

  const handleExportJson = () => {
    const payload = {
      platform: "HireIQ Assessment",
      candidate,
      track: trackName,
      completedAt,
      autoSubmitted,
      summary: {
        earnedMarks: summary.earnedMarks,
        totalMarks: summary.totalMarks,
        percentage: summary.percentage,
        accuracy: summary.accuracy,
        band: summary.band.label,
        correctCount: summary.correctCount,
        incorrectCount: summary.incorrectCount,
        skippedCount: summary.skippedCount,
        elapsedSeconds: summary.elapsedSeconds,
        tabSwitches: summary.tabSwitches,
        sections: summary.sections,
      },
      responses: questions.map((q, idx) => ({
        questionId: q.id,
        section: q.section,
        question: q.q,
        selectedOption: answers[idx] !== null ? LETTERS[answers[idx]] : null,
        correctOption: LETTERS[q.ans],
        isCorrect: answers[idx] === q.ans,
        marksAwarded: answers[idx] === q.ans ? q.marks : 0,
        maxMarks: q.marks,
        markedForReview: Boolean(marked[idx]),
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (candidate.name || "candidate")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    a.href = url;
    a.download = `hireiq-report-${safeName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    const lines = [
      `HireIQ Assessment Report`,
      `Candidate: ${candidate.name} (${candidate.email}) — ${candidate.company}`,
      `Track: ${trackName}`,
      `Score: ${summary.earnedMarks}/${summary.totalMarks} (${summary.percentage}%) — ${summary.band.label}`,
      `Correct: ${summary.correctCount} | Incorrect: ${summary.incorrectCount} | Skipped: ${summary.skippedCount}`,
      `Time Taken: ${fmtDurationVerbose(summary.elapsedSeconds)} | Tab Switches: ${summary.tabSwitches}`,
      ``,
      `Section Breakdown:`,
      ...summary.sections.map(
        (s) =>
          `- ${s.name}: ${s.earnedMarks}/${s.totalMarks} marks (${s.correct}/${s.total} correct)`
      ),
    ].join("\n");

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(lines);
      } else {
        const ta = document.createElement("textarea");
        ta.value = lines;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hiq-result-shell">
      {/* TOP REPORT ACTION BAR */}
      <header className="hiq-header">
        <div className="hiq-header-inner">
          <div className="hiq-brand">
            <span className="hiq-brand-mark">HQ</span>
            <div className="hiq-brand-text">
              <span className="hiq-brand-name">HireIQ Diagnostic Report</span>
              <span className="hiq-brand-sub tabular-nums">
                Completed {new Date(completedAt).toLocaleString()}
                {autoSubmitted ? " · Auto-submitted on timer expiry" : ""}
              </span>
            </div>
          </div>

          <div className="hiq-result-actions no-print">
            <button type="button" className="hiq-btn-secondary" onClick={handleCopySummary}>
              <CopyIcon size={15} />
              <span>{copied ? "Copied Summary" : "Copy Summary"}</span>
            </button>
            <button type="button" className="hiq-btn-secondary" onClick={handleExportJson}>
              <JsonIcon size={15} />
              <span>Export JSON</span>
            </button>
            <button type="button" className="hiq-btn-secondary" onClick={() => window.print()}>
              <PrintIcon size={15} />
              <span>Print / PDF</span>
            </button>
            <button type="button" className="hiq-btn-primary" onClick={onRestart}>
              <PlusCircleIcon size={15} />
              <span>New Assessment</span>
            </button>
          </div>
        </div>
      </header>

      <main className="hiq-result-main">
        {/* HERO SCORE CARD */}
        <section className="hiq-score-hero">
          <div className="hiq-gauge-wrap">
            <svg
              className="hiq-gauge"
              viewBox="0 0 120 120"
              aria-label={`Score ${summary.percentage} percent`}
            >
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="var(--surface-high)"
                strokeWidth="8"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={summary.band.color}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="hiq-gauge-center">
              <span className="hiq-gauge-pct">{summary.percentage}%</span>
              <span className="hiq-gauge-pts">
                {summary.earnedMarks}/{summary.totalMarks} pts
              </span>
            </div>
          </div>

          <div className="hiq-hero-details">
            <div className="hiq-hero-badges">
              <span
                className="hiq-band-chip large"
                style={{
                  color: summary.band.color,
                  background: summary.band.bg,
                  borderColor: summary.band.border,
                }}
              >
                <VerifiedIcon size={14} />
                <span>{summary.band.label}</span>
              </span>
              <span className="hiq-track-chip">
                <LayersIcon size={14} />
                <span>{trackName}</span>
              </span>
            </div>

            <h1 className="hiq-result-name">{candidate.name}</h1>
            <p className="hiq-result-meta">
              {candidate.email} · {candidate.company}
            </p>
            <p className="hiq-result-summary">{summary.band.summary}</p>
          </div>
        </section>

        {/* 4-CARD KPI STRIP */}
        <section className="hiq-kpi-grid">
          <div className="hiq-kpi-card">
            <div className="hiq-kpi-top">
              <span className="hiq-kpi-label">Correct Answers</span>
              <CheckCircleIcon size={18} style={{ color: "var(--secondary)" }} />
            </div>
            <div>
              <strong className="hiq-kpi-val" style={{ color: "var(--secondary)" }}>
                {summary.correctCount} / {summary.totalQuestions}
              </strong>
              <span className="hiq-kpi-sub">{summary.accuracy}% attempt accuracy</span>
            </div>
          </div>

          <div className="hiq-kpi-card">
            <div className="hiq-kpi-top">
              <span className="hiq-kpi-label">Incorrect / Skipped</span>
              <AlertCircleIcon size={18} style={{ color: "var(--amber)" }} />
            </div>
            <div>
              <strong className="hiq-kpi-val" style={{ color: "var(--amber)" }}>
                {summary.incorrectCount} / {summary.skippedCount}
              </strong>
              <span className="hiq-kpi-sub">
                {summary.answeredCount} of {summary.totalQuestions} attempted
              </span>
            </div>
          </div>

          <div className="hiq-kpi-card">
            <div className="hiq-kpi-top">
              <span className="hiq-kpi-label">Completion Time</span>
              <ClockIcon size={18} style={{ color: "var(--tertiary)" }} />
            </div>
            <div>
              <strong className="hiq-kpi-val" style={{ color: "var(--tertiary)" }}>
                {fmtDurationVerbose(summary.elapsedSeconds)}
              </strong>
              <span className="hiq-kpi-sub">
                {Math.round(summary.elapsedSeconds / Math.max(1, summary.totalQuestions))}s avg / question
              </span>
            </div>
          </div>

          <div className="hiq-kpi-card">
            <div className="hiq-kpi-top">
              <span className="hiq-kpi-label">Session Integrity</span>
              <ShieldIcon
                size={18}
                style={{
                  color: summary.tabSwitches === 0 ? "var(--secondary)" : "var(--error)",
                }}
              />
            </div>
            <div>
              <strong
                className="hiq-kpi-val"
                style={{
                  color: summary.tabSwitches === 0 ? "var(--secondary)" : "var(--error)",
                }}
              >
                {summary.tabSwitches === 0 ? "Clean" : `${summary.tabSwitches} switches`}
              </strong>
              <span className="hiq-kpi-sub">
                {summary.markedCount} flagged for review
              </span>
            </div>
          </div>
        </section>

        {/* COMPETENCY BREAKDOWN BY DOMAIN */}
        <section className="hiq-section-card">
          <div className="hiq-section-card-head">
            <h2>Competency Breakdown by Domain</h2>
            <span className="hiq-muted">Weighted by question marks</span>
          </div>

          <div className="hiq-domain-list">
            {summary.sections.map((sec) => {
              const secPct =
                sec.totalMarks > 0
                  ? Math.round((sec.earnedMarks / sec.totalMarks) * 100)
                  : 0;
              return (
                <div key={sec.sectionId} className="hiq-domain-row">
                  <div className="hiq-domain-top">
                    <div className="hiq-domain-title">
                      <span style={{ color: sec.color, display: "inline-flex" }}>
                        <SectionIcon sectionId={sec.sectionId} size={18} />
                      </span>
                      <span>{sec.name}</span>
                    </div>
                    <div className="hiq-domain-score">
                      <span className="hiq-muted">
                        {sec.correct} / {sec.total} correct
                      </span>
                      <strong>
                        {sec.earnedMarks}/{sec.totalMarks} ({secPct}%)
                      </strong>
                    </div>
                  </div>
                  <div className="hiq-domain-bar">
                    <div
                      className="hiq-domain-fill"
                      style={{
                        width: `${secPct}%`,
                        background: sec.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* DETAILED ANSWER REVIEW */}
        <section className="hiq-review-section">
          <div className="hiq-review-head">
            <div>
              <h2>Detailed Answer Review</h2>
              <p className="hiq-muted">
                Inspect every response alongside the official rationale.
              </p>
            </div>

            <div className="hiq-filter-pills no-print">
              {[
                { id: "all", label: `All (${questions.length})` },
                { id: "incorrect", label: `Incorrect (${summary.incorrectCount})` },
                { id: "correct", label: `Correct (${summary.correctCount})` },
                { id: "skipped", label: `Skipped (${summary.skippedCount})` },
                { id: "marked", label: `Marked (${summary.markedCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`hiq-filter-btn ${filter === tab.id ? "active" : ""}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="hiq-empty-review">
              No questions match this filter.
            </div>
          ) : (
            <div className="hiq-review-list">
              {filteredQuestions.map(({ q, idx, chosen, isMarked, isAnswered, isCorrect }) => {
                let statusLabel = "Skipped";
                let statusCls = "skipped";
                if (isAnswered) {
                  statusLabel = isCorrect ? `+${q.marks} Marks` : "Incorrect (0)";
                  statusCls = isCorrect ? "correct" : "incorrect";
                }

                return (
                  <article key={q.id} className="hiq-review-card">
                    <div className="hiq-review-top">
                      <div className="hiq-q-badges">
                        <span className="hiq-review-num">Q{idx + 1}</span>
                        <span
                          className="hiq-section-pill"
                          style={{
                            color: q.color,
                            borderColor: `${q.color}40`,
                            background: `${q.color}18`,
                          }}
                        >
                          <SectionIcon sectionId={q.sectionId} size={13} />
                          <span>{q.section}</span>
                        </span>
                        {isMarked && (
                          <span className="hiq-flag-chip">
                            <StarIcon size={11} filled /> Marked
                          </span>
                        )}
                      </div>

                      <span className={`hiq-status-badge ${statusCls}`}>
                        {statusCls === "correct" && <CheckCircleIcon size={14} />}
                        {statusCls === "incorrect" && <CancelIcon size={14} />}
                        {statusCls === "skipped" && <SkipIcon size={14} />}
                        <span>{statusLabel}</span>
                      </span>
                    </div>

                    <h3 className="hiq-review-q">
                      <FormattedText text={q.q} />
                    </h3>

                    {q.code && (
                      <div className="hiq-code-block">
                        <pre>
                          <code>{q.code}</code>
                        </pre>
                      </div>
                    )}

                    <div className="hiq-review-opts">
                      {q.opts.map((opt, optIdx) => {
                        const isRight = optIdx === q.ans;
                        const isPicked = optIdx === chosen;
                        let optCls = "hiq-rev-opt";
                        if (isRight) optCls += " right";
                        else if (isPicked && !isRight) optCls += " wrong";

                        return (
                          <div key={optIdx} className={optCls}>
                            <div className="hiq-rev-opt-left">
                              <span className="hiq-option-key small">
                                {LETTERS[optIdx]}
                              </span>
                              <span>
                                <FormattedText text={opt} />
                              </span>
                            </div>

                            {isRight && isPicked && (
                              <span className="hiq-rev-tag">Selected · Correct</span>
                            )}
                            {isRight && !isPicked && (
                              <span className="hiq-rev-tag">Correct Answer</span>
                            )}
                            {isPicked && !isRight && (
                              <span className="hiq-rev-tag">Your Answer</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="hiq-explanation">
                      <strong>Rationale:</strong> <FormattedText text={q.explanation} />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
