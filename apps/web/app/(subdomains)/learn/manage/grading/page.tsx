import Link from "next/link";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized, translator } from "@/sites/learn/lib/language";
import { ManageForm } from "@/sites/learn/components/ManageForm";
import {
  gradingTrialCourse,
  gradingTrialSession,
  gradingTrialTitle,
} from "@/sites/learn/lib/gradingTrial";

export const dynamic = "force-dynamic";

export default async function GradingQueue() {
  const adminId = await requireLearnAdmin();
  const language = await getLearnLanguage();
  const t = translator(language);
  const [jobs, graded, trial] = await Promise.all([
    prisma.learnGradingJob.findMany({
      where: {
        OR: [
          { attemptId: null },
          { attempt: { userId: adminId } },
          {
            attempt: { exercise: { sessionId: { not: gradingTrialSession } } },
          },
        ],
      },
      orderBy: [
        { reviewReason: { sort: "asc", nulls: "last" } },
        { releaseAt: "asc" },
      ],
      take: 100,
      select: {
        id: true,
        releaseAt: true,
        reviewReason: true,
        project: {
          select: {
            id: true,
            sessionId: true,
            session: { select: { title: true, titleVi: true } },
            user: { select: { name: true, email: true } },
          },
        },
        attempt: {
          select: {
            id: true,
            exercise: {
              select: { session: { select: { title: true, titleVi: true } } },
            },
            user: { select: { name: true, email: true } },
          },
        },
      },
    }),
    prisma.learnExerciseAttempt.findMany({
      where: {
        aiModel: { not: null },
        OR: [
          { userId: adminId },
          { exercise: { sessionId: { not: gradingTrialSession } } },
        ],
      },
      orderBy: { gradedAt: "desc" },
      take: 50,
      select: {
        id: true,
        score: true,
        graderId: true,
        exercise: {
          select: { session: { select: { title: true, titleVi: true } } },
        },
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.course.findFirst({
      where: { id: gradingTrialCourse, authorId: adminId, isPublished: false },
      select: { id: true },
    }),
  ]);
  const date = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  const rowStyle = "flex flex-wrap items-center justify-between gap-3 py-3";
  return (
    <>
      <Link
        className="text-sm text-learn-accent hover:underline"
        href="/manage"
      >
        {t("Courses")}
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[26px] font-semibold">{t("Grading queue")}</h1>
        <ManageForm
          operation="verify-grading-api"
          label={t("Check OpenAI connection")}
        />
      </header>
      {trial && (
        <Link
          className="text-sm font-medium text-learn-accent hover:underline"
          href="/manage/grading/trial"
        >
          {t(gradingTrialTitle)}
        </Link>
      )}
      <ul className="divide-y divide-learn-border border-y border-learn-border">
        {jobs.map((job) => {
          const item = job.project ?? job.attempt;
          const session = job.project?.session ?? job.attempt?.exercise.session;
          if (!item || !session) return null;
          const href = job.project
            ? `/manage/projects/${job.project.sessionId}/${item.id}`
            : `/manage/grading/${item.id}`;
          return (
            <li key={job.id} className={rowStyle}>
              <div className="min-w-0 break-words">
                <Link
                  href={href}
                  className="font-medium text-learn-accent hover:underline"
                >
                  {localized(language, session.title, session.titleVi)}
                </Link>
                <p className="text-sm text-learn-muted">
                  {item.user.name ?? item.user.email}
                </p>
                <p className="text-sm text-learn-muted">
                  {t(
                    job.reviewReason
                      ? "Instructor review needed"
                      : "AI grade pending",
                  )}{" "}
                  ·{" "}
                  <time dateTime={job.releaseAt.toISOString()}>
                    {date.format(job.releaseAt)}
                  </time>
                </p>
              </div>
              {job.reviewReason && (
                <ManageForm
                  operation="retry-grade"
                  id={job.id}
                  label={t("Retry AI grading")}
                />
              )}
            </li>
          );
        })}
        {!jobs.length && (
          <li className="py-3 text-sm text-learn-muted">
            {t("No pending grades.")}
          </li>
        )}
      </ul>
      <section className="space-y-3">
        <h2 className="text-[18px] font-semibold">
          {t("Recent AI-graded exercises")}
        </h2>
        <ul className="divide-y divide-learn-border border-y border-learn-border">
          {graded.map((item) => (
            <li key={item.id} className={rowStyle}>
              <div className="min-w-0 break-words">
                <Link
                  href={`/manage/grading/${item.id}`}
                  className="font-medium text-learn-accent hover:underline"
                >
                  {localized(
                    language,
                    item.exercise.session.title,
                    item.exercise.session.titleVi,
                  )}
                </Link>
                <p className="text-sm text-learn-muted">
                  {item.user.name ?? item.user.email}
                </p>
              </div>
              <span className="text-sm text-learn-muted">
                {item.score}/10 ·{" "}
                {t(item.graderId ? "Instructor graded" : "AI graded")}
              </span>
            </li>
          ))}
          {!graded.length && (
            <li className="py-3 text-sm text-learn-muted">
              {t("No AI-graded exercises yet.")}
            </li>
          )}
        </ul>
      </section>
    </>
  );
}
