import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Plus } from "lucide-react";
import { prisma } from "@repo/db";
import { courseIcons } from "@/sites/learn/lib/courseIcons";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";
import { gradingTrialCourse } from "@/sites/learn/lib/gradingTrial";
import {
  courseLevelLabels,
  courseLevels,
} from "@/sites/learn/lib/courseLevels";

export const dynamic = "force-dynamic";

export default async function ManageCoursesPage() {
  const t = translator(await getLearnLanguage());
  await requireLearnAdmin();
  const courses = await prisma.course.findMany({
    where: { id: { not: gradingTrialCourse } },
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      isPublished: true,
      learnIcon: true,
      level: true,
      _count: { select: { modules: true, enrollments: true } },
    },
  });
  const used = new Set(courses.map((course) => course.learnIcon));
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[29px] font-semibold">{t("Courses")}</h1>
        <Link
          href="/manage/grading"
          className="learn-action inline-flex items-center gap-2 rounded-md border border-learn-border px-3 py-2 text-sm hover:text-learn-accent"
        >
          <ClipboardCheck aria-hidden="true" className="size-4" />{" "}
          {t("Grading queue")}
        </Link>
      </header>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
        <summary className="inline-flex min-h-9 items-center gap-2 text-[15px] font-semibold">
          <Plus aria-hidden="true" className="size-4 text-learn-accent" />{" "}
          {t("Add course") + " "}
        </summary>
        <div className="mt-4">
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
          </ManageForm>
        </div>
      </details>
      <ul className="divide-y divide-learn-border rounded-lg border border-learn-border bg-learn-panel">
        {courses.map((course) => (
          <li key={course.id}>
            <Link
              href={`/manage/courses/${course.id}`}
              className="learn-action flex items-center gap-3 rounded-md px-4 py-4 hover:bg-learn-hover"
            >
              <span className="min-w-0 flex-1">
                <span className="block break-words text-[16px] font-semibold">
                  {course.title}
                </span>
                <span className="text-[13px] text-learn-muted">
                  {course.isPublished ? t("Published") : t("Draft")} ·{" "}
                  {t(courseLevelLabels[course.level])} · {course._count.modules}{" "}
                  {t("sections ·") + " "}
                  {course._count.enrollments} enrollments
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-learn-accent"
              />
            </Link>
          </li>
        ))}
        {!courses.length && (
          <li className="p-4 text-[14px] text-learn-muted">
            {t("No courses yet.")}
          </li>
        )}
      </ul>
    </>
  );
}
