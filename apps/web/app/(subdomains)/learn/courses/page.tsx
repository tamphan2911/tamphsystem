import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Layers,
  LayoutGrid,
  List,
  Search,
} from "lucide-react";
import { CourseArtwork } from "@/sites/learn/components/CourseArtwork";
import { CourseProgress } from "@/sites/learn/components/CourseProgress";
import { CourseEnrollmentTime } from "@/sites/learn/components/CourseEnrollmentTime";
import { courseAssessmentFinishes } from "@/sites/learn/lib/courseEnrollmentTime";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { auth } from "../../../../auth";
import { prisma } from "@repo/db";
import {
  catalogHref,
  catalogLayout,
  splitCourseDescription,
} from "@/sites/learn/lib/courseCatalog";
import {
  courseLevelLabels,
  courseLevels,
  isCourseLevel,
} from "@/sites/learn/lib/courseLevels";

export const dynamic = "force-dynamic";

export default async function CoursesListingPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    view?: string;
    level?: string;
    layout?: string;
  }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [session, { q, view, level: requestedLevel, layout: requestedLayout }] =
    await Promise.all([auth(), searchParams]);
  const level = isCourseLevel(requestedLevel) ? requestedLevel : undefined;
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const query = typeof q === "string" ? q.trim() : "";
  const mine = view === "mine";
  const layout = catalogLayout(requestedLayout);
  const list = layout === "list";
  const scope = mine ? "mine" : "all";
  const ToggleIcon = list ? LayoutGrid : List;
  const toggleLabel = t(list ? "Switch to grid view" : "Switch to list view");

  if (mine && !userId) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(catalogHref("mine", query, level, layout))}`,
    );
  }

  const courses = await prisma.course.findMany({
    where: {
      isPublished: true,
      level,
      ...(mine ? { enrollments: { some: { userId } } } : {}),
      ...(query
        ? {
            OR: [
              { title: { contains: query, mode: "insensitive" as const } },
              { titleVi: { contains: query, mode: "insensitive" as const } },
              {
                descriptionVi: {
                  contains: query,
                  mode: "insensitive" as const,
                },
              },
              {
                description: { contains: query, mode: "insensitive" as const },
              },
            ],
          }
        : {}),
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      description: true,
      descriptionVi: true,
      learnIcon: true,
      level: true,
      modules: { select: { _count: { select: { sessions: true } } } },
      enrollments: userId
        ? {
            where: { userId },
            select: { progressPercentage: true, enrolledAt: true },
          }
        : false,
    },
    orderBy: { updatedAt: "desc" },
  });
  const finished = userId
    ? await courseAssessmentFinishes(
        prisma,
        userId,
        courses
          .filter(({ enrollments }) => enrollments?.length)
          .map(({ id }) => id),
      )
    : null;
  const now = new Date();

  return (
    <div className="mx-auto max-w-[72rem] pb-12 pt-6 sm:pt-12">
      <header className="grid items-end gap-5 border-b border-learn-border pb-6 md:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
        <div className="min-w-0">
          <h1 className="text-[34px] font-light leading-tight sm:text-[52px]">
            {mine
              ? t("My courses")
              : query
                ? t("Search results")
                : t("Courses")}
          </h1>
          {query && (
            <p className="mt-2 break-words text-[14px] text-learn-muted">
              {t("Results for “")}
              {query}&rdquo;
            </p>
          )}
        </div>
        <HeroSearchBox
          key={`${view ?? "all"}:${query}:${level ?? ""}`}
          query={query}
          view={mine ? "mine" : undefined}
          level={level}
          layout={list ? "list" : undefined}
          compact
        />
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <nav
          aria-label={t("Course level")}
          className="flex flex-wrap gap-1 rounded-lg border border-learn-border bg-learn-raised p-1"
        >
          {[undefined, ...courseLevels].map((item) => (
            <Link
              key={item ?? "all"}
              href={catalogHref(scope, query, item, layout)}
              aria-current={level === item ? "page" : undefined}
              className={`learn-action rounded-md px-3 py-1.5 text-[13px] ${level === item ? "bg-learn-panel font-semibold text-learn-text" : "text-learn-muted hover:text-learn-accent"}`}
            >
              {t(item ? courseLevelLabels[item] : "All levels")}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-2 sm:gap-3">
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <p className="whitespace-nowrap text-[13px] text-learn-muted">
              {courses.length}{" "}
              {t(
                language === "vi" || courses.length === 1
                  ? "course"
                  : "courses",
              )}
            </p>
            <Link
              href={catalogHref(scope, query, level, list ? "grid" : "list")}
              scroll={false}
              aria-label={toggleLabel}
              title={toggleLabel}
              className="learn-action grid size-10 shrink-0 place-items-center rounded-md border border-learn-border bg-learn-raised text-learn-muted hover:bg-learn-hover hover:text-learn-accent"
            >
              <ToggleIcon aria-hidden="true" className="size-5" />
            </Link>
          </div>
          {userId && (
            <nav
              aria-label={t("Course views")}
              className="flex gap-1 rounded-lg border border-learn-border bg-learn-raised p-1"
            >
              {(["all", "mine"] as const).map((item) => {
                const active = (item === "mine") === mine;
                return (
                  <Link
                    key={item}
                    href={catalogHref(item, query, level, layout)}
                    aria-current={active ? "page" : undefined}
                    className={`learn-action rounded-md px-3 py-1.5 text-[13px] ${active ? "bg-learn-panel font-semibold text-learn-text" : "text-learn-muted hover:text-learn-accent"}`}
                  >
                    {item === "mine" ? t("My courses") : t("All courses")}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      <div
        className={
          list
            ? "divide-y divide-learn-border border-y border-learn-border"
            : "grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        }
      >
        {courses.map((course) => {
          const totalSessions = course.modules.reduce(
            (sum, module) => sum + module._count.sessions,
            0,
          );
          const enrollment = course.enrollments?.[0];
          const href = `/courses/${course.id}`;
          const title = localized(language, course.title, course.titleVi);
          const { summary } = splitCourseDescription(
            localized(language, course.description, course.descriptionVi),
          );

          return (
            <article
              key={course.id}
              data-course-layout={layout}
              className={
                list
                  ? "grid min-w-0 items-center gap-x-6 gap-y-3 px-3 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,auto)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(13rem,auto)]"
                  : "grid min-w-0 grid-rows-[minmax(8.5rem,1fr)_6.5rem_minmax(4.5rem,auto)] rounded-lg border border-learn-border bg-learn-panel"
              }
            >
              <div
                className={
                  list
                    ? "flex min-w-0 items-center gap-3 sm:col-span-2 lg:col-span-1"
                    : "flex min-w-0 items-center gap-3 rounded-t-lg border-b border-learn-border bg-learn-raised p-3"
                }
              >
                <CourseArtwork
                  icon={course.learnIcon}
                  title={course.title}
                  className={
                    list
                      ? "size-12 shrink-0 rounded-lg"
                      : "size-12 shrink-0 rounded-lg lg:size-14"
                  }
                />
                <div className="min-w-0">
                  <h2 className="break-words text-[17px] font-semibold leading-snug">
                    <Link
                      href={href}
                      className="learn-action hover:text-learn-accent"
                    >
                      {title}
                    </Link>
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[12px] leading-5 text-learn-muted">
                    <span className="font-medium text-learn-accent">
                      {t(courseLevelLabels[course.level])}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Layers aria-hidden="true" className="size-3.5" />
                      {course.modules.length}{" "}
                      {t(course.modules.length === 1 ? "module" : "modules")}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen aria-hidden="true" className="size-3.5" />
                      {totalSessions}{" "}
                      {t(totalSessions === 1 ? "session" : "sessions")}
                    </span>
                  </div>
                </div>
              </div>
              <div className={list ? "min-w-0" : "min-w-0 px-4 py-4"}>
                {summary && (
                  <p
                    className={`${list ? "" : "line-clamp-3"} break-words text-[14px] leading-6 text-learn-muted`}
                  >
                    {summary}
                  </p>
                )}
              </div>
              <div
                className={
                  list ? "min-w-0" : "min-w-0 border-t border-learn-border p-3"
                }
              >
                <div className="flex min-w-0 items-center gap-3">
                  {enrollment && (
                    <div className="min-w-0 max-w-40 flex-1">
                      <CourseProgress value={enrollment.progressPercentage} />
                    </div>
                  )}
                  <Link
                    href={href}
                    className="learn-action ml-auto inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md px-2 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover"
                  >
                    {enrollment ? t("Continue") : t("View course")}{" "}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
                {enrollment && (
                  <div className="mt-2">
                    <CourseEnrollmentTime
                      enrolledAt={enrollment.enrolledAt}
                      finishedAt={finished?.get(course.id) ?? null}
                      now={now}
                      language={language}
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {courses.length === 0 && (
        <div className="rounded-lg border border-dashed border-learn-border bg-learn-panel px-5 py-12 text-center">
          <Search
            aria-hidden="true"
            className="mx-auto size-7 text-learn-muted"
          />
          <h2 className="mt-3 text-[18px] font-semibold">
            {query
              ? t("No matching courses")
              : mine
                ? t("No courses yet")
                : t("No published courses")}
          </h2>
          <p className="mt-2 text-[14px] text-learn-muted">
            {query
              ? t("Try another search term.")
              : mine
                ? t("Courses you enroll in will appear here.")
                : t("Check back for new courses.")}
          </p>
          {(mine || query) && (
            <Link
              href={catalogHref(
                mine && query ? "mine" : "all",
                "",
                undefined,
                layout,
              )}
              className="learn-action mt-4 inline-flex min-h-9 items-center rounded-md px-3 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover"
            >
              {mine && query ? t("Clear search") : t("View all courses")}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
