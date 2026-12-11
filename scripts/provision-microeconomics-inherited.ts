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

// Stock bodies from the diagram rollout and from the earlier structured
// readings rollout. A marker alone is not evidence that the body was unedited.
const otherStockBodies: Partial<Record<Topic, readonly string[]>> = {
  "foundations-claims": [
    "3cbf8b9666a94e3258546d10017477b4f8f6b0821747aeae651775ac2627e1c4",
  ],
  "foundations-systems": [
    "4bf752b32920f000b649b27b27c43675b9e0d59d71af251b46afb8d0fdd77cbc",
  ],
  "review-duopoly-workshop": [
    "f94280d34961c8298cd81cdd54970d6e0b5840cd41533f0c288d2ad4185a272d",
  ],
  "markets-supply-shifts": [
    "d93a07ac28d7384453982fd6184f1df32f77e272020d332d2555000f70953d81",
  ],
  "markets-equilibrium": [
    "13f23c63e89037dd2742b261d0a2b3ce19e9cac013abf2f08c79e55ff8ddfa7a",
    "6e2efbfb814b23949c841da1349ee232efcbf915ae098b35e00e14797b0146f5",
  ],
  "markets-controls": [
    "1886cba14633d071ea43edf2dff435f31f5546b38f9536f921c2c2e4c009d726",
  ],
  "markets-other-elasticities": [
    "f28d913fb07266aab6ba3f2df4e07d5a873f3f00ba67af453d3d933974d7f725",
  ],
  "markets-tax-subsidy": [
    "3f795a37c61d7b14141442d48c304bf8b0b48f3928399d2b315989075936a0d4",
  ],
  "consumer-budget": [
    "9f760fc356fc9966b51bf9b5d93997195dd6384cdd184ef428270cb47ffd8bc4",
    "a3e3a3b8188cb608fb7d9d05422d4a8e0633606a753fbe5bd05236916a9aad35",
  ],
  "consumer-indifference": [
    "b17ae8722cf238b825d3b25c9476a59a7734c444785c17a33083873855a78169",
    "025f4eb9c9e9fc0b0a84a550ea1a004ba93075a3ec43b8498bdfdbc3c5ea121d",
  ],
  "consumer-optimal-bundle": [
    "3df507f401fb1babcf8dd12c508186cd6753befed4c050ece535f111fc3e52a6",
    "dff082d219d950536e38357458b00d770e1adcea45ec690a8d923f8b16f5db77",
  ],
  "consumer-derived-demand": [
    "b49b26c5e0cdc5e3e590f526dbe609cb33bbc0f88878feab814e7a9a2e393d4c",
  ],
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
  const retained: string[] = [];
  for (const row of rows) {
    const id = row.id as `${typeof prefix}${Topic}`;
    const topic = id.slice(prefix.length) as Topic;
    const draft = revisions[topic];
    if (!draft) continue;
    const fingerprint = bodyFingerprint(row);
    if (row.content === draft.body[0] && row.contentVi === draft.body[1])
      continue;
    const isStock =
      fingerprint === stockLessons[id] ||
      otherStockBodies[topic]?.includes(fingerprint);
    if (!isStock) {
      retained.push(row.id);
      continue;
    }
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
  if (retained.length)
    console.info(
      `Microeconomics inherited lessons: kept unmatched bodies: ${retained.sort().join(", ")}.`,
    );
  return changed.sort();
}

const chapterPracticeRevisions = {
  "microeconomics-markets": {
    title: "Chapter practice: Market equilibrium, prices, and welfare",
    titleVi: "Luyện tập cuối chương: Cân bằng thị trường, giá và phúc lợi",
    earlierBodies: [
      "f4721c51c3779434d6f8d79658cac925e2c13854ae3038fd98bc6f2b8833c5ec",
      "dd4c14f0638305764ade631bf7c4ca40a7e719dab4c43295b0e997a2aaa36d3c",
    ],
  },
  "microeconomics-consumer": {
    title: "Chapter practice: Budgets, preferences, and demand",
    titleVi: "Luyện tập cuối chương: Ngân sách, sở thích và cầu",
    earlierBodies: [
      "4eeb0376c2f5333d691f8df034acea4e12987e72e54587a2ab32354e8ec44b80",
      "36f7cbbb364cc8460eda6f644d434fbf3ec996cbd0ed911cdb17a73c45d14a3e",
    ],
  },
} satisfies Record<
  string,
  { title: string; titleVi: string; earlierBodies: string[] }
>;

export async function provisionMicroeconomicsChapterPractice(
  tx: Prisma.TransactionClient,
) {
  const changed: string[] = [];
  for (const { next } of microTextbookDepth) {
    const revision =
      chapterPracticeRevisions[
        next.moduleId as keyof typeof chapterPracticeRevisions
      ];
    if (!revision) continue;
    const { review } = lessonRows(next);
    const scope = {
      id: `${next.moduleId}-${review.key}`,
      moduleId: next.moduleId,
      module: { courseId },
      type: "LESSON_EXPLORATION",
      assessmentKind: null,
      learnExercise: null,
    } as const;
    const saved = await tx.session.findFirst({
      where: scope,
      select: { title: true, titleVi: true, content: true, contentVi: true },
    });
    if (!saved) continue;
    const currentBody =
      saved.content === review.content && saved.contentVi === review.contentVi;
    if (
      !currentBody &&
      !revision.earlierBodies.includes(bodyFingerprint(saved))
    ) {
      console.info(
        `Microeconomics textbook practice: kept unmatched body: ${scope.id}.`,
      );
      continue;
    }
    const rename =
      saved.title === review.title && saved.titleVi === review.titleVi;
    if (currentBody && !rename) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...saved },
      data: {
        content: review.content,
        contentVi: review.contentVi,
        ...(rename && { title: revision.title, titleVi: revision.titleVi }),
      },
    });
    if (result.count) changed.push(scope.id);
  }
  if (changed.length)
    console.info(
      `Microeconomics textbook practice: ${changed.length} updated.`,
    );
  return changed.sort();
}
