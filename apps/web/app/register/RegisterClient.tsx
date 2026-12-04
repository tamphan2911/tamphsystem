"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Loader2,
  LockKeyhole,
  Mail,
  User,
  UserPlus,
} from "lucide-react";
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
import { learnAuthStyles } from "@/sites/learn/lib/authStyles";
import {
  researchAuthCardClass,
  researchAuthErrorClass,
  researchAuthFooterClass,
  researchAuthFormClass,
  researchAuthHeaderClass,
  researchAuthIconClass,
  researchAuthLinkClass,
  researchAuthPageClass,
  researchAuthPrimaryButtonClass,
  researchAuthTitleClass,
} from "@/sites/research/lib/authStyles";
import { registerUser } from "./actions";

type RegisterSite = "research" | "learn" | "default";

function siteCopy(site: RegisterSite) {
  if (site === "research") {
    return {
      title: "REGISTER",
      subtitle: "",
    };
  }
  if (site === "learn") {
    return {
      title: "Create an account",
      subtitle: "Use one account for Learning Hub and Research Hub.",
    };
  }
  return {
    title: "Create account",
    subtitle: "Register with the shared TamphSystem account database.",
  };
}

export function RegisterClient({
  callbackUrl,
  site,
}: {
  callbackUrl: string;
  site: RegisterSite;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const copy = siteCopy(site);
  const isResearch = site === "research";
  const isLearn = site === "learn";
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    process.env.NEXT_PUBLIC_TURNSTILE_SITE ||
    "";

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const affiliation = String(formData.get("affiliation") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setError("Enter your full name to create the account.");
      return;
    }
    if (!email) {
      setError("Enter your email address to create the account.");
      return;
    }
    if (!affiliation) {
      setError("Enter your university or institution.");
      return;
    }
    if (!password) {
      setError("Create a password for this account.");
      return;
    }
    if (!confirmPassword) {
      setError("Retype the password to confirm it.");
      return;
    }
    if (!emailPattern.test(email)) {
      setError("Use a valid email address, for example name@university.edu.");
      return;
    }
    if (password.length < 6) {
      setError("Password must have at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Confirm password must match the password.");
      return;
    }

    setIsLoading(true);
    const result = await registerUser(formData);
    if (result?.error) {
      setError(result.error);
      setIsLoading(false);
      setTurnstileResetKey((current) => current + 1);
    }
  };

  return (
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
          mode="register"
          className={
            isLearn
              ? `${learnAuthStyles.card} max-w-lg`
              : isResearch
                ? `${researchAuthCardClass} max-w-lg`
                : "w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30"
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
                  <UserPlus aria-hidden="true" className="h-6 w-6" />
                </span>
                <span
                  className={
                    isLearn ? learnAuthStyles.title : researchAuthTitleClass
                  }
                >
                  {copy.title}
                </span>
              </h1>
            ) : (
              <>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:ring-blue-900">
                  <UserPlus className="h-6 w-6" />
                </div>
                <h1 className="mt-4 text-2xl font-bold tracking-tight">
                  {copy.title}
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {copy.subtitle}
                </p>
              </>
            )}
            {isLearn && (
              <p className={`mt-2 ${learnAuthStyles.muted}`}>{copy.subtitle}</p>
            )}
          </div>

          <form
            action={handleSubmit}
            className={
              isLearn
                ? learnAuthStyles.form
                : isResearch
                  ? researchAuthFormClass
                  : "space-y-5 px-8 py-7"
            }
          >
            {callbackUrl ? (
              <input type="hidden" name="callbackUrl" value={callbackUrl} />
            ) : null}

            <AuthFormField
              site={site}
              label="Full name"
              icon={User}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter your full legal name"
              required
            />
            <AuthFormField
              site={site}
              label="Email address"
              icon={Mail}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your working email"
              required
            />
            <AuthFormField
              site={site}
              label="Affiliation"
              icon={Building2}
              type="text"
              name="affiliation"
              autoComplete="organization"
              placeholder={
                isLearn
                  ? "University or institution"
                  : "Enter your university or institution"
              }
              required
            />
            <AuthFormField
              site={site}
              label="Password"
              icon={LockKeyhole}
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder={
                isLearn
                  ? "Password (6+ characters)"
                  : "Create a password with 6+ characters"
              }
              minLength={6}
              required
            />
            <AuthFormField
              site={site}
              label="Confirm password"
              icon={LockKeyhole}
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              placeholder={
                isLearn ? "Confirm password" : "Retype the same password"
              }
              minLength={6}
              required
            />

            {isLearn ? (
              <LearnTurnstileField
                siteKey={siteKey}
                resetKey={turnstileResetKey}
              />
            ) : (
              <TurnstileField
                siteKey={siteKey}
                resetKey={turnstileResetKey}
                theme={isResearch ? "dark" : "light"}
              />
            )}

            {error && (
              <div
                className={
                  isLearn
                    ? "learn-error flex items-start gap-3 rounded-lg border px-4 py-3 text-sm"
                    : isResearch
                      ? `${researchAuthErrorClass} research-auth-feedback`
                      : "flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200"
                }
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 flex-none" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={
                isLearn
                  ? learnAuthStyles.primary
                  : isResearch
                    ? researchAuthPrimaryButtonClass
                    : "inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-600 bg-blue-600 px-4 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 dark:border-blue-500 dark:bg-blue-500 dark:hover:bg-blue-400"
              }
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              {isLoading
                ? "Creating account..."
                : isLearn
                  ? "Register"
                  : "REGISTER"}
            </button>
          </form>

          <div
            className={
              isLearn
                ? learnAuthStyles.footer
                : isResearch
                  ? researchAuthFooterClass
                  : "border-t border-slate-100 px-8 py-5 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400"
            }
          >
            Already have an account?{" "}
            <AuthSwitchLink
              href={
                callbackUrl
                  ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : "/login"
              }
              className={
                isLearn
                  ? learnAuthStyles.link
                  : isResearch
                    ? researchAuthLinkClass
                    : "font-semibold text-blue-600 transition hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
              }
            >
              Sign in
            </AuthSwitchLink>
          </div>
        </AuthTransitionCard>
      </div>
    </>
  );
}
