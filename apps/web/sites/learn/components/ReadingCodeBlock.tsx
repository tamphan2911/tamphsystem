"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { Check, CircleAlert, Copy } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const feedback = {
  idle: { icon: Copy, label: "Copy code", color: "text-learn-muted" },
  copied: {
    icon: Check,
    label: "Code copied",
    color: "text-emerald-700 dark:text-emerald-400",
  },
  error: {
    icon: CircleAlert,
    label: "Could not copy code",
    color: "text-learn-accent",
  },
};

export function ReadingCodeBlock({ children }: { children: ReactNode }) {
  const t = useLearnTranslator();
  const block = useRef<HTMLPreElement>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<keyof typeof feedback>("idle");
  const { icon: Icon, label, color } = feedback[status];

  useEffect(
    () => () => {
      if (reset.current !== null) clearTimeout(reset.current);
    },
    [],
  );

  async function copyCode() {
    const code = block.current?.textContent;
    if (!code) return;
    try {
      // Keep the code's indentation, literal characters, and final newline.
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    if (reset.current !== null) clearTimeout(reset.current);
    reset.current = setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="learn-code-block min-w-0">
      <pre ref={block} className="min-w-0 overflow-x-auto">
        {children}
      </pre>
      <button
        type="button"
        aria-label={t("Copy code")}
        title={t(label)}
        onClick={copyCode}
        className={`learn-action m-1.5 grid size-9 place-items-center self-start rounded-md hover:bg-learn-hover ${color}`}
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
      <span role="status" className="sr-only">
        {status !== "idle" ? t(label) : ""}
      </span>
    </div>
  );
}
