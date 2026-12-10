import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { javascriptSection } from "../packages/db/prisma/learning-content/web-design-and-security/draft";
import {
  jsFiles,
  jsLogicWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/js-foundations";

const folder = new URL(
  "../apps/web/public/course-materials/practice/web-design-and-security/",
  import.meta.url,
);

test("JavaScript lesson links the learner's language and provides separate collapsed solutions", () => {
  assert.equal(javascriptSection.lessons[4]?.key, jsLogicWorkshop.key);
  for (const [language, body, practice] of [
    ["en", jsLogicWorkshop.content, javascriptSection.logicPractice.content],
    [
      "vi",
      jsLogicWorkshop.contentVi,
      javascriptSection.logicPractice.contentVi,
    ],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((match) => match[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [...jsFiles(language)],
    );
    assert.ok(paths.every(isLessonPracticeFile));
    assert.match(body, /node check-directory-hours\.mjs/);
    assert.equal(
      readingBlocks(body).filter((part) => part.kind === "answer").length,
      1,
    );
    assert.equal(
      readingBlocks(practice).filter((part) => part.kind === "answer").length,
      3,
    );
  }
});

test("the bilingual starter runs, rejects a wrong boundary, and accepts the learner's third service", async () => {
  for (const lang of ["en", "vi"] as const) {
    const [programFile, testFile] = jsFiles(lang);
    const program = await readFile(new URL(programFile, folder), "utf8");
    const initial = await readFile(new URL(testFile, folder), "utf8");
    const dir = await mkdtemp(join(tmpdir(), "learn-web-js-"));
    try {
      const module = join(dir, "directory-hours.mjs");
      const check = join(dir, "check-directory-hours.mjs");
      const run = () =>
        spawnSync(process.execPath, [check], { cwd: dir, encoding: "utf8" });
      await writeFile(check, initial);
      await writeFile(module, program);
      const good = run();
      assert.equal(good.status, 0, good.stderr);
      assert.match(good.stdout, /10/);

      const inclusive = program.replace(
        "hour < service.closes",
        "hour <= service.closes",
      );
      assert.notEqual(inclusive, program);
      await writeFile(module, inclusive);
      const bad = run();
      assert.notEqual(bad.status, 0);
      assert.match(bad.stderr, /ERR_ASSERTION/);
      assert.match(bad.stderr, /open/);
      assert.match(bad.stderr, /closed/);

      const newRecord =
        '  Object.freeze({ id: "printing", opens: 10, closes: 15 }),';
      const expanded = program.replace("]);", newRecord + "\n]);");
      assert.notEqual(expanded, program);
      await writeFile(module, expanded);
      await writeFile(
        check,
        initial
          .replace(
            'serviceStatus("printing", 10), "unknown-service"',
            'serviceStatus("printing", 10), "open"',
          )
          .replace(
            "console.log(",
            [
              'assert.equal(serviceStatus("printing", 15), "closed");',
              'assert.equal(serviceStatus("archive", 12), "unknown-service");',
              "console.log(",
            ].join("\n"),
          )
          .replace("10 ", "12 "),
      );
      const amended = run();
      assert.equal(amended.status, 0, amended.stderr);
      assert.match(amended.stdout, /12/);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  }
});
