import { sectionReview } from "../econometrics/review-tools";
import type { ExamCase } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";

export function bisReview(
  id: string,
  scenarios: readonly ExamCase[],
  match: readonly Pair[],
  diagnose: readonly Pair[],
) {
  if (scenarios.length < 10 || match.length < 6 || diagnose.length < 6)
    throw new Error(`Not enough distinct evidence for ${id}.`);
  const choices = scenarios.map(
    ([context, supported, next, wrong, wrongNext], i) => {
      const other = scenarios[(i + 3) % scenarios.length]!;
      const third = scenarios[(i + 6) % scenarios.length]!;
      return {
        interpret: one(
          p(
            `${context[0]} Which conclusion follows?`,
            `${context[1]} Kết luận nào có căn cứ?`,
          ),
          supported,
          wrong,
          other[3],
          third[3],
        ),
        improve: one(
          p(
            `${context[0]} What should the analyst do next?`,
            `${context[1]} Nhà phân tích nên làm gì tiếp theo?`,
          ),
          next,
          wrongNext,
          other[4],
          third[4],
        ),
        medium: [
          both(
            p(
              `${context[0]} Choose the supported interpretation and a suitable action.`,
              `${context[1]} Chọn cách hiểu có căn cứ và bước xử lý phù hợp.`,
            ),
            supported,
            next,
            wrong,
            wrongNext,
          ),
          both(
            p(
              `${context[0]} Choose two statements that should be rejected.`,
              `${context[1]} Chọn hai nhận định cần bác bỏ.`,
            ),
            wrong,
            wrongNext,
            supported,
            next,
          ),
        ],
      };
    },
  );
  const correctionCases = diagnose.flatMap(([first, a], i) =>
    diagnose.slice(i + 1).map(([second, b], j) => {
      const others = diagnose.filter(
        (_, index) => index !== i && index !== i + j + 1,
      );
      return both(
        p(
          `${first[0]} ${second[0]} Choose the two corrections, one for each problem.`,
          `${first[1]} ${second[1]} Chọn hai cách sửa, mỗi cách cho một vấn đề.`,
        ),
        a,
        b,
        others[0]![1],
        others[1]![1],
      );
    }),
  );
  const auditCases = scenarios.map(
    ([context, supported, next, wrong, wrongNext]) =>
      both(
        p(
          `${context[0]} A report argues: “${wrong[0]}” Choose the better interpretation and a step to substantiate it.`,
          `${context[1]} Báo cáo nhận định: “${wrong[1]}” Chọn cách hiểu hợp lý hơn và bước giúp kiểm chứng.`,
        ),
        supported,
        next,
        wrong,
        wrongNext,
      ),
  );
  return sectionReview(
    analyticsPool(id, {
      easy: [
        { key: "interpret", cases: choices.map(({ interpret }) => interpret) },
        { key: "improve", cases: choices.map(({ improve }) => improve) },
      ],
      medium: [
        { key: "apply", cases: choices.flatMap(({ medium }) => medium) },
      ],
      hard: [
        { key: "dual-diagnosis", cases: correctionCases },
        { key: "audit", cases: auditCases },
      ],
      match,
      diagnose,
    }),
  );
}
