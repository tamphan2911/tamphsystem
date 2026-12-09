import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { crisisCase } from "./crisis-model";
import { t } from "./model";
import type { Card, Case } from "./review";

const numberEn = new Intl.NumberFormat("en", {
  maximumFractionDigits: 2,
  useGrouping: false,
});
const numberVi = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 2,
  useGrouping: false,
});
const n = (value: number): Bilingual =>
  t(numberEn.format(value), numberVi.format(value));
const val = ([en, vi]: Bilingual, amount: number) =>
  t(`${en}: ${n(amount)[0]}`, `${vi}: ${n(amount)[1]}`);
const single = (prompt: Bilingual, answer: number, ...wrong: number[]) => ({
  prompt,
  correct: [n(answer)],
  wrong: wrong.map(n),
});
const dual = (
  prompt: Bilingual,
  label: Bilingual,
  answer: number,
  alternative: number,
  right: Bilingual,
  wrong: Bilingual,
) => ({
  prompt: t(
    prompt[0] + " Select two statements.",
    prompt[1] + " Chọn hai nhận định đúng.",
  ),
  correct: [val(label, answer), right],
  wrong: [val(label, alternative), wrong],
});
const card = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const shortfall = t("Remaining funding shortage", "Phần vốn còn thiếu");
const endEquity = t("Final equity", "Vốn chủ cuối cùng");
const sales = t("Book value sold", "Giá trị sổ sách đã bán");
const privatePayment = t(
  "Cash received by the private bank",
  "Tiền ngân hàng tư nhân nhận",
);
const base = {
  collateral: 100,
  haircut: 0.35,
  maturingFunding: 80,
  cash: 5,
  salePrice: 0.75,
  equity: 8,
};

export const crisisReview = {
  easy: [
    (i) => {
      const asset = 100 + 10 * i;
      return single(
        t(
          `A lender applies a 30% haircut to collateral worth ${asset}. What is the maximum loan?`,
          `Bên cho vay áp tỷ lệ khấu trừ 30% với tài sản thế chấp trị giá ${asset}. Trần vay bằng bao nhiêu?`,
        ),
        0.7 * asset,
        0.3 * asset,
        asset,
        1.3 * asset,
      );
    },
    (i) => {
      const old = 80 + 3 * i;
      return single(
        t(
          `Debt of ${old} is due. The private bank renews 60 and the borrower has cash of 8. What remaining cash shortage must it cover?`,
          `Khoản nợ ${old} đến hạn. Ngân hàng tư nhân gia hạn 60 và bên vay có sẵn 8 tiền mặt. Còn thiếu bao nhiêu?`,
        ),
        old - 68,
        old - 60,
        old - 52,
        old - 8,
      );
    },
    (i) => {
      const wanted = 9 + 3 * i;
      return single(
        t(
          `A dealer needs ${wanted} cash and can sell assets at 0.75 in cash per unit of book value. How much book value must it sell?`,
          `Công ty cần ${wanted} tiền mặt và bán được 0,75 trên mỗi đơn vị giá trị sổ sách. Phải bán bao nhiêu giá trị sổ sách?`,
        ),
        wanted / 0.75,
        wanted,
        0.75 * wanted,
        2 * wanted,
      );
    },
    (i) => {
      const e = 10 + 2 * i;
      return single(
        t(
          `Equity is ${e}. An existing asset is marked down by 4 with liabilities unchanged. What is equity after the entry?`,
          `Vốn chủ ban đầu là ${e}. Một tài sản hiện có bị ghi giảm 4, nợ phải trả không đổi. Vốn chủ sau bút toán bằng bao nhiêu?`,
        ),
        e - 4,
        e + 4,
        e,
        e - 8,
      );
    },
  ] satisfies Case[],
  medium: [
    (i) => {
      const mature = 80 + i;
      return dual(
        t(
          `Collateral is still worth 100, but its haircut rises from 20% to 35%. Debt of ${mature} is due and the dealer has 5 cash. No asset value has yet changed.`,
          `Tài sản thế chấp vẫn trị giá 100, nhưng tỷ lệ khấu trừ từ 20% lên 35%. Nợ đến hạn ${mature}, công ty có 5 tiền mặt. Giá tài sản chưa đổi.`,
        ),
        shortfall,
        mature - 70,
        mature - 65,
        t(
          "The haircut tightens financing without directly writing down an asset.",
          "Tỷ lệ khấu trừ làm điều kiện vay chặt hơn, không trực tiếp ghi giảm giá tài sản.",
        ),
        t(
          "The lender's change directly subtracts 15 from the borrower's equity.",
          "Điều kiện của bên cho vay trực tiếp làm vốn chủ bên vay giảm 15.",
        ),
      );
    },
    (i) => {
      const wanted = 6 + 3 * i;
      return dual(
        t(
          `The funding gap is ${wanted}. Unpledged assets can be sold for 0.75 in cash per unit of book value. They are sufficient to pay the entire gap.`,
          `Khoản thiếu là ${wanted}. Tài sản chưa cầm cố bán được 0,75 tiền trên mỗi đơn vị giá trị sổ sách. Lượng tài sản đủ để bù toàn bộ phần thiếu.`,
        ),
        sales,
        wanted / 0.75,
        wanted,
        t(
          "The carrying value sold exceeds its cash proceeds, so the dealer realizes a loss.",
          "Giá trị ghi sổ đã bán cao hơn tiền thu, nên công ty ghi nhận lỗ.",
        ),
        t(
          "The full sale proceeds are a new capital contribution.",
          "Toàn bộ tiền thu là vốn chủ mới được góp.",
        ),
      );
    },
    (i) => {
      const rollover = 55 + 3 * i;
      return dual(
        t(
          `A private bank's loan asset of 80 matures. It renews ${rollover} and receives the remaining principal in cash at carrying value. Ignore interest.`,
          `Tài sản cho vay 80 của ngân hàng tư nhân đáo hạn. Ngân hàng gia hạn ${rollover}, nhận phần gốc còn lại bằng đúng giá trị sổ sách. Bỏ qua lãi.`,
        ),
        privatePayment,
        80 - rollover,
        rollover,
        t(
          "The bank exchanges part of its loan asset for settlement cash without recognizing a gain.",
          "Ngân hàng đổi một phần tài sản cho vay lấy tiền thanh toán, không ghi thêm lãi.",
        ),
        t(
          "The settlement directly increases bank equity by the cash it receives.",
          "Quyết toán làm vốn chủ ngân hàng tăng đúng số tiền nhận.",
        ),
      );
    },
    (i) => {
      const inj = 5 + i;
      return dual(
        t(
          `A firm with equity of 7 receives a new cash equity contribution of ${inj}, then uses exactly that much cash to repay debt at carrying value. No assets are sold.`,
          `Doanh nghiệp có vốn chủ 7 được góp thêm ${inj} bằng tiền mặt, rồi dùng đúng số đó trả nợ theo giá trị sổ sách. Không bán tài sản.`,
        ),
        endEquity,
        7 + inj,
        7,
        t(
          "The repayment uses the extra cash but does not undo the increase in equity.",
          "Trả nợ dùng hết tiền góp thêm nhưng không xóa mức tăng vốn chủ.",
        ),
        t(
          "The contribution functions like a secured loan and creates a matched liability.",
          "Vốn góp giống khoản vay bảo đảm và tạo nợ phải trả tương ứng.",
        ),
      );
    },
  ] satisfies Case[],
  hard: [
    (i) => {
      const after = 88 + i;
      const result = crisisCase({
        ...base,
        collateral: after,
        equity: 8 - (100 - after),
      });
      return dual(
        t(
          `Collateral falls from 100 to ${after} and starts this worksheet at the lower marked value. Equity already includes that loss. At a 35% haircut, 80 is due and 5 cash is available. Before any support or asset sale, calculate the shortage; round to two decimals.`,
          `Tài sản thế chấp giảm từ 100 xuống ${after} và bảng bắt đầu từ giá trị mới. Vốn chủ đã tính khoản lỗ đó. Với tỷ lệ khấu trừ 35%, nợ đến hạn 80 và tiền sẵn 5, tính phần còn thiếu trước hỗ trợ hay bán tài sản; làm tròn đến hai chữ số.`,
        ),
        shortfall,
        result.fundingGap,
        75 - 0.8 * after,
        t(
          "Do not charge the earlier mark-down to opening equity again.",
          "Không trừ thêm khoản lỗ đã ghi vào vốn chủ ban đầu.",
        ),
        t(
          "The haircut must be booked as a second asset loss before determining funding.",
          "Phải ghi tỷ lệ khấu trừ thành khoản lỗ tài sản thứ hai rồi mới tính nguồn vay.",
        ),
      );
    },
    (i) => {
      const loan = 1 + i;
      const result = crisisCase(base, loan);
      return dual(
        t(
          `A dealer has an initial cash shortage of 10 and equity of 8. An official loan covers ${loan}. The rest must be raised by selling unpledged assets at 0.75 per unit of book value. Round equity to two decimals.`,
          `Công ty thiếu 10 tiền mặt, vốn chủ 8. Khoản vay chính thức bù ${loan}. Phần còn lại phải bán tài sản chưa cầm cố ở giá 0,75 cho mỗi đơn vị sổ sách. Làm tròn vốn chủ đến hai chữ số.`,
        ),
        endEquity,
        result.endingEquity,
        8 + loan,
        t(
          "The remaining forced sale reduces equity; the loan itself does not raise equity.",
          "Phần bán bắt buộc còn lại làm giảm vốn chủ; khoản vay tự nó không tăng vốn chủ.",
        ),
        t(
          "An official loan automatically removes the sale discount from the remainder.",
          "Vay chính thức tự động xóa phần chiết giá khi bán tài sản để bù phần còn lại.",
        ),
      );
    },
    (i) => {
      const opening = -2 - i;
      const supported = 10;
      return dual(
        t(
          `Recognized asset losses leave equity at ${opening}. A cash shortfall of 10 is fully met by an official loan of ${supported}; no further losses occur. What do the completed entries establish?`,
          `Sau khi ghi lỗ tài sản, vốn chủ còn ${opening}. Vay chính thức ${supported} bù đủ phần thiếu tiền 10; không có khoản lỗ mới. Các bút toán cho phép kết luận gì?`,
        ),
        endEquity,
        opening,
        opening + supported,
        t(
          "Meeting a payment with borrowed cash is not the same as restoring solvency.",
          "Vay được tiền để trả đúng hạn không đồng nghĩa với khôi phục khả năng trang trải toàn bộ nợ.",
        ),
        t(
          "The reserve backstop raises equity because it adds a new cash asset.",
          "Vay dự phòng làm tăng vốn chủ vì có thêm tài sản tiền mặt.",
        ),
      );
    },
    (i) => {
      const e = 11 + i;
      return dual(
        t(
          `A dealer's forced sale is at 25% below book. A second bank carries a comparable position at 40 and has equity ${e}. Assume the same discount applies to the full position and the other bank marks it immediately without selling.`,
          `Công ty phải bán thấp hơn 25% giá sổ sách. Ngân hàng khác giữ vị thế tương tự ghi sổ 40 và có vốn chủ ${e}. Giả sử chiết giá áp dụng cho toàn bộ vị thế, ngân hàng ghi giảm ngay nhưng không bán.`,
        ),
        endEquity,
        e - 10,
        e - 40,
        t(
          "The second bank can recognize a loss without a cash payment.",
          "Ngân hàng thứ hai có thể ghi lỗ dù chưa chi tiền mặt.",
        ),
        t(
          "Without a sale, the second bank's equity cannot change under the stated accounting.",
          "Nếu không bán, vốn chủ ngân hàng thứ hai không thể đổi theo cách hạch toán đã nêu.",
        ),
      );
    },
  ] satisfies Case[],
  cards: [
    card(
      t(
        "Haircut rises with no change in the market price",
        "Tỷ lệ khấu trừ tăng dù giá thị trường không đổi",
      ),
      t(
        "The stated collateral can support less borrowing.",
        "Tài sản thế chấp đã nêu vay được ít hơn.",
      ),
    ),
    card(
      t(
        "Scarcely any cash is available at settlement even though equity is positive",
        "Còn vốn chủ dương nhưng gần như không có tiền ngày thanh toán",
      ),
      t(
        "This can be a liquidity problem without establishing insolvency.",
        "Có thể đang thiếu thanh khoản nhưng chưa thể kết luận mất khả năng trang trải nợ.",
      ),
    ),
    card(
      t(
        "The sale raises less cash than the asset's carrying value",
        "Tiền thu từ bán thấp hơn giá trị sổ sách tài sản",
      ),
      t(
        "The seller realizes a loss on disposal.",
        "Bên bán ghi khoản lỗ khi thanh lý.",
      ),
    ),
    card(
      t(
        "An official institution lends cash to the dealer",
        "Một tổ chức chính thức cấp khoản vay bằng tiền cho công ty",
      ),
      t(
        "Cash and borrowing liabilities increase by equal amounts before payment.",
        "Tiền và nợ vay tăng bằng nhau trước khi thanh toán.",
      ),
    ),
    card(
      t(
        "Investors pay cash for new shares",
        "Nhà đầu tư trả tiền mặt mua cổ phần mới",
      ),
      t(
        "Cash and equity increase together before payment.",
        "Tiền và vốn chủ cùng tăng trước khi thanh toán.",
      ),
    ),
    card(
      t(
        "A signed debt balance is due today but part is refinanced",
        "Khoản nợ đến hạn hôm nay nhưng có thể gia hạn một phần",
      ),
      t(
        "Only the part not rolled has to be paid out at settlement.",
        "Chỉ phần không gia hạn mới phải chi khi quyết toán.",
      ),
    ),
    card(
      t(
        "Recognized loss is already deducted from opening equity",
        "Khoản lỗ đã được trừ khi tính vốn chủ ban đầu",
      ),
      t(
        "Use the post-loss equity and do not deduct the same loss again.",
        "Dùng vốn chủ sau lỗ và không trừ cùng khoản lỗ lần nữa.",
      ),
    ),
  ],
  transfer: [
    card(
      t(
        "The private lender is paid 15 against an asset release of 15",
        "Bên cho vay tư nhân nhận 15 khi giảm 15 tài sản cho vay",
      ),
      t(
        "Settlement raises its cash and lowers loans without an equity change.",
        "Quyết toán làm tiền tăng và dư nợ giảm nhưng vốn chủ không đổi.",
      ),
    ),
    card(
      t(
        "A representative market sale lowers another institution's accounting valuation",
        "Giá bán đại diện làm giá trị ghi sổ của tổ chức khác giảm",
      ),
      t(
        "There may be a loss at the other institution even without an actual sale there.",
        "Tổ chức kia có thể ghi lỗ dù không trực tiếp bán tài sản.",
      ),
    ),
    card(
      t(
        "The dealer's cash shortage is resolved but equity remains below zero",
        "Khoản thiếu tiền đã được bù nhưng vốn chủ vẫn âm",
      ),
      t(
        "A temporary funding remedy has not repaired the balance-sheet insolvency.",
        "Hỗ trợ vốn tạm thời chưa xử lý việc tài sản không đủ bù nợ.",
      ),
    ),
    card(
      t(
        "A committed equity investor supplies the same cash as a backstop would",
        "Nhà đầu tư góp vốn bằng đúng số tiền khoản vay dự phòng có thể cấp",
      ),
      t(
        "Both can avert the modeled sale, but only the contribution directly increases equity.",
        "Cả hai có thể tránh bán tài sản trong mô hình, nhưng chỉ vốn góp trực tiếp làm tăng vốn chủ.",
      ),
    ),
    card(
      t(
        "One institution sells and the resulting market price causes creditors to tighten other loans",
        "Một tổ chức bán tài sản và giá mới khiến bên cho vay siết các khoản vay khác",
      ),
      t(
        "The response can amplify the initial funding shock across institutions.",
        "Phản ứng có thể khuếch đại cú sốc vốn ban đầu qua nhiều tổ chức.",
      ),
    ),
    card(
      t(
        "A dealer must raise 10 and can sell at half of book value",
        "Doanh nghiệp cần thu 10, chỉ bán được bằng nửa giá trị sổ sách",
      ),
      t(
        "It sells 20 of book value and recognizes a loss of 10.",
        "Doanh nghiệp bán lượng ghi sổ 20 và ghi lỗ 10.",
      ),
    ),
    card(
      t(
        "Collateral prices fall and haircuts rise simultaneously",
        "Giá tài sản thế chấp giảm cùng lúc tỷ lệ khấu trừ tăng",
      ),
      t(
        "Decompose the decline in lending capacity before using the already marked equity.",
        "Tách các nguyên nhân giảm khả năng vay trước khi dùng số vốn chủ đã ghi lỗ.",
      ),
    ),
  ],
};
