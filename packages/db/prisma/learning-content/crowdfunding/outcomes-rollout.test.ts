import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  readingRolloutEvidence,
  rolloutEvidenceFile,
} from "./outcomes-rollout-workshop";

test("rollout data appear only in the bilingual rollout workshop", () => {
  assert(isLessonPracticeFile(rolloutEvidenceFile));
  for (const section of crowdDraft)
    for (const lesson of section.lessons)
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.split(rolloutEvidenceFile).length - 1,
          Number(lesson.key === readingRolloutEvidence.key),
        );
});

test("rollout evidence keeps all assigned campaigns and tests both preset limits", () => {
  const [header, ...lines] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + rolloutEvidenceFile,
      import.meta.url,
    ),
    "utf8",
  )
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "arm,organizer_history,campaigns,verified_on_time,unknown_outcomes,prior_period_on_time",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(pilot|comparison),(repeat|first_time)(?:,\d+){4}$/);
    const [arm, history, ...cells] = line.split(",");
    const [n, verified, unknown, prior] = cells.map(Number);
    assert(n > 0 && verified + unknown <= n && prior <= n);
    return { arm, history, n, verified, unknown, prior };
  });
  assert.equal(new Set(rows.map(({ arm, history }) => arm + history)).size, 4);
  const bounds = (group: typeof rows) => {
    const totals = group.reduce(
      (sum, { n, verified, unknown, prior }) => ({
        n: sum.n + n,
        verified: sum.verified + verified,
        unknown: sum.unknown + unknown,
        prior: sum.prior + prior,
      }),
      { n: 0, verified: 0, unknown: 0, prior: 0 },
    );
    assert(totals.n > 0);
    return [
      totals.verified / totals.n,
      (totals.verified + totals.unknown) / totals.n,
      totals.prior / totals.n,
    ] as const;
  };
  const contrast = (data: typeof rows, history?: string) => {
    const group = (arm: string) =>
      bounds(
        data.filter(
          (r) => r.arm === arm && (!history || r.history === history),
        ),
      );
    const [low, high] = group("pilot");
    const [otherLow, otherHigh] = group("comparison");
    return [(low - otherHigh) * 100, (high - otherLow) * 100] as const;
  };
  const report = (data: typeof rows, history?: string) =>
    contrast(data, history).map((n) => n.toFixed(2));
  const passes = (data: typeof rows) =>
    contrast(data)[0] >= 4 && contrast(data, "first_time")[0] >= 0;
  assert.deepEqual(report(rows), ["2.08", "14.79"]);
  assert.deepEqual(report(rows, "repeat"), ["2.50", "11.50"]);
  assert.deepEqual(report(rows, "first_time"), ["0.00", "20.00"]);
  assert(!passes(rows));
  const updated = rows.map((row) => {
    if (row.arm !== "pilot") return row;
    const resolved = row.history === "repeat" ? 2 : 3;
    return {
      ...row,
      verified: row.verified + resolved,
      unknown: row.unknown - resolved,
    };
  });
  assert.deepEqual(report(updated), ["6.25", "14.79"]);
  assert.deepEqual(report(updated, "first_time"), ["7.50", "20.00"]);
  assert(passes(updated));
  for (const history of ["repeat", "first_time"]) {
    const previous = rows
      .filter((r) => r.history === history)
      .map((r) => r.prior / r.n);
    assert.deepEqual(previous, history === "repeat" ? [0.6, 0.6] : [0.5, 0.5]);
  }
  for (const body of [
    readingRolloutEvidence.content,
    readingRolloutEvidence.contentVi,
  ]) {
    assert(body.includes("=D2/C2"));
    assert(body.includes("=(D2+E2)/C2"));
  }
});

test("rates, sampling uncertainty and historical features use only the specified information", () => {
  const interval = (p: number, q: number, n: number) => {
    const se = Math.sqrt((p * (1 - p) + q * (1 - q)) / n);
    return [se, p - q - 1.96 * se, p - q + 1.96 * se].map((x) => 100 * x);
  };
  assert.deepEqual(
    interval(0.58, 0.48, 200).map((x) => x.toFixed(2)),
    ["4.97", "0.27", "19.73"],
  );
  assert.deepEqual(
    interval(0.58, 0.48, 800).map((x) => x.toFixed(1)),
    ["2.5", "5.1", "14.9"],
  );
  assert.deepEqual(
    interval(0.65, 0.6, 100).map((x) => x.toFixed(1)),
    ["6.8", "-8.4", "18.4"],
  );
  const snapshots = [
    { id: "A", event: 540, recorded: 545, amount: 8 },
    { id: "A", event: 540, recorded: 660, amount: 6 },
    { id: "B", event: 580, recorded: 620, amount: 5 },
    { id: "C", event: 608, recorded: 608, amount: 7 },
  ];
  const available = (occurredBy: number, recordedBy: number) =>
    [
      ...new Map(
        snapshots
          .filter((r) => r.event <= occurredBy && r.recorded <= recordedBy)
          .map((r) => [r.id, r.amount]),
      ).values(),
    ].reduce((sum, amount) => sum + amount, 0);
  assert.deepEqual(
    [available(600, 600), available(600, 720), available(720, 720)],
    [8, 11, 18],
  );
  assert.deepEqual([(0.9 + 0.5) / 2, (18 + 40) / (20 + 80)], [0.7, 0.58]);
  assert.deepEqual([16 / 20, 8 / 80, 8 / 20, 16 / 80], [0.8, 0.1, 0.4, 0.2]);
  assert.deepEqual(
    [900 / 60, 850 / 50, 900 / 100, 850 / 100],
    [15, 17, 9, 8.5],
  );
});
