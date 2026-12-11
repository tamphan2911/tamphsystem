import assert from "node:assert/strict";
import { test } from "node:test";
import { withAuditedEconomicsReading } from "./economics-assigned-readings";
import { buildMacroeconomics } from "./macroeconomics";
import { buildMicroeconomics } from "./microeconomics";
import { readingLink } from "./reading-guides";

const pdfs = (body: string) =>
  [...body.matchAll(/\/further-reading\/([\w-]+)\.pdf/g)].map((row) => row[1]);

test("economics excerpts are attached to an exact concept, not the chapter", () => {
  const measurement = buildMacroeconomics().find(
    ({ key }) => key === "measurement",
  )!;
  const markets = buildMicroeconomics().find(({ key }) => key === "markets")!;
  for (const [lessons, session, expected, unrelated] of [
    [measurement.sequence, "jobs", "macro-jobs", "accounts"],
    [markets.lessons, "price-elasticity", "micro-elasticity", "tax-subsidy"],
  ] as const) {
    const matched = lessons.find(({ key }) => key === session)!;
    const unmatched = lessons.find(({ key }) => key === unrelated)!;
    assert.deepEqual(pdfs(matched.content!), [expected]);
    assert.deepEqual(pdfs(matched.contentVi!), [expected]);
    assert.deepEqual(pdfs(unmatched.content!), []);
    assert.deepEqual(pdfs(unmatched.contentVi!), []);
  }
});

test("the audit cleans old stock assignments without removing datasets or custom links", () => {
  const course = "macroeconomics-1";
  const moduleId = `${course}-measurement`;
  for (const lang of [0, 1] as const) {
    const core =
      "## Lesson\n\n[Dataset](/data.csv)\n\n[Instructor note](https://example.com/note)";
    const lead = lang ? "Đọc thêm" : "Further reading";
    const legacy = `${core}\n\n${lead}: ${readingLink("macro-output", lang)}`;
    const jobs = withAuditedEconomicsReading(
      course,
      moduleId,
      `${moduleId}-jobs`,
      legacy,
      lang,
    )!;
    assert.deepEqual(pdfs(jobs), ["macro-jobs"]);
    assert.ok(jobs.startsWith(core));
    assert.equal(
      withAuditedEconomicsReading(
        course,
        moduleId,
        `${moduleId}-jobs`,
        jobs,
        lang,
      ),
      jobs,
    );
    assert.equal(
      withAuditedEconomicsReading(
        course,
        moduleId,
        `${moduleId}-accounts`,
        legacy,
        lang,
      ),
      core,
    );
  }
});

test("market structure excerpts appear with the decision they teach", () => {
  const course = "microeconomics";
  for (const [section, file, exact, other] of [
    ["competition", "micro-competition", "shutdown", "price-taking"],
    ["monopoly", "micro-monopoly", "optimal-price", "barriers"],
    ["imperfect", "micro-oligopoly", "game", "differentiation"],
  ] as const) {
    const moduleId = `${course}-${section}`;
    for (const lang of [0, 1] as const) {
      const lead = lang ? "Đọc thêm" : "Further reading";
      const core = "## Concept\n\n[Instructor note](https://example.com/note)";
      const old = `${core}\n\n${lead}: ${readingLink(file, lang)}`;
      const audited = (key: string, body: string) =>
        withAuditedEconomicsReading(
          course,
          moduleId,
          `${moduleId}-${key}`,
          body,
          lang,
        )!;
      assert.equal(audited(other, old), core);
      assert.deepEqual(pdfs(audited(exact, old)), [file]);
      assert.deepEqual(pdfs(audited(exact, core)), [file]);
    }
  }
});
