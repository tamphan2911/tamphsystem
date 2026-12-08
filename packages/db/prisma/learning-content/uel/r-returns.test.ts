import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { buildUelCourse } from "./index";
import { financeRModules } from "./finance-r";
import { results } from "./r-returns-examples";
import {
  rReturnsChecks,
  rReturnsExplorations,
  rReturnsModuleId,
} from "./r-returns-section";

test("Data Structures and Returns keeps existing lesson identities and adds aligned bilingual practice", () => {
  const old = buildUelCourse("financial-software-r", financeRModules, {
    legacy: true,
  }).modules.find(({ id }) => id === rReturnsModuleId)!;
  const next = buildUelCourse(
    "financial-software-r",
    financeRModules,
  ).modules.find(({ id }) => id === rReturnsModuleId)!;
  assert.deepEqual(
    next.sessions
      .filter(({ type }) => type !== "LESSON_EXPLORATION")
      .map(({ key }) => key),
    old.sessions.map(({ key }) => key),
  );
  assert.equal(next.sessions[0]!.type, "LESSON_INTRODUCTION");
  for (const { anchor, session } of rReturnsExplorations) {
    const index = next.sessions.findIndex(({ key }) => key === anchor);
    assert(index >= 0);
    assert.equal(next.sessions[index + 1]?.key, session.key);
  }
  for (const session of next.sessions) {
    const rBlocks = (body: string) =>
      [...body.matchAll(/^\x60{3}r\n([\s\S]*?)^\x60{3}$/gm)].map(
        (match) => match[1],
      );
    assert.deepEqual(rBlocks(session.content), rBlocks(session.contentVi));
    if (session.type === "LESSON_TEXT") {
      assert.equal(
        readingBlocks(session.content).filter(({ kind }) => kind === "answer")
          .length,
        1,
      );
      assert.equal(
        readingBlocks(session.contentVi).filter(({ kind }) => kind === "answer")
          .length,
        1,
      );
    }
    if (session.key in rReturnsChecks) {
      const check = rReturnsChecks[session.key as keyof typeof rReturnsChecks];
      assert("completionTests" in session);
      assert.deepEqual(session.completionTests, [
        { input: "", expectedOutput: check.expected },
      ]);
      assert(!session.content.includes(check.solution));
      assert(!session.contentVi.includes(check.solution));
    }
  }
});

test(
  "R examples and quick checks print the verified console values",
  {
    skip:
      !!spawnSync("Rscript", ["--version"]).error && "Rscript is not installed",
  },
  () => {
    function run(code: string) {
      return execFileSync("Rscript", ["--vanilla", "-e", code], {
        encoding: "utf8",
      })
        .trim()
        .replace(/ +\n/g, "\n");
    }
    for (const [key, { code, output }] of Object.entries(results))
      assert.equal(run(code), output, key);
    for (const [key, { solution, expected }] of Object.entries(rReturnsChecks))
      assert.equal(run(solution), expected, key);
    assert.equal(
      run(rReturnsExplorations[0]!.session.initialCode),
      "8 12\n-2 -3",
    );
  },
);
