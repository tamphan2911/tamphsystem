import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { consumerReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/consumer-reading-revisions";
import { firmReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/firm-reading-revisions";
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
  ...firmReadingRevisions,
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
  "production-productivity": [
    "88704846d9a08b425c83444734dcafadcb2efd62aabb8f7ce67928df432c8856",
    "6548c11670bb2c9ce3db98ac029d13e1f677f6528a6f9d8ecfb01ef69b96543c",
  ],
  "production-scale": [
    "257c3e6c9d59b85e3d23f516838cb21e82ed0050f18fbc52f5d599022f114c92",
  ],
  "production-isocost": [
    "a7691001d60119bafc4f6dec087f2bd82ce60754ab159521c3b803835a07f2ab",
  ],
  "production-min-cost": [
    "a8f91c5680ed9c8419333f69d772e039aa2a0fd63e3071aff46e62cc4f265624",
    "73037fa2da82fc80bfd96a09e7181dd208ca6fe0917fa31e399d65c840b17ae4",
  ],
  "costs-short-run-cost": [
    "957f82a3b0b3d30c05821a9a8c46cd750dcd927bc518ed0e39b2958c2f7db4ea",
    "15de5841174910ac313afc9064f8ce7c9f1c21aaf086df70c798ba875693e515",
  ],
  "costs-long-run-cost": [
    "30ba3afd252c7863806f4b0a7fb64d873c4a405111f43da2606d06d005c455c7",
  ],
  "costs-revenue-profit": [
    "be1942148325ea216ed2205073c689c1696c22cb4845d74c5f9cd183fca58fcc",
    "dc621f969edd624e2390d2aab8510c90ea2a1c680ed24731ec924693ecbbd905",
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
  "production-productivity": [
    "Calculate total, average, and marginal product",
    "Tính tổng sản phẩm, năng suất bình quân và năng suất biên",
  ],
  "production-scale": [
    "Compare diminishing marginal product with returns to scale",
    "So sánh năng suất biên giảm dần và lợi tức theo quy mô",
  ],
  "production-isocost": [
    "Draw isoquants and isocost lines",
    "Vẽ đường đồng lượng và đường đồng phí",
  ],
  "production-min-cost": [
    "Minimize cost and compare a technological improvement",
    "Tối thiểu chi phí và phân tích cải tiến công nghệ",
  ],
  "costs-short-run-cost": [
    "Compute total, average, and marginal cost",
    "Tính tổng chi phí, chi phí bình quân và chi phí biên",
  ],
  "costs-long-run-cost": [
    "Compare plants and identify economies of scale",
    "So sánh quy mô nhà xưởng và tính kinh tế theo quy mô",
  ],
  "costs-revenue-profit": [
    "Separate revenue, profit, and constrained choices",
    "Phân biệt doanh thu, lợi nhuận và lựa chọn có ràng buộc",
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
    if (result.count && topic === "production-isocost") {
      const original = {
        prompt:
          "Which combination minimizes spending only after we compare costs?",
        promptVi: "Phối hợp nào ít tốn chi phí nhất sau khi so sánh?",
        correct: 1,
        options: ["(6,6)", "(12,3)", "(18,2)"],
        optionsVi: ["(6,6)", "(12,3)", "(18,2)"],
      };
      await tx.session.updateMany({
        where: { ...scope, id: row.id, completionCheck: { equals: original } },
        data: {
          completionCheck: {
            ...original,
            prompt:
              "If labor costs 2 and capital costs 8 per unit, which of these bundles with output 6 costs least? The coordinates are (labor, capital).",
            promptVi:
              "Nếu một đơn vị lao động có giá 2 và một đơn vị vốn có giá 8, tổ hợp nào trong ba phương án cùng cho sản lượng 6 có chi phí thấp nhất? Thứ tự tọa độ là (lao động, vốn).",
            explanation:
              "The three bundles cost 60, 48, and 52 respectively. Equal output does not mean equal cost.",
            explanationVi:
              "Ba tổ hợp lần lượt tốn 60, 48 và 52. Cùng sản lượng không có nghĩa là cùng chi phí.",
          } satisfies Prisma.InputJsonObject,
        },
      });
    }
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
  "microeconomics-production": {
    title: "Chapter practice: Inputs, output, and returns to scale",
    titleVi:
      "Luyện tập cuối chương: Đầu vào, sản lượng và hiệu suất theo quy mô",
    earlierBodies: [
      "ac1924b98c84817c38ae53aeefcab5196d57f7f36c7bf5ef5ed89032b94a0529",
      "f04f4430f690cd1cb7315ca4860a4570929de264b96370abac5a05d836d5d730",
    ],
  },
  "microeconomics-costs": {
    title: "Chapter practice: Cost measures, scale, and profit",
    titleVi: "Luyện tập cuối chương: Thước đo chi phí, quy mô và lợi nhuận",
    earlierBodies: [
      "2bae0fed376d95820fadebfa32ed65e1249b12aef7d601e6a20e3d079a0f19b6",
      "c162fc14d1c8f516a1d0784da9ff69346770a6a4d9463b9f38d7ae4dec658a71",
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
