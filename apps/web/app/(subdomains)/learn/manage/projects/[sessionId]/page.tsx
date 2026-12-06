import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma, type Prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized, translator } from "@/sites/learn/lib/language";
import { projectVersionState } from "@/sites/learn/lib/projectRules";

export const dynamic = "force-dynamic";
const size = 20;
const tabs = [
  ["awaiting", "Awaiting grade"],
  ["graded", "Graded"],
  ["all", "All submissions"],
] as const;

export default async function ProjectQueue({
  params,
  searchParams,
}: {
  params: Promise<{ sessionId: string }>;
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  await requireLearnAdmin();
  const [{ sessionId }, query, language] = await Promise.all([
    params,
    searchParams,
    getLearnLanguage(),
  ]);
  const t = translator(language);
  const status = tabs.find(([key]) => key === query.status)?.[0] ?? "awaiting";
  const root = `/manage/projects/${sessionId}`;
  const where: Prisma.LearnProjectSubmissionWhereInput = {
    sessionId,
    ...(status === "awaiting"
      ? { gradedAt: null }
      : status === "graded"
        ? { gradedAt: { not: null } }
        : {}),
  };
  const [session, count] = await Promise.all([
    prisma.session.findFirst({
      where: { id: sessionId, type: "PROJECT" },
      select: {
        title: true,
        titleVi: true,
        module: {
          select: {
            course: { select: { id: true, title: true, titleVi: true } },
          },
        },
      },
    }),
    prisma.learnProjectSubmission.count({ where }),
  ]);
  if (!session) notFound();
  const course = session.module.course;
  const pages = Math.max(1, Math.ceil(count / size));
  const page = /^\d+$/.test(query.page ?? "")
    ? Math.max(1, Math.min(pages, Number(query.page)))
    : 1;
  const results = await prisma.learnProjectSubmission.findMany({
    where,
    orderBy: [{ submittedAt: "desc" }, { id: "desc" }],
    skip: (page - 1) * size,
    take: size,
    select: {
      id: true,
      version: true,
      submittedAt: true,
      gradedAt: true,
      score: true,
      user: { select: { name: true, email: true } },
    },
  });
  const date = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  return (
    <>
      <Link
        href={`/manage/courses/${course.id}`}
        className="text-sm text-learn-accent hover:underline"
      >
        {localized(language, course.title, course.titleVi)}
      </Link>
      <header>
        <h1 className="break-words text-[26px] font-semibold">
          {t("Project submissions")}
        </h1>
        <p className="mt-1 text-sm text-learn-muted">
          {localized(language, session.title, session.titleVi)}
        </p>
      </header>
      <nav
        aria-label={t("Submission status")}
        className="flex flex-wrap gap-2 border-b border-learn-border pb-3"
      >
        {tabs.map(([key, label]) => (
          <Link
            key={key}
            href={`${root}?status=${key}`}
            aria-current={status === key ? "page" : undefined}
            className={`learn-action rounded-md px-3 py-2 text-sm ${status === key ? "bg-learn-hover text-learn-accent" : "text-learn-muted hover:bg-learn-hover"}`}
          >
            {t(label)}
          </Link>
        ))}
      </nav>
      {results.length === 0 ? (
        <p className="text-sm text-learn-muted">
          {t("No project submissions in this view.")}
        </p>
      ) : (
        <ul className="divide-y divide-learn-border border-b border-learn-border">
          {results.map((row) => (
            <li key={row.id}>
              <Link
                href={`${root}/${row.id}`}
                className="learn-action grid min-w-0 gap-1 rounded-md px-3 py-3 hover:bg-learn-hover sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4"
              >
                <div className="min-w-0 break-words">
                  <p className="font-medium">
                    {row.user.name ?? row.user.email}
                  </p>
                  {row.user.name && (
                    <p className="mt-1 text-sm text-learn-muted">
                      {row.user.email}
                    </p>
                  )}
                </div>
                <div className="text-sm text-learn-muted sm:text-right">
                  <p>
                    {t("Version")} {row.version} · {t(projectVersionState(row))}
                    {row.gradedAt && ` · ${row.score}/10`}
                  </p>
                  <time dateTime={row.submittedAt.toISOString()}>
                    {date.format(row.submittedAt)}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {pages > 1 && (
        <nav
          aria-label={t("Project submissions")}
          className="flex flex-wrap items-center gap-3 text-sm"
        >
          {page > 1 && (
            <Link
              className="text-learn-accent hover:underline"
              href={`${root}?status=${status}&page=${page - 1}`}
            >
              {t("Previous page")}
            </Link>
          )}
          <span>
            {page} / {pages}
          </span>
          {page < pages && (
            <Link
              className="text-learn-accent hover:underline"
              href={`${root}?status=${status}&page=${page + 1}`}
            >
              {t("Next page")}
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
