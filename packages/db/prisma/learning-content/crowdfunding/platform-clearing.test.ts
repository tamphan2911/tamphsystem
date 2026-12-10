import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  processorComparisonFile,
  readingProcessorComparison,
} from "./platform-clearing-workshop";

test("both learner paths assign the processor CSV only where students use it", () => {
  assert(isLessonPracticeFile(processorComparisonFile));
  for (const section of crowdDraft) {
    for (const lesson of section.lessons) {
      for (const body of [lesson.content, lesson.contentVi]) {
        const attachments = body.split(processorComparisonFile).length - 1;
        assert.equal(
          attachments,
          Number(lesson.key === readingProcessorComparison.key),
        );
      }
    }
  }
});

test("the clearing worksheet distinguishes in-transit cash, due balances and margin", () => {
  const path = new URL(
    "../../../../../apps/web/public" + processorComparisonFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(path, "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "processor,gross_thousand_vnd,refunds_thousand_vnd,processor_fee_thousand_vnd,new_reserve_thousand_vnd,released_reserve_thousand_vnd,bank_deposit_thousand_vnd,vendor_entitlement_thousand_vnd,vendor_holds_thousand_vnd,service_fees_thousand_vnd,support_cost_thousand_vnd,eligible_payouts_over_24h",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(Cedar|River|Grove)(?:,\d+){11}$/);
    const [processor, ...cells] = line.split(",");
    const [
      gross,
      refunds,
      fee,
      reserved,
      released,
      bank,
      entitlement,
      hold,
      service,
      support,
      aged,
    ] = cells.map(Number);
    assert(hold <= entitlement);
    return {
      processor,
      gross,
      refunds,
      fee,
      reserved,
      released,
      bank,
      entitlement,
      hold,
      service,
      support,
      aged,
    };
  });
  const audit = (r: (typeof rows)[number]) => {
    const deposit = r.gross + r.released - (r.refunds + r.fee + r.reserved);
    const due = r.entitlement - r.hold;
    const margin = r.service - (r.support + r.fee);
    const difference = r.bank - deposit;
    const shortfall = difference === 0 ? due - Math.min(due, r.bank) : null;
    const passes = shortfall === 0 && margin >= 300 && r.aged <= 1;
    return { deposit, due, margin, difference, shortfall, passes };
  };
  assert.deepEqual(
    rows.map(({ processor }) => processor),
    ["Cedar", "River", "Grove"],
  );
  assert.deepEqual(rows.map(audit), [
    {
      deposit: 4000,
      due: 3750,
      margin: 320,
      difference: 0,
      shortfall: 0,
      passes: true,
    },
    {
      deposit: 3700,
      due: 3750,
      margin: 305,
      difference: 0,
      shortfall: 50,
      passes: false,
    },
    {
      deposit: 4040,
      due: 3730,
      margin: 295,
      difference: -20,
      shortfall: null,
      passes: false,
    },
  ]);
  const river = rows[1]!;
  assert.deepEqual(audit({ ...river, released: 80, bank: 3780 }), {
    deposit: 3780,
    due: 3750,
    margin: 305,
    difference: 0,
    shortfall: 0,
    passes: true,
  });
  assert.equal(audit({ ...river, released: 80 }).passes, false);
  for (const body of [
    readingProcessorComparison.content,
    readingProcessorComparison.contentVi,
  ]) {
    for (const formula of [
      "=B2-C2-D2-E2+F2",
      "=H2-I2",
      '=IF(N2=0,MAX(0,O2-G2),"CHECK BANK")',
    ])
      assert(body.includes(formula));
    for (const answer of ["305", "295", "-20"]) assert(body.includes(answer));
  }
});

test("worked capacity, remittance, concentration and staff examples balance", () => {
  assert.equal(12 - (8 + 3 - 1), 2);
  assert.equal(48 - (32 + 2 + 6 + 4 + 3), 1);
  assert.equal(30 - (17 + 3 + 5 + 2 - 1), 4);
  assert.equal(1200 + 840 + 560 - 200 - 80 - 150 + 60, 2230);
  assert.equal(3600 - (420 + 95 + 180) + 40, 2945);
  assert.equal(500 - 35 - (420 - 35 + 50), 30);
  assert.equal((48 / 75) * 100, 64);
  const squaredShare = (orders: number[]) => {
    const total = orders.reduce((sum, count) => sum + count, 0);
    return orders.reduce((sum, count) => sum + (count / total) ** 2, 0);
  };
  assert.equal(squaredShare([40, 30, 20, 10]).toFixed(2), "0.30");
  assert.equal(squaredShare([90, 30, 20, 10]).toFixed(4), "0.4222");
  const hours = (routine: number, exceptions: number, exceptionTime: number) =>
    (routine * 3 + exceptions * exceptionTime) / 60;
  assert.deepEqual(
    [hours(160, 20, 18), hours(150, 30, 18), hours(150, 30, 16)],
    [14, 16.5, 15.5],
  );
  assert.equal(3330 - hours(150, 30, 16) * 80 - 90, 2000);
});
