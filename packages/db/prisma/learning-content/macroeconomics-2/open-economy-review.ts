import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  floatingSpot,
  fxDemand,
  impliedDomesticReturn,
  impliesSpot,
} from "./open-economy-model";
import { t } from "./model";
import type { Card, Case } from "./review";

const fmt = [
  new Intl.NumberFormat("en", { maximumFractionDigits: 4, useGrouping: false }),
  new Intl.NumberFormat("vi-VN", {
    maximumFractionDigits: 4,
    useGrouping: false,
  }),
];
const n = (value: number) => t(fmt[0]!.format(value), fmt[1]!.format(value));
const val = ([en, vi]: Bilingual, value: number) =>
  t(`${en}: ${n(value)[0]}`, `${vi}: ${n(value)[1]}`);
const choose = (prompt: Bilingual, answer: number, ...wrong: number[]) => ({
  prompt,
  correct: [n(answer)],
  wrong: wrong.map(n),
});
const two = (
  prompt: Bilingual,
  label: Bilingual,
  answer: number,
  bad: number,
  reason: Bilingual,
  wrong: Bilingual,
) => ({
  prompt: t(
    prompt[0] + " Select two statements.",
    prompt[1] + " Chọn hai nhận định đúng.",
  ),
  correct: [val(label, answer), reason],
  wrong: [val(label, bad), wrong],
});
const c = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const spot = t("New E (thousand VND/USD)", "E mới (nghìn VND/USD)");
const ratio = t(
  "Domestic-currency expected return (%)",
  "Lợi tức kỳ vọng quy ra nội tệ (%)",
);
const reserves = t(
  "Official reserves after the first period",
  "Dự trữ chính thức cuối kỳ đầu",
);

const easy: Case[] = [
  (i) => {
    const quote = 22 + i;
    return choose(
      t(
        `E is ${quote} thousand VND per USD. What is the domestic cost, in million VND, of an unhedged invoice for 4,000 USD at this settlement spot?`,
        `E bằng ${quote} nghìn VND/USD. Hóa đơn 4.000 USD chưa phòng ngừa tỷ giá tốn bao nhiêu triệu đồng nếu thanh toán tại mức này?`,
      ),
      4 * quote,
      quote,
      0.004 * quote,
      8 * quote,
    );
  },
  (i) => {
    const quote = 26 + i;
    return choose(
      t(
        `The quote is thousands of VND per USD. E rises from 25 to ${quote}. What is its percentage increase?`,
        `Tỷ giá yết theo nghìn VND/USD. E tăng từ 25 lên ${quote}. Tỷ giá tăng bao nhiêu phần trăm?`,
      ),
      4 * (quote - 25),
      quote - 25,
      -4 * (quote - 25),
      (100 * quote) / 25,
    );
  },
  (i) => {
    const foreign = 3 + i;
    return choose(
      t(
        `The spot and the expected spot in one year both equal 25. The foreign asset pays ${foreign}% in one year. Ignore fees and premia. What is the expected return in domestic currency (%)?`,
        `Tỷ giá giao ngay và tỷ giá kỳ vọng sau một năm cùng bằng 25. Tài sản nước ngoài trả ${foreign}% sau một năm. Bỏ qua phí và phần bù. Lợi tức kỳ vọng theo nội tệ là bao nhiêu phần trăm?`,
      ),
      foreign,
      0,
      2 * foreign,
      -foreign,
    );
  },
  (i) => {
    const change = 2 + 2 * i;
    return choose(
      t(
        `A central bank starts with 32 reserve units and sells ${change} to supply excess demand at its peg. No other reserve flows occur. What remains?`,
        `Ngân hàng trung ương có 32 đơn vị dự trữ rồi bán ${change} để đáp ứng cầu dư tại mức neo. Không có dòng dự trữ khác. Còn bao nhiêu?`,
      ),
      32 - change,
      32 + change,
      32,
      change,
    );
  },
];

const medium: Case[] = [
  (i) => {
    const e = 26 + i;
    return two(
      t(
        `An unhedged importer owes 2,000 USD. The settlement quote moves from 25 to ${e} thousand VND/USD. Compare the new invoice cost and exchange-rate direction.`,
        `Nhà nhập khẩu chưa phòng ngừa tỷ giá phải trả 2.000 USD. Tỷ giá thanh toán tăng từ 25 lên ${e} nghìn VND/USD. Xác định số tiền mới và chiều biến động tỷ giá.`,
      ),
      t("New invoice cost (million VND)", "Số tiền mới (triệu VND)"),
      2 * e,
      50,
      t(
        "The dong depreciates under this quote.",
        "VND mất giá theo cách yết này.",
      ),
      t(
        "The overall price index must rise in exactly the same proportion as the quote.",
        "Chỉ số giá chung nhất thiết tăng đúng cùng tỷ lệ với tỷ giá.",
      ),
    );
  },
  (i) => {
    const r = 0.03 + 0.01 * i;
    return two(
      t(
        `Today E is 25 and next year's expected E is 25.5. The foreign annual rate is ${n(100 * r)[0]}%. Ignore fees and risk premia. Use gross returns before subtracting one.`,
        `E hôm nay bằng 25, E kỳ vọng năm sau bằng 25,5. Lãi suất nước ngoài là ${n(100 * r)[1]}%/năm. Bỏ qua phí và phần bù rủi ro. Dùng hệ số sinh lời gộp rồi mới trừ một.`,
      ),
      ratio,
      100 * impliedDomesticReturn(25, 25.5, r),
      100 * r + 2,
      t(
        "The realized domestic return can differ if the settlement spot is not the expected rate.",
        "Lợi tức nội tệ thực nhận có thể khác nếu tỷ giá thanh toán không đúng kỳ vọng.",
      ),
      t(
        "The return is guaranteed once the foreign interest rate is known.",
        "Chỉ cần biết lãi suất nước ngoài thì lợi tức theo nội tệ đã chắc chắn.",
      ),
    );
  },
  (i) => {
    const foreign = 4 + 0.25 * i;
    return two(
      t(
        `Starting at reserves of 22, defend a peg of 25 with a domestic rate of 3%. The foreign rate is ${n(foreign)[0]}%. For this period assume D = 8 × (foreign minus domestic rate), with rates entered in percentage points, and no reserve floor binds yet.`,
        `Bắt đầu với dự trữ 22, giữ mức neo 25 và lãi suất trong nước 3%. Lãi suất nước ngoài là ${n(foreign)[1]}%. Kỳ này giả sử D = 8 × (lãi suất nước ngoài trừ trong nước), dùng số điểm phần trăm, và chưa vướng sàn dự trữ.`,
      ),
      reserves,
      22 - fxDemand(25, 3, foreign),
      22 + fxDemand(25, 3, foreign),
      t(
        "The central bank sells foreign reserves to supply the positive excess demand.",
        "Ngân hàng trung ương bán dự trữ ngoại tệ để đáp ứng phần cầu dư dương.",
      ),
      t(
        "The central bank must buy foreign currency because the foreign rate is higher.",
        "Ngân hàng trung ương phải mua ngoại tệ vì lãi suất nước ngoài cao hơn.",
      ),
    );
  },
  (i) => {
    const foreign = 4 + 0.5 * i;
    return two(
      t(
        `A credible peg sets today's and expected settlement rates to 25. Capital is mobile, there is no risk premium, and the foreign one-year rate is ${n(foreign)[0]}%. Which domestic rate equalizes expected returns?`,
        `Mức neo đáng tin giữ tỷ giá hôm nay và tỷ giá thanh toán kỳ vọng cùng ở 25. Vốn dễ dịch chuyển, không có phần bù rủi ro và lãi suất nước ngoài một năm là ${n(foreign)[1]}%. Lãi suất trong nước nào làm lợi tức kỳ vọng bằng nhau?`,
      ),
      t("Domestic one-year rate (%)", "Lãi suất trong nước một năm (%)"),
      foreign,
      0,
      t(
        "With no expected depreciation, the currency conversion does not add an expected return differential.",
        "Không có mất giá kỳ vọng nên quy đổi tiền tệ không tạo thêm chênh lệch lợi tức kỳ vọng.",
      ),
      t(
        "Fixing the quote makes the domestic rate independent of the foreign rate in this benchmark.",
        "Neo tỷ giá khiến lãi suất trong nước độc lập với nước ngoài trong mô hình này.",
      ),
    );
  },
];

const hard: Case[] = [
  (i) => {
    const rate = 0.04 + i * 0.01;
    return two(
      t(
        `Before the shock, both rates are 3%, and spot and expected spot are 25. The foreign rate rises to ${n(rate * 100)[0]}%, the domestic rate stays 3%, and expected spot remains 25. Use the exact no-premium parity benchmark during a float; round the new spot to two decimals.`,
        `Trước cú sốc, hai lãi suất đều 3%, tỷ giá giao ngay và kỳ vọng đều 25. Lãi suất nước ngoài lên ${n(rate * 100)[1]}%, trong nước giữ 3% và tỷ giá kỳ vọng vẫn 25. Dùng điều kiện ngang bằng đầy đủ không phần bù khi thả nổi; làm tròn tỷ giá mới đến hai chữ số.`,
      ),
      spot,
      Number(impliesSpot(25, rate, 0.03).toFixed(2)),
      25,
      t(
        "The spot adjusts immediately under the fixed-expectations assumption.",
        "Tỷ giá giao ngay điều chỉnh ngay theo giả định kỳ vọng giữ nguyên.",
      ),
      t(
        "The direction is a guaranteed forecast even if expectations change.",
        "Chiều biến động vẫn là dự báo chắc chắn dù kỳ vọng thay đổi.",
      ),
    );
  },
  (i) => {
    const floor = 5 + i;
    const maxSale = 24 - floor;
    return two(
      t(
        `Initial reserves are 24 and the floor is ${floor}. At the peg, sales of 12 each period would meet all private excess demand for two periods. No other flows occur. How much of period 2 demand is unmet if the floor is respected?`,
        `Dự trữ ban đầu là 24, mức sàn ${floor}. Tại mức neo, phải bán 12 mỗi kỳ trong hai kỳ để đáp ứng hết cầu dư. Không có dòng khác. Nếu giữ sàn, kỳ 2 còn bao nhiêu cầu chưa đáp ứng?`,
      ),
      t(
        "Unmet reserve units in period 2",
        "Đơn vị cầu chưa đáp ứng trong kỳ 2",
      ),
      24 - maxSale,
      0,
      t(
        "The floor and full defense need another adjustment to be jointly feasible.",
        "Cần điều chỉnh thêm mới có thể vừa giữ sàn vừa bảo vệ mức neo đầy đủ.",
      ),
      t(
        "The worksheet identifies exactly where the exchange rate will settle after the deficit.",
        "Bảng xác định chính xác tỷ giá sẽ về mức nào sau khi thiếu dự trữ.",
      ),
    );
  },
  (i) => {
    const domestic = 3 + 0.25 * i;
    const e = floatingSpot(domestic, 5);
    return two(
      t(
        `In the toy market, D = 8 × (5 − i) − 4 × (E − 25). The domestic rate is ${n(domestic)[0]}% and the exchange rate floats with no intervention. Solve D = 0.`,
        `Trong thị trường giả định, D = 8 × (5 − i) − 4 × (E − 25). Lãi suất trong nước là ${n(domestic)[1]}%, tỷ giá thả nổi và không can thiệp. Giải D = 0.`,
      ),
      spot,
      e,
      25 + 5 - domestic,
      t(
        "The quote, rather than official reserves, absorbs the excess demand in this model.",
        "Trong mô hình, tỷ giá điều chỉnh để hấp thụ cầu dư chứ không dùng dự trữ chính thức.",
      ),
      t(
        "These coefficients come directly from the exact parity relation.",
        "Các hệ số này lấy trực tiếp từ công thức ngang bằng đầy đủ.",
      ),
    );
  },
  (i) => {
    const pp = 2 + i;
    return two(
      t(
        `The current peg is 25 and investors expect E to rise by ${pp}% in one year. The foreign one-year rate is 4%, with no separate premium. What domestic return equalizes expected returns exactly?`,
        `Mức neo hiện tại là 25, nhà đầu tư kỳ vọng E tăng ${pp}% sau một năm. Lãi suất nước ngoài một năm là 4%, không có phần bù riêng. Lợi tức nội tệ nào cân bằng lợi tức kỳ vọng theo công thức đầy đủ?`,
      ),
      t("Required domestic rate (%)", "Lãi suất trong nước cần có (%)"),
      4 + pp + 0.04 * pp,
      4,
      t(
        "Today's fixed spot does not imply zero expected depreciation when credibility is imperfect.",
        "Tỷ giá hôm nay cố định không có nghĩa mất giá kỳ vọng bằng 0 khi mức neo chưa hoàn toàn đáng tin.",
      ),
      t(
        "Once the current spot is fixed, the expected future quote is irrelevant.",
        "Khi tỷ giá hôm nay đã neo, tỷ giá tương lai kỳ vọng không còn liên quan.",
      ),
    );
  },
];

export const openEconomyReview = {
  easy,
  medium,
  hard,
  cards: [
    c(
      t(
        "E rises under a domestic-currency-per-foreign-unit quote",
        "E tăng khi yết nội tệ trên một đơn vị ngoại tệ",
      ),
      t(
        "The domestic currency depreciates nominally.",
        "Nội tệ mất giá danh nghĩa.",
      ),
    ),
    c(
      t(
        "The analyst multiplies the nominal quote by foreign prices and divides by domestic prices",
        "Nhà phân tích nhân tỷ giá danh nghĩa với giá nước ngoài rồi chia cho giá trong nước",
      ),
      t(
        "This is the relative price of the foreign basket under the stated convention.",
        "Đây là giá tương đối của giỏ hàng nước ngoài theo cách yết đã nêu.",
      ),
    ),
    c(
      t(
        "An investor leaves the maturity conversion rate unlocked",
        "Nhà đầu tư không khóa tỷ giá quy đổi ngày đáo hạn",
      ),
      t(
        "The realized domestic-currency return is exposed to the future spot.",
        "Lợi tức theo nội tệ thực nhận phụ thuộc vào tỷ giá giao ngay tương lai.",
      ),
    ),
    c(
      t(
        "The government credibly promises the same peg today and at maturity",
        "Chính phủ cam kết đáng tin cậy giữ cùng mức neo hôm nay và ngày đáo hạn",
      ),
      t(
        "Expected depreciation is zero under the simplified benchmark.",
        "Mất giá kỳ vọng bằng 0 theo mô hình đơn giản.",
      ),
    ),
    c(
      t(
        "At the peg, private demand for foreign currency exceeds private supply",
        "Tại mức neo, cầu ngoại tệ tư nhân vượt cung tư nhân",
      ),
      t(
        "Supplying the gap through intervention means selling foreign reserves.",
        "Nếu dùng can thiệp để bù phần thiếu, ngân hàng trung ương phải bán dự trữ ngoại tệ.",
      ),
    ),
    c(
      t(
        "Authorities allow the spot to respond without intervention",
        "Cơ quan điều hành để tỷ giá giao ngay tự điều chỉnh, không can thiệp",
      ),
      t(
        "The quote can adjust without an official reserve sale.",
        "Tỷ giá có thể điều chỉnh mà không cần bán dự trữ chính thức.",
      ),
    ),
    c(
      t(
        "A firm has a fixed USD invoice but records costs in VND",
        "Doanh nghiệp có hóa đơn USD cố định nhưng ghi chi phí bằng VND",
      ),
      t(
        "Convert the invoice at the applicable settlement quote and preserve the unit scale.",
        "Quy đổi hóa đơn theo tỷ giá thanh toán áp dụng và giữ đúng đơn vị.",
      ),
    ),
  ],
  transfer: [
    c(
      t(
        "The nominal quote rises 8%, foreign prices rise 2%, and domestic prices rise 10%",
        "Tỷ giá danh nghĩa tăng 8%, giá nước ngoài tăng 2%, giá trong nước tăng 10%",
      ),
      t(
        "Relative prices move much less than the nominal quote in this example.",
        "Trong ví dụ này, giá tương đối thay đổi ít hơn nhiều so với tỷ giá danh nghĩa.",
      ),
    ),
    c(
      t(
        "The foreign rate rises, the domestic rate is fixed, and the expected future quote does not move",
        "Lãi suất nước ngoài tăng, trong nước giữ nguyên và tỷ giá kỳ vọng tương lai không đổi",
      ),
      t(
        "Exact parity under a float calls for a higher domestic-per-foreign spot today.",
        "Với thả nổi, ngang bằng lãi suất cho tỷ giá giao ngay nội tệ trên ngoại tệ cao hơn hôm nay.",
      ),
    ),
    c(
      t(
        "The currently defended peg is 25, but the expected settlement quote is 25.5",
        "Hiện giữ mức neo 25 nhưng tỷ giá thanh toán kỳ vọng là 25,5",
      ),
      t(
        "A domestic rate equal to the foreign rate is insufficient for expected-return equality without a separate premium.",
        "Nếu không có phần bù riêng, lãi suất trong nước bằng nước ngoài chưa đủ để lợi tức kỳ vọng bằng nhau.",
      ),
    ),
    c(
      t(
        "Reserves reach their floor before the full foreign currency order can be supplied",
        "Dự trữ chạm sàn trước khi đáp ứng hết lệnh mua ngoại tệ",
      ),
      t(
        "The stated defense is infeasible, but the calculation alone does not select a new regime.",
        "Cách giữ neo đã nêu không khả thi, nhưng phép tính không tự chọn chế độ mới.",
      ),
    ),
    c(
      t(
        "The home rate matches the foreign rate at a credible peg in the exercise",
        "Lãi suất trong nước bằng nước ngoài tại mức neo đáng tin trong bài",
      ),
      t(
        "The modeled excess demand clears at the peg with no reserve sale, without implying no domestic cost.",
        "Cầu dư trong mô hình hết tại mức neo mà không cần bán dự trữ, nhưng chưa thể nói chi phí trong nước bằng 0.",
      ),
    ),
    c(
      t(
        "The worksheet and the exact return benchmark give different numerical spot moves",
        "Bảng cung cầu và phép so lợi tức đầy đủ cho mức biến động tỷ giá khác nhau",
      ),
      t(
        "They answer different model questions; use the equation specified for each case.",
        "Hai mô hình trả lời hai câu hỏi khác nhau; dùng đúng phương trình của từng trường hợp.",
      ),
    ),
    c(
      t(
        "A firm receives dollars but also pays for imported inputs in dollars",
        "Doanh nghiệp thu USD nhưng cũng trả đầu vào nhập khẩu bằng USD",
      ),
      t(
        "An exchange-rate change affects both sides; the receipt alone cannot determine profit.",
        "Tỷ giá ảnh hưởng cả hai phía; chỉ nhìn khoản thu không đủ để kết luận về lợi nhuận.",
      ),
    ),
  ],
};
