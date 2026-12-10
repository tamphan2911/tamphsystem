import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { fintechCourseId, t } from "./model";
import {
  riskEasyCases,
  riskHardCases,
  riskMediumCases,
} from "./risk-review-cases";

export const riskReview = analyticsPool(fintechCourseId + "-risk", {
  easy: [
    ...riskEasyCases,
    {
      key: "interpret-a-risk-state",
      cases: [
        one(
          t(
            "A loan is only nine days old. The first installment is due on day 14. How should it appear in a day-14 late-rate cohort today?",
            "Khoản vay mới được chín ngày, kỳ đầu đến hạn ngày 14. Hôm nay nên tính thế nào trong nhóm so tỷ lệ chậm tại ngày 14?",
          ),
          t(
            "Not yet mature for that measure.",
            "Chưa đủ tuổi để tính chỉ số đó.",
          ),
          t(
            "A late observation with unknown size.",
            "Một lượt trả chậm chưa rõ số tiền.",
          ),
          t(
            "A confirmed on-time observation for day 14.",
            "Một lượt đã xác minh đúng hạn ngày 14.",
          ),
          t("A confirmed default.", "Một khoản đã xác nhận vỡ nợ."),
        ),
        one(
          t(
            "A payment receipt exists but was assigned to another borrower. What operation fixes the error without changing either contract?",
            "Có biên nhận nhưng giao dịch bị phân vào khách vay khác. Việc nào sửa được lỗi mà không đổi hợp đồng hai bên?",
          ),
          t(
            "Reconcile and correct the payment allocation with a record of the correction.",
            "Đối chiếu rồi sửa phân bổ, có ghi lại việc sửa.",
          ),
          t("Move both borrowers' due dates.", "Dời hạn của cả hai khách."),
          t(
            "Cancel the receipt and record it as a new loan.",
            "Hủy biên nhận và ghi thành khoản vay mới.",
          ),
          t(
            "Change the portfolio limit to increase headroom.",
            "Tăng trần danh mục để dư chỗ.",
          ),
        ),
        one(
          t(
            "Which denominator measures exposure concentration in one industry?",
            "Mẫu số nào dùng khi đo tỷ trọng dư nợ dồn vào một ngành?",
          ),
          t(
            "Total in-scope portfolio exposure on the same basis.",
            "Tổng dư nợ trong phạm vi danh mục, đo theo cùng cơ sở.",
          ),
          t(
            "Count of applicants in that industry.",
            "Số người nộp hồ sơ trong ngành.",
          ),
          t(
            "Only the exposure already in that industry.",
            "Riêng dư nợ thuộc ngành đó.",
          ),
          t("Fees collected since launch.", "Phí đã thu từ lúc triển khai."),
        ),
        one(
          t(
            "A customer asks to skip an installment, and no one with approval authority has acted. Which status can be confirmed?",
            "Khách xin bỏ một kỳ trả và chưa ai có quyền phê duyệt xử lý. Trạng thái nào có thể xác nhận?",
          ),
          t(
            "A request is pending; no repayment modification is yet approved.",
            "Đang chờ xử lý yêu cầu; chưa duyệt đổi lịch.",
          ),
          t(
            "The due date is officially canceled.",
            "Ngày đến hạn đã chính thức bị bỏ.",
          ),
          t("The debt was repaid.", "Khoản nợ đã được trả."),
          t(
            "The request itself paid the installment.",
            "Bản thân yêu cầu đã thanh toán kỳ đó.",
          ),
        ),
        one(
          t(
            "A stop rule applies only to new commitments. What still needs to happen after it triggers?",
            "Quy tắc dừng chỉ áp dụng cam kết mới. Sau khi kích hoạt, việc gì vẫn phải làm?",
          ),
          t(
            "Continue servicing and monitoring existing accounts.",
            "Tiếp tục phục vụ và theo dõi tài khoản hiện có.",
          ),
          t(
            "Remove past payments from the ledger.",
            "Xóa khoản đã trả khỏi sổ.",
          ),
          t(
            "Mark every unresolved account late automatically.",
            "Tự động ghi mọi tài khoản chưa rõ là trả chậm.",
          ),
          t(
            "Approve every application received before the pause regardless of the evidence.",
            "Duyệt mọi hồ sơ nhận trước khi dừng, bất kể chứng từ.",
          ),
        ),
      ],
    },
  ],
  medium: [
    ...riskMediumCases,
    {
      key: "read-verified-outcomes",
      cases: [
        both(
          t(
            "At a common cutoff, 15 of 20 loans have known payment status; 3 of the 15 are late. Which two measures follow from the known outcomes?",
            "Tại cùng mốc, 15 trong 20 khoản đã rõ trạng thái trả; 3 trong 15 khoản trả chậm. Hai chỉ số nào tính được từ số đã biết?",
          ),
          t("Coverage is 15/20 = 75%.", "Tỷ lệ có dữ liệu là 15/20 = 75%."),
          t(
            "Observed lateness among known outcomes is 3/15 = 20%.",
            "Tỷ lệ chậm trong số đã rõ là 3/15 = 20%.",
          ),
          t(
            "The full cohort is known to have exactly 3 late loans.",
            "Cả nhóm chắc chắn chỉ có đúng 3 khoản chậm.",
          ),
          t("Coverage is 3/20 = 15%.", "Tỷ lệ có dữ liệu là 3/20 = 15%."),
        ),
        both(
          t(
            "An installment of 2.5 million VND is due on day 4. A verified 1 million has been applied to it. The report closes at day 10 and no other installments are due. Which two figures are consistent with the exercise convention?",
            "Kỳ trả 2,5 triệu đồng đến hạn ngày 4, đã phân khoản thu xác minh 1 triệu. Báo cáo chốt ngày 10 và chưa có kỳ khác đến hạn. Hai số nào đúng quy ước bài học?",
          ),
          t(
            "Verified overdue amount is 1.5 million VND.",
            "Số còn quá hạn theo sổ đã xác minh là 1,5 triệu đồng.",
          ),
          t(
            "The unpaid amount is 6 calendar days past due.",
            "Khoản còn thiếu quá hạn 6 ngày lịch.",
          ),
          t(
            "The age is reset to zero by the partial payment.",
            "Trả một phần làm số ngày về 0.",
          ),
          t(
            "The full 2.5 million is still overdue.",
            "Toàn bộ 2,5 triệu vẫn quá hạn.",
          ),
        ),
        both(
          t(
            "Total exposure is 420 million VND, of which 126 million relies on one buyer. A proposed additional 60 million loan relies on the same buyer. Which two statements use the projected balances correctly?",
            "Tổng dư nợ 420 triệu đồng, trong đó 126 triệu phụ thuộc cùng một bên mua. Khoản mới đề nghị 60 triệu cũng dựa vào bên đó. Hai nhận định nào dùng đúng số dư dự kiến?",
          ),
          t(
            "The related exposure would become 186 million VND.",
            "Dư nợ nhóm liên quan sẽ thành 186 triệu đồng.",
          ),
          t(
            "Its projected share is 186/480 = 38.75%.",
            "Tỷ trọng dự kiến là 186/480 = 38,75%.",
          ),
          t(
            "The new loan changes the numerator but not the total denominator.",
            "Khoản mới chỉ đổi tử số, không đổi mẫu số tổng.",
          ),
          t(
            "The relevant exposure falls by 60 million VND.",
            "Dư nợ liên quan giảm 60 triệu đồng.",
          ),
        ),
        both(
          t(
            "A customer reports a transfer. It has not cleared in available records. Which two steps preserve evidence without assuming either payment or default?",
            "Khách báo đã chuyển tiền. Hồ sơ đang có chưa xác nhận tiền về. Hai việc nào giữ đúng bằng chứng, không mặc định trả hay vỡ nợ?",
          ),
          t(
            "Keep the report and timestamp as unresolved.",
            "Giữ lời báo cùng thời điểm và ghi chưa rõ.",
          ),
          t(
            "Verify the bank reference before changing the reported status.",
            "Xác minh mã ngân hàng trước khi đổi trạng thái báo cáo.",
          ),
          t(
            "Mark the payment confirmed based only on the message.",
            "Chỉ dựa tin nhắn để xác nhận đã trả.",
          ),
          t(
            "Use missing data as a confirmed default.",
            "Coi dữ liệu thiếu là đã xác nhận vỡ nợ.",
          ),
        ),
      ],
    },
  ],
  hard: [
    ...riskHardCases,
    {
      key: "analyze-a-trigger-and-its-response",
      cases: [
        both(
          t(
            "A 30-loan cohort has 21 verified statuses, including 2 late. Rules require at least 80% coverage and an observed late rate no higher than 15%. Which two statements are correct before repair?",
            "Nhóm 30 khoản có 21 trạng thái đã rõ, trong đó hai khoản chậm. Quy tắc yêu cầu độ phủ ít nhất 80% và tỷ lệ chậm quan sát tối đa 15%. Hai câu nào đúng trước khi khắc phục?",
          ),
          t(
            "Pause new commitments because coverage is only 70%.",
            "Dừng cam kết mới vì độ phủ chỉ 70%.",
          ),
          t(
            "At least three more statuses must be verified to reach 80%, after which the late rate should be recalculated.",
            "Cần xác minh thêm ít nhất ba trạng thái để đạt 80%, rồi tính lại tỷ lệ trả chậm.",
          ),
          t(
            "Verified late rate is 2/30, because it is already known for all 30.",
            "Tỷ lệ chậm trong số đã rõ là 2/30 vì đã biết cả 30 khoản.",
          ),
          t(
            "There is no pause because coverage can be averaged with lateness.",
            "Không cần dừng vì có thể lấy trung bình độ phủ và tỷ lệ chậm.",
          ),
        ),
        both(
          t(
            "In a simplified 12-month scenario, exposure is 80 million VND, baseline PD and LGD are 2% and 30%, and stressed PD and LGD are 5% and 50%. Which two results follow?",
            "Trong kịch bản đơn giản 12 tháng, dư nợ 80 triệu đồng, PD và LGD cơ sở là 2% và 30%, khi bất lợi là 5% và 50%. Hai kết quả nào đúng?",
          ),
          t(
            "Base expected loss is 480,000 VND.",
            "Tổn thất kỳ vọng cơ sở là 480.000 đồng.",
          ),
          t(
            "Stressed expected loss is 2 million VND.",
            "Tổn thất kỳ vọng bất lợi là 2 triệu đồng.",
          ),
          t(
            "Maximum possible loss is 2 million VND.",
            "Tổn thất tối đa là 2 triệu đồng.",
          ),
          t(
            "The probability the whole scenario occurs is 50%.",
            "Xác suất cả kịch bản xảy ra là 50%.",
          ),
        ),
        both(
          t(
            "A shared-channel concentration cap is 35%. One group still has 28 million VND exposure. A repayment in a different group reduces the portfolio from 100 million to 75 million. Which two conclusions follow?",
            "Trần phụ thuộc một kênh là 35%. Nhóm còn dư nợ 28 triệu đồng. Nhóm khác trả làm danh mục giảm từ 100 xuống 75 triệu. Hai kết luận nào đúng?",
          ),
          t(
            "The monitored group has the same exposure but a larger share.",
            "Nhóm đang theo dõi giữ nguyên dư nợ nhưng tỷ trọng tăng.",
          ),
          t(
            "The new share is about 37.3%, above the cap.",
            "Tỷ trọng mới khoảng 37,3%, vượt trần.",
          ),
          t(
            "The group's exposure must have increased.",
            "Dư nợ của nhóm chắc chắn đã tăng.",
          ),
          t(
            "The cap still passes because its original share was 28%.",
            "Vẫn đạt trần vì ban đầu tỷ trọng là 28%.",
          ),
        ),
        both(
          t(
            "An approved modification starts next week. The current report closes today, and a missed payment under the old schedule has been verified. Which two records must be retained?",
            "Lịch trả đã duyệt sửa có hiệu lực tuần sau. Báo cáo hiện chốt hôm nay và đã xác minh một khoản chưa trả theo lịch cũ. Cần giữ hai bản ghi nào?",
          ),
          t(
            "The result measured against the terms in effect at today's cutoff.",
            "Kết quả đối chiếu với điều khoản có hiệu lực tại mốc chốt hôm nay.",
          ),
          t(
            "The approved new schedule and its effective date.",
            "Lịch mới đã duyệt cùng ngày hiệu lực.",
          ),
          t(
            "Only a backdated copy of the new schedule.",
            "Chỉ bản lịch mới ghi lùi ngày.",
          ),
          t(
            "Only the borrower's first application, without either rule.",
            "Chỉ đơn xin vay ban đầu, không có lịch nào.",
          ),
        ),
      ],
    },
  ],
  match: [
    [
      t(
        "Receipts arrive later than usual but no installment has come due",
        "Tiền về chậm hơn thường lệ nhưng chưa tới hạn trả nợ",
      ),
      t(
        "An early warning for follow-up, not a missed installment",
        "Cảnh báo sớm cần theo dõi, không phải một kỳ trả chậm",
      ),
    ],
    [
      t(
        "Weighs each eligible subgroup by the same share at both dates",
        "Dùng cùng tỷ trọng của từng nhóm đủ điều kiện ở cả hai kỳ",
      ),
      t(
        "A comparison with a fixed portfolio mix",
        "Phép so theo cùng cơ cấu danh mục",
      ),
    ],
    [
      t("The next due date has not arrived", "Chưa tới hạn trả tiếp theo"),
      t("Not yet mature for this outcome", "Chưa đủ tuổi để đo kết quả này"),
    ],
    [
      t(
        "A transfer has been reported but not matched",
        "Có báo chuyển khoản nhưng chưa đối chiếu được",
      ),
      t("Unresolved payment evidence", "Chứng từ thanh toán chưa rõ"),
    ],
    [
      t(
        "Measured losses with several simultaneous adverse inputs",
        "Đo tổn thất với nhiều đầu vào đồng thời xấu đi",
      ),
      t("Stress scenario", "Kịch bản bất lợi"),
    ],
    [
      t(
        "Most outstanding principal depends on one platform",
        "Phần lớn dư nợ gốc phụ thuộc một nền tảng",
      ),
      t("Portfolio concentration", "Tập trung danh mục"),
    ],
  ],
  diagnose: [
    [
      t(
        "The total past due jumps after the dashboard sums every affected loan's full balance",
        "Số tiền quá hạn tăng vọt sau khi báo cáo cộng cả dư nợ của từng khoản có quá hạn",
      ),
      t(
        "Separate overdue installments from the outstanding principal on affected loans",
        "Tách phần đến hạn chưa trả khỏi dư nợ gốc của các khoản liên quan",
      ),
    ],
    [
      t(
        "The last signed report predates a large payment outside the linked group",
        "Bản đã ký gần nhất có trước một khoản trả nợ lớn ngoài nhóm phụ thuộc",
      ),
      t(
        "Refresh live exposure totals before using any prior concentration decision",
        "Cập nhật tổng dư nợ hiện tại trước khi dùng quyết định cũ về tập trung",
      ),
    ],
    [
      t(
        "Same-day and day-30 cohorts appear in one late-rate denominator",
        "Nhóm mới giải ngân và nhóm đủ 30 ngày cùng một mẫu số chậm trả",
      ),
      t(
        "Recompute using comparable eligible ages",
        "Tính lại với tuổi khoản vay đủ điều kiện và so được",
      ),
    ],
    [
      t(
        "A matched receipt was applied to the wrong installment",
        "Biên nhận đã khớp nhưng bị phân sai kỳ",
      ),
      t(
        "Correct allocation and keep the original evidence trail",
        "Sửa phân bổ và giữ dấu vết chứng từ ban đầu",
      ),
    ],
    [
      t(
        "Once coverage is restored, an unrelated exposure breach remains",
        "Đã đủ độ phủ nhưng vẫn vượt một trần dư nợ riêng",
      ),
      t(
        "Keep new commitments paused pending resolution and authorization",
        "Vẫn dừng cam kết mới cho đến khi khắc phục và được duyệt",
      ),
    ],
    [
      t(
        "A repayment request changes the public dashboard before review",
        "Yêu cầu đổi lịch đã làm đổi báo cáo trước khi rà",
      ),
      t(
        "Record the request without modifying the schedule until authorized",
        "Ghi yêu cầu, không đổi lịch khi chưa được duyệt",
      ),
    ],
  ],
});
