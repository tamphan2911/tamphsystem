"use client";

import {
  useLearnLanguage,
  useLearnTranslator,
} from "@/sites/learn/components/LearnLanguageToggle";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Clock3, RotateCcw } from "lucide-react";
import { ExercisePrompt } from "./ExercisePrompt";
import { LearnMathText } from "./LearnMathText";
import { formatResultChoice } from "../lib/resultChoices";
import {
  derivativesReviewDisplay,
  derivativesReviewSession,
} from "../lib/derivativesReviewDisplay";
import type { AttemptCommand, ExerciseState } from "../lib/attemptStore";
import { displayedWrittenFeedback } from "../lib/gradingRules";
import {
  kindLabels,
  PASS_SCORE,
  type Answer,
  type Answers,
  type PublicQuestion,
} from "../lib/exerciseRules";

const primary =
  "learn-action learn-primary inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-[14px] font-semibold disabled:opacity-60";

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${("0" + (seconds % 60)).slice(-2)}`;
}

const gradeSignature = (items: ExerciseState["history"]) =>
  items
    .filter(({ score }) => score !== null)
    .map(({ id, score }) => `${id}:${score}`)
    .join(",");

function QuestionField({
  question,
  value,
  change,
  disabled,
  orderedResults,
}: {
  question: PublicQuestion;
  value?: Answer;
  change: (value: Answer) => void;
  disabled: boolean;
  orderedResults: boolean;
}) {
  const t = useLearnTranslator();
  if (question.kind === "MATCHING") {
    const matches =
      value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const taken = new Set(Object.values(matches));
    return (
      <ol className="divide-y divide-learn-border overflow-hidden rounded-lg border border-learn-border">
        {question.left.map((label, index) => {
          const current = matches[index] ?? "";
          const selected = question.right.find(({ id }) => id === current);
          return (
            <li key={index} className="px-3 py-3 sm:px-4">
              <label className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:items-center sm:gap-4">
                <span className="flex min-w-0 items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 text-right tabular-nums text-learn-muted"
                  >
                    {index + 1}.
                  </span>
                  <span className="min-w-0 whitespace-pre-line break-words">
                    <LearnMathText text={label} inline />
                  </span>
                </span>
                <span className="relative min-w-0">
                  <select
                    disabled={disabled}
                    title={selected?.text}
                    className="learn-input learn-action min-h-11 w-full appearance-none truncate rounded-lg py-2 pe-8 ps-3"
                    value={current}
                    onChange={(event) =>
                      change({ ...matches, [index]: event.target.value })
                    }
                  >
                    <option value="">{t("Select a match")}</option>
                    {question.right.map(({ id, text }) => (
                      <option
                        value={id}
                        key={id}
                        disabled={current !== id && taken.has(id)}
                      >
                        {orderedResults
                          ? formatResultChoice(text, question.prompt)
                          : text}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-learn-muted"
                  />
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    );
  }
  if (question.options.length) {
    const multiple = question.kind === "MULTIPLE_CHOICE";
    const selected = Array.isArray(value) ? value : [];
    return (
      <div className="grid gap-2">
        {question.options.map((option, index) => {
          const id = String(index);
          const checked = multiple ? selected.includes(id) : value === id;
          return (
            <label
              key={id}
              className={`learn-action flex cursor-pointer items-start gap-3 rounded-lg border p-3 hover:bg-learn-hover ${checked ? "border-learn-accent bg-learn-hover" : "border-learn-border"}`}
            >
              <input
                disabled={disabled}
                className="mt-1 size-4 accent-learn-accent"
                type={multiple ? "checkbox" : "radio"}
                name={question.id}
                checked={checked}
                onChange={() =>
                  change(
                    multiple
                      ? checked
                        ? selected.filter((item) => item !== id)
                        : [...selected, id]
                      : id,
                  )
                }
              />
              <span className="min-w-0 break-words tabular-nums">
                <LearnMathText
                  inline
                  text={
                    orderedResults
                      ? formatResultChoice(option, question.prompt)
                      : option
                  }
                />
              </span>
            </label>
          );
        })}
      </div>
    );
  }
  return question.kind === "ESSAY" ? (
    <textarea
      aria-label={t("Essay answer")}
      rows={5}
      disabled={disabled}
      maxLength={8000}
      className="learn-input w-full rounded-lg p-3"
      value={typeof value === "string" ? value : ""}
      onChange={(event) => change(event.target.value)}
    />
  ) : (
    <input
      aria-label={t("Short answer")}
      disabled={disabled}
      maxLength={600}
      className="learn-input min-h-11 w-full rounded-lg px-3"
      value={typeof value === "string" ? value : ""}
      onChange={(event) => change(event.target.value)}
    />
  );
}

export function TimedExercise({
  sessionId,
  initial,
  orderedResults = false,
}: {
  sessionId: string;
  initial: ExerciseState;
  orderedResults?: boolean;
}) {
  const t = useLearnTranslator();
  const language = useLearnLanguage();
  const router = useRouter();
  const observedAttempt = useRef(initial.active?.id);
  const [state, setState] = useState(initial);
  const [answers, setAnswers] = useState<Answers>(
    initial.active?.answers ?? {},
  );
  const [remaining, setRemaining] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [saveStatus, setSaveStatus] = useState("All answers saved");
  const [error, setError] = useState("");
  const pending = useRef(new Map<string, Answer>());
  const sending = useRef(false);
  const inFlight = useRef<Promise<void> | null>(null);
  const dateTimeFormat = new Intl.DateTimeFormat(
    language === "vi" ? "vi-VN" : "en",
    {
      dateStyle: "medium",
      timeStyle: "short",
    },
  );
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const activeId = state.active?.id;
  const deadline = state.active?.deadlineAt;
  const observedGrades = useRef(gradeSignature(initial.history));
  const request = useCallback(
    async (
      command: AttemptCommand,
      keepalive = false,
    ): Promise<ExerciseState> => {
      const response = await fetch(
        `/api/learn/exercises/${encodeURIComponent(sessionId)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(command),
          keepalive,
        },
      );
      const body = await response.json();
      if (!response.ok)
        throw new Error(body.error || "Could not update the exercise.");
      return body;
    },
    [sessionId],
  );

  const apply = useCallback(
    (next: ExerciseState) => {
      const nextId = next.active?.id;
      const grades = gradeSignature(next.history);
      if (
        observedAttempt.current !== nextId ||
        observedGrades.current !== grades
      ) {
        observedAttempt.current = nextId;
        observedGrades.current = grades;
        router.refresh();
      }
      setState(next);
      setAnswers({
        ...next.active?.answers,
        ...(next.active ? Object.fromEntries(pending.current) : {}),
      });
      if (!next.active) pending.current.clear();
    },
    [router],
  );

  const flush = useCallback(
    async (id: string) => {
      if (inFlight.current) return inFlight.current;
      const run = (async () => {
        try {
          for (const [questionId, answer] of pending.current) {
            const next = await request(
              { action: "save", attemptId: id, questionId, answer },
              true,
            );
            if (pending.current.get(questionId) === answer)
              pending.current.delete(questionId);
            apply(next);
            if (next.active?.id !== id) break;
          }
          if (!pending.current.size) setSaveStatus("All answers saved");
        } catch {
          setSaveStatus("Answers are waiting to sync");
        }
      })();
      inFlight.current = run;
      try {
        await run;
      } finally {
        inFlight.current = null;
      }
    },
    [apply, request],
  );

  const submit = useCallback(
    async (id: string, expired: boolean) => {
      if (sending.current) return;
      sending.current = true;
      setBusy(true);
      setError("");
      try {
        if (!expired) {
          await flush(id);
          if (pending.current.size)
            throw new Error(
              "Wait for your answers to sync, then submit again.",
            );
        }
        apply(await request({ action: "submit", attemptId: id }));
      } catch (cause) {
        setError(
          cause instanceof Error
            ? cause.message
            : "Could not submit the exercise.",
        );
      } finally {
        sending.current = false;
        setBusy(false);
      }
    },
    [apply, flush, request],
  );

  useEffect(() => {
    if (!activeId) return;
    const sync = () => {
      if (sending.current) return;
      if (pending.current.size) void flush(activeId);
    };
    const timer = window.setInterval(sync, 350);
    const poll = window.setInterval(async () => {
      if (sending.current || pending.current.size || inFlight.current) return;
      try {
        const next = await request({ action: "read" });
        if (!sending.current && !inFlight.current) apply(next);
      } catch {
        /* A later poll can retry. */
      }
    }, 5_000);
    const unload = () => {
      for (const [questionId, answer] of pending.current) {
        void request(
          { action: "save", attemptId: activeId, questionId, answer },
          true,
        ).catch(() => {});
      }
    };
    window.addEventListener("pagehide", unload);
    return () => {
      window.clearInterval(timer);
      window.clearInterval(poll);
      window.removeEventListener("pagehide", unload);
    };
  }, [activeId, apply, flush, request]);

  const awaitingGrade = state.history.some(
    (entry) => entry.releaseAt && !entry.review,
  );
  useEffect(() => {
    if (activeId || !awaitingGrade) return;
    const poll = window.setInterval(async () => {
      if (sending.current || document.visibilityState !== "visible") return;
      try {
        const next = await request({ action: "read" });
        if (!sending.current) apply(next);
      } catch {
        /* A later poll can retry. */
      }
    }, 30_000);
    return () => window.clearInterval(poll);
  }, [activeId, apply, awaitingGrade, request]);

  useEffect(() => {
    if (!deadline || !activeId) return;
    const ends = Date.parse(deadline);
    const serverOffset = state.serverNow - Date.now();
    const tick = () => {
      const seconds = Math.max(
        0,
        Math.ceil((ends - Date.now() - serverOffset) / 1000),
      );
      setRemaining(seconds);
      if (!seconds) void submit(activeId, true);
    };
    tick();
    const timer = window.setInterval(tick, 1_000);
    return () => window.clearInterval(timer);
  }, [activeId, deadline, state.serverNow, submit]);

  const start = async () => {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      apply(await request({ action: "start" }));
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not start the exercise.",
      );
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[19px] font-semibold">{t("Timed exercise")}</h2>
            <p className="mt-1 text-[14px] text-learn-muted">
              {language === "vi"
                ? `${state.questionCount} câu hỏi. Thời gian: ${formatTime(state.seconds)}. Đạt từ ${PASS_SCORE}/10 điểm để qua bài.`
                : `${state.questionCount} questions. ${formatTime(state.seconds)} time limit. Score ${PASS_SCORE}/10 or higher to pass.`}
            </p>
          </div>
          {state.active ? (
            <div
              className="inline-flex items-center gap-2 rounded-lg border border-learn-border bg-learn-raised px-3 py-2 font-mono tabular-nums"
              aria-label={t("Time remaining")}
            >
              <Clock3 aria-hidden="true" className="size-4 text-learn-accent" />
              {remaining === null ? "--:--" : formatTime(remaining)}
            </div>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={start}
              className={primary}
            >
              {state.history.length ? (
                <>
                  <RotateCcw aria-hidden="true" className="size-4" />{" "}
                  {t("Retake exercise") + " "}
                </>
              ) : (
                t("Start exercise")
              )}
            </button>
          )}
        </div>
        {!state.active && (
          <p className="mt-3 text-[14px] text-learn-muted">
            {t(
              "The timer starts immediately. You can retake the exercise any time. Every result stays in your history.",
            ) + " "}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="learn-error mt-4 rounded-lg border px-3 py-2 text-[14px]"
          >
            {t(error)}
          </p>
        )}
      </section>

      {state.active && (
        <>
          <div className="grid gap-4">
            {state.active.questions.map((question, index) => {
              const localized =
                language === "vi" && question.vi
                  ? { ...question, ...question.vi }
                  : question;
              const display =
                sessionId === derivativesReviewSession
                  ? derivativesReviewDisplay(localized)
                  : localized;
              return (
                <fieldset
                  key={question.id}
                  disabled={busy || remaining === 0}
                  className="min-w-0 rounded-lg border border-learn-border bg-learn-panel p-4 text-[15px] sm:p-5"
                >
                  <legend className="px-2 text-[13px] text-learn-muted">
                    {t("Question") + " "}
                    {index + 1} · {t(kindLabels[question.kind])}
                  </legend>
                  <ExercisePrompt
                    prompt={
                      language === "vi" && question.vi
                        ? question.prompt
                        : display.prompt
                    }
                    translation={
                      language === "vi" && question.vi
                        ? display.prompt
                        : undefined
                    }
                  />
                  <QuestionField
                    orderedResults={orderedResults}
                    question={display}
                    disabled={remaining === 0}
                    value={answers[question.id]}
                    change={(answer) => {
                      pending.current.set(question.id, answer);
                      setAnswers((previous) => ({
                        ...previous,
                        [question.id]: answer,
                      }));
                      setSaveStatus("Saving answers...");
                    }}
                  />
                </fieldset>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-[13px] text-learn-muted">
              {t(saveStatus)}
            </p>
            <button
              type="button"
              disabled={busy || remaining === 0}
              className={primary}
              onClick={() => void submit(state.active!.id, false)}
            >
              {t("Submit exercise") + " "}
            </button>
          </div>
        </>
      )}

      <section className="rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-6">
        <h2 className="text-[18px] font-semibold">{t("Attempt history")}</h2>
        {state.hasWrittenQuestions && (
          <p className="mt-2 text-[14px] text-learn-muted">
            {t(
              "Answers that need interpretation are evaluated by OpenAI starting 30 minutes after submission. Do not include personal or confidential information.",
            )}
          </p>
        )}
        {!state.history.length ? (
          <p className="mt-2 text-[14px] text-learn-muted">
            {t("No submitted attempts yet.") + " "}
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-learn-border">
            {state.history.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3 text-[14px]"
              >
                <time dateTime={entry.submittedAt}>
                  {hydrated
                    ? dateTimeFormat.format(new Date(entry.submittedAt))
                    : entry.submittedAt.slice(0, 16).replace("T", " ") + " UTC"}
                </time>
                {entry.score !== null && (
                  <span className="font-semibold tabular-nums">
                    {entry.score.toFixed(2)} / 10
                  </span>
                )}
                <span className="text-learn-muted">
                  {entry.review
                    ? t("Instructor review needed")
                    : entry.score === null
                      ? t("AI grade pending")
                      : entry.score >= PASS_SCORE
                        ? t("Passed")
                        : t("Retry needed")}
                  {entry.expired ? t("· Time expired") : ""}
                  {entry.source && (
                    <>
                      {" "}
                      ·{" "}
                      {t(
                        entry.source === "ai"
                          ? "AI graded"
                          : "Instructor graded",
                      )}
                    </>
                  )}
                </span>
                {entry.gradedAt && (
                  <p className="w-full text-sm text-learn-muted">
                    {t("Graded at")}{" "}
                    <time dateTime={entry.gradedAt}>
                      {hydrated
                        ? dateTimeFormat.format(new Date(entry.gradedAt))
                        : entry.gradedAt.slice(0, 16).replace("T", " ") +
                          " UTC"}
                    </time>
                  </p>
                )}
                {entry.releaseAt && !entry.review && (
                  <p className="w-full text-sm text-learn-muted">
                    {t("Grading starts no earlier than")}{" "}
                    <time dateTime={entry.releaseAt}>
                      {hydrated
                        ? dateTimeFormat.format(new Date(entry.releaseAt))
                        : entry.releaseAt.slice(0, 16).replace("T", " ") +
                          " UTC"}
                    </time>
                    .
                  </p>
                )}
                {!!entry.feedback.length && (
                  <details className="w-full">
                    <summary className="cursor-pointer font-semibold text-learn-accent">
                      {t("Written answer feedback")}
                    </summary>
                    <ol className="mt-2 space-y-3">
                      {entry.feedback.map((item) => (
                        <li key={item.number}>
                          <p className="font-medium">
                            {t("Question")} {item.number} · {item.earned} /{" "}
                            {item.possible}
                          </p>
                          <p
                            lang={
                              "language" in item.text
                                ? item.text.language
                                : language
                            }
                            className="whitespace-pre-wrap break-words text-learn-muted"
                          >
                            {displayedWrittenFeedback(item.text, language)}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
