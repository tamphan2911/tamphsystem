import assert from "node:assert/strict";
import test from "node:test";
import {
  continuousPlayedRange,
  hasMediaLessonNotes,
  mergePlayedRanges,
  nextRequirement,
  parseCodingTests,
  passesCodingTests,
  permitsPlaybackCompletion,
  playbackFraction,
  playbackThreshold,
  readCodingTests,
  readCompletionCheck,
  readPlayback,
  sessionCodingTests,
  selfCheckFeedback,
} from "./completionRules";

test("quick checks return the saved choice and explanation for both outcomes", () => {
  const check = {
    prompt: "Which row?",
    options: ["A", "B"],
    correct: 1,
    explanation: "B has a confirmed zero.",
    explanationVi: "Dòng B ghi nhận giá trị 0.",
  };
  assert.deepEqual(selfCheckFeedback(check, 0), {
    answer: 0,
    passed: false,
    correct: 1,
    explanation: check.explanation,
    explanationVi: check.explanationVi,
  });
  assert.equal(selfCheckFeedback(check, 1)?.passed, true);
  for (const value of [null, -1, 2, 0.5])
    assert.equal(selfCheckFeedback(check, value), undefined);
});

test("a media transcript check does not remove the playback completion path", () => {
  const available = {
    type: "LESSON_VIDEO",
    hasCheck: true,
    hasCodingTests: false,
    hasMedia: true,
    hasTranscript: true,
  } as const;
  const requirement = nextRequirement(available);
  assert.equal(requirement, "check");
  assert.ok(permitsPlaybackCompletion(available.type, requirement));
  assert.ok(permitsPlaybackCompletion("LESSON_AUDIO", "media"));
  assert.equal(permitsPlaybackCompletion("LESSON_VIDEO", "timer"), false);
  assert.equal(permitsPlaybackCompletion("LESSON_TEXT", "check"), false);
});

test("a media lesson can use an explicitly enabled notes check without a transcript", () => {
  const media = {
    type: "LESSON_VIDEO",
    content: null,
    contentVi: "Phần lý thuyết",
  } as const;
  const check = readCompletionCheck({
    prompt: "Which one?",
    options: ["A", "B"],
    correct: 0,
    source: "lesson-notes",
  });
  assert.equal(check?.source, "lesson-notes");
  assert.ok(hasMediaLessonNotes(media, check));
  assert.equal(
    hasMediaLessonNotes({ ...media, contentVi: "  " }, check),
    false,
  );
  assert.equal(
    hasMediaLessonNotes({ ...media, type: "LESSON_TEXT" }, check),
    false,
  );
  assert.equal(
    hasMediaLessonNotes(media, { ...check!, source: undefined }),
    false,
  );
  const input = {
    type: media.type,
    hasCheck: true,
    hasMedia: true,
    hasCodingTests: false,
    hasTranscript: false,
  };
  assert.equal(nextRequirement(input), "media");
  assert.equal(
    nextRequirement({ ...input, hasLessonNotes: true, hasCheck: false }),
    "media",
  );
  const mode = nextRequirement({ ...input, hasLessonNotes: true });
  assert.equal(mode, "check");
  assert.ok(permitsPlaybackCompletion(media.type, mode));
});

test("position and repeated playback do not earn extra coverage", () => {
  const progress = {
    duration: 100,
    position: 99,
    ranges: mergePlayedRanges(
      [
        [0, 25],
        [5, 30],
        [80, 90],
      ],
      100,
    ),
  };
  assert.deepEqual(progress.ranges, [
    [0, 30],
    [80, 90],
  ]);
  assert.equal(playbackFraction(progress), 0.4);
  assert.equal(
    playbackFraction({
      ...progress,
      ranges: [
        [0, 30],
        [30, 80],
        [80, 90],
      ],
    }),
    playbackThreshold,
  );
  assert.equal(
    readPlayback({ ...progress, source: "x", position: 999 })?.position,
    100,
  );
  assert.equal(
    readPlayback({ ...progress, source: "x", ranges: [[-1, 25]] }),
    null,
  );
});

test("embedded playback detects discontinuities and permits faster playback", () => {
  assert.deepEqual(continuousPlayedRange(18, 20, 1.02, 2), [18, 20]);
  assert.equal(continuousPlayedRange(18, 78, 1.02, 1), null);
  assert.equal(continuousPlayedRange(18, 5, 1.02, 1), null);
  assert.equal(continuousPlayedRange(18, 22, 4.2, 1), null);
});

test("a bilingual self-check uses the same option index in both languages", () => {
  const check = {
    prompt: "Is it true?",
    options: ["Yes", "No"],
    correct: 0,
    promptVi: "Có đúng không?",
    optionsVi: ["Có", "Không"],
  };
  assert.deepEqual(readCompletionCheck(check), check);
  assert.equal(readCompletionCheck({ ...check, correct: 2 }), null);
  assert.equal(
    readCompletionCheck({ ...check, optionsVi: ["Có", "Không", "Chưa biết"] })
      ?.optionsVi,
    undefined,
  );
});

test("coding completion requires every expected result and no execution error", () => {
  const cases = [
    { input: "2", expectedOutput: "first\nsecond\n" },
    { input: "5", expectedOutput: "third" },
  ];
  assert.equal(passesCodingTests(cases, ["first\r\nsecond", "third"]), true);
  assert.equal(passesCodingTests(cases, ["first\nsecond", null]), false);
  assert.equal(passesCodingTests(cases, ["first\nsecond", "Third"]), false);
  assert.equal(passesCodingTests(cases, ["first\nsecond"]), false);
  assert.equal(passesCodingTests([], []), false);
  assert.deepEqual(parseCodingTests([{ input: 42, expectedOutput: "42" }]), []);
  assert.deepEqual(readCodingTests(null, "42\n"), [
    { input: "", expectedOutput: "42\n" },
  ]);
});

test("embedded code checks stay separate from legacy coding outputs and ungraded sessions", () => {
  const tests = [{ input: "", expectedOutput: "104" }];
  for (const type of [
    "LESSON_TEXT",
    "LESSON_WORKSHOP",
    "LESSON_INTERACTIVE",
    "LESSON_VIDEO",
  ] as const)
    assert.deepEqual(
      sessionCodingTests({
        type,
        completionTests: tests,
        expectedOutput: null,
      }),
      tests,
    );
  for (const type of ["LESSON_INTRODUCTION", "LESSON_EXPLORATION"] as const)
    assert.deepEqual(
      sessionCodingTests({
        type,
        completionTests: tests,
        expectedOutput: "104",
      }),
      [],
    );
  assert.deepEqual(
    sessionCodingTests({
      type: "LESSON_TEXT",
      completionTests: null,
      expectedOutput: "104",
    }),
    [],
  );
  assert.deepEqual(
    sessionCodingTests({
      type: "EXERCISE_CODING",
      completionTests: null,
      expectedOutput: "104",
    }),
    tests,
  );
});
