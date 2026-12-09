import type { LocalText } from "../microeconomics/types";
import type { MacroChapterKey } from "./calculations";

const p = (en: string, vi: string): LocalText => [en, vi];
export const localizedNumber = (n: number, lang: 0 | 1) =>
  n.toLocaleString(lang ? "vi-VN" : "en-US", {
    useGrouping: false,
    maximumFractionDigits: 2,
  });

type Item = {
  data: LocalText;
  ask: LocalText;
  unit: LocalText;
  right: number;
  wrong: readonly [number, number];
  why: LocalText;
  reasoning: readonly [LocalText, LocalText, LocalText];
};
const trillion = p("trillion VND per quarter", "nghìn tỷ đồng mỗi quý");
const billion = p("billion VND", "tỷ đồng");
const percent = p("%", "%");

export const macroPolicyCases = {
  overview: (seed) => {
    const actual = 500 + 5 * seed,
      prior = actual + 10,
      potential = actual + 5;
    return {
      data: p(
        `Last quarter real GDP was ${prior}; this quarter it is ${actual}, with potential estimated at ${potential}. All output figures are trillion VND per quarter. The price index rose from 100 to 103 after delivery times lengthened.`,
        `GDP thực quý trước là ${prior}, quý này là ${actual}; sản lượng tiềm năng ước tính ${potential}. Mọi số liệu sản lượng tính bằng nghìn tỷ đồng mỗi quý. Sau khi thời gian giao hàng kéo dài, chỉ số giá tăng từ 100 lên 103.`,
      ),
      ask: p(
        "How far below potential is current output?",
        "Sản lượng hiện tại thấp hơn tiềm năng bao nhiêu?",
      ),
      unit: trillion,
      right: 5,
      wrong: [10, 15],
      why: p(
        "Which inference about the quarter is defensible?",
        "Nhận định nào có căn cứ từ số liệu của quý?",
      ),
      reasoning: [
        p(
          "A short-run supply contraction fits falling output and rising prices, but other shifts may also have occurred.",
          "Tổng cung ngắn hạn giảm phù hợp với sản lượng giảm và giá tăng, nhưng có thể còn biến động khác.",
        ),
        p(
          "Falling output proves that aggregate demand alone fell.",
          "Sản lượng giảm chứng minh chỉ tổng cầu giảm.",
        ),
        p(
          "The output gap is the decline from last quarter, regardless of potential output.",
          "Khoảng cách sản lượng là mức giảm so với quý trước, bất kể sản lượng tiềm năng là bao nhiêu.",
        ),
      ],
    };
  },
  measurement: (seed) => {
    const workers = 100 + 2 * seed,
      search = 10 + (seed % 7),
      inactive = 30 + seed;
    return {
      data: p(
        `A labor survey counts ${workers} employed people, ${search} people without work who actively searched and are available, and ${inactive} other adults outside the labor force. Use unemployment = unemployed ÷ labor force × 100.`,
        `Khảo sát có ${workers} người có việc, ${search} người chưa có việc nhưng đang tìm và sẵn sàng làm, cùng ${inactive} người trưởng thành ngoài lực lượng lao động. Tỷ lệ thất nghiệp = số người thất nghiệp ÷ lực lượng lao động × 100.`,
      ),
      ask: p(
        "What is the unemployment rate, rounded to two decimals?",
        "Tỷ lệ thất nghiệp là bao nhiêu? Làm tròn đến hai chữ số thập phân.",
      ),
      unit: percent,
      right: (100 * search) / (workers + search),
      wrong: [
        (100 * search) / (workers + search + inactive),
        (100 * search) / workers,
      ],
      why: p(
        "Which fact could lower this rate without creating jobs?",
        "Thay đổi nào có thể làm tỷ lệ này giảm mà không tạo thêm việc làm?",
      ),
      reasoning: [
        p(
          "Some unemployed people stop searching and leave the labor force.",
          "Một số người đang thất nghiệp ngừng tìm việc và rời lực lượng lao động.",
        ),
        p(
          "Some people with jobs lose them and immediately start searching.",
          "Một số người mất việc và lập tức đi tìm việc.",
        ),
        p(
          "More inactive adults start searching for jobs but do not find any.",
          "Có thêm người ngoài lực lượng lao động bắt đầu tìm việc nhưng chưa tìm được.",
        ),
      ],
    };
  },
  expenditure: (seed) => {
    const slope = seed % 2 ? 0.6 : 0.75,
      full = 220 + 4 * seed;
    const planned = (1 - slope) * full,
      extra = 20 + 4 * (seed % 6),
      gap = (1 - slope) * extra;
    return {
      data: p(
        `At unchanged prices the spending plan is E = ${localizedNumber(planned, 0)} + ${slope}Y. This quarter firms produce ${full + extra}. Both values are trillion VND per quarter. Unexpected inventory accumulation is output minus planned spending.`,
        `Khi giá không đổi, chi tiêu dự kiến E = ${localizedNumber(planned, 1)} + ${localizedNumber(slope, 1)}Y. Quý này doanh nghiệp sản xuất ${full + extra}. Cả E và Y tính bằng nghìn tỷ đồng mỗi quý. Tồn kho tăng ngoài dự kiến bằng sản lượng trừ chi tiêu dự kiến.`,
      ),
      ask: p(
        "How much does unsold inventory increase unexpectedly?",
        "Hàng tồn kho tăng ngoài dự kiến bao nhiêu?",
      ),
      unit: trillion,
      right: gap,
      wrong: [extra, -gap],
      why: p(
        "In this fixed-price model, what response is consistent with the inventory signal?",
        "Trong mô hình giá cố định, doanh nghiệp nên phản ứng thế nào với mức tồn kho trên?",
      ),
      reasoning: [
        p(
          "Cut output toward the level where planned spending equals output.",
          "Giảm sản lượng về mức tại đó chi tiêu dự kiến bằng sản lượng.",
        ),
        p(
          "Raise output because inventories rose and therefore households must have bought more.",
          "Tăng sản lượng vì tồn kho tăng, tức là hộ gia đình đã mua nhiều hơn.",
        ),
        p(
          "Ignore the inventory signal because actual expenditure, which includes inventory investment, equals output.",
          "Bỏ qua tồn kho vì chi tiêu thực tế, kể cả đầu tư vào tồn kho, bằng sản lượng.",
        ),
      ],
    };
  },
  fiscal: (seed) => {
    const gap = 20 + 4 * seed,
      importShare = seed % 2 ? 0.1 : 0.2;
    const change = gap * (1 - (0.75 * 0.8 - importShare));
    return {
      data: p(
        `A fixed-price open economy is ${gap} trillion VND per quarter below estimated potential. The planned-spending slope is c(1 − t) − m, with c = 0.75, t = 0.20 and m = ${localizedNumber(importShare, 0)}. A government purchase multiplier is 1 divided by one minus that slope.`,
        `Nền kinh tế mở có mức giá cố định và sản lượng thấp hơn tiềm năng ${gap} nghìn tỷ đồng mỗi quý. Độ dốc chi tiêu dự kiến là c(1 − t) − m, với c = 0,75, t = 0,20 và m = ${localizedNumber(importShare, 1)}. Số nhân chi mua chính phủ bằng 1 chia cho (1 trừ độ dốc này).`,
      ),
      ask: p(
        "How much additional government purchasing would close the gap in this model?",
        "Theo mô hình, chính phủ cần tăng chi mua bao nhiêu để bù khoảng thiếu hụt sản lượng?",
      ),
      unit: trillion,
      right: change,
      wrong: [gap, 0.25 * gap],
      why: p(
        "Why is the required purchase larger if the propensity to import rises?",
        "Vì sao nhập khẩu phản ứng mạnh hơn thì cần tăng chi mua nhiều hơn?",
      ),
      reasoning: [
        p(
          "More of each round of spending goes to imports, so a given purchase raises domestic output less.",
          "Mỗi vòng chi tiêu dành nhiều hơn cho hàng nhập khẩu, nên cùng một khoản chi làm sản lượng trong nước tăng ít hơn.",
        ),
        p(
          "A larger import share makes each domestic purchase create more demand for domestic goods.",
          "Nhập khẩu chiếm tỷ trọng lớn hơn làm mỗi khoản chi tạo thêm nhiều cầu đối với hàng trong nước.",
        ),
        p(
          "The government purchase multiplier stays the same because taxes are unchanged.",
          "Số nhân chi mua không đổi vì thuế không đổi.",
        ),
      ],
    };
  },
  money: (seed) => {
    const start = 45 + 2 * seed,
      loan = 15 + (seed % 15),
      pay = loan - 5;
    return {
      data: p(
        `Bank A has ${start} billion VND of reserves, credits a customer deposit for a new loan of ${loan} billion, and later transfers ${pay} billion of reserves to Bank B to settle the customer's payment. Ignore other transactions.`,
        `Ngân hàng A có dự trữ ${start} tỷ đồng, ghi có tiền gửi khách hàng khi cấp khoản vay mới ${loan} tỷ, rồi chuyển ${pay} tỷ dự trữ cho B để thanh toán. Bỏ qua các giao dịch khác.`,
      ),
      ask: p(
        "How many reserves does Bank A have after settlement?",
        "Sau thanh toán, A còn bao nhiêu dự trữ?",
      ),
      unit: billion,
      right: start - pay,
      wrong: [start - loan, start + pay],
      why: p(
        "Which describes both the credit and settlement entries?",
        "Mô tả nào đúng cho cả bút toán cho vay và thanh toán?",
      ),
      reasoning: [
        p(
          "Loan origination adds a loan asset and deposit liability; the later payment moves reserves between banks.",
          "Giải ngân làm tăng tài sản cho vay và nghĩa vụ tiền gửi; giao dịch sau đó chuyển dự trữ giữa hai ngân hàng.",
        ),
        p(
          "Approving the loan immediately moves reserves to Bank B.",
          "Phê duyệt khoản vay làm dự trữ lập tức chuyển sang B.",
        ),
        p(
          "Moving reserves from A to B destroys an equal amount of system deposits.",
          "Chuyển dự trữ từ A sang B làm tổng tiền gửi của hệ thống giảm đúng khoản đó.",
        ),
      ],
    };
  },
  islm: (seed) => {
    const baseline = 320 + 4 * seed,
      shift = 20 + 4 * seed,
      adjusted = baseline + shift;
    return {
      data: p(
        `IS moves from Y = ${baseline} − 20i to Y = ${adjusted} − 20i. LM is i = 0.05Y − 8 while real balances are fixed. Y is trillion VND per quarter; i is written in percentage points.`,
        `IS chuyển từ Y = ${baseline} − 20i sang Y = ${adjusted} − 20i. Khi cung tiền thực cố định, LM là i = 0,05Y − 8. Y tính bằng nghìn tỷ đồng mỗi quý; i ghi theo điểm phần trăm.`,
      ),
      ask: p(
        "How much does equilibrium output increase if the LM equation stays fixed?",
        "Sản lượng cân bằng tăng bao nhiêu nếu phương trình LM giữ nguyên?",
      ),
      unit: trillion,
      right: shift / 2,
      wrong: [shift, shift / 4],
      why: p(
        "Why is the output change smaller than the horizontal shift of IS in this model?",
        "Vì sao sản lượng tăng ít hơn độ dịch ngang của đường IS trong mô hình này?",
      ),
      reasoning: [
        p(
          "Higher output raises money demand; at fixed real balances the higher rate offsets some planned spending.",
          "Sản lượng tăng làm cầu tiền tăng. Khi cung tiền thực không đổi, lãi suất tăng và kìm bớt chi tiêu dự kiến.",
        ),
        p(
          "The central bank held the rate fixed and therefore output could not change.",
          "Ngân hàng trung ương giữ lãi suất cố định, nên sản lượng không thể đổi.",
        ),
        p(
          "The price level increased automatically even though the exercise assumes fixed prices.",
          "Mức giá tự tăng dù bài đang giả định giá cố định.",
        ),
      ],
    };
  },
  inflation: (seed) => {
    const level = 110 + 2 * seed,
      rate = 2 + (seed % 4),
      next = level * (1 + rate / 100);
    return {
      data: p(
        `Last year's CPI was ${level} and annual inflation was 8%. This year's CPI is ${localizedNumber(next, 0)} on the same base. Compute the percentage change from last year's index.`,
        `CPI năm trước là ${level} và lạm phát năm đó là 8%. CPI năm nay là ${localizedNumber(next, 1)}, dùng cùng năm gốc. Tính phần trăm thay đổi so với chỉ số năm trước.`,
      ),
      ask: p(
        "What is this year's inflation rate?",
        "Tỷ lệ lạm phát năm nay là bao nhiêu?",
      ),
      unit: percent,
      right: rate,
      wrong: [next - level, -rate],
      why: p(
        "How should the change be described?",
        "Nên mô tả biến động trên thế nào?",
      ),
      reasoning: [
        p(
          "Inflation slowed, but the average price level still rose.",
          "Lạm phát chậm lại, nhưng mặt bằng giá vẫn tăng.",
        ),
        p(
          "Prices fell because inflation was lower than last year.",
          "Giá giảm vì lạm phát thấp hơn năm trước.",
        ),
        p(
          "The price index returned to 100 because the rate fell.",
          "Chỉ số giá quay về 100 vì tỷ lệ lạm phát giảm.",
        ),
      ],
    };
  },
  open: (seed) => {
    const debt = 20 + 2 * seed,
      invoice = 10 + seed,
      old = 24000,
      next = 25000;
    return {
      data: p(
        `A company owes ${debt} thousand USD and receives ${invoice} thousand USD on the same date. It is unhedged. The quote moves from ${old} to ${next} VND per USD. Express the change in the company's net amount it must pay in local currency.`,
        `Một doanh nghiệp phải trả ${debt} nghìn USD và sẽ thu ${invoice} nghìn USD cùng ngày, không phòng ngừa tỷ giá. Tỷ giá chuyển từ ${old} lên ${next} đồng/USD. Tính thay đổi của số tiền ròng doanh nghiệp phải chi bằng VND.`,
      ),
      ask: p(
        "By how much does the net local-currency payment rise?",
        "Số tiền ròng phải chi bằng VND tăng bao nhiêu?",
      ),
      unit: p("million VND", "triệu đồng"),
      right: debt - invoice,
      wrong: [debt, debt + invoice],
      why: p(
        "Why does the USD receipt matter for this comparison?",
        "Vì sao khoản thu USD ảnh hưởng đến so sánh này?",
      ),
      reasoning: [
        p(
          "It offsets part of the USD liability; apply the exchange-rate change to the net exposure.",
          "Khoản thu bù một phần nghĩa vụ trả USD; áp biến động tỷ giá cho phần ngoại tệ còn thiếu.",
        ),
        p(
          "Any USD revenue makes the company profit when VND depreciates, regardless of its debt.",
          "Chỉ cần có doanh thu USD thì luôn được lợi khi VND mất giá, bất kể nợ bao nhiêu.",
        ),
        p(
          "The quote rose, so USD became cheaper in VND.",
          "Tỷ giá niêm yết tăng nên một USD mua được bằng ít VND hơn.",
        ),
      ],
    };
  },
} satisfies Record<MacroChapterKey, (seed: number) => Item>;
