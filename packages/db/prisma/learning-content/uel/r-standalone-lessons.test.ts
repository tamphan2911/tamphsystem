import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { buildUelCourse } from "./index";
import { financeRModules } from "./finance-r";
import {
  rFileExamples,
  rPracticeFiles,
  rPracticePath,
} from "./r-practice-files";
import {
  addRStandaloneMaterial,
  rStandaloneLessons,
} from "./r-standalone-lessons";

const root = fileURLToPath(
  new URL("../../../../../apps/web/public", import.meta.url),
);
const assets = join(root, rPracticePath);
const course = "financial-software-r";

test("both languages link to the exact same available practice files", () => {
  const { modules } = buildUelCourse(course, financeRModules);
  const known = new Set<string>();
  const seen = new Set<string>();
  for (const module of modules.slice(0, 2)) {
    known.add(`${module.id}-section-review-v1`);
    for (const session of module.sessions)
      known.add(`${module.id}-${session.key}`);
  }
  for (const [id, { offline }] of Object.entries(rStandaloneLessons)) {
    assert(known.has(id), id);
    if (!offline) continue;
    const urls = (body: string) =>
      [...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g)].map(
        (match) => match[1]!,
      );
    const links = urls(offline[0]);
    assert(links.length > 0, id);
    assert.deepEqual(links, urls(offline[1]), id);
    for (const path of links) {
      assert(isLessonPracticeFile(path), path);
      assert(readFileSync(join(root, path)).length > 0, path);
      seen.add(path.slice(rPracticePath.length));
    }
  }
  assert.deepEqual(seen, new Set(Object.values(rPracticeFiles)));
  for (const outside of [
    "https://example.org/course-materials/practice/r-finance/expenses.xlsx",
    "/course-materials/practice/r-finance/../private.xlsx",
    "/course-materials/practice/r-finance/expenses.exe",
  ])
    assert(!isLessonPracticeFile(outside));
});

test("adds the material once without losing either language's saved content", () => {
  const { modules } = buildUelCourse(course, financeRModules);
  const formats = modules[0]!.sessions.find(
    ({ key }) => key === "explore-file-formats",
  )!;
  assert("initialCode" in formats);
  const entry = rStandaloneLessons[`${modules[0]!.id}-explore-file-formats`]!;
  for (const lang of [0, 1] as const) {
    const notes = lang
      ? "Ghi chú riêng của giảng viên."
      : "Instructor's saved note.";
    const original =
      (lang ? formats.contentVi : formats.content) + "\n\n" + notes;
    const updated = addRStandaloneMaterial(original, entry, lang);
    assert(updated.includes(notes));
    assert(updated.includes(formats.initialCode!));
    assert(!updated.includes(entry.replace!.from[lang]));
    assert(updated.includes(rPracticePath + rPracticeFiles.excel));
    assert.equal(addRStandaloneMaterial(updated, entry, lang), updated);

    const edited = original.replace(
      entry.replace!.from[lang],
      notes + "\n\n" + entry.replace!.from[lang].slice(2),
    );
    const kept = addRStandaloneMaterial(edited, entry, lang);
    assert(
      kept.includes(edited),
      "Changed instructor instructions stay intact",
    );
    assert(kept.includes(rPracticePath + rPracticeFiles.excel));
  }
});

test(
  "all downloadable examples run in a fresh desktop R working directory",
  {
    skip:
      !!spawnSync("Rscript", ["--version"]).error && "Rscript is not installed",
  },
  (t) => {
    const folder = mkdtempSync(join(tmpdir(), "r-finance-practice-"));
    try {
      cpSync(assets, folder, { recursive: true });
      const run = (code: string) =>
        execFileSync("Rscript", ["--vanilla", "-e", code], {
          cwd: folder,
          encoding: "utf8",
        }).trim();
      const hasReadxl =
        run('cat(requireNamespace("readxl", quietly = TRUE))') === "TRUE";
      for (const [key, sample] of Object.entries(rFileExamples)) {
        if (key === "fileFormats" && !hasReadxl) {
          t.diagnostic("Excel check requires the readxl package");
          continue;
        }
        assert.equal(run(sample.code), sample.output, key);
      }
      assert.equal(
        run(`
ledger <- read.csv("balances-revised.csv",
  colClasses = c(account_id = "character", balance = "numeric"))
cat(nrow(ledger), sum(is.na(ledger$balance)), sum(ledger$balance, na.rm = TRUE))
`),
        "4 1 354",
      );
      assert.equal(
        run(`
ledger <- read.csv("balances-id-check.csv", colClasses = c("character", "numeric"))
typed <- read.csv("balances-types-check.csv", colClasses = c("character", "numeric"))
cat(ledger$account_id[1], class(typed$account_id), class(typed$balance))
`),
        "0007 character numeric",
      );
      assert.equal(
        run(`
daily <- read.csv("daily-deposits-revised.csv")
cat(sum(!is.na(daily$deposits)), sum(daily$deposits))
`),
        "3 195",
      );
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  },
);
