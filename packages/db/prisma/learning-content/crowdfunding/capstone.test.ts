import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  projectDownloadName,
  projectRubricFor,
  projectSlotsFor,
  requiresProjectInstructor,
} from "../../../../../apps/web/sites/learn/lib/projectRules";
import {
  crowdCapstone,
  crowdProjectPayouts,
  crowdProjectRepayment,
} from "./capstone";
import { crowdDraft } from "./index";

const csv = (path: string) =>
  readFileSync(
    new URL("../../../../../apps/web/public" + path, import.meta.url),
    "utf8",
  )
    .trimEnd()
    .split(/\r?\n/);

test("the crowdfunding capstone has its own data and instructor-graded two-PDF rubric", () => {
  const { id, content, contentVi } = crowdCapstone;
  assert(requiresProjectInstructor(id));
  assert.deepEqual(
    projectSlotsFor(id).map((slot) => slot.extension),
    ["pdf", "pdf"],
  );
  assert.equal(
    projectDownloadName(id, "LITERATURE_REVIEW"),
    "calculation-appendix.pdf",
  );
  assert.equal(projectRubricFor(id).length, 5);
  for (const link of [crowdProjectPayouts, crowdProjectRepayment]) {
    assert(isLessonPracticeFile(link));
    assert(content.includes(link) && contentVi.includes(link));
    for (const { lessons } of crowdDraft)
      assert(
        lessons.every(
          (lesson) =>
            !lesson.content.includes(link) && !lesson.contentVi.includes(link),
        ),
      );
  }
});

test("a destination correction changes only one payout hold without double-counting requests", () => {
  const [header, ...lines] = csv(crowdProjectPayouts);
  assert.equal(header.split(",").length, 8);
  const rows = lines.map((line) => {
    assert.match(line, /^C\d{2},\d+,\d+,\d+,\d+,[01],[01],[01]$/);
    const [id, ...values] = line.split(",");
    const [cash, pending, ledger, requested, approval, verified, dispute] =
      values.map(Number);
    return {
      id,
      cash,
      pending,
      ledger,
      requested,
      approval,
      verified,
      dispute,
    };
  });
  const evaluate = ({
    cash,
    pending,
    ledger,
    requested,
    approval,
    verified,
    dispute,
  }: (typeof rows)[number]) => [
    ...(cash - pending !== ledger ? ["discrepancy"] : []),
    ...(requested > ledger ? ["limit"] : []),
    ...(!approval ? ["approval"] : []),
    ...(!verified ? ["destination"] : []),
    ...(dispute ? ["dispute"] : []),
  ];
  const holds = rows.filter((r) => evaluate(r).length);
  assert.deepEqual(
    holds.map((r) => [r.id, evaluate(r)]),
    [
      ["C02", ["destination"]],
      ["C03", ["limit"]],
      ["C04", ["discrepancy"]],
      ["C05", ["approval", "dispute"]],
      ["C07", ["discrepancy"]],
      ["C08", ["dispute"]],
    ],
  );
  const total = (items: typeof rows) =>
    items.reduce((sum, r) => sum + r.requested, 0);
  assert.deepEqual([holds.length, total(holds)], [6, 176]);
  const revised = rows
    .map((r) => (r.id === "C02" ? { ...r, verified: 1 } : r))
    .filter((r) => evaluate(r).length);
  assert.deepEqual([revised.length, total(revised)], [5, 147]);
  assert.deepEqual(
    revised.map((r) => r.id),
    holds.slice(1).map((r) => r.id),
  );
});

test("the capstone distinguishes a fourth review slot from the frozen validation rule", () => {
  const [header, ...lines] = csv(crowdProjectRepayment);
  assert.equal(header, "loan,window,channel,score,late");
  const rows = lines.map((line) => {
    assert.match(
      line,
      /^[VT]\d{2},(validation|test),(partner|direct),\d{2},[01]?$/,
    );
    const [id, window, channel, score, late] = line.split(",");
    return {
      id,
      window,
      channel,
      score: +score,
      late: late === "" ? null : +late,
    };
  });
  assert.equal(new Set(rows.map(({ id }) => id)).size, 16);
  const validation = rows.filter((r) => r.window === "validation");
  const future = rows.filter((r) => r.window === "test");
  const eligible = (rs: typeof rows, cutoff: number) =>
    rs
      .filter((r) => r.score >= cutoff)
      .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  assert.deepEqual(
    [75, 80].map((cutoff) => eligible(validation, cutoff).length),
    [5, 3],
  );
  assert.deepEqual(
    eligible(validation, 80).map((r) => r.id),
    ["V21", "V22", "V23"],
  );
  assert.equal(validation.filter((r) => r.late === 1).length, 4);
  const testEligible = eligible([...future].reverse(), 80);
  assert.deepEqual(
    testEligible.map((r) => r.id),
    ["T21", "T22", "T23", "T24"],
  );
  assert.deepEqual(
    testEligible.slice(0, 3).map((r) => r.late),
    [1, 0, 0],
  );
  assert.deepEqual(
    testEligible.map((r) => r.late),
    [1, 0, 0, 1],
  );
  assert.equal(future.filter((r) => r.late === 1).length, 3);
  assert.equal(future.filter((r) => r.late !== null).length, 7);
  assert.deepEqual(
    future.filter((r) => r.late === null).map((r) => [r.id, r.channel]),
    [["T26", "partner"]],
  );
  const compatibleRecall = (selected: typeof rows) => {
    const caught = selected.filter((r) => r.late === 1).length;
    return [caught / 4, caught / 3];
  };
  assert.deepEqual(compatibleRecall(testEligible.slice(0, 3)), [1 / 4, 1 / 3]);
  assert.deepEqual(compatibleRecall(testEligible), [1 / 2, 2 / 3]);
});
