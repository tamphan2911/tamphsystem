import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { securityIssuerId } from "./textbook";

const number = (n: number, unit: Text, precision = 0) =>
  p(
    `${n.toFixed(precision)}${unit[0]}`,
    `${n.toFixed(precision).replace(".", ",")}${unit[1]}`,
  );
const pc = (n: number) => number(n, p("%", "%"), 2);

const matches: Pair[] = [
  [
    p("Market share by revenue", "Thị phần theo doanh thu"),
    p(
      "Issuer sales divided by total sales in the same market",
      "Doanh thu doanh nghiệp chia tổng doanh thu trong cùng thị trường",
    ),
  ],
  [
    p("Substitute", "Sản phẩm thay thế"),
    p(
      "Meets a similar customer need with a different product or service",
      "Đáp ứng nhu cầu tương tự bằng sản phẩm hoặc dịch vụ khác",
    ),
  ],
  [
    p("Bottom-up sales build", "Ước tính doanh thu từ đơn vị hoạt động"),
    p(
      "Builds revenue from operating units and revenues per unit",
      "Tính doanh thu từ số đơn vị hoạt động và doanh thu mỗi đơn vị",
    ),
  ],
  [
    p("Common-size income statement", "Báo cáo kết quả kinh doanh theo tỷ lệ"),
    p(
      "Shows the composition of revenue by restating lines as a share of revenue",
      "Cho thấy cơ cấu khi biểu diễn từng khoản mục theo tỷ lệ trên doanh thu",
    ),
  ],
  [
    p("Balance sheet", "Bảng cân đối kế toán"),
    p(
      "Shows amounts at a point in time rather than across a period",
      "Thể hiện số dư tại một thời điểm thay vì số phát sinh trong kỳ",
    ),
  ],
  [
    p("Normalized operating income", "Lợi nhuận hoạt động đã điều chỉnh"),
    p(
      "Analyst's comparable estimate reconciled back to the reported figure",
      "Ước tính dùng để so sánh, có bảng đối chiếu về số báo cáo",
    ),
  ],
];

const corrections: Pair[] = [
  [
    p(
      "Uses worldwide firm revenue over one province's market total",
      "Lấy doanh thu toàn cầu chia quy mô thị trường của một tỉnh",
    ),
    p(
      "Restrict the numerator to relevant sales in that province",
      "Chỉ lấy doanh thu phù hợp trong tỉnh làm tử số",
    ),
  ],
  [
    p(
      "Calls aggregate sales per week same-store sales",
      "Gọi doanh thu bình quân tuần của mọi cửa hàng là doanh thu trên cùng nhóm cửa hàng",
    ),
    p(
      "Obtain sales for the same eligible outlets in the matching weeks",
      "Lấy doanh thu của cùng nhóm cửa hàng đủ điều kiện trong các tuần tương ứng",
    ),
  ],
  [
    p(
      "Treats fees collected for next year's service as earned now",
      "Coi toàn bộ phí đã thu cho dịch vụ năm sau là doanh thu kỳ này",
    ),
    p(
      "Check revenue recognition and defer the unearned portion",
      "Kiểm tra chính sách ghi nhận và tách phần doanh thu chưa thực hiện",
    ),
  ],
  [
    p(
      "Pairs consolidated operating income with one segment's sales",
      "Chia lợi nhuận hoạt động hợp nhất cho doanh thu một bộ phận",
    ),
    p(
      "Use a denominator covering the same operations as the numerator",
      "Dùng doanh thu cùng phạm vi hoạt động với tử số",
    ),
  ],
  [
    p(
      "Adds back a cost called one-time despite a repeat pattern",
      "Cộng lại chi phí được gọi là một lần dù xảy ra nhiều kỳ",
    ),
    p(
      "Investigate recurrence and show the comparison retaining the cost",
      "Xem khoản đó có lặp lại không và trình bày kết quả khi vẫn giữ chi phí",
    ),
  ],
  [
    p(
      "Uses an audited note filed after the comparison date",
      "Dùng thuyết minh kiểm toán nộp sau ngày phân tích",
    ),
    p(
      "Use only releases already available, with the source of each fact",
      "Chỉ dùng thông tin đã có trước thời điểm đó và ghi nguồn cho từng dữ kiện",
    ),
  ],
];

const easy = [
  one(
    p(
      "What does industry cyclicality mean?",
      "Tính chu kỳ của ngành có nghĩa gì?",
    ),
    p(
      "Sensitivity to fluctuations in economic or industry activity",
      "Mức độ nhạy trước biến động của nền kinh tế hoặc hoạt động trong ngành",
    ),
    p("The same thing as industry age", "Chính là số năm ngành đã tồn tại"),
    p(
      "The number of products one firm sells",
      "Số loại sản phẩm của một doanh nghiệp",
    ),
    p(
      "A guarantee of positive annual growth",
      "Bảo đảm ngành sẽ tăng trưởng dương mỗi năm",
    ),
  ),
  one(
    p(
      "Which observation most directly suggests buyer bargaining power?",
      "Quan sát nào trực tiếp nhất cho thấy người mua có sức mặc cả?",
    ),
    p(
      "A large customer can credibly switch suppliers unless it gets better terms",
      "Khách mua lớn có thể chuyển nhà cung cấp nếu điều khoản không được cải thiện",
    ),
    p("The distributor leases a warehouse", "Nhà phân phối thuê một nhà kho"),
    p("An accountant closes the annual books", "Kế toán khóa sổ cuối năm"),
    p("The issuer has a fixed-rate loan", "Doanh nghiệp vay lãi suất cố định"),
  ),
  one(
    p(
      "Where should you verify the stated accounting policy for prepaid membership fees?",
      "Tra chính sách ghi nhận phí thành viên trả trước ở đâu?",
    ),
    p("The notes to the financial statements", "Thuyết minh báo cáo tài chính"),
    p("The quoted share price", "Giá chào của cổ phiếu"),
    p(
      "The maturity calendar for a peer's loans",
      "Lịch đáo hạn nợ vay của doanh nghiệp so sánh",
    ),
    p("The issuer's exchange ticker", "Mã giao dịch của bên phát hành"),
  ),
  one(
    p(
      "What does a higher operating margin indicate on a consistent definition?",
      "Nếu cách tính không đổi, biên lợi nhuận hoạt động cao hơn nói lên điều gì?",
    ),
    p(
      "Operating income is a larger share of revenue",
      "Lợi nhuận hoạt động chiếm phần lớn hơn trong doanh thu",
    ),
    p(
      "Operating cash always equals operating income",
      "Dòng tiền kinh doanh luôn bằng lợi nhuận hoạt động",
    ),
    p(
      "The issuer must have gained market share",
      "Doanh nghiệp chắc chắn tăng thị phần",
    ),
    p(
      "Cash capital expenditure must have fallen",
      "Tiền chi đầu tư chắc chắn giảm",
    ),
  ),
  one(
    p(
      "What is the best first step if a management adjustment removes an annual expense?",
      "Nếu số điều chỉnh của ban điều hành loại một chi phí hằng năm, trước tiên nên làm gì?",
    ),
    p(
      "Review the disclosed basis and assess whether the expense recurs",
      "Xem căn cứ đã công bố và đánh giá chi phí có lặp lại không",
    ),
    p(
      "Treat every recurring expense as a one-time event",
      "Coi mọi chi phí lặp lại là phát sinh một lần",
    ),
    p(
      "Report the adjusted amount as the audited result",
      "Ghi số điều chỉnh là kết quả đã kiểm toán",
    ),
    p(
      "Remove the corresponding cash payment from the actual cash-flow schedule",
      "Xóa khoản tiền đã trả khỏi bảng dòng tiền thực tế",
    ),
  ),
];

const industrySize = [
  [60, 300],
  [88, 440],
  [90, 360],
  [120, 500],
  [144, 600],
  [126, 450],
  [165, 550],
  [160, 800],
  [210, 750],
  [240, 800],
  [315, 900],
  [320, 1000],
  [405, 1080],
  [425, 1250],
  [527, 1700],
] as const;
const basicShare = industrySize.map(([localSales, total]) => {
  const companySales = localSales + 20;
  return one(
    p(
      `A supplier sells ${localSales} million VND in the defined local market and ${companySales} million company-wide. Total local sales including this supplier are ${total} million. What is its local revenue share?`,
      `Doanh nghiệp bán ${localSales} triệu đồng trong thị trường địa phương đang xét và ${companySales} triệu trên toàn công ty. Tổng doanh thu thị trường địa phương, đã gồm doanh nghiệp này, là ${total} triệu. Thị phần theo doanh thu tại địa phương là bao nhiêu?`,
    ),
    pc((100 * localSales) / total),
    pc((100 * companySales) / total),
    pc((100 * (total - localSales)) / total),
    pc((100 * localSales) / (total + localSales)),
  );
});

const growthData = [
  [80, 100, 400, 600],
  [90, 108, 450, 650],
  [50, 60, 250, 330],
  [125, 150, 500, 700],
  [160, 200, 800, 1200],
  [60, 72, 300, 420],
  [110, 132, 550, 780],
  [70, 84, 350, 500],
  [45, 54, 300, 400],
  [54, 63, 360, 450],
] as const;
const marketGrowth = growthData.map(
  ([oldSales, newSales, oldMarket, newMarket]) =>
    both(
      p(
        `On the same local scope, the firm's sales rise from ${oldSales} to ${newSales} and market sales from ${oldMarket} to ${newMarket} (million VND). Which two findings follow?`,
        `Cùng phạm vi địa phương, doanh thu doanh nghiệp tăng từ ${oldSales} lên ${newSales}, còn tổng thị trường tăng từ ${oldMarket} lên ${newMarket} (triệu đồng). Hai nhận định nào đúng?`,
      ),
      p(
        `The issuer added ${newSales - oldSales} million VND of local sales`,
        `Doanh thu địa phương của doanh nghiệp tăng ${newSales - oldSales} triệu đồng`,
      ),
      p(
        "Its local revenue share fell because the market grew faster",
        "Thị phần theo doanh thu giảm vì thị trường tăng nhanh hơn",
      ),
      p(
        "Its revenue share must have risen because its sales rose",
        "Thị phần chắc chắn tăng vì doanh thu doanh nghiệp tăng",
      ),
      p(
        `The firm added ${newMarket - oldMarket} million VND of sales`,
        `Doanh nghiệp tăng doanh thu ${newMarket - oldMarket} triệu đồng`,
      ),
    ),
);

const marginData = [
  [400, 32, 600, 60],
  [500, 35, 700, 63],
  [800, 40, 900, 72],
  [800, 72, 1000, 120],
  [1000, 80, 1200, 132],
  [500, 30, 800, 56],
  [600, 60, 800, 112],
  [900, 54, 1000, 90],
  [600, 42, 650, 52],
  [800, 64, 950, 95],
] as const;
const margins = marginData.map(([r0, op0, r1, op1]) => {
  const oldMargin = (100 * op0) / r0,
    newMargin = (100 * op1) / r1;
  return both(
    p(
      `Total revenue was ${r0} with operating income of ${op0}. This year revenue is ${r1} and operating income is ${op1}, all in million VND. Which two statements describe operating margins?`,
      `Kỳ trước có tổng doanh thu ${r0} và lợi nhuận hoạt động ${op0}. Kỳ này hai số lần lượt là ${r1} và ${op1}, đơn vị triệu đồng. Hai nhận định nào đúng về biên lợi nhuận hoạt động?`,
    ),
    p(
      `Current operating margin is ${pc(newMargin)[0]}`,
      `Biên lợi nhuận hoạt động kỳ này là ${pc(newMargin)[1]}`,
    ),
    p(
      `The margin rose ${(newMargin - oldMargin).toFixed(2)} percentage points`,
      `Biên tăng ${(newMargin - oldMargin).toFixed(2).replace(".", ",")} điểm phần trăm`,
    ),
    p(
      `Current operating margin is ${pc(oldMargin)[0]}`,
      `Biên lợi nhuận hoạt động kỳ này là ${pc(oldMargin)[1]}`,
    ),
    p(
      "The change in margin measures the change in cash capital spending",
      "Chênh lệch biên lợi nhuận đo chênh lệch tiền chi đầu tư",
    ),
  );
});

const bridgeData = [
  [100, 13, 6],
  [122, 18, 9],
  [156, 21, 8],
  [180, 27, 10],
  [195, 35, 11],
  [210, 38, 15],
  [220, 40, 18],
  [260, 46, 19],
  [303, 50, 21],
  [350, 62, 23],
] as const;
const bridges = bridgeData.map(([reported, gain, cost]) => {
  const threshold = reported - gain + Math.ceil(cost / 2);
  const amt = (n: number) => p(`${n} million VND`, `${n} triệu đồng`);
  return both(
    p(
      `A firm reports ${reported} million VND of operating income, including a documented one-time gain of ${gain} and a closure expense of ${cost}. An analyst's initial screen requires operating earnings of at least ${threshold} after adjustments. Which two statements are correct?`,
      `Lợi nhuận hoạt động báo cáo là ${reported} triệu đồng, gồm khoản lãi một lần ${gain} triệu có căn cứ và chi phí đóng cơ sở ${cost} triệu. Điều kiện sàng lọc ban đầu là lợi nhuận hoạt động sau điều chỉnh đạt ít nhất ${threshold} triệu. Hai nhận định nào đúng?`,
    ),
    p(
      `Removing the gain but retaining the cost gives ${amt(reported - gain)[0]} and fails the screen`,
      `Trừ khoản lãi nhưng giữ chi phí cho kết quả ${amt(reported - gain)[1]} và không đạt ngưỡng`,
    ),
    p(
      `Removing the gain and adding back the cost gives ${amt(reported - gain + cost)[0]} and passes the screen`,
      `Trừ khoản lãi và cộng lại chi phí cho kết quả ${amt(reported - gain + cost)[1]} và đạt ngưỡng`,
    ),
    p(
      "The reported result is the correct comparable baseline once the one-time gain is established",
      "Khi đã xác định khoản lãi một lần, lấy nguyên số báo cáo làm mức nền so sánh",
    ),
    p(
      "Adding back the closure expense removes the actual cash payment from historical cash flows",
      "Cộng lại chi phí đóng cơ sở đồng nghĩa xóa khoản đã trả khỏi dòng tiền quá khứ",
    ),
  );
});

const periodData = [
  [2600, 2600, 53, 52],
  [1560, 1540, 53, 52],
  [5300, 5240, 53, 52],
  [3000, 2960, 53, 52],
  [6400, 6450, 52, 53],
  [5200, 5250, 52, 53],
  [4200, 4250, 52, 53],
  [2500, 2525, 52, 53],
  [8750, 8790, 52, 53],
  [8000, 7920, 53, 52],
] as const;
const periods = periodData.map(([previous, current, oldWeeks, newWeeks]) => {
  const g = 100 * (current / previous - 1);
  const w = 100 * (current / newWeeks / (previous / oldWeeks) - 1);
  return both(
    p(
      `A chain had reported sales of ${previous} over ${oldWeeks} weeks, then ${current} over ${newWeeks} weeks (million VND). Some outlets changed between years. Which two statements follow from the information given?`,
      `Chuỗi cửa hàng báo cáo doanh thu ${previous} triệu đồng trong ${oldWeeks} tuần, sau đó là ${current} triệu trong ${newWeeks} tuần. Số cơ sở hoạt động có thay đổi giữa hai năm. Từ dữ liệu đã cho, hai nhận định nào đúng?`,
    ),
    p(
      `Reported annual sales changed by ${pc(g)[0]}`,
      `Doanh thu năm trên báo cáo thay đổi ${pc(g)[1]}`,
    ),
    p(
      `Average weekly sales changed by ${pc(w)[0]}`,
      `Doanh thu bình quân tuần thay đổi ${pc(w)[1]}`,
    ),
    p(
      `Reported annual sales changed by ${pc(w)[0]}`,
      `Doanh thu năm trên báo cáo thay đổi ${pc(w)[1]}`,
    ),
    p(
      "The weekly comparison alone establishes the change in sales for the same outlets",
      "Chỉ cần so bình quân tuần là biết doanh thu của cùng nhóm cửa hàng thay đổi bao nhiêu",
    ),
  );
});

export function securitiesIssuerReview() {
  return composeAssessment(
    securityIssuerId + "-review",
    [
      analyticsPool(securityIssuerId, {
        easy: [
          { key: "interpret", cases: easy },
          { key: "market-scope", cases: basicShare },
        ],
        medium: [
          { key: "growth-vs-share", cases: marketGrowth },
          { key: "operating-margin", cases: margins },
        ],
        hard: [
          { key: "earnings-bridge", cases: bridges },
          { key: "fiscal-length", cases: periods },
        ],
        match: matches,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
