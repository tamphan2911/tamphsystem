import { localized, translator } from "@/sites/learn/lib/language";
import { CourseProgramFields } from "@/sites/learn/components/CourseProgramTags";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { ArrowRight, Plus, Search, X } from "lucide-react";
import { marketFreshness, marketRefreshPrompt } from "@repo/db/prisma/learning-content/market-snapshots";
import { MarketDataBadge } from "@/sites/learn/components/MarketDataBadge";
import { prisma } from "@repo/db";
import { courseIcons, getCourseIcon } from "@/sites/learn/lib/courseIcons";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { AdminBadge, AdminHeading } from "@/sites/learn/components/AdminChrome";
import {
  adminInput,
  adminPrimary,
  adminSecondary,
} from "@/sites/learn/lib/adminStyles";
import {
  adminHref,
  adminSearchKey,
  adminValue,
  type AdminSearchParams,
} from "@/sites/learn/lib/adminFilters";
import { gradingTrialCourse } from "@/sites/learn/lib/gradingTrial";
import { aptisCourseIds } from "@repo/db/prisma/learning-content/aptis/access";
import {
  courseLevelLabels,
  courseLevels,
} from "@/sites/learn/lib/courseLevels";

export const dynamic = "force-dynamic";

export default async function ManageCoursesPage({
  searchParams,
}: {
  searchParams: Promise<AdminSearchParams>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const params = await searchParams;
  const query = adminValue(params.q);
  const status =
    params.status === "published" || params.status === "draft"
      ? params.status
      : "";
  const level = courseLevels.find((value) => value === params.level) ?? "";
  const creating = params.new === "1";
  const courses = await prisma.course.findMany({
    where: { id: { notIn: [gradingTrialCourse, ...aptisCourseIds] } },
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      titleVi: true,
      isPublished: true,
      learnIcon: true,
      level: true,
      _count: { select: { modules: true, enrollments: true } },
    },
  });
  const used = new Set(courses.map((course) => course.learnIcon));
  const needle = adminSearchKey(query);
  const rows = courses.filter(
    (course) =>
      (!status || course.isPublished === (status === "published")) &&
      (!level || course.level === level) &&
      (!needle ||
        [course.title, course.titleVi ?? ""].some((title) =>
          adminSearchKey(title).includes(needle),
        )),
  );
  const filters = { q: query, status, level };
  return (
    <>
      <AdminHeading
        title={t("Courses")}
        meta={`${t("Total courses")}: ${courses.length}`}
        actions={
          <Link
            href={adminHref("/manage", {
              ...filters,
              new: creating ? undefined : "1",
            })}
            className={creating ? adminSecondary : adminPrimary}
          >
            {creating ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Plus className="size-4" aria-hidden="true" />
            )}
            {t(creating ? "Cancel" : "Add course")}
          </Link>
        }
      />
      {creating && (
        <section className="space-y-3 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
          <h2 className="text-base font-semibold">{t("Add course")}</h2>
          <ManageForm operation="course" label={t("Create course")}>
            <AdminField label={t("Title")}>
              <input
                name="title"
                maxLength={200}
                className={adminInput}
                required
              />
            </AdminField>
            <AdminField label={t("Description")}>
              <textarea name="description" rows={3} className={adminInput} />
            </AdminField>
            <AdminField label={t("Vietnamese title")}>
              <input
                name="titleVi"
                maxLength={200}
                className={adminInput}
                lang="vi"
              />
            </AdminField>
            <AdminField label={t("Vietnamese description")}>
              <textarea
                name="descriptionVi"
                rows={3}
                className={adminInput}
                lang="vi"
              />
            </AdminField>
            <AdminField label={t("Course level")}>
              <select
                name="level"
                className={adminInput}
                defaultValue="BASIC"
                required
              >
                {courseLevels.map((level) => (
                  <option key={level} value={level}>
                    {t(courseLevelLabels[level])}
                  </option>
                ))}
              </select>
            </AdminField>
            <AdminField label={t("Course icon")}>
              <select
                name="icon"
                className={adminInput}
                required
                defaultValue=""
              >
                <option value="" disabled>
                  {t("Choose a unique icon") + " "}
                </option>
                {Object.keys(courseIcons).map((icon) => (
                  <option key={icon} value={icon} disabled={used.has(icon)}>
                    {icon.replaceAll("-", " ")}
                  </option>
                ))}
              </select>
            </AdminField>
            <CourseProgramFields language={language} />
          </ManageForm>
        </section>
      )}
      <form
        className="grid items-end gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
        action="/manage"
      >
        <AdminField label={t("Find course")}>
          <input
            type="search"
            name="q"
            defaultValue={query}
            className={adminInput}
          />
        </AdminField>
        <AdminField label={t("Status")}>
          <select name="status" defaultValue={status} className={adminInput}>
            <option value="">{t("All statuses")}</option>
            <option value="published">{t("Published")}</option>
            <option value="draft">{t("Draft")}</option>
          </select>
        </AdminField>
        <AdminField label={t("Course level")}>
          <select name="level" defaultValue={level} className={adminInput}>
            <option value="">{t("All levels")}</option>
            {courseLevels.map((value) => (
              <option value={value} key={value}>
                {t(courseLevelLabels[value])}
              </option>
            ))}
          </select>
        </AdminField>
        <div className="flex flex-wrap items-center gap-2">
          <button className={adminSecondary}>
            <Search className="size-4" aria-hidden="true" />
            {t("Search")}
          </button>
          {(query || status || level) && (
            <Link href="/manage" className={adminSecondary}>
              {t("Clear filters")}
            </Link>
          )}
        </div>
      </form>
      <div className="min-w-0 overflow-x-auto rounded-lg border border-learn-border bg-learn-panel">
        <table className="w-full text-sm">
          <thead className="border-b border-learn-border bg-learn-raised text-left text-xs text-learn-muted">
            <tr>
              {[
                "Course",
                "Status",
                "Course level",
                "Sections",
                "Enrollments",
              ].map((column, i) => (
                <th
                  scope="col"
                  key={column}
                  className={`px-2 py-2.5 font-medium sm:px-3 ${i === 2 || i === 3 ? "hidden sm:table-cell" : ""} ${i >= 3 ? "text-right" : ""}`}
                >
                  {t(column)}
                </th>
              ))}
              <th scope="col" className="hidden w-12 sm:table-cell">
                <span className="sr-only">{t("Manage course")}</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-learn-border">
            {rows.map((course) => {
              const title = localized(language, course.title, course.titleVi);
              const Icon = getCourseIcon(course.learnIcon, course.title);
              const href = `/manage/courses/${course.id}`;
              const market = marketFreshness(course.id);
              return (
                <tr key={course.id} className="hover:bg-learn-hover">
                  <th
                    scope="row"
                    className="px-2 py-2.5 text-left font-semibold sm:px-3"
                  >
                    <Link
                      href={href}
                      className="learn-action flex items-start gap-2 hover:text-learn-accent"
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-learn-accent"
                      />
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        {title}
                      </span>
                    </Link>
                    <div className="mt-1.5 sm:pl-6">
                      <MarketDataBadge
                        stale={market?.stale}
                        date={market?.asOf}
                        prompt={market?.stale ? marketRefreshPrompt(course.id, title, market) : undefined}
                      />
                    </div>
                  </th>
                  <td className="px-2 py-2.5 sm:px-3">
                    <AdminBadge
                      tone={course.isPublished ? "success" : "neutral"}
                    >
                      {t(course.isPublished ? "Published" : "Draft")}
                    </AdminBadge>
                  </td>
                  <td className="hidden px-3 py-2.5 text-learn-muted sm:table-cell">
                    {t(courseLevelLabels[course.level])}
                  </td>
                  <td className="hidden px-3 py-2.5 text-right tabular-nums sm:table-cell">
                    {course._count.modules}
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums sm:px-3">
                    <Link
                      href={adminHref("/manage/students", {
                        course: course.id,
                      })}
                      title={t("Students")}
                      className="learn-action font-medium hover:text-learn-accent"
                    >
                      {course._count.enrollments}
                    </Link>
                  </td>
                  <td className="hidden px-2 py-2 text-right sm:table-cell">
                    <Link
                      href={href}
                      aria-label={`${t("Manage course")}: ${title}`}
                      title={t("Manage course")}
                      className="learn-action inline-flex size-8 items-center justify-center rounded-md text-learn-muted hover:bg-learn-raised hover:text-learn-accent"
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={6} className="p-4 text-learn-muted">
                  {t(
                    courses.length ? "No matching courses." : "No courses yet.",
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
