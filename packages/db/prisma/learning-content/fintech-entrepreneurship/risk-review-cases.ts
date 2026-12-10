import {
  both,
  one,
  type ChoiceFamily,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

const ratio = (n: number, d: number) => t(`${n}/${d}.`, `${n}/${d}.`);
const millions = (n: number) => t(`${n} million VND.`, `${n} triệu đồng.`);

export const riskEasyCases: ChoiceFamily[] = [
  {
    key: "use-the-correct-coverage-count",
    cases: [
      [24, 18, 3],
      [30, 23, 4],
      [50, 35, 7],
      [20, 16, 2],
      [32, 22, 5],
    ].map(([total, verified, late]) =>
      one(
        t(
          `There are ${total} loans eligible for day-30 measurement and ${verified} have verified payment statuses. ${late} of those are late. Which fraction measures data coverage?`,
          `Có ${total} khoản đủ tuổi để đo tại ngày thứ 30. Đã xác minh trạng thái trả nợ của ${verified} khoản, trong đó ${late} khoản chậm. Phân số nào cho biết tỷ lệ có dữ liệu?`,
        ),
        ratio(verified!, total!),
        ratio(late!, verified!),
        ratio(late!, total!),
        ratio(total! - verified!, total!),
      ),
    ),
  },
  {
    key: "identify-outstanding-overdue-cash",
    cases: [
      [9, 2, 35],
      [5, 1, 24],
      [12, 3, 60],
      [6, 2, 44],
      [16, 5, 70],
    ].map(([due, applied, balance]) =>
      one(
        t(
          `The oldest and only due installment is ${due} million VND. ${applied} million has been verified and applied to it. Total outstanding principal now stands at ${balance} million. What cash remains overdue?`,
          `Kỳ trả duy nhất đã đến hạn là ${due} triệu đồng. Đã xác minh và phân bổ ${applied} triệu vào kỳ đó. Dư nợ gốc hiện là ${balance} triệu. Số tiền thực sự còn quá hạn là bao nhiêu?`,
        ),
        millions(due! - applied!),
        millions(due!),
        millions(balance!),
        millions(applied!),
      ),
    ),
  },
  {
    key: "keep-a-warning-separate-from-a-contractual-outcome",
    cases: [
      t(
        "A permitted statement shows slower settlement, but the loan's due date has not arrived.",
        "Bảng kê được phép sử dụng cho thấy tiền về chậm hơn, nhưng khoản vay chưa tới hạn.",
      ),
      t(
        "A merchant has submitted a deferral request before the due date, and it has not been reviewed.",
        "Khách xin dời hạn trả trước ngày đến hạn; chưa ai rà yêu cầu.",
      ),
      t(
        "A new file from the payment provider is missing today. The installment is due next week.",
        "Hôm nay chưa nhận được tệp mới của nhà cung cấp thanh toán. Kỳ trả đến hạn vào tuần sau.",
      ),
      t(
        "The merchant reports closing one location. The account has no overdue payments.",
        "Khách báo đã đóng một điểm bán. Khoản vay không có kỳ nào quá hạn.",
      ),
      t(
        "Subject to an approved review, the bank says a payout may be delayed. The next installment is still three days away.",
        "Trong đợt rà soát đã duyệt, ngân hàng báo tiền có thể về chậm. Còn ba ngày mới đến kỳ trả tiếp theo.",
      ),
    ].map((event) =>
      one(
        t(
          `${event[0]} Which entry is supported now?`,
          `${event[1]} Hiện đủ căn cứ để ghi gì?`,
        ),
        t(
          "A follow-up item; there is no confirmed missed payment in this record.",
          "Một việc cần theo dõi; hồ sơ này chưa xác nhận có khoản trả chậm.",
        ),
        t(
          "A confirmed default triggered immediately by the report.",
          "Đã vỡ nợ ngay khi có thông tin này.",
        ),
        t(
          "A new contractual payment date set by the analyst.",
          "Ngày trả nợ mới do nhân viên phân tích tự đặt.",
        ),
        t(
          "Proof that all future installments will be paid on time.",
          "Bằng chứng các kỳ sau đều sẽ trả đúng hạn.",
        ),
      ),
    ),
  },
];

export const riskMediumCases: ChoiceFamily[] = [
  {
    key: "bound-the-late-rate-on-the-original-roster",
    cases: [
      [25, 20, 3],
      [40, 35, 4],
      [30, 21, 5],
      [60, 45, 6],
    ].map(([total, known, late]) =>
      both(
        t(
          `At the cutoff, ${known} of ${total} eligible loans have verified status; ${late} of those are late. Select the lower and upper possible full-cohort late-rate bounds.`,
          `Tại mốc chốt, đã rõ ${known} trong ${total} khoản đủ tuổi; ${late} khoản trong số đã rõ trả chậm. Chọn cận dưới và cận trên của tỷ lệ chậm toàn nhóm.`,
        ),
        t(`Lower bound: ${late}/${total}.`, `Cận dưới: ${late}/${total}.`),
        t(
          `Upper bound: ${late! + total! - known!}/${total}.`,
          `Cận trên: ${late! + total! - known!}/${total}.`,
        ),
        t(`Lower bound: ${late}/${known}.`, `Cận dưới: ${late}/${known}.`),
        t(
          `Upper bound: ${total}/${total}, even though there are confirmed on-time cases.`,
          `Cận trên: ${total}/${total}, dù đã xác nhận một số khoản đúng hạn.`,
        ),
      ),
    ),
  },
  {
    key: "show-count-and-principal-rates-together",
    cases: [
      [20, 3, 125, 35, 5],
      [35, 4, 190, 42, 6],
      [30, 5, 240, 85, 11],
      [50, 8, 320, 110, 15],
    ].map(([total, late, principal, affected, overdue]) =>
      both(
        t(
          `All ${total} statuses are known. ${late} loans are late, with ${affected} million VND outstanding between them; of that amount ${overdue} million is past due. The full portfolio is ${principal} million. Select the count rate and the exposure-weighted rate tied to late loans.`,
          `Đã rõ trạng thái của cả ${total} khoản. Có ${late} khoản trả chậm với tổng dư nợ ${affected} triệu đồng, trong đó ${overdue} triệu thực sự đã quá hạn. Toàn danh mục là ${principal} triệu. Chọn tỷ lệ theo số khoản và tỷ lệ dư nợ nằm ở các khoản có quá hạn.`,
        ),
        t(`Count: ${late}/${total}.`, `Theo số khoản: ${late}/${total}.`),
        t(
          `Exposure: ${affected}/${principal}.`,
          `Theo dư nợ: ${affected}/${principal}.`,
        ),
        t(
          `Exposure: ${overdue}/${principal}.`,
          `Theo dư nợ: ${overdue}/${principal}.`,
        ),
        t(
          `Count: ${late}/${total! - late!}.`,
          `Theo số khoản: ${late}/${total! - late!}.`,
        ),
      ),
    ),
  },
  {
    key: "treat-confirmed-exits-as-a-separate-transition",
    cases: [
      [14, 6, 5, 3],
      [16, 8, 5, 3],
      [20, 9, 7, 4],
      [30, 13, 11, 6],
    ].map(([start, late, cured, closed]) =>
      both(
        t(
          `The starting roster has ${start} late loans. By the next cutoff, ${late} are still late, ${cured} are verified current after catching up and ${closed} were closed with no earlier evidence of cure. Which two statements preserve the original group and its transitions?`,
          `Danh sách đầu có ${start} khoản chậm trả. Tới mốc sau, ${late} khoản còn chậm, ${cured} đã trả bù và được xác minh không còn chậm, ${closed} đã đóng mà không có bằng chứng trả bù trước đó. Hai câu nào giữ đúng nhóm ban đầu và diễn biến?`,
        ),
        t(
          `The verified cure share is ${cured}/${start}.`,
          `Tỷ lệ xác nhận đã hết chậm là ${cured}/${start}.`,
        ),
        t(
          `Show ${closed} closures as a separate transition.`,
          `Ghi riêng ${closed} khoản đã đóng.`,
        ),
        t(
          `The verified cure share is ${cured! + closed!}/${start}.`,
          `Tỷ lệ xác nhận đã hết chậm là ${cured! + closed!}/${start}.`,
        ),
        t(
          `Remove closed loans retrospectively from the starting roster.`,
          `Xóa các khoản đã đóng khỏi danh sách đầu kỳ.`,
        ),
      ),
    ),
  },
  {
    key: "stress-linked-and-independent-exposures-separately",
    cases: [
      [50, 100, 6, 3],
      [60, 120, 7, 4],
      [120, 180, 9, 4],
      [80, 160, 8, 5],
    ].map(([linked, independent, linkedPercent, otherPercent]) =>
      both(
        t(
          `In a fictional annual stress scenario, linked exposure is ${linked} million VND and independent exposure is ${independent} million. Conditional loss per unit of exposure is modeled at ${linkedPercent}% and ${otherPercent}% respectively. Which two statements apply?`,
          `Trong kịch bản bất lợi giả định một năm, dư nợ nhóm phụ thuộc là ${linked} triệu đồng, nhóm độc lập ${independent} triệu. Mô hình tính tổn thất trên một đồng dư nợ trong kịch bản lần lượt là ${linkedPercent}% và ${otherPercent}%. Hai nhận định nào đúng?`,
        ),
        t(
          `Aggregate scenario loss is ${(linked! * linkedPercent! + independent! * otherPercent!) / 100} million VND.`,
          `Tổng tổn thất trong kịch bản là ${String((linked! * linkedPercent! + independent! * otherPercent!) / 100).replace(".", ",")} triệu đồng.`,
        ),
        t(
          "Use the corresponding rate on each group's own balance before adding.",
          "Nhân mỗi nhóm với tỷ lệ tương ứng rồi mới cộng.",
        ),
        t(
          "Use the linked group's rate for all loans simply because it is higher.",
          "Dùng tỷ lệ nhóm phụ thuộc cho mọi khoản vì tỷ lệ đó cao hơn.",
        ),
        t(
          "The aggregate is the maximum possible loss under every scenario.",
          "Tổng này là tổn thất tối đa trong mọi kịch bản.",
        ),
      ),
    ),
  },
];

export const riskHardCases: ChoiceFamily[] = [
  {
    key: "recheck-lateness-after-new-evidence",
    cases: [
      [20, 16, 3, 2],
      [30, 24, 4, 3],
      [40, 32, 5, 4],
      [50, 40, 7, 5],
    ].map(([total, known, late, added]) =>
      both(
        t(
          `A restart requires at least 90% verified coverage and no more than 20% of verified loans late. Initially ${known} of ${total} are verified, ${late} late. Exactly ${added} more are verified and all are late. Which two outcomes hold before any other gate is considered?`,
          `Muốn mở lại cần ít nhất 90% khoản đã rõ trạng thái, và trong số đã rõ không quá 20% trả chậm. Ban đầu đã rõ ${known}/${total}, trong đó ${late} chậm. Xác minh thêm đúng ${added} khoản và tất cả đều chậm. Chưa xét điều kiện khác, hai kết quả nào đúng?`,
        ),
        t(
          "Coverage reaches 90%, which passes the coverage gate.",
          "Độ phủ đạt 90%, đúng ngưỡng cho phép.",
        ),
        t(
          `Observed lateness is ${late! + added!}/${known! + added!}, above 20%, so keep new commitments paused.`,
          `Tỷ lệ chậm quan sát là ${late! + added!}/${known! + added!}, vượt 20%, nên vẫn dừng cam kết mới.`,
        ),
        t(
          "Reaching the coverage target clears the pause regardless of outcomes.",
          "Đủ độ phủ là gỡ dừng, bất kể kết quả trả nợ.",
        ),
        t(
          "Observed lateness remains unchanged because only data coverage changes.",
          "Tỷ lệ chậm quan sát không đổi vì chỉ thay đổi độ phủ.",
        ),
      ),
    ),
  },
  {
    key: "catch-a-new-breach-after-an-unrelated-repayment",
    cases: [
      [33, 100, 10, 35],
      [42, 120, 20, 38],
      [60, 180, 35, 40],
      [68, 200, 40, 39],
    ].map(([linked, before, repayment, cap]) =>
      both(
        t(
          `A linked group has ${linked} million VND exposure out of ${before} million. Its cap is ${cap}%. No linked balance changes, but a verified repayment of ${repayment} million outside the group arrives before sign-off. Which two statements are correct?`,
          `Nhóm phụ thuộc có dư nợ ${linked} triệu trên tổng ${before} triệu đồng; trần là ${cap}%. Dư nợ nhóm này không đổi, nhưng trước lúc ký duyệt, xác minh nhóm khác đã trả ${repayment} triệu. Hai nhận định nào đúng?`,
        ),
        t(
          `The new concentration fraction is ${linked}/${before! - repayment!}.`,
          `Tỷ trọng mới tính theo ${linked}/${before! - repayment!}.`,
        ),
        t(
          "The latest share breaches the cap; do not sign off on the earlier report.",
          "Tỷ trọng mới vượt trần; không ký duyệt dựa vào báo cáo cũ.",
        ),
        t(
          "Concentration stays unchanged since linked principal is unchanged.",
          "Tỷ trọng không đổi vì dư nợ nhóm phụ thuộc không đổi.",
        ),
        t(
          "Add the repayment to total exposure before computing the share.",
          "Cộng khoản đã trả vào tổng dư nợ rồi mới tính tỷ trọng.",
        ),
      ),
    ),
  },
  {
    key: "compare-cohort-rates-at-a-fixed-mix",
    cases: [
      [17, 1, 5, 7],
      [20, 2, 6, 12],
      [24, 1, 7, 8],
      [28, 2, 8, 12],
    ].map(([oldLinked, oldOther, newLinked, newOther]) =>
      both(
        t(
          `At day 30, report A has ${oldLinked}/80 late in the linked group and ${oldOther}/20 late in the other group. Report B has ${newLinked}/20 and ${newOther}/80 late respectively. All statuses are verified. Which two interpretations are supported?`,
          `Ở ngày thứ 30, A có ${oldLinked}/80 khoản chậm ở nhóm phụ thuộc, ${oldOther}/20 ở nhóm kia. B lần lượt là ${newLinked}/20 và ${newOther}/80. Tất cả đã rõ trạng thái. Hai cách diễn giải nào đúng?`,
        ),
        t(
          `The crude rate falls from ${oldLinked! + oldOther!}% to ${newLinked! + newOther!}%.`,
          `Tỷ lệ chung giảm từ ${oldLinked! + oldOther!}% xuống ${newLinked! + newOther!}%.`,
        ),
        t(
          "With the same 50/50 group weights, the rate rises because both subgroup rates increase.",
          "Nếu dùng cùng trọng số 50/50, tỷ lệ tăng vì cả hai tỷ lệ thành phần đều tăng.",
        ),
        t(
          "Both subgroup rates improve because the crude rate falls.",
          "Cả hai nhóm đều cải thiện vì tỷ lệ chung giảm.",
        ),
        t(
          "The crude change identifies the causal effect of the monitoring policy.",
          "Mức giảm chung xác định tác động nhân quả của chính sách theo dõi.",
        ),
      ),
    ),
  },
  {
    key: "treat-boundary-passes-and-restart-approval-separately",
    cases: [
      [20, 18, 3, 35, 100],
      [30, 27, 5, 70, 200],
      [40, 36, 7, 105, 300],
      [50, 45, 9, 140, 400],
    ].map(([total, known, late, linked, exposure]) =>
      both(
        t(
          `Verified status is available for ${known} of ${total} mature loans, with ${late} late. Linked exposure is ${linked} of ${exposure} million VND. Gates are at least 90% coverage, at most 20% observed late, and at most 35% linked exposure. The reviewer has not authorized restart. Which two statements hold?`,
          `Đã rõ trạng thái ${known}/${total} khoản đủ tuổi, có ${late} khoản chậm. Dư nợ nhóm phụ thuộc là ${linked}/${exposure} triệu đồng. Yêu cầu độ phủ ít nhất 90%, tỷ lệ chậm trong số đã rõ không quá 20% và tỷ trọng phụ thuộc không quá 35%. Người rà soát chưa cho mở lại. Hai kết luận nào đúng?`,
        ),
        t(
          "All three numeric gates pass, including any equality at the stated boundary.",
          "Cả ba ngưỡng số đều đạt, kể cả trường hợp đúng bằng ngưỡng.",
        ),
        t(
          "Refer for independent authorization; do not restart on the numbers alone.",
          "Trình người có thẩm quyền độc lập; không tự mở lại chỉ dựa vào các con số.",
        ),
        t(
          "The exposure gate fails because equality at 35% is a breach.",
          "Vượt trần dư nợ vì đúng 35% cũng tính là vi phạm.",
        ),
        t(
          "Existing borrowers cannot be serviced until the restart is signed.",
          "Chưa ký mở lại thì không được phục vụ khách đang vay.",
        ),
      ),
    ),
  },
];
