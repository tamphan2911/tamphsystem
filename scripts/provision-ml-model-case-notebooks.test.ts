import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  companionPath,
  mlCompanion,
} from "../packages/db/prisma/learning-content/coding-companions";
import {
  machineLearningCourseId,
  mlCasework,
  modelCaseWork,
  modelSectionKeys,
} from "../packages/db/prisma/learning-content/uel/machine-learning-remaster";
import { provisionMlModelCaseNotebooks } from "./provision-ml-model-case-notebooks";

test("each worked model notebook runs and only the solution checks the fresh case", () => {
  for (const key of modelSectionKeys) {
    const { worked } = modelCaseWork(key);
    for (const lang of [0, 1] as const) {
      const blocks = readingBlocks(lang ? worked.contentVi : worked.content);
      const plan = mlCompanion(key + "-case");
      assert.ok(
        blocks.some(
          ({ kind, content }) =>
            kind === "text" && content.includes(companionPath(plan, lang)),
        ),
      );
      for (const solution of [false, true]) {
        const path = companionPath(plan, lang, solution);
        if (solution) {
          assert.ok(
            blocks.some(
              ({ kind, content }) =>
                kind === "answer" && content.includes(path),
            ),
          );
          assert.ok(
            !blocks.some(
              ({ kind, content }) => kind === "text" && content.includes(path),
            ),
          );
        }
        const { cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as { cells: { cell_type: string; source: string }[] };
        assert.ok(cells[0]?.source.includes(mlCasework[key].title[lang]));
        const code = cells
          .filter((c) => c.cell_type === "code")
          .map((c) => c.source);
        assert.equal(code.length, 2);
        assert.equal(code[1]!.includes("assert fresh_result"), solution);
        const r = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-"],
          { input: code.join("\n\n"), encoding: "utf8", timeout: 6000 },
        );
        assert.equal(r.status, 0, path + ": " + (r.stderr || r.error));
        const actual = r.stdout
          .trim()
          .split(/\r?\n/)
          .map((line) => JSON.parse(line));
        const expected = mlCasework[key].examples
          .slice(0, solution ? 2 : 1)
          .map((row) => row[1]);
        assert.deepEqual(actual, expected, path);
      }
    }
  }
});

const url = process.env.ML_MODEL_CASE_NOTEBOOK_TEST_DATABASE_URL;
test(
  "published case readings gain download links without rewriting edited lessons",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("ML model case notebook rehearsal");
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          const ids = modelSectionKeys.map(
            (key) => `${machineLearningCourseId}-${key}-model-case-v1`,
          );
          const original = await tx.session.findMany({
            where: { id: { in: ids } },
            orderBy: { id: "asc" },
          });
          assert.equal(original.length, modelSectionKeys.length);
          const custom = original[0]!;
          await tx.session.update({
            where: { id: custom.id },
            data: { contentVi: custom.contentVi + "\n\nGhi chú riêng." },
          });
          assert.equal(
            await provisionMlModelCaseNotebooks(tx),
            modelSectionKeys.length - 1,
          );
          assert.equal(await provisionMlModelCaseNotebooks(tx), 0);
          assert.ok(
            (
              await tx.session.findUniqueOrThrow({ where: { id: custom.id } })
            ).contentVi?.endsWith("Ghi chú riêng."),
          );
          await tx.session.update({
            where: { id: custom.id },
            data: { contentVi: custom.contentVi },
          });
          assert.equal(await provisionMlModelCaseNotebooks(tx), 1);
          for (const old of original) {
            const key = modelSectionKeys.find(
              (key) =>
                old.id === `${machineLearningCourseId}-${key}-model-case-v1`,
            )!;
            const { content, contentVi } = modelCaseWork(key).worked;
            assert.deepEqual(
              await tx.session.findUniqueOrThrow({ where: { id: old.id } }),
              { ...old, content, contentVi },
            );
          }
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
