import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { rAuditFile, rAuditPractice } from "../packages/db/prisma/learning-content/uel/r-manual-audit-practice";
import { rManualAuditAdditions } from "./provision-r-manual-audit";

const prefix = "financial-software-r-";
const rscript = process.env.LEARN_RSCRIPT_BIN;
const localPath = (path: string) => "apps/web/public" + path;

test("ten R workshop starters and references are localized; only the references appear inside the disclosure", () => {
  const additions = rManualAuditAdditions();
  assert.equal(additions.size, 34);
  for (const [key] of rAuditPractice) for (const lang of [0, 1] as const) {
    const blocks = readingBlocks(additions.get(prefix + key + "-practice")!.after![lang]);
    for (const solution of [false, true]) {
      const path = rAuditFile(key, lang, solution);
      assert.ok(existsSync(localPath(path)));
      assert.ok(blocks.some(({ kind, content }) => kind === (solution ? "answer" : "text") && content.includes(path)));
    }
  }
  const midterm = additions.get(prefix + "midterm-v1")!.after!;
  assert.ok(midterm.every((content) => [...content.matchAll(/-practice\)/g)].length === 8 && !content.includes("-derivatives-")));
});

test("all 40 R files source without error; each solution matches the published console answer", { skip: !rscript }, () => {
  assert.equal(rAuditPractice.length, 10);
  for (const [key, , , expected] of rAuditPractice) for (const lang of [0, 1] as const) {
    for (const solution of [false, true]) {
      const script = readFileSync(localPath(rAuditFile(key, lang, solution)), "utf8");
      const probe = [
        'options(device = function(...) pdf(file = tempfile(fileext=".pdf"), ...))',
        script,
        'if (dev.cur() > 1L) invisible(dev.off())',
      ].join("\n");
      const run = spawnSync(rscript!, ["--vanilla", "-"], {
        input: probe, encoding: "utf8", timeout: 12000,
      });
      assert.equal(run.status, 0, key + ": " + (run.error?.message ?? run.stderr));
      assert.equal(run.stdout.trim(), solution ? expected : "", key);
    }
  }
});
