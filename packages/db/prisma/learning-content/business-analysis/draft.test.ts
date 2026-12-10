import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { readingHeadings } from "../reading-structure";
import { businessEnterprise } from "./enterprise";
import { enterpriseReview } from "./enterprise-review";
import { businessFeasibility } from "./feasibility";
import { feasibilityReview } from "./feasibility-review";
import { businessPlanning } from "./planning";
import { planningReview } from "./planning-review";
import { businessChangeControl } from "./change-control";
import { changeControlReview } from "./change-review";
import { businessElicitation } from "./elicitation";
import { elicitationReview } from "./elicitation-review";
import { businessPrototyping } from "./prototyping";
import { prototypeReview } from "./prototype-review";
import { businessValidation } from "./validation";
import { validationReview } from "./validation-review";
import { baPractice } from "./model";
import { businessProfession } from "./profession";
import { professionReview } from "./profession-review";

const download = baPractice + "/receipt-evidence.csv";
const enterpriseDownload = baPractice + "/enterprise-service-pilot.csv";
const planningDownload = baPractice + "/planning-work-plan.csv";
const traceDownload = baPractice + "/requirement-impact-register.csv";
const elicitationDownload = baPractice + "/elicitation-evidence-log.csv";
const prototypeDownload = baPractice + "/prototype-legacy-cases.csv";
const acceptanceDownload = baPractice + "/validation-acceptance.csv";
const cashDownload = baPractice + "/feasibility-cash-timetable.csv";
const exposureDownload = baPractice + "/prototype-first-exposure.csv";
const surveyDownload = baPractice + "/elicitation-survey-reach.csv";
const shiftDownload = baPractice + "/enterprise-shift-workload.csv";
const cutoverDownload = baPractice + "/change-exception-audit.csv";

test("the draft teaches definitions and method before cases in both languages", () => {
  const modules = [
    businessProfession,
    businessEnterprise,
    businessFeasibility,
    businessPlanning,
    businessChangeControl,
    businessElicitation,
    businessPrototyping,
    businessValidation,
  ];
  assert.deepEqual(
    modules.map(({ lessons }) => lessons.length),
    [18, 21, 22, 19, 19, 17, 19, 23],
  );
  for (const { lessons } of modules) {
    assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
    assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
    const positions = new Set<number>();
    for (const lesson of lessons.slice(1)) {
      assert("completionCheck" in lesson && lesson.completionCheck);
      const { correct, options, optionsVi } = lesson.completionCheck;
      positions.add(correct);
      assert(options[correct] && optionsVi[correct]);
      assert.equal(new Set(options).size, 3);
      assert.equal(new Set(optionsVi).size, 3);
      const links = (body: string) =>
        [...body.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
      assert.deepEqual(
        links(lesson.content),
        links(lesson.contentVi),
        lesson.key,
      );
      for (const [lang, body] of [lesson.content, lesson.contentVi].entries()) {
        const sections = Object.values(readingHeadings).map((labels) =>
          body.indexOf("## " + labels[lang]!),
        );
        assert.equal(sections[0], 0, lesson.key);
        assert(
          sections.every((pos, i) => !i || pos > sections[i - 1]!),
          lesson.key,
        );
        const reference = body.indexOf("[Source]");
        if (reference >= 0)
          assert(
            sections[1]! < reference && reference < sections[2]!,
            lesson.key,
          );
        assert(body.indexOf("::reading-answer") > sections.at(-1)!, lesson.key);
        assert(body.endsWith("::end-reading-answer"), lesson.key);
        const assignedDownloads = links(body).filter(isLessonPracticeFile);
        assert.deepEqual(
          assignedDownloads,
          (
            {
              "audit-receipt-evidence-in-a-worksheet": [download],
              "audit-the-enterprise-pilot-in-a-worksheet": [enterpriseDownload],
              "rehearse-the-requirements-work-plan": [planningDownload],
              "trace-and-triage-a-proposal-in-the-register": [traceDownload],
              "audit-interview-and-record-claims-in-a-worksheet": [
                elicitationDownload,
              ],
              "compare-the-legacy-threshold-to-policy-in-a-worksheet": [
                prototypeDownload,
              ],
              "reconcile-observed-results-with-the-accepted-version": [
                acceptanceDownload,
              ],
              "audit-the-payment-timetable-under-late-receipts": [cashDownload],
              "audit-first-exposure-before-selecting-a-prototype": [
                exposureDownload,
              ],
              "audit-recruitment-and-valid-answers-by-channel": [
                surveyDownload,
              ],
              "audit-workload-and-guardrails-by-service-shift": [shiftDownload],
              "audit-exception-expiry-and-old-case-integrity": [
                cutoverDownload,
              ],
            } as Record<string, string[]>
          )[lesson.key] ?? [],
        );
      }
    }
    assert.deepEqual([...positions].sort(), [0, 1, 2]);
  }
});

test("the receipt worksheet reconciles both reported cohorts and the independent counter comparison", () => {
  assert(isLessonPracticeFile(download));
  const rows = readFileSync(
    new URL("../../../../../apps/web/public" + download, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    rows.shift(),
    "claim_id,cohort,channel,eligible,observed_two_workdays,repeat_inquiries,incomplete_forwarded",
  );
  assert(
    rows.every((row) =>
      /^R\d{3},(baseline|pilot),(counter|email),[01],[01],\d+,[01]$/.test(row),
    ),
  );
  const evidence = rows.map((row) => row.split(","));
  assert.equal(new Set(evidence.map(([id]) => id)).size, evidence.length);
  function metrics(cohort: string, channel?: string) {
    const all = evidence.filter(
      (row) => row[1] === cohort && (!channel || row[2] === channel),
    );
    const selected = all.filter((row) => row[3] === "1" && row[4] === "1");
    return [
      all.length,
      selected.length,
      selected.filter((row) => Number(row[5]) > 0).length,
      selected.reduce((total, row) => total + Number(row[5]), 0),
      selected.filter((row) => row[6] === "1").length,
    ];
  }
  assert.deepEqual(metrics("baseline"), [8, 6, 2, 3, 1]);
  assert.deepEqual(metrics("pilot"), [10, 8, 1, 2, 2]);
  assert.deepEqual(metrics("baseline", "counter"), [4, 3, 1, 2, 1]);
  assert.deepEqual(metrics("pilot", "counter"), [5, 4, 1, 2, 2]);
});

test("enterprise examples distinguish active effort, waiting and a mandatory control", () => {
  const elapsed = (minutes: readonly number[]) =>
    minutes.reduce((sum, n) => sum + n, 0);
  assert.equal(elapsed([6, 54, 9]), 69);
  assert.equal(elapsed([6, 9]), 15);
  const options = [
    { minutes: [8, 36, 10], retainsCheck: true },
    { minutes: [4, 36, 13], retainsCheck: true },
    { minutes: [8, 18, 10], retainsCheck: true },
    { minutes: [4, 0, 10], retainsCheck: false },
  ];
  assert.deepEqual(
    options.map(({ minutes }) => elapsed(minutes)),
    [54, 53, 36, 14],
  );
  assert.deepEqual(
    options.map(
      ({ minutes, retainsCheck }) => retainsCheck && elapsed(minutes) <= 40,
    ),
    [false, false, true, false],
  );
  assert.equal(elapsed([8, 24, 10]), 42);
  assert.equal(Math.ceil(0.9 * 80) - 54, 18);
});

test("feasibility examples reconcile cash, capacity, discounting and rolling forecast errors", () => {
  assert.equal(50 + 8 + 5 - (24 + 12), 27);
  assert.equal((5 * 240) / 60 - 6, 14);
  assert.equal(6 * 150_000 - 300_000, 600_000);
  const npv = (cost: number, flow: number) =>
    Math.round(100 * (-cost + flow / 1.1 + flow / 1.1 ** 2)) / 100;
  assert.equal(npv(45, 30), 7.07);
  assert.equal(npv(36, 22), 2.18);
  assert.equal(Math.ceil(4_300_000 / 18_000), 239);
  assert.equal(230 * 18_000 - 4_300_000, -160_000);
  assert.equal(0.75 * (2 * 30 + 5 * 8) + 0.25 * (2 * 54 + 5 * 20), 127);
  assert.equal(2 * (0.75 * 30 + 0.25 * 54) + 5 * (0.75 * 8 + 0.25 * 20), 127);
  assert.deepEqual([125 - (2 * 40 + 5 * 8), 230 - (4 * 40 + 11 * 8)], [5, -18]);
  const score = (speed: number, adoption: number, weight: number) =>
    Math.round(10 * (speed * weight + adoption * (1 - weight))) / 10;
  assert.deepEqual([score(3, 5, 0.6), score(5, 3, 0.6)], [3.8, 4.2]);
  assert.deepEqual([score(4, 3, 0.7), score(3, 5, 0.7)], [3.7, 3.6]);
  assert.deepEqual([score(4, 3, 0.5), score(3, 5, 0.5)], [3.5, 4]);
  const forecastErrors = (series: number[], lag: number) =>
    series
      .slice(4)
      .map((actual, index) => Math.abs(actual - series[4 + index - lag]!));
  assert.deepEqual(forecastErrors([28, 55, 30, 59, 31, 64], 1), [28, 33]);
  assert.deepEqual(forecastErrors([28, 55, 30, 59, 31, 64], 2), [1, 5]);
  assert.deepEqual(forecastErrors([22, 47, 24, 54, 25, 57], 1), [29, 32]);
  assert.deepEqual(forecastErrors([22, 47, 24, 54, 25, 57], 2), [1, 3]);
});

test("the enterprise worksheet keeps overdue cases and checks two different denominators", () => {
  const records = readFileSync(
    new URL(
      "../../../../../apps/web/public" + enterpriseDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [id, period, , , decision, due, check, scope] = line.split(",");
      return {
        id,
        period,
        decision: decision ? Number(decision) : null,
        due: Number(due),
        check: check === "1",
        scope,
      };
    });
  assert.equal(new Set(records.map(({ id }) => id)).size, records.length);
  function measure(period: string, cutoff: number) {
    const eligible = records.filter(
      (r) => r.period === period && r.scope === "standard",
    );
    const due = eligible.filter((r) => r.due <= cutoff);
    const decided = eligible.filter(
      (r) => r.decision !== null && r.decision <= cutoff,
    );
    return [
      due.length,
      due.filter((r) => r.decision !== null && r.decision <= r.due).length,
      decided.length,
      decided.filter((r) => !r.check).length,
    ];
  }
  assert.deepEqual(measure("baseline", 60), [5, 3, 4, 0]);
  assert.deepEqual(measure("pilot", 60), [5, 4, 4, 1]);
  assert.deepEqual(measure("baseline", 45), [3, 1, 3, 0]);
  assert.deepEqual(measure("pilot", 45), [3, 3, 3, 1]);
});

test("the planning worksheet separates effort from approval timing and optional prototype work", () => {
  const lines = readFileSync(
    new URL(
      "../../../../../apps/web/public" + planningDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    lines.shift(),
    "id,work,prerequisites,analyst_hours,reviewer_hours,ready_day,window",
  );
  const rows = new Map(
    lines.map((line) => {
      const [id, , requirements, analyst, reviewer, ready] = line.split(",");
      return [
        id!,
        {
          prerequisites: requirements?.split(";").filter(Boolean) ?? [],
          analyst: Number(analyst),
          reviewer: Number(reviewer),
          ready: Number(ready),
        },
      ] as const;
    }),
  );
  const critical = new Set<string>();
  function visit(id: string) {
    if (critical.has(id)) return;
    critical.add(id);
    for (const parent of rows.get(id)!.prerequisites) visit(parent);
  }
  visit("H");
  assert(!critical.has("F"));
  const core = [...critical].map((id) => rows.get(id)!);
  const sum = (entries: typeof core) =>
    entries.reduce(
      ([analyst, review], row) => [
        analyst! + row.analyst,
        review! + row.reviewer,
      ],
      [0, 0],
    );
  assert.deepEqual(sum(core), [17, 4]);
  assert.deepEqual(sum([...rows.values()]), [20, 5]);
  assert.equal(
    [3, 6].find((slot) => slot > Math.max(...core.map(({ ready }) => ready))),
    6,
  );
});

test("the impact register keeps the effective version and follows downstream dependencies", () => {
  const rows = readFileSync(
    new URL("../../../../../apps/web/public" + traceDownload, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [id, , version, status, parent, owner] = line.split(",");
      return { id, version, status, parent, owner };
    });
  const effective = rows.filter(
    ({ status }) => status === "effective" || status === "accepted",
  );
  assert.equal(new Set(effective.map(({ id }) => id)).size, effective.length);
  const collect = (id: string): string[] =>
    effective.flatMap((row) =>
      row.parent === id ? [row.id!, ...collect(row.id!)] : [],
    );
  assert.deepEqual(collect("R-11").toSorted(), [
    "D-09",
    "D-10",
    "R-13",
    "T-11",
    "T-13",
    "T-14",
  ]);
  assert.deepEqual(collect("R-12"), ["T-12"]);
  assert.equal(effective.find(({ id }) => id === "R-11")?.version, "1");
  assert.equal(
    rows.find(({ id, version }) => id === "R-11" && version === "2")?.status,
    "proposed",
  );
  assert.equal(
    effective.find(({ id }) => id === "R-12")?.owner,
    "finance owner",
  );
});

test("elicitation uses matched logs rather than recalled values or reversed timestamps", () => {
  const rows = readFileSync(
    new URL(
      "../../../../../apps/web/public" + elicitationDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [, claim, channel, kind, event, value] = line.split(",");
      return { claim, channel, kind, event, value: Number(value) };
    });
  const observed = ["counter", "email"].map((channel) =>
    rows
      .filter(
        (r) =>
          r.channel === channel &&
          r.kind === "intake_log" &&
          r.event === "sent_minute",
      )
      .flatMap((entry) => {
        const receipt = rows.find(
          (r) =>
            r.claim === entry.claim &&
            r.kind === "review_log" &&
            r.event === "acknowledged_minute",
        );
        return receipt && receipt.value >= entry.value
          ? [[entry.claim, receipt.value - entry.value]]
          : [];
      }),
  );
  assert.deepEqual(observed, [
    [
      ["C31", 15],
      ["C32", 5],
    ],
    [
      ["M41", 21],
      ["M43", 6],
    ],
  ]);
  assert.equal(
    observed.flat().filter(([, wait]) => Number(wait) > 10).length,
    2,
  );
});

test("legacy samples separate eligibility, an exact threshold, and repeated notices", () => {
  const rows = readFileSync(
    new URL(
      "../../../../../apps/web/public" + prototypeDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [
        id,
        channel,
        amount,
        eligibility,
        state,
        action,
        result,
        notice,
        key,
      ] = line.split(",");
      return {
        id,
        channel,
        amount: Number(amount),
        eligibility,
        state,
        action,
        result,
        notice,
        key,
      };
    });
  const testable = rows.filter(
    (r) =>
      r.eligibility === "eligible" &&
      r.action === "route_for_review" &&
      r.state === "received",
  );
  assert.deepEqual(
    testable
      .filter(
        (r) =>
          (r.amount > 500_000 ? "second_review" : "single_review") !== r.result,
      )
      .map(({ id }) => id),
    ["K02", "K04"],
  );
  assert.deepEqual(
    rows.filter(({ result }) => result === "hold").map(({ id }) => id),
    ["K06", "K07"],
  );
  const sends = rows.filter(({ notice }) => notice === "send");
  assert.equal(sends.length, 2);
  assert.equal(new Set(sends.map(({ key }) => key)).size, 1);
});

test("acceptance evidence separates versions and identifies all incorrect releases", () => {
  const rows = readFileSync(
    new URL(
      "../../../../../apps/web/public" + acceptanceDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [id, version, eligible, amount, checks, receipt, observed] =
        line.split(",");
      return {
        id,
        version,
        eligible: eligible === "1",
        amount: Number(amount),
        checks: Number(checks),
        receipt: receipt === "1",
        observed,
      };
    });
  const mismatch = (strict = false) =>
    rows
      .filter((r) => {
        const cap = r.version === "R7v2" ? 300_000 : 400_000;
        const required = (
          strict && r.version === "R7v2" ? r.amount > cap : r.amount >= cap
        )
          ? 2
          : 1;
        const expected =
          r.eligible && r.receipt && r.checks >= required ? "ready" : "hold";
        return r.observed !== expected;
      })
      .map(({ id }) => id);
  assert.deepEqual(mismatch(), ["V02", "V04", "V06"]);
  assert.deepEqual(mismatch(true), ["V04", "V06"]);
  assert.equal(rows.filter(({ version }) => version === "R7v2").length, 8);
});

test("change-control and validation walkthroughs reconcile scope, version and required evidence", () => {
  const workingDay = (offset: number) =>
    new Date(Date.UTC(2026, 11, 8 + offset));
  const received = 0;
  const reviewed = 2;
  assert.equal(workingDay(reviewed + 1).getUTCDay(), 5);
  assert.equal(workingDay(received + 2).getUTCDay(), 4);
  assert.equal(12 + 1 + 37, 50);
  assert.equal(4 + 1 + 15, 20);

  const evidence = [
    ["pass"],
    ["pass", "fail"],
    ["pass", null, "pass"],
    ["pass"],
  ];
  const results = (checks: typeof evidence) => [
    checks.filter((row) => row.every((value) => value !== null)).length,
    checks.filter((row) => row.every((value) => value === "pass")).length,
  ];
  assert.deepEqual(results(evidence), [3, 2]);
  evidence[2]![1] = "pass";
  assert.deepEqual(results(evidence), [4, 3]);
});

test("cash worksheet identifies early reserve breaches despite identical ending cash", () => {
  const [header, ...lines] = readFileSync(
    new URL("../../../../../apps/web/public" + cashDownload, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    header,
    "event_id,description,amount_million_vnd,base_week,base_order,delayed_week,delayed_order",
  );
  const rows = lines.map((line) => {
    const [id, , amount, bw, bo, dw, order] = line.split(",");
    return {
      id,
      amount: Number(amount),
      bw: Number(bw),
      bo: Number(bo),
      dw: Number(dw),
      order: Number(order),
    };
  });
  assert.equal(new Set(rows.map(({ id }) => id)).size, 6);
  const result = (delayed: boolean, deferFee = false, paymentFirst = false) => {
    let cash = 42;
    const entries = rows
      .map((row) => {
        let week = delayed ? row.dw : row.bw;
        let sequence = delayed ? row.order : row.bo;
        if (deferFee && row.id === "C05") [week, sequence] = [5, 3];
        if (paymentFirst && week === 3) sequence = 3 - sequence;
        return { ...row, week, sequence };
      })
      .sort((a, b) => a.week - b.week || a.sequence - b.sequence);
    return entries.map(({ id, week, amount }) => {
      cash += amount;
      return { id, week, cash, gap: Math.max(0, 8 - cash) };
    });
  };
  assert.deepEqual(
    result(false).map((row) => row.cash),
    [22, 8, 26, 16, 10, 34],
  );
  assert.deepEqual(
    result(true).map((row) => row.cash),
    [22, 8, -2, -8, 10, 34],
  );
  assert.deepEqual(
    result(true).find(({ gap }) => gap),
    { id: "C04", week: 3, cash: -2, gap: 10 },
  );
  const high = (entries: ReturnType<typeof result>) =>
    Math.max(...entries.map(({ gap }) => gap));
  assert.equal(high(result(false)), 0);
  assert.equal(high(result(true)), 16);
  assert.equal(high(result(true, true)), 10);
  assert.equal(high(result(false, false, true)), 10);
});

test("the prototype log keeps first exposures separate and checks disclosure on retries", () => {
  const [header, ...rows] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + exposureDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    header,
    "participant,prototype,attempt_no,valid,outcome,assisted,restricted_data_shown",
  );
  const attempts = rows.map((row) => {
    const [id, design, sequence, valid, outcome, assisted, restricted] =
      row.split(",");
    return {
      id,
      design,
      sequence: Number(sequence),
      valid: valid === "1",
      outcome,
      assisted: assisted === "1",
      restricted: restricted === "1",
    };
  });
  assert.equal(
    new Set(attempts.map(({ id, sequence }) => id + ":" + sequence)).size,
    attempts.length,
  );
  const report = (design: string, invalidate?: string) => {
    const group = attempts.filter((row) => row.design === design);
    const first = group.filter(
      (row) => row.sequence === 1 && row.valid && row.id !== invalidate,
    );
    const disclosures = group.filter(
      (row) => row.valid && row.restricted,
    ).length;
    const independent = first.filter(
      (row) => row.outcome === "success" && !row.assisted,
    ).length;
    return {
      independent,
      first: first.length,
      missing: new Set(group.map(({ id }) => id)).size - first.length,
      disclosures,
      advance: independent >= 2 && first.length === 3 && disclosures === 0,
    };
  };
  assert.deepEqual(report("A"), {
    independent: 1,
    first: 3,
    missing: 1,
    disclosures: 1,
    advance: false,
  });
  assert.deepEqual(report("B"), {
    independent: 2,
    first: 3,
    missing: 0,
    disclosures: 0,
    advance: true,
  });
  assert.deepEqual(report("B", "P07"), {
    independent: 2,
    first: 2,
    missing: 1,
    disclosures: 0,
    advance: false,
  });
});

test("the survey worksheet reconciles invitations, replies and item-level missingness", () => {
  const [header, ...lines] = readFileSync(
    new URL("../../../../../apps/web/public" + surveyDownload, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    header,
    "channel,shift,known_eligible,invited,replies,valid_clarity,unclear",
  );
  const rows = lines.map((line) => {
    const [channel, shift, ...columns] = line.split(",");
    const counts = columns.map(Number);
    assert(
      counts.every(
        (value, i) =>
          Number.isInteger(value) &&
          value >= 0 &&
          (i === 0 || value <= counts[i - 1]!),
      ),
    );
    return { channel, shift, counts };
  });
  assert.equal(
    new Set(rows.map(({ channel, shift }) => channel + ":" + shift)).size,
    4,
  );
  const total = (selection: typeof rows) =>
    [0, 1, 2, 3, 4].map((i) =>
      selection.reduce((sum, row) => sum + row.counts[i]!, 0),
    );
  const counterEvening = rows.find(
    (row) => row.channel === "counter" && row.shift === "evening",
  )!;
  const ratio = (n: number, d: number) => (d ? n / d : null);
  assert.deepEqual(total(rows), [100, 50, 31, 26, 8]);
  assert.deepEqual(
    total(rows.filter(({ channel }) => channel === "counter")),
    [30, 10, 6, 5, 2],
  );
  assert.equal(
    ratio(counterEvening.counts[4]!, counterEvening.counts[3]!),
    null,
  );
  counterEvening.counts = [10, 6, 2, 1, 1];
  assert.deepEqual(total(rows), [100, 56, 33, 27, 9]);
});

test("the shift worksheet reconciles role workload and shows the effect of reassigning review", () => {
  const [header, ...lines] = readFileSync(
    new URL("../../../../../apps/web/public" + shiftDownload, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    header,
    "channel,shift,first_cases,first_pass,repeat_passes,completed_cases,intake_minutes,review_minutes,notice_minutes",
  );
  const rows = lines.map((row) => {
    const [channel, shift, ...numbers] = row.split(",");
    const [cases, first, repeats, complete, intakeCap, reviewCap, noticeCap] =
      numbers.map(Number);
    assert(
      cases! >= complete! &&
        complete! >= first! &&
        complete! - first! <= repeats!,
    );
    const need = [cases! * 4, (cases! + repeats!) * 6, complete! * 3];
    return {
      key: channel + "-" + shift,
      need,
      caps: [intakeCap!, reviewCap!, noticeCap!],
    };
  });
  const overflow = rows.flatMap(({ key, need, caps }) =>
    need.flatMap((minutes, i) =>
      minutes > caps[i]! ? [{ key, role: i, gap: minutes - caps[i]! }] : [],
    ),
  );
  assert.deepEqual(overflow, [{ key: "counter-evening", role: 1, gap: 12 }]);
  assert.equal(
    rows.reduce((sum, row) => sum + row.need[1]!, 0),
    558,
  );
  assert.equal(
    rows.reduce((sum, row) => sum + row.caps[1]!, 0),
    580,
  );
  const counter = rows.find(({ key }) => key === "counter-evening")!;
  const online = rows.find(({ key }) => key === "online-day")!;
  assert.equal(counter.need[1]! - 2 * 6, counter.caps[1]);
  assert.equal(counter.caps[1]! + 15 - counter.need[1]!, 3);
  assert.equal(online.need[1]! - (online.caps[1]! - 15), 7);
});

test("the cutover worksheet preserves final cases and tests the exact expiry", () => {
  const [header, ...lines] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + cutoverDownload,
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    header,
    "case_id,channel,receipt_time,prior_final,independent_initials,observed_route",
  );
  const rows = lines.map((row) => {
    const [id, channel, time, final, initials, observed] = row.split(",");
    return {
      id,
      channel,
      time,
      final: final === "1",
      initials: Number(initials),
      observed,
    };
  });
  const classify = (row: (typeof rows)[number], cutoff = "16:00") => {
    if (row.final) return "preserve";
    if (!row.time) return "hold";
    if (row.channel !== "counter" || row.time < "08:00" || row.time >= cutoff)
      return "normal";
    return row.initials >= 2 ? "paper" : "hold";
  };
  assert.deepEqual(
    rows.map((row) => classify(row)),
    [
      "normal",
      "paper",
      "hold",
      "normal",
      "paper",
      "normal",
      "hold",
      "preserve",
    ],
  );
  assert.deepEqual(
    rows.filter((row) => classify(row) !== row.observed).map(({ id }) => id),
    ["X03", "X06", "X07", "X08"],
  );
  assert.deepEqual(
    rows
      .filter((row) => classify(row, "17:00") !== row.observed)
      .map(({ id }) => id),
    ["X03", "X07", "X08"],
  );
  assert.equal(classify({ ...rows[6]!, time: "15:00" }), "paper");
});

const addedReviewItems = new Map([
  [professionReview, 6],
  [enterpriseReview, 4],
  [feasibilityReview, 11],
  [planningReview, 8],
  [changeControlReview, 6],
  [elicitationReview, 5],
  [prototypeReview, 9],
  [validationReview, 8],
]);

for (const review of [
  professionReview,
  enterpriseReview,
  feasibilityReview,
  planningReview,
  changeControlReview,
  elicitationReview,
  prototypeReview,
  validationReview,
])
  test(`${review.name} rotates ten distinct bilingual draws`, () => {
    const { blueprint, questions, seconds } = review();
    const additional = addedReviewItems.get(review) ?? 0;
    assert.equal(questions.length, 100 + additional);
    assert.equal(seconds, 32 * 60);
    assert(isProgressive(blueprint));
    assert(hasRotationCapacity(blueprint, questions));
    const history = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(blueprint, questions, history, (items) =>
        i % 2 ? items.toReversed() : items,
      );
      assert.equal(draw.length, 10);
      const answers: Answers = {};
      for (const question of draw) {
        assert(question.vi && !history.has(question.id), question.id);
        history.add(question.id);
        if (question.kind === "MATCHING") {
          answers[question.id] = Object.fromEntries(
            question.matchIds.map((id, index) => [String(index), id]),
          );
        } else {
          assert.equal(new Set(question.vi.options).size, 4);
          answers[question.id] =
            question.kind === "SINGLE_CHOICE"
              ? String(question.definition.correct![0])
              : question.definition.correct!.map(String);
        }
      }
      assert.equal(scoreAttempt(draw, answers), 10);
      assert(
        publicQuestions(draw).every(
          (q) => !("correct" in q) && !("definition" in q),
        ),
      );
    }
    assert.equal(history.size, 100);
  });
