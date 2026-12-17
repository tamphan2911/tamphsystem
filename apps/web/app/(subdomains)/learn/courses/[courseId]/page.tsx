import { localized, translator } from "@/sites/learn/lib/language";
import { sessionDuration } from "@/sites/learn/lib/sessionDuration";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { splitCourseDescription } from "@/sites/learn/lib/courseCatalog";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock3,
  Layers,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { CourseArtwork } from "@/sites/learn/components/CourseArtwork";
import { CourseProgress } from "@/sites/learn/components/CourseProgress";
import { CourseReadingSidebar } from "@/sites/learn/components/CourseReadingSidebar";
import { CourseProgramTags } from "@/sites/learn/components/CourseProgramTags";
import { courseAssessmentFinishes } from "@/sites/learn/lib/courseEnrollmentTime";
import { courseReadingsWithNotes } from "@/sites/learn/lib/courseReadings";
import { auth } from "../../../../../auth";
import { prisma } from "@repo/db";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";
import { learnCourseWhere } from "@/sites/learn/lib/courseAccess";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { assessmentLabels } from "@/sites/learn/lib/assessmentStructure";
import { SessionStatus } from "@/sites/learn/components/SessionStatus";
import { courseLevelLabels } from "@/sites/learn/lib/courseLevels";
import { EnrollmentCodeForm } from "@/sites/learn/components/EnrollmentCodeForm";
import { Fragment } from "react";
import { securitiesPartIndex, securitiesParts, securitiesTechnicalOpeningId } from "@repo/db/prisma/learning-content/securities-analysis/curriculum";
import { securitiesAnalysisId } from "@repo/db/prisma/learning-content/securities-analysis/textbook";
import { derivativePartIndex, derivativesParts } from "@repo/db/prisma/learning-content/derivatives-analysis/curriculum";
import { derivativesAnalysisId } from "@repo/db/prisma/learning-content/derivatives-analysis/textbook";
import { dataVisualizationId, galleryPrefix } from "@repo/db/prisma/learning-content/data-visualization/model";

const isPythonGallery = (moduleId: string) => moduleId.startsWith(galleryPrefix);

export const dynamic = "force-dynamic";

const enrollButtonClass =
  "learn-action learn-primary flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-center text-[14px] font-semibold";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [{ courseId }, session] = await Promise.all([params, auth()]);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const where = await learnCourseWhere(courseId, userId);
  const practice = isAptisCourse(courseId);

  const [course, completions, progress] = await Promise.all([
    prisma.course.findFirst({
      where,
      select: {
        id: true,
        title: true,
        titleVi: true,
        description: true,
        descriptionVi: true,
        learnIcon: true,
        programs: true,
        level: true,
        author: { select: { name: true } },
        enrollments: userId
          ? {
              where: { userId },
              select: { progressPercentage: true, enrolledAt: true, completedAt: true },
            }
          : false,
        modules: {
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            titleVi: true,
            sessions: {
              orderBy: { order: "asc" },
              select: {
                id: true,
                title: true,
                titleVi: true,
                type: true,
                assessmentKind: true,
                year: true,
                content: true,
                estimatedMinutes: true,
                learnExercise: { select: { seconds: true } },
              },
            },
          },
        },
      },
    }),
    userId
      ? prisma.sessionCompletion.findMany({
          where: { userId, courseId },
          select: { sessionId: true },
        })
      : Promise.resolve([]),
    userId
      ? prisma.learnSessionProgress.findMany({
          where: { userId, session: { module: { courseId } } },
          select: { sessionId: true },
        })
      : Promise.resolve([]),
  ]);

  if (!course) notFound();

  const enrollment = course.enrollments?.[0];
  const finishedAt = practice ? enrollment?.completedAt ?? null :
    enrollment && userId
      ? ((await courseAssessmentFinishes(prisma, userId, [courseId])).get(
          courseId,
        ) ?? null)
      : null;
  const completed = new Set(completions.map(({ sessionId }) => sessionId));
  const started = new Set(progress.map(({ sessionId }) => sessionId));
  const sessions = course.modules.flatMap((module) => module.sessions);
  const required = sessions.filter(({ type }) => type !== "LESSON_EXPLORATION");
  const requiredDone = required.filter(({ id }) => completed.has(id)).length;
  const nextSession =
    required.find((item) => !completed.has(item.id)) ?? sessions[0];
  const openModule =
    enrollment && nextSession
      ? course.modules.find((module) =>
          module.sessions.some((item) => item.id === nextSession.id),
        )
      : course.modules[0];
  const courseHref = `/courses/${course.id}`;
  const { summary, overview } = splitCourseDescription(
    localized(language, course.description, course.descriptionVi),
  );
  const readings = courseReadingsWithNotes(
    course.id,
    course.modules.map(({ id }) => id),
    course.title,
  );
  const hasReadings = !!readings.book || readings.groups.length > 0;

  return (
    <div className="mx-auto max-w-[72rem] pb-14 pt-6 sm:pt-10">
      <Link
        href="/courses"
        className="learn-action inline-flex items-center gap-2 rounded-sm text-[14px] font-medium text-learn-muted hover:text-learn-accent"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />{" "}
        {t("All courses") + " "}
      </Link>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-12">
        <header className="min-w-0">
          <h1 className="break-words text-[34px] font-light leading-tight sm:text-[48px]">
            {localized(language, course.title, course.titleVi)}
          </h1>
          {summary && (
            <p className="mt-4 max-w-3xl whitespace-pre-line break-words text-[16px] leading-7 text-learn-muted">
              {summary}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-learn-muted">
            <span className="font-semibold text-learn-accent">
              {t(courseLevelLabels[course.level])}
            </span>
            {course.author.name && (
              <span className="inline-flex items-center gap-2">
                <UserRound
                  aria-hidden="true"
                  className="size-4 shrink-0 text-learn-accent"
                />
                {course.author.name}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <Layers aria-hidden="true" className="size-4 text-learn-accent" />
              {course.modules.length}{" "}
              {t(course.modules.length === 1 ? "module" : "modules")}
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen
                aria-hidden="true"
                className="size-4 text-learn-accent"
              />
              {sessions.length}{" "}
              {t(sessions.length === 1 ? "session" : "sessions")}
            </span>
          </div>
          {course.programs.length > 0 && <div className="mt-4"><CourseProgramTags ids={course.programs} language={language} /></div>}
          {(overview || hasReadings) && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              <a
                href="#curriculum"
                className="learn-action inline-flex min-h-9 items-center gap-2 rounded-md text-[14px] font-medium text-learn-accent hover:underline"
              >
                {t("Curriculum")}
                <ChevronDown aria-hidden="true" className="size-4" />
              </a>
              {hasReadings && (
                <a
                  href="#support-materials"
                  className="learn-action inline-flex min-h-9 items-center gap-2 rounded-md text-[14px] font-medium text-learn-accent hover:underline"
                >
                  {language === "vi" ? "Tài liệu đọc" : "Readings"}
                  <ChevronDown aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>
          )}
        </header>

        <aside
          className={`min-w-0 rounded-lg border border-learn-border bg-learn-panel lg:col-start-2 lg:row-start-1 ${hasReadings ? "" : "lg:sticky lg:top-24"} ${overview ? "lg:row-span-3" : "lg:row-span-2"}`}
        >
          <CourseArtwork
            icon={course.learnIcon}
            title={course.title}
            className="aspect-[16/7] rounded-t-lg border-b border-learn-border"
          />
          <div className="space-y-4 p-5">
            {enrollment ? (
              <>
                <CourseProgress
                  value={enrollment.progressPercentage}
                  finishedAt={finishedAt}
                  timeline={{
                    enrolledAt: enrollment.enrolledAt,
                    now: new Date(),
                  }}
                  language={language}
                />
                {practice && <p className="text-[13px] leading-5 text-learn-muted">
                  {language === "vi" ? "Chỉ quản trị viên. Hoàn thành từng bài luyện để kết thúc khóa học." : "Admin only. Finish each timed session to complete this course."}
                </p>}
                {!practice && !finishedAt && (
                  <p className="text-[13px] leading-5 text-learn-muted">
                    {t(
                      "To finish the course, pass every section review, the midterm, and the final exam.",
                    )}
                  </p>
                )}
                {nextSession ? (
                  <Link
                    href={`${courseHref}/sessions/${nextSession.id}`}
                    className={enrollButtonClass}
                  >
                    {requiredDone >= required.length
                      ? t("Review course")
                      : finishedAt
                        ? t("Continue sessions")
                        : requiredDone
                          ? t("Continue course")
                          : t("Start course")}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ) : (
                  <p className="text-[14px] text-learn-muted">
                    {t("No sessions are available yet.") + " "}
                  </p>
                )}
              </>
            ) : userId ? (
              <EnrollmentCodeForm
                courseId={course.id}
                buttonClass={enrollButtonClass}
              />
            ) : (
              <>
                <Link
                  href={`/login?callbackUrl=${encodeURIComponent(courseHref)}`}
                  className={enrollButtonClass}
                >
                  {t("Sign in to enroll")}{" "}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <p className="text-center text-[13px] leading-5 text-learn-muted">
                  {t("You can preview the curriculum below.") + " "}
                </p>
              </>
            )}
          </div>
          <CourseReadingSidebar readings={readings} language={language} />
        </aside>

        {overview && (
          <section
            aria-labelledby="course-overview"
            className="min-w-0 border-t border-learn-border pt-5 lg:col-start-1 lg:row-start-2"
          >
            <h2 id="course-overview" className="mb-4 text-[24px] font-semibold">
              {t("Course overview")}
            </h2>
            <div className="learn-reading [&_h3]:text-[17px] [&_li+li]:mt-1.5">
              <Markdown>{overview}</Markdown>
            </div>
          </section>
        )}
        <section
          aria-labelledby="curriculum"
          className={`min-w-0 space-y-3 lg:col-start-1 ${overview ? "lg:row-start-3" : "lg:row-start-2"}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-learn-border pb-2 pt-5">
            <h2
              id="curriculum"
              className="scroll-mt-24 text-[24px] font-semibold"
            >
              {t("Curriculum") + " "}
            </h2>
            {!enrollment && sessions.length > 0 && (
              <p className="inline-flex items-center gap-1.5 text-[13px] text-learn-muted">
                <LockKeyhole aria-hidden="true" className="size-3.5" />{" "}
                {t("Enroll to open sessions") + " "}
              </p>
            )}
          </div>

          {course.modules.length === 0 && (
            <p className="rounded-lg border border-dashed border-learn-border px-4 py-6 text-[14px] text-learn-muted">
              {t("This course does not have any modules yet.") + " "}
            </p>
          )}

          {course.modules.map((module, index) => (
            <Fragment key={module.id}>
            {course.id === dataVisualizationId && course.modules.some(({ id }) => isPythonGallery(id)) &&
              (index === 0 || (isPythonGallery(module.id) && !isPythonGallery(course.modules[index - 1]!.id))) && (
              <h3 className="border-b border-learn-border pb-2 pt-4 text-[17px] font-semibold text-learn-text">
                <span className="mr-2 text-learn-accent">{isPythonGallery(module.id) ? "II." : "I."}</span>
                {isPythonGallery(module.id)
                  ? localized<string>(language, "Python Plot Gallery (optional)", "Thư viện biểu đồ Python (tự chọn)")
                  : localized<string>(language, "Wilke’s textbook and workshops", "Giáo trình Wilke và các buổi thực hành")}
              </h3>
            )}
            {course.id === securitiesAnalysisId && (index === 0 || securitiesPartIndex(course.modules[index - 1]!.id) !== securitiesPartIndex(module.id)) && (
              <h3 className="border-b border-learn-border pb-2 pt-4 text-[17px] font-semibold text-learn-text">
                <span className="mr-2 text-learn-accent">{securitiesPartIndex(module.id) + 1}.</span>
                {securitiesParts[securitiesPartIndex(module.id)]!.title[language === "vi" ? 1 : 0]}
              </h3>
            )}
            {course.id === derivativesAnalysisId && (index === 0 || derivativePartIndex(course.modules[index - 1]!.id) !== derivativePartIndex(module.id)) && (
              <h3 className="border-b border-learn-border pb-2 pt-4 text-[17px] font-semibold text-learn-text">
                <span className="mr-2 text-learn-accent">{derivativePartIndex(module.id) + 1}.</span>
                {derivativesParts[derivativePartIndex(module.id)]![language === "vi" ? 1 : 0]}
              </h3>
            )}
            <details
              open={openModule?.id === module.id}
              className="group rounded-lg border border-learn-border bg-learn-panel"
            >
              <summary className="learn-action grid min-h-15 list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-4 py-3 [&::-webkit-details-marker]:hidden hover:bg-learn-hover">
                <span className="grid size-8 place-items-center rounded-md border border-learn-border bg-learn-raised text-[13px] font-semibold text-learn-accent">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block break-words text-[15px] font-semibold">
                    {localized(language, module.title, module.titleVi)}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-learn-muted">
                    {module.sessions.length}{" "}
                    {t(module.sessions.length === 1 ? "session" : "sessions")}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 text-learn-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              {module.sessions.length ? (
                <ul className="divide-y divide-learn-border border-t border-learn-border">
                  {module.sessions.map((item) => {
                    const { label: typeLabel, icon: Icon } =
                      sessionTypes[item.type];
                    const label = item.assessmentKind
                      ? assessmentLabels[item.assessmentKind]
                      : typeLabel;
                    const duration = sessionDuration(item, language);
                    const isComplete = completed.has(item.id);
                    const content = (
                      <>
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-learn-accent"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block break-words text-[14px] font-medium">
                            {localized(language, item.title, item.titleVi)}
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-learn-muted">
                            <span>
                              {item.year
                                ? `${t(label)} · ${item.year}`
                                : t(label)}
                              {item.type === "LESSON_EXPLORATION"
                                ? ` · ${t("Optional")}`
                                : ""}
                            </span>
                            <time
                              dateTime={duration.dateTime}
                              className="inline-flex items-center gap-1"
                            >
                              <Clock3 aria-hidden="true" className="size-3" />{" "}
                              {duration.label}
                            </time>
                            {enrollment && (
                              <SessionStatus
                                started={started.has(item.id)}
                                completed={isComplete}
                                t={t}
                              />
                            )}
                          </span>
                        </span>
                        {enrollment ? (
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-learn-muted"
                          />
                        ) : (
                          <LockKeyhole
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-learn-muted"
                          />
                        )}
                      </>
                    );
                    return (
                      <Fragment key={item.id}>
                      {item.id === securitiesTechnicalOpeningId && (
                        <li className="bg-learn-raised px-4 py-2 text-[13px] font-semibold text-learn-accent">
                          {language === "vi" ? "Phân tích kỹ thuật: thực hành trên đồ thị FPT" : "Technical analysis: FPT chart labs"}
                        </li>
                      )}
                      <li>
                        {enrollment ? (
                          <Link
                            href={`${courseHref}/sessions/${item.id}`}
                            className="learn-action flex items-center gap-3 rounded-md px-4 py-3 hover:bg-learn-hover"
                          >
                            {content}
                          </Link>
                        ) : (
                          <div className="learn-action flex items-center gap-3 rounded-md px-4 py-3 hover:bg-learn-hover">
                            {content}
                          </div>
                        )}
                      </li>
                      </Fragment>
                    );
                  })}
                </ul>
              ) : (
                <p className="border-t border-learn-border px-4 py-3 text-[13px] text-learn-muted">
                  {t("No sessions yet.") + " "}
                </p>
              )}
            </details>
            </Fragment>
          ))}
        </section>
      </div>
    </div>
  );
}
