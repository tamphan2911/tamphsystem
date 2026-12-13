import { irWeightingChapter } from "./uel/ir-companion";

type Pair = readonly [string, string];
export const legacyRebalancingUrl =
  "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset";
export const rebalancingChapter =
  "https://link.springer.com/chapter/10.1007/978-3-032-36706-8_15";
export const legacyWeightingUrl =
  "https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html";
export const disposalReading =
  "https://web.ung.edu/media/university-press/Principles-of-Financial-Accounting.pdf#page=162";

const disposalEntry = [
  "### Practice: record the disposal\n\nEquipment cost 100 million VND. Accumulated depreciation is 70 million after the final adjustment. The company collects 26 million and pays no disposal costs. Compute the carrying amount and prepare the complete entry.\n\n::reading-answer\n\nCarrying amount is 30 million; loss is 4 million. Debit Cash 26, Accumulated depreciation 70 and Loss on disposal 4; credit Equipment 100. The 26 is cash received, not the loss.\n\n::end-reading-answer",
  "### Tự làm: ghi bút toán thanh lý\n\nThiết bị có nguyên giá 100 triệu đồng. Sau khi tính đủ khấu hao đến ngày bán, hao mòn lũy kế là 70 triệu. Doanh nghiệp thu 26 triệu và không tốn chi phí thanh lý. Tính giá trị còn lại và lập đầy đủ bút toán.\n\n::reading-answer\n\nGiá trị còn lại là 30 triệu, lỗ thanh lý 4 triệu. Ghi Nợ Tiền 26, Nợ Hao mòn lũy kế 70, Nợ Lỗ thanh lý 4; ghi Có Thiết bị 100. Khoản 26 là tiền thu về, không phải số lỗ.\n\n::end-reading-answer",
] as const;
const capstoneInstruction = [
  "Calculate and document both options; recommend only one assignment. Five rubric criteria include both payout reconciliation and predictive evaluation, so do not omit the analysis of the option you do not recommend.",
  "Tính toán và trình bày cả hai phương án, nhưng chỉ đề xuất một việc để phân công. Thang chấm có cả đối chiếu chi trả và đánh giá dự báo, nên vẫn phải phân tích phương án bạn không chọn.",
] as const;

type Replacement =
  { before: Pair; after: Pair } | { before: string; after: string };
export type LessonAlignment = { id: string; changes: readonly Replacement[] };
export const legacyLessonAlignments: readonly LessonAlignment[] = [
  {
    id: "corporate-finance-capital-budgeting-textbook-npv-v1",
    changes: [
      {
        before: [
          "Follow the dated timeline and find where the initial outlay enters exactly once. Compare the NPV profile with the calculation at a single rate.",
          "Theo dõi trục thời gian và xác định khoản đầu tư ban đầu được tính ở đâu đúng một lần. Đối chiếu đồ thị NPV theo lãi suất với phép tính tại một mức lãi suất cụ thể.",
        ],
        after: [
          "Follow the end-of-year timeline in §16.2 and check that the initial outlay enters at time zero exactly once. Then compare the results at two discount rates. The IRR lesson uses the NPV profile to find rates where NPV is zero.",
          "Theo dõi trục thời gian cuối năm ở mục 16.2 và kiểm tra rằng vốn bỏ ra ban đầu chỉ được tính một lần tại mốc 0. Sau đó so kết quả ở hai tỷ lệ chiết khấu. Bài IRR phía sau dùng đồ thị NPV để tìm tỷ lệ làm NPV bằng 0.",
        ],
      },
    ],
  },
  {
    id: "principles-of-accounting-capital-textbook-disposal-v1",
    changes: [
      {
        before: [
          "the journal entry for sale is developed in this lesson.",
          "Bài này trình bày riêng bút toán bán tài sản.",
        ],
        after: [
          "then use the [University of North Georgia disposal example](" +
            disposalReading +
            ") to check the entry that removes the asset and accumulated depreciation.\n\n" +
            disposalEntry[0],
          "Sau đó đọc [ví dụ thanh lý của University of North Georgia](" +
            disposalReading +
            ") để đối chiếu bút toán xóa nguyên giá và hao mòn lũy kế.\n\n" +
            disposalEntry[1],
        ],
      },
    ],
  },
  {
    id: "financial-investment-rebalancing-textbook-cash-flows-v1",
    changes: [
      { before: legacyRebalancingUrl, after: rebalancingChapter },
      {
        before:
          "Investor.gov: Asset Allocation, Diversification, and Rebalancing",
        after: "Elkamhi and Lee, Chapter 15: Rebalancing",
      },
    ],
  },
  {
    id: "crowdfunding-and-crowd-markets-operations-memo",
    changes: [
      {
        before: [
          "\n\n## Option A: investigate payout exceptions",
          "\n\n## Phương án A: rà soát khoản chuyển đang vướng",
        ],
        after: [
          "\n\n" +
            capstoneInstruction[0] +
            "\n\n## Option A: investigate payout exceptions",
          "\n\n" +
            capstoneInstruction[1] +
            "\n\n## Phương án A: rà soát khoản chuyển đang vướng",
        ],
      },
    ],
  },
  {
    id: "data-mining-generalization-split-worked",
    changes: [
      {
        before: ["## Reproduce this in a spreadsheet", "## Làm trên bảng tính"],
        after: [
          "## Reproduce this in Weka Explorer",
          "## Làm lại trong Weka Explorer",
        ],
      },
    ],
  },
  ...[
    "data-mining-text-textbook-chapter-practice-v1",
    "data-mining-text-weights-concept",
  ].map((id) => ({
    id,
    changes: [{ before: legacyWeightingUrl, after: irWeightingChapter }],
  })),
];

export function applyLessonAlignment(
  body: string,
  updates: readonly Replacement[],
  lang: 0 | 1,
) {
  for (const { before, after } of updates) {
    const old = typeof before === "string" ? before : before[lang];
    const next = typeof after === "string" ? after : after[lang];
    if (
      (typeof before === "string" || !body.includes(next)) &&
      old !== next &&
      body.includes(old)
    )
      body = body.replaceAll(old, () => next);
  }
  return body;
}

export const legacyDiversificationStem = [
  /^Two sleeves each have (\d+)% volatility\. If weights and individual volatilities stay fixed, which correlation offers the most diversification\?$/,
  /^Hai nhóm đều có độ lệch chuẩn (\d+)%\. Giữ tỷ trọng và độ lệch chuẩn riêng, hệ số tương quan nào giảm rủi ro nhờ đa dạng hóa nhiều nhất\?$/,
] as const;

export function diversificationStem(volatility: string | number): Pair {
  return [
    `Both risky sleeves have ${volatility}% volatility. Both weights are positive and fixed. Which correlation gives the lowest portfolio volatility?`,
    `Hai nhóm tài sản rủi ro cùng có độ lệch chuẩn ${volatility}%. Danh mục giữ tỷ trọng dương và không đổi ở cả hai nhóm. Tương quan nào cho độ biến động danh mục thấp nhất?`,
  ];
}

const textScope = {
  "corporate-finance-capital-budgeting": {
    before: [
      /^(A project spends \d+ now and receives \d+ in one year, with no other flows\. Its required return is 10%\. What is NPV\?)$/,
      /^(Dự án chi \d+ hôm nay, thu \d+ sau một năm, không có dòng khác\. Tỷ suất yêu cầu 10%\. NPV bằng bao nhiêu\?)$/,
    ],
    tail: [
      " All cash flows are in millions of VND.",
      " Đơn vị dòng tiền: triệu đồng.",
    ],
  },
  "principles-of-accounting-capital": {
    before: [
      /^(A sold machine cost \d+; accumulated depreciation was \d+; proceeds were \d+\. What gain is recognized\? All amounts are in millions of VND\.)$/,
      /^(Máy đã bán có nguyên giá \d+, khấu hao lũy kế \d+, tiền thu \d+\. Ghi lãi thanh lý bao nhiêu\? Đơn vị: triệu đồng\.)$/,
    ],
    tail: [
      " Accumulated depreciation is up to date at the sale date. There are no disposal costs or impairment.",
      " Đã tính đủ khấu hao đến ngày bán. Không có chi phí thanh lý hay khoản giảm giá trị.",
    ],
  },
  "crowdfunding-and-crowd-markets-crowd-financing-models": {
    before: [
      /^([FM]\d\d: An all-or-nothing reward campaign needs .+ What follows under these written terms\?)$/,
      /^([FM]\d\d: Một chiến dịch có phần thưởng chỉ giữ tiền nếu thực thu đủ .+ Xử lý thế nào theo điều khoản đã ghi\?)$/,
    ],
    tail: [
      " This offer uses a cleared-cash threshold, not a pledge-based collection trigger.",
      " Điều khoản riêng của chiến dịch xét tiền đã quyết toán, không xét cam kết để quyết định có bắt đầu thu tiền hay không.",
    ],
  },
} as const;

const miningScenarios: Readonly<Record<string, readonly [Pair, Pair]>> = {
  workflow: [
    [
      "One account has three debits in April. Joining monthly attributes directly to the transaction rows repeats its limit three times. Group the three debits by account and month before joining the total.",
      "Một tài khoản có ba khoản ghi nợ tháng tư. Nối trực tiếp thuộc tính tháng với giao dịch làm hạn mức lặp ba lần. Gom ba giao dịch theo tài khoản và tháng rồi mới nối tổng.",
    ],
    [
      "A monthly credit report requires one row per account and month. An April account has three debits. Each of the three joined transaction rows shows the same monthly credit limit.",
      "Báo cáo tín dụng tháng cần một dòng cho mỗi tài khoản trong mỗi tháng. Một tài khoản có ba giao dịch ghi nợ trong tháng 4. Sau khi ghép, cả ba dòng đều mang cùng hạn mức tháng.",
    ],
  ],
  features: [
    [
      "Daily turnover and the same turnover in thousands are duplicates after rescaling. Retain the one with a stable definition before regression.",
      "Doanh số ngày và cùng số tính theo nghìn là trùng sau quy đổi. Giữ biến có định nghĩa ổn định trước khi hồi quy.",
    ],
    [
      "A model uses daily sales in VND and a second column computed from the same sales in thousands of VND. The team also wants to rank other features by their association with the outcome.",
      "Mô hình có cột doanh số ngày tính theo đồng và một cột khác tính từ cùng doanh số theo nghìn đồng. Nhóm còn muốn xếp hạng các biến khác theo mức liên quan với kết quả.",
    ],
  ],
  generalization: [
    [
      "Two records from the same complaint appear in train and test after random splitting. Grouping by complaint avoids counting near-duplicates as independent success.",
      "Hai dòng cùng khiếu nại vào cả huấn luyện và kiểm tra khi chia ngẫu nhiên. Gom theo khiếu nại tránh tính bản gần trùng là thành công độc lập.",
    ],
    [
      "The model will handle complaints it has never seen. In the current random row split, a complaint's first message is in training and another message about the same complaint is in the test set.",
      "Mô hình sẽ xử lý hồ sơ khiếu nại chưa từng gặp. Khi chia ngẫu nhiên theo dòng, tin nhắn đầu của một hồ sơ vào tập huấn luyện, còn một tin nhắn khác của chính hồ sơ ấy vào tập kiểm tra.",
    ],
  ],
  evaluation: [
    [
      "A complex model scored 0.83 on a recent holiday week. The baseline scored 0.80 on a normal week. Rerun both on the holiday before interpreting three points as improvement.",
      "Mô hình phức tạp đạt 0,83 tuần lễ, chuẩn đạt 0,80 tuần thường. Chạy cả hai trên tuần lễ trước khi diễn giải ba điểm là cải thiện.",
    ],
    [
      "A complex model scored 0.83 on cases from a holiday week. The baseline scored 0.80 on different cases from a normal week. The team wants to compare the models for a later holiday.",
      "Mô hình phức tạp đạt 0,83 trên hồ sơ của một tuần nghỉ lễ. Phương án đối chứng đạt 0,80 trên các hồ sơ khác của một tuần bình thường. Nhóm muốn so hai mô hình để dùng cho đợt nghỉ lễ tiếp theo.",
    ],
  ],
  web: [
    [
      "A feed changes product price from major to minor currency units. Schema tests that record units prevent a hundredfold artificial jump.",
      "Nguồn đổi giá từ đơn vị tiền chính sang lẻ. Kiểm lược đồ có ghi đơn vị ngăn cú tăng giả một trăm lần.",
    ],
    [
      "In an authorized export the same product appears at 12 on Monday and 1200 on Tuesday. The feed's change log says it switched from dollars to cents; no price change was announced.",
      "Trong tệp được phép sử dụng, cùng một sản phẩm có giá 12 hôm thứ Hai và 1200 hôm thứ Ba. Nhật ký nguồn ghi đã chuyển đơn vị từ đô la sang xu; không có thông báo thay đổi giá.",
    ],
  ],
  text: [
    [
      "A ticket contains a subject, two replies and a final resolution. For initial intent classification, the first message is a reasonable unit; resolution text would reveal the future label.",
      "Phiếu có tiêu đề, hai phản hồi và kết luận xử lý. Phân loại ý định ban đầu nên dùng tin nhắn đầu; kết luận làm lộ nhãn tương lai.",
    ],
    [
      "A support system must assign a queue when a ticket first arrives. The archived ticket includes its initial message, two replies added later, and a final resolution.",
      "Hệ thống hỗ trợ phải chuyển phiếu vào đúng nhóm xử lý ngay khi phiếu đến. Hồ sơ lưu trữ gồm tin nhắn ban đầu, hai phản hồi được bổ sung sau đó và kết quả xử lý cuối cùng.",
    ],
  ],
};

export function alignLegacyQuestion(
  pool: string | null,
  en: string,
  vi: string | null,
): Pair | undefined {
  if (!vi || !pool) return;
  if (pool.startsWith("data-mining-")) {
    const scenario = miningScenarios[pool.slice("data-mining-".length)];
    if (
      scenario &&
      en.startsWith(scenario[0][0] + "\n\n") &&
      vi.startsWith(scenario[0][1] + "\n\n")
    ) {
      return [
        scenario[1][0] + en.slice(scenario[0][0].length),
        scenario[1][1] + vi.slice(scenario[0][1].length),
      ];
    }
  }
  if (pool === "financial-investment-diversification") {
    const a = legacyDiversificationStem[0].exec(en)?.[1];
    const b = legacyDiversificationStem[1].exec(vi)?.[1];
    if (a && a === b) return diversificationStem(a);
  }
  if (pool === "data-mining-preparation") {
    const a =
      "Merchant IDs 0012 and 12 may refer to different sources. Keep the raw key and add a documented mapping instead of stripping zeros silently.";
    const b =
      "Mã đơn vị bán 0012 và 12 có thể thuộc nguồn khác nhau. Giữ mã thô và thêm ánh xạ đã lập tài liệu thay vì tự bỏ số 0.";
    if (en.startsWith(a + "\n\n") && vi.startsWith(b + "\n\n")) {
      const n = [
        "Two payment exports list merchant IDs 0012 and 12. The exports come from different sources, and the documentation does not say the IDs are equivalent. One export records payment amounts in VND and the other in thousands of VND.",
        "Hai tệp thanh toán lần lượt có mã người bán 0012 và 12. Hai tệp đến từ hai nguồn khác nhau; tài liệu không nói hai mã có cùng chỉ một người bán hay không. Một tệp ghi số tiền theo đồng, tệp kia theo nghìn đồng.",
      ] as const;
      return [n[0] + en.slice(a.length), n[1] + vi.slice(b.length)];
    }
  }
  const scope = textScope[pool as keyof typeof textScope];
  if (scope && scope.before[0].test(en) && scope.before[1].test(vi)) {
    if (en.includes("An all-or-nothing reward campaign")) {
      return [
        en.replace(
          "An all-or-nothing reward campaign needs",
          "Under a particular offer’s written rule, a reward campaign can release funds only if it receives at least",
        ),
        vi.replace(
          "Một chiến dịch có phần thưởng chỉ giữ tiền nếu thực thu đủ",
          "Theo điều khoản riêng của một chiến dịch đổi phần thưởng, chỉ được giải ngân nếu thực thu ít nhất",
        ),
      ];
    }
    return [en + scope.tail[0], vi + scope.tail[1]];
  }
}
