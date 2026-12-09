import { useState, useEffect, useRef, useCallback } from "react";
import { LETTERS, fmtTime } from "../utils/format.js";
import { FormattedText } from "../utils/text.jsx";
import { SectionIcon, StarIcon, EyeOffIcon } from "./Icons.jsx";

export default function TestScreen({
  candidate,
  track,
  questions,
  initialState,
  onProgressChange,
  onSubmit,
  onOpenDashboard,
  isActive = true,
}) {
  const totalSeconds = track.durationMinutes * 60;

  const [current, setCurrent] = useState(
    () => Math.min(initialState?.current ?? 0, Math.max(0, questions.length - 1))
  );
  const [answers, setAnswers] = useState(() =>
    Array.isArray(initialState?.answers)
      ? Array.from({ length: questions.length }, (_, index) => initialState.answers[index] ?? null)
      : Array(questions.length).fill(null)
  );
  const [marked, setMarked] = useState(() =>
    Array.isArray(initialState?.marked)
      ? Array.from({ length: questions.length }, (_, index) => Boolean(initialState.marked[index]))
      : Array(questions.length).fill(false)
  );
  const [timeLeft, setTimeLeft] = useState(() =>
    typeof initialState?.timeLeft === "number" ? initialState.timeLeft : totalSeconds
  );
  const [tabSwitches, setTabSwitches] = useState(() => initialState?.tabSwitches ?? 0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [sectionFilter, setSectionFilter] = useState("all");
  const [tabAlert, setTabAlert] = useState(false);

  const submittedRef = useRef(false);
  const latestRef = useRef({
    answers,
    marked,
    timeLeft,
    tabSwitches,
  });

  useEffect(() => {
    latestRef.current = { answers, marked, timeLeft, tabSwitches };
  }, [answers, marked, timeLeft, tabSwitches]);

  const finalizeSubmission = useCallback(
    (autoSubmitted = false) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      const snap = latestRef.current;
      const elapsedSeconds = Math.max(1, totalSeconds - snap.timeLeft);
      onSubmit({
        answers: snap.answers,
        marked: snap.marked,
        elapsedSeconds,
        tabSwitches: snap.tabSwitches,
        autoSubmitted,
      });
    },
    [onSubmit, totalSeconds]
  );

  // Persist progress for reload recovery
  useEffect(() => {
    onProgressChange({
      current,
      answers,
      marked,
      timeLeft,
      tabSwitches,
    });
  }, [current, answers, marked, timeLeft, tabSwitches, onProgressChange]);

  // Countdown timer with safe ref-backed auto-submit
  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          setTimeout(() => finalizeSubmission(true), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerId);
  }, [finalizeSubmission]);

  // Track tab / window switches
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !submittedRef.current) {
        setTabSwitches((c) => c + 1);
        setTabAlert(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const selectOption = useCallback(
    (optionIdx) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[current] = optionIdx;
        return next;
      });
    },
    [current]
  );

  const clearCurrentAnswer = useCallback(() => {
    setAnswers((prev) => {
      if (prev[current] === null) return prev;
      const next = [...prev];
      next[current] = null;
      return next;
    });
  }, [current]);

  const toggleMark = useCallback(() => {
    setMarked((prev) => {
      const next = [...prev];
      next[current] = !next[current];
      return next;
    });
  }, [current]);

  // Keyboard shortcuts: A-D / 1-4, Left/Right, M
  useEffect(() => {
    if (!isActive) return undefined;
    const handleKey = (e) => {
      if (showSubmitModal) {
        if (e.key === "Escape") setShowSubmitModal(false);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      const key = e.key.toUpperCase();
      const letterIdx = LETTERS.indexOf(key);
      if (letterIdx !== -1) {
        e.preventDefault();
        selectOption(letterIdx);
        return;
      }
      if (["1", "2", "3", "4"].includes(key)) {
        e.preventDefault();
        selectOption(Number(key) - 1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrent((c) => Math.min(questions.length - 1, c + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrent((c) => Math.max(0, c - 1));
      } else if (key === "M") {
        e.preventDefault();
        toggleMark();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [questions.length, selectOption, toggleMark, showSubmitModal, isActive]);

  const q = questions[current];
  const answeredCount = answers.filter((a) => a !== null).length;
  const markedCount = marked.filter(Boolean).length;
  const unansweredCount = questions.length - answeredCount;
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  const isLowTime = timeLeft <= 300 && timeLeft > 60;
  const isCriticalTime = timeLeft <= 60;

  // Unique sections present in current track
  const trackSections = [];
  const seenSec = new Set();
  questions.forEach((item) => {
    if (!seenSec.has(item.sectionId)) {
      seenSec.add(item.sectionId);
      trackSections.push({
        id: item.sectionId,
        name: item.section,
        color: item.color,
      });
    }
  });

  const isLast = current === questions.length - 1;
  const diffCls = (q.difficulty || "Medium").toLowerCase();

  return (
    <div className="hiq-test-shell">
      {/* TOP STICKY WORKSPACE HEADER */}
      <header className="hiq-header">
        <div className="hiq-header-inner">
          <div className="hiq-topbar-left">
            <div className="hiq-brand">
              <span className="hiq-brand-mark small">HQ</span>
              <span className="hiq-brand-name">HireIQ</span>
            </div>

            <div className="hiq-divider-v" aria-hidden="true" />

            <div className="hiq-candidate-pill" title={`${candidate.name} · ${track.name}`}>
              <span className="hiq-live-dot" aria-hidden="true" />
              <span>{candidate.name}</span>
              <span className="hiq-muted">·</span>
              <span className="hiq-muted">{track.name}</span>
            </div>
          </div>

          <div className="hiq-topbar-right">
            <button
              type="button"
              className="hiq-btn-ghost dashboard-shortcut"
              onClick={onOpenDashboard}
              title="Open candidate dashboard"
            >
              Dashboard
            </button>
            <div className="hiq-progress-pill" title="Answered questions">
              <span>
                <strong>{answeredCount}</strong> / {questions.length} answered
              </span>
              <div className="hiq-mini-bar">
                <div className="hiq-mini-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            {tabSwitches > 0 && (
              <div
                className="hiq-integrity-pill"
                title="Tab switches recorded during assessment"
              >
                <EyeOffIcon size={14} />
                <span>Tab switches: {tabSwitches}</span>
              </div>
            )}

            <div
              className={`hiq-timer-pill ${isLowTime ? "warning" : ""} ${
                isCriticalTime ? "critical" : ""
              }`}
              aria-live="polite"
            >
              <span className="hiq-live-dot-wrap" aria-hidden="true">
                <span className="hiq-live-dot-ping" />
                <span className="hiq-live-dot" />
              </span>
              <span>{fmtTime(timeLeft)}</span>
            </div>

            <button
              type="button"
              className="hiq-btn-secondary"
              onClick={() => setShowSubmitModal(true)}
            >
              Finish Test
            </button>
          </div>
        </div>
      </header>

      {tabAlert && (
        <div className="hiq-tab-banner" role="status">
          <span>
            Window switch detected ({tabSwitches} recorded). Please remain on this
            assessment tab until submission.
          </span>
          <button
            type="button"
            className="hiq-banner-close"
            onClick={() => setTabAlert(false)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* MAIN 2-COLUMN WORKSPACE */}
      <div className="hiq-workspace">
        {/* LEFT: QUESTION STAGE */}
        <main className="hiq-question-stage">
          <div className="hiq-question-card">
            <div className="hiq-q-meta">
              <div className="hiq-q-badges">
                <span
                  className="hiq-section-pill"
                  style={{
                    color: q.color,
                    borderColor: `${q.color}40`,
                    background: `${q.color}18`,
                  }}
                >
                  <SectionIcon sectionId={q.sectionId} size={14} />
                  <span>{q.section}</span>
                </span>
                <span className="hiq-marks-pill">+{q.marks} Marks</span>
                <span className={`hiq-diff-pill ${diffCls}`}>{q.difficulty}</span>
              </div>

              <button
                type="button"
                onClick={toggleMark}
                className={`hiq-flag-btn ${marked[current] ? "flagged" : ""}`}
                title="Shortcut: M"
              >
                <StarIcon size={15} filled={marked[current]} />
                <span>{marked[current] ? "Marked for Review" : "Mark for Review"}</span>
              </button>
            </div>

            <div className="hiq-q-counter">
              Question {current + 1} of {questions.length}
            </div>

            <h1 className="hiq-q-text">
              <FormattedText text={q.q} />
            </h1>

            {q.code && (
              <div className="hiq-code-block">
                <div className="hiq-code-header">
                  <span>snippet.js</span>
                  <span>Code Context</span>
                </div>
                <pre>
                  <code>{q.code}</code>
                </pre>
              </div>
            )}

            <div
              className="hiq-options-list"
              role="radiogroup"
              aria-label={`Question ${current + 1} options`}
            >
              {q.opts.map((opt, idx) => {
                const isSelected = answers[current] === idx;
                return (
                  <button
                    key={`${q.id}-${idx}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => selectOption(idx)}
                    className={`hiq-option-btn ${isSelected ? "selected" : ""}`}
                  >
                    <div className="hiq-option-left">
                      <span className="hiq-option-key">{LETTERS[idx]}</span>
                      <span className="hiq-option-text">
                        <FormattedText text={opt} />
                      </span>
                    </div>
                    {isSelected && (
                      <span className="hiq-option-selected-pill">Selected</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hiq-q-footer">
              <div className="hiq-q-footer-left">
                <button
                  type="button"
                  className="hiq-btn-secondary"
                  disabled={current === 0}
                  onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="hiq-btn-ghost"
                  disabled={answers[current] === null}
                  onClick={clearCurrentAnswer}
                >
                  Clear Selection
                </button>
              </div>

              <div>
                {!isLast ? (
                  <button
                    type="button"
                    className="hiq-btn-primary"
                    onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="hiq-btn-primary"
                    onClick={() => setShowSubmitModal(true)}
                  >
                    Review &amp; Submit →
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="hiq-shortcut-bar">
            <span>
              Shortcuts: <kbd>A–D</kbd> or <kbd>1–4</kbd> select · <kbd>←</kbd> /{" "}
              <kbd>→</kbd> navigate · <kbd>M</kbd> flag
            </span>
            <span className="hiq-muted">Session auto-saved locally</span>
          </div>
        </main>

        {/* RIGHT: QUESTION NAVIGATOR PALETTE */}
        <aside className="hiq-palette">
          <div className="hiq-palette-header">
            <h3>Question Navigator</h3>
            <span className="hiq-muted tabular-nums">
              {answeredCount}/{questions.length} done
            </span>
          </div>

          <div className="hiq-palette-legend">
            <span>
              <i className="hiq-leg current" /> Current
            </span>
            <span>
              <i className="hiq-leg answered" /> Answered
            </span>
            <span>
              <StarIcon size={13} filled className="hiq-muted" style={{ color: "var(--error)" }} /> Marked
            </span>
            <span>
              <i className="hiq-leg pending" /> Pending
            </span>
          </div>

          <div className="hiq-section-tabs" role="tablist" aria-label="Domain filter">
            <button
              type="button"
              className={`hiq-sec-tab ${sectionFilter === "all" ? "active" : ""}`}
              onClick={() => setSectionFilter("all")}
            >
              All ({questions.length})
            </button>
            {trackSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`hiq-sec-tab ${sectionFilter === sec.id ? "active" : ""}`}
                onClick={() => setSectionFilter(sec.id)}
              >
                {sec.name.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className="hiq-palette-grid">
            {questions.map((item, idx) => {
              if (sectionFilter !== "all" && item.sectionId !== sectionFilter) {
                return null;
              }
              const isCurrent = idx === current;
              const isAnswered = answers[idx] !== null;
              const isMarked = marked[idx];

              let cls = "hiq-pal-num";
              if (isCurrent) cls += " current";
              else if (isAnswered) cls += " answered";

              return (
                <button
                  key={item.id}
                  type="button"
                  className={cls}
                  onClick={() => setCurrent(idx)}
                  title={`Q${idx + 1}: ${item.section}${isMarked ? " (Marked)" : ""}`}
                >
                  {idx + 1}
                  {isMarked && (
                    <span className="hiq-pal-star">
                      <StarIcon size={9} filled />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="hiq-palette-summary">
            <div className="hiq-pal-stat-box">
              <strong style={{ color: "var(--secondary)" }}>{answeredCount}</strong>
              <span>Answered</span>
            </div>
            <div className="hiq-pal-stat-box">
              <strong style={{ color: "var(--on-surface)" }}>{unansweredCount}</strong>
              <span>Unanswered</span>
            </div>
            <div className="hiq-pal-stat-box">
              <strong style={{ color: "var(--error)" }}>{markedCount}</strong>
              <span>Marked</span>
            </div>
          </div>

          <button
            type="button"
            className="hiq-btn-primary hiq-palette-submit"
            onClick={() => setShowSubmitModal(true)}
          >
            Submit Assessment
          </button>
        </aside>
      </div>

      {/* SUBMIT CONFIRMATION MODAL */}
      {showSubmitModal && (
        <div
          className="hiq-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hiq-submit-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSubmitModal(false);
          }}
        >
          <div className="hiq-modal">
            <h2 id="hiq-submit-title">Submit HireIQ Assessment?</h2>
            <p className="hiq-modal-sub">
              Review your completion summary before locking in your responses.
            </p>

            <div className="hiq-modal-stats">
              <div className="hiq-mstat">
                <span>Answered</span>
                <strong style={{ color: "var(--secondary)" }}>{answeredCount}</strong>
              </div>
              <div className="hiq-mstat">
                <span>Unanswered</span>
                <strong
                  style={{
                    color: unansweredCount > 0 ? "var(--amber)" : "var(--on-surface)",
                  }}
                >
                  {unansweredCount}
                </strong>
              </div>
              <div className="hiq-mstat">
                <span>Marked for Review</span>
                <strong style={{ color: "var(--error)" }}>{markedCount}</strong>
              </div>
              <div className="hiq-mstat">
                <span>Time Remaining</span>
                <strong>{fmtTime(timeLeft)}</strong>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="hiq-modal-warn">
                You still have {unansweredCount} unanswered question
                {unansweredCount === 1 ? "" : "s"}. There is no negative marking.
              </div>
            )}

            <div className="hiq-modal-actions">
              <button
                type="button"
                className="hiq-btn-secondary"
                onClick={() => setShowSubmitModal(false)}
              >
                Continue Test
              </button>
              <button
                type="button"
                className="hiq-btn-primary"
                onClick={() => finalizeSubmission(false)}
              >
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
