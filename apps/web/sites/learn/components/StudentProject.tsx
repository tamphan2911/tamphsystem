import { prisma } from "@repo/db";
import { translator, type LearnLanguage } from "../lib/language";
import { projectPassScore, projectVersionState } from "../lib/projectRules";
import { ProjectDownloads, ProjectRubric } from "./ProjectRubric";
import { ProjectUpload } from "./ProjectUpload";
import { GradeRefresh } from "./GradeRefresh";
import { readFeedback } from "../lib/gradingRules";
import { isPolicyMemo, projectRubricFor } from "../lib/projectRules";

export async function StudentProject({
  sessionId,
  userId,
  language,
}: {
  sessionId: string;
  userId: string;
  language: LearnLanguage;
}) {
  const t = translator(language);
  const versions = await prisma.learnProjectSubmission.findMany({
    where: { sessionId, userId },
    orderBy: { version: "desc" },
    select: {
      id: true,
      version: true,
      submittedAt: true,
      gradedAt: true,
      score: true,
      feedback: true,
      feedbackVi: true,
      criterionFeedback: true,
      aiModel: true,
      graderId: true,
      rubric: true,
      gradingJob: { select: { releaseAt: true, reviewReason: true } },
      files: { select: { id: true, kind: true, filename: true } },
    },
  });
  const job = versions[0]?.gradingJob;
  const state = job?.reviewReason
    ? "Instructor review needed"
    : job
      ? "AI grade pending"
      : projectVersionState(versions[0]);
  const date = new Intl.DateTimeFormat(language === "vi" ? "vi-VN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-[18px] font-semibold">
          {t("Grading rubric")} <span className="text-learn-muted">/ 10</span>
        </h2>
        <p className="text-sm text-learn-muted">
          {t(
            "A grade of at least 7/10 completes this project. You can revise after feedback on a lower score.",
          )}
        </p>
        <p className="text-sm text-learn-muted">
          {t(
            isPolicyMemo(sessionId)
              ? "An instructor grades this project. Submit the memo and calculation appendix as separate PDFs."
              : "AI grading starts 30 minutes after submission. OpenAI evaluates the submitted files; remove personal or confidential data that the rubric does not require.",
          )}
        </p>
        <ProjectRubric sessionId={sessionId} language={language} />
      </section>
      <section className="space-y-3 border-t border-learn-border pt-4">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="text-[18px] font-semibold">{t("Your submission")}</h2>
          <span
            className={
              state === "Passed"
                ? "text-sm text-learn-accent"
                : "text-sm text-learn-muted"
            }
          >
            {t(state)}
          </span>
        </div>
        {job && !job.reviewReason && (
          <p className="text-sm text-learn-muted">
            {t("Grading starts no earlier than")}{" "}
            <time dateTime={job.releaseAt.toISOString()}>
              {date.format(job.releaseAt)}
            </time>
            .
            <GradeRefresh />
          </p>
        )}
        {(!versions[0] ||
          (versions[0].gradedAt &&
            (versions[0].score ?? 0) < projectPassScore)) && (
          <ProjectUpload
            key={versions[0]?.id ?? "new"}
            sessionId={sessionId}
            revision={!!versions[0]}
          />
        )}
        {!!versions.length && (
          <ul className="divide-y divide-learn-border border-y border-learn-border">
            {versions.map((item, index) => (
              <li key={item.id} className="py-3">
                <details open={index === 0}>
                  <summary className="cursor-pointer font-medium">
                    {t("Version")} {item.version} ·{" "}
                    <time dateTime={item.submittedAt.toISOString()}>
                      {date.format(item.submittedAt)}
                    </time>
                    {item.gradedAt && <> · {item.score}/10</>}
                  </summary>
                  <div className="space-y-3 pt-3">
                    <ProjectDownloads
                      language={language}
                      sessionId={sessionId}
                      files={item.files}
                    />
                    {item.gradedAt && (
                      <>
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
                        </p>
                        <ProjectRubric
                          sessionId={sessionId}
                          language={language}
                          scores={item.rubric}
                        />
                        <h3 className="text-sm font-semibold">
                          {t("Feedback")}
                        </h3>
                        <p className="whitespace-pre-wrap break-words text-sm">
                          {language === "vi"
                            ? (item.feedbackVi ?? item.feedback)
                            : item.feedback}
                        </p>
                        {item.criterionFeedback &&
                          typeof item.criterionFeedback === "object" &&
                          !Array.isArray(item.criterionFeedback) && (
                            <dl className="space-y-3 border-t border-learn-border pt-3 text-sm">
                              {projectRubricFor(sessionId).map(
                                ({ key, label }) => {
                                  const value = readFeedback(
                                    (
                                      item.criterionFeedback as Record<
                                        string,
                                        unknown
                                      >
                                    )[key],
                                    1800,
                                  );
                                  return (
                                    value && (
                                      <div key={key}>
                                        <dt className="font-semibold">
                                          {t(label)}
                                        </dt>
                                        <dd className="mt-1 whitespace-pre-wrap break-words text-learn-muted">
                                          {value[language]}
                                        </dd>
                                      </div>
                                    )
                                  );
                                },
                              )}
                            </dl>
                          )}
                      </>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
