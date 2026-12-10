import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { foundationExamMaterial } from "./exam-foundations";
import { inferenceExamMaterial } from "./exam-inference";
import type { examUnit } from "./exam-material";
import { modelExamMaterial } from "./exam-models";
import { probabilityExamMaterial } from "./exam-probability";
import { statisticsCourseId } from "./model";

export const statisticsScope = [
  "data-and-study-design",
  "summarizing-data",
  "probability",
  "probability-distributions",
  "foundations-for-inference",
  "inference-for-categorical-data",
  "inference-for-numerical-data",
  "simple-linear-regression",
] as const;
export const statisticsMidtermScope = statisticsScope.slice(0, 6);
const examMaterial = {
  ...foundationExamMaterial,
  ...probabilityExamMaterial,
  ...inferenceExamMaterial,
  ...modelExamMaterial,
} satisfies Record<
  (typeof statisticsScope)[number],
  ReturnType<typeof examUnit>
>;

const reverse = (cards: readonly Pair[]): Pair[] =>
  cards.map(([a, b]) => [b, a]);

export function statisticsExam(kind: "MIDTERM" | "FINAL") {
  const final = kind === "FINAL";
  const scope = final ? statisticsScope : statisticsMidtermScope;
  const pools = scope.map((key) => {
    const { read, concepts, audit } = examMaterial[key];
    const revisits = final && statisticsMidtermScope.includes(key);
    const decisions = revisits
      ? [
          ...audit.map(([finding, answer], i) =>
            one(
              p(
                `${finding[0]} What change addresses the problem?`,
                `${finding[1]} Nên sửa vấn đề này thế nào?`,
              ),
              answer,
              ...[1, 2, 3].map(
                (offset) => audit[(i + offset) % audit.length]![1],
              ),
            ),
          ),
          ...concepts.map(([description, term], i) =>
            one(
              p(
                `${description[0]} Which concept does this describe?`,
                `${description[1]} Mô tả này nói về khái niệm nào?`,
              ),
              term,
              ...[1, 2, 3].map(
                (offset) => concepts[(i + offset) % concepts.length]![1],
              ),
            ),
          ),
        ]
      : read.map(([evidence, answer], i) =>
          one(
            p(
              `${evidence[0]} Which conclusion follows?`,
              `${evidence[1]} Kết luận nào có căn cứ?`,
            ),
            answer,
            ...[1, 3, 5].map((offset) => read[(i + offset) % read.length]![1]),
          ),
        );
    const checks = final ? reverse(audit) : audit;
    const diagnostics = checks.flatMap(([first, firstAnswer], i) =>
      checks.slice(i + 1).map(([second, secondAnswer], offset) => {
        const otherAnswers = checks
          .filter((_, index) => index !== i && index !== i + 1 + offset)
          .slice(0, 2)
          .map(([, answer]) => answer);
        return both(
          final
            ? p(
                `Check A: ${first[0]}\n\nCheck B: ${second[0]}\n\nChoose one finding that calls for each check.`,
                `Bước A: ${first[1]}\n\nBước B: ${second[1]}\n\nChọn một dấu hiệu cho thấy cần làm mỗi bước.`,
              )
            : p(
                `Finding A: ${first[0]}\n\nFinding B: ${second[0]}\n\nChoose one correction for each finding.`,
                `Dấu hiệu A: ${first[1]}\n\nDấu hiệu B: ${second[1]}\n\nChọn một cách sửa cho mỗi dấu hiệu.`,
              ),
          firstAnswer,
          secondAnswer,
          ...otherAnswers,
        );
      }),
    );
    const pool = analyticsPool(`${statisticsCourseId}-${key}`, {
      easy: [{ key: "statistical-decision", cases: decisions }],
      medium: [],
      hard: [{ key: "analysis-audit", cases: diagnostics }],
      match: final ? reverse(concepts) : concepts,
      diagnose: checks,
    });
    if (!final) return pool;
    return {
      ...pool,
      questions: pool.questions.map((question) =>
        question.kind !== "MATCHING"
          ? question
          : {
              ...question,
              prompt:
                question.difficulty === "HARD"
                  ? "Match each check with the finding that calls for it."
                  : "Match each concept with the description that illustrates it.",
              promptVi:
                question.difficulty === "HARD"
                  ? "Ghép mỗi bước kiểm tra với dấu hiệu cho thấy cần thực hiện bước đó."
                  : "Ghép mỗi khái niệm với mô tả minh họa cho khái niệm đó.",
            },
      ),
    };
  });
  return composeAssessment(
    `${statisticsCourseId}-${kind.toLowerCase()}`,
    pools,
    kind,
  );
}
