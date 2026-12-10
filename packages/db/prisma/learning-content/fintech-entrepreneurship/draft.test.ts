import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import {
  drawQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment } from "../assessment-banks";
import { canvasDesign } from "./canvas-design";
import { canvasDecisionWorkshop } from "./canvas-decision-workshop";
import { canvasDelivery } from "./canvas-delivery";
import { canvasExperimentDesign } from "./canvas-experiment-design";
import { canvasReview } from "./canvas-review";
import { canvasWorkshop } from "./canvas-workshop";
import { fintechCapstoneDraft } from "./capstone-draft";
import { ecosystem } from "./ecosystem";
import { financingWorkshop } from "./financing-workshop";
import { funding } from "./funding";
import { fundingConversion } from "./funding-conversion";
import { fundingTermsWorkshop } from "./funding-terms-workshop";
import { fundingReview } from "./funding-review";
import { credit } from "./credit";
import { capacity, concentration } from "./credit-decisions";
import { fintechPractice } from "./model";
import { economics } from "./economics";
import { economicsDrivers } from "./economics-drivers";
import { economicsCohorts } from "./economics-cohorts";
import { cohortCashWorkshop } from "./cohort-cash-workshop";
import { economicsReview } from "./economics-review";
import { discoveryReview } from "./discovery-review";
import { discoveryDecisions } from "./discovery-decisions";
import { discoveryMeasures } from "./discovery-measures";
import { discoveryWorkshop } from "./discovery-workshop";
import { mixAndCapacity } from "./mix-and-capacity";
import { pricing } from "./pricing";
import { pricingWorkshop } from "./pricing-workshop";
import { throughput } from "./throughput";
import { monitoring } from "./monitoring";
import { monitoringDiagnostics } from "./monitoring-diagnostics";
import { investmentTerms } from "./investment-terms";
import { pitchEvidence } from "./pitch-evidence";
import { pilotControls } from "./pilot-controls";
import { statusMovement } from "./status-movement";
import { restartWorkshop } from "./restart-workshop";
import { riskReview } from "./risk-review";
import { riskTriggers } from "./risk-triggers";
import { underwritingPolicy } from "./underwriting-policy";
import { ecosystemReview } from "./ecosystem-review";
import { ecosystemRoles } from "./ecosystem-roles";
import { ecosystemAccess } from "./ecosystem-access";
import { ecosystemServiceEvidence } from "./ecosystem-service-evidence";
import { paymentAdjustments } from "./payment-adjustments";
import { payoutWorkshop } from "./payout-workshop";
import { competitionReview } from "./competition-review";
import { underwritingReview } from "./underwriting-review";
import { underwritingWorkshop } from "./underwriting-workshop";
import { originationEvidence } from "./origination-evidence";
import { commitmentLimits } from "./commitment-limits";
import { partnerContracts } from "./partner-contracts";
import { partnerOperation } from "./partner-operation";
import { partnerExit } from "./partner-exit";
import { competition } from "./competition";
import { competitiveEvidence } from "./competitive-evidence";
import { providerWorkshop } from "./provider-workshop";
import { capital } from "./capital";
import { experiments } from "./experiments";
import { opportunity } from "./opportunity";
import { runway } from "./runway";
import { sectors } from "./sectors";
import { segments } from "./segments";
import { fintechDraft } from "./draft";

const lessons = fintechDraft.flatMap(({ lessons }) => lessons);
const publicFile = (path: string) =>
  new URL(`../../../../../apps/web/public${path}`, import.meta.url);

test("interview evidence stays scoped to recruitment, measurement and the actual decision", () => {
  const rows = fixtureRows("interview-evidence.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, 12);
  assert.ok(rows.every((row) => row.length === 9));
  const summary = (route: string) => {
    const invited = rows.filter((row) => row[1] === route);
    const attended = invited.filter((row) => row[2] === "yes");
    const count = (value: string) =>
      attended.filter((row) => row[3] === value).length;
    const booked = attended.filter((row) => row[8] === "yes").length;
    return [
      invited.length,
      attended.length,
      count("yes"),
      count("no"),
      count("unknown"),
      booked,
    ];
  };
  assert.deepEqual(summary("supplier_list"), [6, 5, 4, 1, 0, 3]);
  assert.deepEqual(summary("merchant_coop"), [6, 4, 1, 2, 1, 1]);
  const minutes = rows
    .filter((row) => row[4] === "timed_demo")
    .map((row) => Number(row[6]));
  assert.deepEqual(minutes, [19, 16]);
  assert.equal(minutes.reduce((sum, n) => sum + n, 0) / minutes.length, 17.5);
  const path = `${fintechPractice}/interview-evidence.csv`;
  for (const body of [discoveryWorkshop.content, discoveryWorkshop.contentVi]) {
    assert.ok(
      readingBlocks(body).some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    const solution =
      readingBlocks(body).find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /83[.,]3%[^\n]+66[.,]7%[^\n]+4\/5[^\n]+1\/4[^\n]+17[.,]5/,
    );
    assert.ok(!solution.includes(path));
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [discoveryWorkshop.key],
  );
});

function fixtureRows(name: string) {
  const [, ...lines] = readFileSync(
    publicFile(`${fintechPractice}/${name}`),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  // Course fixtures use unquoted codes and numbers, with blanks where values are unknown.
  return lines.map((line) => line.split(","));
}

test("priced terms distinguish weekly cash gaps, fully diluted shares and consent", () => {
  const inputs = fixtureRows("funding-terms-comparison.csv");
  const project = (offer: string, conditionPasses = false) => {
    const rows = inputs.filter(([key]) => offer === key);
    assert.deepEqual(
      rows.map((row) => Number(row[1])),
      [1, 2, 3, 4],
    );
    assert.ok(
      rows.every((row) => row.slice(5).join() === rows[0]!.slice(5).join()),
    );
    const [founders, preMoney, pool, consent] = rows[0]!.slice(5).map(Number);
    const price = preMoney! / (founders! + pool!);
    let cash = 22_000_000;
    let newShares = 0;
    const balances = rows.map((row) => {
      const received = Number(row[2]) + (conditionPasses ? Number(row[3]) : 0);
      newShares += received / price;
      cash += received + Number(row[4]);
      return cash / 1_000_000;
    });
    const shares = [founders!, pool!, newShares];
    const total = shares.reduce((sum, value) => sum + value, 0);
    return {
      price,
      shares,
      total,
      basisPoints: shares.map((value) => Math.round((value / total) * 10_000)),
      balances,
      gap: Math.max(0, 12 - Math.min(...balances)),
      firstMiss: balances.findIndex((balance) => balance < 12) + 1,
      requiresConsent: consent! > 0 && 26_000_000 > consent!,
    };
  };
  assert.deepEqual(project("A"), {
    price: 210,
    shares: [800_000, 0, 200_000],
    total: 1_000_000,
    basisPoints: [8000, 0, 2000],
    balances: [46, 32, 13, 21],
    gap: 0,
    firstMiss: 0,
    requiresConsent: true,
  });
  assert.deepEqual(project("B"), {
    price: 160,
    shares: [800_000, 200_000, 200_000],
    total: 1_200_000,
    basisPoints: [6667, 1667, 1667],
    balances: [36, 22, 3, 11],
    gap: 9,
    firstMiss: 3,
    requiresConsent: false,
  });
  assert.deepEqual(project("B", true), {
    price: 160,
    shares: [800_000, 200_000, 375_000],
    total: 1_375_000,
    basisPoints: [5818, 1455, 2727],
    balances: [36, 22, 3, 39],
    gap: 9,
    firstMiss: 3,
    requiresConsent: false,
  });
  const path = `${fintechPractice}/funding-terms-comparison.csv`;
  for (const body of [
    fundingTermsWorkshop.content,
    fundingTermsWorkshop.contentVi,
  ]) {
    const blocks = readingBlocks(body);
    const answer = blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    assert.ok(!answer.includes(path));
    assert.match(
      answer,
      /46, 32, 13[^\n]+36, 22, 3[^\n]+39[^\n]+210[^\n]+160[^\n]+175[.,]000[^\n]+58[.,]18%[^\n]+14[.,]55%[^\n]+27[.,]27%/,
    );
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [fundingTermsWorkshop.key],
  );
  assert.equal(
    fintechDraft.find(({ key }) => key === "funding")?.lessons.length,
    18,
  );
});

test("conversion and pool examples state amounts before rounding share percentages", () => {
  const payable = 88_000_000 + (88_000_000 * 5) / 100;
  const price = (11_000 * 90) / 100;
  assert.deepEqual(
    [payable, price, Math.floor(payable / price)],
    [92_400_000, 9_900, 9_333],
  );
  const preRoundTotal = 800_000 / 0.8;
  const pool = preRoundTotal - 800_000;
  const postRoundTotal = preRoundTotal / 0.8;
  assert.deepEqual(
    [pool, postRoundTotal - preRoundTotal, 800_000 / postRoundTotal],
    [200_000, 250_000, 0.64],
  );
  const examples = [
    [fundingConversion[0]!, /92[.,]4[^\n]+9[.,]900[^\n]+9[.,]333/],
    [
      fundingConversion[1]!,
      /200[.,]000[^\n]+250[.,]000[^\n]+64%[^\n]+16%[^\n]+20%/,
    ],
  ] as const;
  for (const [lesson, pattern] of examples) {
    for (const body of [lesson.content, lesson.contentVi])
      assert.match(
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content ??
          "",
        pattern,
      );
  }
});

test("cohort schedules separate earned recovery, cash recovery and the minimum balance", () => {
  const schedule = (plan: string, advance = 0) => {
    const rows = fixtureRows("cohort-cash.csv").filter(
      (row) => row[0] === plan,
    );
    let earnedNet = 0;
    let cashNet = 0;
    const measures = rows.map((row) => {
      const [
        month,
        active,
        list,
        discount,
        accrualRefund,
        delivery,
        receipt,
        cashRefund,
        acquisition,
      ] = row.slice(1).map(Number);
      const contribution =
        active! * list! - discount! - accrualRefund! - delivery!;
      earnedNet += contribution - acquisition!;
      const shift = month === 1 ? advance : month === 2 ? -advance : 0;
      cashNet += receipt! + shift - cashRefund! - delivery! - acquisition!;
      return {
        month,
        contribution,
        earnedNet,
        cashNet,
        closing: 2_500_000 + cashNet,
      };
    });
    const closing = measures.map((row) => row.closing);
    return {
      contribution: measures.map((row) => row.contribution),
      earnedPayback: measures.find((row) => row.earnedNet >= 0)?.month,
      cashPayback: measures.find((row) => row.cashNet >= 0)?.month,
      closing,
      minimum: Math.min(...closing),
    };
  };
  assert.deepEqual(schedule("direct"), {
    contribution: [0, 1_100_000, 760_000, 720_000, 0],
    earnedPayback: 2,
    cashPayback: 2,
    closing: [1_300_000, 2_400_000, 3_160_000, 3_880_000, 3_880_000],
    minimum: 1_300_000,
  });
  const invoice = schedule("invoice");
  assert.deepEqual(invoice, {
    contribution: [0, 1_080_000, 705_000, 810_000, 0],
    earnedPayback: 1,
    cashPayback: 3,
    closing: [1_600_000, 760_000, 1_945_000, 2_755_000, 4_195_000],
    minimum: 760_000,
  });
  assert.equal(1_000_000 - invoice.minimum, 240_000);
  assert.deepEqual(schedule("invoice", 300_000), {
    ...invoice,
    closing: [1_600_000, 1_060_000, ...invoice.closing.slice(2)],
    minimum: 1_060_000,
  });
  const path = `${fintechPractice}/cohort-cash.csv`;
  for (const body of [
    cohortCashWorkshop.content,
    cohortCashWorkshop.contentVi,
  ]) {
    const blocks = readingBlocks(body);
    const answer = blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    assert.ok(!answer.includes(path));
    assert.match(
      answer,
      /1[.,]100[.,]000[^\n]+1[.,]080[.,]000[^\n]+3[.,]880[.,]000[^\n]+760[.,]000[^\n]+4[.,]195[.,]000[^\n]+240[.,]000[^\n]+1[.,]060[.,]000/,
    );
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [cohortCashWorkshop.key],
  );
  assert.equal(
    fintechDraft.find(({ key }) => key === "economics")?.lessons.length,
    18,
  );
});

test("economics examples reproduce net billing, fee tiers, per-plan cost and finite scenarios", () => {
  assert.equal(8 * 250_000 - 3 * 20_000 - 250_000 - 8 * 90_000, 970_000);
  assert.equal(80 * 18_000 + 15 * 12_000 - 95 * 12_000, 480_000);
  assert.deepEqual(
    [(24 * 3000) / 8, (52 * 3000) / 4, ((24 + 52) * 3000) / 12],
    [9000, 39000, 19000],
  );
  assert.equal((75 - 60) * 70_000 + 75 * (62_000 - 70_000), 450_000);
  assert.deepEqual([60 - 12 + 8 + 5, (60 - 12) / 60, 8], [61, 0.8, 8]);
  assert.equal(900_000 - (-100_000 + 450_000 + 500_000), 50_000);
  assert.deepEqual(
    [0, 7, 3].map((n) => (1_600_000 + 90_000 * n) / 10),
    [160_000, 223_000, 187_000],
  );
  assert.deepEqual([15, 12 - 2 - 3, 19 - 3], [15, 7, 16]);
  const checks = [
    [economicsDrivers[0]!, /1[.,]690[.,]000[^\n]+970[.,]000/],
    [
      economicsDrivers[1]!,
      /1[.,]620[.,]000[^\n]+1[.,]140[.,]000[^\n]+480[.,]000/,
    ],
    [economicsDrivers[2]!, /9[.,]000[^\n]+39[.,]000[^\n]+19[.,]000/],
    [economicsDrivers[3]!, /4[.,]65[^\n]+600[.,]000[^\n]+450[.,]000/],
    [economicsCohorts[2]!, /160[.,]000[^\n]+223[.,]000[^\n]+187[.,]000/],
    [economicsCohorts[3]!, /15, 10, 19[^\n]+15, 9, 16[^\n]+15, 7, 16/],
  ] as const;
  for (const [lesson, pattern] of checks) {
    for (const body of [lesson.content, lesson.contentVi])
      assert.match(
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content ??
          "",
        pattern,
      );
  }
});

test("canvas trial keeps faster task completion separate from critical accuracy and scope", () => {
  const rows = fixtureRows("canvas-variants.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, 16);
  const compare = (variant: string) => {
    const invited = rows.filter((row) => row[1] === variant);
    const starters = invited.filter((row) => row[2] === "yes");
    const correct = starters.filter((row) => row[3] === "yes");
    assert.ok(correct.every((row) => row[4] === "0" && Number(row[5]) > 0));
    const times = correct.map((row) => Number(row[5])).sort((a, b) => a - b);
    const median =
      (times[Math.floor((times.length - 1) / 2)]! +
        times[Math.floor(times.length / 2)]!) /
      2;
    const falseAccepts = starters.reduce((n, row) => n + Number(row[4]), 0);
    const support = starters.reduce((n, row) => n + Number(row[6]), 0);
    const setup = starters.reduce((n, row) => n + Number(row[7]), 0);
    const gates = [
      5 * correct.length >= 4 * starters.length,
      median <= 12,
      falseAccepts === 0,
      starters.every((row) => row[8] === "yes"),
    ];
    return {
      inputs: [
        invited.length,
        starters.length,
        correct.length,
        median,
        falseAccepts,
        support,
        setup,
      ],
      gates,
    };
  };
  assert.deepEqual(compare("baseline"), {
    inputs: [8, 6, 4, 14.5, 0, 26, 120_000],
    gates: [false, false, true, false],
  });
  assert.deepEqual(compare("guided"), {
    inputs: [8, 6, 5, 9, 1, 20, 240_000],
    gates: [true, true, false, false],
  });
  const path = `${fintechPractice}/canvas-variants.csv`;
  for (const body of [
    canvasDecisionWorkshop.content,
    canvasDecisionWorkshop.contentVi,
  ]) {
    const blocks = readingBlocks(body);
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    assert.ok(!solution.includes(path));
    assert.match(
      solution,
      /6\/8 = 75%[^\n]+4\/6 ≈ 66[.,]7%[^\n]+14[.,]5[^\n]+26[^\n]+120[.,]000[^\n]+5\/6 ≈ 83[.,]3%[^\n]+9[^\n]+20[^\n]+240[.,]000/,
    );
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [canvasDecisionWorkshop.key],
  );
  assert.equal(
    fintechDraft.find(({ key }) => key === "canvas")?.lessons.length,
    18,
  );
});

test("canvas decision examples reconcile unique buyers, funnel denominators and staffed capacity", () => {
  const coOp = new Set(["a", "b", "c", "d"]);
  const workshop = new Set(["c", "d", "e", "f"]);
  assert.equal(new Set([...coOp, ...workshop]).size, 6);
  assert.deepEqual([480_000 / 3, 360_000 / 3], [160_000, 120_000]);
  assert.deepEqual([20 / 40, 15 / 20, 3 / 15, 3 / 40], [0.5, 0.75, 0.2, 0.075]);
  assert.deepEqual([300 - 18 * 15, 25 * 15 - 300, 300 / 25], [30, 75, 12]);
  const results = [
    [canvasExperimentDesign[0]!, /160[.,]000[^\n]+120[.,]000/],
    [
      canvasDelivery[0]!,
      /20\/40 = 50%[^\n]+15\/20 = 75%[^\n]+3\/15 = 20%[^\n]+3\/40 = 7[.,]5%/,
    ],
    [canvasDelivery[1]!, /270[^\n]+30[^\n]+375[^\n]+75[^\n]+12/],
  ] as const;
  for (const [lesson, values] of results) {
    for (const body of [lesson.content, lesson.contentVi])
      assert.match(
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content ??
          "",
        values,
      );
  }
});

test("discovery follow-up requires independent task evidence and net authorized payment", () => {
  const rows = fixtureRows("discovery-decisions.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, 16);
  const analyze = (group: string, resolved = false) => {
    const invited = rows.filter((r) => r[1] === group && r[2] === "yes");
    const attempts = invited
      .filter((r) => r[3] === "yes")
      .map((r) =>
        resolved && r[0] === "D06"
          ? r.map((val, i) => (i === 4 ? "independent" : i === 5 ? "16" : val))
          : r,
      );
    const times = attempts
      .filter((r) => r[4] === "independent")
      .map((r) => Number(r[5]))
      .sort((a, b) => a - b);
    const middle = Math.floor(times.length / 2);
    const median =
      times.length % 2
        ? times[middle]!
        : (times[middle - 1]! + times[middle]!) / 2;
    const unknown = attempts.filter((r) => r[4] === "unresolved").length;
    const authorized = attempts.filter((r) => r[8] === "yes");
    const gross = authorized.reduce((sum, r) => sum + Number(r[6]), 0);
    const refunds = authorized.reduce((sum, r) => sum + Number(r[7]), 0);
    const paid = authorized.filter(
      (r) => Number(r[6]) - Number(r[7]) > 0,
    ).length;
    return {
      invited: invited.length,
      started: attempts.length,
      successes: times.length,
      upper: times.length + unknown,
      median,
      gross,
      refunds,
      net: gross - refunds,
      paid,
      passes:
        5 * times.length >= 3 * attempts.length && median <= 15 && paid > 0,
    };
  };
  assert.deepEqual(analyze("independent"), {
    invited: 8,
    started: 6,
    successes: 3,
    upper: 4,
    median: 14,
    gross: 240000,
    refunds: 120000,
    net: 120000,
    paid: 1,
    passes: false,
  });
  assert.deepEqual(analyze("branch"), {
    invited: 8,
    started: 6,
    successes: 4,
    upper: 5,
    median: 8.5,
    gross: 0,
    refunds: 0,
    net: 0,
    paid: 0,
    passes: false,
  });
  assert.deepEqual(analyze("independent", true), {
    invited: 8,
    started: 6,
    successes: 4,
    upper: 4,
    median: 15,
    gross: 240000,
    refunds: 120000,
    net: 120000,
    paid: 1,
    passes: true,
  });
  assert.equal(analyze("independent").median, 14);
  const path = `${fintechPractice}/discovery-decisions.csv`;
  for (const body of [
    discoveryDecisions.content,
    discoveryDecisions.contentVi,
  ]) {
    const blocks = readingBlocks(body);
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    assert.ok(!solution.includes(path));
    assert.match(
      solution,
      /6\/8 = 75%[^\n]+3\/6 = 50%[^\n]+50%–66[.,]7%[^\n]+240[.,]000[^\n]+4\/6 ≈ 66[.,]7%[^\n]+8[.,]5[^\n]+\(14 \+ 16\)\/2 = 15/,
    );
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [discoveryDecisions.key],
  );
  assert.equal(
    fintechDraft.find(({ key }) => key === "discovery")?.lessons.length,
    17,
  );
});

test("discovery measures use the same opportunities and do not hide missing or incorrect outcomes", () => {
  assert.deepEqual([(20 + 20 + 32) / 12, 54 / 12], [6, 4.5]);
  assert.ok(8 / 10 >= 0.75 && 6 / 10 < 0.75);
  assert.equal(Math.ceil(24 * 0.625) - 12, 3);
  const keys = [
    /25%[^\n]+6[^\n]+8[.,]3%[^\n]+4[.,]5/,
    /80%[^\n]+12[^\n]+60%/,
    /12\/20 = 60%[^\n]+12\/24[^\n]+16\/24[^\n]+66[.,]7%[^\n]+15/,
  ];
  for (const [i, lesson] of discoveryMeasures.entries()) {
    for (const body of [lesson.content, lesson.contentVi]) {
      const solution =
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content ??
        "";
      assert.match(solution, keys[i]!);
    }
  }
});

test("ecosystem examples distinguish insurance eligibility, access, and completed tasks", () => {
  const modeledPayment = (loss: number, covered: boolean) =>
    covered ? Math.min(5, Math.max(0, loss - 2)) : 0;
  assert.deepEqual(
    [
      modeledPayment(1.5, true),
      modeledPayment(9, true),
      modeledPayment(9, false),
    ],
    [0, 5, 0],
  );
  assert.equal((33 - 30) / 40, 0.075);
  assert.deepEqual(
    [38, 30, 33].map((n) => (100 * n) / 40),
    [95, 75, 82.5],
  );
  function answer(body: string) {
    return (
      readingBlocks(body).find(({ kind }) => kind === "answer")?.content ?? ""
    );
  }
  const [policy, availability, adoption] = ecosystemServiceEvidence;
  assert.match(
    answer(policy!.content),
    /pays 0[^\n]+= 5 million VND[^\n]+pays 0/,
  );
  assert.match(
    answer(policy!.contentVi),
    /bằng 0[^\n]+5 triệu đồng[^\n]+bằng 0/,
  );
  for (const body of [availability!.content, availability!.contentVi])
    assert.match(
      answer(body),
      /38\/40 = 95%[^\n]+30\/40 = 75%[^\n]+33\/40 = 82[.,]5%/,
    );
  assert.match(answer(adoption!.content), /different events/);
  assert.match(answer(adoption!.contentVi), /hai sự kiện khác nhau/);
  assert.equal(
    fintechDraft.find(({ key }) => key === "ecosystem")?.lessons.length,
    17,
  );
});

test("batch reconciliation keeps duplicate and split credits, cutoffs, and unmatched entries distinct", () => {
  const provider = fixtureRows("payout-batches.csv");
  const bank = fixtureRows("payout-bank-entries.csv");
  const key = (row: string[]) => JSON.stringify(row.slice(0, 3));
  const posted = new Map<string, string[]>();
  for (const row of bank) {
    const id = row[3]!;
    const earlier = posted.get(id);
    if (earlier) assert.deepEqual(earlier, row);
    else posted.set(id, row);
  }
  assert.equal(posted.size, bank.length - 1);
  const expected = provider.map((row) => {
    const [gross, refund, fee, hold, released] = row.slice(3).map(Number);
    return gross! - refund! - fee! - hold! + released!;
  });
  assert.deepEqual(
    expected,
    [830_000, 625_000, 520_000, 620_000, 390_000, 292_000],
  );
  const sum = (values: number[]) => values.reduce((total, n) => total + n, 0);
  const report = (cutoff: string) => {
    const rows = [...posted.values()].filter((row) => row[4]! <= cutoff);
    const matched = provider.map((batch) =>
      sum(
        rows
          .filter((row) => key(row) === key(batch))
          .map((row) => Number(row[5])),
      ),
    );
    const unmatched = rows.filter((row) =>
      provider.every((batch) => key(batch) !== key(row)),
    );
    return {
      matched,
      unmatched: unmatched.map((row) => [row[1], Number(row[5])]),
      bankTotal: sum(rows.map((row) => Number(row[5]))),
    };
  };
  const may = report("2026-05-31");
  const june = report("2026-06-01");
  assert.deepEqual(may, {
    matched: [830_000, 0, 510_000, 620_000, 390_000, 0],
    unmatched: [["X09", 180_000]],
    bankTotal: 2_530_000,
  });
  assert.deepEqual(
    june.matched,
    [830_000, 625_000, 510_000, 620_000, 390_000, 0],
  );
  assert.deepEqual(
    [sum(expected), sum(may.matched), sum(june.matched)],
    [3_277_000, 2_350_000, 2_975_000],
  );
  assert.deepEqual(
    expected.map((amount, index) => amount - june.matched[index]!),
    [0, 0, 10_000, 0, 0, 292_000],
  );
  const paths = ["payout-batches.csv", "payout-bank-entries.csv"].map(
    (name) => `${fintechPractice}/${name}`,
  );
  for (const body of [payoutWorkshop.content, payoutWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    const answer = blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      answer,
      /3[.,]277[.,]000[^\n]+2[.,]350[.,]000[^\n]+927[.,]000[^\n]+2[.,]975[.,]000[^\n]+302[.,]000/,
    );
    for (const path of paths) {
      assert.ok(
        blocks.some(
          ({ kind, content }) => kind === "text" && content.includes(path),
        ),
      );
      assert.ok(!answer.includes(path));
    }
  }
  for (const path of paths)
    assert.deepEqual(
      lessons
        .filter(({ content }) => content.includes(path))
        .map(({ key }) => key),
      [payoutWorkshop.key],
    );
});

test("vendor selection distinguishes price, shared dependencies and verified live capacity", () => {
  const vendors = fixtureRows("provider-selection.csv").map(
    ([id, upstream, base, perBatch, time, history, capacity, live]) => ({
      id,
      upstream,
      base: Number(base),
      perBatch: Number(perBatch),
      time: Number(time),
      history: Number(history),
      capacity: Number(capacity),
      live: live === "yes",
    }),
  );
  assert.deepEqual(
    vendors.map(({ id, base, perBatch }) => [
      id,
      ...[60, 100, 150].map((n) => (base + n * perBatch) / 1_000_000),
    ]),
    [
      ["A", 1.92, 2.4, 3],
      ["B", 2.1, 3.5, 5.25],
      ["C", 2.88, 3.6, 4.5],
      ["D", 1.76, 2.4, 3.2],
    ],
  );
  const technical = (n: number) => (v: (typeof vendors)[number]) =>
    v.time <= 45 && v.history <= 10 && v.capacity >= n;
  const at100 = vendors.filter(technical(100));
  assert.deepEqual(
    at100.filter(({ live }) => live).map(({ id }) => id),
    ["A", "B"],
  );
  const independent = at100.filter(({ upstream }) => upstream !== "source_X");
  assert.deepEqual(
    independent.map(({ id }) => id),
    ["C"],
  );
  assert.equal(
    independent.some(({ live }) => live),
    false,
  );
  assert.equal(150 - independent[0]!.capacity, 40);
  assert.deepEqual(
    vendors.filter(technical(150)).map(({ id }) => id),
    ["A"],
  );
  const path = `${fintechPractice}/provider-selection.csv`;
  for (const body of [providerWorkshop.content, providerWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    assert.ok(!solution.includes(path));
    assert.match(
      solution,
      /1[.,]92\/2[.,]40\/3[.,]00[^\n]+43 and 9 minutes|1,92\/2,40\/3,00[^\n]+43 và 9 phút/,
    );
    assert.match(solution, /40 (?:batches|lô)/);
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [providerWorkshop.key],
  );
  assert.equal(
    fintechDraft.find(({ key }) => key === "competition")?.lessons.length,
    17,
  );
});

test("competition models recover setup costs and keep service thresholds on their own denominators", () => {
  const monthly = (n: number) => [720_000 * n, 830_000 + 620_000 * (n - 1)];
  assert.deepEqual(monthly(2), [1_440_000, 1_450_000]);
  assert.deepEqual(monthly(3), [2_160_000, 2_070_000]);
  assert.equal((48 + 57) / 150, 0.7);
  assert.equal(48 + 57 - 18, 87);
  assert.deepEqual(
    [8, 12, 16].map((n) => 900_000 - 75_000 * n),
    [300_000, 0, -300_000],
  );
  assert.ok(45 / 47 >= 0.95 && 42 / 50 < 0.95);
  const minutes = (hour: number, minute: number) => hour * 60 + minute;
  assert.deepEqual(
    [minutes(15, 15) - minutes(14, 10), minutes(14, 10) - minutes(14, 4)],
    [65, 6],
  );
  const expected = [
    [
      competitiveEvidence[0]!,
      /830[.,]000[^\n]+620[.,]000[^\n]+1[.,]450[.,]000[^\n]+2[.,]070[.,]000/,
    ],
    [competitiveEvidence[1]!, /70%[^\n]+105[^\n]+18[^\n]+87/],
    [
      competitiveEvidence[2]!,
      /12[^\n]+600[.,]000[^\n]+300[.,]000[^\n]+1[.,]200[.,]000/,
    ],
    [partnerOperation[0]!, /45\/47[^\n]+95[.,]7%[^\n]+42\/50 = 84%/],
  ] as const;
  for (const [lesson, pattern] of expected) {
    for (const body of [lesson.content, lesson.contentVi])
      assert.match(
        readingBlocks(body).find(({ kind }) => kind === "answer")?.content ??
          "",
        pattern,
      );
  }
});

test("partner exit rehearsal keeps technical and authorization gates separate", () => {
  const rows = fixtureRows("partner-exit.csv");
  const failed = (row: string[]) =>
    row.slice(1, 4).some((result) => result !== "yes");
  assert.equal(new Set(rows.map(([id]) => id)).size, 16);
  assert.deepEqual(
    rows.filter(failed).map(([id]) => id),
    ["R04", "R06", "R09"],
  );
  const critical = rows.filter((row) => row[4] === "yes");
  assert.equal(critical.length, 6);
  assert.deepEqual(
    critical.filter(failed).map(([id]) => id),
    ["R04", "R06"],
  );
  const revised = rows.map(([id, stable, balance, linked, flag]) =>
    id === "R04" || id === "R06"
      ? [id, "yes", "yes", "yes", flag!]
      : [id!, stable!, balance!, linked!, flag!],
  );
  assert.equal(
    revised.filter((row) => !failed(row)).length / revised.length,
    0.9375,
  );
  assert.ok(
    revised.filter((row) => row[4] === "yes").every((row) => !failed(row)),
  );
  const path = `${fintechPractice}/partner-exit.csv`;
  for (const body of [partnerExit.content, partnerExit.contentVi]) {
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /13\/16 = 81[.,]25%[^\n]+15\/16 = 93[.,]75%[^\n]+6\/6/,
    );
    assert.ok(!solution.includes(path));
  }
  assert.match(
    partnerExit.contentVi,
    /Vẫn cần xác nhận quyền và người duyệt chuyển/,
  );
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [partnerExit.key],
  );
});

test("partner pricing compares the larger fee without charging the minimum twice", () => {
  const billA = (volume: number) => Math.max(1_500_000, 30_000 * volume);
  const billB = (volume: number) => 45_000 * volume;
  assert.deepEqual(
    [billA(24), billB(24), billA(65), billB(65)],
    [1_500_000, 1_080_000, 1_950_000, 2_925_000],
  );
  assert.match(
    partnerContracts[0]!.contentVi,
    /1,5 triệu đồng[^\n]+1,08 triệu[^\n]+1,95 triệu[^\n]+2,925 triệu/,
  );
  assert.equal(180 - 12 - 5, 163);
  assert.ok(163 / 180 < 0.95);
  assert.match(
    partnerContracts[1]!.contentVi,
    /180 − 12 − 5 = 163, khoảng 90,6%/,
  );
});

test("payment records and stock fills are reconciled before reporting a customer outcome", () => {
  const [original, providerRefund, bankRefund, openDispute, canceled] = [
    { id: "P", amount: 600_000, posted: true },
    { id: "R", amount: -140_000, posted: true },
    { id: "R", amount: -140_000, posted: true },
    { id: "D", amount: -80_000, posted: false },
    { id: "U", amount: -50_000, posted: false },
  ] as const;
  const verified = new Map(
    [original, providerRefund, bankRefund, openDispute, canceled]
      .filter(({ posted }) => posted)
      .map(({ id, amount }) => [id, amount]),
  );
  assert.equal(verified.size, 2);
  assert.equal(
    [...verified.values()].reduce((a, b) => a + b, 0),
    460_000,
  );
  assert.match(
    paymentAdjustments.contentVi,
    /600\.000, thứ Hai −140\.000[^\n]+460\.000 đồng/,
  );

  const fills = [
    { qty: 25, price: 30_200 },
    { qty: 45, price: 30_400 },
  ];
  const quantity = fills.reduce((total, { qty }) => total + qty, 0);
  const value = fills.reduce((total, { qty, price }) => total + qty * price, 0);
  assert.deepEqual(
    [quantity, 90 - quantity, Math.round(value / quantity), value + 12_000],
    [70, 20, 30_329, 2_135_000],
  );
  assert.match(
    ecosystemRoles[1]!.contentVi,
    /khớp 70, còn 20[^\n]+30\.329 đồng[^\n]+2\.135\.000 đồng/,
  );
});

test("the ecosystem worksheet uses separate access, attempts and verified outcome denominators", () => {
  const rows = fixtureRows("ecosystem-access.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, 12);
  assert.ok(rows.every((row) => row.length === 7));
  const summarize = (route: string) => {
    const eligible = rows.filter((row) => row[1] === route);
    const access = eligible.filter((row) => row[2] === "yes");
    const attempts = access.filter((row) => row[3] === "yes");
    return [
      eligible.length,
      access.length,
      attempts.length,
      attempts.filter((row) => row[4] === "yes").length,
    ];
  };
  assert.ok(
    rows.filter((row) => row[3] === "no").every((row) => row[4] === ""),
  );
  const a = summarize("wallet");
  const b = summarize("bank");
  assert.deepEqual(a, [6, 5, 3, 2]);
  assert.deepEqual(b, [6, 4, 4, 3]);
  assert.ok(a[1]! / a[0]! > b[1]! / b[0]! && a[3]! / a[0]! < b[3]! / b[0]!);
  const file = `${fintechPractice}/ecosystem-access.csv`;
  for (const body of [ecosystemAccess.content, ecosystemAccess.contentVi]) {
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(file),
      ),
    );
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /5\/6[^\n]+3\/5[^\n]+2\/3[^\n]+2\/6[^\n]+4\/6[^\n]+4\/4[^\n]+3\/4[^\n]+3\/6/,
    );
    assert.ok(!solution.includes(file));
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(file))
      .map(({ key }) => key),
    [ecosystemAccess.key],
  );
});

test("the draft starts in all eight sections of the course map", () => {
  assert.deepEqual(
    fintechDraft.map(({ key }) => key),
    [
      "ecosystem",
      "competition",
      "discovery",
      "canvas",
      "economics",
      "funding",
      "underwriting",
      "risk",
    ],
  );
  assert.ok(fintechDraft.every(({ lessons }) => lessons.length >= 1));
});

test("credit origination follows evidence, exposure, authorization, then the workshop", () => {
  const section = fintechDraft.find(({ key }) => key === "underwriting")!;
  assert.equal(section.lessons.length, 22);
  const keys = section.lessons.map(({ key }) => key);
  const checkOrder = [
    "match-credit-purpose-to-the-repayment-source",
    "read-the-dated-debt-service-schedule",
    "reconcile-cash-evidence-before-underwriting",
    "measure-repayment-capacity-before-valuing-collateral",
    "check-payment-date-coverage-not-just-period-total",
    "value-net-recovery-not-the-collateral-price",
    "convert-a-line-into-a-committed-exposure-check",
    "connect-borrowers-by-evidence-not-by-name",
    "turn-credit-policy-into-ordered-decisions",
    "separate-approval-conditions-from-disbursement",
    "reassess-an-amendment-as-a-new-decision",
    underwritingWorkshop.key,
  ];
  const positions = checkOrder.map((key) => keys.indexOf(key));
  assert.ok(positions.every((index, i) => index > (positions[i - 1] ?? -1)));
  assert.equal(keys.at(-1), underwritingWorkshop.key);
  const foundations = section.lessons.filter(({ content }) =>
    content.includes("## Limits and exceptions"),
  );
  assert.equal(foundations.length, 14);
  for (const lesson of foundations) {
    for (const [lang, body] of [lesson.content, lesson.contentVi].entries()) {
      const bounds = body.indexOf(lang ? "## Giới hạn" : "## Limits");
      const source = body.indexOf("[Source]");
      const worked = body.indexOf(
        lang ? "## Ví dụ có lời giải" : "## Worked example",
      );
      assert.ok(bounds >= 0 && bounds < source && source < worked, lesson.key);
    }
  }
  const dueDate = section.lessons.find(
    ({ key }) => key === "check-payment-date-coverage-not-just-period-total",
  )!;
  assert.match(
    dueDate.content,
    new RegExp(String((2 + 7) / (6 + 2)).replace(".", "\\.")),
  );
  assert.match(dueDate.contentVi, /1,125/);
  assert.equal(3 + 2 - 6, -1);
  const collateral = section.lessons.find(
    ({ key }) => key === "value-net-recovery-not-the-collateral-price",
  )!;
  const recoverable = Math.min(18 - 3 - 6, 11);
  assert.match(
    collateral.content,
    new RegExp(`18 − 3 − 6 = ${recoverable} million`),
  );
  assert.match(
    collateral.contentVi,
    new RegExp(`11 − ${recoverable} = ${11 - recoverable} triệu`),
  );
});

test("monitoring distinguishes exposure, missing outcomes, strict thresholds, and recovery cash", () => {
  const section = fintechDraft.find(({ key }) => key === "risk")!;
  assert.equal(section.lessons.length, 23);
  assert.equal(section.lessons.at(-1)?.key, restartWorkshop.key);
  const body = (key: string) => section.lessons.find((row) => row.key === key)!;
  const outcomes = body("explain-why-observed-lateness-is-not-a-cohort-rate");
  for (const text of [outcomes.content, outcomes.contentVi]) {
    assert.match(text, /20\/25 = 80%/);
    assert.match(text, /5\/20 = 25%/);
    assert.match(text, /5\/25.*10\/25.*20%.*40%/);
  }
  const threshold = body("design-a-watch-floor-and-a-separate-stop-rule");
  assert.ok(13 / 51 > 0.25 && 51 / 55 >= 0.9);
  assert.match(threshold.content, /13 × 4 = 52 > 51/);
  assert.match(threshold.contentVi, /13 × 4 = 52 > 51/);
  const recovery = body("separate-problem-loan-recovery-from-write-off");
  assert.match(recovery.content, /20 − 3 − 9 = 8 million/);
  assert.match(recovery.contentVi, /20 − 3 − 9 = 8 triệu/);
  assert.ok(
    section.lessons.findIndex(
      (row) =>
        row.key === "define-restart-evidence-independently-of-metric-repair",
    ) <
      section.lessons.length - 1,
  );
});

test("draft reviews keep bilingual answers aligned without reusing quick-check prompts", () => {
  for (const [pool, count] of [
    [ecosystemReview, 100],
    [competitionReview, 100],
    [underwritingReview, 100],
    [canvasReview, 100],
    [fundingReview, 100],
    [riskReview, 100],
    [economicsReview, 100],
    [discoveryReview, 100],
  ] as const) {
    assert.equal(pool.questions.length, count);
    assert.equal(new Set(pool.questions.map(({ id }) => id)).size, count);
    for (const question of pool.questions) {
      const { definition: en, definitionVi: vi } = question;
      assert.ok(question.promptVi && vi, question.id);
      assert.ok(
        lessons.every(
          ({ completionCheck }) =>
            completionCheck?.prompt !== question.prompt &&
            completionCheck?.promptVi !== question.promptVi,
        ),
      );
      if (en.correct) {
        assert.ok(vi.correct && en.options && vi.options);
        assert.deepEqual(en.correct, vi.correct);
        assert.equal(
          en.correct.length,
          question.kind === "SINGLE_CHOICE" ? 1 : 2,
        );
        assert.ok(
          en.correct.every((position) => position >= 0 && position < 4),
        );
        assert.equal(new Set(en.options).size, 4);
        assert.equal(new Set(vi.options).size, 4);
      } else {
        assert.ok(en.pairs && vi.pairs);
        for (const pairs of [en.pairs, vi.pairs]) {
          assert.equal(pairs.length, 3);
          assert.equal(new Set(pairs.map(({ left }) => left)).size, 3);
          assert.equal(new Set(pairs.map(({ right }) => right)).size, 3);
        }
      }
    }
  }
});

test("opening lessons teach a foundation, give a distinct transfer task and hide the solution in both languages", () => {
  assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
  for (const lesson of lessons) {
    const check = readCompletionCheck(lesson.completionCheck);
    assert.ok(check?.explanation && check.explanationVi, lesson.key);
    assert.equal(check.options.length, 3);
    assert.equal(new Set(check.optionsVi).size, 3);
    for (const [lang, body] of [lesson.content, lesson.contentVi].entries()) {
      const headings = lang
        ? [
            "## Khái niệm",
            "## Cơ chế",
            "## Ví dụ có lời giải",
            "## Tự luyện tập",
          ]
        : [
            "## Concept",
            "## How it works",
            "## Worked example",
            "## Try it yourself",
          ];
      let previous = -1;
      for (const heading of [
        ...headings,
        "::reading-answer",
        "::end-reading-answer",
      ]) {
        const next = body.indexOf(heading);
        assert.ok(next > previous, `${lesson.key} ${heading}`);
        previous = next;
      }
    }
    const localMaterials = (body: string) =>
      Array.from(
        body.matchAll(/\]\((\/course-materials\/[^)]+)\)/g),
        ([, path]) => path!,
      );
    const localFiles = localMaterials(lesson.content);
    assert.deepEqual(localFiles, localMaterials(lesson.contentVi), lesson.key);
    for (const path of localFiles)
      assert.ok(existsSync(publicFile(path)), path);
  }
});

test("the spreadsheet case reproduces the bilingual answers from the published fixture", () => {
  const filename = `${fintechPractice}/merchant-payout-events.csv`;
  const rows = fixtureRows("merchant-payout-events.csv");
  const sum = (event: string) =>
    rows
      .filter(([, , type]) => type === event)
      .reduce((value, row) => value + Number(row[4]), 0);
  assert.equal(sum("approved"), 450_000);
  assert.equal(sum("merchant_payout"), 316_800);
  assert.deepEqual(
    rows
      .filter(([, , type]) =>
        ["payout_pending", "reversed_before_payout", "declined"].includes(
          type!,
        ),
      )
      .map(([id]) => id),
    ["P02", "P03", "P05"],
  );
  assert.match(ecosystem[1]!.content, /450,000 VND[\s\S]+316,800 VND/);
  assert.match(ecosystem[1]!.contentVi, /450\.000 đồng[\s\S]+316\.800 đồng/);
  assert.ok(ecosystem[1]!.content.includes(filename));
  assert.ok(ecosystem[1]!.contentVi.includes(filename));
});

test("ownership, break-even and credit practice amounts are internally consistent", () => {
  assert.deepEqual(
    [0.75 * 0.75, 0.25 * 0.75, 3 / (9 + 3)].map((v) => v * 100),
    [56.25, 18.75, 25],
  );
  assert.match(funding[0]!.content, /56\.25% \+ 18\.75% \+ 25% = 100%/);
  assert.equal(Math.ceil(13_000_000 / (180_000 - 60_000)), 109);
  assert.equal(109 * 120_000 - 13_000_000, 80_000);
  assert.equal(108 * 120_000 - 13_000_000, -40_000);
  assert.match(
    economics[0]!.contentVi,
    /dư 80\.000 đồng[\s\S]+thiếu 40\.000 đồng/,
  );
  const base = 50_000_000 * 0.02 * 0.3;
  const stress = 50_000_000 * 0.05 * 0.45;
  assert.deepEqual(
    [base, stress, stress - base],
    [300_000, 1_125_000, 825_000],
  );
  assert.match(
    credit[0]!.content,
    /300,000 VND[\s\S]+1,125,000 VND, up 825,000 VND/,
  );
});

test("monitoring uses the original roster for bounds, not the observed case count", () => {
  const [cohort, resolved, late] = [25, 20, 3];
  const rates = [
    late / resolved,
    resolved / cohort,
    late / cohort,
    (late + cohort - resolved) / cohort,
  ];
  assert.deepEqual(
    rates.map((v) => v * 100),
    [15, 80, 12, 32],
  );
  assert.match(monitoring[0]!.contentVi, /15%[\s\S]+80%[\s\S]+12%[\s\S]+32%/);
});

test("discovery separates operator attempts from buyer payments", () => {
  const independent = fixtureRows("discovery-observations.csv").filter(
    ([, segment]) => segment === "independent",
  );
  const operators = independent.filter(([, , role]) => role === "operator");
  const owners = independent.filter(([, , role]) => role === "owner");
  assert.equal(operators.length, 3);
  assert.equal(owners.length, 3);
  assert.deepEqual(
    operators.filter((row) => row[5] === "unassisted").map(([id]) => id),
    ["I01"],
  );
  assert.ok(operators.every((row) => row[7] === ""));
  assert.deepEqual(
    owners.filter((row) => Number(row[7]) > 0).map(([id]) => id),
    ["I04"],
  );
  for (const body of [segments[0]!.content, segments[0]!.contentVi])
    assert.match(body, /I01[^\n]+1\/3[^\n]+I04[^\n]+1\/3/);
});

test("remittance, verified backlog and channel examples reproduce their model answers", () => {
  const net = (
    budget: number,
    senderFee: number,
    rate: number,
    receiverFee: number,
  ) => (budget - senderFee) * rate - receiverFee;
  const a = net(150, 3, 25_100, 0);
  const b = net(150, 0, 24_800, 15_000);
  assert.deepEqual([a, b, b - a], [3_689_700, 3_705_000, 15_300]);
  assert.match(
    sectors[1]!.content,
    /3,689,700 VND[\s\S]+3,705,000 VND[\s\S]+15,300 VND/,
  );
  const backlog = 72 + 18 - 50;
  assert.deepEqual([backlog, backlog - 35], [40, 5]);
  assert.match(competition[1]!.contentVi, /50 = 40, cao hơn trần 5 khoản/);
  assert.deepEqual(
    [10 / 50, 16 / 80, 400_000 / 10, 960_000 / 16],
    [0.2, 0.2, 40_000, 60_000],
  );
  assert.match(opportunity[1]!.contentVi, /40\.000 đồng[\s\S]+60\.000 đồng/);
  assert.deepEqual(
    [11 / 24, 19 / 24].map((value) => (value * 100).toFixed(1)),
    ["45.8", "79.2"],
  );
  assert.match(experiments[0]!.contentVi, /45,8%[\s\S]+79,2%/);
});

test("the delayed receipt moves the cash trough without changing the total collected", () => {
  const rows = fixtureRows("cash-forecast.csv").map((row) => row.map(Number));
  const forecast = (receipts: number[]) => {
    let closing = 12_000_000;
    return rows.map((row, index) => (closing += receipts[index]! - row[3]!));
  };
  const base = rows.map((row) => row[2]!);
  const delay = [base[0]!, base[1]!, 0, base[2]! + base[3]!];
  assert.deepEqual(
    forecast(base),
    [4_000_000, 5_000_000, 6_000_000, 7_000_000],
  );
  const stressed = forecast(delay);
  assert.deepEqual(stressed, [4_000_000, 5_000_000, -6_000_000, 7_000_000]);
  assert.equal(stressed.findIndex((closing) => closing < 3_000_000) + 1, 3);
  assert.equal(3_000_000 - stressed[2]!, 9_000_000);
  assert.match(
    runway[0]!.contentVi,
    /Tuần 3 lần đầu[\s\S]+cần thêm 9 triệu đồng/,
  );
  assert.equal(1_500_000 - (10 + 5 + 2) * 80_000, 140_000);
  assert.match(runway[1]!.content, /1,360,000 VND, leaving 140,000 VND/);
});

test("funding offers are compared after payments due before the milestone", () => {
  assert.deepEqual(
    [65 + 80 - 115 - 19, 65 + 70 - 115, 65 + 80 - 110 - 19],
    [11, 20, 16],
  );
  assert.match(
    capital[0]!.contentVi,
    /11 triệu đồng; E còn[^\n]+20 triệu[^\n]+16 triệu/,
  );
  const day20 = [
    { day: 10, amount: 35, committed: true },
    { day: 35, amount: 25, committed: true },
    { day: 30, amount: 120, committed: false },
  ]
    .filter(({ day, committed }) => day <= 20 && committed)
    .reduce((total, { amount }) => total + amount, 0);
  assert.equal(day20, 35);
  assert.equal(45 - day20, 10);
  assert.match(
    capital[1]!.contentVi,
    /Đến ngày 20 mới chắc có 35 triệu đồng, còn thiếu 10 triệu/,
  );
});

test("credit practice checks stress coverage and the projected portfolio share separately", () => {
  const debtService = 5 + 8;
  const coverage = [70, 62].map(
    (receipts) => (receipts - 44 - 6) / debtService,
  );
  assert.deepEqual(
    coverage.map((value) => value.toFixed(2)),
    ["1.54", "0.92"],
  );
  assert.ok(coverage[1]! < 1.1);
  assert.match(capacity.contentVi, /20\/13 ≈ 1,54 và 12\/13 ≈ 0,92/);

  const shares = [90 + 30, 90].map((group) => group / (300 + 30));
  assert.ok(shares[0]! > 0.35 && shares[1]! < 0.35);
  assert.deepEqual(
    shares.map((share) => (100 * share).toFixed(1)),
    ["36.4", "27.3"],
  );
  assert.match(
    concentration.content,
    /120\/330 ≈ 36\.4%[^\n]+90\/330 ≈ 27\.3%/,
  );
});

test("the canvas workshop uses the correct segment and denominators", () => {
  const rows = fixtureRows("canvas-pilot.csv");
  const summarize = (segment: string) => {
    const invited = rows.filter((row) => row[1] === segment);
    const started = invited.filter((row) => row[3] === "yes");
    return {
      invited: invited.length,
      started: started.length,
      unassisted: started.filter((row) => row[4] === "yes").length,
      flags: started.reduce((total, row) => total + Number(row[5]), 0),
      paid: started.filter((row) => Number(row[6]) > 0).length,
      received: started.reduce((total, row) => total + Number(row[6]), 0),
      approved: started.filter((row) => row[7] === "yes").length,
    };
  };
  assert.equal(new Set(rows.map(([id]) => id)).size, 10);
  assert.ok(
    rows.filter((row) => row[3] === "no").every((row) => row[4] === ""),
  );
  assert.deepEqual(summarize("independent"), {
    invited: 6,
    started: 5,
    unassisted: 4,
    flags: 1,
    paid: 2,
    received: 300_000,
    approved: 5,
  });
  assert.deepEqual(summarize("cooperative"), {
    invited: 4,
    started: 1,
    unassisted: 1,
    flags: 0,
    paid: 0,
    received: 0,
    approved: 0,
  });
  assert.match(
    canvasWorkshop.content,
    /5\/6 started, 4\/5 \(80%\)[^\n]+one false flag[^\n]+300,000 VND/,
  );
  assert.match(canvasWorkshop.contentVi, /1\/4 bắt đầu, 1\/1 tự xong/);
  const contribution = (volume: number) => 160_000 - 30_000 - 500 * volume;
  assert.deepEqual([contribution(160), contribution(280)], [50_000, -10_000]);
  assert.match(canvasDesign[2]!.contentVi, /50\.000 đồng[^\n]+−10\.000 đồng/);
});

test("the pilot file stays visible and only the workshop solution starts hidden", () => {
  const path = `${fintechPractice}/canvas-pilot.csv`;
  for (const body of [canvasWorkshop.content, canvasWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    const answers = blocks.filter((block) => block.kind === "answer");
    assert.equal(answers.length, 1);
    assert.match(answers[0]!.content, /4\/5 \(80%\)/);
    assert.ok(!answers[0]!.content.includes(path));
    const visible = blocks
      .filter((block) => block.kind === "text")
      .map(({ content }) => content)
      .join("\n");
    assert.ok(visible.includes(path));
    assert.doesNotMatch(visible, /4\/5 \(80%\)/);
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [canvasWorkshop.key],
  );
});

for (const pool of [
  canvasReview,
  economicsReview,
  discoveryReview,
  ecosystemReview,
  competitionReview,
  underwritingReview,
  fundingReview,
  riskReview,
])
  test(`${pool.id} supports ten disjoint timed draws with bilingual scoring`, () => {
    const { blueprint, questions, seconds } = composeAssessment(
      `${pool.id}-review`,
      [pool],
      "SECTION_REVIEW",
    );
    assert.equal(questions.length, 100);
    assert.equal(seconds, 32 * 60);
    const used = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const drawn = drawQuestions(blueprint, questions, used, (items) =>
        attempt % 2 ? items : [...items].reverse(),
      );
      assert.equal(drawn.length, 10);
      const answers: Answers = {};
      for (const question of drawn) {
        assert.ok(!used.has(question.id));
        used.add(question.id);
        assert.ok(
          question.vi?.prompt && question.vi.prompt !== question.prompt,
        );
        if (question.kind === "MATCHING") {
          assert.equal(question.vi.left.length, 3);
          answers[question.id] = Object.fromEntries(
            question.matchIds.map((id, index) => [String(index), id]),
          );
        } else {
          assert.equal(question.vi.options.length, 4);
          const correct = question.definition.correct!;
          answers[question.id] =
            question.kind === "SINGLE_CHOICE"
              ? String(correct[0])
              : correct.map(String);
        }
      }
      assert.equal(
        drawn.reduce((total, question) => total + question.points, 0),
        22,
      );
      assert.equal(scoreAttempt(drawn, answers), 10);
      assert.equal(scoreAttempt(drawn, {}), 0);
    }
    assert.equal(used.size, 100);
  });

test("option reserves and preference rules change the comparison even at the same headline price", () => {
  const start = 600_000;
  const optionPool = 150_000;
  const price = 9_000_000_000 / (start + optionPool);
  const issued = 3_000_000_000 / price;
  assert.deepEqual([price, issued], [12_000, 250_000]);
  assert.deepEqual(
    [start, optionPool, issued].map(
      (shares) => shares / (start + optionPool + issued),
    ),
    [0.6, 0.15, 0.25],
  );
  assert.match(
    investmentTerms[0]!.contentVi,
    /nhóm sáng lập 60%, quỹ 15%, nhà đầu tư 25%/,
  );

  const distributable = 5_000_000_000;
  const preference = 1_500_000_000;
  const ownership = 0.2;
  const nonParticipating = Math.max(
    Math.min(preference, distributable),
    ownership * distributable,
  );
  const participating =
    Math.min(preference, distributable) +
    ownership * Math.max(0, distributable - preference);
  assert.deepEqual(
    [
      nonParticipating,
      distributable - nonParticipating,
      participating,
      distributable - participating,
    ],
    [1_500_000_000, 3_500_000_000, 2_200_000_000, 2_800_000_000],
  );
  assert.match(
    investmentTerms[2]!.content,
    /Non-participating:[^\n]+3\.5 billion[^\n]+Participating:[^\n]+2\.2 billion[^\n]+2\.8 billion/,
  );
});

test("the milestone workbook reconciles balances and minimum raises in both languages", () => {
  const rows = fixtureRows("raise-milestones.csv").map((row) =>
    row.map(Number),
  );
  const balances = (downside: boolean, deferrable: boolean) => {
    let balance = 75_000_000;
    return rows.map(([, committed, optional, base, stressed]) => {
      balance +=
        (downside ? stressed! : base!) -
        committed! -
        (deferrable ? optional! : 0);
      return balance / 1_000_000;
    });
  };
  const base = balances(false, true);
  const stress = balances(true, true);
  const focused = balances(true, false);
  assert.deepEqual(base, [29, -25, -73, -88]);
  assert.deepEqual(stress, [27, -32, -89, -114]);
  assert.deepEqual(focused, [35, -12, -49, -74]);
  assert.deepEqual(
    [base, stress, focused].map((values) => 20 - Math.min(75, ...values)),
    [108, 134, 94],
  );
  const findAnswer = (body: string) =>
    readingBlocks(body).find(({ kind }) => kind === "answer")?.content;
  assert.match(
    findAnswer(pitchEvidence[0]!.content) ?? "",
    /108 million[^\n]+134 million[^\n]+94 million/,
  );
  assert.match(
    findAnswer(pitchEvidence[0]!.contentVi) ?? "",
    /108 triệu[^\n]+134 triệu[^\n]+94 triệu/,
  );
  const file = `${fintechPractice}/raise-milestones.csv`;
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(file))
      .map(({ key }) => key),
    [pitchEvidence[0]!.key],
  );
  assert.match(
    findAnswer(pitchEvidence[1]!.contentVi) ?? "",
    /10\/16[^\n]+4\/16[^\n]+400\.000 đồng/,
  );
});

test("monitoring distinguishes workload, outstanding exposure, and changes in portfolio mix", () => {
  const principal = [18, 35, 7].reduce((total, amount) => total + amount, 0);
  assert.deepEqual([3 / 20, principal / 300, 1 + 4 + 2], [0.15, 0.2, 7]);
  const pilots = [
    [9, 60, 2, 40],
    [4, 20, 8, 80],
  ] as const;
  assert.deepEqual(
    pilots.map(([x, nx, y, ny]) => (x + y) / (nx + ny)),
    [0.11, 0.12],
  );
  const commonMix = (x: number, nx: number, y: number, ny: number) =>
    Math.round(((0.6 * x) / nx + (0.4 * y) / ny) * 100);
  assert.deepEqual(
    pilots.map(([x, nx, y, ny]) => commonMix(x, nx, y, ny)),
    [11, 16],
  );
  const solution = (body: string) =>
    readingBlocks(body).find(({ kind }) => kind === "answer")?.content ?? "";
  for (const [en, vi, expected] of [
    [
      monitoringDiagnostics[0]!.content,
      monitoringDiagnostics[0]!.contentVi,
      /15%[^\n]+20%[^\n]+7 (?:million VND|triệu đồng)/,
    ],
    [
      monitoringDiagnostics[1]!.content,
      monitoringDiagnostics[1]!.contentVi,
      /11%[^\n]+12%[^\n]+60\/40[^\n]+11%[^\n]+16%/,
    ],
  ] as const) {
    assert.match(solution(en), expected);
    assert.match(solution(vi), expected);
  }
});

test("a later exposure change invalidates restart eligibility without changing frozen day-30 evidence", () => {
  const rows = fixtureRows("restart-evidence.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, 12);
  const assess = (report: number, signed = false) => {
    const status = (row: string[]) => row[report === 0 ? 3 : 4];
    const mature = rows.filter((row) => row[1] === "mature");
    const verified = mature.filter((row) =>
      ["late", "on_time"].includes(status(row)!),
    );
    const late = verified.filter((row) => status(row) === "late").length;
    const total = rows.reduce((sum, row) => sum + Number(row[5 + report]), 0);
    const linked = rows
      .filter((row) => row[2] === "yes")
      .reduce((sum, row) => sum + Number(row[5 + report]), 0);
    const reasons = [
      10 * verified.length < 9 * mature.length && "coverage",
      5 * late > verified.length && "late rate",
      100 * linked > 38 * total && "concentration",
    ].filter(Boolean);
    return {
      counts: [mature.length, verified.length, late],
      bounds: [
        late / mature.length,
        (late + mature.length - verified.length) / mature.length,
      ],
      money: [linked, total].map((n) => n / 1_000_000),
      reasons,
      decision: reasons.length ? "pause" : signed ? "restart" : "refer",
    };
  };
  const reports = [0, 1, 2, 3].map((i) => assess(i));
  assert.deepEqual(
    reports.map(({ counts, money, reasons, decision }) => [
      counts,
      money,
      reasons,
      decision,
    ]),
    [
      [[10, 8, 1], [84, 210], ["coverage", "concentration"], "pause"],
      [[10, 10, 2], [84, 210], ["concentration"], "pause"],
      [[10, 10, 2], [69, 195], [], "refer"],
      [[10, 10, 2], [69, 175], ["concentration"], "pause"],
    ],
  );
  assert.deepEqual(
    reports.slice(0, 2).map(({ bounds }) => bounds),
    [
      [0.1, 0.3],
      [0.2, 0.2],
    ],
  );
  assert.equal(assess(2, true).decision, "restart");
  assert.equal(assess(3, true).decision, "pause");
  const path = `${fintechPractice}/restart-evidence.csv`;
  for (const body of [restartWorkshop.content, restartWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /8\/10[^\n]+12[.,]5%[^\n]+84\/210[^\n]+10\/10[^\n]+2\/10[^\n]+69\/195[^\n]+69\/175/,
    );
    assert.ok(!solution.includes(path));
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [restartWorkshop.key],
  );
});

test("financing offers preserve the cash low, conditionality and post-pilot obligations", () => {
  const rows = fixtureRows("financing-offers.csv").map((row) =>
    row.map(Number),
  );
  const million = 1_000_000;
  const forecast = (
    offer: "loan" | "staged" | "accepted" | "equity" | "late",
    shifted = 0,
  ) => {
    let cash = 32 * million;
    return rows
      .slice(0, 5)
      .map(
        ([
          week,
          receipts,
          costs,
          gross,
          fee,
          repayment,
          confirmed,
          conditional,
          equity,
        ]) => {
          cash += receipts! - costs!;
          switch (offer) {
            case "loan":
              cash += gross! - fee! - repayment!;
              break;
            case "staged":
              cash += confirmed!;
              break;
            case "accepted":
              cash += confirmed! + conditional!;
              break;
            case "equity":
              cash += equity!;
              break;
            case "late":
              cash += equity!;
              if (week === 1) cash += (-10 + shifted) * million;
              if (week === 2) cash -= shifted * million;
              if (week === 3) cash += 10 * million;
              break;
          }
          return cash / million;
        },
      );
  };
  const paths = [
    forecast("loan"),
    forecast("staged"),
    forecast("accepted"),
    forecast("equity"),
    forecast("late"),
  ];
  assert.deepEqual(paths, [
    [65, 41, 8, -19, -17],
    [59, 35, 16, 3, 19],
    [59, 35, 16, 39, 55],
    [20, 51, 32, 19, 35],
    [10, 41, 32, 19, 35],
  ]);
  assert.deepEqual(
    paths.map((path) => [
      path.findIndex((cash) => cash < 12) + 1,
      Math.max(0, 12 - Math.min(...path)),
    ]),
    [
      [3, 31],
      [4, 9],
      [0, 0],
      [0, 0],
      [1, 2],
    ],
  );
  assert.deepEqual(forecast("late", 2), [12, 41, 32, 19, 35]);
  assert.ok(forecast("late", 1)[0]! < 12);
  const net = rows.reduce((sum, row) => sum + row[3]! - row[4]!, 0);
  const payments = rows.reduce((sum, row) => sum + row[5]!, 0);
  assert.deepEqual(
    [net, payments, payments - net, rows[5]![5]],
    [45, 56, 11, 14].map((n) => n * million),
  );
  const path = `${fintechPractice}/financing-offers.csv`;
  for (const body of [financingWorkshop.content, financingWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(path),
      ),
    );
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /65, 41, 8, −19[^\n]+59, 35, 16, 3[^\n]+59, 35, 16, 39[^\n]+20, 51, 32, 19[^\n]+10, 41, 32, 19/,
    );
    assert.ok(!solution.includes(path));
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(path))
      .map(({ key }) => key),
    [financingWorkshop.key],
  );
});

test("origination separates incomplete data, capacity failure and the approval route", () => {
  const cases = [
    [3, 1.38, 14],
    [4, 1.12, 12],
    [4, 1.26, 17],
    [4, 1.3, 21],
  ] as const;
  assert.deepEqual(
    cases.map(([weeks, dscr, amount]) =>
      weeks < 4
        ? "incomplete"
        : dscr < 1.2
          ? "capacity"
          : amount > 18
            ? "limit"
            : "review",
    ),
    ["incomplete", "capacity", "review", "limit"],
  );
  const answer = readingBlocks(underwritingPolicy[0]!.contentVi).find(
    ({ kind }) => kind === "answer",
  );
  assert.match(
    answer?.content ?? "",
    /A chờ[^\n]+B không đạt[^\n]+C đạt[^\n]+D vượt trần/,
  );
  assert.equal((9 / 20 - 2 / 20) * 100, 35);
  assert.match(
    underwritingPolicy[1]!.contentVi,
    /10% so với 45%, chênh 35 điểm phần trăm/,
  );
});

test("monitoring computes arrears and stress separately from account treatment", () => {
  const appliedToFirst = Math.min(2, 3);
  const appliedToSecond = 3 - appliedToFirst;
  assert.deepEqual([3 - appliedToSecond, 22 - 20], [2, 2]);
  assert.match(
    riskTriggers[0]!.contentVi,
    /còn thiếu 2 triệu đồng và quá hạn 2 ngày/,
  );
  const base = [60 * 0.03 * 0.3, 140 * 0.02 * 0.4];
  const stress = [60 * 0.08 * 0.5, 140 * 0.03 * 0.4];
  const [first, second] = stress.map((amount, index) => amount - base[index]!);
  assert.deepEqual(
    [base[0]! + base[1]!, stress[0]! + stress[1]!, first!, second!].map(
      (value) => value.toFixed(2),
    ),
    ["1.66", "4.08", "1.86", "0.56"],
  );
  assert.match(
    riskTriggers[1]!.contentVi,
    /1,66 triệu[^\n]+4,08 triệu[^\n]+1,86 triệu[^\n]+0,56 triệu/,
  );
  assert.match(
    riskTriggers[2]!.contentVi,
    /phải trả 6 triệu[^\n]+chỉ có 5 triệu/,
  );
});

test("loan transitions preserve original counts and keep exits distinct from cures", () => {
  const late = [2, 3, 1, 0];
  const current = [7, 2, 0, 1];
  const lateAtStart = late.reduce((total, n) => total + n, 0);
  const currentAtStart = current.reduce((total, n) => total + n, 0);
  const lateAtEnd = late[1]! + current[1]!;
  assert.deepEqual(
    [lateAtStart, currentAtStart, lateAtEnd, lateAtEnd + late[2]!],
    [6, 10, 5, 6],
  );
  assert.equal(current[1]! / currentAtStart, 0.2);
  assert.equal(((100 * late[0]!) / lateAtStart).toFixed(1), "33.3");
  assert.match(statusMovement.contentVi, /2\/6 ≈ 33,3%[^\n]+2\/10 = 20%/);
});

test("the pilot workshop measures data coverage and portfolio concentration on different populations", () => {
  const rows = fixtureRows("credit-pilot-gates.csv");
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length);
  const day30 = rows.filter(
    (row) => row[1] === "first" && Number(row[2]) === 30,
  );
  const verified = day30.filter(
    (row) => row[5] === "late" || row[5] === "on_time",
  );
  const late = verified.filter((row) => row[5] === "late").length;
  const total = rows.reduce((sum, row) => sum + Number(row[4]), 0);
  const platform = rows
    .filter((row) => row[3] === "platform")
    .reduce((sum, row) => sum + Number(row[4]), 0);
  assert.deepEqual(
    [day30.length, verified.length, late, total, platform],
    [8, 6, 1, 155_000_000, 72_000_000],
  );
  const coverage = verified.length / day30.length;
  const observedLate = late / verified.length;
  const lower = late / day30.length;
  const upper = (late + day30.length - verified.length) / day30.length;
  assert.deepEqual([coverage, lower, upper], [0.75, 0.125, 0.375]);
  assert.deepEqual(
    [coverage < 0.85, observedLate > 0.2, platform / total > 0.4],
    [true, false, true],
  );
  const file = `${fintechPractice}/credit-pilot-gates.csv`;
  for (const body of [pilotControls.content, pilotControls.contentVi]) {
    const solution = readingBlocks(body).find(({ kind }) => kind === "answer");
    assert.ok(solution && !solution.content.includes(file));
    assert.match(
      solution.content,
      /75%[^\n]+16[.,]7%[^\n]+12[.,]5%[^\n]+37[.,]5%[^\n]+46[.,]5%/,
    );
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(file))
      .map(({ key }) => key),
    [pilotControls.key],
  );
});

test("the capstone is separate from worked lessons and both languages use its own inputs", () => {
  for (const filename of ["capstone-funding.csv", "capstone-portfolio.csv"]) {
    const path = `${fintechPractice}/${filename}`;
    assert.ok(existsSync(publicFile(path)));
    assert.ok(fintechCapstoneDraft.content.includes(path));
    assert.ok(fintechCapstoneDraft.contentVi.includes(path));
    assert.ok(
      lessons.every(
        ({ content, contentVi }) =>
          !content.includes(path) && !contentVi.includes(path),
      ),
    );
  }
  assert.ok(lessons.every(({ key }) => key !== fintechCapstoneDraft.id));
  assert.doesNotMatch(
    fintechCapstoneDraft.content,
    /::reading-answer|CAPSTONE-KEY/,
  );
  assert.doesNotMatch(
    fintechCapstoneDraft.contentVi,
    /::reading-answer|CAPSTONE-KEY/,
  );
});

test("pricing exercises reconcile fee bases, promotion thresholds, mix and step costs", () => {
  const processed = 500_000_000;
  const earned = processed * 0.008;
  const cost = processed * 0.0044 + 500 * 900;
  assert.deepEqual(
    [earned, cost, earned - cost],
    [4_000_000, 2_650_000, 1_350_000],
  );
  assert.match(
    pricing[0]!.contentVi,
    /4 triệu đồng[^\n]+2,65 triệu[^\n]+1,35 triệu/,
  );

  const target = 80 * (210_000 - 90_000);
  const discountMargin = 180_000 - 90_000;
  assert.equal(Math.ceil((target + 450_000) / discountMargin), 112);
  assert.equal(108 * discountMargin - 450_000 - target, -330_000);
  assert.match(pricing[1]!.contentVi, /112\.[^\n]+thiếu 330\.000 đồng/);

  const mix1 = Math.ceil(7_600_000 / (40_000 + 100_000));
  const mix2 = Math.ceil(7_600_000 / (3 * 40_000 + 100_000));
  assert.deepEqual([mix1 * 2, mix2 * 4], [110, 140]);
  assert.match(
    mixAndCapacity[0]!.contentVi,
    /tổng 110 khách[^\n]+tổng 140 khách/,
  );
  assert.deepEqual(
    [90 * 95_000 - 7_600_000, 91 * 95_000 - 11_400_000],
    [950_000, -2_755_000],
  );
  assert.match(
    mixAndCapacity[1]!.contentVi,
    /950\.000 đồng[^\n]+2\.755\.000 đồng/,
  );
  const newPaid = 110 - (96 - 12 + 3);
  assert.deepEqual(
    [newPaid, Math.ceil(newPaid / 0.25), Math.ceil(newPaid / 0.15)],
    [23, 92, 154],
  );
  assert.match(
    throughput.contentVi,
    /23 quầy trả lần đầu[^\n]+92 quầy[^\n]+154 quầy/,
  );
});

test("the pricing workbook uses all paid plans in each scenario and applies the capacity jump once", () => {
  const rows = fixtureRows("plan-economics.csv");
  const band = (minutes: number) =>
    minutes <= 1200 ? 9_800_000 : minutes <= 1550 ? 11_500_000 : undefined;
  const simulate = (scenario: string) => {
    const records = rows.filter((row) => row[0] === scenario);
    assert.equal(records.length, 2);
    assert.equal(new Set(records.map((row) => row[1])).size, records.length);
    const totals = records.reduce(
      (sum, row) => {
        const [accounts, price, perAccount, minutes] = row.slice(2).map(Number);
        return {
          accounts: sum.accounts + accounts!,
          revenue: sum.revenue + accounts! * price!,
          costs: sum.costs + accounts! * perAccount!,
          minutes: sum.minutes + accounts! * minutes!,
        };
      },
      { accounts: 0, revenue: 0, costs: 0, minutes: 0 },
    );
    const fixed = band(totals.minutes);
    assert.ok(fixed !== undefined);
    const contribution = totals.revenue - totals.costs;
    const operating =
      contribution - fixed - (scenario === "base" ? 0 : 450_000);
    return [
      totals.accounts,
      totals.revenue,
      totals.costs,
      contribution,
      totals.minutes,
      operating,
    ];
  };
  assert.deepEqual(
    [band(1200), band(1201), band(1550), band(1551)],
    [9_800_000, 11_500_000, 11_500_000, undefined],
  );
  assert.deepEqual(
    simulate("base"),
    [114, 21_910_000, 11_140_000, 10_770_000, 1110, 970_000],
  );
  assert.deepEqual(
    simulate("promo"),
    [144, 25_110_000, 14_000_000, 11_110_000, 1386, -840_000],
  );
  assert.deepEqual(
    simulate("promo_downside"),
    [134, 23_070_000, 12_940_000, 10_130_000, 1270, -1_820_000],
  );
  const file = `${fintechPractice}/plan-economics.csv`;
  for (const body of [pricingWorkshop.content, pricingWorkshop.contentVi]) {
    const blocks = readingBlocks(body);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(file),
      ),
    );
    const answer = blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.doesNotMatch(answer, /plan-economics\.csv/);
    assert.match(answer, /970[,.]000[^\n]+840[,.]000[^\n]+1[,.]82/);
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(file))
      .map(({ key }) => key),
    [pricingWorkshop.key],
  );
});

test("the capstone's financing and portfolio cases independently reproduce the instructor key", () => {
  const key = readFileSync(
    new URL("./CAPSTONE-KEY.md", import.meta.url),
    "utf8",
  );
  const forecast = (receipt: number, defer: boolean) => {
    let balance = 52_000_000;
    return fixtureRows("capstone-funding.csv").map((raw) => {
      const row = raw.map(Number);
      balance += row[receipt]! - row[1]! + (defer ? row[2]! : 0);
      return balance / 1_000_000;
    });
  };
  const schedules = [forecast(3, false), forecast(4, false), forecast(4, true)];
  assert.deepEqual(schedules, [
    [26, 1, -7, 5],
    [23, -11, -31, -35],
    [23, -3, -17, -21],
  ]);
  assert.deepEqual(
    schedules.map((values) => 18 - Math.min(...values)),
    [25, 53, 39],
  );
  assert.match(
    key,
    /\| Base, full scope\s+\|\s+26\s+\|\s+1\s+\|\s+-7\s+\|\s+5\s+\|\s+25\s+\|/,
  );
  assert.match(
    key,
    /\| Downside, narrower scope\s+\|\s+23\s+\|\s+-3\s+\|\s+-17\s+\|\s+-21\s+\|\s+39\s+\|/,
  );
  const loans = fixtureRows("capstone-portfolio.csv");
  assert.equal(new Set(loans.map(([id]) => id)).size, loans.length);
  const total = loans.reduce((sum, row) => sum + Number(row[3]), 0);
  const shared = loans
    .filter((row) => row[2] === "yes")
    .reduce((sum, row) => sum + Number(row[3]), 0);
  assert.deepEqual([shared, total], [47_000_000, 100_000_000]);
  const before = loans.filter((row) => row[1] === "30").map((row) => row[4]);
  const after = loans
    .filter((row) => row[1] === "30")
    .map((row) => (row[0] === "F03" ? "on_time" : row[4]));
  const metrics = (outcomes: (string | undefined)[]) => {
    const size = outcomes.length;
    const unknown = outcomes.filter((status) => status === "unresolved").length;
    const late = outcomes.filter((status) => status === "late").length;
    const coverage = (size - unknown) / size;
    const observed = late / (size - unknown);
    return {
      rates: [
        coverage,
        observed,
        late / size,
        (late + unknown) / size,
        shared / total,
      ],
      gates: [coverage < 0.8, observed > 0.3, shared / total > 0.45],
    };
  };
  assert.deepEqual(metrics(before), {
    rates: [0.75, 2 / 6, 0.25, 0.5, 0.47],
    gates: [true, true, true],
  });
  assert.deepEqual(metrics(after), {
    rates: [0.875, 2 / 7, 0.25, 0.375, 0.47],
    gates: [false, false, true],
  });
  assert.match(key, /87\.5%[^\n]+28\.6%[^\n]+37\.5%[^\n]+47%/);
});

test("origination fixture distinguishes hard blocks, equality and a documented change", () => {
  const rows = fixtureRows("origination-cases.csv");
  type Route =
    "permission" | "evidence" | "schedule" | "capacity" | "amount" | "review";
  const route = (row: string[], revised?: number): Route => {
    const [, weeks, permission, stress, essential, previous, next, request] =
      row;
    if (permission !== "yes") return "permission";
    if (Number(weeks) < 4) return "evidence";
    const proposed = revised ?? Number(next);
    const due = Number(previous) + proposed;
    if (!due || proposed <= 0) return "schedule";
    const available = Number(stress) - Number(essential);
    if (available * 5 < due * 6) return "capacity";
    if (Number(request) > 18_000_000) return "amount";
    return "review";
  };
  assert.ok(rows.every((row) => row.length === 8));
  assert.equal(new Set(rows.map(([id]) => id)).size, rows.length);
  assert.deepEqual(
    rows.map((row) => route(row)),
    [
      "review",
      "evidence",
      "permission",
      "capacity",
      "amount",
      "review",
      "schedule",
    ],
  );
  const changed = rows.find(([id]) => id === "U04")!;
  assert.equal(route(changed, 2_400_000), "review");
  assert.equal(route(changed), "capacity");
  const href = `${fintechPractice}/origination-cases.csv`;
  for (const text of [
    underwritingWorkshop.content,
    underwritingWorkshop.contentVi,
  ]) {
    const blocks = readingBlocks(text);
    const solution =
      blocks.find(({ kind }) => kind === "answer")?.content ?? "";
    assert.match(
      solution,
      /U01:[^\n]+U02:[^\n]+U03:[^\n]+U04:[^\n]+U05:[^\n]+U06:[^\n]+U07:/,
    );
    assert.match(solution, /1[.,]20[^\n]+1[.,]22/);
    assert.ok(
      blocks.some(
        ({ kind, content }) => kind === "text" && content.includes(href),
      ),
    );
    assert.ok(!solution.includes(href));
  }
  assert.deepEqual(
    lessons
      .filter(({ content }) => content.includes(href))
      .map(({ key }) => key),
    [underwritingWorkshop.key],
  );
});

test("repayment examples distinguish cash sources, total cost and connected commitments", () => {
  assert.equal(71 - 53, 18);
  assert.equal(18 - (8 + 11), -1);
  assert.match(
    originationEvidence[0]!.contentVi,
    /71 − 53 = 18 triệu đồng[^\n]+thiếu 1 triệu/,
  );
  assert.deepEqual(
    [(13 / (4 + 7.5)).toFixed(2), (13 / (4 + 6.2)).toFixed(2)],
    ["1.13", "1.27"],
  );
  assert.equal((4 * 6.2 - 3 * 7.5).toFixed(1), "2.3");
  assert.match(
    originationEvidence[1]!.contentVi,
    /1,13[^\n]+1,27[^\n]+2,3 triệu/,
  );
  const connected = (72 + 18 + 30) / (300 + 30 + 30);
  const separate = (72 + 18) / (300 + 30 + 30);
  assert.ok(connected > 0.32 && separate < 0.32);
  assert.equal(separate, 0.25);
  assert.match(commitmentLimits.contentVi, /33,33…%[^\n]+25%, trong trần/);
});
