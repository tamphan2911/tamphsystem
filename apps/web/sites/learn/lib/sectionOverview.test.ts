import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "./readingBlocks";
import {
  openingOrientation,
  sectionOverview,
  type OutlineSession,
} from "./sectionOverview";

const item = (
  id: string,
  type: string,
  assessmentKind: string | null = null,
): OutlineSession => ({ id, type, title: id, titleVi: null, assessmentKind });

test("the first teaching session and the dedicated opening use the live module order", () => {
  const sessions = [
    item("claim", "LESSON_TEXT"),
    item("intro", "LESSON_INTRODUCTION"),
    item("definition", "LESSON_TEXT"),
    item("another", "LESSON_TEXT"),
    item("apply", "EXERCISE_CODING"),
    item("explore", "LESSON_EXPLORATION"),
    item("review", "EXERCISE_QUIZ", "SECTION_REVIEW"),
    item("midterm", "EXERCISE_QUIZ", "MIDTERM"),
  ];
  const first = sectionOverview(sessions, "claim")!;
  assert.equal(first.introduction?.id, "intro");
  assert.deepEqual(
    first.foundations.map(({ id }) => id),
    ["definition", "another"],
  );
  assert.equal(first.practice[0]?.id, "apply");
  assert.equal(first.optional[0]?.id, "explore");
  assert.deepEqual(
    first.review.map(({ id }) => id),
    ["review"],
  );
  assert.equal(sectionOverview(sessions, "intro")?.introduction, undefined);
  assert.equal(sectionOverview(sessions, "definition"), null);
  assert.equal(sectionOverview(sessions, "review"), null);
  assert(
    sectionOverview(
      sessions.filter(({ id }) => id !== "intro"),
      "claim",
    ),
  );
});

test("authored outcomes move into the overview without exposing exercises or code", () => {
  const input = [
    "## Before you start",
    "",
    "Use an existing notebook.",
    "",
    "## Learning objectives",
    "",
    "- Explain why the split must use time.",
    "",
    "## Example",
    "",
    "```text",
    "## Learning objectives",
    "Leave this alone.",
    "```",
    "",
    "::reading-answer",
    "",
    "## Learning objectives",
    "",
    "Private practice explanation.",
    "",
    "::end-reading-answer",
  ].join("\n");
  const { highlights, body } = openingOrientation(input);
  assert.deepEqual(
    highlights.map(({ heading }) => heading),
    ["Learning objectives", "Before you start"],
  );
  assert(!body?.includes("existing notebook"));
  assert(body?.includes("Leave this alone."));
  assert(
    readingBlocks(body).some(
      ({ kind, content }) =>
        kind === "answer" && content.includes("Private practice explanation."),
    ),
  );
});

test("legacy scope, an inline prerequisite and assigned downloads stay near the top", () => {
  const input =
    "**Prerequisites:** Basic Python.\n\n## Scope\n\nKernel and package choice.\n\n## Read offline\n\n[Chapter PDF](/course-materials/further-reading/example.pdf)\n\n## Theory\n\nActual lesson body.";
  const result = openingOrientation(input);
  assert.deepEqual(
    result.highlights.map(({ heading }) => heading),
    ["Scope", "Prerequisites", "Read offline"],
  );
  assert.equal(result.body, "## Theory\n\nActual lesson body.");
});
