import assert from "node:assert/strict";
import { test } from "node:test";
import { economicsModels } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { reviseLessonVisual } from "../../../../../scripts/provision-lesson-visuals";
import { studyLab, studyLabCatalog } from "./index";
import { studioActivityPrompt, studioActivityTitle } from "./model";
import { reviewedStudioVisuals } from "./visuals";

test("studio visuals are explicitly selected and encode finite data for each case", () => {
  const known = new Set(studyLabCatalog.map(({ id }) => id));
  const kinds = new Set<string>();
  for (const id of reviewedStudioVisuals.keys()) assert(known.has(id), id);
  for (const { id } of studyLabCatalog) {
    const lab = studyLab(id)!;
    assert(lab.rule.every(Boolean));
    if (!lab.visual) continue;
    const { frames, title, purpose, kind } = lab.visual;
    kinds.add(kind);
    assert(title.every(Boolean) && purpose.every(Boolean), id);
    assert.equal(frames.length, lab.scenarios.length);
    for (const frame of frames) {
      const points = [
        ...(frame.lines ?? []).flatMap(({ points }) => points.flat()),
        ...(frame.points ?? []).flatMap(({ at }) => [...at]),
        ...(frame.rects ?? []).flat(),
      ];
      assert(points.length && points.every(Number.isFinite), id);
    }
  }
  assert.equal(studyLab("ds-grain")?.visual, undefined);
  assert.equal(studyLab("ledger-reference-format")?.visual, undefined);
  assert.equal(kinds.size, 8);
});

test("the shaped plots preserve the calculation or relationship being taught", () => {
  const minimum = studyLab("ledger-minimum-cash")!;
  const [payment, collection] = minimum.visual!.frames;
  const one = payment!.lines![0]!.points.map(([, y]) => y);
  const two = collection!.lines![0]!.points.map(([, y]) => y);
  assert.equal(one.at(-1), two.at(-1));
  assert.equal(Math.min(...one), minimum.scenarios[0]!.value);
  assert.equal(Math.min(...two), minimum.scenarios[1]!.value);

  const waterfall = studyLab("macro-primary")!;
  assert.equal(
    waterfall.visual!.frames[0]!.rects!.at(-1)![3],
    waterfall.scenarios[0]!.value,
  );

  const histogram = studyLab("uel-mining-visualization")!;
  for (const frame of histogram.visual!.frames.slice(0, 2)) {
    const [lo, hi, base, height] = frame.rects![0]!;
    assert.equal((hi - lo) * (height - base), 0.5);
  }

  const uncertainty = studyLab("research-interval")!;
  const span = uncertainty.visual!.frames[2]!.lines![0]!.points;
  assert.equal(span[1]![0] - span[0]![0], uncertainty.scenarios[2]!.value);
  assert.equal(uncertainty.visual!.frames[2]!.points!.at(-1)!.at[0], 2);

  const option = studyLab("uel-finance-r-r-derivatives")!;
  const payoff = option.visual!.frames[0]!.lines![0]!.points;
  assert.equal(payoff[0]![1], -5);
  assert.equal(payoff.at(-1)![1], 25);

  assert.deepEqual(
    economicsModels.deflator.sample(2.5).values.map(([, value]) => value),
    [150, 120, 125],
  );
});

test("published lesson revisions preserve custom text and are idempotent", () => {
  const s = studyLabCatalog.find(({ id }) => id === "ds-grain")!;
  for (const locale of [0, 1] as const) {
    const title = studioActivityTitle(s, locale, true);
    const body = `Instructor note\n\n${studioActivityPrompt(s, locale, true)}\n\n::study-lab ${s.id}\n\nKeep this.`;
    const revised = reviseLessonVisual(title, body, locale);
    assert.equal(revised.title, studioActivityTitle(s, locale));
    assert.equal(
      revised.content,
      body.replace(
        studioActivityPrompt(s, locale, true),
        studioActivityPrompt(s, locale),
      ),
    );
    assert.deepEqual(
      reviseLessonVisual(revised.title, revised.content, locale),
      revised,
    );
    const custom = "My explanation.\n\n::study-lab ds-grain";
    assert.deepEqual(reviseLessonVisual("My title", custom, locale), {
      title: "My title",
      content: custom,
    });
  }
  const duplicate =
    "\n\n## Explore the worked example\n\nPredict the direction of change between the reference case and the one-input change. Keep the formula fixed and check the values before trying the next lab.\n\n::study-lab uel-machine-learning-linear";
  assert.equal(
    reviseLessonVisual(
      "Example",
      "Keep this." + duplicate + "\n\nKeep this too.",
      0,
    ).content,
    "Keep this.\n\nKeep this too.",
  );
});
