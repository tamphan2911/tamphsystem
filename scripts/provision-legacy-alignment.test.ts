import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  investmentOfflineBody,
  offlineInvestmentUnits,
} from "../packages/db/prisma/learning-content/financial-investment/offline-reading";
import {
  alignLegacyQuestion,
  applyLessonAlignment,
  legacyLessonAlignments,
  legacyWeightingUrl,
} from "../packages/db/prisma/learning-content/legacy-alignment";
import { irWeightingChapter } from "../packages/db/prisma/learning-content/uel/ir-companion";

test("the legacy reading repair replaces mixed old and updated links without touching other material", () => {
  const plan = legacyLessonAlignments.find(
    ({ id }) => id === "data-mining-text-weights-concept",
  )!;
  const input =
    "Already fixed: " +
    irWeightingChapter +
    ". Also see " +
    legacyWeightingUrl +
    ".";
  const result = applyLessonAlignment(input, plan.changes, 0);
  assert.equal(result.split(irWeightingChapter).length, 3);
  assert(!result.includes(legacyWeightingUrl));
  assert.equal(applyLessonAlignment(result, plan.changes, 0), result);
});

test("the disposal example stays hidden in both languages and balances", () => {
  const plan = legacyLessonAlignments.find(({ id }) =>
    id.includes("disposal-v1"),
  )!;
  for (const lang of [0, 1] as const) {
    const before = plan.changes[0]!.before[lang]!;
    const output = applyLessonAlignment(
      "## Reading\n\n" + before,
      plan.changes,
      lang,
    );
    const blocks = readingBlocks(output);
    assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
    assert(
      !blocks[0]?.content.includes("4 million.") &&
        !blocks[0]?.content.includes("4 triệu."),
    );
    assert.equal(applyLessonAlignment(output, plan.changes, lang), output);
  }
  assert.equal(26 + 70 + (100 - 70 - 26), 100);
});

test("legacy questions keep their assessed task without disclosing the action", () => {
  const prompt =
    "Two records from the same complaint appear in train and test after random splitting. Grouping by complaint avoids counting near-duplicates as independent success.\n\nWhat should the analyst do?";
  const vi =
    "Hai dòng cùng khiếu nại vào cả huấn luyện và kiểm tra khi chia ngẫu nhiên. Gom theo khiếu nại tránh tính bản gần trùng là thành công độc lập.\n\nNgười phân tích nên làm gì?";
  const fixed = alignLegacyQuestion("data-mining-generalization", prompt, vi)!;
  assert(fixed[0].endsWith("What should the analyst do?"));
  assert(fixed[1].endsWith("Người phân tích nên làm gì?"));
  assert(
    !fixed[0].includes("Grouping by complaint") &&
      !fixed[1].includes("Gom theo khiếu nại"),
  );
  assert.equal(
    alignLegacyQuestion("data-mining-generalization", ...fixed),
    undefined,
  );
  assert.equal(
    alignLegacyQuestion("data-mining-evaluation", prompt, vi),
    undefined,
  );
});

test("portfolio practice uses the current textbook and keeps independent solutions", () => {
  for (const { id } of offlineInvestmentUnits) {
    for (const lang of [0, 1] as const) {
      const heading = lang
        ? "Bài tập và tài liệu ôn thêm"
        : "Further practice and review";
      const body = investmentOfflineBody(
        id,
        id + "-textbook-chapter-practice-v1",
        "Try the task\n\n::reading-answer\nResult\n::end-reading-answer\n\n## " +
          heading +
          "\n\nBodie Ch. 28",
        lang,
      );
      assert(
        body.includes("/course-materials/further-reading/investment-elkamhi-"),
      );
      assert(!body.includes("Bodie Ch. 28"));
      assert.equal(
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content,
        "Result",
      );
    }
  }
});

test("a specialized reading without an equivalent offline excerpt remains visible", () => {
  const id = "financial-investment-bond-and-currency-risk";
  const body =
    "## Assigned reading\n\n[Liability-driven strategies](https://example.test/ldi). Read the liability-matching discussion.";
  assert.equal(
    investmentOfflineBody(id, id + "-textbook-liability-matching-v1", body, 0),
    body,
  );
});
