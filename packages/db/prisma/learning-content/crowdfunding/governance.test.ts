import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  validRules,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdGovernanceReview } from "./governance-review";
import { readingGovernanceRules, institutionsSource } from "./governance-rules";
import { payoutFile, readingGovernanceWorkshop } from "./governance-workshop";
import { crowdGovernance } from "./governance";
import { crowdDraft } from "./index";

test("governance readings and downloaded evidence appear only where they are directly used", () => {
  assert(isLessonPracticeFile(payoutFile));
  for (const [source, owner] of [
    [payoutFile, readingGovernanceWorkshop],
    [institutionsSource, readingGovernanceRules],
  ] as const) {
    for (const { lessons } of crowdDraft) {
      for (const lesson of lessons) {
        for (const body of [lesson.content, lesson.contentVi])
          assert.equal(
            body.includes(source),
            lesson.key === owner.key ||
              (source === institutionsSource &&
                lesson.key ===
                  "reconcile-a-hypothetical-withholding-with-net-cash"),
            lesson.key,
          );
      }
    }
  }
  assert.equal(readingGovernanceWorkshop.type, "LESSON_WORKSHOP");
});

test("the payout worksheet isolates each hold and retains uncleared holds after corrections", () => {
  const fixture = new URL(
    "../../../../../apps/web/public" + payoutFile,
    import.meta.url,
  );
  const lines = readFileSync(fixture, "utf8").trimEnd().split(/\r?\n/);
  assert(lines.every((line) => /^[a-z0-9_,]+$/.test(line)));
  const [header, ...rows] = lines.map((line) => line.split(","));
  assert.deepEqual(header, [
    "campaign",
    "provider_cash_million_vnd",
    "pending_out_million_vnd",
    "recorded_million_vnd",
    "requested_million_vnd",
    "independent_approval",
    "destination_verified",
    "open_dispute",
  ]);
  const data = rows.map(([id, ...values]) => {
    assert.equal(values.length, 7);
    assert(values.every((value) => /^\d+$/.test(value)));
    const [cash, pending, recorded, request, approval, verified, dispute] =
      values.map(Number);
    assert(cash >= pending && recorded > 0 && request > 0);
    assert(
      [approval, verified, dispute].every((bit) => bit === 0 || bit === 1),
    );
    return {
      id,
      cash,
      pending,
      recorded,
      request,
      approval,
      verified,
      dispute,
    };
  });
  const review = ({
    cash,
    pending,
    recorded,
    request,
    approval,
    verified,
    dispute,
  }: (typeof data)[number]) => {
    const adjusted = cash - pending;
    const gap = adjusted - recorded;
    const holds = [
      ...(gap !== 0 ? ["gap"] : []),
      ...(request > recorded ? ["amount"] : []),
      ...(!approval ? ["approval"] : []),
      ...(!verified ? ["destination"] : []),
      ...(dispute ? ["dispute"] : []),
    ];
    return { adjusted, gap, holds };
  };
  assert.deepEqual(
    data.map((row) => [row.id, review(row).holds]),
    [
      ["clear", []],
      ["unexplained_gap", ["gap"]],
      ["destination", ["destination"]],
      ["conflict", ["approval"]],
      ["dispute", ["dispute"]],
      ["over_limit", ["amount"]],
      ["boundary", []],
      ["multiple_holds", ["gap", "approval", "destination"]],
    ],
  );
  const revision = data.map((row) =>
    row.id === "multiple_holds" ? { ...row, approval: 1, verified: 1 } : row,
  );
  assert.equal(data.filter((row) => !review(row).holds.length).length, 2);
  assert.equal(revision.filter((row) => !review(row).holds.length).length, 2);
  assert.deepEqual(review(revision.at(-1)!), {
    adjusted: 31,
    gap: 1,
    holds: ["gap"],
  });
  assert.deepEqual(review({ ...data[6]!, request: 19 }).holds, ["amount"]);
  assert.equal(review(data[1]!).gap, 4);
  for (const body of [
    readingGovernanceWorkshop.content,
    readingGovernanceWorkshop.contentVi,
  ]) {
    assert(
      body.includes(
        '=IF(AND(J2=0,E2<=D2,F2=1,G2=1,H2=0),"review-ready","hold")',
      ),
    );
    assert(body.includes("34 - 3 - 30 = +1"));
  }
  assert.equal(85 - 5, 45 + 35);
  assert.equal(48 + 32, 45 + 35);
  assert.deepEqual([48 - 45, 32 - 35], [3, -3]);
  assert.equal((103 - 100) / 100, 0.03);
  assert.equal((105 - 100) / 100, 0.05);
  assert.equal((76 - 80) / 80, -0.05);
});

test("governance review keeps assessment choices bilingual and scores ten distinct attempts", () => {
  const bank = crowdGovernanceReview();
  assert(validRules(bank.blueprint) && isProgressive(bank.blueprint));
  assert(hasRotationCapacity(bank.blueprint, bank.questions));
  assert.equal(bank.questions.length, 120);
  assert.equal(bank.seconds, 1920);
  const previous = new Set(
    crowdDraft
      .filter(({ key }) => key !== crowdGovernance.key)
      .flatMap(({ review }) => review().questions.map(({ id }) => id)),
  );
  const used = new Set<string>();
  for (let n = 0; n < 10; n++) {
    const draw = drawQuestions(bank.blueprint, bank.questions, used, (items) =>
      n % 2 ? [...items].reverse() : items,
    );
    assert.equal(draw.length, 10);
    const answers: Answers = {};
    for (const q of draw) {
      assert(!used.has(q.id) && !previous.has(q.id) && q.vi);
      used.add(q.id);
      if (q.kind === "MATCHING") {
        answers[q.id] = Object.fromEntries(
          q.matchIds.map((id, i) => [String(i), id]),
        );
      } else {
        const options = q.definition.options;
        assert.equal(new Set(options).size, 4);
        answers[q.id] =
          q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
      }
    }
    assert.equal(scoreAttempt(draw, answers), 10);
    assert.equal(scoreAttempt(draw, {}), 0);
    assert(
      publicQuestions(draw).every(
        (q) => q.vi && !("definition" in q) && !("correct" in q),
      ),
    );
  }
  assert.equal(used.size, 100);
});
