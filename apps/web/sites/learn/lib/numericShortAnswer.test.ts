import assert from "node:assert/strict";
import test from "node:test";
import {
  capIncorrectNumericGrade,
  incorrectNumericShortAnswer,
} from "./numericShortAnswer";

const numeric = {
  kind: "SHORT_ANSWER",
  definition: { accepted: ["62", "62.00"] },
} as const;
const question = {
  ...numeric,
  definition: { accepted: [...numeric.definition.accepted] },
};

test("checks the reported result rather than trusting a plausible calculation", () => {
  const wrong =
    "Số điểm còn lại là 72 vì lấy 160 điểm kiếm được trừ đi 98 điểm đã chi.";
  const mismatch = incorrectNumericShortAnswer(question, wrong);
  assert.deepEqual(mismatch, { submitted: "72", maxFraction: 0.5 });
  assert.deepEqual(
    incorrectNumericShortAnswer(question, "160 − 98 = 72"),
    mismatch,
  );
  assert.equal(
    incorrectNumericShortAnswer(question, wrong.replace("là 72", "là 62")),
    null,
  );
  assert.equal(
    incorrectNumericShortAnswer(question, "The remaining balance is +062.00."),
    null,
  );
  const overgrade = {
    id: "q",
    fraction: 1,
    feedback: {
      language: "vi" as const,
      text: "Phép tính dưới đây ra 72 và rất chính xác.",
    },
  };
  const adjusted = capIncorrectNumericGrade(overgrade, mismatch!);
  assert.equal(adjusted.fraction, 0.5);
  assert.deepEqual(adjusted.feedback, {
    language: "vi",
    text: "Kết quả 72 không khớp với giá trị được chấp nhận. Bài làm được tính điểm một phần, nhưng em cần kiểm tra lại phép tính để sửa kết quả cuối cùng.",
  });
  assert.equal(
    capIncorrectNumericGrade({ ...overgrade, fraction: 0.25 }, mismatch!)
      .fraction,
    0.25,
  );
});

test("wrong results without any reasoning receive no partial credit", () => {
  for (const answer of [
    "72",
    "72 credits.",
    "Số điểm còn lại là 72.",
    "The answer is 72 points.",
  ]) {
    const mismatch = incorrectNumericShortAnswer(question, answer);
    assert.deepEqual(mismatch, { submitted: "72", maxFraction: 0 }, answer);
    assert.equal(
      capIncorrectNumericGrade(
        {
          id: "q",
          fraction: 1,
          feedback: {
            language: "en",
            text: "Incorrectly awarded full credit.",
          },
        },
        mismatch!,
      ).fraction,
      0,
    );
  }
});

test("does not infer a wrong result from input values, expressions, or ambiguous keys", () => {
  for (const answer of [
    "The starting balance is 160 and spending is 98.",
    "The answer is 160 - 98.",
    "The result is 72. The final result is 62.\nThe answer is 62.",
    "The result is 62 million.",
    "The answer is 72,000.",
    "The answer is 50 percent.",
  ])
    assert.equal(incorrectNumericShortAnswer(question, answer), null, answer);
  for (const accepted of [
    ["6,5", "6, 5"],
    ["62 credits"],
    ["62", "63"],
    ["62", "sixty-two"],
  ]) {
    assert.equal(
      incorrectNumericShortAnswer(
        { ...question, definition: { accepted } },
        "72",
      ),
      null,
    );
  }
  assert.equal(
    incorrectNumericShortAnswer({ ...question, kind: "ESSAY" }, "72"),
    null,
  );
  assert.equal(
    incorrectNumericShortAnswer(
      { ...question, definition: { accepted: ["6.2"] } },
      "Kết quả là 6,2.",
    ),
    null,
  );
});
