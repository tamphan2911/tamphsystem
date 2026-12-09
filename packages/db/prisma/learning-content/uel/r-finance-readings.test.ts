import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { financeRModules } from "./finance-r";
import { buildUelCourse } from ".";
import { rFinanceCourseId } from "./r-finance-remaster";
import {
  rFinanceManualReadings,
  rFinanceSupportForSession,
} from "./r-finance-readings";

test("each licensed manual download has a matching worked lesson and no blanket placement", () => {
  const { modules } = buildUelCourse(rFinanceCourseId, financeRModules);
  const publicDir = new URL("../../../../../apps/web/public/", import.meta.url);
  const links = new Set(rFinanceManualReadings.map(({ href }) => href));
  assert.equal(links.size, 9);
  const seen = new Set<string>();
  for (const { id, material, sessions } of modules) {
    const summary = rFinanceSupportForSession(
      id,
      `${id}-${material.key}-brief`,
    );
    assert.deepEqual(summary, { main: [], other: [], excerpts: [] }, id);
    for (const { key } of sessions) {
      const current = rFinanceSupportForSession(id, `${id}-${key}`);
      assert.deepEqual(
        rFinanceSupportForSession(id, `${rFinanceCourseId}-${key}`),
        current,
      );
      for (const { href } of current.excerpts) {
        const bytes = readFileSync(new URL(`.${href}`, publicDir));
        assert.equal(bytes.subarray(0, 5).toString(), "%PDF-", href);
        assert.ok(links.has(href));
        seen.add(href);
      }
    }
  }
  assert.deepEqual(seen, links);
});

test("session resources are targeted and distinguish the main book from other sources", () => {
  const id = `${rFinanceCourseId}-r-basics`;
  const reading = rFinanceSupportForSession(id, `${id}-import-worked`);
  assert.deepEqual(reading.excerpts.map(({ id }) => id).sort(), [
    "missing-values",
    "reading-tables",
  ]);
  assert.equal(reading.main.length, 0);
  const derivatives = `${rFinanceCourseId}-r-derivatives`;
  const options = rFinanceSupportForSession(
    derivatives,
    `${derivatives}-payoff-concept`,
  );
  assert.equal(options.main.length, 0);
  assert.match(
    options.other[0]!.source,
    /^https:\/\/www.optionseducation.org\//,
  );
  assert.deepEqual(
    rFinanceSupportForSession(
      derivatives,
      `${derivatives}-payoff-worked`,
    ).excerpts.map(({ id }) => id),
    ["functions"],
  );
  assert.deepEqual(rFinanceSupportForSession(id, `${id}-r-basics-r-code`), {
    main: [],
    other: [],
    excerpts: [],
  });
  assert.deepEqual(rFinanceSupportForSession(id, `${id}-section-review-v1`), {
    main: [],
    other: [],
    excerpts: [],
  });
  assert.deepEqual(
    rFinanceSupportForSession("financial-software-python-numpy", "numpy-brief"),
    { main: [], other: [], excerpts: [] },
  );
});
