"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLearnTranslator } from "./LearnLanguageToggle";

export function EnrollmentCodeCopy({ code }: { code: string }) {
  const t = useLearnTranslator();
  const [status, setStatus] = useState("");
  const formatted = code.match(/.{1,4}/g)?.join("-") ?? code;
  return (
    <div className="inline-flex min-w-0 flex-wrap items-center gap-2">
      <code className="break-all text-[15px] font-semibold">{formatted}</code>
      <button
        type="button"
        title={t("Copy enrollment code")}
        aria-label={t("Copy enrollment code")}
        className="learn-action grid size-8 place-items-center rounded-md border border-learn-border hover:bg-learn-hover"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(formatted);
            setStatus("Copied");
          } catch {
            setStatus("Could not copy the enrollment code.");
          }
        }}
      >
        {status === "Copied" ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
      <span role="status" className="text-[13px] text-learn-muted">
        {status && t(status)}
      </span>
    </div>
  );
}
