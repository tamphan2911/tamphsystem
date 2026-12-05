import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";

export const dynamic = "force-dynamic";

export default async function ManageStudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const t = translator(await getLearnLanguage());
  await requireLearnAdmin();
  const { q, page: rawPage } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 120) : "";
  const page = Math.max(1, Math.min(100000, Math.trunc(Number(rawPage)) || 1));
  const limit = 25;
  const [students, courses] = await Promise.all([
    prisma.user.findMany({
      where: {
        activeSites: { has: "learn" },
        ...(query
          ? {
              OR: [
                { name: { contains: query, mode: "insensitive" as const } },
                { email: { contains: query, mode: "insensitive" as const } },
              ],
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        enrollments: {
          orderBy: { enrolledAt: "desc" },
          select: {
            id: true,
            progressPercentage: true,
            course: { select: { title: true } },
          },
        },
      },
      orderBy: [{ name: "asc" }, { id: "asc" }],
      take: limit + 1,
      skip: (page - 1) * limit,
    }),
    prisma.course.findMany({
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
  ]);
  const href = (page: number) =>
    `/manage/students?${new URLSearchParams({ page: String(page), q: query })}`;
  return (
    <>
      <h1 className="text-[28px] font-semibold">{t("Students")}</h1>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">
          {t("Enroll a student") + " "}
        </summary>
        <div className="mt-4">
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
                  defaultValue=""
                >
                  <option disabled value="">
                    {t("Choose a course") + " "}
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </AdminField>
            </div>
          </ManageForm>
        </div>
      </details>
      <form className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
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
        <button className="learn-action min-h-10 rounded-lg border border-learn-border px-4 text-[14px] hover:bg-learn-hover">
          {t("Search") + " "}
        </button>
      </form>
      <ul className="divide-y divide-learn-border rounded-lg border border-learn-border bg-learn-panel">
        {students.slice(0, limit).map((student) => (
          <li key={student.id} className="px-4 py-3">
            <details>
              <summary className="text-[15px] font-semibold">
                {student.name || student.email}{" "}
                <span className="ml-2 text-[13px] font-normal text-learn-muted">
                  {student.enrollments.length} courses
                </span>
              </summary>
              <p className="mt-2 break-all text-[14px] text-learn-muted">
                {student.email}
              </p>
              <ul className="mt-3 divide-y divide-learn-border">
                {student.enrollments.map((enrollment) => (
                  <li
                    key={enrollment.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-2 text-[14px]"
                  >
                    <span>
                      {enrollment.course.title} ·{" "}
                      {Math.round(enrollment.progressPercentage)}%
                    </span>
                    <ManageForm
                      operation="remove-enrollment"
                      id={enrollment.id}
                      label={t("Remove enrollment")}
                      confirm="Remove this student's access to the course? Attempt history is preserved."
                    />
                  </li>
                ))}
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
          {t("Page") + " "}
          {page}
        </span>
        {students.length > limit && (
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
