import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  projectDownloadName,
  projectInstructionsFor,
  projectRubricFor,
  projectSlotsFor,
  projectUploadErrorFor,
  requiresProjectInstructor,
} from "../../../../../apps/web/sites/learn/lib/projectRules";
import { translator } from "../../../../../apps/web/sites/learn/lib/language";
import { businessAnalysisCapstone } from "./capstone";
import { baPractice } from "./model";

const download = baPractice + "/capstone-pilot-claims.csv";

test("the capstone reconciles due claims, evidence coverage and override gaps separately", () => {
  const lines = readFileSync(
    new URL("../../../../../apps/web/public" + download, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    lines.shift(),
    "case_id,cohort,channel,eligible,due_by_cutoff,notice_on_time,override_requested,approval_recorded,source_match",
  );
  const rows = lines.map((line) => {
    const [
      id,
      cohort,
      channel,
      eligible,
      due,
      notice,
      requested,
      approval,
      matched,
    ] = line.split(",");
    return {
      id,
      cohort,
      channel,
      eligible: eligible === "1",
      due: due === "1",
      notice,
      requested: requested === "1",
      approval: approval === "1",
      matched: matched === "1",
    };
  });
  assert.equal(new Set(rows.map(({ id }) => id)).size, 16);
  function metrics(cohort: string, channel?: string) {
    const due = rows.filter(
      (r) =>
        r.cohort === cohort &&
        (!channel || r.channel === channel) &&
        r.eligible &&
        r.due,
    );
    const known = due.filter(
      (r) => r.matched && (r.notice === "0" || r.notice === "1"),
    );
    const onTime = known.filter((r) => r.notice === "1").length;
    return [
      due.length,
      known.length,
      onTime,
      onTime + due.length - known.length,
    ];
  }
  assert.deepEqual(metrics("baseline"), [6, 5, 3, 4]);
  assert.deepEqual(metrics("pilot"), [6, 5, 4, 5]);
  assert.deepEqual(metrics("baseline", "counter"), [4, 3, 2, 3]);
  assert.deepEqual(metrics("baseline", "email"), [2, 2, 1, 1]);
  assert.deepEqual(metrics("pilot", "counter"), [3, 3, 2, 2]);
  assert.deepEqual(metrics("pilot", "email"), [3, 2, 2, 3]);
  const overrides = (cohort: string) =>
    rows.filter((r) => r.cohort === cohort && r.eligible && r.requested);
  const missing = (cohort: string) =>
    overrides(cohort)
      .filter((r) => r.matched && !r.approval)
      .map((r) => r.id);
  const unknown = (cohort: string) =>
    overrides(cohort)
      .filter((r) => !r.matched)
      .map((r) => r.id);
  assert.equal(overrides("baseline").length, 2);
  assert.equal(overrides("pilot").length, 3);
  assert.deepEqual(missing("baseline"), ["X03"]);
  assert.deepEqual(missing("pilot"), ["Y04"]);
  assert.deepEqual(unknown("pilot"), ["Y08"]);
  const assumed = rows.find(({ id }) => id === "Y04")!;
  assumed.approval = true;
  assert.deepEqual(missing("pilot"), []);
  assert.deepEqual(unknown("pilot"), ["Y08"]);
  assert.deepEqual(metrics("pilot"), [6, 5, 4, 5]);
});

test("the capstone's two-PDF submission contract and rubric are bilingual and use instructor grading", () => {
  const { id, content, contentVi } = businessAnalysisCapstone;
  assert(requiresProjectInstructor(id));
  assert.deepEqual(
    projectSlotsFor(id).map(({ label, extension, maxMB }) => [
      label,
      extension,
      maxMB,
    ]),
    [
      ["Decision brief", "pdf", 8],
      ["Requirements package", "pdf", 4],
    ],
  );
  assert.equal(
    projectDownloadName(id, "LITERATURE_REVIEW"),
    "requirements-package.pdf",
  );
  const rubric = projectRubricFor(id);
  assert.equal(new Set(rubric.map(({ key }) => key)).size, 5);
  const vi = translator("vi");
  for (const phrase of [
    ...rubric.flatMap(({ label, detail }) => [label, detail]),
    "Requirements package",
    projectInstructionsFor(id),
    projectUploadErrorFor(id),
  ])
    assert.notEqual(vi(phrase), phrase);
  for (const body of [content, contentVi]) {
    assert(body.includes(download));
    assert(body.includes("Y04") && body.includes("Y08"));
  }
});
