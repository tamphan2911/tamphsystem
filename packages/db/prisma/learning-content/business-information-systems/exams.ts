import { composeAssessment } from "../assessment-banks";
import { pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { coreExam, type ExamEvidence } from "./exam-core";
import { financeExam } from "./exam-finance";
import { fulfillmentExam } from "./exam-fulfillment";
import { orderExam } from "./exam-orders";
import { bisCourseId } from "./model";

export const bisScope = [
  "organization",
  "enterprise",
  "accounting",
  "procurement",
  "payables",
  "sales",
  "fulfillment",
  "integration",
] as const;
export const bisMidtermScope = bisScope.slice(0, 6);
const material: Record<(typeof bisScope)[number], ExamEvidence> = {
  ...coreExam,
  ...financeExam,
  ...orderExam,
  ...fulfillmentExam,
};

function inverse(cards: readonly Pair[]): Pair[] {
  return cards.map(([a, b]) => [b, a]);
}

function combinedDecisions(cards: readonly Pair[], final: boolean) {
  return cards.flatMap(([first, a], i) =>
    cards.slice(i + 1).map(([second, b], j) => {
      const other = cards.filter((_, k) => k !== i && k !== i + j + 1);
      return both(
        final
          ? p(
              `Check A: ${first[0]} Check B: ${second[0]} Choose the two observations that warrant these checks.`,
              `Kiểm tra A: ${first[1]} Kiểm tra B: ${second[1]} Chọn hai quan sát cho thấy cần thực hiện các bước này.`,
            )
          : p(
              `Finding A: ${first[0]} Finding B: ${second[0]} Choose one suitable action for each finding.`,
              `Phát hiện A: ${first[1]} Phát hiện B: ${second[1]} Chọn một cách xử lý phù hợp cho mỗi phát hiện.`,
            ),
        a,
        b,
        other[0]![1],
        other[1]![1],
      );
    }),
  );
}

function pool(key: (typeof bisScope)[number], final: boolean) {
  const { decisions, meanings, fixes } = material[key];
  if (decisions.length < 10 || meanings.length < 6 || fixes.length < 6)
    throw new Error(`Insufficient independent exam evidence for ${key}.`);
  const findings = pairs(fixes);
  const conceptPairs = pairs(meanings);
  // Use fresh single-choice tasks when the final revisits sections from the midterm.
  const revisit = final && bisMidtermScope.includes(key);
  const followUp = [...findings, ...conceptPairs].map(
    ([evidence, answer], index) => {
      const family = index < findings.length ? findings : conceptPairs;
      const i = family === findings ? index : index - findings.length;
      const [en, vi] =
        family === findings
          ? p(
              "Which action addresses this finding?",
              "Bước nào xử lý đúng phát hiện này?",
            )
          : p(
              "Which term fits this evidence?",
              "Thuật ngữ nào phù hợp với chứng cứ này?",
            );
      return one(
        p(`${evidence[0]} ${en}`, `${evidence[1]} ${vi}`),
        answer,
        ...[1, 2, 4].map((offset) => family[(i + offset) % family.length]![1]),
      );
    },
  );
  const bank = analyticsPool(`${bisCourseId}-${key}`, {
    easy: [
      {
        key: revisit ? "follow-up" : "transfer",
        cases: revisit ? followUp : decisions,
      },
    ],
    medium: [],
    hard: [
      {
        key: "diagnostic-decisions",
        cases: combinedDecisions(final ? inverse(findings) : findings, final),
      },
    ],
    match: final ? inverse(conceptPairs) : conceptPairs,
    diagnose: final ? inverse(findings) : findings,
  });
  if (!final) return bank;
  return {
    ...bank,
    questions: bank.questions.map((q) =>
      q.kind !== "MATCHING"
        ? q
        : {
            ...q,
            prompt:
              q.difficulty === "HARD"
                ? "Match each verification action to the problem that warrants it."
                : "Match each concept to the business evidence that illustrates it.",
            promptVi:
              q.difficulty === "HARD"
                ? "Ghép từng bước xác minh với vấn đề cho thấy cần làm bước đó."
                : "Ghép từng khái niệm với chứng cứ nghiệp vụ minh họa cho khái niệm đó.",
          },
    ),
  };
}

export function bisExam(kind: "MIDTERM" | "FINAL") {
  const final = kind === "FINAL";
  const scope = final ? bisScope : bisMidtermScope;
  return composeAssessment(
    `${bisCourseId}-${kind.toLowerCase()}`,
    scope.map((key) => pool(key, final)),
    kind,
  );
}
