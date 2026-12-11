import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { consumerReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/consumer-reading-revisions";
import { microInheritedLessons } from "../packages/db/prisma/learning-content/microeconomics/inherited-lessons";
import { marketReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/market-reading-revisions";
import stockLessons from "../packages/db/prisma/learning-content/microeconomics/stock-lesson-fingerprints.json";
import { microTextbookDepth } from "../packages/db/prisma/learning-content/textbook-path/micro-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";

const courseId = "microeconomics";
const prefix = `${courseId}-` as const;
const revisions = {
  ...microInheritedLessons,
  ...marketReadingRevisions,
  ...consumerReadingRevisions,
};
type Topic = keyof typeof revisions;

// Known stock bodies from later releases, including the versions with diagrams.
const laterStockBodies: Partial<Record<Topic, string>> = {
  "review-duopoly-workshop":
    "f94280d34961c8298cd81cdd54970d6e0b5840cd41533f0c288d2ad4185a272d",
  "markets-equilibrium":
    "13f23c63e89037dd2742b261d0a2b3ce19e9cac013abf2f08c79e55ff8ddfa7a",
  "consumer-budget":
    "9f760fc356fc9966b51bf9b5d93997195dd6384cdd184ef428270cb47ffd8bc4",
  "consumer-indifference":
    "b17ae8722cf238b825d3b25c9476a59a7734c444785c17a33083873855a78169",
  "consumer-optimal-bundle":
    "3df507f401fb1babcf8dd12c508186cd6753befed4c050ece535f111fc3e52a6",
};

const stockTitles: Partial<Record<Topic, readonly [string, string]>> = {
  "review-market-tax-workshop": [
    "Calculation workshop: Equilibrium, tax incidence, and welfare",
    "Thực hành tính toán: Cân bằng, gánh nặng thuế và phúc lợi",
  ],
  "review-duopoly-workshop": [
    "Calculation workshop: Collusion, Cournot, and deviation incentives",
    "Thực hành tính toán: Hợp tác, Cournot và động cơ đi chệch",
  ],
  "markets-equilibrium": [
    "Find equilibrium and trace simultaneous shocks",
    "Tìm cân bằng và phân tích các cú sốc đồng thời",
  ],
  "markets-controls": [
    "Diagnose price ceilings, price floors, and rationing",
    "Phân tích giá trần, giá sàn và phân phối hàng thiếu",
  ],
  "markets-other-elasticities": [
    "Measure supply, income, and cross-price responses",
    "Đo phản ứng của cung, thu nhập và giá chéo",
  ],
  "markets-tax-subsidy": [
    "Solve a tax wedge and compare a subsidy",
    "Giải chênh lệch thuế và so sánh trợ cấp",
  ],
  "consumer-budget": [
    "Draw the budget line and its pivots",
    "Vẽ đường ngân sách và sự xoay chuyển",
  ],
  "consumer-optimal-bundle": [
    "Find an interior optimum and test corners",
    "Tìm tối ưu nội biên và kiểm tra nghiệm góc",
  ],
  "consumer-derived-demand": [
    "Derive individual demand and aggregate it horizontally",
    "Suy ra cầu cá nhân và cộng ngang thành cầu thị trường",
  ],
};

function bodyFingerprint(row: {
  content: string | null;
  contentVi: string | null;
}) {
  return createHash("sha256")
    .update(JSON.stringify([row.content, row.contentVi]))
    .digest("hex");
}

export async function provisionMicroeconomicsInherited(
  tx: Prisma.TransactionClient,
) {
  const topics = Object.keys(revisions) as Topic[];
  const scope = {
    module: { courseId },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: topics.map((topic) => prefix + topic) } },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
    },
  });
  const changed: string[] = [];
  for (const row of rows) {
    const id = row.id as `${typeof prefix}${Topic}`;
    const topic = id.slice(prefix.length) as Topic;
    const draft = revisions[topic];
    if (!draft) continue;
    const fingerprint = bodyFingerprint(row);
    const isStock =
      fingerprint === stockLessons[id] ||
      fingerprint === laterStockBodies[topic];
    if (!isStock) continue;
    const oldTitle = stockTitles[topic] ?? draft.title;
    const rename = row.title === oldTitle[0] && row.titleVi === oldTitle[1];
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content: draft.body[0],
        contentVi: draft.body[1],
        ...(rename && { title: draft.title[0], titleVi: draft.title[1] }),
      },
    });
    if (result.count) changed.push(row.id);
  }
  if (changed.length)
    console.info(
      `Microeconomics inherited lessons: ${changed.length} revised.`,
    );
  return changed.sort();
}

const stockPracticeBodies = new Map([
  [
    "microeconomics-markets",
    "f4721c51c3779434d6f8d79658cac925e2c13854ae3038fd98bc6f2b8833c5ec",
  ],
  [
    "microeconomics-consumer",
    "4eeb0376c2f5333d691f8df034acea4e12987e72e54587a2ab32354e8ec44b80",
  ],
]);

export async function provisionMicroeconomicsChapterPractice(
  tx: Prisma.TransactionClient,
) {
  const changed: string[] = [];
  for (const { next } of microTextbookDepth) {
    const fingerprint = stockPracticeBodies.get(next.moduleId);
    if (!fingerprint) continue;
    const { review } = lessonRows(next);
    const scope = {
      id: `${next.moduleId}-${review.key}`,
      moduleId: next.moduleId,
      module: { courseId },
      type: "LESSON_EXPLORATION",
      assessmentKind: null,
      learnExercise: null,
    } as const;
    const body = await tx.session.findFirst({
      where: scope,
      select: { content: true, contentVi: true },
    });
    if (!body || bodyFingerprint(body) !== fingerprint) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...body },
      data: { content: review.content, contentVi: review.contentVi },
    });
    if (result.count) changed.push(scope.id);
  }
  if (changed.length)
    console.info(
      `Microeconomics textbook practice: ${changed.length} updated.`,
    );
  return changed.sort();
}
