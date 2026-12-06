import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { localized, translator } from "@/sites/learn/lib/language";
import { attemptWrittenQuestions } from "@/sites/learn/lib/attemptStore";
import {
  displayedWrittenFeedback,
  editableWrittenFeedback,
  readWrittenGrades,
  writtenFractions,
} from "@/sites/learn/lib/gradingRules";
import { AdminField, ManageForm } from "@/sites/learn/components/ManageForm";
import { adminInput } from "@/sites/learn/lib/adminStyles";
import { gradingTrialSession } from "@/sites/learn/lib/gradingTrial";

export const dynamic = "force-dynamic";

export default async function GradeWrittenAnswers({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const [adminId, language, { attemptId }] = await Promise.all([
    requireLearnAdmin(),
    getLearnLanguage(),
    params,
  ]);
  const t = translator(language);
  const item = await prisma.learnExerciseAttempt.findFirst({
    where: {
      id: attemptId,
      submittedAt: { not: null },
      OR: [
        { userId: adminId },
        { exercise: { sessionId: { not: gradingTrialSession } } },
      ],
    },
    include: {
      exercise: {
        select: { session: { select: { title: true, titleVi: true } } },
      },
      user: { select: { name: true, email: true } },
    },
  });
  if (!item) notFound();
  const needs = attemptWrittenQuestions(item);
  if (!needs.length || (!item.aiModel && item.score !== null && !item.graderId))
    notFound();
  const current = readWrittenGrades(
    item.writtenGrade,
    needs.map(({ question }) => question.id),
  );
  const editable = item.userId !== adminId && !item.graderId;
  const questions = needs.map(({ question, number, answer }, i) => {
    const grade = current?.[i];
    return (
      <section
        key={question.id}
        className="space-y-3 border-t border-learn-border pt-4"
      >
        <h2 className="font-semibold">
          {t("Question")} {number} · {question.points} {t("points")}
        </h2>
        <p className="whitespace-pre-wrap break-words">
          {language === "vi"
            ? (question.vi?.prompt ?? question.prompt)
            : question.prompt}
        </p>
        <p className="whitespace-pre-wrap break-words text-sm text-learn-muted">
          {answer}
        </p>
        <details className="text-sm text-learn-muted">
          <summary className="cursor-pointer font-medium">
            {t("Grading reference")}
          </summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {(
              question.definition.rubric ?? [question.definition.accepted ?? []]
            ).map((row, index) => (
              <li key={index}>{row.join(" · ")}</li>
            ))}
          </ul>
        </details>
        {editable ? (
          <>
            <AdminField label={t("Awarded points")}>
              <select
                name={`score-${question.id}`}
                className={adminInput}
                required
                defaultValue={grade?.fraction ?? ""}
              >
                <option value="" disabled>
                  {t("Choose a score")}
                </option>
                {writtenFractions.map((value) => (
                  <option value={value} key={value}>
                    {question.points * value} / {question.points}
                  </option>
                ))}
              </select>
            </AdminField>
            {(["en", "vi"] as const).map((lang) => (
              <AdminField
                key={lang}
                label={t(
                  lang === "en" ? "English feedback" : "Vietnamese feedback",
                )}
              >
                <textarea
                  name={`${lang}-${question.id}`}
                  lang={lang}
                  className={adminInput}
                  rows={3}
                  maxLength={1600}
                  defaultValue={editableWrittenFeedback(grade?.feedback, lang)}
                  required
                />
              </AdminField>
            ))}
          </>
        ) : (
          grade && (
            <p className="whitespace-pre-wrap break-words text-sm">
              {displayedWrittenFeedback(grade.feedback, language)}
            </p>
          )
        )}
      </section>
    );
  });
  return (
    <>
      <Link
        className="text-sm text-learn-accent hover:underline"
        href="/manage/grading"
      >
        {t("Grading queue")}
      </Link>
      <header>
        <h1 className="text-[26px] font-semibold">
          {localized(
            language,
            item.exercise.session.title,
            item.exercise.session.titleVi,
          )}
        </h1>
        <p className="break-words text-sm text-learn-muted">
          {item.user.name ?? item.user.email}
          {item.score !== null && (
            <>
              {" "}
              · {item.score}/10 ·{" "}
              {t(item.graderId ? "Instructor graded" : "AI graded")}
            </>
          )}
        </p>
      </header>
      {editable ? (
        <ManageForm
          operation="grade-written-attempt"
          id={item.id}
          label={t(
            item.aiModel ? "Override AI grade" : "Publish grade and feedback",
          )}
          confirm="Publish this grade and feedback to the student?"
        >
          {questions}
        </ManageForm>
      ) : (
        questions
      )}
    </>
  );
}
