import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  dataReadingBody,
  dataReadings,
  ledgerSamplePath,
  type DataTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/data-audit";
import { readingNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonData } from "./provision-beginner-python-data";

const topics = Object.keys(dataReadings) as DataTopic[];
const ledgerFolder = resolve("apps/web/public/course-materials/python-finance");

function run(code: string) {
  const result = spawnSync(process.env.PYTHON_BIN ?? "python", ["-c", code], {
    cwd: ledgerFolder,
    env: { ...process.env, PYTHONUTF8: "1" },
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("all 28 localized data notebooks match their lessons and execute with the assigned files", () => {
  const ledger = readFileSync("apps/web/public" + ledgerSamplePath, "utf8");
  for (const key of topics) {
    const topic = dataReadings[key];
    for (const locale of [0, 1] as const) {
      const body = dataReadingBody(key, locale);
      const starter = companionPath(readingNotebook(key), locale);
      const solution = companionPath(readingNotebook(key), locale, true);
      const positions = [
        topic.foundation[locale],
        topic.source,
        topic.worked.code,
        topic.prompt[locale],
        starter,
        "::reading-answer",
        topic.answer.code,
        solution,
        "::end-reading-answer",
      ].map((part) => body.indexOf(part));
      assert(
        positions.every((at, i) => at >= 0 && (!i || at > positions[i - 1]!)),
        key,
      );
      assert.equal(
        body.includes(ledgerSamplePath),
        key === "files-sample-ledger",
      );
      assert.equal(
        body.includes("::reading-figure python-csv-fields"),
        key === "files-csv-schema",
      );
      for (const path of [starter, solution]) {
        const { nbformat, cells } = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4, path);
        const code = cells
          .filter((c) => c.cell_type === "code")
          .map((c) => c.source);
        assert(cells[0]?.source.includes(topic.title[locale]), path);
        assert(cells[3]?.source.includes(topic.prompt[locale]), path);
        assert.deepEqual(code, [
          topic.worked.code,
          path === starter ? topic.starterCode : topic.answer.code,
        ]);
        assert.equal(
          run(code.join("\n\n")),
          path === starter
            ? topic.worked.result
            : topic.worked.result + "\n" + topic.answer.result,
          path,
        );
        if (key === "files-sample-ledger")
          assert(
            cells[1]?.source.includes(
              "https://learn.tamph.com" + ledgerSamplePath,
            ),
            path,
          );
      }
    }
  }
  assert.equal(
    readFileSync("apps/web/public" + ledgerSamplePath, "utf8"),
    ledger,
  );
});

test("CSV validation distinguishes malformed rows from zero and file modes preserve or replace as specified", () => {
  const csv = dataReadings["files-csv-schema"].answer.code.split(
    '\n\ninspect_csv("id,memo,total',
  )[0]!;
  assert.equal(
    run(csv + '\ninspect_csv("id,memo,memo,amount_cents\\nTX,AAA,BBB,0\\n")'),
    "Duplicate column names",
  );
  assert.equal(
    run(csv + '\ninspect_csv("id,memo,amount_cents\\nTX,AAA,0,extra\\n")'),
    "Wrong field count in record 1",
  );
  assert.equal(
    run(
      csv +
        "\ninspect_csv('id,memo,amount_cents\\nTX,\"first\\nsecond\",0\\n')",
    ),
    "TX first\nsecond 0",
  );
  const modes = dataReadings["files-write-and-read"].worked.code;
  assert.equal(
    run(modes.replace('path.open("a"', 'path.open("w"')),
    "reconciled",
  );
});

const url = process.env.LEARN_INTRO_DATA_AUDIT_DATABASE_URL;
test(
  "stock revisions are scoped and retain an edited file assignment, saved checks and exam attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback data audit");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const scope = { module: { courseId } };
            const sessions = () =>
              tx.session.findMany({
                where: scope,
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const before = await sessions();
            assert.equal(before.length, 188);
            const known = topics.map((key) => "python-finance-" + key);
            const ledgerId = "python-finance-files-sample-ledger";
            const custom = await tx.session.update({
              where: { id: ledgerId },
              data: { resourceUrl: "https://example.invalid/instructor.csv" },
              include: { learnExercise: true },
            });
            const student = await tx.user.create({
              data: {
                email: "python-data-audit@example.invalid",
                passwordHash: "fixture",
              },
            });
            const sessionId = "python-finance-lists-slicing-and-sorting";
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: student.id,
                sessionId,
                readingSeconds: 131,
                selfCheckAnswer: 0,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId,
                completedAt: new Date("2026-03-01Z"),
                method: "READING_CHECK",
              },
            });
            const final = before.find(
              (s) => s.assessmentKind === "FINAL",
            )?.learnExercise;
            assert(final);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId: student.id,
                deadlineAt: new Date("2027-01-02Z"),
                questions: [{ id: "frozen", prompt: "Saved exam item" }],
              },
            });
            assert.equal(await provisionBeginnerPythonData(tx), 6);
            assert.equal(await provisionBeginnerPythonData(tx), 0);
            assert.deepEqual(
              await tx.session.findUnique({
                where: { id: ledgerId },
                include: { learnExercise: true },
              }),
              custom,
            );
            await tx.session.update({
              where: { id: ledgerId },
              data: { resourceUrl: ledgerSamplePath },
            });
            assert.equal(await provisionBeginnerPythonData(tx), 1);
            assert.equal(await provisionBeginnerPythonData(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [i, row] of before.entries()) {
              const updated = after[i]!;
              if (!known.includes(row.id)) assert.deepEqual(updated, row);
              else {
                assert.equal(
                  updated.content,
                  dataReadingBody(
                    row.id.slice("python-finance-".length) as DataTopic,
                    0,
                  ),
                );
                const { title, titleVi, content, contentVi, ...other } =
                  updated;
                assert.deepEqual(
                  {
                    ...other,
                    title: row.title,
                    titleVi: row.titleVi,
                    content: row.content,
                    contentVi: row.contentVi,
                  },
                  row,
                );
              }
            }
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: { userId: student.id, sessionId } },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
