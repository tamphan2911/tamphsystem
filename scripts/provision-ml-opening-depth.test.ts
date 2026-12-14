import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  mlOpeningBody,
  mlOpeningDepth,
  mlOpeningNotebookPath,
  mlOpeningPracticeCode,
  type MlSectionKey,
} from "../packages/db/prisma/learning-content/uel/ml-section-opening-depth";

test("eight model openings link exact textbook pages, localized worksheets and executable notebooks", () => {
  const keys = Object.keys(mlOpeningDepth) as MlSectionKey[];
  assert.equal(keys.length, 8);
  for (const key of keys) {
    for (const mode of [false, true]) {
      const languagePair = [];
      const notes = [];
      for (const lang of [0, 1] as const) {
        const body = mlOpeningBody(key, lang);
        const blocks = readingBlocks(body);
        const path = mlOpeningNotebookPath(key, lang, mode);
        const notebook = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        );
        const executable = notebook.cells.filter(
          (cell: { cell_type: string }) => cell.cell_type === "code",
        );
        const code = executable
          .map((cell: { source: string[] }) => cell.source.join(""))
          .join("\n\n");
        const narrative = notebook.cells[0].source.join("");
        assert.equal(executable.length, 2);
        assert.ok(body.includes("ISLP_website.pdf#page="));
        const pdf = body.match(
          /\/course-materials\/further-reading\/machine-learning-[a-z-]+\.pdf/,
        )?.[0];
        assert.ok(pdf);
        assert.equal(
          readFileSync("apps/web/public" + pdf)
            .subarray(0, 5)
            .toString(),
          "%PDF-",
        );
        assert.ok(
          blocks.some(
            ({ kind, content }) =>
              kind === (mode ? "answer" : "text") && content.includes(path),
          ),
        );
        if (mode)
          assert.ok(
            !blocks.some(
              ({ kind, content }) => kind === "text" && content.includes(path),
            ),
          );
        const run = spawnSync("python", ["-c", code], { encoding: "utf8" });
        assert.equal(run.status, 0, run.stderr);
        if (mode)
          assert.deepEqual(
            run.stdout.trim().split(/\r?\n/),
            mlOpeningPracticeCode[key][3],
            key,
          );
        languagePair.push(code);
        notes.push(narrative);
      }
      assert.equal(languagePair[0], languagePair[1]);
      assert.notEqual(notes[0], notes[1]);
    }
  }
});
