import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";

export type InterpretationCase = readonly [
  evidence: Text,
  finding: Text,
  nextStep: Text,
  misconception: Text,
  wrongStep: Text,
];

export function interpretationPool(
  id: string,
  cases: readonly InterpretationCase[],
  match: readonly Pair[],
  diagnose: readonly Pair[],
) {
  const prompt = (base: Text, suffix: Text) =>
    p(base[0] + " " + suffix[0], base[1] + " " + suffix[1]);
  return analyticsPool(id, {
    easy: [
      {
        key: "interpret-evidence",
        cases: cases.map(([base, finding, next, wrong, wrongNext]) =>
          one(
            prompt(
              base,
              p("Which interpretation follows?", "Có thể diễn giải thế nào?"),
            ),
            finding,
            wrong,
            next,
            wrongNext,
          ),
        ),
      },
    ],
    medium: [
      {
        key: "interpret-and-check",
        cases: cases.map(([base, finding, next, wrong, wrongNext]) =>
          both(
            prompt(
              base,
              p(
                "Select the supported interpretation and the appropriate check or report.",
                "Chọn diễn giải có căn cứ và cách kiểm tra hoặc báo cáo phù hợp.",
              ),
            ),
            finding,
            next,
            wrong,
            wrongNext,
          ),
        ),
      },
    ],
    hard: [
      {
        key: "audit-the-claim",
        cases: cases.map(([base, finding, next, wrong, wrongNext]) =>
          both(
            prompt(
              base,
              p(
                `A report claims: “${wrong[0]}” Choose a defensible correction and the supporting step.`,
                `Báo cáo nhận định: “${wrong[1]}” Chọn cách sửa có căn cứ và bước hỗ trợ.`,
              ),
            ),
            finding,
            next,
            wrong,
            wrongNext,
          ),
        ),
      },
    ],
    match,
    diagnose,
  });
}

export function sectionReview(pool: ReturnType<typeof interpretationPool>) {
  return composeAssessment(pool.id + "-review", [pool], "SECTION_REVIEW");
}
