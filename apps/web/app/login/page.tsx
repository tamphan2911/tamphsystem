import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { AlertTriangle, LockKeyhole, LogIn, Mail } from "lucide-react";
import { headers } from "next/headers";
import { TurnstileField } from "@/sites/shared/components/TurnstileField";
import { LearnTurnstileField } from "@/sites/learn/components/LearnTurnstileField";
import {
  AuthDarkTheme,
  AuthLightTheme,
} from "@/sites/shared/components/AuthLightTheme";
import {
  AuthSwitchLink,
  AuthTransitionCard,
} from "@/sites/shared/components/AuthTransition";
import { AuthFormField } from "@/sites/shared/components/AuthFormField";
import { LearnAuthFrame } from "@/sites/learn/components/LearnAuthFrame";
import { learnAuthStyles } from "@/sites/learn/lib/authStyles";
import {
  researchAuthCardClass,
  researchAuthFooterClass,
  researchAuthFormClass,
  researchAuthHeaderClass,
  researchAuthIconClass,
  researchAuthLinkClass,
  researchAuthPageClass,
  researchAuthPrimaryButtonClass,
  researchAuthTitleClass,
  researchAuthWarningClass,
} from "@/sites/research/lib/authStyles";
import { turnstileSiteKey } from "@/sites/shared/lib/turnstile";
import { loginUser } from "./actions";

function safeRedirectPath(value: string | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }

  return value;
}

function warningCopy(warning?: string, email?: string) {
  if (warning === "unverified") {
    return {
      title: "Email verification required",
      detail: `The account ${email || "you entered"} is registered but not verified yet. Please open the verification email and activate the account before logging in.`,
    };
  }
  if (warning === "missing") {
    return {
      title: "Missing login information",
      detail: "Enter both email and password to continue.",
    };
  }
  if (warning === "missing_email") {
    return {
      title: "Email address required",
      detail: "Enter the email address registered with your account.",
    };
  }
  if (warning === "missing_password") {
    return {
      title: "Password required",
      detail: "Enter your password to sign in.",
    };
  }
  if (warning === "email_not_found") {
    return {
      title: "Email not found",
      detail: `${email || "This email address"} is not registered in our system. Check the spelling or register a new account.`,
    };
  }
  if (warning === "password_wrong") {
    return {
      title: "Incorrect password",
      detail:
        "This email exists, but the password is not correct. Check it and try again.",
    };
  }
  if (warning === "security") {
    return {
      title: "Security check required",
      detail:
        "Cloudflare verification was not completed. Wait for the checkbox to load, complete it, then sign in again.",
    };
  }
  if (warning === "security_config") {
    return {
      title: "Security check is not configured",
      detail:
        "The server has a Turnstile secret key but no public site key. Add NEXT_PUBLIC_TURNSTILE_SITE_KEY in Railway, redeploy, then try again.",
    };
  }
  return null;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string;
    warning?: string;
    email?: string;
    error?: string;
    reset?: string;
  }>;
}) {
  const t = translator(await getLearnLanguage());
  const { callbackUrl, warning, email, error } = await searchParams;
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const isResearch = host.startsWith("research.");
  const isLearn = host.startsWith("learn.");
  const site = isResearch ? "research" : isLearn ? "learn" : "default";
  const redirectTo = safeRedirectPath(callbackUrl);
  const siteKey = turnstileSiteKey();
  const warningMessage =
    warningCopy(warning, email) ||
    (error
      ? {
          title: "Login failed",
          detail:
            "The email or password is not correct, or the account is not active yet.",
        }
      : null);

  const content = (
    <>
      <div
        className={
          isLearn
            ? learnAuthStyles.page
            : isResearch
              ? researchAuthPageClass
              : "flex min-h-screen items-center justify-center bg-slate-50 p-4 text-slate-950 transition-colors duration-200 dark:bg-slate-950 dark:text-white"
        }
      >
        {!isLearn && (isResearch ? <AuthDarkTheme /> : <AuthLightTheme />)}
        <AuthTransitionCard
          mode="login"
          className={
            isLearn
              ? `${learnAuthStyles.card} max-w-md`
              : isResearch
                ? `${researchAuthCardClass} max-w-md`
                : "w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30"
          }
        >
          <div
            className={
              isLearn
                ? learnAuthStyles.header
                : isResearch
                  ? researchAuthHeaderClass
                  : "border-b border-slate-100 px-8 py-7 text-center dark:border-slate-800"
            }
          >
            {isResearch || isLearn ? (
              <h1 className="inline-flex items-center justify-center gap-2">
                <span
                  className={
                    isLearn ? learnAuthStyles.icon : researchAuthIconClass
                  }
                >
                  <LogIn aria-hidden="true" className="h-6 w-6" />
                </span>
                <span
                  className={
                    isLearn ? learnAuthStyles.title : researchAuthTitleClass
                  }
                >
                  {isLearn ? t("Sign in") : t("SIGN IN")}
                </span>
              </h1>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-900">
                  <LogIn className="h-6 w-6" />
                </div>
                <h1 className="mt-4 text-2xl font-bold tracking-tight">
                  {t("Sign in") + " "}
                </h1>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {t(
                    "Use your TamphSystem account across portfolio, learn, admin, and research.",
                  ) + " "}
                </p>
              </>
            )}
            {isLearn && (
              <p className={`mt-2 ${learnAuthStyles.muted}`}>
                {t("Use the same account for Learning Hub and Research Hub.") +
                  " "}
              </p>
            )}
          </div>

          <form
            action={loginUser}
            className={
              isLearn
                ? learnAuthStyles.form
                : isResearch
                  ? researchAuthFormClass
                  : "space-y-5 px-8 py-7"
            }
          >
            <input type="hidden" name="callbackUrl" value={redirectTo} />
            <AuthFormField
              site={site}
              label={t("Email address")}
              icon={Mail}
              type="email"
              name="email"
              autoComplete="username"
              defaultValue={email ?? ""}
              placeholder={
                site === "default"
                  ? t("you@example.com")
                  : t("Enter your account email")
              }
              required
            />
            <AuthFormField
              site={site}
              label={t("Password")}
              icon={LockKeyhole}
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder={
                site === "default"
                  ? t("Your password")
                  : t("Enter your password")
              }
              required
            />

            {isLearn ? (
              <LearnTurnstileField siteKey={siteKey} />
            ) : (
              <TurnstileField
                siteKey={siteKey}
                theme={isResearch ? "dark" : "light"}
              />
            )}

            {warningMessage && (
              <div
                className={
                  isLearn
                    ? "learn-warning flex items-start gap-3 rounded-lg border px-4 py-3 text-sm"
                    : isResearch
                      ? `${researchAuthWarningClass} research-auth-feedback`
                      : "flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100"
                }
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" />
                <div>
                  <p className="font-bold">{warningMessage.title}</p>
                  <p className="mt-1 leading-5">{warningMessage.detail}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className={
                isLearn
                  ? learnAuthStyles.primary
                  : isResearch
                    ? researchAuthPrimaryButtonClass
                    : "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-600 bg-blue-600 px-4 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 dark:border-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
              }
            >
              <LogIn className="h-4 w-4" />
              {isResearch ? t("SIGN IN") : t("Sign in")}
            </button>
          </form>

          <div
            className={
              isLearn
                ? `${learnAuthStyles.footer} space-y-3`
                : isResearch
                  ? `${researchAuthFooterClass} space-y-3`
                  : "border-t border-slate-100 px-8 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400"
            }
          >
            <p>
              {t("Need an account?")}{" "}
              <AuthSwitchLink
                href={`/register?callbackUrl=${encodeURIComponent(redirectTo)}`}
                className={
                  isLearn
                    ? learnAuthStyles.link
                    : isResearch
                      ? researchAuthLinkClass
                      : "font-semibold text-blue-600 transition hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                }
              >
                {t("Register here") + " "}
              </AuthSwitchLink>
            </p>
            <p>
              {t("Forget your password?")}{" "}
              <AuthSwitchLink
                href="/forgot-password"
                className={
                  isLearn
                    ? learnAuthStyles.link
                    : isResearch
                      ? researchAuthLinkClass
                      : "font-semibold text-blue-600 transition hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                }
              >
                {t("Reset it here") + " "}
              </AuthSwitchLink>
              .
            </p>
          </div>
        </AuthTransitionCard>
      </div>
    </>
  );

  return isLearn ? <LearnAuthFrame>{content}</LearnAuthFrame> : content;
}
