import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { prisma, type Prisma } from "@repo/db";
import { ChevronDown, Search, UserPlus, X } from "lucide-react";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { AdminBadge, AdminHeading } from "@/sites/learn/components/AdminChrome";
import {
  adminInput,
  adminList,
  adminPrimary,
  adminSecondary,
} from "@/sites/learn/lib/adminStyles";
import {
  adminHref,
  adminValue,
  type AdminSearchParams,
} from "@/sites/learn/lib/adminFilters";
import { gradingTrialCourse } from "@/sites/learn/lib/gradingTrial";

export const dynamic = "force-dynamic";

export default async function ManageStudentsPage({
  searchParams,
}: {
  searchParams: Promise<AdminSearchParams>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const params = await searchParams;
  const query = adminValue(params.q);
  const enrolling = params.enroll === "1";
  const courses = await prisma.course.findMany({
    where: { id: { not: gradingTrialCourse } },
    select: { id: true, title: true, titleVi: true },
    orderBy: { title: "asc" },
  });
  const courseId = courses.find(({ id }) => id === params.course)?.id ?? "";
  const where: Prisma.UserWhereInput = {
    activeSites: { has: "learn" },
    ...(courseId ? { enrollments: { some: { courseId } } } : {}),
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        }
      : {}),
  };
  const limit = 25;
  const total = await prisma.user.count({ where });
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.max(
    1,
    Math.min(pages, Math.trunc(Number(adminValue(params.page))) || 1),
  );
  const students = await prisma.user.findMany({
    where,
    select: {
      id: true,
      name: true,
      email: true,
      enrollments: {
        where: { courseId: courseId || { not: gradingTrialCourse } },
        orderBy: { enrolledAt: "desc" },
        select: {
          id: true,
          progressPercentage: true,
          course: { select: { id: true, title: true, titleVi: true } },
        },
      },
    },
    orderBy: [{ name: "asc" }, { id: "asc" }],
    take: limit,
    skip: (page - 1) * limit,
  });
  const href = (page?: number, enroll?: string) =>
    adminHref("/manage/students", { page, q: query, course: courseId, enroll });
  return (
    <>
      <AdminHeading
        title={t("Students")}
        meta={`${t("Matching students")}: ${total}`}
        actions={
          <Link
            href={href(
              page > 1 ? page : undefined,
              enrolling ? undefined : "1",
            )}
            className={enrolling ? adminSecondary : adminPrimary}
          >
            {enrolling ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <UserPlus className="size-4" aria-hidden="true" />
            )}
            {t(enrolling ? "Cancel" : "Enroll a student")}
          </Link>
        }
      />
      {enrolling && (
        <section className="space-y-3 rounded-lg border border-learn-border bg-learn-panel p-4">
          <h2 className="text-base font-semibold">{t("Enroll a student")}</h2>
          <ManageForm operation="enroll-student" label={t("Enroll student")}>
            <div className="grid gap-3 sm:grid-cols-2">
              <AdminField label={t("Verified account email")}>
                <input
                  type="email"
                  name="email"
                  className={adminInput}
                  required
                />
              </AdminField>
              <AdminField label={t("Course")}>
                <select
                  className={adminInput}
                  name="parent"
                  required
                  defaultValue={courseId}
                >
                  <option disabled value="">
                    {t("Choose a course") + " "}
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {localized(language, course.title, course.titleVi)}
                    </option>
                  ))}
                </select>
              </AdminField>
            </div>
          </ManageForm>
        </section>
      )}
      <form
        action="/manage/students"
        className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
      >
        <div className="min-w-0">
          <AdminField label={t("Find student")}>
            <input
              type="search"
              name="q"
              defaultValue={query}
              className={adminInput}
              placeholder={t("Name or email")}
            />
          </AdminField>
        </div>
        <AdminField label={t("Course")}>
          <select name="course" defaultValue={courseId} className={adminInput}>
            <option value="">{t("All courses")}</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {localized(language, course.title, course.titleVi)}
              </option>
            ))}
          </select>
        </AdminField>
        <div className="flex flex-wrap items-center gap-2">
          <button className={adminSecondary}>
            <Search className="size-4" aria-hidden="true" />
            {t("Search")}
          </button>
          {(query || courseId) && (
            <Link className={adminSecondary} href="/manage/students">
              {t("Clear filters")}
            </Link>
          )}
        </div>
      </form>
      <ul className={adminList}>
        {students.map((student) => (
          <li key={student.id}>
            <details className="group">
              <summary className="learn-action flex min-h-12 cursor-pointer list-none items-center gap-3 px-3 py-2 hover:bg-learn-hover sm:px-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 break-words text-sm">
                  <strong className="block font-semibold">
                    {student.name || student.email}
                  </strong>
                  {student.name && (
                    <span className="block text-xs text-learn-muted">
                      {student.email}
                    </span>
                  )}
                </span>
                <AdminBadge>
                  {t("Enrollments")}: {student.enrollments.length}
                </AdminBadge>
                <ChevronDown
                  className="size-4 shrink-0 text-learn-muted group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="divide-y divide-learn-border border-t border-learn-border px-3 sm:px-4">
                {student.enrollments.map((enrollment) => (
                  <li
                    key={enrollment.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-2 text-[14px]"
                  >
                    <div className="min-w-0 flex-1 basis-48 space-y-1">
                      <Link
                        className="learn-action block break-words font-medium hover:text-learn-accent"
                        href={`/manage/courses/${enrollment.course.id}`}
                      >
                        {localized(
                          language,
                          enrollment.course.title,
                          enrollment.course.titleVi,
                        )}
                      </Link>
                      <div className="flex max-w-48 items-center gap-2 text-xs text-learn-muted">
                        <progress
                          className="h-2 min-w-0 flex-1 accent-learn-accent"
                          max={100}
                          value={enrollment.progressPercentage}
                          aria-label={t("Progress")}
                        />
                        <span className="tabular-nums">
                          {Math.round(enrollment.progressPercentage)}%
                        </span>
                      </div>
                    </div>
                    <ManageForm
                      operation="remove-enrollment"
                      id={enrollment.id}
                      label={t("Remove enrollment")}
                      confirm="Remove this student's access to the course? Attempt history is preserved."
                    />
                  </li>
                ))}
                {!student.enrollments.length && (
                  <li className="py-3 text-sm text-learn-muted">
                    {t("No enrollments yet.")}
                  </li>
                )}
              </ul>
            </details>
          </li>
        ))}
        {!students.length && (
          <li className="p-4 text-[14px] text-learn-muted">
            {t("No students found.") + " "}
          </li>
        )}
      </ul>
      <nav
        aria-label={t("Student pages")}
        className="flex items-center gap-4 text-[14px] text-learn-muted"
      >
        {page > 1 && (
          <Link
            href={href(page - 1)}
            className="learn-action hover:text-learn-accent"
          >
            {t("Previous") + " "}
          </Link>
        )}
        <span>
          {t("Page")} {page} / {pages}
        </span>
        {page < pages && (
          <Link
            href={href(page + 1)}
            className="learn-action hover:text-learn-accent"
          >
            {t("Next") + " "}
          </Link>
        )}
      </nav>
    </>
  );
}
