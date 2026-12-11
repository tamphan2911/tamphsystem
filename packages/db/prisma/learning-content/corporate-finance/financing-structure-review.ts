import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Bank,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeStructureId } from "./financing-structure";

const cases = [
  [p("a machine shop", "một xưởng cơ khí"), 200, 60, 20, 8, 24],
  [p("a food producer", "một cơ sở chế biến thực phẩm"), 260, 80, 30, 9, 35],
  [p("a logistics firm", "một doanh nghiệp logistics"), 300, 100, 35, 7, 44],
  [
    p("a component supplier", "một nhà cung cấp linh kiện"),
    360,
    120,
    40,
    10,
    52,
  ],
  [
    p("an equipment distributor", "một nhà phân phối thiết bị"),
    420,
    150,
    50,
    8,
    66,
  ],
] as const;

const fmt = (n: number, lang: 0 | 1) =>
  n.toFixed(2).replace(".", lang ? "," : ".");
const number = (n: number) => p(fmt(n, 0), fmt(n, 1));
const percent = (n: number) => p(`${fmt(n, 0)}%`, `${fmt(n, 1)}%`);

const match: Pair[] = [
  [
    p(
      "The company issues new common shares for cash",
      "Công ty phát hành thêm cổ phiếu thường để nhận tiền",
    ),
    p(
      "A primary-market financing inflow",
      "Dòng tiền huy động trên thị trường sơ cấp",
    ),
  ],
  [
    p(
      "An investor trades existing shares with another investor",
      "Một nhà đầu tư giao dịch cổ phiếu hiện có với nhà đầu tư khác",
    ),
    p(
      "A secondary transaction with no new company financing",
      "Giao dịch thứ cấp không làm công ty nhận vốn mới",
    ),
  ],
  [
    p(
      "An owner receives the opportunity to subscribe in proportion to current ownership",
      "Cổ đông có cơ hội mua cổ phiếu mới theo tỷ lệ sở hữu hiện tại",
    ),
    p(
      "A mechanism to preserve ownership percentage if exercised",
      "Có thể giữ tỷ lệ sở hữu nếu thực hiện quyền mua",
    ),
  ],
  [
    p(
      "A customer cancels after learning the firm may struggle to deliver",
      "Khách hủy đơn vì lo doanh nghiệp không giao được hàng",
    ),
    p(
      "A potential indirect distress cost",
      "Chi phí gián tiếp có thể phát sinh do kiệt quệ tài chính",
    ),
  ],
  [
    p(
      "A company purchases shares from owners who decide to sell",
      "Công ty mua lại cổ phiếu từ những cổ đông muốn bán",
    ),
    p(
      "A payout that can reduce shares outstanding",
      "Cách chi trả có thể giảm số cổ phiếu lưu hành",
    ),
  ],
  [
    p(
      "A two-for-one split doubles a shareholder's units without transferring cash",
      "Tách một thành hai làm số cổ phiếu nắm giữ tăng gấp đôi, không nhận tiền",
    ),
    p(
      "A share-count change, not a cash distribution",
      "Thay đổi số cổ phiếu, không phải phân phối tiền",
    ),
  ],
];

const diagnose: Pair[] = [
  [
    p(
      "The forecast treats the retained-earnings balance as cash that can be distributed today",
      "Dự báo coi số dư lợi nhuận giữ lại là tiền có thể chia hôm nay",
    ),
    p(
      "Check unrestricted cash and obligations separately from cumulative accounting profit",
      "Kiểm tra tiền có thể sử dụng và nghĩa vụ riêng với lợi nhuận kế toán lũy kế",
    ),
  ],
  [
    p(
      "An analyst uses EBIT/interest to approve a loan that also requires principal this month",
      "Chuyên viên dùng EBIT/lãi vay để duyệt khoản nợ phải trả cả gốc trong tháng này",
    ),
    p(
      "Compare dated available cash with both principal and interest",
      "So tiền thực có đúng hạn với cả gốc và lãi",
    ),
  ],
  [
    p(
      "A model deducts the interest tax shield now even though the deduction can be used only later",
      "Mô hình tính tiền giảm thuế ngay trong khi khoản khấu trừ chỉ dùng được sau này",
    ),
    p(
      "Move the tax benefit to the date of feasible use and value it there",
      "Dời lợi ích thuế đến kỳ có thể sử dụng rồi tính giá trị theo mốc đó",
    ),
  ],
  [
    p(
      "A capital structure spreadsheet keeps equity cost fixed while raising debt in the no-tax M&M example",
      "Bảng tính tăng nợ nhưng giữ nguyên chi phí vốn cổ phần trong ví dụ M&M không thuế",
    ),
    p(
      "Recompute the required equity return for the higher debt/equity ratio",
      "Tính lại tỷ suất cổ đông yêu cầu theo tỷ lệ nợ trên vốn cổ phần cao hơn",
    ),
  ],
  [
    p(
      "The board argues a buyback must create value because EPS rises while income is fixed",
      "Hội đồng cho rằng mua lại chắc chắn tạo giá trị vì EPS tăng khi giữ nguyên lợi nhuận",
    ),
    p(
      "Check the price paid and value per remaining share rather than only earnings per share",
      "Kiểm tra giá mua và giá trị mỗi cổ phiếu còn lại thay vì chỉ nhìn EPS",
    ),
  ],
  [
    p(
      "A payout proposal is based on base-case surplus but breaks a required reserve in the weak case",
      "Đề xuất chia tiền theo kịch bản cơ sở nhưng thiếu dự trữ bắt buộc nếu kết quả xấu",
    ),
    p(
      "Test affordability under the weak case before making a recurring commitment",
      "Kiểm tra khả năng chi trong kịch bản xấu trước khi cam kết mức chi thường xuyên",
    ),
  ],
];

const bank: Bank = {
  match,
  diagnose,
  easy: [
    {
      key: "ownership",
      cases: [10, 15, 20, 25, 30].map((shares) =>
        one(
          p(
            `An owner holds ${shares} out of 100 shares. The company issues 25 new shares and the owner buys none. What percent does the owner now hold?`,
            `Cổ đông nắm ${shares} trên 100 cổ phiếu. Công ty phát hành thêm 25 cổ phiếu và người này không mua. Tỷ lệ sở hữu sau phát hành là bao nhiêu?`,
          ),
          percent(shares * 0.8),
          percent(shares),
          percent(shares / 0.75),
          percent(shares * 0.75),
        ),
      ),
    },
    {
      key: "tax-saving",
      cases: cases.map(([site, , debt, , rate]) => {
        const interest = (debt * rate) / 100;
        return one(
          p(
            `At ${site[0]}, interest on debt of ${debt} million VND at ${rate}% is fully deductible this year. The tax rate is 25%. How much current tax cash is saved?`,
            `Tại ${site[1]}, lãi của khoản vay ${debt} triệu đồng với lãi suất ${rate}% được khấu trừ toàn bộ năm nay. Thuế suất 25%. Tiền thuế giảm trong năm là bao nhiêu?`,
          ),
          number(interest * 0.25),
          number(interest),
          number(interest * 0.75),
          number(debt * 0.25),
        );
      }),
    },
    {
      key: "net-proceeds",
      cases: cases.map(([site, gross, fee]) =>
        one(
          p(
            `A primary issue at ${site[0]} raises gross cash of ${gross} million VND and costs ${fee} million in fees. How much net cash does the company receive?`,
            `Đợt phát hành sơ cấp của ${site[1]} thu tổng cộng ${gross} triệu đồng, phí ${fee} triệu. Công ty thực nhận bao nhiêu?`,
          ),
          number(gross - fee),
          number(gross),
          number(gross + fee),
          number(fee),
        ),
      ),
    },
    {
      key: "split",
      cases: [40, 55, 60, 80, 90].map((price) =>
        one(
          p(
            `A share worth ${price} splits two-for-one. Nothing else changes. What is the theoretical value of one new share?`,
            `Cổ phiếu trị giá ${price} được tách một thành hai. Các yếu tố khác không đổi. Giá trị lý thuyết của một cổ phiếu mới là bao nhiêu?`,
          ),
          number(price / 2),
          number(price),
          number(price * 2),
          number(price / 4),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "lifecycle",
      cases: cases.map(([site, amount]) =>
        both(
          p(
            `At ${site[0]}, a new line needs ${amount} million VND before customer demand becomes predictable. Which two funding considerations matter directly?`,
            `Tại ${site[1]}, dây chuyền mới cần ${amount} triệu đồng trước khi dự báo được nhu cầu ổn định. Hai yếu tố nào ảnh hưởng trực tiếp đến chọn nguồn vốn?`,
          ),
          p(
            "Whether cash can cover promised payments on their dates",
            "Có tiền để trả các khoản đã cam kết đúng ngày hay không",
          ),
          p(
            "How equity affects ownership and decision rights",
            "Vốn cổ phần làm đổi sở hữu và quyền quyết định ra sao",
          ),
          p(
            "Whether borrowing always leaves ownership and lender restrictions unchanged",
            "Vay nợ có luôn giữ nguyên sở hữu và điều kiện của bên cho vay hay không",
          ),
          p(
            "Whether retained earnings automatically equal cash in the bank",
            "Lợi nhuận giữ lại có tự động bằng tiền trong ngân hàng hay không",
          ),
        ),
      ),
    },
    {
      key: "residual-payout",
      cases: cases.map(([site, available, reserve]) =>
        both(
          p(
            `At ${site[0]}, freely usable cash is ${available} million VND before investment, payments due and a cash reserve of ${reserve}. Which two checks belong before approving a residual payout?`,
            `Tại ${site[1]}, có ${available} triệu đồng sử dụng được trước khi đầu tư, trả nghĩa vụ đến hạn và dành dự trữ ${reserve}. Cần làm hai phép kiểm tra nào trước khi chia phần tiền còn lại?`,
          ),
          p(
            "Subtract distinct investment, obligations and reserve needs once each",
            "Trừ đúng một lần từng nhu cầu riêng: đầu tư, nghĩa vụ và dự trữ",
          ),
          p(
            "Check relevant payout restrictions and downside ability to pay",
            "Kiểm tra điều kiện hạn chế chi trả và khả năng thanh toán khi kết quả xấu",
          ),
          p(
            "Use gross accounting earnings instead of usable cash",
            "Thay tiền dùng được bằng lợi nhuận kế toán trước các khoản trừ",
          ),
          p(
            "Assume a buyback does not reduce cash",
            "Giả định mua lại cổ phiếu không tốn tiền",
          ),
        ),
      ),
    },
    {
      key: "tradeoffs",
      cases: cases.map(([site, , debt]) =>
        both(
          p(
            `At ${site[0]}, management considers increasing debt by ${debt} million VND. Which two features would reduce the advantage of the proposed debt increase?`,
            `Tại ${site[1]}, quản lý cân nhắc vay thêm ${debt} triệu đồng. Hai yếu tố nào làm giảm lợi ích của khoản vay thêm?`,
          ),
          p(
            "The interest deduction cannot currently be used",
            "Hiện chưa sử dụng được khoản khấu trừ lãi vay",
          ),
          p(
            "Tighter obligations create a real chance of lost sales and supplier credit",
            "Nghĩa vụ chặt hơn làm tăng khả năng mất doanh số và tín dụng nhà cung cấp",
          ),
          p(
            "The firm can confidently use all deductions immediately",
            "Doanh nghiệp chắc chắn dùng được mọi khoản khấu trừ ngay",
          ),
          p(
            "The new debt has no effect on distress or flexibility",
            "Khoản vay không ảnh hưởng đến nguy cơ kiệt quệ hay dư địa tài chính",
          ),
        ),
      ),
    },
    {
      key: "eps-limit",
      cases: cases.map(([site, , debt, , rate]) =>
        both(
          p(
            `At ${site[0]}, a plan with debt ${debt} at ${rate}% increases forecast EPS in the strong case. Which two conclusions are valid?`,
            `Tại ${site[1]}, phương án vay ${debt} với lãi suất ${rate}% làm EPS dự báo tăng trong kịch bản thuận lợi. Hai kết luận nào hợp lý?`,
          ),
          p(
            "A lower number of shares can help raise EPS even though interest reduces net income",
            "Ít cổ phiếu hơn có thể làm EPS tăng dù lãi vay làm lợi nhuận ròng giảm",
          ),
          p(
            "A cash forecast is still needed to evaluate debt service",
            "Vẫn cần dự báo tiền để đánh giá khả năng trả nợ",
          ),
          p(
            "Higher EPS guarantees financing adds firm value",
            "EPS cao hơn bảo đảm phương án tài trợ làm tăng giá trị doanh nghiệp",
          ),
          p(
            "Principal payments are already subtracted in EPS",
            "Tiền trả gốc đã được trừ khi tính EPS",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "coverage-versus-cash",
      cases: cases.map(([site, , debt, principal, rate, ebit]) => {
        const interest = (debt * rate) / 100,
          cash = principal;
        return both(
          p(
            `At ${site[0]}, year-end EBIT is ${ebit}, debt is ${debt} at ${rate}%, and ${principal} of principal is due with the interest. Available cash before both payments is ${cash}. All money is in millions of VND. Which two conclusions hold?`,
            `Tại ${site[1]}, EBIT cuối năm là ${ebit}, khoản vay ${debt} chịu lãi ${rate}%, phải trả gốc ${principal} cùng tiền lãi. Tiền có thể dùng trước cả hai khoản là ${cash}. Đơn vị tiền: triệu đồng. Hai kết luận nào đúng?`,
          ),
          p(
            `EBIT/interest is ${fmt(ebit / interest, 0)} times`,
            `EBIT/lãi vay là ${fmt(ebit / interest, 1)} lần`,
          ),
          p(
            `Cash is short by ${fmt(interest, 0)}`,
            `Thiếu ${fmt(interest, 1)} tiền mặt`,
          ),
          p(
            "The scheduled principal can be ignored because it is not an expense",
            "Có thể bỏ khoản gốc đến hạn vì đây không phải chi phí",
          ),
          p(
            "Interest coverage above one proves no cash shortfall",
            "EBIT/lãi vay lớn hơn một chứng minh không thiếu tiền",
          ),
        );
      }),
    },
    {
      key: "mm-rate",
      cases: cases.map(([site, , , , rd], i) => {
        const ra = rd + 4,
          de = (i + 1) / 4;
        return both(
          p(
            `In an idealized no-tax M&M example for ${site[0]}, the asset return is ${ra}%, debt cost ${rd}%, and market D/E = ${fmt(de, 0)}. Which equity cost and firm value result follow?`,
            `Trong ví dụ M&M lý tưởng không thuế cho ${site[1]}, tỷ suất tài sản là ${ra}%, chi phí nợ ${rd}% và D/E theo thị trường bằng ${fmt(de, 1)}. Chi phí vốn cổ phần và kết luận về giá trị doanh nghiệp nào đúng?`,
          ),
          p(
            `Equity cost rises to ${fmt(ra + de * (ra - rd), 0)}%`,
            `Chi phí vốn cổ phần tăng lên ${fmt(ra + de * (ra - rd), 1)}%`,
          ),
          p(
            "Financing alone leaves total firm value unchanged under the assumptions",
            "Chỉ đổi cơ cấu vốn không làm đổi tổng giá trị doanh nghiệp theo giả định",
          ),
          p(`Equity cost stays ${ra}%`, `Chi phí vốn cổ phần giữ ở ${ra}%`),
          p(
            "The financing change creates operating value without changing cash flows",
            "Đổi cơ cấu vốn tạo thêm giá trị hoạt động dù dòng tiền không đổi",
          ),
        );
      }),
    },
    {
      key: "high-price-buyback",
      cases: [250, 400, 500, 600, 750].map((shares) => {
        const bought = 100,
          fair = 20,
          paid = 25,
          remaining = (fair * shares - paid * bought) / (shares - bought);
        return both(
          p(
            `There are ${shares} shares worth 20 each. The firm buys back 100 for 25 each. Ignore fees and all other changes. Which two results follow?`,
            `Có ${shares} cổ phiếu, giá trị hợp lý mỗi cổ phiếu là 20. Doanh nghiệp mua lại 100 cổ phiếu với giá 25. Bỏ qua phí và các thay đổi khác. Hai kết quả nào đúng?`,
          ),
          p(
            `Value per remaining share is ${fmt(remaining, 0)}`,
            `Giá trị mỗi cổ phiếu còn lại là ${fmt(remaining, 1)}`,
          ),
          p(
            "Selling holders receive 500 more than the starting fair value of their shares",
            "Người bán nhận thêm 500 so với giá trị hợp lý ban đầu của số cổ phiếu bán",
          ),
          p(
            "Value per remaining share is 25 because that is the transaction price",
            "Giá trị mỗi cổ phiếu còn lại là 25 vì đó là giá mua lại",
          ),
          p(
            "Remaining holders gain the 500 overpayment",
            "Người giữ lại hưởng khoản trả vượt 500",
          ),
        );
      }),
    },
    {
      key: "rights-pricing",
      cases: [20, 30, 40, 50, 60].map((newShares) => {
        const value = (100 * 30 + newShares * 20) / (100 + newShares);
        return both(
          p(
            `A company has 100 shares worth 30 each, then issues ${newShares} at subscription price 20. No fees, and the proceeds are the only change in total value. A holder had 10% and may subscribe pro rata. Which two statements follow?`,
            `Công ty có 100 cổ phiếu trị giá 30 mỗi cổ phiếu, rồi phát hành thêm ${newShares} với giá mua 20. Không có phí; tổng giá trị chỉ tăng bằng tiền thu được. Một cổ đông có 10% và được mua theo tỷ lệ. Hai nhận định nào đúng?`,
          ),
          p(
            `Theoretical ex-rights price is ${fmt(value, 0)}`,
            `Giá lý thuyết sau ngày không hưởng quyền là ${fmt(value, 1)}`,
          ),
          p(
            `Buy ${newShares / 10} new shares to keep 10%`,
            `Mua ${newShares / 10} cổ phiếu mới để giữ 10%`,
          ),
          p(
            "The theoretical ex-rights price equals the subscription price of 20",
            "Giá lý thuyết sau ngày không hưởng quyền đúng bằng giá mua 20",
          ),
          p(
            "The holder keeps 10% automatically without exercising rights",
            "Cổ đông tự động giữ 10% dù không thực hiện quyền",
          ),
        );
      }),
    },
  ],
};

export const financeStructurePool = () =>
  analyticsPool(financeStructureId, bank);
export const financeStructureReview = () =>
  composeAssessment(
    `${financeStructureId}-review`,
    [financeStructurePool()],
    "SECTION_REVIEW",
  );
