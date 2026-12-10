import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { composeAssessment } from "../assessment-banks";
import { analyticsPool } from "../large-scale-data-analytics/review-builder";
import { finalBank, finalSections } from "./final-cases";
import { finalDiagnose, finalMatch } from "./final-matches";
import { fintechSequence } from "./midterm";
import { fintechCourseId, t } from "./model";

const id = `${fintechCourseId}-final`;

export function fintechFinal() {
  const scope = finalSections.map((section) => `${fintechCourseId}-${section}`);
  const placement = assessmentPlacement(fintechSequence);
  if (
    !placement ||
    placement.finalModuleId !== scope.at(-1) ||
    fintechSequence.length !== scope.length ||
    fintechSequence.some(({ id }, index) => id !== scope[index])
  ) {
    throw new Error(
      "FinTech final cases no longer match the taught sequence; revise the exam before provisioning.",
    );
  }
  const scenario = t(
    "Cold-storage portfolio and payments",
    "Thanh toán và danh mục tín dụng kho lạnh",
  );
  const banks = finalSections.map((section, index) => {
    const pool = analyticsPool(
      scope[index]!,
      finalBank(section, finalMatch[section], finalDiagnose[section] ?? []),
    );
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
  return { id, placement, ...composeAssessment(id, banks, "FINAL") };
}
