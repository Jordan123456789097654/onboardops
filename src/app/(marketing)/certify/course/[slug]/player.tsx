"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ClipboardCheck,
  BookOpen,
  XCircle,
  Lock,
  ArrowLeft,
  RotateCcw,
  Volume2,
  Square,
  Clock,
  FileDown,
  HelpCircle,
  BarChart3,
} from "lucide-react";
import type { Course } from "@/lib/certify/courses";

type KnowledgeCheck = {
  question?: string;
  prompt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type LessonWithCheck = Course["lessons"][number] & {
  knowledgeCheck?: KnowledgeCheck;
};

type QuestionWithTopic = Course["questions"][number] & {
  topic?: string;
};

type ShuffledOption = {
  label: string;
  originalIndex: number;
};

type ShuffledQuestion = {
  id: string;
  prompt: string;
  topic?: string;
  options: ShuffledOption[];
};

type TopicScore = {
  topic: string;
  correct: number;
  total: number;
  pct: number;
};

type GradeResult = {
  passed: boolean;
  score: number;
  correct: number;
  total: number;
  token?: string;
  feedback?: Record<
    string,
    { ok: boolean; correctIndex: number; explanation: string; topic?: string }
  >;
  topicScores?: TopicScore[];
  error?: string;
};

const TIMED_EXAM_SECONDS = 20 * 60;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOrderedExam(questions: QuestionWithTopic[]): ShuffledQuestion[] {
  return questions.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    topic: q.topic,
    options: q.options.map((label, originalIndex) => ({ label, originalIndex })),
  }));
}

function buildShuffledExam(questions: QuestionWithTopic[]): ShuffledQuestion[] {
  return shuffleArray(questions).map((q) => ({
    id: q.id,
    prompt: q.prompt,
    topic: q.topic,
    options: shuffleArray(
      q.options.map((label, originalIndex) => ({ label, originalIndex }))
    ),
  }));
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function CoursePlayer({ course }: { course: Course }) {
  const router = useRouter();
  const [tab, setTab] = useState<"study" | "quiz">("study");
  const [activeModule, setActiveModule] = useState(0);
  const [reviewedModules, setReviewedModules] = useState<Set<number>>(() => new Set());
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [examLocked, setExamLocked] = useState(false);

  // Knowledge check state per module index
  const [kcAnswers, setKcAnswers] = useState<Record<number, number>>({});

  // Shuffled exam state (populated on client mount / attempt reset to avoid hydration mismatch)
  const [shuffledQuestions, setShuffledQuestions] = useState<ShuffledQuestion[]>(() =>
    buildOrderedExam(course.questions as QuestionWithTopic[])
  );

  // Text-to-speech state
  const [ttsSupported, setTtsSupported] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Timed exam mode state
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TIMED_EXAM_SECONDS);
  const [timerExpired, setTimerExpired] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [attested, setAttested] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totalModules = course.lessons.length;
  const storageKey = `oo-cert-prog-${course.slug}`;
  const allModulesComplete = reviewedModules.size === totalModules;
  const examUnlocked = allModulesComplete && !examLocked;
  const currentLesson = course.lessons[activeModule] as LessonWithCheck;
  const allAnswered = course.questions.every((q) => typeof answers[q.id] === "number");

  // Shuffle questions & options on client mount
  useEffect(() => {
    setShuffledQuestions(buildShuffledExam(course.questions as QuestionWithTopic[]));
  }, [course.questions]);

  // Detect SpeechSynthesis support
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setTtsSupported(true);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Cancel speech when switching module or tab
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
  }, [activeModule, tab]);

  // Load saved module progress
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (idx): idx is number =>
              typeof idx === "number" &&
              Number.isInteger(idx) &&
              idx >= 0 &&
              idx < totalModules
          );
          if (valid.length > 0) {
            setReviewedModules(new Set(valid));
          }
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setProgressLoaded(true);
    }
  }, [storageKey, totalModules]);

  // Persist module progress
  useEffect(() => {
    if (!progressLoaded) return;
    try {
      if (reviewedModules.size === 0) {
        window.localStorage.removeItem(storageKey);
      } else {
        window.localStorage.setItem(
          storageKey,
          JSON.stringify(Array.from(reviewedModules))
        );
      }
    } catch {
      // Ignore storage write errors
    }
  }, [progressLoaded, reviewedModules, storageKey]);

  // Countdown timer when Timed Exam Mode is active on quiz tab
  useEffect(() => {
    if (tab !== "quiz" || !timedMode || examLocked || timerExpired) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setTimerExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [tab, timedMode, examLocked, timerExpired]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  function toggleSpeak(id: string, text: string) {
    if (!ttsSupported) return;
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
    utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  }

  function toggleTimedMode() {
    if (!timedMode) {
      setSecondsLeft(TIMED_EXAM_SECONDS);
      setTimerExpired(false);
      setTimedMode(true);
    } else {
      setTimedMode(false);
      setTimerExpired(false);
    }
  }

  function handleCompleteAndContinue() {
    const nextReviewed = new Set(reviewedModules);
    nextReviewed.add(activeModule);
    setReviewedModules(nextReviewed);

    if (activeModule < totalModules - 1) {
      setActiveModule(activeModule + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const firstIncomplete = course.lessons.findIndex((_, idx) => !nextReviewed.has(idx));
    if (firstIncomplete !== -1) {
      setActiveModule(firstIncomplete);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setExamLocked(false);
    setTab("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleRedoStudyModules() {
    stopSpeech();
    setExamLocked(false);
    setResult(null);
    setError(null);
    setReviewedModules(new Set());
    setKcAnswers({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors
    }
    setAnswers({});
    setAttested(false);
    setTimedMode(false);
    setSecondsLeft(TIMED_EXAM_SECONDS);
    setTimerExpired(false);
    setShuffledQuestions(buildShuffledExam(course.questions as QuestionWithTopic[]));
    setActiveModule(0);
    setTab("study");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (examLocked) return;
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your full name for the certificate.");
      return;
    }
    if (!allAnswered) {
      setError("Please answer all questions before submitting.");
      return;
    }
    if (!attested) {
      setError("Please confirm the integrity attestation before submitting.");
      return;
    }
    stopSpeech();
    setSubmitting(true);
    try {
      const res = await fetch("/api/certify/issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug: course.slug, name: name.trim(), email: email.trim() || undefined, answers }),
      });
      const data = (await res.json()) as GradeResult;
      if (!res.ok || data.error) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      setResult(data);
      if (data.passed && data.token) {
        router.push(`/certify/certificate?token=${encodeURIComponent(data.token)}`);
      } else if (!data.passed) {
        setExamLocked(true);
        setReviewedModules(new Set());
        try {
          window.localStorage.removeItem(storageKey);
        } catch {
          // Ignore storage errors
        }
        setAnswers({});
        setAttested(false);
        setTimedMode(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Compute detailed topic breakdown from server topicScores or fallback to feedback + question topics/modules
  const computedTopicScores = useMemo<TopicScore[]>(() => {
    if (!result) return [];
    if (Array.isArray(result.topicScores) && result.topicScores.length > 0) {
      return result.topicScores;
    }
    if (!result.feedback) return [];
    const buckets = new Map<string, { correct: number; total: number }>();
    course.questions.forEach((rawQ, idx) => {
      const q = rawQ as QuestionWithTopic;
      const fb = result.feedback?.[q.id];
      const inferredLesson =
        course.lessons[
          Math.min(
            Math.floor((idx / Math.max(1, course.questions.length)) * course.lessons.length),
            course.lessons.length - 1
          )
        ];
      const topic = fb?.topic || q.topic || inferredLesson?.title || "Core Concepts";
      const cur = buckets.get(topic) ?? { correct: 0, total: 0 };
      cur.total += 1;
      if (fb?.ok) cur.correct += 1;
      buckets.set(topic, cur);
    });
    return Array.from(buckets.entries()).map(([topic, { correct, total }]) => ({
      topic,
      correct,
      total,
      pct: Math.round((correct / Math.max(1, total)) * 100),
    }));
  }, [result, course.questions, course.lessons]);

  const moduleSpeechText = useMemo(() => {
    return `Module ${activeModule + 1}: ${currentLesson.title}. ${currentLesson.summary}. Key points: ${currentLesson.points.join(". ")}`;
  }, [activeModule, currentLesson]);

  const kc = currentLesson.knowledgeCheck;
  const kcSelected = kcAnswers[activeModule];

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (examLocked) {
                handleRedoStudyModules();
              } else {
                setTab("study");
              }
            }}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tab === "study"
                ? "bg-accent text-accent-fg"
                : "border border-line bg-surface text-ink hover:bg-muted"
            }`}
          >
            <BookOpen className="h-4 w-4" /> 1. Study Modules ({reviewedModules.size}/{totalModules})
          </button>
          <button
            type="button"
            disabled={!examUnlocked}
            onClick={() => {
              if (examUnlocked) setTab("quiz");
            }}
            title={
              examUnlocked
                ? "Take the Final Exam"
                : "Complete all study modules to unlock the Final Exam"
            }
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tab === "quiz"
                ? "bg-accent text-accent-fg"
                : examUnlocked
                ? "border border-line bg-surface text-ink hover:bg-muted"
                : "cursor-not-allowed border border-line bg-muted text-soft opacity-60"
            }`}
          >
            {examUnlocked ? <ClipboardCheck className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            2. Final Exam ({course.questions.length} Questions)
          </button>
        </div>

        <a
          href={`/api/certify/course/${encodeURIComponent(course.slug)}/guide-pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink shadow-sm hover:bg-muted"
        >
          <FileDown className="h-4 w-4 text-accent" />
          Printable Study Guide (PDF)
        </a>
      </div>

      {tab === "study" ? (
        <div className="space-y-5">
          {/* Module Progress Stepper */}
          <div className="rounded-xl border border-line bg-surface p-4 shadow-sm">
            <div
              className="flex items-center justify-between text-xs font-semibold text-soft"
              aria-live="polite"
            >
              <span>
                Study Progress: {reviewedModules.size} of {totalModules} modules completed
              </span>
              <span>{Math.round((reviewedModules.size / totalModules) * 100)}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${(reviewedModules.size / totalModules) * 100}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {course.lessons.map((lesson, idx) => {
                const isDone = reviewedModules.has(idx);
                const isActive = idx === activeModule;
                return (
                  <button
                    key={lesson.title}
                    type="button"
                    onClick={() => setActiveModule(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-accent bg-accent/10 text-ink"
                        : isDone
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                        : "border-line bg-surface text-soft hover:bg-muted hover:text-ink"
                    }`}
                  >
                    {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                    <span>Module {idx + 1}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Study Module */}
          <section className="rounded-xl border border-line bg-surface p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Module {activeModule + 1} of {totalModules}
              </span>
              <div className="flex items-center gap-2" aria-live="polite">
                {ttsSupported && (
                  <button
                    type="button"
                    onClick={() => toggleSpeak("module", moduleSpeechText)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                      speakingId === "module"
                        ? "border-accent bg-accent/10 text-accent"
                        : "border-line bg-surface text-ink hover:bg-muted"
                    }`}
                  >
                    {speakingId === "module" ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" /> Stop Audio
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5 text-accent" /> Listen to Module
                      </>
                    )}
                  </button>
                )}
                {reviewedModules.has(activeModule) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                  </span>
                )}
              </div>
            </div>
            <h2 className="mt-1 text-xl font-bold text-ink">{currentLesson.title}</h2>
            <p className="mt-1.5 text-sm text-soft">{currentLesson.summary}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/90">
              {currentLesson.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Optional Module Knowledge Check */}
          {kc && (
            <section
              aria-label="Module Knowledge Check"
              className="rounded-xl border border-accent/30 bg-accent/5 p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
                <HelpCircle className="h-4 w-4" />
                <span>Knowledge Check (Practice — Not Graded)</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-ink">
                {kc.question ?? kc.prompt}
              </p>
              <div className="mt-3 space-y-2">
                {kc.options.map((opt, idx) => {
                  const isChosen = kcSelected === idx;
                  const isCorrect = idx === kc.correctIndex;
                  const showOutcome = typeof kcSelected === "number";
                  let style = "border-line bg-surface text-ink hover:bg-muted";
                  if (showOutcome && isChosen && isCorrect) {
                    style = "border-emerald-500 bg-emerald-500/15 text-ink font-medium";
                  } else if (showOutcome && isChosen && !isCorrect) {
                    style = "border-rose-400 bg-rose-500/15 text-ink";
                  } else if (showOutcome && isCorrect) {
                    style = "border-emerald-500/40 bg-emerald-500/10 text-ink";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setKcAnswers((prev) => ({ ...prev, [activeModule]: idx }))
                      }
                      className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                    >
                      <span>{opt}</span>
                      {showOutcome && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {showOutcome && isChosen && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>
              {typeof kcSelected === "number" && (
                <div
                  aria-live="polite"
                  className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                    kcSelected === kc.correctIndex
                      ? "border-emerald-500/40 bg-emerald-500/10 text-ink"
                      : "border-amber-500/40 bg-amber-500/10 text-ink"
                  }`}
                >
                  <strong>
                    {kcSelected === kc.correctIndex ? "Correct! " : "Review: "}
                  </strong>
                  {kc.explanation}
                </div>
              )}
            </section>
          )}

          {/* Module Navigation & Completion */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeModule === 0}
              onClick={() => {
                setActiveModule((m) => Math.max(0, m - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Previous Module
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCompleteAndContinue}
                className="rounded-lg bg-accent px-6 py-3 text-sm font-bold text-accent-fg shadow hover:opacity-90"
              >
                {activeModule === totalModules - 1 &&
                reviewedModules.size >= totalModules - (reviewedModules.has(activeModule) ? 0 : 1)
                  ? "Mark Module Complete & Unlock Exam →"
                  : "Mark Module Complete & Continue →"}
              </button>
              {examUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    setTab("quiz");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-emerald-700"
                >
                  Go to Final Exam →
                </button>
              )}
            </div>
          </div>
        </div>
      ) : examLocked && result && !result.passed ? (
        <div className="space-y-5">
          <div
            aria-live="polite"
            className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-6 text-ink shadow-sm"
          >
            <div className="flex items-start gap-3">
              <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-ink">
                  Final Exam Locked — Study Review Required
                </h2>
                <p className="text-sm leading-relaxed text-soft">
                  You scored <strong className="text-ink">{result.score}%</strong> (need{" "}
                  <strong className="text-ink">{course.passPct}%</strong> to pass).
                  Per course guidelines, you must review all study modules again before retaking the exam.
                </p>
                <p className="text-xs text-soft">
                  Correct answers: {result.correct} of {result.total}. Your previous answers and module progress have been reset.
                </p>
                <button
                  type="button"
                  onClick={handleRedoStudyModules}
                  className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-rose-700"
                >
                  <RotateCcw className="h-4 w-4" /> Redo Study Modules →
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Score Breakdown */}
          {computedTopicScores.length > 0 && (
            <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-ink">
                <BarChart3 className="h-4 w-4 text-accent" />
                <span>Detailed Score Breakdown</span>
              </div>
              <div className="mt-4 space-y-3">
                {computedTopicScores.map((item) => (
                  <div key={item.topic} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium text-soft">
                      <span className="truncate pr-3 text-ink">{item.topic}</span>
                      <span className="shrink-0 font-semibold text-ink">
                        {item.correct}/{item.total} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${
                          item.pct >= course.passPct ? "bg-emerald-600" : "bg-rose-500"
                        }`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {result.feedback && (
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-soft">
                    Question Review
                  </p>
                  <div className="mt-3 space-y-3">
                    {shuffledQuestions.map((q, idx) => {
                      const fb = result.feedback?.[q.id];
                      if (!fb) return null;
                      return (
                        <div
                          key={q.id}
                          className={`rounded-lg border p-3 text-xs ${
                            fb.ok
                              ? "border-emerald-500/30 bg-emerald-500/10 text-ink"
                              : "border-rose-500/30 bg-rose-500/10 text-ink"
                          }`}
                        >
                          <div className="flex items-start gap-2 font-semibold">
                            {fb.ok ? (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            ) : (
                              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                            )}
                            <span>
                              Q{idx + 1}. {q.prompt}
                            </span>
                          </div>
                          {!fb.ok && (
                            <p className="mt-1.5 pl-5 text-soft">{fb.explanation}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={submitQuiz} className="space-y-5">
          {/* Exam Controls: Name + Optional Timed Mode */}
          <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1">
                <label htmlFor="cert-name" className="block text-sm font-bold text-ink">
                  Full Name (Printed on Your Certificate)
                </label>
                <p className="mt-0.5 text-xs text-soft">
                  Free, instant printable certificate upon scoring {course.passPct}% or higher.
                </p>
                <input
                  id="cert-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Daniel"
                  className="mt-3 w-full max-w-md rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-soft/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
                <label htmlFor="cert-email" className="mt-4 block text-xs font-semibold text-ink">
                  Email (Optional — Send Certificate &amp; Wallet Card Copy)
                </label>
                <input
                  id="cert-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com (leave blank to skip)"
                  className="mt-1.5 w-full max-w-md rounded-lg border border-line bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-soft/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <button
                  type="button"
                  onClick={toggleTimedMode}
                  aria-pressed={timedMode}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    timedMode
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-line bg-surface text-ink hover:bg-muted"
                  }`}
                >
                  <Clock className="h-4 w-4 text-accent" />
                  {timedMode ? "Timed Exam Mode: ON" : "Enable 20-Min Timed Mode"}
                </button>
                {timedMode && (
                  <div
                    aria-live="polite"
                    className={`rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                      timerExpired
                        ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        : secondsLeft < 120
                        ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                        : "bg-muted text-ink"
                    }`}
                  >
                    {timerExpired ? "00:00 — Time Expired" : `Time Remaining: ${formatTimer(secondsLeft)}`}
                  </div>
                )}
              </div>
            </div>
          </div>

          {timerExpired && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm font-medium text-ink">
              The 20-minute practice timer has expired. You may still complete and submit your exam, or toggle Timed Mode off and back on to reset the clock.
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {shuffledQuestions.map((q, qi) => {
            const questionSpeechText = `Question ${qi + 1}. ${q.prompt}. Options: ${q.options
              .map((opt, idx) => `Option ${idx + 1}: ${opt.label}`)
              .join(". ")}`;

            return (
              <div key={q.id} className="rounded-xl border border-line bg-surface p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-bold text-ink">
                    {qi + 1}. {q.prompt}
                  </p>
                  {ttsSupported && (
                    <button
                      type="button"
                      onClick={() => toggleSpeak(q.id, questionSpeechText)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        speakingId === q.id
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-line bg-surface text-soft hover:bg-muted hover:text-ink"
                      }`}
                    >
                      {speakingId === q.id ? (
                        <>
                          <Square className="h-3 w-3 fill-current" /> Stop
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-accent" /> Read Question
                        </>
                      )}
                    </button>
                  )}
                </div>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt) => {
                    const checked = answers[q.id] === opt.originalIndex;
                    return (
                      <label
                        key={`${q.id}-${opt.originalIndex}`}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? "border-accent bg-accent/10 font-medium text-ink"
                            : "border-line text-ink hover:bg-muted"
                        }`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={checked}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.originalIndex }))
                          }
                          className="h-4 w-4 accent-blue-600"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-ink shadow-sm">
            <input
              type="checkbox"
              required
              checked={attested}
              onChange={(e) => setAttested(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-line accent-blue-600"
            />
            <span>
              I have reviewed the study modules and am completing this exam independently without outside assistance
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-5">
            <span className="text-xs text-soft">
              100% Free · Redo Study Modules Required on Fail · Printable Certificate
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-emerald-700 disabled:opacity-50"
            >
              {submitting ? "Grading…" : "Submit Exam & Get Certificate"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
