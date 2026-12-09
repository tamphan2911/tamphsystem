"use client";

import { Check, Copy, Database, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { useLearnTranslator } from "./LearnLanguageToggle";

export function MarketDataBadge({
  stale,
  date,
  prompt,
}: {
  stale?: boolean;
  date?: string;
  prompt?: string;
}) {
  const t = useLearnTranslator();
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  if (stale === undefined)
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-learn-muted">
        <Database aria-hidden className="size-3.5" /> {t("No tracked market data")}
      </span>
    );
  if (!stale)
    return (
      <span
        title={date}
        className="inline-flex items-center gap-1 rounded-md border border-learn-border bg-learn-raised px-2 py-1 text-xs font-medium text-learn-muted"
      >
        <Check aria-hidden className="size-3.5" /> {t("Market data up to date")}
      </span>
    );
  async function copy() {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }
  const label = t("Copy market data refresh prompt");
  return (
    <div>
      <button
        type="button"
        aria-label={label}
        title={`${label} · ${date}`}
        onClick={() => void copy()}
        className="learn-action inline-flex items-center gap-1.5 rounded-md border border-learn-border bg-learn-raised px-2 py-1 text-xs font-medium text-learn-accent hover:bg-learn-hover"
      >
        {result === "copied" ? (
          <Check aria-hidden className="size-3.5" />
        ) : (
          <TriangleAlert aria-hidden className="size-3.5" />
        )}
        {t("Market data out of date")}
        <Copy aria-hidden className="size-3" />
      </button>
      {result && (
        <p role="status" className="mt-1 text-xs text-learn-muted">
          {t(
            result === "copied"
              ? "Refresh prompt copied"
              : "Could not copy the refresh prompt. Try again.",
          )}
        </p>
      )}
    </div>
  );
}
