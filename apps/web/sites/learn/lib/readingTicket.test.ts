import assert from "node:assert/strict";
import test from "node:test";
import { nextRequirement, requiredReadingSeconds } from "./completionRules";
import { canQualifyReading, openReadingTicket } from "./readingTicket";

test("Next distinguishes reading, self-checks, and assessed or playback sessions", () => {
  const empty = {
    hasCheck: false,
    hasCodingTests: false,
    hasMedia: false,
    hasTranscript: false,
  };
  assert.equal(nextRequirement({ ...empty, type: "LESSON_TEXT" }), "timer");
  assert.equal(
    nextRequirement({ ...empty, type: "LESSON_WORKSHOP", hasCheck: true }),
    "check",
  );
  assert.equal(
    nextRequirement({ ...empty, type: "LESSON_TEXT", hasCodingTests: true }),
    "coding",
  );
  assert.equal(
    nextRequirement({ ...empty, type: "EXERCISE_CODING" }),
    "coding",
  );
  assert.equal(
    nextRequirement({ ...empty, type: "EXERCISE_QUIZ" }),
    "assessment",
  );
  assert.equal(nextRequirement({ ...empty, type: "PROJECT" }), "assessment");
  assert.equal(
    nextRequirement({ ...empty, type: "LESSON_VIDEO", hasMedia: true }),
    "media",
  );
  assert.equal(
    nextRequirement({
      ...empty,
      type: "LESSON_VIDEO",
      hasMedia: true,
      hasTranscript: true,
      hasCheck: true,
    }),
    "check",
  );
  assert.equal(requiredReadingSeconds(9 * 60), 270);
});

test("reading qualification requires elapsed time and a valid ticket for this user and session", () => {
  const scope = ["learner-1", "lesson-1"];
  const start = Date.parse("2026-12-08T10:00:00Z");
  const token = openReadingTicket("test", scope, start);
  assert.notEqual(token, openReadingTicket("test", scope, start));
  assert(!canQualifyReading("test", scope, token, start + 29999, 30, 30));
  assert(!canQualifyReading("test", scope, token, start + 100000, 29, 30));
  assert(
    !canQualifyReading(
      "test",
      ["learner-1", "lesson-2"],
      token,
      start + 60000,
      30,
      30,
    ),
  );
  assert(!canQualifyReading("test", scope, token + ".", start + 60000, 30, 30));
  assert(canQualifyReading("test", scope, token, start + 60000, 30, 30));
});
