import assert from "node:assert/strict";
import { test } from "node:test";
import { crowdDraft } from "./index";

test("the first required reading in each module teaches concepts before its case", () => {
  const plan = [
    [
      1,
      "theory-crowdfunding-models-and-stakeholders",
      "read-the-claim-behind-a-crowd-contribution",
      "Crowdfunding Stakeholders",
    ],
    [
      11,
      "theory-two-sided-platforms-and-intermediation",
      "distinguish-crowdsourcing-funding-and-prediction",
      "Table 11.1",
    ],
    [
      5,
      "theory-debt-equity-and-risk",
      "trace-borrower-and-lender-cash-on-the-same-loan",
      "Figure 5.2",
    ],
    [
      8,
      "theory-governance-accountability-and-control-design",
      "separate-platform-incentives-from-campaign-approval",
      "Mapping Ethical Considerations",
    ],
    [
      3,
      "theory-description-prediction-and-policy-evidence",
      "separate-market-volume-from-campaign-outcomes",
      "Figures 3.1 and 3.2",
    ],
  ] as const;
  assert.equal(crowdDraft.length, plan.length);
  for (const [i, [chapter, key, firstCase, passage]] of plan.entries()) {
    const { lessons } = crowdDraft[i]!;
    const [intro, foundation, applied] = lessons;
    assert.equal(intro.type, "LESSON_INTRODUCTION");
    assert.equal(foundation.key, key);
    assert.equal(foundation.type, "LESSON_TEXT");
    assert(foundation.completionCheck);
    assert.equal(applied.key, firstCase);
    assert(foundation.content.includes(passage));
    const source =
      "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_" +
      chapter +
      ")";
    for (const [body, headings] of [
      [
        foundation.content,
        [
          "Definition and scope",
          "Core mechanism",
          "Advantages and limitations",
          "Textbook reading",
          "Short illustration",
        ],
      ],
      [
        foundation.contentVi,
        [
          "Định nghĩa và phạm vi",
          "Cơ chế chính",
          "Ưu điểm và giới hạn",
          "Đọc giáo trình",
          "Ví dụ ngắn",
        ],
      ],
    ] as const) {
      const positions = headings.map((heading) =>
        body.indexOf("## " + heading),
      );
      assert.equal(positions[0], 0);
      assert(positions.every((p, j) => j === 0 || p > positions[j - 1]!));
      assert(body.includes(source));
      assert(body.indexOf(source) < positions[4]!);
      assert(body.includes("::reading-answer"));
    }
    for (const { lessons: all } of crowdDraft)
      for (const lesson of all)
        for (const body of [lesson.content, lesson.contentVi])
          if (
            lesson.key !== key &&
            !body.includes("## Worked example") &&
            !body.includes("## Ví dụ có lời giải")
          )
            assert(!body.includes(source), lesson.key);
  }
});
