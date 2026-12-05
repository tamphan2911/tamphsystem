"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function LearnThemeToggle() {
  const t = useLearnTranslator();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={t("Toggle light and dark theme")}
      title={t("Toggle light and dark theme")}
      className="learn-action flex size-8 shrink-0 items-center justify-center rounded-lg border border-learn-border bg-learn-raised text-learn-muted hover:bg-learn-hover hover:text-learn-text"
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
    </button>
  );
}
