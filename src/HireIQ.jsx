import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import "./hireiq.css";
import {
  getTrackById,
  getQuestionsForTrack,
  computeAssessmentSummary,
} from "./data/questions.js";
import LandingScreen from "./components/LandingScreen.jsx";
import TestScreen from "./components/TestScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import InstructionsScreen from "./components/InstructionsScreen.jsx";
import CandidateDashboard from "./components/CandidateDashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import AdminAccess from "./components/AdminAccess.jsx";
import "./portal.css";

const SESSION_KEY = "hireiq_active_session_v1";
const HISTORY_KEY = "hireiq_attempt_history_v1";
const CANDIDATE_KEY = "hireiq_candidate_v1";

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export default function HireIQ() {
  const [session, setSession] = useState(() => loadJson(SESSION_KEY, null));
  const [history, setHistory] = useState(() => loadJson(HISTORY_KEY, []));
  const [activeReport, setActiveReport] = useState(null);
  const [page, setPage] = useState(() =>
    window.location.pathname.replace(/\/+$/, "") === "/admin"
      ? "admin"
      : session?.candidate
        ? "test"
        : "landing"
  );
  const [pendingCandidate, setPendingCandidate] = useState(null);
  const [returnPage, setReturnPage] = useState("landing");
  const [lastCandidate, setLastCandidate] = useState(() => loadJson(CANDIDATE_KEY, null));

  const sessionRef = useRef(session);
  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  // Server-side assessment verification — validates score computation
  // so candidates cannot forge summaries by editing localStorage
  useEffect(() => {
    if (!activeReport) return;
    const controller = new AbortController();
    const verifyAssessment = async () => {
      try {
        const response = await fetch("/api/assessment/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            track: activeReport.trackId,
            answers: activeReport.answers,
            marked: activeReport.marked,
            elapsedSeconds: activeReport.summary?.elapsedSeconds ?? 0,
            tabSwitches: activeReport.summary?.tabSwitches ?? 0,
          }),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Verification failed");
        const { verified, summary } = await response.json();
        if (verified) {
          setActiveReport((prev) => {
            if (!prev || prev.id !== activeReport.id) return prev;
            return { ...prev, summary };
          });
        }
      } catch {
        // Verification failed silently — keep local summary
        // (e.g., offline, network error, server issue)
      }
    };
    verifyAssessment();
    return () => controller.abort();
  }, [activeReport]);

  const screen =
    activeReport ? "result" : session?.candidate && page === "test" ? "test" : page;

  const activeTrack = useMemo(
    () => (session?.candidate ? getTrackById(session.candidate.track) : null),
    [session]
  );

  const activeQuestions = useMemo(
    () => (activeTrack ? getQuestionsForTrack(activeTrack.id) : []),
    [activeTrack]
  );

  const handleStart = useCallback((candidate, source = "landing") => {
    if (sessionRef.current?.candidate) {
      setPage("dashboard");
      return;
    }
    setPendingCandidate(candidate);
    setReturnPage(source);
    setActiveReport(null);
    setPage("instructions");
  }, []);

  const handleBeginAssessment = useCallback(() => {
    if (!pendingCandidate) return;
    const candidate = pendingCandidate;
    const track = getTrackById(candidate.track);
    const questions = getQuestionsForTrack(track.id);
    const newSession = {
      candidate,
      startedAt: Date.now(),
      current: 0,
      answers: Array(questions.length).fill(null),
      marked: Array(questions.length).fill(false),
      timeLeft: track.durationMinutes * 60,
      tabSwitches: 0,
    };
    sessionRef.current = newSession;
    setActiveReport(null);
    setSession(newSession);
    setLastCandidate(candidate);
    setPendingCandidate(null);
    setPage("test");
    saveJson(CANDIDATE_KEY, candidate);
    saveJson(SESSION_KEY, newSession);
  }, [pendingCandidate]);

  const handleStartFromDashboard = useCallback((trackId) => {
    const candidate = {
      ...(lastCandidate || {
        name: "Priya Sharma",
        email: "priya@acmelabs.io",
        company: "Acme Labs",
      }),
      track: trackId,
    };
    handleStart(candidate, "dashboard");
  }, [handleStart, lastCandidate]);

  const handleProgressChange = useCallback((progress) => {
    const currentSession = sessionRef.current;
    if (!currentSession) return;
    const updated = { ...currentSession, ...progress };
    sessionRef.current = updated;
    saveJson(SESSION_KEY, updated);
  }, []);

  const handleSubmit = useCallback(
    ({ answers, marked, elapsedSeconds, tabSwitches, autoSubmitted }) => {
      const currentSession = sessionRef.current;
      if (!currentSession?.candidate) return;

      const track = getTrackById(currentSession.candidate.track);
      const questions = getQuestionsForTrack(track.id);
      const summary = computeAssessmentSummary(
        questions,
        answers,
        marked,
        elapsedSeconds,
        tabSwitches
      );

      const report = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        candidate: currentSession.candidate,
        trackId: track.id,
        trackName: track.name,
        completedAt: new Date().toISOString(),
        autoSubmitted,
        questions,
        answers,
        marked,
        summary,
      };

      try {
        localStorage.removeItem(SESSION_KEY);
      } catch {
        // ignore
      }
      sessionRef.current = null;
      setSession(null);
      setActiveReport(report);

      setHistory((prev) => {
        const next = [report, ...prev].slice(0, 10);
        saveJson(HISTORY_KEY, next);
        return next;
      });
    },
    []
  );

  const handleRestart = useCallback(() => {
    setActiveReport(null);
    sessionRef.current = null;
    setSession(null);
    setPage("landing");
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <>
      {screen === "landing" && (
        <LandingScreen
          onStart={(candidate) => handleStart(candidate, "landing")}
          onOpenDashboard={() => setPage("dashboard")}
          history={history}
          onOpenHistoryReport={(report) => setActiveReport(report)}
          onClearHistory={handleClearHistory}
        />
      )}

      {screen === "instructions" && pendingCandidate && (
        <InstructionsScreen
          candidate={pendingCandidate}
          track={getTrackById(pendingCandidate.track)}
          onCancel={() => {
            setPendingCandidate(null);
            setPage(returnPage);
          }}
          onStart={handleBeginAssessment}
        />
      )}

      {screen === "dashboard" && (
        <CandidateDashboard
          candidate={lastCandidate || history[0]?.candidate}
          history={history}
          activeSession={session}
          onStartAssessment={handleStartFromDashboard}
          onResumeAssessment={() => setPage("test")}
          onOpenReport={setActiveReport}
          onReturnHome={() => setPage("landing")}
        />
      )}

      {screen === "admin" && (
        <AdminAccess>
          {({ onLogout }) => (
            <AdminDashboard
              history={history}
              activeSession={session}
              onOpenReport={setActiveReport}
              onReturnHome={() => setPage("landing")}
              onOpenDashboard={() => setPage("dashboard")}
              onLogout={onLogout}
            />
          )}
        </AdminAccess>
      )}

      {session?.candidate && activeTrack && !activeReport && (
        <div
          className={`session-screen ${screen === "test" ? "active" : "suspended"}`}
          aria-hidden={screen !== "test"}
        >
          <TestScreen
            candidate={session.candidate}
            track={activeTrack}
            questions={activeQuestions}
            initialState={session}
            onProgressChange={handleProgressChange}
            onSubmit={handleSubmit}
            onOpenDashboard={() => setPage("dashboard")}
            isActive={screen === "test"}
          />
        </div>
      )}

      {screen === "result" && activeReport && (
        <ResultScreen report={activeReport} onRestart={handleRestart} />
      )}
    </>
  );
}
