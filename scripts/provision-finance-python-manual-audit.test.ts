import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath, financeCompanion } from "../packages/db/prisma/learning-content/coding-companions";
import { financeAuditLabs } from "../packages/db/prisma/learning-content/uel/python-finance-audit-labs";
import { financePythonManualAuditUpdates } from "./provision-finance-python-manual-audit";

const prefix = "financial-software-python-";
test("all 19 audit starter and solution pairs run in both languages on the stated inputs", () => {
  const plan = financePythonManualAuditUpdates();
  const files: string[] = [];
  assert.equal(financeAuditLabs.length, 19);
  for (const [unit, topic, instructions] of financeAuditLabs) {
    for (const lang of [0, 1] as const) {
      const render = plan.get(prefix + unit + "-" + topic + "-practice")!;
      const fixture = lang ? "Tình huống\n\n## Hướng giải quyết\n\nLời giải" : "Scenario\n\n## Reasoned response\n\nSolution";
      const revised = render(fixture, lang);
      assert.equal(render(revised, lang), revised);
      assert.ok(revised.includes(instructions[lang]));
      for (const answer of [false, true]) {
        const href = companionPath(financeCompanion(unit, topic + "-audit"), lang, answer);
        assert.ok(readingBlocks(revised).some(({ kind, content }) => kind === (answer ? "answer" : "text") && content.includes(href)));
        const path = "apps/web/public" + href;
        assert.ok(existsSync(path));
        files.push(path);
      }
    }
  }
  const run = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", [
    "import contextlib, io, json, sys",
    "from pathlib import Path",
    "from warnings import filterwarnings",
    "filterwarnings('ignore', message='FigureCanvasAgg is non-interactive.*')",
    "for path in json.load(sys.stdin.buffer):",
    "    env = {}",
    "    book = json.loads(Path(path).read_text(encoding='utf-8'))",
    "    for cell in book['cells']:",
    "        if cell['cell_type'] == 'code':",
    "            with contextlib.redirect_stdout(io.StringIO()):",
    "                exec(compile(''.join(cell['source']), path, 'exec'), env)",
  ].join("\n")], { env: { ...process.env, MPLBACKEND: "Agg" }, input: JSON.stringify(files), encoding: "utf8", timeout: 60000 });
  assert.equal(run.status, 0, run.error?.message ?? run.stderr);
});

test("the kernel demonstration is not assigned an unrelated reading and the midterm stays in scope", () => {
  const plan = financePythonManualAuditUpdates();
  assert.equal(plan.has(prefix + "python-environment-worked"), false);
  for (const [kind, size] of [["midterm", 6], ["final", 9]] as const) {
    const render = plan.get(prefix + kind + "-v1")!;
    for (const lang of [0, 1] as const) {
      const content = render("Existing assessment", lang);
      assert.equal([...content.matchAll(/-decision-memo\)/g)].length, size);
      assert.ok(!content.includes("::reading-answer"));
    }
  }
});
