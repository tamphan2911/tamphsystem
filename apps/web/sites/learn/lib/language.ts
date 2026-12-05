import vi from "./ui.vi.json";

export type LearnLanguage = "en" | "vi";
export const learnLanguageCookie = "learn-language";

export function learnLanguage(value?: string): LearnLanguage {
  return value === "vi" ? "vi" : "en";
}

export const translator = (language: LearnLanguage) => (text: string) => {
  const translation =
    language === "vi" && Object.hasOwn(vi, text)
      ? (vi as Record<string, string>)[text]
      : undefined;
  return translation ?? text;
};

export function localized<T>(
  language: LearnLanguage,
  en: T,
  vi: NoInfer<T> | null | undefined,
): T {
  return language === "vi" && vi ? vi : en;
}
