"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { useLearnLanguage, useLearnTranslator } from "./LearnLanguageToggle";
import { saveProgress } from "../lib/progressClient";
import { LearnMathText } from "./LearnMathText";

export function SessionSelfCheck({
  sessionId,
  check,
  completed,
}: {
  sessionId: string;
  check: { prompt: string; options: string[] };
  completed: boolean;
}) {
  const t = useLearnTranslator();
  const language = useLearnLanguage();
  const id = useId();
  const router = useRouter();
  const [answer, setAnswer] = useState<number | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{
    explanation?: string;
    explanationVi?: string;
  } | null>(null);

  if (success) {
    const explanation =
      language === "vi"
        ? (success.explanationVi ?? success.explanation)
        : success.explanation;
    return (
      <div
        role="status"
        className="learn-check-success flex items-start gap-3 rounded-lg border p-4 sm:p-5"
      >
        <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-semibold">{t("Correct. Nicely done!")}</p>
          {explanation && (
            <div className="mt-1 text-[15px] leading-relaxed">
              <LearnMathText text={explanation} />
            </div>
          )}
          <p className="mt-1 text-sm">{t("Your progress has been saved.")}</p>
        </div>
      </div>
    );
  }
  if (completed) return null;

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
      if (!result.passed) {
        setError("Not quite. Review the session and try again.");
        return;
      }
      setSuccess(result);
      router.refresh();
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
            </span>
          </label>
        ))}
      </fieldset>
      {error && (
        <p role="status" className="text-[14px] text-learn-accent">
          {t(error)}
        </p>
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
