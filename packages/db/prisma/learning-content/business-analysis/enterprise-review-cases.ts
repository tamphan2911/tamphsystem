import type { Pair, Text } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export type ProcessDecision = {
  case: Text;
  reading: Text;
  evidence: Text;
  wrongReading: Text;
  wrongAction: Text;
};

export const processDecisions: readonly ProcessDecision[] = [
  {
    case: t(
      "The aid office shortened intake, but cases still transfer at 15:00.",
      "Phòng hỗ trợ rút ngắn tiếp nhận, nhưng hồ sơ vẫn chỉ được chuyển lúc 15:00.",
    ),
    reading: t(
      "The fixed transfer can leave the applicant's wait unchanged.",
      "Giờ chuyển cố định có thể khiến người nộp vẫn chờ lâu như cũ.",
    ),
    evidence: t(
      "Compare receipt-to-decision time for cases arriving at equivalent times.",
      "So thời gian từ nhận đến quyết định ở các hồ sơ đến vào khung giờ tương đương.",
    ),
    wrongReading: t(
      "Shorter intake proves an earlier decision.",
      "Tiếp nhận nhanh hơn chứng minh có quyết định sớm hơn.",
    ),
    wrongAction: t(
      "Measure only minutes at the intake desk.",
      "Chỉ đo số phút ở quầy tiếp nhận.",
    ),
  },
  {
    case: t(
      "A platform logs ‘accepted’ when the sender's message leaves its outbox.",
      "Nền tảng ghi ‘đã nhận’ ngay khi thư rời hộp thư đi.",
    ),
    reading: t(
      "The event establishes sending, not receipt.",
      "Sự kiện chỉ chứng minh đã gửi, chưa chứng minh bên kia nhận.",
    ),
    evidence: t(
      "Match outgoing claim IDs to acknowledgements from the receiving team.",
      "Ghép mã hồ sơ đã chuyển với xác nhận của nhóm nhận.",
    ),
    wrongReading: t(
      "The outbox event proves the receiving team opened the claim.",
      "Nhật ký hộp thư đi chứng minh nhóm nhận đã mở hồ sơ.",
    ),
    wrongAction: t(
      "Count every retry as a newly accepted claim.",
      "Tính mỗi lượt gửi lại thành thêm một hồ sơ đã nhận.",
    ),
  },
  {
    case: t(
      "Every attachment is readable except one that opens only for the uploader.",
      "Mọi tệp đều đọc được, trừ một tệp chỉ người tải lên mở được.",
    ),
    reading: t(
      "File presence and reviewer access are separate conditions.",
      "Có tệp và người xét mở được tệp là hai điều kiện khác nhau.",
    ),
    evidence: t(
      "Run the receipt scenario as a reviewer and require evidence of access.",
      "Diễn tập tiếp nhận với quyền người xét và kiểm bằng chứng mở được tệp.",
    ),
    wrongReading: t(
      "A displayed filename proves the reviewer has access.",
      "Thấy tên tệp chứng minh người xét có quyền mở.",
    ),
    wrongAction: t(
      "Mark the case ready whenever the attachment count is positive.",
      "Đánh dấu sẵn sàng mỗi khi số tệp đính kèm lớn hơn 0.",
    ),
  },
  {
    case: t(
      "An independent review and a fraud-screening report are both required; only the review is available.",
      "Cần cả kết quả xét độc lập và kết quả rà soát gian lận; hiện mới có kết quả xét.",
    ),
    reading: t(
      "The parallel work has not met the join condition.",
      "Các bước song song chưa đủ kết quả để nhập nhánh.",
    ),
    evidence: t(
      "Keep the record on hold and test that payment cannot start before both results.",
      "Giữ hồ sơ chờ và kiểm bước chi không chạy trước khi có đủ hai kết quả.",
    ),
    wrongReading: t(
      "The first result closes all required checks.",
      "Kết quả đến trước kết thúc mọi bước kiểm.",
    ),
    wrongAction: t(
      "Release payment if the only available result is positive.",
      "Chi tiền nếu kết quả duy nhất hiện có là đạt.",
    ),
  },
  {
    case: t(
      "A report excludes open exceptions even after their deadline.",
      "Báo cáo loại hồ sơ ngoại lệ còn mở dù đã quá hạn.",
    ),
    reading: t(
      "The denominator omits known service misses.",
      "Mẫu số bỏ sót những hồ sơ đã biết là trễ.",
    ),
    evidence: t(
      "Rebuild the due cohort from arrivals and mark overdue open files as misses.",
      "Lập lại nhóm đã đến hạn từ sổ tiếp nhận và tính hồ sơ mở quá hạn là trễ.",
    ),
    wrongReading: t(
      "A completed-only rate measures service compliance for everyone.",
      "Tỷ lệ trên hồ sơ đã xong đo được việc đúng hạn của mọi người.",
    ),
    wrongAction: t(
      "Add not-yet-due claims as late to compensate for the omission.",
      "Bù số bị bỏ bằng cách xếp hồ sơ chưa đến hạn thành trễ.",
    ),
  },
  {
    case: t(
      "The dashboard rises after the pilot takes more standard claims; both group rates are stable.",
      "Chỉ số chung tăng khi đợt thử nhận nhiều hồ sơ thường hơn; tỷ lệ mỗi nhóm không đổi.",
    ),
    reading: t(
      "A different case mix can account for the overall change.",
      "Cơ cấu hồ sơ khác nhau có thể giải thích thay đổi chung.",
    ),
    evidence: t(
      "Compare each group and recompute both periods at a common mix.",
      "So từng nhóm và tính lại hai đợt theo cùng cơ cấu.",
    ),
    wrongReading: t(
      "The overall gain proves every group improved.",
      "Mức tăng chung chứng minh mọi nhóm làm tốt hơn.",
    ),
    wrongAction: t(
      "Use different weights in the two periods to estimate the within-group effect.",
      "Dùng trọng số khác nhau giữa hai đợt để ước tính thay đổi nội nhóm.",
    ),
  },
  {
    case: t(
      "The end-of-day queue is three higher than the reconciled total after withdrawals.",
      "Hàng chờ cuối ngày cao hơn ba hồ sơ so với số đã đối chiếu kể cả lượt rút.",
    ),
    reading: t(
      "There is an unexplained difference in stock or flow.",
      "Số tồn hoặc luồng vào, ra còn chênh chưa rõ nguyên nhân.",
    ),
    evidence: t(
      "Check timestamps and case IDs around the cutoff before diagnosing capacity.",
      "Kiểm giờ và mã hồ sơ quanh mốc chốt trước khi kết luận về năng lực xử lý.",
    ),
    wrongReading: t(
      "Three extra items prove exactly three reviews were not performed.",
      "Chênh ba hồ sơ chứng minh đúng ba lượt xét chưa thực hiện.",
    ),
    wrongAction: t(
      "Erase the last three arriving claims to make the report balance.",
      "Xóa ba hồ sơ đến sau cùng để báo cáo khớp.",
    ),
  },
  {
    case: t(
      "A substitute knows the procedure but cannot authorize the handoff while the manager is away.",
      "Người thay biết quy trình nhưng không được phép duyệt bàn giao khi quản lý vắng.",
    ),
    reading: t(
      "The gap is delegated authority, not familiarity with the task.",
      "Điểm thiếu là quyền được giao, không phải chưa biết làm.",
    ),
    evidence: t(
      "Check an approved backup assignment and verify it in a test case.",
      "Kiểm phân công thay thế đã duyệt rồi xác minh bằng một hồ sơ thử.",
    ),
    wrongReading: t(
      "A record of attending training confers authority.",
      "Có tên trong buổi tập huấn là có quyền duyệt.",
    ),
    wrongAction: t(
      "Add a tutorial and consider the delegation complete.",
      "Thêm tài liệu hướng dẫn rồi coi như đã ủy quyền.",
    ),
  },
  {
    case: t(
      "A revised packet leaves twice under the same claim ID and creates two payout instructions.",
      "Bộ hồ sơ đã sửa được gửi hai lượt dưới cùng mã và sinh hai lệnh chi.",
    ),
    reading: t(
      "One valid case can have multiple events but must not create duplicate payouts.",
      "Một hồ sơ hợp lệ có thể có nhiều sự kiện nhưng không được sinh lệnh chi trùng.",
    ),
    evidence: t(
      "Rehearse a repeated transfer and require one effective payout instruction.",
      "Diễn tập chuyển lặp và kiểm chỉ có một lệnh chi có hiệu lực.",
    ),
    wrongReading: t(
      "Two outgoing messages mean there must be two payable claims.",
      "Hai thư đi nghĩa là có hai hồ sơ phải chi.",
    ),
    wrongAction: t(
      "Use the send timestamp instead of the claim ID to authorize separate payments.",
      "Dùng giờ gửi thay mã hồ sơ để cho chi thành hai lần.",
    ),
  },
  {
    case: t(
      "All weekday targets pass; in the outage rehearsal a held case has no recorded owner.",
      "Mọi mục tiêu ngày thường đều đạt; khi diễn tập mất hệ thống, hồ sơ tạm giữ không ghi người phụ trách.",
    ),
    reading: t(
      "The scenario breached a mandatory accountability condition.",
      "Tình huống đã vi phạm điều kiện bắt buộc về trách nhiệm.",
    ),
    evidence: t(
      "Pause expansion, assign a backup owner and rerun the outage scenario.",
      "Chưa mở rộng, phân công người thay rồi diễn tập lại sự cố.",
    ),
    wrongReading: t(
      "Good weekday averages offset missing accountability.",
      "Trung bình ngày thường tốt bù được việc thiếu người chịu trách nhiệm.",
    ),
    wrongAction: t(
      "Delete the exception from the pilot plan and approve adoption.",
      "Xóa ngoại lệ khỏi kế hoạch thử rồi duyệt áp dụng.",
    ),
  },
];

export const processObservations: Pair[] = [
  [
    t("Payment arrives after approval.", "Tiền đến sau khi duyệt."),
    t(
      "Approval and payment are separate end events.",
      "Duyệt và chi là hai mốc kết thúc khác nhau.",
    ),
  ],
  [
    t(
      "Two tasks start together, one ends later.",
      "Hai việc bắt đầu cùng lúc, một việc xong sau.",
    ),
    t(
      "Waiting for both is governed by the longer task.",
      "Muốn chờ cả hai thì phụ thuộc việc lâu hơn.",
    ),
  ],
  [
    t(
      "A queue grows despite unchanged completed volume.",
      "Tồn tăng dù số xử lý xong không đổi.",
    ),
    t(
      "Compare arrivals and other exits before attributing a cause.",
      "So số đến và các lượt ra khác trước khi quy nguyên nhân.",
    ),
  ],
  [
    t(
      "One case generates several unique contact events.",
      "Một hồ sơ có nhiều lượt liên hệ khác nhau.",
    ),
    t(
      "Case coverage and contact workload have different units.",
      "Độ bao phủ hồ sơ và công theo lượt liên hệ khác đơn vị.",
    ),
  ],
  [
    t(
      "People know the steps but lack backup approval rights.",
      "Nhân viên biết làm nhưng không có quyền duyệt thay.",
    ),
    t(
      "The gap concerns authority in the organisation.",
      "Điểm thiếu thuộc cách phân quyền trong tổ chức.",
    ),
  ],
  [
    t(
      "Group outcomes stay fixed while case proportions shift.",
      "Kết quả từng nhóm không đổi nhưng tỷ trọng hồ sơ đổi.",
    ),
    t(
      "The headline can move without a within-group change.",
      "Tỷ lệ chung có thể đổi dù trong từng nhóm không đổi.",
    ),
  ],
];

export const processCorrections: Pair[] = [
  [
    t(
      "Receipt cannot be checked on a named claim.",
      "Không kiểm được xác nhận cho một hồ sơ cụ thể.",
    ),
    t(
      "Require acknowledgement under the original claim ID.",
      "Yêu cầu xác nhận kèm mã hồ sơ gốc.",
    ),
  ],
  [
    t(
      "Overdue open files disappear from the reported denominator.",
      "Hồ sơ mở quá hạn biến mất khỏi mẫu số.",
    ),
    t(
      "Build the denominator from eligible claims already due.",
      "Lập mẫu số từ hồ sơ đủ điều kiện đã đến hạn.",
    ),
  ],
  [
    t(
      "The exception path points to a role that is no longer staffed.",
      "Nhánh ngoại lệ trỏ đến vai trò không còn bố trí người.",
    ),
    t(
      "Assign an authorized substitute and rehearse the handoff.",
      "Giao người thay có thẩm quyền rồi diễn tập bàn giao.",
    ),
  ],
  [
    t(
      "The trace counts reattempts as more cases.",
      "Bản ghi tính lượt gửi lại thành nhiều hồ sơ.",
    ),
    t(
      "Retain event history, but aggregate claim coverage by distinct IDs.",
      "Giữ lịch sử nhưng tính độ bao phủ theo mã hồ sơ không lặp.",
    ),
  ],
  [
    t(
      "A payment path can start while one required check is pending.",
      "Nhánh chi có thể chạy khi một bước kiểm bắt buộc chưa xong.",
    ),
    t(
      "Wait for both reports and check that both satisfy the rule.",
      "Chờ cả hai báo cáo và kiểm cả hai đạt quy tắc.",
    ),
  ],
  [
    t(
      "Closing stock exceeds the reconstructed queue count.",
      "Tồn cuối cao hơn số dựng lại từ luồng vào, ra.",
    ),
    t(
      "Compare the unmatched records around the cutoff first.",
      "So các hồ sơ chưa khớp quanh mốc chốt trước.",
    ),
  ],
];
