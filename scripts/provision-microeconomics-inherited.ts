import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { competitionReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/competition-reading-revisions";
import { consumerReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/consumer-reading-revisions";
import {
  cumulativeAssetPractice,
  cumulativeReadingRevisions,
} from "../packages/db/prisma/learning-content/microeconomics/cumulative-reading-revisions";
import { factorReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/factor-reading-revisions";
import { firmReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/firm-reading-revisions";
import { imperfectReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/imperfect-reading-revisions";
import { microInheritedLessons } from "../packages/db/prisma/learning-content/microeconomics/inherited-lessons";
import { marketReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/market-reading-revisions";
import { monopolyReadingRevisions } from "../packages/db/prisma/learning-content/microeconomics/monopoly-reading-revisions";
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
  ...competitionReadingRevisions,
  ...monopolyReadingRevisions,
  ...imperfectReadingRevisions,
  ...factorReadingRevisions,
  ...cumulativeReadingRevisions,
};
type Topic = keyof typeof revisions;

// Stock bodies from the diagram rollout and from the earlier structured
// readings rollout. A marker alone is not evidence that the body was unedited.
const otherStockBodies: Partial<Record<Topic, readonly string[]>> = {
  "review-reading-method": [
    "ae30a3c2cc9d9b9e2b81900554f0a34aecfac2b249e42827ec68fa94317d3598",
  ],
  "review-production-to-labor": [
    "aec5637b7badbcdc76fa96c7f95543eb194a809ba41a3a1a220e9cb3c09444ca",
  ],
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
  "competition-price-taking": [
    "edd1cad2fd3308eeff87455127e67627de016c285f0b18f4ae3b4be8c0242998",
    "c125c2e4a466ce5e92960ab7715a996a03b41c3cb5811dd4782adb387f672a51",
  ],
  "competition-profit-output": [
    "60fbfe5aba37308bde1afc16420d0bba1f1707ab946abeb0502919f8ce8ca02b",
  ],
  "competition-shutdown": [
    "15fa65e7a78ac7810bd2ed479f8c0c85ec419f73ac6743b2934b05b8a3a80eca",
    "3f8598308a593ac91f6d75eb13295e46610fbd6a5a49f1b59602a6bcf6bfdd89",
  ],
  "competition-industry-supply": [
    "a0747ef6e6ea0547e308a7cfdc95f1f8b85fb09ebd9fe3ae9972a5cb62fabfeb",
  ],
  "monopoly-barriers": [
    "a2d925cb0c8c2a424d8d198f1c52f370ee9b032222507d378329e3753c425357",
    "39021dc9facdc45a6068e51ca781826819b387df5128fc23eaaacdafbc274d99",
  ],
  "monopoly-optimal-price": [
    "619f89d92f54a20be225299d0a0a2803ed07161217479292a5dcc476bc7ddeb7",
    "7920fd2f7b4b7d2820bb36e28c9c67e9465e73a1ca8501a9d5788c483b385677",
  ],
  "monopoly-welfare": [
    "c316ea407dddb1c456a48dee70094f4a50dcce6466f4da5d237a67df4ee44c15",
    "806fe196626b75738034c2dbe1da67238199fbc943dbfa9816be6ba00ff61635",
  ],
  "monopoly-discrimination": [
    "f4957beac2a6407278cd5a0604b366ac0a96c9df10bbf6979a382565e340f971",
    "6ef9026d7a3e2422bd4d7d212e92835b450289bff61317a186e0818bbd9c4fef",
  ],
  "monopoly-pricing-designs": [
    "bf3f45bfab0434436d023bcf5a80046e61c135b62e6fc1f7c7adfd9a3d8c1d39",
  ],
  "monopoly-regulation": [
    "09142069c586866619733b25b24e6aec21a6ab04c037006888acd6caf67b5617",
    "12311d24561daa3ef41526e90e59ffbf6ac327aafd0de6fc45b703ef70ea4d3c",
  ],
  "imperfect-differentiation": [
    "600668b0e4d9466c4168fdd6be36c58669dca052fd5fc442c254a450dacfbf6a",
  ],
  "imperfect-long-run": [
    "7118cdd6b3dcd64c0ec6dec742f8cf9703b765d1a669b6c8ccaeedce4e0cabca",
    "7a9279834edc4bbb1400cd45a53e9f10d357906a55c9d26dba60c92da69240f5",
  ],
  "imperfect-game": [
    "4a3e1b3bf08bea6e1cca376322dcf7d7166cc62ff9b21d9159d943a3f42cc975",
    "67f22e1a428b2a0ee8de8658df893eb18110026f777cc522824b294661241d48",
  ],
  "imperfect-cournot": [
    "c220f5682ff4e80a69dcf7ebd975f0880d950595b94bd60248e486a4df0ad52b",
    "d67133413fe173f6931c3c36f7eefa33e2e965268a324c4b2c91dd97fc237e3b",
  ],
  "imperfect-bertrand": [
    "aed7f720aaddf3f2a8e2379c70ee2b4311b67448d64dd4d9c9bacca27bdbf68e",
    "9c63589029c8efdabab936515552afa4fd0e6f8611ae1171b591e877284bca30",
  ],
  "factors-derived-labor": [
    "f9f8ad5caa282e1ff90a7cb067f5984f2d53a46cf25aae90eb119f8dcc769917",
    "2d33f183ba5e30423417bffe674ff1260397eb8f79f71b1ba83bf24430a7af96",
  ],
  "factors-labor-equilibrium": [
    "753610a12488e950626441a4a9ab773016206cfb1ccd2d4d4c87bb5d92463f56",
    "de7dee95504397fe0a90fc9a8912559645939216a86a5793e3c0dd148690554a",
  ],
  "factors-capital": [
    "77cc07049874bf243817e9adf8a0278cc387de7e9e9eb8e14eb1f613abe396d9",
    "903b5b79172ecdc65a0f6ef821bad3c5b87b57ae5ee781758ee948b33a090238",
  ],
  "factors-land": [
    "8267d46249f3e1c5bb0c273a80a2d289fdb0f68462674b30bfd6b43034f35f3e",
    "c69dabc55eea64f91cb9f16ade223c3ec220201d46ea5d33d99b765ef56e218b",
  ],
  "factors-factor-policy": [
    "29fbfd806ffd27965032ca1e867f9229c58647be83261d941a1ee161a8ce6cbb",
    "2e63a40024cf7fa0107608692c7316f2b80aa4dcb1b5ebb5092fd2522394c246",
  ],
};

const stockTitles: Partial<Record<Topic, readonly [string, string]>> = {
  "review-reading-method": [
    "Choose the model before calculating",
    "Chọn mô hình trước khi tính",
  ],
  "review-production-to-labor": [
    "Connect goods markets to factor markets",
    "Kết nối thị trường hàng hóa với thị trường yếu tố",
  ],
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
  "competition-price-taking": [
    "A price-taking firm faces a flat demand curve",
    "Doanh nghiệp chấp nhận giá có đường cầu ngang",
  ],
  "competition-profit-output": [
    "Choose output and calculate economic profit",
    "Chọn sản lượng và tính lợi nhuận kinh tế",
  ],
  "competition-shutdown": [
    "Distinguish temporary shutdown from break-even",
    "Phân biệt đóng cửa tạm thời với hòa vốn",
  ],
  "competition-industry-supply": [
    "From firm supply to industry supply and entry",
    "Từ cung doanh nghiệp đến cung ngành và gia nhập",
  ],
  "monopoly-barriers": [
    "Identify monopoly and its barriers to entry",
    "Nhận diện độc quyền và rào cản gia nhập",
  ],
  "monopoly-optimal-price": [
    "Use marginal revenue to choose quantity and price",
    "Dùng doanh thu biên để chọn lượng và giá",
  ],
  "monopoly-welfare": [
    "Compare monopoly and competition with surplus",
    "So sánh độc quyền và cạnh tranh bằng thặng dư",
  ],
  "monopoly-discrimination": [
    "Distinguish the three degrees of price discrimination",
    "Phân biệt ba cấp độ phân biệt giá",
  ],
  "monopoly-pricing-designs": [
    "Peak pricing, two-part tariffs, and bundles",
    "Định giá cao điểm, giá hai phần và giá gộp",
  ],
  "monopoly-regulation": [
    "Compare a price cap, unit tax, and fixed tax",
    "So sánh giá trần, thuế theo lượng và thuế cố định",
  ],
  "imperfect-differentiation": [
    "Understand differentiated products and entry",
    "Hiểu khác biệt hóa sản phẩm và gia nhập",
  ],
  "imperfect-long-run": [
    "Explain long-run zero profit without P = MC",
    "Giải thích lợi nhuận dài hạn bằng 0 dù P không bằng MC",
  ],
  "imperfect-game": [
    "Read a payoff matrix and find Nash equilibrium",
    "Đọc ma trận lợi ích và tìm cân bằng Nash",
  ],
  "imperfect-cournot": [
    "Compare cartel and Cournot quantities",
    "So sánh sản lượng cartel và Cournot",
  ],
  "imperfect-bertrand": [
    "Compare quantity and price competition",
    "So sánh cạnh tranh theo lượng và theo giá",
  ],
  "factors-derived-labor": [
    "Derive a firm's demand for labor",
    "Suy ra cầu lao động của doanh nghiệp",
  ],
  "factors-labor-equilibrium": [
    "Analyze labor supply and industry wages",
    "Phân tích cung lao động và lương ngành",
  ],
  "factors-capital": [
    "Distinguish capital services, asset prices, and present value",
    "Phân biệt dịch vụ vốn, giá tài sản và giá trị hiện tại",
  ],
  "factors-land": [
    "Analyze land rent and the alternative use of a site",
    "Phân tích địa tô và cách sử dụng đất thay thế",
  ],
  "factors-factor-policy": [
    "Evaluate adjustment and policy across factor markets",
    "Đánh giá điều chỉnh và chính sách trên các thị trường yếu tố",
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
  "microeconomics-review": {
    title: "Chapter practice: Choose the model and test a policy claim",
    titleVi:
      "Luyện tập cuối chương: Chọn mô hình và kiểm tra nhận định chính sách",
    earlierBodies: [
      "80898af02b30d7b3f1c723dca2178d6a3984e61c128da3ea6b2ddd03e180b808",
      "f25352ffba420435b976fef2e793a3232938fa9d302a420ff0b80e49b9ddc65f",
    ],
  },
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
  "microeconomics-competition": {
    title: "Chapter practice: Price taking, shutdown, and entry",
    titleVi: "Luyện tập cuối chương: Chấp nhận giá, tạm ngừng và gia nhập",
    earlierBodies: [
      "6834cefbad0fc34a0efd89347643de51b3d26134b6acae4d51cfcfb3f6f06639",
      "030dc53d5f55abd8e47610c086ac3e87e6cfb8ec7280b71de97862c7c23d9f19",
    ],
  },
  "microeconomics-monopoly": {
    title: "Chapter practice: Monopoly power, pricing, and welfare",
    titleVi: "Luyện tập cuối chương: Quyền lực độc quyền, định giá và phúc lợi",
    earlierBodies: [
      "617b02b7ea9886b15a687e103257880fc1bcd4436a6cb5b500244045d0dbe9c2",
      "7afc59511ad0263af792c95da99f7eaf9e4c76c989e93787c551deea62c2c1b1",
    ],
  },
  "microeconomics-imperfect": {
    title: "Chapter practice: Differentiation, entry, and strategic choice",
    titleVi:
      "Luyện tập cuối chương: Khác biệt hóa, gia nhập và lựa chọn chiến lược",
    earlierBodies: [
      "507ddd99d8b0551864cc16bcd359a35a7db10eb251d8c7e8028885a2290b2748",
      "bf6a77cf41a5306a88f5975d11beb8a46171997aaa663505f25d5a8ccffb008b",
    ],
  },
  "microeconomics-factors": {
    title: "Chapter practice: Labor, capital, land, and policy",
    titleVi: "Luyện tập cuối chương: Lao động, vốn, đất và chính sách",
    earlierBodies: [
      "f80986a139a76b065a444fa6cda006b4511267973a5edfd12b004ad5e2c75890",
      "2ac2f3da7d365ec23f25ac6ef14a4110d65969f38fec07d026a26962c62d352f",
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
  const drillId = "microeconomics-review-new-calculation-practice";
  const drillScope = {
    id: drillId,
    moduleId: "microeconomics-review",
    module: { courseId },
    type: { in: ["LESSON_EXPLORATION", "LESSON_WORKSHOP"] },
    assessmentKind: null,
    learnExercise: null,
  } satisfies Prisma.SessionWhereInput;
  const drill = await tx.session.findFirst({
    where: drillScope,
    select: { title: true, titleVi: true, content: true, contentVi: true },
  });
  if (drill && bodyFingerprint(drill) === stockLessons[drillId]) {
    const rename =
      drill.title === "Rental income, land rent, and present value" &&
      drill.titleVi === "Thu nhập thuê, địa tô và giá trị hiện tại";
    const { count } = await tx.session.updateMany({
      where: { ...drillScope, ...drill },
      data: {
        content: cumulativeAssetPractice.body[0],
        contentVi: cumulativeAssetPractice.body[1],
        ...(rename && {
          title: cumulativeAssetPractice.title[0],
          titleVi: cumulativeAssetPractice.title[1],
        }),
      },
    });
    if (count) changed.push(drillId);
  }
  if (changed.length)
    console.info(
      `Microeconomics textbook practice: ${changed.length} updated.`,
    );
  return changed.sort();
}
