import {
  both,
  one,
  type ChoiceFamily,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

// Monetary inputs are in million VND. Use separate scenarios for each decision rule.
const money = (n: number) => t(`${n} million VND.`, `${n} triệu đồng.`);
const pct = (n: number) => t(`${n}%.`, `${String(n).replace(".", ",")}%.`);

export const fundingEasyCases: ChoiceFamily[] = [
  {
    key: "actual-receipt-after-a-withheld-fee",
    cases: [
      [54, 2],
      [75, 4],
      [95, 5],
      [120, 6],
      [160, 7],
    ].map(([gross, fee]) =>
      one(
        t(
          `A loan contract shows ${gross} million VND. The lender withholds a ${fee} million fee at disbursement. What receipt goes into the cash forecast?`,
          `Hợp đồng ghi vay ${gross} triệu đồng. Bên cho vay trừ trước ${fee} triệu phí khi giải ngân. Ghi bao nhiêu tiền vào dự báo tiền mặt tại mốc nhận vốn?`,
        ),
        money(gross! - fee!),
        money(gross!),
        money(gross! - 2 * fee!),
        money(gross! + fee!),
      ),
    ),
  },
  {
    key: "keep-restricted-funding-out-of-general-reserve",
    cases: [
      [25, 8],
      [36, 12],
      [44, 14],
      [52, 19],
      [68, 24],
    ].map(([cash, restricted]) =>
      one(
        t(
          `A venture receives ${cash} million VND from a program, of which ${restricted} million can only pay for approved equipment. How much of this receipt can go into the general payroll reserve?`,
          `Doanh nghiệp nhận ${cash} triệu đồng từ một chương trình, trong đó ${restricted} triệu chỉ được mua thiết bị đã duyệt. Bao nhiêu tiền vừa nhận có thể đưa vào dự phòng trả lương?`,
        ),
        money(cash! - restricted!),
        money(cash!),
        money(restricted!),
        money(cash! + restricted!),
      ),
    ),
  },
  {
    key: "find-the-first-timing-gap",
    cases: [
      [19, 5, 12],
      [23, 9, 13],
      [16, 4, 11],
      [28, 8, 17],
      [33, 10, 15],
    ].map(([later, now, floor]) =>
      one(
        t(
          `With this week's payments included and no new capital, the projected balance is ${now} million VND. Confirmed new capital of ${later} million arrives next week. How much must be brought forward to meet this week's ${floor} million reserve? Assume no other changes.`,
          `Đã tính các khoản chi trong tuần và chưa có vốn mới, số dư dự kiến là ${now} triệu đồng. Khoản vốn mới ${later} triệu đã xác nhận nhưng sang tuần mới về. Giả sử không còn thay đổi, cần chuyển về sớm bao nhiêu để đủ dự phòng ${floor} triệu tuần này?`,
        ),
        money(floor! - now!),
        money(floor!),
        money(later!),
        money(0),
      ),
    ),
  },
];

export const fundingMediumCases: ChoiceFamily[] = [
  {
    key: "recompute-the-stake-after-a-new-issue",
    cases: [
      [20, 25],
      [40, 25],
      [30, 40],
      [50, 20],
    ].map(([old, issued]) =>
      both(
        t(
          `An early investor held ${old}% before a primary issue and buys no new shares. The new investor will hold ${issued}% of the new total. Ignore option pools and conversions. Select the correct early investor stake and the correct combined stake of all pre-round holders.`,
          `Nhà đầu tư sớm nắm ${old}% trước khi phát hành và không mua thêm. Người mua mới sẽ nắm ${issued}% trên tổng mới. Bỏ qua quỹ quyền chọn và chuyển đổi. Chọn tỷ lệ còn lại của nhà đầu tư sớm và tổng tỷ lệ của toàn bộ người đã có cổ phần trước vòng này.`,
        ),
        pct((old! * (100 - issued!)) / 100),
        pct(100 - issued!),
        pct(old!),
        pct(100),
      ),
    ),
  },
  {
    key: "forecast-the-net-and-lifetime-cost",
    cases: [
      [56, 2, 20],
      [71, 3, 26],
      [89, 5, 33],
      [102, 6, 38],
    ].map(([gross, fee, payment]) =>
      both(
        t(
          `A ${gross} million VND loan has a ${fee} million fee withheld and three equal installments of ${payment} million. Select the net receipt and the undiscounted cost (total payments less net receipt).`,
          `Khoản vay ${gross} triệu đồng bị trừ trước ${fee} triệu phí và trả ba kỳ bằng nhau, mỗi kỳ ${payment} triệu. Chọn tiền thực nhận và chi phí bằng tiền chưa chiết khấu (tổng trả trừ tiền thực nhận).`,
        ),
        money(gross! - fee!),
        money(3 * payment! - gross! + fee!),
        money(gross!),
        money(3 * payment! - gross!),
      ),
    ),
  },
  {
    key: "label-money-and-observed-customer-events-separately",
    cases: [
      [15, 7, 3],
      [18, 8, 4],
      [22, 10, 6],
      [28, 13, 9],
    ].map(([invited, returned, paid]) =>
      both(
        t(
          `Of ${invited} clinics invited, ${returned} returned for a second demo and ${paid} paid a one-time setup charge. No account has reached renewal. Which two lines may appear under observed results in a pitch?`,
          `Trong ${invited} phòng khám được mời, ${returned} quay lại buổi trình diễn thứ hai và ${paid} trả phí cài đặt một lần. Chưa tài khoản nào đến kỳ gia hạn. Hai câu nào có thể đưa vào mục kết quả quan sát trong bài gọi vốn?`,
        ),
        t(
          `${returned} of ${invited} invited clinics attended a second demo.`,
          `${returned}/${invited} phòng khám được mời đã dự buổi trình diễn thứ hai.`,
        ),
        t(
          `${paid} one-time setup payments were recorded.`,
          `Đã ghi nhận ${paid} lượt trả phí cài đặt một lần.`,
        ),
        t(
          `${paid} subscription renewals were recorded.`,
          `Đã ghi nhận ${paid} lượt gia hạn thuê bao.`,
        ),
        t(
          `All ${invited} clinics became paying subscribers.`,
          `Cả ${invited} phòng khám đã thành khách thuê bao trả phí.`,
        ),
      ),
    ),
  },
  {
    key: "decide-whether-an-accepted-tranche-is-still-late",
    cases: [
      [8, 18, 12],
      [13, 31, 20],
      [14, 28, 22],
      [17, 35, 24],
    ].map(([before, receipt, floor]) =>
      both(
        t(
          `Just after a bill on Tuesday, a startup would have ${before} million VND of unrestricted cash. An accepted tranche of ${receipt} million will clear Friday. The reserve is ${floor} million every day and there are no other changes. Which two conclusions hold?`,
          `Ngay sau khi trả hóa đơn thứ Ba, doanh nghiệp sẽ còn ${before} triệu đồng dùng chung. Đợt giải ngân ${receipt} triệu đã qua nghiệm thu nhưng thứ Sáu mới về. Mỗi ngày phải giữ ${floor} triệu dự phòng, không có thu chi khác. Hai kết luận nào đúng?`,
        ),
        t(
          `Tuesday still needs ${floor! - before!} million VND in confirmed cash.`,
          `Thứ Ba vẫn thiếu ${floor! - before!} triệu đồng đã xác nhận.`,
        ),
        t(
          `Friday closes at ${before! + receipt!} million VND if there is no bridge.`,
          `Nếu không có khoản bù tạm thời, cuối thứ Sáu sẽ có ${before! + receipt!} triệu đồng.`,
        ),
        t(
          "Tuesday meets the reserve because the tranche is accepted.",
          "Thứ Ba đủ dự phòng vì đợt giải ngân đã qua nghiệm thu.",
        ),
        t(
          "The Friday receipt should be shown as available on Tuesday.",
          "Nên đưa tiền về thứ Sáu vào số dùng được từ thứ Ba.",
        ),
      ),
    ),
  },
];

export const fundingHardCases: ChoiceFamily[] = [
  {
    key: "choose-payout-under-different-preference-rules",
    cases: [
      [20, 100, 300],
      [25, 120, 360],
      [30, 150, 300],
      [40, 160, 300],
    ].map(([stake, pref, net]) =>
      both(
        t(
          `Net funds for shareholders are ${net} million VND. The only investor preference is ${pref} million and the as-converted stake is ${stake}%. Compare a non-participating preference with a preference that additionally receives ${stake}% of the remainder, without a cap. Select each investor payment with the correct label.`,
          `Còn ${net} triệu đồng để chia cho cổ đông. Khoản ưu tiên duy nhất của nhà đầu tư là ${pref} triệu và tỷ lệ nếu chuyển đổi là ${stake}%. So hai điều khoản: ưu tiên không chia thêm và ưu tiên rồi chia thêm ${stake}% phần còn lại, không có trần. Chọn số nhà đầu tư nhận và đúng tên điều khoản.`,
        ),
        t(
          `Non-participating: ${pref} million VND.`,
          `Không chia thêm: ${pref} triệu đồng.`,
        ),
        t(
          `Participating: ${pref! + ((net! - pref!) * stake!) / 100} million VND.`,
          `Có chia thêm: ${pref! + ((net! - pref!) * stake!) / 100} triệu đồng.`,
        ),
        t(
          `Non-participating: ${pref! + (net! * stake!) / 100} million VND.`,
          `Không chia thêm: ${pref! + (net! * stake!) / 100} triệu đồng.`,
        ),
        t(
          `Participating: only ${pref} million VND.`,
          `Có chia thêm: chỉ ${pref} triệu đồng.`,
        ),
      ),
    ),
  },
  {
    key: "choose-the-cash-fix-not-the-headline-offer",
    cases: [
      [11, 24, 19, 31, 7],
      [8, 20, 14, 29, 4],
      [7, 16, 12, 27, 8],
      [10, 21, 17, 36, 8],
    ].map(([before, floor, advance, later, fee]) =>
      both(
        t(
          `The lowest balance before week 3 is ${before} million VND; the floor is ${floor} million. Offer A is a ${advance} million loan that clears before the low, with a ${fee} million fee withheld; repayment starts after week 3. Offer B pays ${later} million in week 3 only if the pilot is accepted. Which two statements are correct about the earlier low?`,
          `Số dư thấp nhất trước tuần 3 là ${before} triệu đồng; phải giữ ${floor} triệu. A cho vay ${advance} triệu, tiền về trước mốc thấp nhất và bị trừ ${fee} triệu phí; bắt đầu trả sau tuần 3. B chỉ cấp ${later} triệu vào tuần 3 nếu đợt thử được nghiệm thu. Hai nhận định nào đúng về mốc thiếu trước tuần 3?`,
        ),
        t(
          `With A, cash at the low would be ${before! + advance! - fee!} million VND.`,
          `Với A, tại mốc thấp nhất còn ${before! + advance! - fee!} triệu đồng.`,
        ),
        t(
          `B needs a separate ${floor! - before!} million VND timing fix before week 3.`,
          `Với B, cần nguồn bù riêng ${floor! - before!} triệu đồng trước tuần 3.`,
        ),
        t(
          "A's upfront fee should be omitted from the net receipt.",
          "Khi tính tiền A thực nhận, bỏ qua phí trừ trước.",
        ),
        t(
          "B funds the earlier low because its headline exceeds the cash floor.",
          "B bù được mốc thiếu sớm vì tổng ghi trên đề nghị lớn hơn dự phòng.",
        ),
      ),
    ),
  },
  {
    key: "allocate-shares-with-a-fixed-size-round",
    cases: [
      [10, 300, 900],
      [20, 250, 800],
      [25, 160, 750],
      [30, 400, 700],
    ].map(([stake, issue, founders]) =>
      both(
        t(
          `Founders have ${founders} thousand shares and the first investor owns ${stake}% of the total one million shares. A second round will issue exactly ${issue} thousand shares. The first investor buys enough to preserve its stake. Select its purchase and the shares left for the newcomer, both in thousands.`,
          `Nhóm sáng lập có ${founders} nghìn cổ phần; nhà đầu tư đầu nắm ${stake}% trên tổng một triệu cổ phần. Vòng hai phát hành đúng ${issue} nghìn cổ phần. Nhà đầu tư đầu mua đủ để giữ tỷ lệ. Chọn lượng người đầu mua và số còn lại cho người mới, đều tính bằng nghìn cổ phần.`,
        ),
        t(
          `First investor: ${(stake! * issue!) / 100} thousand.`,
          `Nhà đầu tư đầu: ${(stake! * issue!) / 100} nghìn.`,
        ),
        t(
          `Newcomer: ${((100 - stake!) * issue!) / 100} thousand.`,
          `Người mới: ${((100 - stake!) * issue!) / 100} nghìn.`,
        ),
        t(
          `First investor: ${stake! * 10} thousand additional shares.`,
          `Nhà đầu tư đầu: mua thêm ${stake! * 10} nghìn.`,
        ),
        t(
          `Newcomer: all ${issue} thousand.`,
          `Người mới: mua toàn bộ ${issue} nghìn.`,
        ),
      ),
    ),
  },
  {
    key: "map-two-separate-approval-gates",
    cases: [
      [300, 360, 4],
      [200, 240, 3],
      [350, 400, 5],
      [450, 510, 4],
    ].map(([limit, borrowing, votes]) =>
      both(
        t(
          `A fictional agreement requires at least three of five directors to approve borrowing and the investor's separate consent for loans over ${limit} million VND. A proposed loan of ${borrowing} million gets ${votes} yes votes, including the investor's appointee. No other consent has been given. Which two checks are correct?`,
          `Thỏa thuận giả định quy định khoản vay cần ít nhất ba trong năm thành viên hội đồng đồng ý. Nếu vay trên ${limit} triệu đồng thì nhà đầu tư phải chấp thuận riêng. Đề nghị vay ${borrowing} triệu được ${votes} phiếu thuận, có cả người do nhà đầu tư chỉ định. Chưa có chấp thuận riêng. Hai kết quả kiểm tra nào đúng?`,
        ),
        t("The board vote passes.", "Đạt điều kiện biểu quyết của hội đồng."),
        t(
          "Separate investor consent is still needed.",
          "Vẫn cần nhà đầu tư chấp thuận riêng.",
        ),
        t(
          "The appointee's board vote satisfies both gates.",
          "Phiếu của người do nhà đầu tư chỉ định đáp ứng cả hai điều kiện.",
        ),
        t(
          "The loan is below the separate consent threshold.",
          "Khoản vay nằm dưới ngưỡng cần chấp thuận riêng.",
        ),
      ),
    ),
  },
];
