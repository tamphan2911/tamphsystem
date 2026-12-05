import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { prisma } from "@repo/db";
import { courseIcons } from "@/sites/learn/lib/courseIcons";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";

export const dynamic = "force-dynamic";

export default async function ManageCoursesPage() {
  await requireLearnAdmin();
  const courses = await prisma.course.findMany({
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      isPublished: true,
      learnIcon: true,
      _count: { select: { modules: true, enrollments: true } },
    },
  });
  const used = new Set(courses.map((course) => course.learnIcon));
  return (
    <>
      <h1 className="text-[29px] font-semibold">Courses</h1>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
        <summary className="inline-flex min-h-9 items-center gap-2 text-[15px] font-semibold">
          <Plus aria-hidden="true" className="size-4 text-learn-accent" /> Add
          course
        </summary>
        <div className="mt-4">
          <ManageForm operation="course" label="Create course">
            <AdminField label="Title">
              <input
                name="title"
                maxLength={200}
                className={adminInput}
                required
              />
            </AdminField>
            <AdminField label="Description">
              <textarea name="description" rows={3} className={adminInput} />
            </AdminField>
            <AdminField label="Course icon">
              <select
                name="icon"
                className={adminInput}
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a unique icon
                </option>
                {Object.keys(courseIcons).map((icon) => (
                  <option key={icon} value={icon} disabled={used.has(icon)}>
                    {icon.replaceAll("-", " ")}
                  </option>
                ))}
              </select>
            </AdminField>
            <label className="flex items-center gap-2 text-[14px]">
              <input
                type="checkbox"
                className="accent-learn-accent"
                name="published"
              />{" "}
              Published
            </label>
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
                  {course.isPublished ? "Published" : "Draft"} ·{" "}
                  {course._count.modules} sections · {course._count.enrollments}{" "}
                  enrollments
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
          <li className="p-4 text-[14px] text-learn-muted">No courses yet.</li>
        )}
      </ul>
    </>
  );
}
