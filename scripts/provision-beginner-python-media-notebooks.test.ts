import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { nextRequirement } from "../apps/web/sites/learn/lib/completionRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  mediaNotebook,
  videoCheckExplanation,
  videoNotebookBody,
} from "../packages/db/prisma/learning-content/python-finance-lessons/media-notebooks";
import { mediaReview } from "../packages/db/prisma/learning-content/python-finance-lessons/media-review";
import { readingNotebook } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId as courseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { provisionBeginnerPythonMediaNotebooks } from "./provision-beginner-python-media";

test("all 28 video notebooks run the same localized exercise as the lesson", () => {
  const keys = Object.keys(mediaReview) as (keyof typeof mediaReview)[];
  assert.equal(keys.length, 7);
  for (const key of keys) {
    const plan = mediaNotebook(key);
    for (const lang of [0, 1] as const) {
      const body = videoNotebookBody(key, lang);
      const blocks = readingBlocks(body);
      assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
      assert(body.includes(plan.concept[lang]));
      for (const solution of [false, true]) {
        const path = companionPath(readingNotebook(plan.key), lang, solution);
        assert.deepEqual(
          blocks
            .filter(({ content }) => content.includes(path))
            .map(({ kind }) => kind),
          [solution ? "answer" : "text"],
        );
        const doc = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(doc.nbformat, 4);
        assert(doc.cells[0]?.source.includes(plan.title[lang]));
        assert(
          doc.cells.some(({ source }) => source.includes(plan.prompt[lang])),
        );
        const code = doc.cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.deepEqual(code, [
          plan.worked.code,
          solution ? plan.answer.code : "# TODO\n" + plan.worked.code,
        ]);
        const run = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-c", code.join("\n\n")],
          {
            encoding: "utf8",
            timeout: 6000,
          },
        );
        assert.equal(run.status, 0, path + ": " + (run.stderr || run.error));
        assert.equal(
          run.stdout.trimEnd().replaceAll("\r\n", "\n"),
          plan.worked.result +
            "\n" +
            (solution ? plan.answer.result : plan.worked.result),
          path,
        );
      }
    }
  }
});

const database = process.env.LEARN_INTRO_VIDEO_NOTEBOOKS_DATABASE_URL;
test(
  "upgrades only stock notes and explanations while preserving checks, sources, and completion",
  { skip: !database },
  async () => {
    const target = new URL(database!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/intro_python_.*review$/);
    const db = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback Python media rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const videos = () =>
              tx.session.findMany({
                where: { module: { courseId }, type: "LESSON_VIDEO" },
                orderBy: { id: "asc" },
              });
            const before = await videos();
            assert.equal(before.length, 7);
            const edited = before.find(
              ({ id }) =>
                id === "python-finance-control-conditional-walkthrough",
            )!;
            const customId = "python-finance-control-loop-walkthrough";
            const oldCheck = before.find(({ id }) => id === customId)!
              .completionCheck as Prisma.InputJsonObject;
            const customCheck = {
              ...oldCheck,
              explanationVi: "Giải thích riêng của lớp.",
            };
            await tx.session.update({
              where: { id: customId },
              data: { completionCheck: customCheck },
            });
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: "Ghi chú riêng của lớp." },
            });
            const user = await tx.user.create({
              data: {
                email: "intro-videos-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: user.id, progressPercentage: 30 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                sessionId: edited.id,
                userId: user.id,
                method: "TRANSCRIPT_CHECK",
              },
            });
            assert.equal(await provisionBeginnerPythonMediaNotebooks(tx), 6);
            assert.equal(
              (await tx.session.findUnique({ where: { id: edited.id } }))
                ?.contentVi,
              "Ghi chú riêng của lớp.",
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionBeginnerPythonMediaNotebooks(tx), 1);
            assert.equal(await provisionBeginnerPythonMediaNotebooks(tx), 0);
            const after = await videos();
            for (const [
              i,
              { content, contentVi, completionCheck, ...unchanged },
            ] of after.entries()) {
              const prior = before[i]!;
              assert.deepEqual(
                {
                  ...unchanged,
                  content: prior.content,
                  contentVi: prior.contentVi,
                  completionCheck: prior.completionCheck,
                },
                prior,
              );
              assert(content?.includes("## Study notes"));
              assert(contentVi?.includes("## Ghi chú học tập"));
              const videoId = new URL(prior.videoUrl!).searchParams.get(
                "v",
              ) as keyof typeof mediaReview;
              assert.deepEqual(
                completionCheck,
                prior.id === customId
                  ? customCheck
                  : {
                      ...(prior.completionCheck as Prisma.InputJsonObject),
                      ...videoCheckExplanation(videoId),
                    },
              );
              assert.equal(
                nextRequirement({
                  type: unchanged.type,
                  hasCheck: !!completionCheck,
                  hasCodingTests: false,
                  hasMedia: !!unchanged.videoUrl,
                  hasTranscript: !!unchanged.transcriptUrl,
                }),
                "check",
              );
            }
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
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
