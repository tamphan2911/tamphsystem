import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { binaryExam } from "./exam-binary";
import { crossSectionExams } from "./exam-cross-section";
import type { ExamSection } from "./exam-design";
import { diagnosticsExam } from "./exam-diagnostics";
import { functionalExam } from "./exam-functional";
import { inferenceExam } from "./exam-inference";
import { modelExams } from "./exam-models";
import { panelExam } from "./exam-panel";
import { timeExam } from "./exam-time";

const examMaterial: Readonly<Record<string, ExamSection>> = {
  ...crossSectionExams,
  ...modelExams,
  ...inferenceExam,
  ...functionalExam,
  ...diagnosticsExam,
  ...timeExam,
  ...panelExam,
  ...binaryExam,
};

export const midtermScope = [
  "econometrics-review",
  "econometrics-ols",
  "econometrics-multiple",
  "econometrics-inference",
  "econometrics-forms",
  "econometrics-diagnostics",
] as const;

export const finalScope = [
  ...midtermScope,
  "econometrics-time",
  "econometrics-panel",
  "econometrics-binary",
] as const;

function examPool(id: string, kind: "MIDTERM" | "FINAL") {
  const section = examMaterial[id];
  if (!section || section.cases.length < 10)
    throw new Error(`Missing Econometrics exam cases for ${id}.`);
  const isMidterm = kind === "MIDTERM";
  const prompt = (base: readonly [string, string], en: string, vi: string) =>
    p(`${base[0]}\n\n${en}`, `${base[1]}\n\n${vi}`);
  const auditLabel = isMidterm ? p("Finding", "Dấu hiệu") : p("Action", "Bước");
  const audits = (cards: readonly Pair[]) =>
    cards.flatMap(([first, a], i) =>
      cards.slice(i + 1).map(([second, b], j) => {
        const excluded = new Set([i, i + j + 1]);
        const distractors = cards.filter((_, index) => !excluded.has(index));
        return both(
          prompt(
            p(
              `${auditLabel[0]} A: ${first[0]}\n\n${auditLabel[0]} B: ${second[0]}`,
              `${auditLabel[1]} A: ${first[1]}\n\n${auditLabel[1]} B: ${second[1]}`,
            ),
            isMidterm
              ? "Select the two actions that address these findings, one for each."
              : "Select the two observations that justify these actions, one for each.",
            isMidterm
              ? "Chọn hai bước xử lý, mỗi bước tương ứng với một dấu hiệu."
              : "Chọn hai quan sát, mỗi quan sát giải thích vì sao cần thực hiện một bước.",
          ),
          a,
          b,
          distractors[0]![1],
          distractors[1]![1],
        );
      }),
    );
  const pool = analyticsPool(id, {
    easy: [
      {
        key: "evidence-decision",
        cases: section.cases.map(
          (
            [evidence, conclusion, check, wrongConclusion, wrongCheck],
            i,
            cases,
          ) => {
            const other = cases[(i + 2) % cases.length]!;
            const another = cases[(i + 5) % cases.length]!;
            return isMidterm
              ? one(
                  prompt(
                    evidence,
                    "Which conclusion follows from this evidence?",
                    "Kết luận nào có căn cứ từ dữ liệu trên?",
                  ),
                  conclusion,
                  wrongConclusion,
                  other[3],
                  another[3],
                )
              : one(
                  prompt(
                    evidence,
                    "Which next step addresses the main issue in this analysis?",
                    "Nên làm gì tiếp theo để xử lý vấn đề chính trong phân tích?",
                  ),
                  check,
                  wrongCheck,
                  other[2],
                  another[2],
                );
          },
        ),
      },
    ],
    medium: [],
    hard: [
      {
        key: "analysis-audit",
        cases: audits(
          isMidterm
            ? section.diagnose
            : section.diagnose.map(([finding, action]) => [action, finding]),
        ),
      },
    ],
    // Switching the direction changes the matching task without changing its key.
    match: isMidterm
      ? section.match
      : section.match.map(([left, right]) => [right, left]),
    diagnose: isMidterm
      ? section.diagnose
      : section.diagnose.map(([left, right]) => [right, left]),
  });
  if (isMidterm) return pool;
  return {
    ...pool,
    questions: pool.questions.map((question) =>
      question.kind !== "MATCHING"
        ? question
        : {
            ...question,
            prompt:
              question.difficulty === "HARD"
                ? "Match each diagnostic action to the evidence that would motivate it."
                : "Match each concept to the observation that illustrates it.",
            promptVi:
              question.difficulty === "HARD"
                ? "Ghép từng bước chẩn đoán với dấu hiệu cho thấy cần làm bước đó."
                : "Ghép từng khái niệm với quan sát minh họa cho khái niệm ấy.",
          },
    ),
  };
}

export function econometricsExam(
  kind: "MIDTERM" | "FINAL",
  scope: readonly string[],
) {
  if (kind === "MIDTERM" && scope.join() !== midtermScope.join()) {
    throw new Error(
      "Econometrics I midterm scope must end at regression diagnostics.",
    );
  }
  if (kind === "FINAL" && scope.join() !== finalScope.join()) {
    throw new Error(
      "Econometrics I final scope must include all nine chapters in order.",
    );
  }
  return composeAssessment(
    `econometrics-${kind.toLowerCase()}`,
    scope.map((id) => examPool(id, kind)),
    kind,
  );
}
