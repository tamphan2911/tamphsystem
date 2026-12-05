import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { chapters } from "../python-finance";
import { appliedChecks } from "./checks";
import { modulePlans } from "./index";

test("every syllabus chapter has a unique, ordered learning plan with valid resources", () => {
  assert.equal(modulePlans.length, chapters.length);
  assert(new Set(modulePlans.map(({ lessons }) => lessons.length)).size > 1);
  const keys = new Set<string>();
  for (const { key, lessons } of modulePlans) {
    assert.deepEqual(
      lessons.filter((lesson) => typeof lesson === "string").sort(),
      ["exercise", "lab", "overview"],
    );
    assert.equal(lessons.at(-1), "exercise");
    for (const lesson of lessons) {
      if (typeof lesson === "string") continue;
      const id = `${key}-${lesson.key}`;
      assert(!keys.has(id), id);
      keys.add(id);
      assert(lesson.content?.trim(), `Missing content for ${id}`);
      if (lesson.type === "EXERCISE_CODING") {
        assert(lesson.initialCode?.trim() && lesson.expectedOutput?.trim(), id);
      }
      if (lesson.type === "LESSON_VIDEO") {
        assert(lesson.videoUrl && /^https:\/\//.test(lesson.videoUrl), id);
      }
      const assets = [
        lesson.resourceUrl,
        ...Array.from(
          lesson.content.matchAll(/\((\/course-materials\/[^)]+)\)/g),
          (m) => m[1],
        ),
      ];
      for (const asset of assets) {
        if (asset?.startsWith("/course-materials/")) {
          assert(existsSync(resolve("apps/web/public", asset.slice(1))), asset);
        }
      }
    }
  }
});

test("each module has at least three fresh questions in each applied assessment slot", () => {
  assert.equal(appliedChecks.length, modulePlans.length);
  for (const bank of appliedChecks) {
    assert.equal(new Set(bank.map(({ prompt }) => prompt)).size, bank.length);
    assert(
      bank.filter(
        ({ kind, difficulty }) =>
          kind === "SINGLE_CHOICE" && difficulty === "MEDIUM",
      ).length >= 3,
    );
    assert(
      bank.filter(
        ({ kind, difficulty }) =>
          kind === "SHORT_ANSWER" && difficulty === "HARD",
      ).length >= 3,
    );
    for (const { definition, kind } of bank) {
      if (kind === "SHORT_ANSWER")
        assert(definition.accepted?.every((answer) => answer.trim()));
      else assert(definition.options?.[definition.correct?.[0] ?? -1]);
    }
  }
});
