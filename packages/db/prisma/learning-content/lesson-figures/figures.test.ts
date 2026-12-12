import assert from "node:assert/strict";
import { test } from "node:test";
import { insertReadingFigure } from "../../../../../scripts/provision-reading-figures";
import { readingFigure, readingFigureCatalog as catalog } from "./index";

test("reading figures have distinct targets, bilingual context, and valid static marks", () => {
  const targets = new Set<string>();
  const kinds = new Set<string>();
  for (const [key, figure] of Object.entries(catalog)) {
    assert.match(key, /^[a-z0-9-]+$/);
    assert.equal(readingFigure(key), figure);
    assert(figure.title.every(Boolean) && figure.caption.every(Boolean), key);
    assert.notEqual(figure.caption[0], figure.caption[1], key);
    kinds.add(figure.kind);
    const target =
      "id" in figure.target ? figure.target.id : figure.target.suffix;
    if (!("inline" in figure && figure.inline)) {
      assert(!targets.has(target), key);
      targets.add(target);
    }
    if (figure.kind === "exchange") {
      assert(figure.left.every(Boolean) && figure.right.every(Boolean), key);
      assert(figure.markets.every(({ name, leftToRight, rightToLeft }) =>
        [name, leftToRight, rightToLeft].every((label) => label.every(Boolean))), key);
    }
    if (figure.kind === "matrix") {
      for (const row of figure.rows)
        assert.equal(row.cells.length, figure.columns.length, key);
    }
    if (figure.kind === "dag") {
      for (const { nodes, edges } of figure.panels) {
        const ids = new Set(nodes.map(({ id }) => id));
        assert.equal(ids.size, nodes.length, key);
        for (const [id, other] of edges) assert(ids.has(id) && ids.has(other) && id !== other, key);
        const visited = new Set<string>();
        const visit = (id: string, ancestors = new Set<string>()) => {
          assert(!ancestors.has(id), key);
          if (visited.has(id)) return;
          const next = new Set(ancestors).add(id);
          for (const [from, to] of edges) if (from === id) visit(to, next);
          visited.add(id);
        };
        for (const { id, at: [x, y], label } of nodes) {
          assert(x >= 14 && x <= 196 && y >= 14 && y <= 130 && label.every(Boolean), key);
          visit(id);
        }
      }
    }
    if (figure.kind === "plots") {
      for (const { plot } of figure.panels) {
        assert.equal(plot.frames.length, 1, key);
        assert.equal(plot.focus, undefined, key);
        const frame = plot.frames[0]!;
        const points = [
          ...(frame.lines ?? []).flatMap((line) => line.points),
          ...(frame.points ?? []).map(({ at }) => at),
          ...(frame.rects ?? []).flatMap(([x0, x1, y0, y1]) => [
            [x0, y0],
            [x1, y1],
          ]),
        ];
        assert(points.length > 0, key);
        for (const [x, y] of points) {
          assert(Number.isFinite(x) && Number.isFinite(y), key);
          if (plot.xDomain)
            assert(x! >= plot.xDomain[0] && x! <= plot.xDomain[1], key);
          if (plot.yDomain)
            assert(y! >= plot.yDomain[0] && y! <= plot.yDomain[1], key);
        }
      }
    }
  }
  assert.deepEqual([...kinds].sort(), ["branches", "dag", "exchange", "flow", "matrix", "plots"]);
  assert.equal(readingFigure("constructor"), undefined);
});

test("numeric illustrations match the worked relationships", () => {
  const revenue =
    catalog["micro-elastic-revenue"].panels[0]!.plot.frames[0]!.rects!;
  const area = ([x0, x1, y0, y1]: (typeof revenue)[number]) =>
    (x1 - x0) * (y1 - y0);
  assert.equal(area(revenue[2]!) - area(revenue[1]!), -40);

  const allocation = catalog["science-array-axis"].rows;
  const totals = allocation[3]!.cells.map((cell) => Number(cell[0]));
  assert.deepEqual(totals, [53, 32]);
  for (const [column, total] of totals.entries()) {
    assert.equal(
      allocation
        .slice(0, 3)
        .reduce((sum, row) => sum + Number(row.cells[column]![0]), 0),
      total,
    );
  }

  const [level, components] = catalog[
    "finance-python-decomposition"
  ].panels.map(({ plot }) => plot.frames[0]!.lines!);
  for (const [index, [, y]] of level![0]!.points.entries()) {
    assert.equal(
      y,
      level![1]!.points[index]![1] +
        components![0]!.points[index]![1] +
        components![1]!.points[index]![1],
    );
  }
});

test("figures insert next to the specified explanation without replacing text", () => {
  const body = "First paragraph.\n\n## Next topic\n\nAn instructor edit.";
  const result = insertReadingFigure(body, "example", "## Next topic");
  assert.equal(
    result,
    "First paragraph.\n\n::reading-figure example\n\n## Next topic\n\nAn instructor edit.",
  );
  assert.equal(
    insertReadingFigure(result!, "example", "## Next topic"),
    result,
  );
  assert.equal(
    insertReadingFigure(body, "example", "## A changed heading"),
    null,
  );
  assert.equal(
    insertReadingFigure("One paragraph.", "example"),
    "One paragraph.\n\n::reading-figure example",
  );
});
