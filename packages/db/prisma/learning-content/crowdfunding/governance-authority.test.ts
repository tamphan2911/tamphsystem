import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  authorityWorkshopFile,
  readingAuthorityWorkshop,
} from "./governance-authority-workshop";
import { crowdDraft } from "./index";

test("the payout authority data are used only in the relevant bilingual workshop", () => {
  assert(isLessonPracticeFile(authorityWorkshopFile));
  for (const section of crowdDraft)
    for (const lesson of section.lessons)
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.split(authorityWorkshopFile).length - 1,
          Number(lesson.key === readingAuthorityWorkshop.key),
        );
});

test("a cash, authority, revision or routine hold prevents the payout independently", () => {
  const [header, ...lines] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + authorityWorkshopFile,
      import.meta.url,
    ),
    "utf8",
  )
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "campaign,available_cash_million_vnd,dispute_reserve_million_vnd,refund_reserve_million_vnd,documented_overlap_million_vnd,authority_cap_million_vnd,prior_paid_million_vnd,active_commitment_million_vnd,requested_million_vnd,current_revision,approved_revision,routine_checks_pass",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(Mesa|Pine|Loom|Clay|Reed)(?:,\d+){11}$/);
    const [id, ...cells] = line.split(",");
    const [
      cash,
      disputes,
      refunds,
      overlap,
      cap,
      paid,
      committed,
      request,
      current,
      approved,
      routine,
    ] = cells.map(Number);
    return {
      id,
      cash,
      disputes,
      refunds,
      overlap,
      cap,
      paid,
      committed,
      request,
      current,
      approved,
      routine,
    };
  });
  const audit = (r: (typeof rows)[number]) => {
    assert(r.overlap <= Math.min(r.refunds, r.disputes));
    assert(r.cap >= r.paid + r.committed && r.request > 0);
    assert(r.routine === 0 || r.routine === 1);
    const held = r.disputes + (r.refunds - r.overlap);
    const ceiling = r.cash - Math.min(held, r.cash);
    const authority = r.cap - (r.paid + r.committed);
    const failures = [
      [r.request > ceiling, "cash"],
      [r.request > authority, "authority"],
      [r.current !== r.approved, "revision"],
      [!r.routine, "routine"],
    ]
      .filter(([fails]) => fails)
      .map(([, problem]) => problem);
    return {
      held,
      ceiling,
      authority,
      failures,
      eligible: failures.length ? 0 : r.request,
    };
  };
  assert.deepEqual(
    rows.map(({ id }) => id),
    ["Mesa", "Pine", "Loom", "Clay", "Reed"],
  );
  const scored = rows.map(audit);
  assert.deepEqual(scored, [
    { held: 26, ceiling: 68, authority: 31, failures: [], eligible: 30 },
    { held: 26, ceiling: 30, authority: 70, failures: ["cash"], eligible: 0 },
    {
      held: 24,
      ceiling: 51,
      authority: 21,
      failures: ["authority"],
      eligible: 0,
    },
    {
      held: 17,
      ceiling: 61,
      authority: 42,
      failures: ["revision"],
      eligible: 0,
    },
    {
      held: 13,
      ceiling: 54,
      authority: 42,
      failures: ["routine"],
      eligible: 0,
    },
  ]);
  const total = scored.reduce((sum, { eligible }) => sum + eligible, 0);
  const pine = audit({ ...rows[1]!, overlap: 11 });
  const loom = audit({ ...rows[2]!, cash: 87, committed: 0 });
  assert.deepEqual(pine, {
    held: 21,
    ceiling: 35,
    authority: 70,
    failures: [],
    eligible: 35,
  });
  assert.deepEqual(loom, {
    held: 24,
    ceiling: 63,
    authority: 33,
    failures: [],
    eligible: 25,
  });
  assert.deepEqual(
    [total, total + pine.eligible, total + loom.eligible],
    [30, 65, 55],
  );
  for (const body of [
    readingAuthorityWorkshop.content,
    readingAuthorityWorkshop.contentVi,
  ]) {
    for (const formula of [
      "=C2+D2-E2",
      "=MAX(0,B2-M2)",
      "=MAX(0,F2-G2-H2)",
      "=IF(AND(I2<=N2,I2<=O2,J2=K2,L2=1),I2,0)",
    ])
      assert(body.includes(formula));
  }
});

test("control calculations observe the correct scope, timestamps and denominators", () => {
  const required = (amount: number, hour: number) =>
    amount >= (hour >= 9 * 60 ? 25 : 40);
  assert.deepEqual(
    [
      required(30, 530),
      required(30, 550),
      required(24.9, 555),
      required(25, 540),
    ],
    [false, true, false, true],
  );
  const finish = (
    start: number,
    first: number,
    second: number,
    count: number,
  ) => {
    let available = start;
    return Array.from(
      { length: count },
      (_, i) =>
        (available = Math.max(available, start + (i + 1) * first) + second),
    );
  };
  assert.deepEqual(finish(14 * 60 + 25, 12, 6, 3), [883, 895, 907]);
  assert.deepEqual(finish(14 * 60 + 25, 12, 15, 2), [892, 907]);
  assert.deepEqual(finish(14 * 60 + 30, 8, 12, 3), [890, 902, 914]);
  assert.equal(90 - 32 - 24, 90 - 56);
  assert.equal(96 - (16 + 18 - 6), 68);
  assert.deepEqual([10 / 40, 3 / 8, 10 - 8, 3 / 10], [0.25, 0.375, 2, 0.3]);
  assert.equal(((100 * 2) / 30).toFixed(1), "6.7");
  assert.equal(((100 * 3) / 18).toFixed(1), "16.7");
});
