import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { auth } from "../../../../../../../auth";
import { prisma } from "@repo/db";
import { learnCourseWhere } from "@/sites/learn/lib/courseAccess";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { SessionStatus } from "@/sites/learn/components/SessionStatus";
import { CurriculumSidebar } from "@/sites/learn/components/CurriculumSidebar";
import { SessionClipboardGuard } from "@/sites/learn/components/SessionClipboardGuard";

export default async function LearningInterfaceLayout({
  params,
  children,
}: {
  params: Promise<{ courseId: string; sessionId: string }>;
  children: React.ReactNode;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [{ courseId, sessionId }, session] = await Promise.all([
    params,
    auth(),
  ]);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId)
    redirect(
      `/login?callbackUrl=${encodeURIComponent(`/courses/${courseId}/sessions/${sessionId}`)}`,
    );

  const where = await learnCourseWhere(courseId, userId);
  const [course, enrollment, completions, progress] = await Promise.all([
    prisma.course.findFirst({
      where,
      select: {
        title: true,
        titleVi: true,
        modules: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            titleVi: true,
            sessions: {
              orderBy: { order: "asc" },
              select: { id: true, title: true, titleVi: true, type: true },
            },
          },
        },
      },
    }),
    prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    }),
    prisma.sessionCompletion.findMany({
      where: { userId, courseId },
      select: { sessionId: true },
    }),
    prisma.learnSessionProgress.findMany({
      where: { userId, session: { module: { courseId } } },
      select: { sessionId: true },
    }),
  ]);
  if (
    !course ||
    !course.modules.some((module) =>
      module.sessions.some((item) => item.id === sessionId),
    )
  )
    notFound();
  if (!enrollment) redirect(`/courses/${courseId}`);
  const done = new Set(completions.map((item) => item.sessionId));
  const started = new Set(progress.map((item) => item.sessionId));

  const curriculum = (
    <nav aria-label={t("Course curriculum")}>
      <div className="border-b border-learn-border p-4">
        <Link
          href={`/courses/${courseId}`}
          className="learn-action inline-flex items-center gap-2 text-[14px] font-medium text-learn-muted hover:text-learn-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />{" "}
          {t("Course overview") + " "}
        </Link>
        <h2 className="mt-2 break-words text-[16px] font-semibold leading-snug">
          {localized(language, course.title, course.titleVi)}
        </h2>
      </div>
      <div className="divide-y divide-learn-border">
        {course.modules.map((module, index) => (
          <details
            key={module.id}
            open={module.sessions.some((item) => item.id === sessionId)}
            className="group"
          >
            <summary className="learn-action flex min-h-11 list-none items-center gap-2 px-4 py-2 text-[14px] font-semibold hover:bg-learn-hover [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1 break-words">
                {index + 1}. {localized(language, module.title, module.titleVi)}
              </span>
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-learn-muted group-open:rotate-180"
              />
            </summary>
            <ul className="space-y-1 px-2 pb-2">
              {module.sessions.map((item) => {
                const active = item.id === sessionId;
                const Icon = sessionTypes[item.type].icon;
                return (
                  <li key={item.id}>
                    <Link
                      href={`/courses/${courseId}/sessions/${item.id}`}
                      aria-current={active ? "page" : undefined}
                      className={`learn-action flex min-h-10 items-start gap-2 rounded-md px-3 py-2 text-[14px] leading-5 hover:bg-learn-hover hover:text-learn-accent ${active ? "bg-learn-hover font-semibold text-learn-accent" : "text-learn-muted"}`}
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0"
                      />
                      <span className="min-w-0 break-words">
                        {localized(language, item.title, item.titleVi)}
                        <span className="mt-0.5 block text-[12px] font-normal">
                          <SessionStatus
                            started={started.has(item.id)}
                            completed={done.has(item.id)}
                            t={t}
                          />
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </nav>
  );

  return (
    <SessionClipboardGuard className="mx-auto grid max-w-[78rem] items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <details className="group/curriculum rounded-lg border border-learn-border bg-learn-panel lg:hidden">
        <summary className="learn-action flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 py-2 text-[14px] font-semibold hover:bg-learn-hover [&::-webkit-details-marker]:hidden">
          {t("Course curriculum") + " "}
          <ChevronDown
            aria-hidden="true"
            className="size-4 text-learn-muted group-open/curriculum:rotate-180"
          />
        </summary>
        <div className="border-t border-learn-border">{curriculum}</div>
      </details>
      <CurriculumSidebar sessionId={sessionId}>{curriculum}</CurriculumSidebar>
      {children}
    </SessionClipboardGuard>
  );
}
