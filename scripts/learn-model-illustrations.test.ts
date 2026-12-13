import assert from "node:assert/strict";
import { test } from "node:test";
import { securitiesVietnamFigures } from "../packages/db/prisma/learning-content/securities-analysis/vietnam-figures";
import { securitiesValuationFigures } from "../packages/db/prisma/learning-content/securities-analysis/valuation-figures";
import { couponPrice } from "../packages/db/prisma/learning-content/securities-analysis/vietnam-data";
import { mlEvaluationFigures } from "../packages/db/prisma/learning-content/uel/ml-evaluation-figures";

test("comparisons have no directional arrow; only flows and timelines show succession", () => {
  for (const key of ["securities-claim-map", "securities-stock-methods"]) {
    const figure = securitiesVietnamFigures[key]!;
    assert.equal(figure.kind, "matrix");
    if (figure.kind === "matrix")
      assert(
        figure.rows.every(
          ({ cells }) => cells.length === figure.columns.length,
        ),
      );
  }
  assert.equal(
    securitiesVietnamFigures["securities-report-flow"]?.kind,
    "flow",
  );
  assert.equal(
    securitiesVietnamFigures["securities-bond-timeline-vn"]?.kind,
    "flow",
  );
});

test("valuation labels match the underlying calculations", () => {
  const bond =
    securitiesValuationFigures["securities-bond-pv-bars"].panels[0]!.plot
      .frames[0]!.rects!;
  assert(
    Math.abs(
      bond.filter((r) => r[4] === 1).reduce((sum, r) => sum + r[3], 0) -
        couponPrice(0.06, 3, 5),
    ) < 1e-10,
  );
  const bridge =
    securitiesValuationFigures["securities-equity-bridge-chart"].panels[0]!.plot
      .frames[0]!.rects!;
  assert.equal(bridge.at(-1)![3], 500 + 20 - 130 - 15);
  const [exact, tangent] =
    securitiesValuationFigures["securities-bond-duration-tangent"].panels[0]!
      .plot.frames[0]!.lines!;
  assert(Math.abs(exact!.points[12]![1] - tangent!.points[12]![1]) < 1e-10);
  assert(exact!.points[0]![1] > tangent!.points[0]![1]);
  assert(exact!.points.at(-1)![1] > tangent!.points.at(-1)![1]);
});

test("evaluation figures separate future outcomes from available labels and report a workload trade-off", () => {
  const timeline =
    mlEvaluationFigures["ml-validation-cutoff"].panels[0]!.plot.frames[0]!
      .lines!;
  assert.deepEqual(
    timeline
      .slice(0, 5)
      .filter((line) => line.points[1]![0] <= 20)
      .map(({ tone }) => tone),
    [0, 0],
  );
  const table = mlEvaluationFigures["ml-threshold-confusion"];
  assert.deepEqual(
    table.rows.map(({ cells }) => cells.map(([en]) => en)),
    [
      ["2", "1/2", "1/2"],
      ["3", "2/3", "2/2"],
    ],
  );
});
