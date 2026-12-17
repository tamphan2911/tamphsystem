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
import { CourseProgramTags } from "@/sites/learn/components/CourseProgramTags";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { auth } from "../../../../auth";
import { prisma } from "@repo/db";
import { isAptisCourse, learnCatalogWhere } from "@repo/db/prisma/learning-content/aptis/access";
import { ensureAptisAccess } from "@/sites/learn/lib/courseAccess";
import {
  catalogHref,
  catalogLayout,
  catalogMatches,
  catalogProgram,
  catalogSort,
  catalogSorts,
  programOrder,
  programs,
  sortCatalog,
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
    program?: string;
    sort?: string;
  }>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  const [session, { q, view, level: requestedLevel, layout: requestedLayout, program: requestedProgram, sort: requestedSort }] =
    await Promise.all([auth(), searchParams]);
  const level = isCourseLevel(requestedLevel) ? requestedLevel : undefined;
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const query = typeof q === "string" ? q.trim() : "";
  const mine = view === "mine";
  const layout = catalogLayout(requestedLayout);
  const program = catalogProgram(requestedProgram);
  const sort = catalogSort(requestedSort);
  const preferences = { program, sort };
  const list = layout === "list";
  const scope = mine ? "mine" : "all";
  const ToggleIcon = list ? LayoutGrid : List;
  const toggleLabel = t(list ? "Switch to grid view" : "Switch to list view");

  if (mine && !userId) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(catalogHref("mine", query, level, layout, preferences))}`,
    );
  }

  const admin = userId ? await ensureAptisAccess(userId) : false;
  const published = await prisma.course.findMany({
    where: {
      ...learnCatalogWhere(admin),
      level,
      ...(program ? { programs: { has: program } } : {}),
      ...(mine ? { enrollments: { some: { userId } } } : {}),
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      description: true,
      descriptionVi: true,
      learnIcon: true,
      level: true,
      programs: true,
      modules: { select: { _count: { select: { sessions: true } } } },
      enrollments: userId
        ? { where: { userId }, select: { id: true, progressPercentage: list } }
        : false,
    },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
  });
  const courses = sortCatalog(query ? published.filter((course) => catalogMatches(course, query)) : published, sort, language);
  const filtered = Boolean(query || level || program);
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
          key={`${view ?? "all"}:${query}:${level ?? ""}:${program ?? ""}:${sort}`}
          query={query}
          view={mine ? "mine" : undefined}
          level={level}
          layout={list ? "list" : undefined}
          program={program ? programs[program].slug : undefined}
          sort={sort === "recent" ? undefined : sort}
          compact
        />
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <nav aria-label={t("Training programs")} className="flex w-full flex-wrap items-center gap-1.5 border-b border-learn-border pb-3">
          {[undefined, ...programOrder].map((id) => (
            <Link key={id ?? "all"} href={catalogHref(scope, query, level, layout, { program: id, sort })} aria-current={program === id ? "page" : undefined} className={`learn-action rounded-md border px-2.5 py-1.5 text-[13px] ${program === id ? "border-learn-accent font-semibold text-learn-accent" : "border-learn-border text-learn-muted hover:text-learn-accent"}`}>
              {id ? programs[id][language] : t("All programs")}
            </Link>
          ))}
          <Link href="/programs/ecommerce" className="learn-action rounded-md px-2.5 py-1.5 text-[13px] font-semibold text-learn-accent hover:bg-learn-hover sm:ml-auto">{t("E-commerce roadmap")}</Link>
        </nav>
        <nav
          aria-label={t("Course level")}
          className="flex flex-wrap gap-1 rounded-lg border border-learn-border bg-learn-raised p-1"
        >
          {[undefined, ...courseLevels].map((item) => (
            <Link
              key={item ?? "all"}
              href={catalogHref(scope, query, item, layout, preferences)}
              aria-current={level === item ? "page" : undefined}
              className={`learn-action rounded-md px-3 py-1.5 text-[13px] ${level === item ? "bg-learn-panel font-semibold text-learn-text" : "text-learn-muted hover:text-learn-accent"}`}
            >
              {t(item ? courseLevelLabels[item] : "All levels")}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-2 sm:gap-3">
          <nav aria-label={t("Sort courses")} className="flex flex-wrap gap-1 rounded-lg border border-learn-border bg-learn-raised p-1">
            {(Object.keys(catalogSorts) as (keyof typeof catalogSorts)[]).map((id) => (
              <Link key={id} href={catalogHref(scope, query, level, layout, { program, sort: id })} aria-current={sort === id ? "page" : undefined} className={`learn-action rounded-md px-2.5 py-1.5 text-[13px] ${sort === id ? "bg-learn-panel font-semibold text-learn-text" : "text-learn-muted hover:text-learn-accent"}`}>
                {t(catalogSorts[id])}
              </Link>
            ))}
          </nav>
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
              href={catalogHref(scope, query, level, list ? "grid" : "list", preferences)}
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
                    href={catalogHref(item, query, level, layout, preferences)}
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
            ? "grid auto-rows-[13rem] grid-cols-1 border-t border-learn-border sm:auto-rows-[10rem] lg:auto-rows-[8rem]"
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
                  ? "grid min-w-0 grid-cols-1 grid-rows-[minmax(0,1fr)_2.25rem_2.25rem] items-center gap-x-4 gap-y-1 border-b border-learn-border px-3 py-2 sm:grid-cols-[minmax(0,1fr)_13.5rem] sm:grid-rows-[minmax(0,1fr)_2.5rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_13.5rem] lg:grid-rows-1 lg:py-3"
                  : "grid min-w-0 grid-rows-[minmax(7rem,1fr)_8.5rem_3.75rem] rounded-lg border border-learn-border bg-learn-panel"
              }
            >
              <div
                className={
                  list
                    ? "flex min-w-0 items-center gap-3 sm:col-span-2 lg:col-span-1"
                    : "learn-course-card-title relative isolate flex min-w-0 items-center gap-3 rounded-t-lg border-b border-learn-border p-4"
                }
              >
                {!list && (
                  <div
                    aria-hidden="true"
                    className="learn-blueprint pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 rounded-tr-lg opacity-70"
                  />
                )}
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
                  <h2
                    className={`${list ? "line-clamp-2 leading-5" : "leading-snug"} break-words text-[17px] font-semibold`}
                  >
                    <Link
                      href={href}
                      title={list ? title : undefined}
                      className="learn-action hover:text-learn-accent"
                    >
                      {title}
                    </Link>
                  </h2>
                  <div
                    className={`${list ? "mt-1 gap-x-2 leading-4" : "mt-2 gap-x-3 gap-y-1 leading-5"} flex flex-wrap text-[12px] text-learn-muted`}
                  >
                    <span className="font-medium text-learn-accent">
                      {t(courseLevelLabels[course.level])}
                    </span>
                    {isAptisCourse(course.id) && <span>{language === "vi" ? "Chỉ quản trị viên" : "Admin only"}</span>}
                    <span
                      className={`inline-flex items-center gap-1.5${list ? " whitespace-nowrap" : ""}`}
                    >
                      <Layers aria-hidden="true" className="size-3.5" />
                      {course.modules.length}{" "}
                      {t(course.modules.length === 1 ? "module" : "modules")}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5${list ? " whitespace-nowrap" : ""}`}
                    >
                      <BookOpen aria-hidden="true" className="size-3.5" />
                      {totalSessions}{" "}
                      {t(totalSessions === 1 ? "session" : "sessions")}
                    </span>
                  </div>
                </div>
              </div>
              <div className={list ? "min-w-0 space-y-1" : "min-w-0 space-y-2 px-4 py-3"}>
                {summary && (
                  <p
                    className={`${list ? "hidden leading-[1.125rem] sm:line-clamp-2" : "line-clamp-2 leading-6"} break-words text-[14px] text-learn-muted`}
                  >
                    {summary}
                  </p>
                )}
                <CourseProgramTags ids={course.programs} language={language} href={(id) => catalogHref(scope, "", level, layout, { program: id, sort })} />
              </div>
              <div
                className={
                  list
                    ? "flex min-w-0 items-center gap-x-2 sm:justify-end"
                    : "flex min-w-0 items-center justify-end border-t border-learn-border px-3"
                }
              >
                {list && enrollment && (
                  <span
                    title={t("Session progress")}
                    className="whitespace-nowrap text-[12px] leading-tight tabular-nums text-learn-muted"
                  >
                    <span className="sr-only">{t("Session progress")}: </span>
                    <span aria-hidden="true">{t("Progress")}: </span>
                    <span className="font-semibold text-learn-text">
                      {Math.max(
                        0,
                        Math.min(
                          100,
                          Math.round(enrollment.progressPercentage),
                        ),
                      )}
                      %
                    </span>
                  </span>
                )}
                <Link
                  href={href}
                  className={`learn-action inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover${list ? " ml-auto shrink-0 whitespace-nowrap sm:ml-0" : ""}`}
                >
                  {t(enrollment ? "Continue" : "View course")}{" "}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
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
            {filtered
              ? t("No matching courses")
              : mine
                ? t("No courses yet")
                : t("No published courses")}
          </h2>
          <p className="mt-2 text-[14px] text-learn-muted">
            {filtered
              ? t("Try another search or change the filters.")
              : mine
                ? t("Courses you enroll in will appear here.")
                : t("Check back for new courses.")}
          </p>
          {(mine || filtered) && (
            <Link
              href={catalogHref(
                mine && filtered ? "mine" : "all",
                "",
                undefined,
                layout,
                { sort },
              )}
              className="learn-action mt-4 inline-flex min-h-9 items-center rounded-md px-3 text-[14px] font-semibold text-learn-accent hover:bg-learn-hover"
            >
              {filtered ? t("Clear filters") : t("View all courses")}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
