import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { buildMacroeconomics } from "../packages/db/prisma/learning-content/macroeconomics";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import { buildResearchMethods } from "../packages/db/prisma/learning-content/research-methods";
import { provisionTheoryCoherence } from "./provision-theory-coherence";

const macroId = "macroeconomics-1";
const overviewId = macroId + "-overview";
const indicatorsId = overviewId + "-indicators";
const shocksId = overviewId + "-shocks";

const structuredDatabase = process.env.MACRO_STRUCTURED_TEST_DATABASE_URL;
test(
  "previously formatted Macro I lessons upgrade without overwriting an instructor edit",
  { skip: !structuredDatabase },
  async () => {
    assert.equal(new URL(structuredDatabase!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: structuredDatabase });
    const rollback = new Error(
      "roll back earlier Macro I formatting rehearsal",
    );
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const indicator = await tx.session.findUniqueOrThrow({
              where: { id: indicatorsId },
            });
            const shock = await tx.session.findUniqueOrThrow({
              where: { id: shocksId },
            });
            assert.match(indicator.content ?? "", /particular graduate/);
            const edited = await tx.session.update({
              where: { id: shocksId },
              data: {
                contentVi: shock.contentVi + "\n\nGhi chú do giảng viên soạn.",
              },
            });
            const overviewIds = [indicatorsId, shocksId];
            assert.deepEqual(
              (await provisionTheoryCoherence(tx)).filter((id) =>
                overviewIds.includes(id),
              ),
              [indicatorsId],
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: shocksId } }),
              edited,
            );
            const revised = await tx.session.findUniqueOrThrow({
              where: { id: indicatorsId },
            });
            assert.equal(
              revised.title,
              "Real GDP, inflation, and unemployment",
            );
            assert.equal(revised.titleVi, "GDP thực, lạm phát và thất nghiệp");
            assert.equal(revised.order, indicator.order);
            assert.deepEqual(
              revised.completionCheck,
              indicator.completionCheck,
            );
            assert.doesNotMatch(revised.content ?? "", /particular graduate/);
            assert.match(revised.content ?? "", /5\.88%/);
            assert.match(revised.contentVi ?? "", /5,88%/);

            await tx.session.update({
              where: { id: shocksId },
              data: { contentVi: shock.contentVi },
            });
            assert.deepEqual(
              (await provisionTheoryCoherence(tx)).filter((id) =>
                overviewIds.includes(id),
              ),
              [shocksId],
            );
            const revisedShock = await tx.session.findUniqueOrThrow({
              where: { id: shocksId },
            });
            assert.equal(
              revisedShock.title,
              "Aggregate demand, supply shocks, and policy",
            );
            assert.deepEqual(
              revisedShock.completionCheck,
              shock.completionCheck,
            );
            assert.match(
              revisedShock.content ?? "",
              /::economics-lab supply-shock/,
            );
            assert.deepEqual(
              (await provisionTheoryCoherence(tx)).filter((id) =>
                overviewIds.includes(id),
              ),
              [],
            );
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);

test("theory and targeted readings precede the case in both languages", () => {
  const macro = buildMacroeconomics().find(({ key }) => key === "overview")!;
  const research = buildResearchMethods().find(({ key }) => key === "design")!;
  for (const lang of [0, 1] as const) {
    const vi = lang === 1;
    const column = vi ? "contentVi" : "content";
    const indicator = macro.sequence.find(({ key }) => key === "indicators")!;
    const shock = macro.sequence.find(({ key }) => key === "shocks")!;
    const scope = research.sessions.find(({ key }) => key === "scope")!;
    for (const [lesson, id] of [
      [indicator, indicatorsId],
      [shock, shocksId],
      [scope, undefined],
    ] as const) {
      const stored = lesson[column];
      const body = id
        ? withAuditedEconomicsReading(macroId, overviewId, id, stored, lang)!
        : stored;
      const headings = vi
        ? [
            "## Khái niệm",
            "## Cơ chế",
            "## Giới hạn",
            "## Đọc",
            "## Ví dụ có lời giải",
          ]
        : [
            "## Concept",
            "## How it works",
            "## Limits",
            "## ",
            "## Worked example",
          ];
      if (!vi) headings[3] = id ? "## Textbook reading" : "## Read a published";
      const locations = headings.map((heading) => body.indexOf(heading));
      assert.ok(
        locations.every((offset, i) => offset > (locations[i - 1] ?? -1)),
      );
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        1,
      );
    }
    assert.ok(!/particular graduate|sinh viên cụ thể/i.test(indicator[column]));
    assert.ok(
      indicator[column].includes(
        ((6 / 102) * 100).toFixed(2).replace(".", vi ? "," : ".") + "%",
      ),
    );
    assert.ok(
      indicator[column].includes(
        ((7 / 104) * 100).toFixed(2).replace(".", vi ? "," : ".") + "%",
      ),
    );
    assert.deepEqual(
      readingBlocks(shock[column]).filter(({ kind }) => kind === "directive"),
      [{ kind: "directive", content: "::economics-lab supply-shock" }],
    );
    assert.ok(
      scope[column].includes(
        "/course-materials/further-reading/research-financial-inclusion-vietnam.pdf",
      ),
    );
  }
});

const database = process.env.THEORY_COHERENCE_TEST_DATABASE_URL;
test(
  "published rehearsal: revise stock lessons in place and preserve custom text, checks, and progress",
  { skip: !database },
  async () => {
    const prisma = new PrismaClient({ datasourceUrl: database! });
    const rollback = new Error("roll back test changes");
    try {
      await assert.rejects(
        prisma.$transaction(async (tx) => {
          const ids = [
            indicatorsId,
            shocksId,
            "macroeconomics-2-labor-wage-setting",
            "macroeconomics-2-inflation-phillips-decomposition",
            "microeconomics-foundations-scarcity",
            "research-methods-finance-banking-design-scope",
            "data-mining-similarity-neighborhood-concept",
            "basic-data-analysis-classification-classification-brief",
            "basic-data-analysis-classification-learn-a-label-concept",
          ];
          const before = await tx.session.findMany({
            where: { id: { in: ids } },
            orderBy: { id: "asc" },
          });
          assert.equal(before.length, ids.length);
          const shocks = before.find(({ id }) => id === shocksId)!;
          const custom = await tx.session.update({
            where: { id: shocksId },
            data: {
              contentVi: shocks.contentVi + "\n\nGhi chú riêng của giảng viên.",
            },
          });
          const user = await tx.user.findFirstOrThrow({ select: { id: true } });
          const completed = await tx.sessionCompletion.upsert({
            where: {
              userId_sessionId: { userId: user.id, sessionId: indicatorsId },
            },
            create: {
              userId: user.id,
              sessionId: indicatorsId,
              courseId: macroId,
              method: "READING_CHECK",
            },
            update: {},
          });
          const edited = await provisionTheoryCoherence(tx);
          assert.deepEqual(
            edited,
            ids.filter((id) => id !== shocksId),
          );
          const after = await tx.session.findMany({
            where: { id: { in: ids } },
            orderBy: { id: "asc" },
          });
          for (const [i, row] of after.entries()) {
            const old = before[i]!;
            if (row.id === shocksId) assert.deepEqual(row, custom);
            else {
              assert.notEqual(row.content, old.content);
              assert.notEqual(row.contentVi, old.contentVi);
              assert.deepEqual(row.completionCheck, old.completionCheck);
              assert.equal(row.order, old.order);
            }
          }
          assert.deepEqual(
            await tx.sessionCompletion.findUnique({
              where: { id: completed.id },
            }),
            completed,
          );
          assert.deepEqual(await provisionTheoryCoherence(tx), []);
          throw rollback;
        }),
        rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
