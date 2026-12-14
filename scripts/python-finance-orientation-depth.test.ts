import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  financeOrientationDepth,
  financeOrientationNotebookPath,
} from "../packages/db/prisma/learning-content/uel/python-finance-orientation-depth";

test("the EN/VI fee notebooks run and the solution stays in its own disclosure", () => {
  for (const solution of [false, true]) {
    const pair = ([0, 1] as const).map((lang) => {
      const body = financeOrientationDepth(lang);
      const path = financeOrientationNotebookPath(lang, solution);
      const blocks = readingBlocks(body).filter(({ content }) => content.includes(path));
      assert.deepEqual(blocks.map(({ kind }) => kind), [solution ? "answer" : "text"]);
      const guide = body.match(/\/course-materials[^ )]+\.pdf/)?.[0];
      assert.ok(guide);
      assert.equal(readFileSync("apps/web/public" + guide).subarray(0, 5).toString(), "%PDF-");
      const { cells } = JSON.parse(readFileSync("apps/web/public" + path, "utf8")) as {
        cells: { cell_type: string; source: string[] }[];
      };
      const snippets = cells.filter((cell) => cell.cell_type === "code");
      assert.equal(snippets.length, 2);
      const code = snippets.map((cell) => cell.source.join("")).join("\n\n");
      const run = spawnSync("python", ["-c", code], { encoding: "utf8" });
      assert.equal(run.status, 0, run.stderr);
      assert.equal(run.stdout.trim(), solution ? "500000, 0, 1000, 499000" : "500000, 1000, 1000, 498000");
      return { code, instructions: cells[0].source.join("") };
    });
    assert.equal(pair[0].code, pair[1].code);
    assert.notEqual(pair[0].instructions, pair[1].instructions);
  }
});
