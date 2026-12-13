import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { withInvestmentRemaster } from "../packages/db/prisma/learning-content/financial-investment/remaster";
import { alignLegacyQuestion } from "../packages/db/prisma/learning-content/legacy-alignment";
import { modelClinics } from "../packages/db/prisma/learning-content/model-clinics";

const db = new PrismaClient();
const courses = Object.keys(modelClinics);
const clip = (s: string) => {
  const legacy = s
    .split(/\n## (?:Additional examples and notes|Ví dụ và ghi chú bổ sung)\n/)
    .at(-1)!;
  return legacy.split(/\n#{2,3} (?:Model clinic:|Phân tích mô hình:)/)[0]!;
};
const links = (s: string) =>
  [
    ...s.matchAll(/\]\((https?:\/\/[^)\s]+|\/course-materials\/[^)\s]+)\)/g),
  ].map((m) => m[1]!);

async function audit() {
  for (const courseId of courses) {
    const sessions = await db.session.findMany({
      where: { module: { courseId }, assessmentKind: null },
      orderBy: [{ moduleId: "asc" }, { order: "asc" }],
      select: {
        id: true,
        type: true,
        title: true,
        titleVi: true,
        content: true,
        contentVi: true,
        moduleId: true,
      },
    });
    const external = new Set<string>();
    const local = new Set<string>();
    const practice = new Set<string>();
    const worked = new Set<string>();
    for (const row of sessions) {
      assert(
        row.title.trim() &&
          row.titleVi?.trim() &&
          row.content?.trim() &&
          row.contentVi?.trim(),
        row.id,
      );
      const body = [0, 1].map((n) => {
        const lang = n as 0 | 1;
        const original = lang ? row.contentVi! : row.content!;
        return clip(
          courseId === "financial-investment"
            ? withInvestmentRemaster(row.moduleId, row.id, original, lang)
            : original,
        );
      });
      const blocks = body.map(readingBlocks);
      const solutions = blocks.map((parts) =>
        parts.filter(({ kind }) => kind === "answer"),
      );
      assert.equal(solutions[0]!.length, solutions[1]!.length, row.id);
      if (
        row.type === "LESSON_WORKSHOP" ||
        row.id.endsWith("chapter-practice-v1")
      ) {
        if (row.id.endsWith("-worked") && !solutions[0]!.length) {
          assert(
            /\n## (?:From inputs to result|Check and interpret the result)\n/.test(
              body[0]!,
            ),
            row.id,
          );
          assert(
            /\n## (?:Từ dữ liệu đến kết quả|Đối chiếu và diễn giải)\n/.test(
              body[1]!,
            ),
            row.id,
          );
          worked.add(row.id);
        } else
          assert(
            solutions[0]!.length,
            "Missing legacy practice solution: " + row.id,
          );
      }
      if (solutions[0]!.length) practice.add(row.id);
      for (const part of body) {
        for (const url of links(part)) {
          if (url.startsWith("/")) {
            const file = url.split(/[?#]/)[0]!;
            assert(
              existsSync("apps/web/public" + file),
              row.id + " -> " + file,
            );
            local.add(file);
          } else {
            external.add(url);
            assert(
              !/beginners-guide-asset$|tf-idf-weighting-1\.html$/.test(url),
              row.id + " -> " + url,
            );
          }
        }
        if (
          courseId === "financial-investment" &&
          row.id.endsWith("chapter-practice-v1")
        ) {
          assert(
            part.includes(
              "/course-materials/further-reading/investment-elkamhi-",
            ),
            row.id,
          );
          assert(
            !/(?:Chapter (?:7|8|10|24|28)\b|Chương (?:7|8|10|24|28)\b)/.test(
              part.split(/## (?:Read offline|Tải phần đọc về máy)/).at(-1)!,
            ),
            row.id,
          );
        }
      }
    }
    const assessments = await db.session.findMany({
      where: { module: { courseId }, assessmentKind: { not: null } },
      select: {
        learnBank: {
          select: {
            questions: {
              select: { id: true, prompt: true, promptVi: true, poolKey: true },
            },
          },
        },
      },
    });
    for (const { learnBank } of assessments)
      for (const q of learnBank?.questions ?? [])
        assert(
          !alignLegacyQuestion(q.poolKey, q.prompt, q.promptVi),
          "Unrevised audited question: " + q.id,
        );
    console.info({
      courseId,
      sessions: sessions.length,
      practiceWithSolutions: practice.size,
      workedExamples: worked.size,
      localFiles: local.size,
      externalLinks: external.size,
    });
  }
}

audit()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
