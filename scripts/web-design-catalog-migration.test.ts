import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  catalogFiles,
  catalogWorkshop,
} from "../packages/db/prisma/learning-content/web-design-and-security/catalog-data";

const folder = new URL(
  "../apps/web/public/course-materials/practice/web-design-and-security/",
  import.meta.url,
);

test("catalog migration downloads include both versions, the historical source and localized tests", async () => {
  for (const [locale, body] of [
    ["en", catalogWorkshop.content],
    ["vi", catalogWorkshop.contentVi],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((match) => match[1]!);
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [...catalogFiles(locale)],
    );
    assert.ok(paths.every(isLessonPracticeFile));
    assert.match(body, /node check-catalog-migration\.mjs/);
    assert.equal(
      readingBlocks(body).filter(({ kind }) => kind === "answer").length,
      1,
    );
    for (const source of catalogFiles(locale))
      assert.ok((await readFile(new URL(source, folder))).length > 0);
  }
});

test("catalog migration detects loss of an old translation and verifies amended parity and hour limits", async () => {
  for (const locale of ["en", "vi"] as const) {
    const dir = await mkdtemp(join(tmpdir(), "learn-web-migration-"));
    try {
      const [v1, v2, , implementation, checks] = catalogFiles(locale);
      const v1Path = join(dir, v1);
      const v2Path = join(dir, v2);
      const checksPath = join(dir, "check-catalog-migration.mjs");
      const [oldFile, newFile, originalChecks] = await Promise.all(
        [v1, v2, checks].map((source) =>
          readFile(new URL(source, folder), "utf8"),
        ),
      );
      await writeFile(
        join(dir, "catalog-migration.mjs"),
        await readFile(new URL(implementation, folder)),
      );
      await writeFile(checksPath, originalChecks!);
      await writeFile(v1Path, oldFile!);
      await writeFile(v2Path, newFile!);
      const run = () =>
        spawnSync(process.execPath, [checksPath], {
          cwd: dir,
          encoding: "utf8",
        });
      const baseline = run();
      assert.equal(baseline.status, 0, baseline.stderr);
      assert.match(baseline.stdout, /10/);

      const broken = JSON.parse(oldFile!);
      delete broken.entries[0].titleVi;
      await writeFile(v1Path, JSON.stringify(broken));
      const rejected = run();
      assert.notEqual(rejected.status, 0);
      assert.match(rejected.stderr, /TypeError: Missing service text/);
      await writeFile(v1Path, oldFile!);
      assert.equal(run().status, 0);

      const amendedOld = JSON.parse(oldFile!);
      const amendedNew = JSON.parse(newFile!);
      amendedOld.entries.push({
        code: "printing",
        titleEn: "Printing",
        titleVi: "Dịch vụ in",
        room: "B2",
        opens: 10,
        closes: 15,
      });
      amendedNew.services.push({
        id: "printing",
        label: { en: "Printing", vi: "Dịch vụ in" },
        room: "B2",
        hours: { open: 10, close: 15 },
      });
      await writeFile(v1Path, JSON.stringify(amendedOld));
      await writeFile(v2Path, JSON.stringify(amendedNew));
      await writeFile(
        checksPath,
        originalChecks!
          .replace(
            '["library", "help-desk"]',
            '["library", "help-desk", "printing"]',
          )
          .replace(
            "console.log(",
            [
              'assert.equal(catalogView(newFile, "vi").at(-1).room, "B2");',
              "assert.throws(() => normalizeCatalog({ version: 2, services: [{ ...newFile.services[2], hours: { open: 10, close: 9 } }] }), RangeError);",
              "console.log(",
            ].join("\n"),
          )
          .replace("10 ", "12 "),
      );
      const expanded = run();
      assert.equal(expanded.status, 0, expanded.stderr);
      assert.match(expanded.stdout, /12/);

      amendedNew.services[2].room = "B3";
      await writeFile(v2Path, JSON.stringify(amendedNew));
      const mismatch = run();
      assert.notEqual(mismatch.status, 0);
      assert.match(mismatch.stderr, /ERR_ASSERTION/);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  }
});
