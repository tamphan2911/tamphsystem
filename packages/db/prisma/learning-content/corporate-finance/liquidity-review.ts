import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Bank,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeLiquidityId } from "./liquidity";

const examples = [
  [p("a wholesaler", "một doanh nghiệp bán buôn"), 120, 100, 30, 20, 25],
  [
    p("an equipment supplier", "một nhà cung cấp thiết bị"),
    180,
    150,
    35,
    28,
    32,
  ],
  [p("a food producer", "một cơ sở sản xuất thực phẩm"), 160, 120, 22, 26, 18],
  [p("a furniture shop", "một xưởng nội thất"), 150, 135, 45, 30, 29],
  [p("a packaging firm", "một doanh nghiệp bao bì"), 210, 180, 40, 32, 28],
] as const;
const fmt = (n: number, lang: 0 | 1) =>
  n.toFixed(2).replace(".", lang ? "," : ".");
const number = (n: number) => p(fmt(n, 0), fmt(n, 1));
const percentage = (n: number) => p(`${fmt(n, 0)}%`, `${fmt(n, 1)}%`);

const match: Pair[] = [
  [
    p(
      "The time from receiving inventory to collecting on its sale",
      "Thời gian từ lúc nhận hàng đến lúc thu tiền bán hàng",
    ),
    p("Operating cycle", "Chu kỳ hoạt động"),
  ],
  [
    p(
      "The operating cycle less the time the supplier waits for payment",
      "Chu kỳ hoạt động trừ thời gian được trả sau cho nhà cung cấp",
    ),
    p("Cash conversion cycle", "Chu kỳ chuyển đổi tiền"),
  ],
  [
    p(
      "Forecast assets less forecast liabilities and equity before discretionary funding",
      "Tài sản dự báo trừ nợ và vốn chủ sở hữu dự báo trước huy động thêm",
    ),
    p(
      "External financing needed at the forecast balance-sheet date",
      "Nhu cầu vốn bên ngoài tại ngày lập bảng cân đối dự báo",
    ),
  ],
  [
    p(
      "Customer invoices grouped by how long they have remained unpaid after due date",
      "Các hóa đơn được nhóm theo thời gian đã quá hạn chưa trả",
    ),
    p("Receivables aging schedule", "Bảng tuổi nợ phải thu"),
  ],
  [
    p(
      "The core amount of operating resources still needed in the slow season",
      "Mức tài sản hoạt động vẫn cần trong mùa thấp điểm",
    ),
    p(
      "Permanent operating working-capital need",
      "Nhu cầu vốn lưu động hoạt động thường xuyên",
    ),
  ],
  [
    p(
      "The undrawn balance available under a facility, subject to its terms",
      "Phần vốn chưa rút còn có thể dùng theo điều khoản vay",
    ),
    p(
      "Credit-line headroom rather than cash on deposit",
      "Phần hạn mức còn rút được, không phải số dư tiền gửi",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "The January cash forecast counts all January revenue as receipts despite credit terms",
      "Dự báo tháng 1 coi toàn bộ doanh thu tháng 1 là tiền thu dù có bán chịu",
    ),
    p(
      "Move the credit portion to expected collection dates",
      "Chuyển phần bán chịu đến các ngày dự kiến thu",
    ),
  ],
  [
    p(
      "February supplier payments are copied directly from February cost of goods sold",
      "Tiền trả nhà cung cấp tháng 2 lấy nguyên từ giá vốn tháng 2",
    ),
    p(
      "Use purchases and agreed payment dates to forecast outflows",
      "Dùng số mua hàng và ngày trả theo thỏa thuận để dự báo tiền chi",
    ),
  ],
  [
    p(
      "A model forecasts a loan increase by the same percentage as sales without a financing decision",
      "Mô hình cho dư nợ vay tăng đúng tỷ lệ doanh thu dù chưa quyết định tài trợ",
    ),
    p(
      "Separate discretionary debt from operating liabilities that rise with activity",
      "Tách nợ vay phải quyết định riêng khỏi khoản phải trả tăng theo hoạt động",
    ),
  ],
  [
    p(
      "A manager labels a positive balance below the mandatory reserve an unpaid bill",
      "Quản lý gọi số dư dương nhưng dưới dự trữ bắt buộc là hóa đơn chưa thanh toán",
    ),
    p(
      "Report the reserve breach separately from any negative available cash",
      "Báo thiếu dự trữ riêng với thiếu tiền làm số dư âm",
    ),
  ],
  [
    p(
      "The annual cost of forgoing a discount is compared against a bank rate for 20 days",
      "So chi phí năm khi bỏ chiết khấu với lãi suất vay ngân hàng trong 20 ngày",
    ),
    p(
      "Use a common period and an all-in financing cost on the same amount",
      "Quy về cùng kỳ và tính đủ chi phí trên cùng số vốn",
    ),
  ],
  [
    p(
      "The inventory target is lowered even though reliable delivery times have become longer",
      "Hạ mục tiêu tồn kho dù thời gian giao hàng đáng tin cậy đã tăng",
    ),
    p(
      "Test expected lead-time demand and the cost of stockouts",
      "Kiểm tra nhu cầu trong thời gian chờ giao và chi phí hết hàng",
    ),
  ],
];

const bank: Bank = {
  match,
  diagnose,
  easy: [
    {
      key: "cash-cycle",
      cases: examples.map(([site, , , dio, dso, dpo]) =>
        one(
          p(
            `At ${site[0]}, inventory days, receivables days and payables days are ${dio}, ${dso} and ${dpo}. What is the cash conversion cycle in days?`,
            `Tại ${site[1]}, số ngày tồn kho, thu tiền và trả nhà cung cấp lần lượt là ${dio}, ${dso} và ${dpo}. Chu kỳ chuyển đổi tiền là bao nhiêu ngày?`,
          ),
          number(dio + dso - dpo),
          number(dio + dso),
          number(dio + dso + dpo),
          number(dio + dso - 2 * dpo),
        ),
      ),
    },
    {
      key: "cash-collection",
      cases: examples.map(([site, now, prior]) =>
        one(
          p(
            `Sales at ${site[0]} are ${now} this month and ${prior} last month. It collects 60% in the sale month and 40% the following month. What is collected this month?`,
            `Tại ${site[1]}, doanh thu tháng này là ${now}, tháng trước là ${prior}. Thu 60% trong tháng bán và 40% vào tháng sau. Tháng này thu được bao nhiêu?`,
          ),
          number(0.6 * now + 0.4 * prior),
          number(now),
          number(prior),
          number(0.6 * now),
        ),
      ),
    },
    {
      key: "retention",
      cases: examples.map(([site, retained, , income, dividends]) =>
        one(
          p(
            `At ${site[0]}, opening retained earnings are ${retained}, forecast net income is ${income}, and cash dividends are ${dividends}. What are ending retained earnings?`,
            `Tại ${site[1]}, lợi nhuận giữ lại đầu kỳ ${retained}, lợi nhuận ròng dự báo ${income}, cổ tức bằng tiền ${dividends}. Lợi nhuận giữ lại cuối kỳ là bao nhiêu?`,
          ),
          number(retained + income - dividends),
          number(retained + income),
          number(retained + income + dividends),
          number(income - dividends),
        ),
      ),
    },
    {
      key: "line-headroom",
      cases: examples.map(([site, facility, drawn]) =>
        one(
          p(
            `At ${site[0]}, the committed line permits up to ${facility} of outstanding debt. With ${drawn} already outstanding and no other constraints, what remains drawable?`,
            `Tại ${site[1]}, hạn mức đã cam kết cho phép dư nợ tối đa ${facility}. Đã rút và còn nợ ${drawn}; không có hạn chế khác. Còn rút thêm được bao nhiêu?`,
          ),
          number(facility - drawn),
          number(facility),
          number(drawn),
          number(facility + drawn),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "forecast-accounts",
      cases: examples.map(([site, sales, prior]) =>
        both(
          p(
            `At ${site[0]}, sales rise from ${prior} to ${sales}. Suppliers grant the same terms and credit purchases are expected to rise. Spare plant capacity is adequate; no new loan is agreed. Which two modeling choices fit?`,
            `Tại ${site[1]}, doanh thu tăng từ ${prior} lên ${sales}. Điều khoản nhà cung cấp không đổi và dự kiến mua chịu tăng. Nhà xưởng còn đủ công suất; chưa thỏa thuận vay mới. Hai cách lập dự báo nào phù hợp?`,
          ),
          p(
            "Trade payables may rise with planned purchases",
            "Phải trả người bán có thể tăng cùng số mua dự kiến",
          ),
          p(
            "Do not automatically scale net plant or existing debt with sales",
            "Không tự tăng tài sản cố định ròng hay nợ vay hiện có theo doanh thu",
          ),
          p(
            "Existing loans grow by the sales percentage without agreement",
            "Khoản vay hiện có tăng đúng tỷ lệ doanh thu dù chưa thỏa thuận",
          ),
          p(
            "Sales growth guarantees more free cash at every date",
            "Doanh thu tăng bảo đảm có thêm tiền khả dụng tại mọi ngày",
          ),
        ),
      ),
    },
    {
      key: "maturity",
      cases: examples.map(([site, permanent, seasonal]) =>
        both(
          p(
            `At ${site[0]}, ${permanent} of operating funding is needed year-round, and a seasonal peak requires a separate ${seasonal} for two months. Which two considerations fit?`,
            `Tại ${site[1]}, cần ${permanent} vốn hoạt động suốt năm; cao điểm cần thêm riêng ${seasonal} trong hai tháng. Hai nhận định nào phù hợp?`,
          ),
          p(
            "Repeatedly rolling short loans for the permanent need adds refinancing risk",
            "Liên tục vay ngắn rồi gia hạn cho phần thường xuyên làm tăng rủi ro huy động lại",
          ),
          p(
            "Use a suitable committed facility for the temporary peak only if draws and repayment fit the plan",
            "Có thể dùng hạn mức cam kết cho phần tạm thời nếu rút và trả phù hợp kế hoạch",
          ),
          p(
            "An uncommitted facility must always be available during stress",
            "Hạn mức không cam kết chắc chắn vẫn rút được khi khó khăn",
          ),
          p(
            "A two-month funding need justifies permanently increasing all debt",
            "Nhu cầu vốn hai tháng là lý do để tăng vĩnh viễn toàn bộ nợ",
          ),
        ),
      ),
    },
    {
      key: "credit-terms",
      cases: examples.map(([site, volume]) =>
        both(
          p(
            `At ${site[0]}, a credit-policy change is expected to add ${volume} of sales. What two effects belong in the decision alongside sales?`,
            `Tại ${site[1]}, nới bán chịu dự kiến tăng doanh thu ${volume}. Ngoài doanh thu, cần xét thêm hai tác động nào?`,
          ),
          p(
            "Contribution after incremental costs and bad debts",
            "Phần đóng góp sau chi phí tăng thêm và nợ khó đòi",
          ),
          p(
            "Additional money tied up in receivables",
            "Phần vốn bị giữ thêm trong khoản phải thu",
          ),
          p(
            "Treat every new invoice as immediate cash",
            "Coi mọi hóa đơn mới là tiền thu ngay",
          ),
          p(
            "Assume slower payment cannot change funding needs",
            "Coi việc thu chậm không thể làm đổi nhu cầu vốn",
          ),
        ),
      ),
    },
    {
      key: "inventory-policy",
      cases: examples.map(([site, , , buffer]) =>
        both(
          p(
            `At ${site[0]}, safety stock is ${buffer} units and recent deliveries have become less reliable. What two checks should precede a large stock cut?`,
            `Tại ${site[1]}, dự trữ an toàn là ${buffer} đơn vị, nhưng gần đây lịch giao kém tin cậy hơn. Kiểm tra hai điều nào trước khi giảm mạnh tồn kho?`,
          ),
          p(
            "Estimate demand during the longer or more variable lead time",
            "Ước tính nhu cầu khi thời gian chờ giao kéo dài hoặc biến động hơn",
          ),
          p(
            "Compare saved holding costs with likely loss from stockouts",
            "So chi phí lưu kho tiết kiệm với tổn thất có thể xảy ra khi hết hàng",
          ),
          p(
            "Ignore unfilled orders because lower inventory always means more value",
            "Bỏ qua đơn không giao được vì tồn kho thấp luôn tạo thêm giá trị",
          ),
          p(
            "Treat average stock as guaranteed available every day",
            "Coi tồn kho bình quân là số chắc chắn có mỗi ngày",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "credit-cost",
      cases: [1, 1.5, 2, 2.5, 3].map((d) => {
        const rate = (d / (100 - d)) * 100;
        return both(
          p(
            `An invoice offers a ${d}% discount for paying on day 10 instead of day 30. Which two statements describe waiting until day 30?`,
            `Hóa đơn giảm ${String(d).replace(".", ",")}% nếu trả ngày 10 thay vì ngày 30. Hai nhận định nào mô tả việc chờ đến ngày 30?`,
          ),
          p(
            `The cost for the extra period is ${fmt(rate, 0)}%`,
            `Chi phí trong kỳ kéo dài là ${fmt(rate, 1)}%`,
          ),
          p(
            "The buyer keeps the discounted payment amount for 20 more days",
            "Người mua giữ số tiền lẽ ra trả sau chiết khấu thêm 20 ngày",
          ),
          p(
            "The relevant period for comparing a bank loan is 30 days",
            "Kỳ dùng để so với khoản vay ngân hàng là 30 ngày",
          ),
          p(
            "No financing cost is implied because the invoice does not separately show interest",
            "Không có chi phí vốn vì hóa đơn không ghi riêng tiền lãi",
          ),
        );
      }),
    },
    {
      key: "reserve-breach",
      cases: examples.map(([site, , , cash, reserve, available]) => {
        const openCash = -cash,
          minimum = reserve + 20,
          maxDraw = cash + available / 2;
        return both(
          p(
            `At ${site[0]}, projected cash before financing is ${openCash}. Required cash reserve is ${minimum}, and at most ${maxDraw} can be drawn. What is cash after the full draw, and what reserve gap remains?`,
            `Tại ${site[1]}, số dư dự báo trước tài trợ là ${openCash}. Dự trữ yêu cầu ${minimum}, có thể rút tối đa ${String(maxDraw).replace(".", ",")}. Sau khi rút hết, số dư và phần thiếu dự trữ là bao nhiêu?`,
          ),
          p(
            `Ending cash: ${fmt(openCash + maxDraw, 0)}`,
            `Tiền cuối kỳ: ${fmt(openCash + maxDraw, 1)}`,
          ),
          p(
            `Reserve gap: ${fmt(minimum - openCash - maxDraw, 0)}`,
            `Thiếu dự trữ: ${fmt(minimum - openCash - maxDraw, 1)}`,
          ),
          p(`Ending cash: ${minimum}`, `Tiền cuối kỳ: ${minimum}`),
          p(
            "Reserve gap: zero because ending cash is positive",
            "Không thiếu dự trữ vì tiền cuối kỳ dương",
          ),
        );
      }),
    },
    {
      key: "funding-and-payout",
      cases: examples.map(([site, extra, , income, dividend, payables]) => {
        const gap = extra - payables - (income - dividend);
        return both(
          p(
            `At ${site[0]}, forecast assets rise ${extra}, spontaneous trade payables rise ${payables}, forecast net income is ${income}, and dividends are ${dividend}. The prior balance sheet balanced and nothing else changes. Which two statements hold before adding new financing?`,
            `Tại ${site[1]}, tài sản dự báo tăng ${extra}, phải trả người bán phát sinh thêm ${payables}, lợi nhuận ròng ${income}, cổ tức ${dividend}. Bảng đầu kỳ đã cân, không có thay đổi khác. Hai nhận định nào đúng trước khi huy động thêm?`,
          ),
          p(
            `The external funding gap is ${fmt(gap, 0)}`,
            `Phần thiếu vốn bên ngoài là ${fmt(gap, 1)}`,
          ),
          p(
            "Paying 5 more in dividends increases the gap by 5, all else equal",
            "Nếu chia thêm 5 cổ tức thì thiếu thêm 5 khi các khoản khác không đổi",
          ),
          p(
            `The external funding gap is ${fmt(gap - dividend, 0)} because all earnings are retained`,
            `Phần thiếu là ${fmt(gap - dividend, 1)} vì giữ lại toàn bộ lợi nhuận`,
          ),
          p(
            "Trade payables cannot fund any part of operating assets",
            "Phải trả người bán không thể tài trợ bất kỳ phần nào của tài sản hoạt động",
          ),
        );
      }),
    },
    {
      key: "repayment-cap",
      cases: examples.map(([site, , , surplus, reserve]) => {
        const debt = surplus - 5;
        return both(
          p(
            `At ${site[0]}, cash before principal repayment is ${reserve + surplus}, the reserve is ${reserve}, and opening debt is ${debt}. Interest has already been paid and there are no other commitments. If the policy is to repay as much as possible above the reserve, what two outcomes follow?`,
            `Tại ${site[1]}, tiền trước trả gốc là ${reserve + surplus}, dự trữ ${reserve} và dư nợ đầu kỳ ${debt}. Đã trả lãi, không có cam kết khác. Nếu trả gốc tối đa nhưng vẫn giữ dự trữ, hai kết quả nào đúng?`,
          ),
          p(`Principal repayment: ${debt}`, `Trả gốc: ${debt}`),
          p(`Ending cash: ${reserve + 5}`, `Tiền cuối kỳ: ${reserve + 5}`),
          p(`Principal repayment: ${surplus}`, `Trả gốc: ${surplus}`),
          p(`Ending cash: exactly ${reserve}`, `Tiền cuối kỳ: đúng ${reserve}`),
        );
      }),
    },
  ],
};

export const financeLiquidityPool = () =>
  analyticsPool(financeLiquidityId, bank);
export const financeLiquidityReview = () =>
  composeAssessment(
    `${financeLiquidityId}-review`,
    [financeLiquidityPool()],
    "SECTION_REVIEW",
  );
