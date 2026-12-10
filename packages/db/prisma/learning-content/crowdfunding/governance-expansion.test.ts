import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  eventCutoffFile,
  readingGovernanceCloseWorkshop,
} from "./governance-close-workshop";
import { crowdDraft } from "./index";

test("the event cutoff attachment is required only by its reconciliation workshop", () => {
  assert(isLessonPracticeFile(eventCutoffFile));
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.includes(eventCutoffFile),
          lesson.key === readingGovernanceCloseWorkshop.key,
        );
    }
  }
});

const events = [
  "collection",
  "payout",
  "pending_return",
  "posted_return",
  "refund",
] as const;
type EventType = (typeof events)[number];
type CashEvent = {
  id: string;
  hour: number;
  recorded: number;
  type: EventType;
  amount: number;
};

function reconcile(rows: CashEvent[], cutoff: number, reportTime: number) {
  assert(reportTime >= cutoff);
  const sign = {
    collection: 1,
    payout: -1,
    pending_return: 0,
    posted_return: 1,
    refund: -1,
  };
  const distinct = new Map<string, CashEvent>();
  for (const row of rows.filter(({ recorded }) => recorded <= reportTime)) {
    const previous = distinct.get(row.id);
    if (previous) {
      assert.deepEqual(previous, row, "conflicting event ID " + row.id);
    } else {
      distinct.set(row.id, row);
    }
  }
  return [...distinct.values()]
    .filter(({ hour }) => hour <= cutoff)
    .reduce((cash, { type, amount }) => cash + sign[type] * amount, 30);
}

test("a corrected snapshot includes delayed records without including later event times", () => {
  const url = new URL(
    "../../../../../apps/web/public" + eventCutoffFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(url, "utf8").trimEnd().split(/\r?\n/);
  assert.equal(
    header,
    "event_id,event_hour,recorded_hour,event_type,amount_million_vnd",
  );
  const rows = lines.map((line): CashEvent => {
    assert.match(line, /^[A-Z]\d{3},\d+,\d+,[a-z_]+,\d+$/);
    const [id, hour, recorded, type, amount] = line.split(",");
    assert(events.includes(type as EventType));
    assert(+recorded >= +hour && +amount > 0);
    return {
      id,
      hour: +hour,
      recorded: +recorded,
      type: type as EventType,
      amount: +amount,
    };
  });
  assert.equal(reconcile(rows, 15, 15), 58);
  assert.equal(reconcile([...rows].reverse(), 15, 18), 96);
  assert.equal(reconcile(rows, 18, 18), 76);
  const earlier = rows.map((row) =>
    row.id === "C002" ? { ...row, recorded: 14 } : row,
  );
  assert.equal(reconcile(earlier, 15, 15), 70);
  assert.equal(reconcile(earlier, 15, 18) - reconcile(earlier, 15, 15), 26);
  const original = rows.find((row) => row.id === "R001")!;
  const conflicting = [...rows, { ...original, amount: 99 }];
  assert.equal(reconcile(conflicting, 15, 15), 58);
  assert.throws(
    () => reconcile(conflicting, 15, 18),
    /conflicting event ID R001/,
  );
  for (const body of [
    readingGovernanceCloseWorkshop.content,
    readingGovernanceCloseWorkshop.contentVi,
  ]) {
    for (const amount of ["58", "96", "76", "70", "+26"])
      assert(body.includes(amount));
  }
});

test("the governance scenarios reproduce reserve, cutoff, sampling and queue results", () => {
  const eligible = (cash: number, dispute: number, refund: number) =>
    Math.max(0, cash - dispute - refund);
  assert.deepEqual(
    [eligible(84, 22, 9), eligible(75, 22, 0), eligible(75, 16, 0)],
    [53, 53, 59],
  );
  assert.deepEqual([72 - 25, 72 - 25 + 24, 72 - 25 + 24 - 24], [47, 71, 47]);
  const current = (day: number, verified: number) => day - verified <= 14;
  assert(current(54, 40));
  assert(!current(57, 41));
  assert.equal(54 - 1, 53);
  assert.equal(((40 * 6) / 20 + (160 * 2) / 20) / 200, 0.14);
  assert.equal(((30 * 4) / 10 + (90 * 1) / 10) / 120, 0.175);
  assert.deepEqual(
    [25 + 8 - 12, 210 + 66 - 70, 21 + 6 - 7, 206 + 84 - 51],
    [21, 206, 20, 239],
  );
});
