import { cookies, headers } from "next/headers";
import {
  learnPreferenceCookies,
  learnPreferenceMaxAge,
  learnTheme,
  learnThemeCookie,
  type LearnDisplayPreferences,
} from "./displayPreferences";
import { learnLanguage, learnLanguageCookie } from "./language";

export async function getLearnDisplayPreferences(): Promise<LearnDisplayPreferences> {
  const jar = await cookies();
  return {
    language: learnLanguage(jar.get(learnLanguageCookie)?.value),
    theme: learnTheme(jar.get(learnThemeCookie)?.value),
  };
}

export async function setLearnDisplayCookies(
  preferences: LearnDisplayPreferences,
) {
  const [jar, request] = await Promise.all([cookies(), headers()]);
  const forwardedProtocol = request
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const secure = forwardedProtocol
    ? forwardedProtocol === "https"
    : (request.get("origin")?.startsWith("https://") ??
      process.env.NODE_ENV === "production");
  for (const [name, value] of learnPreferenceCookies(preferences)) {
    jar.set(name, value, {
      path: "/",
      maxAge: learnPreferenceMaxAge,
      sameSite: "lax",
      secure,
    });
  }
}
