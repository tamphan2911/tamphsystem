"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { useLearnLanguage, useLearnTranslator } from "./LearnLanguageToggle";
import { saveProgress } from "../lib/progressClient";

export function SessionSelfCheck({
  sessionId,
  check,
  completed,
  acknowledgment,
}: {
  sessionId: string;
  check?: { prompt: string; options: string[] };
  completed: boolean;
  acknowledgment?: "introduction" | "exploration";
}) {
  const t = useLearnTranslator();
  const language = useLearnLanguage();
  const id = useId();
  const router = useRouter();
  const [answer, setAnswer] = useState<number | "self" | null>(null);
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
          <p className="font-semibold">
            {t(check ? "Correct. Nicely done!" : acknowledgment === "exploration" ? "Exploration read" : "Session complete")}
          </p>
          {explanation && (
            <p className="mt-1 text-[15px] leading-relaxed">{explanation}</p>
          )}
          {acknowledgment !== "exploration" && (
            <p className="mt-1 text-sm">{t("Your progress has been saved.")}</p>
          )}
        </div>
      </div>
    );
  }
  if (completed) return null;

  async function finish() {
    const submitted = acknowledgment ? "self" : answer;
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
      {!acknowledgment && (
        <h2 className="text-[16px] font-semibold">{t("Quick self-check")}</h2>
      )}
      {!acknowledgment &&
        (check ? (
          <fieldset className="min-w-0 space-y-2" disabled={pending}>
            <legend className="mb-3 whitespace-pre-wrap break-words text-[15px] leading-relaxed">
              {check.prompt}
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
                <span className="min-w-0 break-words">{option}</span>
              </label>
            ))}
          </fieldset>
        ) : (
          <label className="flex items-start gap-3 text-[15px]">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-learn-accent"
              disabled={pending}
              checked={answer === "self"}
              onChange={(event) =>
                setAnswer(event.target.checked ? "self" : null)
              }
            />
            {t("I can explain the key idea from this session in my own words.")}
          </label>
        ))}
      {error && (
        <p role="status" className="text-[14px] text-learn-accent">
          {t(error)}
        </p>
      )}
      <button
        type="submit"
        disabled={pending || (!acknowledgment && answer === null)}
        className="learn-action learn-primary inline-flex min-h-11 items-center rounded-lg px-4 text-[14px] font-semibold disabled:opacity-60"
      >
        {t(
          pending
            ? "Saving..."
            : acknowledgment === "introduction"
              ? "Mark introduction complete"
              : acknowledgment === "exploration"
                ? "Mark as read"
                : check
                  ? "Check answer"
                  : "Finish session",
        )}
      </button>
    </form>
  );
}
