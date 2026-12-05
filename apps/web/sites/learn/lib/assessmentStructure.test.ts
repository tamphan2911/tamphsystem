import assert from "node:assert/strict";
import { test } from "node:test";
import { assessmentPlacement } from "./assessmentStructure";

test("a midterm uses the nearest complete instructional section, not the quiz count", () => {
  const modules = [3, 4, 3].map((length, index) => ({
    id: String(index),
    sessions: [
      ...Array.from({ length }, () => ({ type: "LESSON_TEXT" as const })),
      ...Array.from({ length: index === 0 ? 20 : 1 }, () => ({
        type: "EXERCISE_QUIZ" as const,
      })),
    ],
  }));
  assert.deepEqual(assessmentPlacement(modules), {
    midtermModuleId: "1",
    finalModuleId: "2",
    midtermScope: ["0", "1"],
    midtermPercent: 70,
    midtermAfterSessionId: undefined,
  });
});

test("a single-section course can place its midterm within the section", () => {
  const plan = assessmentPlacement([
    {
      id: "only",
      sessions: Array.from({ length: 10 }, (_, i) => ({
        id: `lesson-${i + 1}`,
        type: "LESSON_TEXT" as const,
      })),
    },
  ]);
  assert.equal(plan?.midtermAfterSessionId, "lesson-7");
  assert.equal(plan.midtermPercent, 70);
  assert.equal(assessmentPlacement([{ id: "draft", sessions: [] }]), null);
});
