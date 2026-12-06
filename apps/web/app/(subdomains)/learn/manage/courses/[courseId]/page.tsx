import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma, type Session } from "@repo/db";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { EnrollmentCodeCopy } from "@/sites/learn/components/EnrollmentCodeCopy";
import { adminInput } from "@/sites/learn/lib/adminStyles";
import { courseIcons } from "@/sites/learn/lib/courseIcons";
import {
  courseLevelLabels,
  courseLevels,
} from "@/sites/learn/lib/courseLevels";
import { sessionTypes } from "@/sites/learn/lib/sessionTypes";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { maxEstimatedMinutes } from "@/sites/learn/lib/sessionDuration";
import { readCompletionCheck } from "@/sites/learn/lib/completionRules";
import {
  assessmentLabels,
  assessmentPlacement,
} from "@/sites/learn/lib/assessmentStructure";

export const dynamic = "force-dynamic";

async function SessionFields({
  session,
  order,
}: {
  session?: Session;
  order: number;
}) {
  const t = translator(await getLearnLanguage());
  const check = readCompletionCheck(session?.completionCheck);
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
        <AdminField label={t("Session title")}>
          <input
            name="title"
            className={adminInput}
            required
            defaultValue={session?.title}
          />
        </AdminField>
        <AdminField label={t("Order")}>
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
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <AdminField label={t("Vietnamese title")}>
          <input
            name="titleVi"
            className={adminInput}
            maxLength={200}
            defaultValue={session?.titleVi ?? ""}
            lang="vi"
          />
        </AdminField>
        <AdminField label={t("Estimated minutes")}>
          <input
            name="estimatedMinutes"
            type="number"
            min={1}
            max={maxEstimatedMinutes}
            className={adminInput}
            defaultValue={session?.estimatedMinutes ?? ""}
            placeholder={t("Automatic")}
          />
        </AdminField>
      </div>
      <AdminField label={t("Session format")}>
        <select
          name="type"
          className={adminInput}
          defaultValue={session?.type ?? "LESSON_TEXT"}
        >
          {Object.entries(sessionTypes)
            .filter(([key]) =>
              session?.type === "PROJECT"
                ? key === "PROJECT"
                : key !== "PROJECT",
            )
            .map(([key, { label }]) => (
              <option key={key} value={key}>
                {t(label)}
              </option>
            ))}
        </select>
      </AdminField>
      <AdminField label={t("Content or instructions (Markdown)")}>
        <textarea
          name="content"
          className={adminInput}
          rows={5}
          defaultValue={session?.content ?? ""}
        />
      </AdminField>
      <AdminField label={t("Vietnamese content (Markdown)")}>
        <textarea
          name="contentVi"
          className={adminInput}
          rows={5}
          lang="vi"
          defaultValue={session?.contentVi ?? ""}
        />
      </AdminField>
      <div className="grid gap-3 sm:grid-cols-2">
        <AdminField label={t("Video URL")}>
          <input
            name="videoUrl"
            className={adminInput}
            defaultValue={session?.videoUrl ?? ""}
          />
        </AdminField>
        <AdminField label={t("Supporting document or audio URL")}>
          <input
            name="resourceUrl"
            className={adminInput}
            defaultValue={session?.resourceUrl ?? ""}
          />
        </AdminField>
      </div>
      <details className="rounded-lg border border-learn-border p-3">
        <summary className="text-[14px] font-medium">
          {t("Reading and playback completion")}
        </summary>
        <div className="mt-3 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <AdminField label={t("Transcript URL")}>
              <input
                name="transcriptUrl"
                className={adminInput}
                defaultValue={session?.transcriptUrl ?? ""}
              />
            </AdminField>
            <AdminField label={t("Vietnamese transcript URL")}>
              <input
                name="transcriptUrlVi"
                className={adminInput}
                defaultValue={session?.transcriptUrlVi ?? ""}
              />
            </AdminField>
            <AdminField label={t("Self-check question")}>
              <input
                name="completionPrompt"
                className={adminInput}
                maxLength={1200}
                defaultValue={check?.prompt}
              />
            </AdminField>
            <AdminField label={t("Vietnamese self-check question")}>
              <input
                name="completionPromptVi"
                lang="vi"
                className={adminInput}
                maxLength={1200}
                defaultValue={check?.promptVi}
              />
            </AdminField>
            <AdminField label={t("Self-check choices, one per line")}>
              <textarea
                name="completionOptions"
                className={adminInput}
                rows={3}
                defaultValue={check?.options.join("\n")}
              />
            </AdminField>
            <AdminField label={t("Vietnamese self-check choices, same order")}>
              <textarea
                name="completionOptionsVi"
                lang="vi"
                className={adminInput}
                rows={3}
                defaultValue={check?.optionsVi?.join("\n")}
              />
            </AdminField>
          </div>
          <AdminField label={t("Correct choice number")}>
            <input
              name="completionCorrect"
              className={adminInput}
              type="number"
              min={1}
              max={6}
              defaultValue={check ? check.correct + 1 : ""}
            />
          </AdminField>
        </div>
      </details>
      <details className="rounded-lg border border-learn-border p-3">
        <summary className="text-[14px] font-medium">
          {t("Coding settings")}
        </summary>
        <div className="mt-2 space-y-3">
          <AdminField label={t("Language")}>
            <select
              name="codingLanguage"
              className={adminInput}
              defaultValue={session?.codingLanguage ?? "python"}
            >
              <option value="python">Python</option>
              <option value="r">R</option>
            </select>
          </AdminField>
          <AdminField label={t("Starter code")}>
            <textarea
              name="initialCode"
              className={`${adminInput} font-mono`}
              rows={5}
              defaultValue={session?.initialCode ?? ""}
            />
          </AdminField>
          <AdminField label={t("Expected output")}>
            <textarea
              name="expectedOutput"
              className={`${adminInput} font-mono`}
              rows={3}
              defaultValue={session?.expectedOutput ?? ""}
            />
          </AdminField>
          <AdminField label={t("Completion test cases (JSON, optional)")}>
            <textarea
              name="completionTests"
              className={`${adminInput} font-mono`}
              rows={4}
              spellCheck={false}
              placeholder={'[{"input":"", "expectedOutput":"42"}]'}
              defaultValue={
                session?.completionTests
                  ? JSON.stringify(session.completionTests, null, 2)
                  : ""
              }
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
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const { courseId } = await params;
  const [course, icons] = await Promise.all([
    prisma.course.findUnique({
      where: { id: courseId },
      include: {
        enrollmentCodes: {
          orderBy: [
            { revokedAt: { sort: "asc", nulls: "first" } },
            { createdAt: "desc" },
          ],
        },
        modules: {
          orderBy: [{ order: "asc" }, { id: "asc" }],
          include: { sessions: { orderBy: [{ order: "asc" }, { id: "asc" }] } },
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
        {t("All courses") + " "}
      </Link>
      <h1 className="break-words text-[29px] font-semibold">{course.title}</h1>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">
          {t("Course settings")}
        </summary>
        <div className="mt-4 space-y-4">
          <ManageForm operation="course" id={courseId}>
            <AdminField label={t("Title")}>
              <input
                name="title"
                className={adminInput}
                defaultValue={course.title}
                required
              />
            </AdminField>
            <AdminField label={t("Description")}>
              <textarea
                name="description"
                className={adminInput}
                rows={3}
                defaultValue={course.description ?? ""}
              />
            </AdminField>
            <AdminField label={t("Vietnamese title")}>
              <input
                name="titleVi"
                maxLength={200}
                className={adminInput}
                defaultValue={course.titleVi ?? ""}
                lang="vi"
              />
            </AdminField>
            <AdminField label={t("Vietnamese description")}>
              <textarea
                name="descriptionVi"
                rows={3}
                className={adminInput}
                defaultValue={course.descriptionVi ?? ""}
                lang="vi"
              />
            </AdminField>
            <AdminField label={t("Course level")}>
              <select
                name="level"
                className={adminInput}
                defaultValue={course.level}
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
                defaultValue={course.learnIcon ?? ""}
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
            <label className="flex items-center gap-2 text-[14px]">
              <input
                name="published"
                type="checkbox"
                className="accent-learn-accent"
                defaultChecked={course.isPublished}
              />{" "}
              {t("Published") + " "}
            </label>
          </ManageForm>
          <ManageForm
            operation="course-delete"
            id={courseId}
            label={t("Delete course")}
            confirm="Delete this course and its sections? Courses with student records are protected."
          />
        </div>
      </details>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">
          {t("Enrollment codes")}
        </summary>
        <div className="mt-4 space-y-4">
          <ul className="divide-y divide-learn-border">
            {course.enrollmentCodes.map((code) => {
              const status = code.revokedAt
                ? "Revoked"
                : code.expiresAt && code.expiresAt <= new Date()
                  ? "Expired"
                  : code.maxUses !== null && code.usedCount >= code.maxUses
                    ? "Limit reached"
                    : "Active";
              return (
                <li
                  key={code.id}
                  className="flex flex-wrap items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="break-words text-[14px] font-semibold">
                      {code.label === "Default enrollment code"
                        ? t(code.label)
                        : code.label}
                    </p>
                    {status === "Active" && (
                      <EnrollmentCodeCopy code={code.code} />
                    )}
                    <p className="text-[13px] text-learn-muted">
                      {t(status)} · {code.usedCount}
                      {code.maxUses === null ? "" : ` / ${code.maxUses}`}{" "}
                      {t("redemptions")}
                      {code.expiresAt && (
                        <>
                          {" "}
                          · {t("Expires")}{" "}
                          <time dateTime={code.expiresAt.toISOString()}>
                            {new Intl.DateTimeFormat(
                              language === "vi" ? "vi-VN" : "en",
                              {
                                dateStyle: "medium",
                                timeZone: "Asia/Ho_Chi_Minh",
                              },
                            ).format(code.expiresAt)}
                          </time>
                        </>
                      )}
                    </p>
                  </div>
                  {!code.revokedAt && (
                    <ManageForm
                      operation="revoke-enrollment-code"
                      parent={courseId}
                      id={code.id}
                      label={t("Revoke code")}
                      confirm="Revoke this enrollment code? Existing enrollments will not change."
                    />
                  )}
                </li>
              );
            })}
          </ul>
          <ManageForm
            operation="enrollment-code"
            parent={courseId}
            label={t("Create enrollment code")}
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <AdminField label={t("Code label")}>
                <input
                  name="label"
                  className={adminInput}
                  maxLength={80}
                  required
                />
              </AdminField>
              <AdminField label={t("Use limit (optional)")}>
                <input
                  type="number"
                  name="maxUses"
                  min={1}
                  max={100000}
                  className={adminInput}
                />
              </AdminField>
              <AdminField label={t("Expiration date (optional)")}>
                <input type="date" name="expiresOn" className={adminInput} />
              </AdminField>
            </div>
          </ManageForm>
        </div>
      </details>
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">
          {t("Assessments")}
        </summary>
        <div className="mt-4 space-y-3">
          <p className="text-[14px] text-learn-muted">
            {t(
              "Prepare the assessment sessions, then add questions and save a blueprint for each one before publishing.",
            )}
          </p>
          {assessmentPlacement(course.modules) && (
            <ManageForm
              operation="prepare-assessments"
              parent={courseId}
              label={t("Prepare assessment sessions")}
            />
          )}
          <ul className="divide-y divide-learn-border">
            {course.modules.flatMap((module) =>
              module.sessions
                .filter(
                  (session) =>
                    session.assessmentKind || session.type === "PROJECT",
                )
                .map((session) => (
                  <li key={session.id}>
                    <Link
                      href={`/manage/${session.type === "PROJECT" ? "projects" : "exercises"}/${session.id}`}
                      className="learn-action block rounded-md px-2 py-2 text-[14px] hover:bg-learn-hover"
                    >
                      {localized(language, session.title, session.titleVi)}
                      {session.type === "PROJECT" && (
                        <span className="ml-2 text-learn-accent">
                          {t("Project submissions")}
                        </span>
                      )}
                    </Link>
                  </li>
                )),
            )}
          </ul>
        </div>
      </details>
      <h2 className="text-[20px] font-semibold">
        {t("Sections and sessions")}
      </h2>
      {course.modules.map((module) => (
        <details
          key={module.id}
          className="rounded-lg border border-learn-border bg-learn-panel p-4"
        >
          <summary className="break-words text-[16px] font-semibold">
            {module.order}. {module.title}{" "}
            <span className="ml-1 text-[13px] font-normal text-learn-muted">
              ({module.sessions.length} {t("sessions)") + " "}
            </span>
          </summary>
          <div className="mt-4 space-y-4">
            <ManageForm
              operation="section"
              id={module.id}
              label={t("Save section")}
            >
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
                <AdminField label={t("Section title")}>
                  <input
                    name="title"
                    className={adminInput}
                    defaultValue={module.title}
                    required
                  />
                </AdminField>
                <AdminField label={t("Order")}>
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
              <AdminField label={t("Vietnamese title")}>
                <input
                  name="titleVi"
                  maxLength={200}
                  className={adminInput}
                  defaultValue={module.titleVi ?? ""}
                  lang="vi"
                />
              </AdminField>
            </ManageForm>
            <ul className="divide-y divide-learn-border border-y border-learn-border">
              {module.sessions.map((session) => (
                <li key={session.id} className="py-3">
                  <details>
                    <summary className="break-words text-[15px] font-semibold">
                      {session.order}. {session.title}{" "}
                      <span className="text-[13px] font-normal text-learn-muted">
                        ·{" "}
                        {t(
                          session.assessmentKind
                            ? assessmentLabels[session.assessmentKind]
                            : sessionTypes[session.type].label,
                        )}
                      </span>
                    </summary>
                    <div className="mt-3 space-y-4">
                      <ManageForm
                        operation="session"
                        id={session.id}
                        label={t("Save session")}
                      >
                        <SessionFields
                          session={session}
                          order={session.order}
                        />
                      </ManageForm>
                      {session.type !== "PROJECT" && (
                        <ManageForm
                          operation="session-delete"
                          id={session.id}
                          label={t("Delete session")}
                          confirm="Delete this session?"
                        />
                      )}
                    </div>
                  </details>
                  {session.type === "PROJECT" && (
                    <Link
                      className="learn-action mt-1 inline-block text-[14px] text-learn-accent hover:underline"
                      href={`/manage/projects/${session.id}`}
                    >
                      {t("Project submissions")}
                    </Link>
                  )}
                  {(session.type === "EXERCISE_QUIZ" ||
                    session.type === "EXERCISE_ESSAY") && (
                    <Link
                      className="learn-action mt-1 inline-block text-[14px] text-learn-accent hover:underline"
                      href={`/manage/exercises/${session.id}`}
                    >
                      {t("Test bank and exercise rules") + " "}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <details>
              <summary className="text-[15px] font-semibold">
                {t("Add session") + " "}
              </summary>
              <div className="mt-3">
                <ManageForm
                  operation="session"
                  parent={module.id}
                  label={t("Create session")}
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
              label={t("Delete section")}
              confirm="Delete this section and its sessions?"
            />
          </div>
        </details>
      ))}
      <details className="rounded-lg border border-learn-border bg-learn-panel p-4">
        <summary className="text-[16px] font-semibold">
          {t("Add section")}
        </summary>
        <div className="mt-3">
          <ManageForm
            operation="section"
            parent={courseId}
            label={t("Create section")}
          >
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
              <AdminField label={t("Section title")}>
                <input name="title" className={adminInput} required />
              </AdminField>
              <AdminField label={t("Order")}>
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
            <AdminField label={t("Vietnamese title")}>
              <input
                name="titleVi"
                maxLength={200}
                className={adminInput}
                lang="vi"
              />
            </AdminField>
          </ManageForm>
        </div>
      </details>
    </>
  );
}
