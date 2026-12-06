import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma, type Prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized, translator } from "@/sites/learn/lib/language";
import { ManageForm } from "@/sites/learn/components/ManageForm";
import {
  AdminBadge,
  AdminDisclosure,
  AdminHeading,
  AdminTabs,
} from "@/sites/learn/components/AdminChrome";
import { adminList, adminSecondary } from "@/sites/learn/lib/adminStyles";
import {
  adminHref,
  type AdminSearchParams,
} from "@/sites/learn/lib/adminFilters";
import {
  gradingTrialCourse,
  gradingTrialSession,
  gradingTrialTitle,
} from "@/sites/learn/lib/gradingTrial";

export const dynamic = "force-dynamic";

export default async function GradingQueue({
  searchParams,
}: {
  searchParams: Promise<AdminSearchParams>;
}) {
  const [adminId, language, params] = await Promise.all([
    requireLearnAdmin(),
    getLearnLanguage(),
    searchParams,
  ]);
  const t = translator(language);
  const visibleAttempt: Prisma.LearnExerciseAttemptWhereInput = {
    OR: [
      { userId: adminId },
      { exercise: { sessionId: { not: gradingTrialSession } } },
    ],
  };
  const visibleJob: Prisma.LearnGradingJobWhereInput = {
    OR: [{ attemptId: null }, { attempt: visibleAttempt }],
  };
  const [review, pending, trial] = await Promise.all([
    prisma.learnGradingJob.count({
      where: { ...visibleJob, reviewReason: { not: null } },
    }),
    prisma.learnGradingJob.count({
      where: { ...visibleJob, reviewReason: null },
    }),
    prisma.course.findFirst({
      where: { id: gradingTrialCourse, authorId: adminId, isPublished: false },
      select: { id: true },
    }),
  ]);
  const view =
    params.view === "review" ||
    params.view === "pending" ||
    params.view === "graded"
      ? params.view
      : review
        ? "review"
        : pending
          ? "pending"
          : "graded";
  const isReview = view === "review";
  const date = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  const user = { select: { name: true, email: true } } as const;
  const session = { select: { title: true, titleVi: true } } as const;
  const [jobs, attempts, projects] = await Promise.all([
    view !== "graded"
      ? prisma.learnGradingJob.findMany({
          where: {
            ...visibleJob,
            reviewReason: isReview ? { not: null } : null,
          },
          orderBy: [{ releaseAt: "asc" }, { id: "asc" }],
          take: 100,
          select: {
            id: true,
            releaseAt: true,
            project: { select: { id: true, sessionId: true, session, user } },
            attempt: {
              select: { id: true, exercise: { select: { session } }, user },
            },
          },
        })
      : [],
    view === "graded"
      ? prisma.learnExerciseAttempt.findMany({
          where: {
            ...visibleAttempt,
            score: { not: null },
            gradedAt: { not: null },
          },
          orderBy: [{ gradedAt: "desc" }, { id: "asc" }],
          take: 50,
          select: {
            id: true,
            score: true,
            gradedAt: true,
            graderId: true,
            exercise: { select: { session } },
            user,
          },
        })
      : [],
    view === "graded"
      ? prisma.learnProjectSubmission.findMany({
          where: { score: { not: null }, gradedAt: { not: null } },
          orderBy: [{ gradedAt: "desc" }, { id: "asc" }],
          take: 50,
          select: {
            id: true,
            sessionId: true,
            score: true,
            gradedAt: true,
            graderId: true,
            session,
            user,
          },
        })
      : [],
  ]);
  const history = [
    ...attempts.map((item) => ({
      ...item,
      session: item.exercise.session,
      href: `/manage/grading/${item.id}`,
      type: "Exercise",
    })),
    ...projects.map((item) => ({
      ...item,
      href: `/manage/projects/${item.sessionId}/${item.id}`,
      type: "Project",
    })),
  ]
    .sort((a, b) => b.gradedAt!.getTime() - a.gradedAt!.getTime())
    .slice(0, 50);
  const row = "flex flex-wrap items-center gap-3 px-3 py-3 sm:px-4";
  const openLabel = t("Open submission");

  return (
    <>
      <AdminHeading
        title={t("Grading queue")}
        meta={`${t("Needs review")}: ${review} · ${t("Waiting for AI")}: ${pending}`}
      />
      <AdminTabs
        label={t("Grading queue")}
        active={view}
        items={[
          {
            id: "review",
            label: `${t("Needs review")} (${review})`,
            href: adminHref("/manage/grading", { view: "review" }),
          },
          {
            id: "pending",
            label: `${t("Waiting for AI")} (${pending})`,
            href: adminHref("/manage/grading", { view: "pending" }),
          },
          {
            id: "graded",
            label: t("Recently graded"),
            href: adminHref("/manage/grading", { view: "graded" }),
          },
        ]}
      />
      {view === "graded" ? (
        <ul className={adminList}>
          {history.map((item) => (
            <li key={item.href} className={row}>
              <div className="min-w-0 flex-1 basis-52">
                <Link
                  href={item.href}
                  className="learn-action block break-words text-sm font-semibold hover:text-learn-accent"
                >
                  {localized(
                    language,
                    item.session.title,
                    item.session.titleVi,
                  )}
                </Link>
                <p className="break-words text-xs text-learn-muted">
                  {item.user.name ?? item.user.email} · {t(item.type)} ·{" "}
                  <time dateTime={item.gradedAt!.toISOString()}>
                    {date.format(item.gradedAt!)}
                  </time>
                </p>
              </div>
              <strong className="text-sm tabular-nums">{item.score}/10</strong>
              <AdminBadge tone="success">
                {t(item.graderId ? "Instructor graded" : "AI graded")}
              </AdminBadge>
              <Link
                href={item.href}
                title={openLabel}
                aria-label={`${openLabel}: ${localized(language, item.session.title, item.session.titleVi)}`}
                className={`${adminSecondary} size-9 justify-center px-0`}
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          ))}
          {!history.length && (
            <li className="p-4 text-sm text-learn-muted">
              {t("No graded submissions yet.")}
            </li>
          )}
        </ul>
      ) : (
        <ul className={adminList}>
          {jobs.map((job) => {
            const item = job.project ?? job.attempt;
            const lesson =
              job.project?.session ?? job.attempt?.exercise.session;
            if (!item || !lesson) return null;
            const title = localized(language, lesson.title, lesson.titleVi);
            const href = job.project
              ? `/manage/projects/${job.project.sessionId}/${item.id}`
              : `/manage/grading/${item.id}`;
            return (
              <li key={job.id} className={row}>
                <div className="min-w-0 flex-1 basis-52">
                  <Link
                    href={href}
                    className="learn-action block break-words text-sm font-semibold hover:text-learn-accent"
                  >
                    {title}
                  </Link>
                  <p className="break-words text-xs text-learn-muted">
                    {item.user.name ?? item.user.email} ·{" "}
                    {t(job.project ? "Project" : "Exercise")}
                  </p>
                </div>
                <AdminBadge tone={isReview ? "review" : "neutral"}>
                  {t(
                    isReview ? "Instructor review needed" : "AI grade pending",
                  )}
                </AdminBadge>
                {!isReview && (
                  <time
                    dateTime={job.releaseAt.toISOString()}
                    className="text-xs text-learn-muted"
                  >
                    {date.format(job.releaseAt)}
                  </time>
                )}
                {isReview && (
                  <ManageForm
                    operation="retry-grade"
                    id={job.id}
                    label={t("Retry AI grading")}
                  />
                )}
                <Link
                  href={href}
                  title={openLabel}
                  aria-label={`${openLabel}: ${title}`}
                  className={`${adminSecondary} size-9 justify-center px-0`}
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            );
          })}
          {!jobs.length && (
            <li className="p-4 text-sm text-learn-muted">
              {t(
                isReview ? "No submissions need review." : "No pending grades.",
              )}
            </li>
          )}
        </ul>
      )}
      <AdminDisclosure label={t("Grading tools")}>
        <div className="flex flex-wrap items-start gap-3">
          <ManageForm
            operation="verify-grading-api"
            label={t("Check OpenAI connection")}
          />
          {trial && (
            <Link className={adminSecondary} href="/manage/grading/trial">
              {t(gradingTrialTitle)}
            </Link>
          )}
        </div>
      </AdminDisclosure>
    </>
  );
}
