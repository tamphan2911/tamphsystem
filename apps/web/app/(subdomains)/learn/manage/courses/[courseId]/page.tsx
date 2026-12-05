import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma, type Session } from "@repo/db";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";
import { courseIcons } from "@/sites/learn/lib/courseIcons";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";

export const dynamic = "force-dynamic";

function SessionFields({
  session,
  order,
}: {
  session?: Session;
  order: number;
}) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
        <AdminField label="Session title">
          <input
            name="title"
            className={adminInput}
            required
            defaultValue={session?.title}
          />
        </AdminField>
        <AdminField label="Order">
          <input
            name="order"
            type="number"
            min={1}
            max={999}
            className={adminInput}
            defaultValue={session?.order ?? order}
            required
          />
        </AdminField>
      </div>
      <AdminField label="Session format">
        <select
          name="type"
          className={adminInput}
          defaultValue={session?.type ?? "LESSON_TEXT"}
        >
          {Object.entries(sessionTypes).map(([key, { label }]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </AdminField>
      <AdminField label="Content or instructions (Markdown)">
        <textarea
          name="content"
          className={adminInput}
          rows={5}
          defaultValue={session?.content ?? ""}
        />
      </AdminField>
      <div className="grid gap-3 sm:grid-cols-2">
        <AdminField label="Video URL">
          <input
            name="videoUrl"
            className={adminInput}
            defaultValue={session?.videoUrl ?? ""}
          />
        </AdminField>
        <AdminField label="Supporting document or audio URL">
          <input
            name="resourceUrl"
            className={adminInput}
            defaultValue={session?.resourceUrl ?? ""}
          />
        </AdminField>
      </div>
      <details className="rounded-lg border border-learn-border p-3">
        <summary className="text-[14px] font-medium">Coding settings</summary>
        <div className="mt-2 space-y-3">
          <AdminField label="Language">
            <select
              name="codingLanguage"
              className={adminInput}
              defaultValue={session?.codingLanguage ?? "python"}
            >
              <option value="python">Python</option>
              <option value="r">R</option>
            </select>
          </AdminField>
          <AdminField label="Starter code">
            <textarea
              name="initialCode"
              className={`${adminInput} font-mono`}
              rows={5}
              defaultValue={session?.initialCode ?? ""}
            />
          </AdminField>
          <AdminField label="Expected output">
            <textarea
              name="expectedOutput"
              className={`${adminInput} font-mono`}
              rows={3}
              defaultValue={session?.expectedOutput ?? ""}
            />
          </AdminField>
        </div>
      </details>
    </>
  );
}

export default async function ManageCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  await requireLearnAdmin();
  const { courseId } = await params;
  const [course, icons] = await Promise.all([
    prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: { sessions: { orderBy: { order: "asc" } } },
        },
      },
    }),
    prisma.course.findMany({
      where: { id: { not: courseId } },
      select: { learnIcon: true },
    }),
  ]);
  if (!course) notFound();
  const used = new Set(icons.map(({ learnIcon }) => learnIcon));
  return (
    <>
      <Link
        href="/manage"
        className="learn-action text-[14px] text-learn-muted hover:text-learn-accent"
      >
        All courses
      </Link>
      <h1 className="break-words text-[29px] font-semibold">{course.title}</h1>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">Course settings</summary>
        <div className="mt-4 space-y-4">
          <ManageForm operation="course" id={courseId}>
            <AdminField label="Title">
              <input
                name="title"
                className={adminInput}
                defaultValue={course.title}
                required
              />
            </AdminField>
            <AdminField label="Description">
              <textarea
                name="description"
                className={adminInput}
                rows={3}
                defaultValue={course.description ?? ""}
              />
            </AdminField>
            <AdminField label="Course icon">
              <select
                name="icon"
                className={adminInput}
                required
                defaultValue={course.learnIcon ?? ""}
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
                name="published"
                type="checkbox"
                className="accent-learn-accent"
                defaultChecked={course.isPublished}
              />{" "}
              Published
            </label>
          </ManageForm>
          <ManageForm
            operation="course-delete"
            id={courseId}
            label="Delete course"
            confirm="Delete this course and its sections? Courses with student records are protected."
          />
        </div>
      </details>
      <h2 className="text-[20px] font-semibold">Sections and sessions</h2>
      {course.modules.map((module) => (
        <details
          key={module.id}
          className="rounded-lg border border-learn-border bg-learn-panel p-4"
        >
          <summary className="break-words text-[16px] font-semibold">
            {module.order}. {module.title}{" "}
            <span className="ml-1 text-[13px] font-normal text-learn-muted">
              ({module.sessions.length} sessions)
            </span>
          </summary>
          <div className="mt-4 space-y-4">
            <ManageForm operation="section" id={module.id} label="Save section">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
                <AdminField label="Section title">
                  <input
                    name="title"
                    className={adminInput}
                    defaultValue={module.title}
                    required
                  />
                </AdminField>
                <AdminField label="Order">
                  <input
                    name="order"
                    type="number"
                    min={1}
                    max={999}
                    className={adminInput}
                    defaultValue={module.order}
                    required
                  />
                </AdminField>
              </div>
            </ManageForm>
            <ul className="divide-y divide-learn-border border-y border-learn-border">
              {module.sessions.map((session) => (
                <li key={session.id} className="py-3">
                  <details>
                    <summary className="break-words text-[15px] font-semibold">
                      {session.order}. {session.title}{" "}
                      <span className="text-[13px] font-normal text-learn-muted">
                        · {sessionTypes[session.type].label}
                      </span>
                    </summary>
                    <div className="mt-3 space-y-4">
                      <ManageForm
                        operation="session"
                        id={session.id}
                        label="Save session"
                      >
                        <SessionFields
                          session={session}
                          order={session.order}
                        />
                      </ManageForm>
                      <ManageForm
                        operation="session-delete"
                        id={session.id}
                        label="Delete session"
                        confirm="Delete this session?"
                      />
                    </div>
                  </details>
                  {(session.type === "EXERCISE_QUIZ" ||
                    session.type === "EXERCISE_ESSAY") && (
                    <Link
                      className="learn-action mt-1 inline-block text-[14px] text-learn-accent hover:underline"
                      href={`/manage/exercises/${session.id}`}
                    >
                      Test bank and exercise rules
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <details>
              <summary className="text-[15px] font-semibold">
                Add session
              </summary>
              <div className="mt-3">
                <ManageForm
                  operation="session"
                  parent={module.id}
                  label="Create session"
                >
                  <SessionFields
                    order={(module.sessions.at(-1)?.order ?? 0) + 1}
                  />
                </ManageForm>
              </div>
            </details>
            <ManageForm
              operation="section-delete"
              id={module.id}
              label="Delete section"
              confirm="Delete this section and its sessions?"
            />
          </div>
        </details>
      ))}
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">Add section</summary>
        <div className="mt-3">
          <ManageForm
            operation="section"
            parent={courseId}
            label="Create section"
          >
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
              <AdminField label="Section title">
                <input name="title" className={adminInput} required />
              </AdminField>
              <AdminField label="Order">
                <input
                  name="order"
                  type="number"
                  min={1}
                  max={999}
                  className={adminInput}
                  defaultValue={(course.modules.at(-1)?.order ?? 0) + 1}
                  required
                />
              </AdminField>
            </div>
          </ManageForm>
        </div>
      </details>
    </>
  );
}
