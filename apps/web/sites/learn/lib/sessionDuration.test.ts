import assert from "node:assert/strict";
import { test } from "node:test";
import { sessionDuration } from "./sessionDuration";

test("shows an estimate in both languages and prefers the authored estimate", () => {
  const session = {
    type: "LESSON_TEXT" as const,
    content: "Short reading.",
    estimatedMinutes: null,
  };
  assert.equal(sessionDuration(session, "en").label, "About 3 min");
  assert.equal(sessionDuration(session, "vi").label, "Khoảng 3 phút");
  assert.deepEqual(
    sessionDuration({ ...session, estimatedMinutes: 75 }, "vi"),
    {
      dateTime: "PT4500S",
      seconds: 4500,
      label: "Khoảng 1 giờ 15 phút",
    },
  );
});

test("a timed exercise shows its configured limit, including seconds", () => {
  assert.deepEqual(
    sessionDuration(
      {
        type: "EXERCISE_QUIZ",
        estimatedMinutes: 30,
        learnExercise: { seconds: 735 },
      },
      "en",
    ),
    {
      dateTime: "PT735S",
      seconds: 735,
      label: "12 min 15 sec limit",
    },
  );
});
