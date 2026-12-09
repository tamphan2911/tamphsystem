import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { macroWorkshops } from "./workshops";
import {
  expandMacroWorkshop,
  macroWorkshopTransfer,
  type MacroWorkshopKey,
} from "./workshop-transfer";

test("all 16 workshops retain the original exercise and give each case a separate bilingual solution", () => {
  const sessions = Object.entries(macroWorkshops).flatMap(
    ([chapter, workshops]) =>
      workshops.map((session) => ({
        id: chapter + "-" + session.key,
        session,
      })),
  );
  assert.equal(sessions.length, 16);
  assert.deepEqual(
    sessions.map(({ id }) => id).sort(),
    Object.keys(macroWorkshopTransfer).sort(),
  );
  for (const { id, session } of sessions) {
    const key = id as MacroWorkshopKey;
    for (const lang of [0, 1] as const) {
      const original = lang ? session.contentVi : session.content;
      const updated = expandMacroWorkshop(key, original, lang);
      assert.ok(updated, key);
      const blocks = readingBlocks(updated);
      assert.deepEqual(
        blocks.map(({ kind }) => kind),
        ["text", "answer", "text", "answer"],
      );
      assert.equal(
        blocks[3]!.content.trim(),
        macroWorkshopTransfer[key][1][lang],
      );
      assert.ok(
        blocks[2]!.content.includes(macroWorkshopTransfer[key][0][lang]),
      );
      assert.ok(original.includes(blocks[1]!.content.trim()), key);
      assert.ok(original.startsWith(blocks[0]!.content.trim()), key);
      assert.equal(expandMacroWorkshop(key, updated, lang), undefined, key);
    }
  }
});

test("second-case worked values match independent arithmetic", () => {
  const en = (key: MacroWorkshopKey) => macroWorkshopTransfer[key][1][0];
  assert.ok(
    en("overview-potential-revision").includes(
      ((980 / 1010 - 1) * 100).toFixed(2).replace("-", "−"),
    ),
  );
  assert.ok(
    en("measurement-basket-audit").includes(
      String(((184 - 160) / 160) * 100) + "%",
    ),
  );
  assert.ok(
    en("measurement-national-ledger").includes(String(710 + (40 + 5) - 40)),
  );
  assert.ok(en("expenditure-inventory-forecast").includes(String(85 / 0.25)));
  assert.ok(
    en("expenditure-compare-mpc").includes((12 * 0.8 * 0.75).toFixed(1)),
  );
  assert.ok(
    en("fiscal-budget-brief").includes(
      String(145 - 146 - 19).replace("-", "−"),
    ),
  );
  assert.match(
    en("fiscal-stabilization-memo"),
    new RegExp("= " + (1.5 * 24 + 1.125 * 16)),
  );
  assert.match(en("money-bank-ledger"), new RegExp("remain up " + (50 - 20)));
  assert.match(
    en("money-policy-rates-case"),
    new RegExp("from " + (30 / 50) * 100 + "% to " + (20 / 50) * 100 + "%"),
  );
  assert.match(
    en("islm-policy-coordination"),
    new RegExp("intercept 260 − 20 × 8 = " + (260 - 20 * 8)),
  );
  assert.ok(
    en("inflation-inflation-case").includes(
      (100 * (1.04 ** 3 / (1.08 * 1.05 * 1.03) - 1))
        .toFixed(2)
        .replace("-", "−"),
    ),
  );
  assert.ok(
    en("inflation-phillips-data-case").includes(
      String(6 - (5.5 - 0.5 * 2)) + " percentage points",
    ),
  );
  assert.match(
    en("open-contract-exposure"),
    new RegExp(
      "reduces net VND cash flow by " +
        ((140 + 80 - 200) * 1000).toLocaleString("en-US"),
    ),
  );
  assert.match(
    en("open-policy-regime-brief"),
    new RegExp("after which " + (55 % (90 - 70)) + " million remains"),
  );
});
