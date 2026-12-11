import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { distributeClaimProceeds } from "./claims-workshop";
import { securityClaimsId } from "./textbook";

const common = p("Common shares", "Cổ phần phổ thông");
const preferred = p("Preferred shares", "Cổ phần ưu đãi");
const creditor = p("Debt claim", "Khoản nợ phải trả");
const none = p("None of these", "Không có loại nào nêu trên");

const rights: Pair[] = [
  [
    common,
    p(
      "Receives the residual after higher ranks",
      "Hưởng phần còn lại sau khi thanh toán cho các nhóm ưu tiên hơn",
    ),
  ],
  [
    preferred,
    p(
      "May have priority over common equity, but generally not over debt",
      "Có thể được ưu tiên hơn cổ phần phổ thông nhưng thường đứng sau nợ",
    ),
  ],
  [
    creditor,
    p(
      "Sets contractual obligations for specified payments",
      "Ấn định nghĩa vụ thanh toán trong hợp đồng",
    ),
  ],
  [
    p("Best bid", "Giá mua tốt nhất"),
    p("Highest displayed buying price", "Giá mua cao nhất đang được chào"),
  ],
  [
    p("Limit buy", "Lệnh mua giới hạn"),
    p(
      "Sets the maximum acceptable price, not a guarantee of execution",
      "Đặt giá tối đa chấp nhận được, không bảo đảm khớp",
    ),
  ],
  [
    p("Depository receipt", "Chứng chỉ lưu ký"),
    p(
      "Represents a stated number or fraction of foreign shares under a depositary arrangement",
      "Đại diện cho quyền lợi gắn với một số lượng hoặc một phần cổ phiếu nước ngoài được lưu ký",
    ),
  ],
];

const corrections: Pair[] = [
  [
    p(
      "Uses a report published after the valuation date",
      "Dùng báo cáo công bố sau ngày định giá",
    ),
    p(
      "Move it to a separate retrospective comparison",
      "Chuyển báo cáo sang phần đối chiếu về sau",
    ),
  ],
  [
    p(
      "Uses one small best ask to price a large order",
      "Dùng giá bán tốt nhất với khối lượng ít để tính chi phí cả lệnh lớn",
    ),
    p(
      "Check executable sizes and prices beyond the first quote",
      "Kiểm tra khối lượng có thể khớp và giá ở các mức sâu hơn",
    ),
  ],
  [
    p(
      "Counts a bond as an obligation of the corporate parent based only on a brand name",
      "Quy nợ trái phiếu về công ty mẹ chỉ vì trùng tên thương hiệu",
    ),
    p(
      "Check the issuer and any express guarantee in the bond documents",
      "Đọc văn bản trái phiếu để xác định bên phát hành và bên bảo lãnh nếu có",
    ),
  ],
  [
    p(
      "Gives one vote per share to every common class without checking",
      "Mặc định mọi loại cổ phần phổ thông đều có một phiếu trên mỗi cổ phần",
    ),
    p(
      "Verify voting terms separately for each share class",
      "Kiểm tra điều khoản biểu quyết riêng của từng loại cổ phần",
    ),
  ],
  [
    p(
      "Treats every unpaid preferred dividend as cumulative",
      "Coi mọi cổ tức ưu đãi chưa trả đều được cộng dồn",
    ),
    p(
      "Read whether skipped dividends carry forward under this issue's terms",
      "Đọc xem điều khoản của loại cổ phần này có chuyển cổ tức chưa chia sang kỳ sau không",
    ),
  ],
  [
    p(
      "Assigns full recovery because the loan is secured",
      "Cho rằng khoản vay có bảo đảm chắc chắn thu hồi đủ",
    ),
    p(
      "Compare expected eligible net collateral proceeds with the amount owed and prior rights",
      "So số tiền ròng dự kiến thu từ tài sản bảo đảm với dư nợ và quyền của các bên ưu tiên hơn",
    ),
  ],
];

const easy: Choice[] = [
  one(
    p(
      "Which claim receives the remainder after creditors and preferred holders are paid in full?",
      "Khi đã trả đủ cho chủ nợ và cổ đông ưu đãi, bên nắm giữ loại nào hưởng phần còn lại?",
    ),
    common,
    preferred,
    creditor,
    none,
  ),
  one(
    p(
      "A share issue has a stated dividend preference over ordinary shares but ranks behind bonds. What is it?",
      "Loại cổ phần nào được ưu tiên cổ tức hơn cổ phần phổ thông nhưng đứng sau trái phiếu?",
    ),
    preferred,
    common,
    creditor,
    none,
  ),
  one(
    p(
      "Which instrument ordinarily promises interest and repayment of principal without giving common voting rights?",
      "Loại chứng khoán nào thường quy định trả lãi, trả gốc nhưng không trao quyền biểu quyết như cổ đông phổ thông?",
    ),
    creditor,
    preferred,
    common,
    none,
  ),
  one(
    p(
      "What best describes the bid-ask spread?",
      "Chênh lệch giá mua và giá bán được tính như thế nào?",
    ),
    p("Best ask minus best bid", "Giá bán tốt nhất trừ giá mua tốt nhất"),
    p(
      "Last price minus yesterday's close",
      "Giá khớp gần nhất trừ giá đóng cửa hôm qua",
    ),
    p("Best bid times displayed size", "Giá mua tốt nhất nhân khối lượng chào"),
    p(
      "Highest past execution minus lowest past execution",
      "Giá khớp cao nhất trong quá khứ trừ giá khớp thấp nhất",
    ),
  ),
  one(
    p(
      "What can a sell limit control?",
      "Lệnh bán giới hạn kiểm soát được điều gì?",
    ),
    p(
      "The minimum acceptable execution price",
      "Giá khớp tối thiểu chấp nhận được",
    ),
    p(
      "The time the entire trade will finish",
      "Thời điểm toàn bộ lệnh sẽ khớp xong",
    ),
    p("The value of the issuer's assets", "Giá trị tài sản của bên phát hành"),
    p("The market's opening price", "Giá mở cửa của thị trường"),
  ),
  one(
    p(
      "Which date determines whether a particular filing was available to the public by a prior decision date?",
      "Dùng ngày nào để xác định hồ sơ đã công bố trước lúc ra quyết định hay chưa?",
    ),
    p(
      "Its public release date and, when relevant, time",
      "Ngày công bố và cả giờ công bố nếu cần",
    ),
    p("The start of its fiscal year", "Ngày bắt đầu năm tài chính"),
    p(
      "The period end shown on the cover",
      "Ngày kết thúc kỳ ghi trên trang bìa",
    ),
    p(
      "The stated maturity date of the firm's shortest debt",
      "Ngày đáo hạn của khoản nợ ngắn nhất",
    ),
  ),
  one(
    p(
      "An investor buys existing shares from another investor. Who normally receives the sale proceeds?",
      "Một nhà đầu tư mua lại cổ phần đang lưu hành. Thông thường tiền bán thuộc về ai?",
    ),
    p("The selling investor", "Nhà đầu tư bán cổ phần"),
    p("The share issuer", "Doanh nghiệp phát hành"),
    p("The issuer's senior lenders", "Các chủ nợ ưu tiên của bên phát hành"),
    p(
      "All shareholders in proportion to their shares",
      "Tất cả cổ đông theo tỷ lệ sở hữu",
    ),
  ),
  one(
    p(
      "Where should you confirm the identity of a guarantor before assigning its assets to your credit analysis?",
      "Nên kiểm tra danh tính bên bảo lãnh ở đâu trước khi xét tài sản của họ trong phân tích tín dụng?",
    ),
    p(
      "In the bond or guarantee documents",
      "Trong văn bản trái phiếu hoặc văn bản bảo lãnh",
    ),
    p(
      "In a snapshot of daily bid and ask prices",
      "Trong ảnh chụp giá mua bán trong ngày",
    ),
    p(
      "In a list of similar ticker symbols",
      "Trong danh sách các mã giao dịch gần giống",
    ),
    p(
      "In the issuer's most recent stock dividend amount",
      "Trong số tiền cổ tức gần nhất của bên phát hành",
    ),
  ),
];

easy.push(
  ...[
    [48, 50],
    [63, 66],
    [25, 29],
    [105, 111],
    [73, 80],
    [90, 98],
  ].map(([bid, ask]) => {
    const spread = ask! - bid!;
    const number = (x: number) => p(`${x} thousand VND`, `${x} nghìn đồng`);
    return one(
      p(
        `The best bid is ${bid} and the best ask is ${ask}, in thousand VND per share. What is the spread per share?`,
        `Giá mua tốt nhất là ${bid}, còn giá bán tốt nhất là ${ask}, tính bằng nghìn đồng mỗi cổ phần. Chênh lệch là bao nhiêu trên mỗi cổ phần?`,
      ),
      number(spread),
      number(bid!),
      number(ask!),
      number(bid! + ask!),
    );
  }),
  ...[
    [3, 11],
    [5, 13],
    [4, 12],
    [2, 8],
    [9, 17],
    [6, 18],
  ].map(([first, late]) =>
    one(
      p(
        `For a valuation on 1 June, a public announcement from ${first} May and an amendment from ${late} June describe the same reporting period. Which belongs in the initial analysis?`,
        `Định giá vào ngày 1 tháng 6. Thông báo công khai ngày ${first} tháng 5 và bản sửa ngày ${late} tháng 6 nói về cùng một kỳ. Dùng tài liệu nào trong lần phân tích ban đầu?`,
      ),
      p("Only the first announcement", "Chỉ thông báo đầu tiên"),
      p("Only the amendment", "Chỉ bản sửa"),
      p(
        "Both, because the reporting period is the same",
        "Dùng cả hai vì cùng kỳ báo cáo",
      ),
      p(
        "Neither, because the dates do not match the valuation date exactly",
        "Không dùng tài liệu nào vì ngày công bố không đúng ngày định giá",
      ),
    ),
  ),
);

const voteCases = [
  [80, 20, 4],
  [90, 10, 12],
  [120, 30, 2],
  [150, 25, 8],
  [50, 50, 3],
  [110, 15, 7],
  [64, 16, 8],
  [130, 20, 5],
  [105, 45, 3],
  [75, 25, 5],
] as const;
const mediumVotes = voteCases.map(([a, b, votes]) =>
  both(
    p(
      `A firm has ${a} class A shares (one vote each) and ${b} class B shares (${votes} votes each). Both get the same cash distribution per share. Which two statements describe all B shares together?`,
      `Doanh nghiệp có ${a} cổ phần A (mỗi cổ phần một phiếu) và ${b} cổ phần B (mỗi cổ phần ${votes} phiếu). Mỗi cổ phần được chia cùng số tiền. Hai nhận định nào đúng về toàn bộ cổ phần B?`,
    ),
    p(
      `They have ${b * votes} of ${a + b * votes} votes`,
      `Có ${b * votes} trên tổng số ${a + b * votes} phiếu`,
    ),
    p(
      `They receive ${b} / ${a + b} of the cash distributed to both classes`,
      `Nhận ${b} / ${a + b} tổng số tiền chia cho hai loại`,
    ),
    p(`They have only ${b} votes`, `Chỉ có ${b} phiếu`),
    p(
      `Their distribution per share is ${votes} times A's`,
      `Mỗi cổ phần B nhận gấp ${votes} lần một cổ phần A`,
    ),
  ),
);

const preferredCases = [
  [18, 12],
  [20, 16],
  [22, 13],
  [25, 18],
  [36, 20],
  [41, 25],
  [31, 22],
  [33, 10],
  [37, 26],
  [44, 29],
] as const;
const mediumPreferred = preferredCases.map(([skipped, current]) =>
  both(
    p(
      `A cumulative preferred issue has ${skipped} million VND of skipped dividends and a current ${current} million preference. Terms require settling both before a common dividend. No other amounts are due under that provision. Which two statements follow?`,
      `Cổ phần ưu đãi tích lũy còn ${skipped} triệu đồng cổ tức chưa chia và có mức ưu đãi kỳ này là ${current} triệu đồng. Điều khoản yêu cầu chi trả cả hai khoản trước khi chia cổ tức phổ thông, không còn khoản nào khác theo điều khoản này. Hai nhận định nào đúng?`,
    ),
    p(
      `The amount of preferred dividends to settle before a common dividend is ${skipped + current} million VND`,
      `Phải trả ${skipped + current} triệu đồng cổ tức ưu đãi trước khi chia cổ tức phổ thông`,
    ),
    p(
      "This provision does not move the preferred shares ahead of debt",
      "Điều khoản này không đưa cổ phần ưu đãi lên trước nợ",
    ),
    p(
      `Paying just ${current} million clears the preference`,
      `Chỉ cần trả ${current} triệu đồng là đủ theo điều khoản ưu đãi`,
    ),
    p(
      "The condition guarantees cash payment in the current period",
      "Điều khoản bảo đảm có tiền chi ngay trong kỳ này",
    ),
  ),
);

const hardPriorityData = [
  [40, 28, 20, 55, 76],
  [50, 30, 22, 65, 89],
  [63, 39, 19, 78, 113],
  [70, 35, 29, 81, 120],
  [54, 42, 21, 70, 111],
  [82, 37, 26, 92, 137],
  [89, 40, 30, 100, 143],
  [94, 48, 34, 113, 160],
  [97, 30, 21, 115, 139],
  [120, 60, 40, 151, 207],
] as const;
const hardPriority = hardPriorityData.map(
  ([first, second, pref, low, high]) => {
    const lower = distributeClaimProceeds(low, first, second, pref);
    const upper = distributeClaimProceeds(high, first, second, pref);
    return both(
      p(
        `Net proceeds cover a secured claim of ${first}, then unsecured notes of ${second}, then a preferred liquidation preference of ${pref}; common receives only the rest. Collateral covers the first claim in both scenarios. Net proceeds rise from ${low} to ${high} (million VND). Which two statements follow?`,
        `Tiền thanh lý ròng dùng để trả lần lượt khoản có bảo đảm ${first}, trái phiếu không bảo đảm ${second} và phần ưu đãi khi thanh lý ${pref}; cổ đông phổ thông nhận phần còn lại. Tài sản bảo đảm đủ trả khoản đầu tiên ở cả hai kịch bản. Nếu tiền ròng tăng từ ${low} lên ${high} (triệu đồng), hai nhận định nào đúng?`,
      ),
      p(
        `The unsecured creditors receive ${upper.unsecured - lower.unsecured} million VND more`,
        `Chủ nợ không có bảo đảm nhận thêm ${upper.unsecured - lower.unsecured} triệu đồng`,
      ),
      p(
        `Preferred holders receive ${upper.preferred - lower.preferred} million VND more`,
        `Cổ đông ưu đãi nhận thêm ${upper.preferred - lower.preferred} triệu đồng`,
      ),
      p(
        "Common holders receive the full increase",
        "Cổ đông phổ thông nhận toàn bộ số tiền tăng thêm",
      ),
      p(
        "The secured creditor absorbs the increase",
        "Bên cho vay có bảo đảm nhận toàn bộ số tiền tăng thêm",
      ),
    );
  },
);

const orderCases = [
  [21, 24, 100, 350],
  [45, 49, 180, 525],
  [36, 38, 250, 600],
  [69, 74, 110, 420],
  [35, 41, 150, 480],
  [53, 56, 260, 720],
  [62, 67, 310, 890],
  [38, 45, 140, 380],
  [85, 93, 290, 500],
  [19, 23, 120, 450],
] as const;
const hardOrders = orderCases.map(([ask, higher, size, order]) => {
  const rest = order - size;
  const cost = size * ask + rest * higher;
  return both(
    p(
      `The book offers ${size} shares at ${ask} and enough shares for the remaining order at ${higher}, both in thousand VND per share. Assume quotes stay unchanged and ignore fees. You want ${order} shares. Which two statements follow?`,
      `Sổ lệnh chào bán ${size} cổ phần giá ${ask} nghìn đồng và đủ cho phần mua còn lại ở giá ${higher} nghìn đồng mỗi cổ phần. Giả sử giá và lượng chào không đổi khi đặt lệnh, bỏ qua phí. Bạn muốn mua ${order} cổ phần. Hai nhận định nào đúng?`,
    ),
    p(
      `A market buy fills all ${order} at a total cost of ${cost} thousand VND`,
      `Lệnh mua thị trường khớp đủ ${order} cổ phần, tổng chi ${cost} nghìn đồng`,
    ),
    p(
      `A buy limit at ${ask} leaves ${rest} shares unfilled at this snapshot`,
      `Đặt lệnh giới hạn mua ở giá ${ask} thì còn ${rest} cổ phần chưa khớp tại thời điểm này`,
    ),
    p(
      `A market buy fills all shares at ${ask}`,
      `Lệnh mua thị trường khớp toàn bộ ở giá ${ask}`,
    ),
    p(
      `A buy limit at ${ask} pays ${higher} for the remainder`,
      `Lệnh giới hạn mua ở giá ${ask} sẽ trả ${higher} cho phần còn lại`,
    ),
  );
});

export function securitiesClaimsReview() {
  return composeAssessment(
    securityClaimsId + "-review",
    [
      analyticsPool(securityClaimsId, {
        easy: [{ key: "claims-and-sources", cases: easy }],
        medium: [
          { key: "cash-and-control", cases: mediumVotes },
          { key: "preferred-arrears", cases: mediumPreferred },
        ],
        hard: [
          { key: "liquidation-change", cases: hardPriority },
          { key: "order-depth", cases: hardOrders },
        ],
        match: rights,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
