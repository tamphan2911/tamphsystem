import {
  learnLanguage,
  learnLanguageCookie,
  type LearnLanguage,
} from "./language";

export type LearnTheme = "light" | "dark";
export type LearnDisplayPreferences = {
  language: LearnLanguage;
  theme: LearnTheme;
};
export const learnThemeCookie = "learn-theme";
export const learnPreferenceMaxAge = 60 * 60 * 24 * 365;

export function learnTheme(value?: string | null): LearnTheme {
  return value === "dark" ? "dark" : "light";
}

export function accountLearnPreferences(user: {
  learnLanguagePreference: string;
  learnThemePreference: string;
}): LearnDisplayPreferences {
  return {
    language: learnLanguage(user.learnLanguagePreference),
    theme: learnTheme(user.learnThemePreference),
  };
}

export function readLearnPreferenceForm(
  form: FormData,
): LearnDisplayPreferences | null {
  const language = form.get("language");
  const theme = form.get("theme");
  return (language === "en" || language === "vi") &&
    (theme === "light" || theme === "dark")
    ? { language, theme }
    : null;
}

export function learnPreferenceCookies({
  language,
  theme,
}: LearnDisplayPreferences) {
  return [
    [learnLanguageCookie, language],
    [learnThemeCookie, theme],
  ] as const;
}
