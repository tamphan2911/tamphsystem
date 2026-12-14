import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  isLessonPracticeFigure,
  isLessonPracticeFile,
} from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { galleryPrefix } from "../packages/db/prisma/learning-content/data-visualization/model";
import {
  chartImage,
  galleryIntro,
  galleryRecipes,
  galleryUnits,
  notebook,
  recipeBody,
} from "../packages/db/prisma/learning-content/data-visualization/python-gallery/curriculum";

const publicFile = (path: string) =>
  new URL("../apps/web/public" + path, import.meta.url);

test("each index links to its own gallery recipes in curriculum order", () => {
  assert.equal(galleryUnits.length, 4);
  assert.equal(galleryRecipes.length, 24);
  assert.equal(
    new Set(galleryRecipes.map(({ key }) => key)).size,
    galleryRecipes.length,
  );
  for (const unit of galleryUnits)
    for (const lang of [0, 1] as const) {
      const intro = galleryIntro(unit, lang);
      let previous = -1;
      for (const recipe of unit.recipes) {
        const position = intro.indexOf(
          "[" +
            recipe.title[lang] +
            "](/courses/data-visualization/sessions/" +
            galleryPrefix +
            unit.key +
            "-" +
            recipe.key +
            ")",
        );
        assert.ok(position > previous);
        previous = position;
      }
    }
});

test("every bilingual recipe puts theory before code and hides its matching solution", () => {
  for (const item of galleryRecipes)
    for (const lang of [0, 1] as const) {
      const starter = notebook(item.key, lang, false);
      const solution = notebook(item.key, lang, true);
      const image = chartImage(item.key, lang);
      const [lesson, answer, sources] = readingBlocks(recipeBody(item, lang));
      assert.ok(
        lesson?.kind === "text" &&
          answer?.kind === "answer" &&
          sources?.kind === "text",
      );
      const sequence = [
        item.theory[lang],
        item.read[lang],
        image,
        "```python",
        item.task[lang],
        starter,
      ];
      let previous = -1;
      for (const text of sequence) {
        const position = lesson.content.indexOf(text);
        assert.ok(position > previous, `${item.key} (${lang}) out of order`);
        previous = position;
      }
      assert.ok(answer.content.includes(item.answer[lang]));
      assert.ok(answer.content.includes(solution));
      assert.ok(
        !lesson.content.includes(solution) &&
          !sources.content.includes(solution),
      );
      for (const file of [starter, solution]) {
        assert.ok(isLessonPracticeFile(file));
        const saved = JSON.parse(readFileSync(publicFile(file), "utf8"));
        assert.ok(saved.cells[0].source.join("").includes(item.theory[lang]));
        assert.equal(
          saved.cells.at(-1).cell_type,
          file === solution ? "markdown" : "code",
        );
      }
      assert.ok(isLessonPracticeFigure(image));
      assert.equal(
        readFileSync(publicFile(image)).toString("ascii", 8, 12),
        "WEBP",
      );
    }
});
