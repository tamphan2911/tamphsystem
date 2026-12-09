import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import {
  nextRequirement,
  readCompletionCheck,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { mediaReview, reviewVideo } from "./media-review";

function output(program: string) {
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", program], {
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  return run.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("all seven video exercises execute and the four MIT transcript checks agree with Python", () => {
  const choices: Record<string, string> = {
    nykOeWgQcHM: "150, then 150",
    "0jljZRnHwOI": "2, then 3",
    MjbuarJ7SE0: "10, then 490",
    "9H6muyZjms0": "150 0",
  };
  const keys = Object.keys(mediaReview) as (keyof typeof mediaReview)[];
  assert.equal(keys.length, 7);
  for (const key of keys) {
    const plan = mediaReview[key];
    const next = reviewVideo(key);
    for (const content of [next.content, next.contentVi]) {
      assert.ok(content.includes(plan.code));
      assert.match(
        content,
        /https:\/\/(cs50\.harvard\.edu|www\.youtube\.com)\//,
      );
    }
    assert.equal(output(plan.code), plan.output);
    if ("alternate" in plan) {
      const { from, to, output: expected } = plan.alternate;
      assert.ok(plan.code.includes(from));
      assert.equal(output(plan.code.replace(from, to)), expected);
    }
    if ("transcript" in plan) {
      assert.match(next.transcriptUrl!, /ocw\.mit\.edu\/.+\.pdf$/);
      const check = readCompletionCheck(next.completionCheck);
      assert.ok(check);
      assert.equal(check.options[check.correct], choices[key]);
      assert.equal(
        nextRequirement({
          type: "LESSON_VIDEO",
          hasCheck: true,
          hasCodingTests: false,
          hasMedia: true,
          hasTranscript: true,
        }),
        "check",
      );
    } else {
      assert.equal(next.transcriptUrl, undefined);
      assert.equal(next.completionCheck, undefined);
    }
  }
});
