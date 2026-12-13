import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readingFigure } from "../packages/db/prisma/learning-content/lesson-figures";
import {
  bikeDays,
  bikeWeather,
  filteredBike,
  histogram,
  scatterPlot,
} from "../packages/db/prisma/learning-content/mining-depth/bike";
import {
  busyCounts,
  forecastErrors,
} from "../packages/db/prisma/learning-content/mining-depth/methods";
import { renderLesson } from "../packages/db/prisma/learning-content/mining-depth/model";
import {
  miningDepthLessons,
  miningOpeningText,
} from "./provision-mining-depth";

test("the releases cover all nine sections with matched bilingual theory, figures, and solutions", () => {
  const sections = new Set(
    miningDepthLessons.map(({ id }) => id.split("-")[2]),
  );
  assert.equal(sections.size, 9);
  assert.equal(miningDepthLessons.length, 13);
  const allFigures = new Set<string>();
  for (const lesson of miningDepthLessons) {
    for (const lang of [0, 1] as const) {
      const body = renderLesson(lesson, lang);
      const blocks = readingBlocks(body);
      assert(
        lesson.theory.every((paragraph) =>
          blocks[0]?.content.includes(paragraph[lang]),
        ),
        lesson.id,
      );
      assert.equal(
        blocks.filter(({ kind }) => kind === "answer").length,
        1,
        lesson.id,
      );
      assert.equal(
        blocks.find(({ kind }) => kind === "answer")?.content,
        lesson.answer[lang],
      );
      for (const token of blocks.filter(
        ({ kind, content }) =>
          kind === "directive" && content.startsWith("::reading-figure"),
      )) {
        const key = token.content.replace("::reading-figure ", "");
        assert.deepEqual(readingFigure(key)?.target, { id: lesson.id });
        allFigures.add(key);
      }
      for (const match of body.matchAll(/\]\((\/course-materials\/[^)]+)\)/g)) {
        assert(existsSync("apps/web/public" + match[1]), lesson.id);
      }
    }
    if (lesson.id.includes("-visualization-")) {
      for (const lang of [0, 1] as const)
        assert(miningOpeningText(lang).includes(lesson.id));
    }
  }
  assert.equal(allFigures.size, 14);
});

test("histogram areas, scatter filters, and evaluation reproduce the documented cases", () => {
  assert.equal(bikeDays.length, 731);
  assert.deepEqual(
    bikeWeather.map(({ days }) => days),
    [463, 247, 21],
  );
  assert.deepEqual(
    histogram(filteredBike("2012"), 2000, false).map(({ count }) => count),
    [15, 56, 116, 167, 12],
  );
  for (const width of [500, 1000, 2000] as const) {
    const densities = histogram(bikeDays, width, true);
    assert(
      Math.abs(
        densities.reduce(
          (sum, bin) => sum + ((bin.high - bin.low) / 1000) * bin.height,
          0,
        ) - 100,
      ) < 1e-10,
    );
  }
  assert.equal(scatterPlot("2012", 3).n, 6);
  assert.equal(Math.round(scatterPlot("all", 0).r! * 100), 63);
  assert.deepEqual(busyCounts, [141, 38, 38, 148]);
  assert.deepEqual(forecastErrors.map(Math.round), [2489, 870]);
  const csv = readFileSync(
    "apps/web/public/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv",
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(csv.length, 732);
  for (const [i, line] of csv.slice(1).entries()) {
    assert.deepEqual(line.split(",").slice(0, 5), bikeDays[i]?.map(String));
  }
});
