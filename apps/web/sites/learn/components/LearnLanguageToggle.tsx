"use client";

import {
  createContext,
  useContext,
  useTransition,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { learnPreferenceMaxAge } from "../lib/displayPreferences";
import {
  learnLanguageCookie,
  translator,
  type LearnLanguage,
} from "../lib/language";

const LanguageContext = createContext<LearnLanguage>("en");

export function LearnLanguageProvider({
  language,
  children,
}: {
  language: LearnLanguage;
  children: ReactNode;
}) {
  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLearnLanguage() {
  return useContext(LanguageContext);
}

export function useLearnTranslator() {
  return translator(useLearnLanguage());
}

export function LearnLanguageToggle({ language }: { language: LearnLanguage }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next = language === "en" ? "vi" : "en";
  const label = next === "vi" ? "Chuyển sang tiếng Việt" : "Switch to English";
  return (
    <button
      type="button"
      lang={next}
      title={label}
      aria-label={label}
      disabled={pending}
      onClick={() => {
        document.cookie = `${learnLanguageCookie}=${next}; Path=/; Max-Age=${learnPreferenceMaxAge}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
        startTransition(() => router.refresh());
      }}
      className="learn-action flex size-8 shrink-0 items-center justify-center rounded-lg border border-learn-border bg-learn-raised text-[11px] font-semibold text-learn-muted hover:bg-learn-hover hover:text-learn-text"
    >
      {next.toUpperCase()}
    </button>
  );
}
