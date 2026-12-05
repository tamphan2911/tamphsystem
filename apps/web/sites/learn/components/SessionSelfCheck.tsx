"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useLearnTranslator } from "./LearnLanguageToggle";
import { saveProgress } from "../lib/progressClient";

export function SessionSelfCheck({
  sessionId,
  check,
  nextHref,
}: {
  sessionId: string;
  check?: { prompt: string; options: string[] };
  nextHref?: string;
}) {
  const t = useLearnTranslator();
  const id = useId();
  const router = useRouter();
  const [answer, setAnswer] = useState<number | "self" | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function finish() {
    if (answer === null || pending) return;
    setPending(true);
    setError("");
    try {
      const result = await saveProgress(sessionId, { action: "check", answer });
      if (!result.passed) {
        setError("Not quite. Review the session and try again.");
        return;
      }
      if (nextHref) router.push(nextHref);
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
      {check ? (
        <fieldset className="space-y-2" disabled={pending}>
          <legend className="mb-2 whitespace-pre-wrap break-words text-[15px]">
            {check.prompt}
          </legend>
          {check.options.map((option, index) => (
            <label
              key={index}
              className="learn-action flex items-start gap-3 rounded-lg border border-learn-border p-3 text-[14px] hover:bg-learn-hover"
            >
              <input
                type="radio"
                name={id}
                className="mt-0.5 size-4 shrink-0 accent-learn-accent"
                checked={answer === index}
                onChange={() => setAnswer(index)}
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
      )}
      {error && (
        <p role="status" className="text-[14px] text-learn-accent">
          {t(error)}
        </p>
      )}
      <button
        type="submit"
        disabled={pending || answer === null}
        className="learn-action learn-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold disabled:opacity-60"
      >
        {t(
          pending
            ? "Saving..."
            : nextHref
              ? "Finish & continue"
              : "Finish session",
        )}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
