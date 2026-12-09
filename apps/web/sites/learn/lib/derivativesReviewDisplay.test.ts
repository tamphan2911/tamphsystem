import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { derivativesReviewDisplay } from "./derivativesReviewDisplay";
import type { PublicQuestion } from "./exerciseRules";

const en: PublicQuestion = {
  id: "example",
  kind: "MULTIPLE_CHOICE",
  difficulty: "MEDIUM",
  points: 2,
  prompt:
    "Long call profit at expiry. Synthetic data. Select the two cases with the largest value of Long call profit per unit.",
  options: [
    "Spot at expiry = 487; Strike = 198; Premium = 13",
    "Spot at expiry = 507; Strike = 203; Premium = 9",
  ],
  left: [],
  right: [],
};
const vi: PublicQuestion = {
  ...en,
  prompt:
    "Lợi nhuận quyền mua bên mua lúc đáo hạn. Dữ liệu mô phỏng. Chọn hai trường hợp có kết quả lớn nhất.",
  options: [
    "Giá lúc đáo hạn = 487; Giá thực hiện = 198; Phí quyền = 13",
    "Giá lúc đáo hạn = 507; Giá thực hiện = 203; Phí quyền = 9",
  ],
};

test("shows the payoff formula and tuple order in the live review without rewriting the attempt", () => {
  const before = JSON.stringify([en, vi]);
  for (const [question, order] of [
    [en, "Spot at expiry / strike / premium"],
    [vi, "Giá tài sản khi đáo hạn / giá thực hiện / phí quyền chọn"],
  ] as const) {
    const display = derivativesReviewDisplay(question);
    assert(display.prompt.includes(order));
    const equation = /\$\$([^$]+)\$\$/.exec(display.prompt)?.[1];
    assert(equation, "No math expression in the prompt");
    assert.match(
      katex.renderToString(equation, { throwOnError: true }),
      /<msub>/,
    );
    assert.deepEqual(display.options, ["487 / 198 / 13", "507 / 203 / 9"]);
    assert.equal(display.id, question.id);
    assert.equal(display.points, question.points);
    assert.equal(derivativesReviewDisplay(display), display);
  }
  assert.equal(JSON.stringify([en, vi]), before);
});

test("keeps matching keys and leaves unrelated or instructor-authored choices alone", () => {
  const matching: PublicQuestion = {
    ...en,
    kind: "MATCHING",
    options: [],
    left: en.options,
    right: [{ id: "0", text: "276" }],
  };
  const display = derivativesReviewDisplay(matching);
  assert.strictEqual(display.left, matching.left);
  assert.strictEqual(display.right, matching.right);
  assert.match(display.prompt, /\\max/);
  const other = {
    ...en,
    prompt: "Other payoff question",
    options: ["1 2 3", "4 5 6"],
  };
  const custom = {
    ...en,
    options: ["Strike = 198; Premium = 13; Spot at expiry = 487"],
  };
  assert.strictEqual(derivativesReviewDisplay(other), other);
  assert.strictEqual(derivativesReviewDisplay(custom), custom);
});
