"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck, CircleX } from "lucide-react";
import { useLearnLanguage, useLearnTranslator } from "./LearnLanguageToggle";
import { saveProgress } from "../lib/progressClient";
import { LearnMathText } from "./LearnMathText";
import type { SelfCheckFeedback } from "../lib/completionRules";

export function SessionSelfCheck({
  sessionId,
  check,
  completed,
  savedFeedback,
}: {
  sessionId: string;
  check: { prompt: string; options: string[] };
  completed: boolean;
  savedFeedback?: SelfCheckFeedback;
}) {
  const t = useLearnTranslator();
  const language = useLearnLanguage();
  const id = useId();
  const router = useRouter();
  const [answer, setAnswer] = useState<number | null>(
    savedFeedback?.answer ?? null,
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [submittedFeedback, setSubmittedFeedback] =
    useState<SelfCheckFeedback>();
  const feedback = submittedFeedback ?? savedFeedback;
  const explanation =
    language === "vi"
      ? (feedback?.explanationVi ?? feedback?.explanation)
      : feedback?.explanation;
  const ResultIcon = feedback?.passed ? CircleCheck : CircleX;

  async function finish() {
    const submitted = answer;
    if (submitted === null || pending) return;
    setPending(true);
    setError("");
    try {
      const result = await saveProgress(sessionId, {
        action: "check",
        answer: submitted,
      });
      setSubmittedFeedback(result.selfCheck);
      if (result.completedNow || result.started) router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not save session progress. Try again.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="space-y-3 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        void finish();
      }}
    >
      <h2 className="text-[16px] font-semibold">{t("Quick self-check")}</h2>
      <fieldset className="min-w-0 space-y-2" disabled={pending}>
        <legend className="mb-3 whitespace-pre-wrap break-words text-[15px] leading-relaxed">
          <LearnMathText text={check.prompt} inline />
        </legend>
        {check.options.map((option, index) => (
          <label
            key={index}
            className="learn-action flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-learn-border p-3 text-[15px] hover:bg-learn-hover has-checked:border-learn-accent has-checked:bg-learn-hover"
          >
            <input
              type="radio"
              name={id}
              className="mt-0.5 size-4 shrink-0 accent-learn-accent"
              checked={answer === index}
              onChange={() => {
                setAnswer(index);
                setError("");
              }}
            />
            <span className="min-w-0 break-words tabular-nums">
              <LearnMathText text={option} inline />
              {feedback?.answer === index && (
                <span className="mt-1 block text-[13px] font-medium text-learn-muted">
                  {t("Last submitted answer")}
                </span>
              )}
            </span>
          </label>
        ))}
      </fieldset>
      {error && (
        <p role="alert" className="text-[14px] text-learn-accent">
          {t(error)}
        </p>
      )}
      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-lg border p-3 sm:p-4 ${feedback.passed ? "learn-check-success" : "border-learn-border bg-learn-raised"}`}
        >
          <ResultIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <div className="min-w-0 space-y-1 text-[14px] leading-relaxed">
            <p className="font-semibold">
              {t(
                feedback.passed
                  ? "Correct. Nicely done!"
                  : "Not quite. Review the explanation and try again.",
              )}
            </p>
            <p>
              <strong>{t("Correct answer")}:</strong>{" "}
              <LearnMathText
                text={check.options[feedback.correct] ?? ""}
                inline
              />
            </p>
            {explanation && (
              <div className="break-words">
                <LearnMathText text={explanation} />
              </div>
            )}
            {(completed || feedback.passed) && (
              <p>{t("Your progress has been saved.")}</p>
            )}
          </div>
        </div>
      )}
      <button
        type="submit"
        disabled={pending || answer === null}
        className="learn-action learn-primary inline-flex min-h-11 items-center rounded-lg px-4 text-[14px] font-semibold disabled:opacity-60"
      >
        {t(pending ? "Saving..." : "Check answer")}
      </button>
    </form>
  );
}
