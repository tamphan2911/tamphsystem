import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized, translator } from "@/sites/learn/lib/language";
import {
  ProjectDownloads,
  ProjectRubric,
} from "@/sites/learn/components/ProjectRubric";
import {
  projectRubricFor,
  projectScoreLevels,
  projectVersionState,
  readProjectScores,
} from "@/sites/learn/lib/projectRules";
import { readFeedback } from "@/sites/learn/lib/gradingRules";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";

export const dynamic = "force-dynamic";

export default async function GradeSubmission({
  params,
}: {
  params: Promise<{ sessionId: string; submissionId: string }>;
}) {
  const [adminId, { sessionId, submissionId }, language] = await Promise.all([
    requireLearnAdmin(),
    params,
    getLearnLanguage(),
  ]);
  const t = translator(language);
  const projectRubric = projectRubricFor(sessionId);
  const item = await prisma.learnProjectSubmission.findFirst({
    where: { id: submissionId, sessionId, session: { type: "PROJECT" } },
    select: {
      id: true,
      version: true,
      userId: true,
      submittedAt: true,
      gradedAt: true,
      score: true,
      feedback: true,
      feedbackVi: true,
      criterionFeedback: true,
      aiModel: true,
      graderId: true,
      gradingJob: { select: { id: true, reviewReason: true } },
      rubric: true,
      user: { select: { name: true, email: true } },
      grader: { select: { name: true } },
      session: { select: { title: true, titleVi: true } },
      files: { select: { id: true, filename: true, kind: true } },
    },
  });
  if (!item) notFound();
  const current = readProjectScores(item.rubric);
  const editable = !item.gradedAt || (!!item.aiModel && !item.graderId);
  const date = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  return (
    <>
      <Link
        className="text-sm text-learn-accent hover:underline"
        href={`/manage/projects/${sessionId}`}
      >
        {t("Project submissions")}
      </Link>
      <header className="space-y-2">
        <h1 className="break-words text-[26px] font-semibold">
          {item.user.name ?? item.user.email}
        </h1>
        <p className="break-words text-sm text-learn-muted">
          {item.user.email} ·{" "}
          {localized(language, item.session.title, item.session.titleVi)}
        </p>
        <p className="text-sm text-learn-muted">
          {t("Version")} {item.version} ·{" "}
          <time dateTime={item.submittedAt.toISOString()}>
            {date.format(item.submittedAt)}
          </time>{" "}
          · {t(projectVersionState(item))}
        </p>
      </header>
      <section className="space-y-3 border-t border-learn-border pt-4">
        <h2 className="text-[18px] font-semibold">{t("Submitted files")}</h2>
        <ProjectDownloads
          language={language}
          sessionId={sessionId}
          files={item.files}
        />
      </section>
      <section className="space-y-4 border-t border-learn-border pt-4">
        <h2 className="text-[18px] font-semibold">
          {t("Grading rubric")}
          {item.gradedAt && ` · ${item.score}/10`}
        </h2>
        {item.gradedAt && (
          <>
            <ProjectRubric
              sessionId={sessionId}
              language={language}
              scores={item.rubric}
            />
            <p className="text-sm text-learn-muted">
              {t(
                item.graderId
                  ? "Instructor graded"
                  : item.aiModel
                    ? "AI graded"
                    : "Graded",
              )}{" "}
              ·{" "}
              <time dateTime={item.gradedAt.toISOString()}>
                {date.format(item.gradedAt)}
              </time>
              {item.grader?.name && ` · ${item.grader.name}`}
            </p>
            <h3 className="text-sm font-semibold">{t("Feedback")}</h3>
            <p className="whitespace-pre-wrap break-words text-sm">
              {language === "vi"
                ? (item.feedbackVi ?? item.feedback)
                : item.feedback}
            </p>
            {item.criterionFeedback && (
              <dl className="space-y-3 text-sm">
                {projectRubric.map(({ key, label }) => {
                  const value = readFeedback(
                    (item.criterionFeedback as Record<string, unknown>)[key],
                    1800,
                  );
                  return (
                    value && (
                      <div key={key}>
                        <dt className="font-semibold">{t(label)}</dt>
                        <dd className="whitespace-pre-wrap break-words text-learn-muted">
                          {value[language]}
                        </dd>
                      </div>
                    )
                  );
                })}
              </dl>
            )}
          </>
        )}
        {item.gradingJob?.reviewReason && (
          <ManageForm
            operation="retry-grade"
            id={item.gradingJob.id}
            label={t("Retry AI grading")}
          />
        )}
        {editable &&
          (item.userId === adminId ? (
            <p className="text-sm text-learn-muted">
              {t("You cannot grade your own project.")}
            </p>
          ) : (
            <ManageForm
              operation="grade-project"
              id={item.id}
              label={t(
                item.gradedAt
                  ? "Override AI grade"
                  : "Publish grade and feedback",
              )}
              confirm="Publish this grade and feedback to the student?"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {projectRubric.map(({ key, label, detail }) => (
                  <AdminField key={key} label={t(label)}>
                    <select
                      name={key}
                      defaultValue={current?.[key] ?? ""}
                      required
                      className={adminInput}
                      aria-describedby={`${key}-detail`}
                    >
                      <option value="" disabled>
                        {t("Choose a score")}
                      </option>
                      {projectScoreLevels.map(({ score, label }) => (
                        <option value={score} key={score}>
                          {score} / 2 · {t(label)}
                        </option>
                      ))}
                    </select>
                    <p
                      id={`${key}-detail`}
                      className="text-sm text-learn-muted"
                    >
                      {t(detail)}
                    </p>
                  </AdminField>
                ))}
              </div>
              <AdminField label={t("Feedback")}>
                <textarea
                  name="feedback"
                  className={adminInput}
                  required
                  rows={6}
                  maxLength={4000}
                  defaultValue={
                    language === "vi"
                      ? (item.feedbackVi ?? item.feedback ?? "")
                      : (item.feedback ?? "")
                  }
                />
              </AdminField>
            </ManageForm>
          ))}
      </section>
    </>
  );
}
