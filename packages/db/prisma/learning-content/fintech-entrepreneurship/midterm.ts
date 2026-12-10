import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { composeAssessment } from "../assessment-banks";
import { analyticsPool } from "../large-scale-data-analytics/review-builder";
import { fintechDraft } from "./draft";
import { midtermBank, midtermSections } from "./midterm-cases";
import { fintechCourseId, t } from "./model";

export const fintechSequence = fintechDraft.map(({ key, lessons }) => ({
  id: `${fintechCourseId}-${key}`,
  sessions: lessons,
}));

const id = `${fintechCourseId}-midterm`;

export function fintechMidterm() {
  const placement = assessmentPlacement(fintechSequence);
  const scope = midtermSections.map(
    (section) => `${fintechCourseId}-${section}`,
  );
  if (
    !placement ||
    placement.midtermScope.length !== scope.length ||
    placement.midtermScope.some((moduleId, index) => moduleId !== scope[index])
  ) {
    throw new Error(
      "FinTech midterm cases no longer match the taught sections; revise the exam scope before provisioning.",
    );
  }

  const scenario = t(
    "Repair-service payment pilot",
    "Đợt thử thanh toán cho dịch vụ sửa chữa",
  );
  const banks = midtermSections.map((section, index) => {
    const pool = analyticsPool(scope[index]!, midtermBank(section));
    return {
      ...pool,
      questions: pool.questions.map((question) =>
        question.kind === "MATCHING"
          ? {
              ...question,
              prompt: `${scenario[0]}: ${question.prompt}`,
              promptVi: `${scenario[1]}: ${question.promptVi}`,
            }
          : question,
      ),
    };
  });
  return { id, placement, ...composeAssessment(id, banks, "MIDTERM") };
}
