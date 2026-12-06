import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { economicsModels } from "../../../../apps/web/sites/learn/lib/economicsModels";
import {
  readingFigures,
  supplementalReading,
  vocabulary,
} from "./reading-enrichment";
import { readingLink, type ReadingFile } from "./reading-guides";
import materials from "./reading-materials.json";

test("the supplemental library resolves to compact, attributed PDF downloads", () => {
  const root = new URL(
    "../../../../apps/web/public/course-materials/further-reading/",
    import.meta.url,
  );
  for (const file of Object.keys(materials.files) as ReadingFile[]) {
    const pdf = new URL(file + ".pdf", root);
    assert.equal(readFileSync(pdf).subarray(0, 5).toString("ascii"), "%PDF-");
    assert.ok(statSync(pdf).size < 1_600_000, file);
    for (const language of [0, 1] as const) {
      const link = readingLink(file, language);
      assert.match(link, /CC BY 4\.0/);
      assert.ok(
        link.includes("/course-materials/further-reading/" + file + ".pdf"),
      );
      assert.match(link, /https:\/\/(doi\.org|www\.loc\.gov)/);
    }
  }
  assert.match(
    supplementalReading("macro", "measurement", "jobs", undefined, 1),
    /macro-jobs\.pdf/,
  );
  assert.match(
    supplementalReading("macro", "islm", "is", undefined, 0),
    /1402-sp23-lecture-5-v2_mp4/,
  );
});

test("vocabulary ignores code and expands relevant abbreviations in prose", () => {
  assert.match(
    vocabulary("GDP and AD", "", 0, "macro"),
    /Gross domestic product/,
  );
  assert.match(
    vocabulary("GDP và AD", "", 1, "macro"),
    /Tổng sản phẩm trong nước/,
  );
  assert.equal(
    vocabulary("Strings", "```python\nprint('CSV')\n```", 0, "finance"),
    "",
  );
  assert.equal(
    vocabulary("GDP", "Gross domestic product (GDP)", 0, "macro"),
    "",
  );
  assert.equal(vocabulary("Letters", "IS", 0, "finance"), "");
});

test("the inline IS chart uses the numerical example's fixed interest rate", () => {
  const model = economicsModels["goods-market-is"];
  assert.deepEqual(model.sample(0).point, [240, 4]);
  assert.deepEqual(model.sample(10).point, [280, 4]);
  assert.ok(
    Object.values(readingFigures).every(([key]) =>
      Object.hasOwn(economicsModels, key),
    ),
  );
});
