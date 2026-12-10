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
import { canvasReview } from "./canvas-review";
import { canvasWorkshop } from "./canvas-workshop";
import { ecosystem } from "./ecosystem";
import { funding } from "./funding";
import { credit } from "./credit";
import { capacity, concentration } from "./credit-decisions";
import { fintechPractice } from "./model";
import { economics } from "./economics";
import { monitoring } from "./monitoring";
import { ecosystemReviewDraft } from "./ecosystem-review";
import { competitionReviewDraft } from "./competition-review";
import { competition } from "./competition";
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

test("draft reviews keep bilingual answers aligned without reusing quick-check prompts", () => {
  for (const [pool, count] of [
    [ecosystemReviewDraft, 8],
    [competitionReviewDraft, 17],
    [canvasReview, 100],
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

test("the Canvas section review supports ten disjoint timed draws with bilingual scoring", () => {
  const { blueprint, questions, seconds } = composeAssessment(
    "fintech-entrepreneurship-canvas-review",
    [canvasReview],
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
      assert.ok(question.vi?.prompt && question.vi.prompt !== question.prompt);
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
