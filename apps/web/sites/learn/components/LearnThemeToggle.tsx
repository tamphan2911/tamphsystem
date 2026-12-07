"use client";

import { useLearnTranslator } from "@/sites/learn/components/LearnLanguageToggle";
import { Moon, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useTransition } from "react";
import {
  learnPreferenceMaxAge,
  learnTheme,
  learnThemeCookie,
} from "../lib/displayPreferences";

export function useLearnTheme() {
  const { forcedTheme, resolvedTheme } = useTheme();
  return learnTheme(forcedTheme ?? resolvedTheme);
}

export function LearnThemeToggle() {
  const t = useLearnTranslator();
  const theme = useLearnTheme();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        const next = theme === "dark" ? "light" : "dark";
        document.cookie = `${learnThemeCookie}=${next}; Path=/; Max-Age=${learnPreferenceMaxAge}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
        startTransition(() => router.refresh());
      }}
      aria-label={t("Toggle light and dark theme")}
      title={t("Toggle light and dark theme")}
      className="learn-action flex size-8 shrink-0 items-center justify-center rounded-lg border border-learn-border bg-learn-raised text-learn-muted hover:bg-learn-hover hover:text-learn-text"
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
    </button>
  );
}
