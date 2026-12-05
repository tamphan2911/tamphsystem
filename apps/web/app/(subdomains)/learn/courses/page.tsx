import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpen, Layers, Search } from "lucide-react";
import { CourseArtwork } from "@/sites/learn/components/CourseArtwork";
import { CourseProgress } from "@/sites/learn/components/CourseProgress";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { auth } from "../../../../auth";
import { prisma } from "@repo/db";
import { enrollInCourse } from "../actions";
import type { CourseLevel } from "@repo/db";
import {
  courseLevelLabels,
  courseLevels,
  isCourseLevel,
} from "@/sites/learn/lib/courseLevels";

export const dynamic = "force-dynamic";

function catalogHref(view: "all" | "mine", query: string, level?: CourseLevel) {
  const params = new URLSearchParams();
  if (view === "mine") params.set("view", "mine");
  if (query) params.set("q", query);
  if (level) params.set("level", level);
  return params.size ? `/courses?${params}` : "/courses";
}

export default async function CoursesListingPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; view?: string; level?: string }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [session, { q, view, level: requestedLevel }] = await Promise.all([
    auth(),
    searchParams,
  ]);
  const level = isCourseLevel(requestedLevel) ? requestedLevel : undefined;
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const query = typeof q === "string" ? q.trim() : "";
  const mine = view === "mine";

  if (mine && !userId) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(catalogHref("mine", query, level))}`,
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
        ? { where: { userId }, select: { progressPercentage: true } }
        : false,
    },
    orderBy: { updatedAt: "desc" },
  });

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
              href={catalogHref(mine ? "mine" : "all", query, item)}
              aria-current={level === item ? "page" : undefined}
              className={`learn-action rounded-md px-3 py-1.5 text-[13px] ${level === item ? "bg-learn-panel font-semibold text-learn-text" : "text-learn-muted hover:text-learn-accent"}`}
            >
              {t(item ? courseLevelLabels[item] : "All levels")}
            </Link>
          ))}
        </nav>
        <p className="text-[13px] text-learn-muted">
          {courses.length}{" "}
          {t(language === "vi" || courses.length === 1 ? "course" : "courses")}
        </p>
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
                  href={catalogHref(item, query, level)}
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => {
          const totalSessions = course.modules.reduce(
            (sum, module) => sum + module._count.sessions,
            0,
          );
          const enrollment = course.enrollments?.[0];
          const href = `/courses/${course.id}`;
          const title = localized(language, course.title, course.titleVi);
          const description = localized(
            language,
            course.description,
            course.descriptionVi,
          );

          return (
            <article
              key={course.id}
              className="flex min-w-0 flex-col rounded-lg border border-learn-border bg-learn-panel"
            >
              <div className="flex min-w-0 items-center gap-4 rounded-t-lg border-b border-learn-border bg-learn-raised p-4">
                <CourseArtwork
                  icon={course.learnIcon}
                  title={course.title}
                  className="size-16 shrink-0 rounded-lg"
                />
                <div className="min-w-0">
                  <h2 className="break-words text-[18px] font-semibold leading-snug">
                    <Link
                      href={href}
                      className="learn-action hover:text-learn-accent"
                    >
                      {title}
                    </Link>
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-learn-muted">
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
              <div className="flex flex-1 flex-col gap-4 p-5">
                {description && (
                  <p className="line-clamp-3 break-words text-[14px] leading-6 text-learn-muted">
                    {description}
                  </p>
                )}
                {enrollment && (
                  <CourseProgress value={enrollment.progressPercentage} />
                )}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-learn-border pt-4">
                  <Link
                    href={href}
                    className="learn-action inline-flex min-h-9 items-center gap-2 rounded-lg px-2 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover"
                  >
                    {enrollment ? t("Continue") : t("View course")}{" "}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  {!enrollment && userId && (
                    <form action={enrollInCourse.bind(null, course.id)}>
                      <button
                        type="submit"
                        className="learn-action min-h-9 rounded-lg border border-learn-border px-3 text-[14px] font-medium hover:bg-learn-hover"
                      >
                        {t("Enroll") + " "}
                      </button>
                    </form>
                  )}
                </div>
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
              href={mine && query ? catalogHref("mine", "") : "/courses"}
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
