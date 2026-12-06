import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLab, studioBlock, studiocurricula } from "./index";
import { studioNumber } from "./model";

test("every studio has distinct localized material, real numeric scenarios, and aligned checks", () => {
  const ids = new Set<string>();
  const titles = new Set<string>();
  const totals = {
    finance: 156,
    science: 160,
    macro: 152,
    micro: 157,
    research: 161,
  };
  const baseline = {
    finance: 111,
    science: 25,
    macro: 104,
    micro: 127,
    research: 104,
  };
  for (const [key, sections] of Object.entries(studiocurricula)) {
    const course = key as keyof typeof totals;
    let newSessions = 0;
    for (const section of sections) {
      for (const studio of section) {
        assert.ok(!ids.has(studio.id));
        ids.add(studio.id);
        const block = studioBlock(studio);
        newSessions += block.length;
        const lab = studyLab(studio.id)!;
        assert.equal(lab.scenarios.length, 3);
        assert.equal(
          new Set(lab.scenarios.map(({ label }) => label[0])).size,
          3,
        );
        assert.ok(lab.scenarios.every(({ value }) => Number.isFinite(value)));
        for (const lesson of block) {
          assert.notEqual(lesson.title, lesson.titleVi);
          assert.notEqual(lesson.content, lesson.contentVi);
          assert.ok(lesson.estimatedMinutes >= 6);
          assert.ok(!titles.has(lesson.title));
          titles.add(lesson.title);
          if (lesson.completionCheck) {
            const check = lesson.completionCheck;
            assert.equal(new Set(check.options).size, 3);
            assert.equal(new Set(check.optionsVi).size, 3);
            assert.ok(check.correct >= 0 && check.correct < 3);
          }
          if (lesson.type === "LESSON_VIDEO") {
            assert.match(lesson.videoUrl ?? "", /[?]v=[a-zA-Z0-9_-]{11}$/);
            assert.match(lesson.contentVi, /Video tiếng Anh/);
          }
          if (lesson.type === "LESSON_INTERACTIVE") {
            assert.ok(lesson.content.includes(`::study-lab ${studio.id}`));
            assert.ok(lesson.contentVi.includes(`::study-lab ${studio.id}`));
            assert.equal(
              lesson.completionCheck!.correct,
              Math.sign(lab.scenarios[1]!.value - lab.scenarios[0]!.value) + 1,
            );
          }
          if (lesson.type === "LESSON_WORKSHOP")
            assert.equal(
              lesson.completionCheck!.optionsVi[
                lesson.completionCheck!.correct
              ],
              studioNumber(lab.scenarios[2]!.value, 1),
            );
          if (lesson.type === "EXERCISE_CODING") {
            assert.ok(course === "finance" || course === "science");
            assert.equal(lesson.completionTests?.length, 3);
            assert.ok(lesson.initialCode?.includes("input().split()"));
          }
        }
      }
    }
    assert.ok(baseline[course] + newSessions >= totals[course]);
  }
  assert.equal(studyLab("constructor"), undefined);
});
