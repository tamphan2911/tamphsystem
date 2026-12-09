import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { studyLab } from "../studios";
import { macroStudios } from "../studios/economics";
import { studioNumber, studioSessions } from "../studios/model";
import {
  macroStudioInterpretation,
  macroStudioPlans,
  type MacroStudioKey,
} from "./studio-interpretation";

test("all 16 scenario pairs retain graph data, case inputs, and the stock answer in both languages", () => {
  const studios = macroStudios.flat();
  assert.equal(studios.length, 16);
  assert.deepEqual(
    studios.map((s) => s.id).sort(),
    Object.keys(macroStudioPlans).sort(),
  );
  for (const studio of studios) {
    const key = studio.id as MacroStudioKey;
    const { scenarios } = studyLab(key)!;
    assert.deepEqual(
      scenarios.map((s) => s.value),
      macroStudioPlans[key].expected,
      key,
    );
    const baseline = studioSessions(studio);
    const check = baseline.find(
      (s) => s.key === key + "-practice",
    )?.completionCheck;
    const labCheck = baseline.find(
      (s) => s.key === key + "-lab",
    )?.completionCheck;
    assert.ok(check && labCheck, key);
    assert.equal(
      labCheck.correct,
      Math.sign(scenarios[1]!.value - scenarios[0]!.value) + 1,
    );
    const original = scenarios[2]!;
    for (const lang of [0, 1] as const) {
      const { lab, practice } = macroStudioInterpretation(key, lang);
      assert.deepEqual(
        readingBlocks(lab)
          .filter((b) => b.kind === "directive")
          .map((b) => b.content),
        ["::study-lab " + key],
      );
      const blocks = readingBlocks(practice);
      assert.deepEqual(
        blocks.map((b) => b.kind),
        ["text", "answer", "text"],
      );
      assert.equal(
        blocks[1]!.content.trim(),
        macroStudioPlans[key].answer[lang],
      );
      assert.ok(blocks[0]!.content.includes(macroStudioPlans[key].task[lang]));
      assert.ok(blocks[0]!.content.includes(original.label[lang]));
      for (const [label, value] of original.inputs) {
        assert.ok(
          blocks[0]!.content.includes(
            `${label[lang]}: **${studioNumber(value, lang)}**`,
          ),
        );
      }
      assert.equal(
        (lang ? check.optionsVi : check.options)[check.correct],
        studioNumber(original.value, lang),
      );
    }
  }
});

test("the extensions agree with independent calculations under the changed assumptions", () => {
  const en = (key: MacroStudioKey) => macroStudioPlans[key].answer[0];
  const includes = (key: MacroStudioKey, fragment: string) =>
    assert.ok(en(key).includes(fragment), `${key}: ${fragment}`);
  includes(
    "macro-gap",
    (100 * (1230 / 1260 - 1)).toFixed(2).replace("-", "−") + "%",
  );
  includes("macro-stocks", "= " + (640 + 50 - 85 + 18));
  includes("macro-deflate", "= " + 1020 / 1.275);
  includes("macro-participation", ((10 / 124) * 100).toFixed(2) + "%");
  includes(
    "macro-inventory",
    "2 − 4 = " + (120 - 118 - 4).toString().replace("-", "−"),
  );
  includes(
    "macro-leakage",
    "output rises by " + Math.round(24 / (1 - (0.8 * 0.75 - 0.2))),
  );
  includes("macro-primary", "to " + (147 + 9));
  includes("macro-stabilizer", ((7 / 15) * 100).toFixed(2) + "%");
  includes("macro-real-rate", (100 * (1.05 / 1.03 - 1)).toFixed(2) + "%");
  includes(
    "macro-reserves",
    "leaving " + (330 - 40 - 0.1 * (3000 - 40)).toString().replace("-", "−"),
  );
  includes("macro-is-interest", "i = " + (780 + 78 - 768) / 12 + "%");
  includes("macro-lm-balance", "= " + (660 * 140) / 100);
  includes(
    "macro-disinflation",
    (100 * (100 / 110 - 1)).toFixed(2).replace("-", "−") + "%",
  );
  includes("macro-phillips-shock", "expectations of " + (5 + 0.5 * -2) + "%");
  includes("macro-exchange-quote", "rises by only " + (65 - 50) * (24 - 23));
  includes(
    "macro-saving-investment",
    "= " + (150 - 5 + 20 + 12 - 185).toString().replace("-", "−"),
  );
});
