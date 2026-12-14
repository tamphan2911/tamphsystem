import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  galleryIntro,
  galleryUnits,
} from "../packages/db/prisma/learning-content/data-visualization/python-gallery/curriculum";
import { galleryIndexDepth } from "../packages/db/prisma/learning-content/data-visualization/python-gallery/index-depth";
import { applyQualityAddition } from "./provision-learn-quality-pass";

test("four chart guides layer tailored choices and checked assets over the existing links", () => {
  assert.equal(galleryUnits.length, 4);
  for (const unit of galleryUnits) {
    for (const lang of [0, 1] as const) {
      const addition = galleryIndexDepth(unit.key, lang);
      const key = lang ? "vi" : "en";
      const body = galleryIntro(unit, lang);
      const after = applyQualityAddition(
        body,
        { after: [addition, addition] },
        lang,
      );
      assert.ok(after.includes(body));
      assert.equal(
        applyQualityAddition(after, { after: [addition, addition] }, lang),
        after,
      );
      assert.ok(addition.includes("| --- | --- | --- |"));
      assert.equal(
        readingBlocks(addition).filter((block) => block.kind === "answer")
          .length,
        1,
      );
      const assets = [
        ...addition.matchAll(/\]\((\/course-materials\/[^)]+)\)/g),
      ].map((match) => match[1]!);
      assert.equal(assets.length, 2);
      assert.ok(assets.some((asset) => asset.endsWith("-" + key + ".webp")));
      assert.ok(
        assets.some((asset) => asset.endsWith("-starter-" + key + ".ipynb")),
      );
      for (const path of assets)
        assert.ok(existsSync("apps/web/public" + path), path);
      const sessions = [
        ...addition.matchAll(/\/sessions\/data-visualization-python-[a-z-]+/g),
      ].map(([value]) => value);
      assert.ok(sessions.length >= 3);
      assert.ok(
        sessions.every((path) =>
          unit.recipes.some(({ key }) =>
            path.endsWith("-" + unit.key + "-" + key),
          ),
        ),
      );
    }
  }
});
