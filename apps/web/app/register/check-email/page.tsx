import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { headers } from "next/headers";
import { LearnAuthFrame } from "@/sites/learn/components/LearnAuthFrame";
import { learnAuthStyles } from "@/sites/learn/lib/authStyles";
import {
  AuthDarkTheme,
  AuthLightTheme,
} from "@/sites/shared/components/AuthLightTheme";
import {
  researchAuthCardClass,
  researchAuthFooterClass,
  researchAuthHeaderClass,
  researchAuthIconClass,
  researchAuthLinkClass,
  researchAuthPageClass,
  researchAuthPrimaryButtonClass,
  researchAuthSubtitleClass,
  researchAuthTitleClass,
} from "@/sites/research/lib/authStyles";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; callbackUrl?: string }>;
}) {
  const t = translator(await getLearnLanguage());
  const { email, callbackUrl } = await searchParams;
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const isResearch = host.startsWith("research.");
  const isLearn = host.startsWith("learn.");
  const loginHref = callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}&email=${encodeURIComponent(email ?? "")}`
    : `/login?email=${encodeURIComponent(email ?? "")}`;

  const content = (
    <div
      className={
        isLearn
          ? learnAuthStyles.page
          : isResearch
            ? researchAuthPageClass
            : "flex min-h-screen items-center justify-center bg-slate-50 p-4 text-slate-950 dark:bg-slate-950 dark:text-white"
      }
    >
      {!isLearn && (isResearch ? <AuthDarkTheme /> : <AuthLightTheme />)}
      <div
        className={
          isLearn
            ? `${learnAuthStyles.card} max-w-lg text-center`
            : isResearch
              ? `${researchAuthCardClass} max-w-lg text-center`
              : "w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30"
        }
      >
        <div
          className={
            isLearn
              ? learnAuthStyles.header
              : isResearch
                ? researchAuthHeaderClass
                : "border-b border-slate-100 px-8 py-8 dark:border-slate-800"
          }
        >
          <div
            className={
              isLearn
                ? learnAuthStyles.icon
                : isResearch
                  ? researchAuthIconClass
                  : "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900"
            }
          >
            <MailCheck className="h-7 w-7" />
          </div>
          <h1
            className={
              isLearn
                ? `mt-2 ${learnAuthStyles.title}`
                : isResearch
                  ? researchAuthTitleClass
                  : "mt-5 text-2xl font-bold tracking-tight"
            }
          >
            {isResearch
              ? t("Check your email for Research Hub")
              : isLearn
                ? t("Check your email for Learning Hub")
                : t("Check your email")}
          </h1>
          <p
            className={
              isLearn
                ? `mt-3 ${learnAuthStyles.muted}`
                : isResearch
                  ? researchAuthSubtitleClass
                  : "mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400"
            }
          >
            {t("We sent an account verification link to")}{" "}
            <span
              className={
                isLearn
                  ? "break-words text-learn-text"
                  : isResearch
                    ? "font-normal text-[#E4E4E4]"
                    : "font-semibold text-slate-800 dark:text-slate-200"
              }
            >
              {email || "your registered email"}
            </span>
            {t(". Open that email and verify the account before logging in") +
              " "}
            {isResearch
              ? t("to Research Hub")
              : isLearn
                ? t("to Learning Hub")
                : ""}
            .
          </p>
        </div>
        <div
          className={
            isLearn
              ? `${learnAuthStyles.footer} space-y-3`
              : isResearch
                ? `${researchAuthFooterClass} space-y-3`
                : "space-y-3 px-8 py-6"
          }
        >
          <p
            className={
              isLearn
                ? learnAuthStyles.muted
                : isResearch
                  ? "text-sm leading-6 text-[#B0B0B0]"
                  : "text-sm leading-6 text-slate-500 dark:text-slate-400"
            }
          >
            {t(
              "The link expires in 24 hours. If you do not see the email, check spam or promotions first.",
            ) + " "}
            {!isLearn &&
              t("The sender can be configured when the site email is ready.")}
          </p>
          <Link
            href={loginHref}
            className={
              isLearn
                ? learnAuthStyles.primary
                : isResearch
                  ? `${researchAuthPrimaryButtonClass} w-auto px-5`
                  : "inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-5 text-sm font-bold text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-100 hover:shadow-md dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/55"
            }
          >
            {t("Go to login") + " "}
          </Link>
          {isResearch && (
            <p>
              <Link href="/login" className={researchAuthLinkClass}>
                {t("Back to sign in") + " "}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );

  return isLearn ? <LearnAuthFrame>{content}</LearnAuthFrame> : content;
}
