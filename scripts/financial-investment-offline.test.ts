import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentBondCurrency } from "../packages/db/prisma/learning-content/financial-investment/bond-currency";
import { investmentDiversification } from "../packages/db/prisma/learning-content/financial-investment/diversification";
import { investmentFactors } from "../packages/db/prisma/learning-content/financial-investment/factors";
import { investmentGovernance } from "../packages/db/prisma/learning-content/financial-investment/governance";
import {
  offlineInvestmentReading,
  offlineInvestmentUnits,
} from "../packages/db/prisma/learning-content/financial-investment/offline-reading";
import { investmentPerformance } from "../packages/db/prisma/learning-content/financial-investment/performance";
import { investmentPolicy } from "../packages/db/prisma/learning-content/financial-investment/policy";
import { investmentRebalancing } from "../packages/db/prisma/learning-content/financial-investment/rebalancing";
import { withInvestmentRemaster } from "../packages/db/prisma/learning-content/financial-investment/remaster";
import { remasteredInvestmentFigures } from "../packages/db/prisma/learning-content/financial-investment/remaster-figures";
import { investmentReturns } from "../packages/db/prisma/learning-content/financial-investment/returns";
import {
  allocationEffects,
  average,
  covariance,
  fptDrift,
  investmentMarket,
  investmentReturnSeries,
  observedCorrelation,
  vietnamMix,
} from "../packages/db/prisma/learning-content/financial-investment/vietnam-models";
import { investmentDepth } from "../packages/db/prisma/learning-content/theory-depth/investment";
import { expandTheory } from "../packages/db/prisma/learning-content/theory-depth/model";

const units = [
  investmentPolicy,
  investmentReturns,
  investmentDiversification,
  investmentFactors,
  investmentBondCurrency,
  investmentRebalancing,
  investmentPerformance,
  investmentGovernance,
];
const pdf =
  /\/course-materials\/further-reading\/investment-elkamhi-[a-z-]+\.pdf/g;
const file = (path: string) => readFileSync("apps/web/public" + path);
const externalReading =
  /https?:\/\/(?:www\.)?(?:cfainstitute\.org|openstax\.org|openlibrary\.org|ocw\.mit\.edu)\//;

test("all stock lessons keep their answers, and each of the eight openings serves only current offline readings", () => {
  let concepts = 0;
  const labIds = new Set<string>();
  const seenFigures = new Set<string>();
  const available = new Set<string>();
  assert.deepEqual(
    units.map(({ id }) => id),
    offlineInvestmentUnits.map(({ id }) => id),
  );
  for (const unit of units)
    for (const lesson of unit.lessons) {
      const id = unit.id + "-" + lesson.key;
      for (const lang of [0, 1] as const) {
        const stock = lang ? lesson.contentVi : lesson.content;
        const target = investmentDepth.find((candidate) => candidate.id === id);
        const existing = target ? expandTheory(stock, target, lang) : stock;
        const edited = withInvestmentRemaster(unit.id, id, existing, lang);
        const blocks = readingBlocks(edited);
        assert(!externalReading.test(edited), id);
        for (const path of edited.match(pdf) ?? []) {
          assert.equal(file(path).subarray(0, 4).toString(), "%PDF");
          available.add(path);
        }
        if (lesson.key === "introduction") {
          assert(!edited.includes("Bodie"), id);
          assert(edited.match(pdf)?.length);
        }
        if (/^textbook-(?!chapter-practice)/.test(lesson.key)) {
          if (!lang) concepts++;
          assert(
            edited.startsWith(
              "## " + (lang ? "Nền tảng" : "Model foundations"),
            ),
            id,
          );
        }
        for (const part of readingBlocks(stock).filter(
          ({ kind }) => kind === "answer",
        )) {
          assert(edited.includes(part.content), id);
        }
        const workbooks = blocks.filter(({ content }) =>
          content.includes(".xlsx"),
        );
        if (workbooks.length) {
          labIds.add(id);
          assert.equal(workbooks.length, 2, id);
          assert.equal(workbooks[1]!.kind, "answer");
          const suffix = lang ? "vi" : "en";
          for (const [mode, block] of [
            ["starter", workbooks[0]!],
            ["solution", workbooks[1]!],
          ] as const) {
            const path =
              "/course-materials/practice/financial-investment/vietnam-portfolio-" +
              mode +
              "-" +
              suffix +
              ".xlsx";
            assert(block.content.includes(path));
            assert.equal(file(path).subarray(0, 2).toString(), "PK");
          }
        }
        for (const entry of Object.entries(remasteredInvestmentFigures)) {
          if (entry[1].target.id !== id) continue;
          assert(
            blocks.some(
              ({ content, kind }) =>
                kind === "directive" &&
                content === "::reading-figure " + entry[0],
            ),
            id,
          );
          seenFigures.add(entry[0]);
        }
      }
    }
  assert.equal(concepts, 41);
  assert.equal(labIds.size, 5);
  assert.equal(
    seenFigures.size,
    Object.keys(remasteredInvestmentFigures).length,
  );
  assert.equal(available.size, 15);
  for (const { read } of offlineInvestmentUnits)
    for (const key of read) {
      assert(available.has(offlineInvestmentReading(key).href));
    }
});

test("matched CafeF observations support the portfolio model checkpoints", () => {
  assert.equal(investmentMarket.length, 90);
  assert.equal(investmentReturnSeries[0]!.length, 89);
  investmentMarket.forEach(([day, ...values], i) => {
    assert(values.every((value) => Number.isFinite(value) && value > 0));
    if (i) assert(investmentMarket[i - 1]![0] < day);
  });
  const [stock, , , market] = investmentReturnSeries;
  assert.equal(
    (covariance(stock!, market!) / covariance(market!, market!)).toFixed(3),
    "1.036",
  );
  assert.equal(observedCorrelation.toFixed(4), "0.5711");
  assert(vietnamMix(0.5, 0.9).sd > vietnamMix(0.5, observedCorrelation).sd);
  const breach = fptDrift.findIndex((w) => Math.abs(w - 0.5) > 0.03);
  assert.equal(investmentMarket[breach]![0], "2025-03-12");
  assert.equal((average(allocationEffects) * 300).toFixed(2), "-2.89");
});
