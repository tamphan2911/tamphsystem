import Link from "next/link";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { HeroSearchBox } from "@/sites/learn/components/HeroSearchBox";
import { auth } from "../../../../auth";
import { prisma } from "@repo/db";
import { enrollInCourse } from "../actions";

export const dynamic = "force-dynamic";

export default async function CoursesListingPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";

  const courses = await prisma.course.findMany({
    where: {
      isPublished: true,
      ...(query
        ? {
            OR: [
              { title: { contains: query, mode: "insensitive" as const } },
              {
                description: {
                  contains: query,
                  mode: "insensitive" as const,
                },
              },
            ],
          }
        : {}),
    },
    include: {
      author: true,
      modules: {
        orderBy: { order: "asc" },
        include: { sessions: { orderBy: { order: "asc" } } },
      },
      enrollments: userId ? { where: { userId } } : false,
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6 py-6 sm:py-10">
      <header className="border-b border-learn-border pb-6">
        <h1 className="text-[28px] font-light leading-tight sm:text-[36px]">
          {query ? "Search results" : "Course catalog"}
        </h1>
        <div className="mt-4 max-w-2xl">
          <HeroSearchBox key={query} query={query} compact />
        </div>
        <p className="mt-4 break-words text-sm text-learn-muted">
          {courses.length} {courses.length === 1 ? "course" : "courses"}
          {query ? ` for "${query}"` : ""}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => {
          const totalSessions = course.modules.reduce(
            (acc, mod) => acc + mod.sessions.length,
            0,
          );
          const enrollment = course.enrollments?.[0];
          const enrollAction = enrollInCourse.bind(null, course.id);

          return (
            <article
              key={course.id}
              className="flex min-w-0 flex-col rounded-lg border border-learn-border bg-learn-panel"
            >
              <div className="border-b border-learn-border p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="break-words text-lg font-semibold leading-6">
                      <Link
                        href={`/courses/${course.id}`}
                        className="learn-action hover:text-learn-accent hover:underline"
                      >
                        {course.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-learn-muted">
                      {course.description || "No description yet."}
                    </p>
                  </div>
                  {enrollment && (
                    <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                      Enrolled
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-learn-raised p-3">
                    <p className="text-xs uppercase text-learn-muted">
                      Modules
                    </p>
                    <p className="mt-1 font-bold">{course.modules.length}</p>
                  </div>
                  <div className="rounded-lg bg-learn-raised p-3">
                    <p className="text-xs uppercase text-learn-muted">
                      Sessions
                    </p>
                    <p className="mt-1 font-bold">{totalSessions}</p>
                  </div>
                </div>

                {enrollment && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold text-learn-muted">
                      <span>Progress</span>
                      <span>{Math.round(enrollment.progressPercentage)}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-learn-raised">
                      <div
                        className="h-full bg-learn-accent"
                        style={{
                          width: `${Math.round(enrollment.progressPercentage)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <div className="flex min-w-0 items-center gap-2 text-sm text-learn-muted">
                    <BookOpen aria-hidden="true" className="size-4 shrink-0" />
                    <span className="truncate">
                      {course.author.name || course.author.email}
                    </span>
                  </div>
                  {enrollment ? (
                    <Link
                      href={`/courses/${course.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-learn-accent"
                    >
                      Continue <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <form action={enrollAction}>
                      <input
                        type="hidden"
                        name="callbackUrl"
                        value={`/courses/${course.id}`}
                      />
                      <button className="learn-action learn-primary inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold">
                        Enroll
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {courses.length === 0 && (
          <div className="col-span-full rounded-lg border border-dashed border-learn-border bg-learn-panel px-5 py-12 text-center">
            <Search
              aria-hidden="true"
              className="mx-auto size-7 text-learn-muted"
            />
            <h2 className="mt-3 font-bold">
              {query ? "No matching courses" : "No published courses"}
            </h2>
            <p className="mt-1 text-sm text-learn-muted">
              {query
                ? "Try a different keyword or browse the full catalog."
                : "Check back for new courses."}
            </p>
            {query && (
              <Link
                href="/courses"
                className="learn-action learn-primary mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold"
              >
                View all courses
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
