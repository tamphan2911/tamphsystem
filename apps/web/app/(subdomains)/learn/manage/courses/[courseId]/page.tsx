import { localized, translator } from "@/sites/learn/lib/language";
import { CourseProgramFields } from "@/sites/learn/components/CourseProgramTags";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  Pencil,
  Plus,
  Search,
  UsersRound,
} from "lucide-react";
import { prisma, type Session } from "@repo/db";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { EnrollmentCodeCopy } from "@/sites/learn/components/EnrollmentCodeCopy";
import {
  AdminBadge,
  AdminDisclosure,
  AdminHeading,
  AdminTabs,
} from "@/sites/learn/components/AdminChrome";
import {
  adminInput,
  adminList,
  adminSecondary,
} from "@/sites/learn/lib/adminStyles";
import {
  adminHref,
  adminSearchKey,
  adminValue,
  type AdminSearchParams,
} from "@/sites/learn/lib/adminFilters";
import { gradingTrialCourse } from "@/sites/learn/lib/gradingTrial";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";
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

async function SectionFields({
  section,
  order,
}: {
  section?: { title: string; titleVi: string | null };
  order: number;
}) {
  const t = translator(await getLearnLanguage());
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_6rem] xl:grid-cols-1">
        <AdminField label={t("Section title")}>
          <input
            name="title"
            className={adminInput}
            defaultValue={section?.title}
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
            defaultValue={order}
            required
          />
        </AdminField>
      </div>
      <AdminField label={t("Vietnamese title")}>
        <input
          name="titleVi"
          maxLength={200}
          className={adminInput}
          defaultValue={section?.titleVi ?? ""}
          lang="vi"
        />
      </AdminField>
    </>
  );
}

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
            <AdminField label={t("Media self-check source")}>
              <select
                name="mediaCheckSource"
                className={adminInput}
                defaultValue={check?.source ?? "transcript"}
              >
                <option value="transcript">{t("Transcript")}</option>
                <option value="lesson-notes">{t("Lesson notes")}</option>
              </select>
            </AdminField>
            <AdminField label={t("Self-check question")}>
              <textarea
                name="completionPrompt"
                className={adminInput}
                rows={3}
                maxLength={1200}
                defaultValue={check?.prompt}
              />
            </AdminField>
            <AdminField label={t("Vietnamese self-check question")}>
              <textarea
                name="completionPromptVi"
                lang="vi"
                className={adminInput}
                rows={3}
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
            <AdminField label={t("Correct answer explanation")}>
              <textarea
                name="completionExplanation"
                className={adminInput}
                rows={2}
                maxLength={1200}
                defaultValue={check?.explanation}
              />
            </AdminField>
            <AdminField label={t("Vietnamese correct answer explanation")}>
              <textarea
                name="completionExplanationVi"
                lang="vi"
                className={adminInput}
                rows={2}
                maxLength={1200}
                defaultValue={check?.explanationVi}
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
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<AdminSearchParams>;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
  await requireLearnAdmin();
  const [{ courseId }, filters] = await Promise.all([params, searchParams]);
  if (courseId === gradingTrialCourse || isAptisCourse(courseId)) notFound();
  const views = [
    { id: "curriculum", label: "Curriculum" },
    { id: "assessments", label: "Assessments" },
    { id: "enrollment", label: "Enrollment codes" },
    { id: "settings", label: "Course settings" },
  ] as const;
  const view = views.find(({ id }) => id === filters.view)?.id ?? "curriculum";
  const [course, icons] = await Promise.all([
    prisma.course.findUnique({
      where: { id: courseId },
      include: {
        enrollmentCodes:
          view === "enrollment"
            ? {
                orderBy: [
                  { revokedAt: { sort: "asc", nulls: "first" } },
                  { createdAt: "desc" },
                ],
              }
            : false,
        modules: {
          orderBy: [{ order: "asc" }, { id: "asc" }],
          include: {
            sessions: {
              orderBy: [{ order: "asc" }, { id: "asc" }],
              select: {
                id: true,
                title: true,
                titleVi: true,
                order: true,
                type: true,
                assessmentKind: true,
              },
            },
          },
        },
      },
    }),
    view === "settings"
      ? prisma.course.findMany({
          where: { id: { not: courseId } },
          select: { learnIcon: true },
        })
      : [],
  ]);
  if (!course) notFound();
  const used = new Set(icons.map(({ learnIcon }) => learnIcon));
  const base = `/manage/courses/${courseId}`;
  const query = adminValue(filters.q);
  const needle = adminSearchKey(query);
  const section =
    course.modules.find(({ id }) => id === filters.section) ??
    course.modules[0];
  const target =
    view === "curriculum" && typeof filters.session === "string"
      ? filters.session
      : "";
  const editorSection = target
    ? course.modules.find((item) =>
        item.sessions.some(({ id }) => id === target),
      )
    : undefined;
  const editing = editorSection
    ? await prisma.session.findFirst({
        where: { id: target, moduleId: editorSection.id },
      })
    : null;
  const sessions = needle
    ? course.modules.flatMap((item) =>
        item.sessions
          .filter((session) =>
            [session.title, session.titleVi ?? ""].some((name) =>
              adminSearchKey(name).includes(needle),
            ),
          )
          .map((session) => ({ section: item, session })),
      )
    : (section?.sessions.map((session) => ({ section, session })) ?? []);
  const count = course.modules.reduce(
    (sum, item) => sum + item.sessions.length,
    0,
  );
  return (
    <>
      <Link
        href="/manage"
        className="learn-action inline-flex items-center gap-1.5 text-sm text-learn-muted hover:text-learn-accent"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t("All courses")}
      </Link>
      <AdminHeading
        title={localized(language, course.title, course.titleVi)}
        meta={
          <>
            <AdminBadge tone={course.isPublished ? "success" : "neutral"}>
              {t(course.isPublished ? "Published" : "Draft")}
            </AdminBadge>
            <span>{t(courseLevelLabels[course.level])}</span>
            <span>
              {t("Sections")}: {course.modules.length} · {t("Sessions")}:{" "}
              {count}
            </span>
          </>
        }
        actions={
          <>
            <Link
              href={adminHref("/manage/students", { course: courseId })}
              className={adminSecondary}
            >
              <UsersRound className="size-4" aria-hidden="true" />
              {t("Students")}
            </Link>
            {course.isPublished && (
              <Link href={`/courses/${courseId}`} className={adminSecondary}>
                <ExternalLink className="size-4" aria-hidden="true" />
                {t("View course")}
              </Link>
            )}
          </>
        }
      />
      <AdminTabs
        label={t("Manage course")}
        active={view}
        items={views.map(({ id, label }) => ({
          id,
          label: t(label),
          href: adminHref(base, { view: id === "curriculum" ? undefined : id }),
        }))}
      />
      {view === "settings" && (
        <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
          <h2 className="text-base font-semibold">{t("Course settings")}</h2>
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
                rows={8}
                defaultValue={course.description ?? ""}
              />
              <span className="text-[12px] text-learn-muted">
                {language === "vi"
                  ? t("Course introduction format")
                  : "Start with the catalog summary. Then use Markdown for topics, learning outcomes, and preparation."}
              </span>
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
                rows={8}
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
            <CourseProgramFields language={language} ids={course.programs} />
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
          <div className="border-t border-learn-border pt-4">
            <ManageForm
              operation="course-delete"
              id={courseId}
              label={t("Delete course")}
              confirm="Delete this course and its sections? Courses with student records are protected."
            />
          </div>
        </section>
      )}
      {view === "enrollment" && (
        <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
          <h2 className="text-base font-semibold">{t("Enrollment codes")}</h2>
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
        </section>
      )}
      {view === "assessments" && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold">{t("Assessments")}</h2>
          {assessmentPlacement(course.modules) && (
            <ManageForm
              operation="prepare-assessments"
              parent={courseId}
              label={t("Prepare assessment sessions")}
            />
          )}
          <ul className={adminList}>
            {course.modules.flatMap((module) =>
              module.sessions
                .filter(
                  (session) =>
                    session.type === "EXERCISE_QUIZ" ||
                    session.type === "EXERCISE_ESSAY" ||
                    session.type === "PROJECT",
                )
                .map((session) => (
                  <li key={session.id}>
                    <Link
                      href={`/manage/${session.type === "PROJECT" ? "projects" : "exercises"}/${session.id}`}
                      className="learn-action flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-sm hover:bg-learn-hover"
                    >
                      <span className="min-w-0 break-words">
                        <strong className="block font-medium">
                          {localized(language, session.title, session.titleVi)}
                        </strong>
                        <span className="text-xs text-learn-muted">
                          {localized(language, module.title, module.titleVi)}
                        </span>
                      </span>
                      <AdminBadge>
                        {t(
                          session.assessmentKind
                            ? assessmentLabels[session.assessmentKind]
                            : sessionTypes[session.type].label,
                        )}
                      </AdminBadge>
                    </Link>
                  </li>
                )),
            )}
          </ul>
        </section>
      )}
      {view === "curriculum" &&
        (editing && editorSection ? (
          <section className="space-y-4 rounded-lg border border-learn-border bg-learn-panel p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="min-w-0 break-words text-lg font-semibold">
                {localized(language, editing.title, editing.titleVi)}
              </h2>
              <Link
                href={adminHref(base, { section: editorSection.id, q: query })}
                className={adminSecondary}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t("Back to sessions")}
              </Link>
            </div>
            <p className="text-sm text-learn-muted">
              {localized(language, editorSection.title, editorSection.titleVi)}
            </p>
            <ManageForm
              key={editing.id}
              operation="session"
              id={editing.id}
              label={t("Save session")}
            >
              <SessionFields session={editing} order={editing.order} />
            </ManageForm>
            {editing.type !== "PROJECT" && (
              <div className="border-t border-learn-border pt-4">
                <ManageForm
                  operation="session-delete"
                  id={editing.id}
                  label={t("Delete session")}
                  confirm="Delete this session?"
                />
              </div>
            )}
          </section>
        ) : (
          <div className="space-y-4">
            <form action={base} className="flex flex-wrap items-end gap-2">
              <div className="min-w-0 flex-1 basis-[13rem]">
                <AdminField label={t("Find session")}>
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    className={adminInput}
                    placeholder={t("Search all sessions")}
                  />
                </AdminField>
              </div>
              <button className={adminSecondary}>
                <Search className="size-4" aria-hidden="true" />
                {t("Search")}
              </button>
              {query && (
                <Link
                  className={adminSecondary}
                  href={adminHref(base, { section: section?.id })}
                >
                  {t("Clear filters")}
                </Link>
              )}
            </form>
            <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(10rem,14rem)_minmax(0,1fr)]">
              <section className="min-w-0 space-y-2">
                <h2 className="text-sm font-semibold">{t("Sections")}</h2>
                {!!course.modules.length && (
                  <form
                    action={base}
                    className="flex flex-wrap items-end gap-2 xl:hidden"
                  >
                    <div className="min-w-0 flex-1 basis-32">
                      <AdminField label={t("Section")}>
                        <select
                          name="section"
                          defaultValue={section?.id}
                          className={adminInput}
                        >
                          {course.modules.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.order}.{" "}
                              {localized(language, item.title, item.titleVi)} (
                              {item.sessions.length})
                            </option>
                          ))}
                        </select>
                      </AdminField>
                    </div>
                    <button className={adminSecondary}>
                      {t("Open section")}
                    </button>
                  </form>
                )}
                <nav
                  aria-label={t("Sections")}
                  className={`${adminList} hidden xl:block`}
                >
                  {course.modules.map((item) => {
                    const selected = !query && section?.id === item.id;
                    return (
                      <Link
                        key={item.id}
                        prefetch={false}
                        href={adminHref(base, { section: item.id })}
                        aria-current={selected ? "page" : undefined}
                        className={`learn-action flex min-h-10 items-start gap-2 px-2.5 py-2 text-sm ${selected ? "bg-learn-hover font-semibold text-learn-accent" : "hover:bg-learn-hover"}`}
                      >
                        <span className="shrink-0 tabular-nums text-learn-muted">
                          {item.order}.
                        </span>
                        <span className="min-w-0 flex-1 break-words">
                          {localized(language, item.title, item.titleVi)}
                        </span>
                        <span className="shrink-0 text-xs tabular-nums text-learn-muted">
                          {item.sessions.length}
                        </span>
                      </Link>
                    );
                  })}
                  {!course.modules.length && (
                    <p className="p-3 text-sm text-learn-muted">
                      {t("No sections yet.")}
                    </p>
                  )}
                </nav>
                <AdminDisclosure
                  label={
                    <span className="inline-flex items-center gap-2">
                      <Plus
                        className="size-4 text-learn-accent"
                        aria-hidden="true"
                      />
                      {t("Add section")}
                    </span>
                  }
                >
                  <ManageForm
                    operation="section"
                    parent={courseId}
                    label={t("Create section")}
                  >
                    <SectionFields
                      order={(course.modules.at(-1)?.order ?? 0) + 1}
                    />
                  </ManageForm>
                </AdminDisclosure>
              </section>
              <section className="min-w-0 space-y-3">
                <h2 className="break-words text-base font-semibold">
                  {query
                    ? t("Session search results")
                    : section
                      ? localized(language, section.title, section.titleVi)
                      : t("Sessions")}
                </h2>
                <ul className={adminList}>
                  {sessions.map(({ section: item, session }) => {
                    const title = localized(
                      language,
                      session.title,
                      session.titleVi,
                    );
                    const editHref = adminHref(base, {
                      section: item.id,
                      session: session.id,
                      q: query,
                    });
                    const project = session.type === "PROJECT";
                    const timed =
                      session.type === "EXERCISE_QUIZ" ||
                      session.type === "EXERCISE_ESSAY";
                    const label = t(
                      session.assessmentKind
                        ? assessmentLabels[session.assessmentKind]
                        : sessionTypes[session.type].label,
                    );
                    return (
                      <li
                        key={session.id}
                        className="flex flex-wrap items-center gap-2 px-3 py-2 hover:bg-learn-hover sm:flex-nowrap"
                      >
                        <span className="w-6 shrink-0 text-right text-xs tabular-nums text-learn-muted">
                          {session.order}.
                        </span>
                        <div className="min-w-0 flex-1 basis-40">
                          <Link
                            href={editHref}
                            prefetch={false}
                            className="learn-action block break-words text-sm font-medium hover:text-learn-accent"
                          >
                            {title}
                          </Link>
                          <p className="break-words text-xs text-learn-muted">
                            {query &&
                              `${localized(language, item.title, item.titleVi)} · `}
                            {label}
                          </p>
                        </div>
                        {(project || timed) && (
                          <Link
                            href={`/manage/${project ? "projects" : "exercises"}/${session.id}`}
                            title={t(
                              project
                                ? "Project submissions"
                                : "Test bank and exercise rules",
                            )}
                            aria-label={`${t(project ? "Project submissions" : "Test bank and exercise rules")}: ${title}`}
                            className={`${adminSecondary} size-9 justify-center px-0`}
                          >
                            {project ? (
                              <FileCheck2
                                className="size-4"
                                aria-hidden="true"
                              />
                            ) : (
                              <ClipboardList
                                className="size-4"
                                aria-hidden="true"
                              />
                            )}
                          </Link>
                        )}
                        <Link
                          href={editHref}
                          prefetch={false}
                          title={t("Edit session")}
                          aria-label={`${t("Edit session")}: ${title}`}
                          className={`${adminSecondary} size-9 justify-center px-0`}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                  {!sessions.length && (
                    <li className="p-3 text-sm text-learn-muted">
                      {t(query ? "No matching sessions." : "No sessions yet.")}
                    </li>
                  )}
                </ul>
                {section && !query && (
                  <>
                    <AdminDisclosure
                      key={`${section.id}:add`}
                      label={
                        <span className="inline-flex items-center gap-2">
                          <Plus
                            className="size-4 text-learn-accent"
                            aria-hidden="true"
                          />
                          {t("Add session")}
                        </span>
                      }
                    >
                      <ManageForm
                        operation="session"
                        parent={section.id}
                        label={t("Create session")}
                      >
                        <SessionFields
                          order={(section.sessions.at(-1)?.order ?? 0) + 1}
                        />
                      </ManageForm>
                    </AdminDisclosure>
                    <AdminDisclosure
                      key={`${section.id}:settings`}
                      label={t("Section settings")}
                    >
                      <ManageForm
                        operation="section"
                        id={section.id}
                        label={t("Save section")}
                      >
                        <SectionFields
                          section={section}
                          order={section.order}
                        />
                      </ManageForm>
                      <ManageForm
                        operation="section-delete"
                        id={section.id}
                        label={t("Delete section")}
                        confirm="Delete this section and its sessions?"
                      />
                    </AdminDisclosure>
                  </>
                )}
              </section>
            </div>
          </div>
        ))}
    </>
  );
}
