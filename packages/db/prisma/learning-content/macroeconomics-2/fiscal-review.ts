import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { debtPath } from "./fiscal-path";
import { t } from "./model";
import type { Card, Case } from "./review";

const formats = ["en", "vi-VN"].map(
  (locale) =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 2,
      useGrouping: false,
    }),
);
const fmt = (n: number): Bilingual =>
  t(formats[0]!.format(n || 0), formats[1]!.format(n || 0));
const value = (label: Bilingual, n: number) =>
  t(`${label[0]}: ${fmt(n)[0]}`, `${label[1]}: ${fmt(n)[1]}`);
const single = (prompt: Bilingual, answer: number, ...wrong: number[]) => ({
  prompt,
  correct: [fmt(answer)],
  wrong: wrong.map(fmt),
});
const double = (
  prompt: Bilingual,
  label: Bilingual,
  answer: number,
  distractor: number,
  rightReason: Bilingual,
  wrongReason: Bilingual,
) => ({
  prompt: t(
    prompt[0] + " Select two statements.",
    prompt[1] + " Chọn hai nhận định đúng.",
  ),
  correct: [value(label, answer), rightReason],
  wrong: [value(label, distractor), wrongReason],
});
const card = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const primary = t("Primary balance", "Cán cân sơ cấp");
const debt = t("New debt-to-GDP ratio (%)", "Tỷ lệ nợ trên GDP mới (%)");
const gap = t(
  "Output minus potential (constant-price units)",
  "Sản lượng trừ tiềm năng (theo giá cố định)",
);
const at = (
  previous: number,
  nominalRate: number,
  nominalGrowth: number,
  primaryBalance: number,
  stockFlow = 0,
) =>
  debtPath(previous, [
    { nominalRate, nominalGrowth, primaryBalance, stockFlow },
  ])[0]!;

const easy: Case[] = [
  (i) => {
    const revenues = 80 + 5 * i;
    return single(
      t(
        `Revenue is ${revenues}, purchases are 72, transfers are 12, and interest is 6. What is the primary balance?`,
        `Tổng thu là ${revenues}, chi mua hàng hóa và dịch vụ 72, trợ cấp 12 và trả lãi 6. Cán cân sơ cấp bằng bao nhiêu?`,
      ),
      revenues - 84,
      revenues - 90,
      revenues - 72,
      revenues - 78,
    );
  },
  (i) => {
    const interest = 7 + i;
    const surplus = 3 + i;
    return single(
      t(
        `The primary surplus is ${surplus} and interest expense is ${interest}. What is the overall balance on the same accounting basis?`,
        `Thặng dư sơ cấp là ${surplus}, chi trả lãi là ${interest}. Cán cân tổng thể theo cùng cơ sở kế toán bằng bao nhiêu?`,
      ),
      surplus - interest,
      interest,
      surplus,
      interest + surplus,
    );
  },
  (i) => {
    const purchases = 2 + 2 * i;
    return single(
      t(
        `At a stated same-period multiplier of 1.5, purchases increase by ${purchases} in constant-price units. How much does output rise in this example?`,
        `Với hệ số nhân trong kỳ là 1,5, chi mua hàng hóa và dịch vụ tăng ${purchases} đơn vị theo giá cố định. Sản lượng trong ví dụ tăng bao nhiêu?`,
      ),
      1.5 * purchases,
      purchases,
      purchases / 1.5,
      2 * purchases,
    );
  },
  (i) => {
    const b = 50 + 5 * i;
    const deficit = 2 + i;
    return single(
      t(
        `The previous debt ratio was ${b}%, the effective nominal rate equals nominal GDP growth, and the primary deficit is ${deficit}% of current GDP. There are no other flows. What is the new debt ratio (%)?`,
        `Tỷ lệ nợ năm trước là ${b}%; lãi suất danh nghĩa thực trả bằng tốc độ tăng GDP danh nghĩa; thâm hụt sơ cấp bằng ${deficit}% GDP hiện tại. Không có khoản nào khác làm đổi nợ. Tỷ lệ nợ mới bằng bao nhiêu phần trăm?`,
      ),
      b + deficit,
      b - deficit,
      b,
      b + 2 * deficit,
    );
  },
];

const medium: Case[] = [
  (i) => {
    const loss = 4 + i;
    return double(
      t(
        `Revenue falls by ${loss} and benefit payments rise by 3 under existing laws. Purchases and interest do not change. Compare with the prior budget.`,
        `Theo quy định cũ, tổng thu giảm ${loss} và chi trợ cấp tăng 3. Chi mua hàng hóa, dịch vụ và trả lãi không đổi. So với ngân sách kỳ trước.`,
      ),
      t("Change in primary balance", "Thay đổi cán cân sơ cấp"),
      -loss - 3,
      -loss + 3,
      t(
        "No new vote is needed for these budget effects.",
        "Các thay đổi thu chi này không cần một quyết định chính sách mới.",
      ),
      t(
        "The rise in benefits shows that the government bought more goods.",
        "Trợ cấp tăng chứng tỏ chính phủ mua thêm hàng hóa.",
      ),
    );
  },
  (i) => {
    const initial = 45 + 5 * i;
    return double(
      t(
        `Debt starts at ${initial}% of GDP. Nominal borrowing costs average 4%, nominal GDP grows 8%, the primary balance is zero, and there are no other flows. Round the ratio to two decimals.`,
        `Nợ ban đầu bằng ${initial}% GDP. Lãi suất danh nghĩa thực trả bình quân 4%, GDP danh nghĩa tăng 8%, cán cân sơ cấp bằng 0 và không có khoản nào khác làm đổi nợ. Làm tròn tỷ lệ đến hai chữ số.`,
      ),
      debt,
      at(initial, 0.04, 0.08, 0).ratio,
      initial * 1.04,
      t(
        "The nominal amount owed rises while its ratio to GDP falls.",
        "Số tiền nợ danh nghĩa tăng, nhưng tỷ lệ nợ trên GDP giảm.",
      ),
      t(
        "The ratio falls because the nominal stock was paid down.",
        "Tỷ lệ giảm vì đã trả bớt nợ gốc danh nghĩa.",
      ),
    );
  },
  (i) => {
    const purchases = 4 + 2 * i;
    const prior = -8 - 2 * i;
    return double(
      t(
        `Output is ${-prior} below potential. Purchases of ${purchases} can be delivered immediately; the same-period multiplier is 1.5. Ignore later effects.`,
        `Sản lượng thấp hơn tiềm năng ${-prior} đơn vị. Chính phủ có thể thực hiện ngay ${purchases} đơn vị mua hàng hóa và dịch vụ; hệ số nhân trong kỳ là 1,5. Bỏ qua tác động kỳ sau.`,
      ),
      gap,
      prior + 1.5 * purchases,
      prior + purchases,
      t(
        "This calculation relies on actual delivery in the period, not on approval alone.",
        "Phép tính dựa vào việc thực hiện ngay trong kỳ, không chỉ vào ngày phê duyệt.",
      ),
      t(
        "Spending approved now has the same current effect even if delivered in recovery.",
        "Chi được phê duyệt hôm nay có tác động hiện tại như nhau dù đến kỳ phục hồi mới thực hiện.",
      ),
    );
  },
  (i) => {
    const deficit = 1 + i;
    return double(
      t(
        `The initial debt ratio is 60%. The effective nominal rate and nominal GDP growth are both 5%. The primary balance is −${deficit}% of GDP and other net debt-creating flows add 1% of GDP.`,
        `Tỷ lệ nợ ban đầu là 60%. Lãi suất danh nghĩa thực trả và tăng trưởng GDP danh nghĩa đều bằng 5%. Cán cân sơ cấp là −${deficit}% GDP và các khoản khác làm nợ tăng thêm 1% GDP.`,
      ),
      debt,
      61 + deficit,
      60 + deficit,
      t(
        "Both a deficit and a positive other flow push the ratio up here.",
        "Cả thâm hụt lẫn khoản làm tăng nợ ngoài cán cân đều đẩy tỷ lệ lên.",
      ),
      t(
        "When the interest and growth rates match, the debt ratio never moves.",
        "Khi lãi suất bằng tốc độ tăng trưởng, tỷ lệ nợ không bao giờ đổi.",
      ),
    );
  },
];

const hard: Case[] = [
  (i) => {
    const b = 50 + 5 * i;
    const initial = at(b, 0.06, 0.02, 0, 0.6);
    return double(
      t(
        `Debt starts at ${b}% of GDP. The effective nominal rate is 6%, nominal GDP grows 2%, and other flows add 0.6% of current GDP. Find the stabilizing primary balance to two decimals.`,
        `Nợ ban đầu bằng ${b}% GDP. Lãi suất danh nghĩa thực trả là 6%, GDP danh nghĩa tăng 2% và các khoản khác làm nợ tăng 0,6% GDP hiện tại. Tìm cán cân sơ cấp cần để giữ nguyên tỷ lệ nợ; làm tròn đến hai chữ số.`,
      ),
      t(
        "Stabilizing primary balance (% of GDP)",
        "Cán cân sơ cấp giữ nguyên tỷ lệ nợ (% GDP)",
      ),
      initial.stabilizingBalance,
      initial.snowball,
      t(
        "The surplus must cover the growth-adjusted rise in inherited debt and the positive other flow.",
        "Thặng dư phải bù cả phần nợ cũ tăng sau khi điều chỉnh theo tăng trưởng lẫn khoản ngoài cán cân làm nợ tăng.",
      ),
      t(
        "A stabilizing balance holds the nominal stock constant even while GDP grows.",
        "Cán cân này giữ số nợ danh nghĩa không đổi dù GDP tăng.",
      ),
    );
  },
  (i) => {
    const b = 55 + 5 * i;
    return double(
      t(
        `A baseline starts at ${b}% debt, has i = g = 5% and a primary deficit of 1% of GDP. A comparison instead has i = 5%, g = 0%, and a surplus of 1%. No other flows. Give the comparison ratio and interpret the difference.`,
        `Kịch bản cơ sở bắt đầu với nợ bằng ${b}% GDP, có i = g = 5% và thâm hụt sơ cấp 1% GDP. Kịch bản đối chiếu có i = 5%, g = 0% và thặng dư 1% GDP. Không có khoản nào khác làm đổi nợ. Tính tỷ lệ nợ ở kịch bản đối chiếu và giải thích chênh lệch.`,
      ),
      debt,
      at(b, 0.05, 0, 1).ratio,
      b - 1,
      t(
        "Despite the better balance, the comparison ratio exceeds the baseline; growth did not keep up with interest.",
        "Dù cán cân tốt hơn, tỷ lệ nợ ở trường hợp đối chiếu cao hơn vì tăng trưởng không theo kịp lãi suất.",
      ),
      t(
        "The comparison proves that the surplus caused slower growth.",
        "Phép so chứng minh thặng dư đã làm tăng trưởng chậm lại.",
      ),
    );
  },
  (i) => {
    const purchases = 4 + 2 * i;
    return double(
      t(
        `Purchases of ${purchases} were intended for a downturn with a −12 output gap in constant-price units and multiplier 1.5. Delivery slips entirely to a recovery with a +2 gap and multiplier 0.5. Ignore spillovers across periods. What is the new recovery gap and what happens in the downturn?`,
        `Dự kiến chi mua ${purchases} đơn vị trong suy thoái, khi chênh lệch sản lượng là −12 theo giá cố định và hệ số nhân 1,5. Toàn bộ chuyển sang kỳ phục hồi, khi chênh lệch là +2 và hệ số nhân 0,5. Bỏ qua tác động lan giữa các kỳ. Chênh lệch mới khi phục hồi là bao nhiêu và điều gì xảy ra trong suy thoái?`,
      ),
      gap,
      2 + 0.5 * purchases,
      2 + 1.5 * purchases,
      t(
        "The downturn gap remains −12 because nothing is delivered then.",
        "Chênh lệch trong suy thoái vẫn là −12 vì khi đó chưa thực hiện khoản mua nào.",
      ),
      t(
        "The postponed project still reduces the downturn gap in the stated model.",
        "Theo mô hình đã nêu, dự án bị hoãn vẫn làm độ hụt trong suy thoái giảm.",
      ),
    );
  },
  (i) => {
    const initial = 2 + i;
    return double(
      t(
        `The primary surplus was ${initial}. Under unchanged rules, receipts fall by 3 and transfers increase by 2. A new grant adds 1 to transfers; interest separately rises by 2. What is the new primary balance and what can be attributed to the new program at unchanged incomes?`,
        `Thặng dư sơ cấp ban đầu là ${initial}. Theo quy định cũ, tổng thu giảm 3 và trợ cấp tăng 2. Chương trình mới làm trợ cấp tăng thêm 1, còn chi lãi tăng riêng 2. Cán cân sơ cấp mới là bao nhiêu và phần nào do chương trình mới nếu thu nhập giữ nguyên?`,
      ),
      primary,
      initial - 6,
      initial - 8,
      t(
        "Only the one-unit grant in this comparison is new discretionary expansion.",
        "Chỉ khoản trợ cấp thêm một đơn vị trong phép so này là phần mở rộng chủ động mới.",
      ),
      t(
        "Include the automatic tax decline and higher interest in the new program's cost.",
        "Tính cả khoản thuế tự giảm và chi lãi tăng vào chi phí chương trình mới.",
      ),
    );
  },
];

export const fiscalReview = {
  easy,
  medium,
  hard,
  cards: [
    card(
      t(
        "Receipts fall as payroll falls under the same law",
        "Thu thuế giảm khi quỹ lương giảm theo luật cũ",
      ),
      t(
        "The tax system cushions household income automatically.",
        "Hệ thống thuế tự động giảm bớt tác động lên thu nhập hộ.",
      ),
    ),
    card(
      t(
        "Lawmakers approve a temporary grant",
        "Cơ quan lập pháp thông qua khoản trợ cấp tạm thời",
      ),
      t(
        "This is a discretionary transfer, not a direct purchase.",
        "Đây là trợ cấp do quyết định mới, không phải khoản mua trực tiếp.",
      ),
    ),
    card(
      t(
        "Interest payments rise with no change in taxes or other outlays",
        "Chi lãi tăng, thuế và các khoản chi khác không đổi",
      ),
      t(
        "The overall balance worsens while the primary balance is unchanged.",
        "Cán cân tổng thể xấu đi, cán cân sơ cấp không đổi.",
      ),
    ),
    card(
      t(
        "End-of-year public debt is divided by that year's GDP",
        "Nợ công cuối năm chia cho GDP của năm đó",
      ),
      t(
        "The calculation compares a stock at a date with a flow over the year.",
        "Phép tính so số dư tại một thời điểm với một đại lượng phát sinh trong năm.",
      ),
    ),
    card(
      t(
        "Nominal GDP growth exceeds the effective nominal rate",
        "Tăng trưởng GDP danh nghĩa cao hơn lãi suất danh nghĩa thực trả",
      ),
      t(
        "The inherited stock contributes negatively to the change in the ratio, before other terms.",
        "Riêng phần nợ cũ làm tỷ lệ giảm trước khi tính các hạng tử khác.",
      ),
    ),
    card(
      t(
        "Work starts the year after the budget vote",
        "Công việc bắt đầu vào năm sau ngày thông qua ngân sách",
      ),
      t(
        "Approval and the demand effect need not occur in the same period.",
        "Phê duyệt và tác động lên cầu không nhất thiết cùng kỳ.",
      ),
    ),
    card(
      t(
        "The lesson's primary balance is negative",
        "Cán cân sơ cấp trong bài mang dấu âm",
      ),
      t(
        "It adds to the debt ratio because the balance is subtracted in the debt equation.",
        "Nó làm tỷ lệ nợ tăng vì phương trình nợ trừ cán cân sơ cấp.",
      ),
    ),
  ],
  transfer: [
    card(
      t(
        "Primary balance is zero, debt rises from 60 to 62.4, and GDP rises from 100 to 110",
        "Cán cân sơ cấp bằng 0, nợ từ 60 lên 62,4, GDP từ 100 lên 110",
      ),
      t(
        "The amount owed rises but the ratio falls to about 56.73%.",
        "Số tiền nợ tăng nhưng tỷ lệ giảm còn khoảng 56,73%.",
      ),
    ),
    card(
      t(
        "The total deficit grows by three exclusively from a larger interest bill",
        "Thâm hụt tổng thể tăng ba đơn vị chỉ do chi lãi tăng",
      ),
      t(
        "An analyst cannot infer a new non-interest program from that change.",
        "Không thể suy ra có chương trình chi mới ngoài trả lãi từ thay đổi đó.",
      ),
    ),
    card(
      t(
        "The same approved procurement arrives only once output is above potential",
        "Gói mua sắm đã duyệt chỉ thực hiện khi sản lượng vượt tiềm năng",
      ),
      t(
        "It misses the recession and can add pressure in recovery even with a smaller multiplier.",
        "Nó không hỗ trợ trong suy thoái và có thể tăng áp lực lúc phục hồi dù hệ số nhân nhỏ hơn.",
      ),
    ),
    card(
      t(
        "The published debt ratio exceeds the path calculated from the interest-growth term and primary balance",
        "Tỷ lệ nợ công bố cao hơn đường tính theo chênh lệch lãi suất–tăng trưởng và cán cân sơ cấp",
      ),
      t(
        "Reconcile other flows and definitions before treating the residual as a policy decision.",
        "Đối chiếu các khoản khác và định nghĩa trước khi gán phần dư cho quyết định chính sách.",
      ),
    ),
    card(
      t(
        "A financing forecast uses this month's new bond yield for every old issue",
        "Dự báo tài trợ áp lãi suất trái phiếu phát hành tháng này cho toàn bộ nợ cũ",
      ),
      t(
        "Check the maturity and effective interest profile before projecting debt.",
        "Kiểm tra kỳ hạn và lãi suất thực trả trước khi dự báo nợ.",
      ),
    ),
    card(
      t(
        "A scenario has better primary balances and lower GDP growth than the baseline",
        "Kịch bản có cán cân tốt hơn và tăng trưởng GDP thấp hơn kịch bản cơ sở",
      ),
      t(
        "The ratio can end higher; the comparison itself does not identify what caused growth to change.",
        "Tỷ lệ cuối kỳ có thể cao hơn; phép so không xác định nguyên nhân khiến tăng trưởng đổi.",
      ),
    ),
    card(
      t(
        "The analyst substitutes real GDP growth into the nominal interest version of the debt equation",
        "Nhà phân tích dùng tăng trưởng GDP thực trong phương trình nợ vẫn giữ lãi suất danh nghĩa",
      ),
      t(
        "Mixing nominal and real rates breaks the numerical reconciliation.",
        "Trộn lãi suất danh nghĩa với tốc độ tăng trưởng thực làm phép đối chiếu không còn khớp.",
      ),
    ),
  ],
};
