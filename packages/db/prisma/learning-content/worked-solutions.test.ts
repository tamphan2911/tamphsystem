import assert from "node:assert/strict";
import test from "node:test";
import { reviseWorkedSolution } from "../../../../scripts/provision-worked-solutions";
import { buildMacroeconomics } from "./macroeconomics";
import { buildMicroeconomics } from "./microeconomics";
import { microEnrichment } from "./microeconomics/enrichment";

test("the frontier review separates each question, method, and result in both languages", () => {
  const frontier = buildMicroeconomics()[0]!.lessons.find(
    ({ key }) => key === "frontier-workshop",
  )!;
  const vi = frontier.contentVi.split("## Đối chiếu lời giải\n\n")[1]!;
  assert.equal([...vi.matchAll(/^### [123]\. /gm)].length, 3);
  assert.match(
    vi,
    /Tọa độ thứ hai cho biết sản lượng rau tối đa\.\n\n\*\*Kết quả: 80 giỏ rau\.\*\*/,
  );
  assert.match(vi, /72 − 56\.\n\n\*\*Kết quả: 16 giỏ rau\.\*\*/);
  assert.match(
    vi,
    /\(16 \+ 24\) ÷ 20\.[^\n]+\n\n\*\*Kết quả: 2 giỏ rau trên mỗi bao gạo tăng thêm\.\*\*/,
  );
  assert.match(
    frontier.content,
    /\*\*Result: 2 baskets of vegetables per additional bag of rice\.\*\*/,
  );
});

test("all calculation clinics render the new format without changing completion checks", () => {
  const legacyMicro = buildMicroeconomics("legacy");
  const legacyMacro = buildMacroeconomics("legacy");
  const pairs = [
    ...buildMicroeconomics().flatMap((chapter, index) => {
      const workshops = chapter.lessons.filter(({ key }) =>
        key.endsWith("-workshop"),
      );
      const clinic = microEnrichment(chapter.key, index)?.clinic;
      return [
        ...workshops.map(
          (reading) =>
            [
              reading,
              legacyMicro[index]!.lessons.find(
                ({ key }) => key === reading.key,
              )!,
            ] as const,
        ),
        ...(clinic
          ? [
              [
                clinic,
                microEnrichment(chapter.key, index, "legacy")!.clinic,
              ] as const,
            ]
          : []),
      ];
    }),
    ...buildMacroeconomics().flatMap((chapter, index) =>
      chapter.sequence
        .filter(({ key }) => key.startsWith("guided-calculation-"))
        .map(
          (reading) =>
            [
              reading,
              legacyMacro[index]!.sequence.find(
                ({ key }) => key === reading.key,
              )!,
            ] as const,
        ),
    ),
  ];
  assert(pairs.length >= 40);
  for (const [updated, legacy] of pairs) {
    for (const [field, label] of [
      ["content", "Result"],
      ["contentVi", "Kết quả"],
    ] as const) {
      const body = updated[field];
      const steps = [...body.matchAll(/^### \d\. /gm)];
      assert(steps.length >= 3, updated.key);
      assert.equal(
        body.split(`**${label}: `).length - 1,
        steps.length,
        updated.key,
      );
      assert.notEqual(body, legacy[field], updated.key);
    }
    assert.deepEqual(
      updated.completionCheck,
      legacy.completionCheck,
      updated.key,
    );
  }
});

test("rollout replaces only exact generated content and preserves enrichment", () => {
  const old = "List of previous steps.\n\nOld result.";
  const next = "### Question\n\nCalculation\n\n**Result: 12 baskets.**";
  const wrap = (body: string) => `Preface\n\n${body}\n\nFurther reading`;
  assert.equal(reviseWorkedSolution(wrap(old), old, next), wrap(next));
  assert.equal(reviseWorkedSolution(wrap(next), old, next), wrap(next));
  const custom = wrap(old.replace("Old result.", "Instructor's note."));
  assert.equal(reviseWorkedSolution(custom, old, next), custom);
  assert.equal(reviseWorkedSolution(null, old, next), null);
});
