import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const enterpriseOperationsReview = [
  both(
    t(
      "A pass request visits intake, approval and dispatch once. The limits are 55, 37 and 45 cases a day, with arrivals of 52 and no withdrawals. Select the first bottleneck and the upper bound after approval rises to 49.",
      "Mỗi hồ sơ xin thẻ qua tiếp nhận, duyệt và gửi đúng một lần. Công suất lần lượt 55, 37 và 45 hồ sơ mỗi ngày; có 52 hồ sơ đến và không ai rút. Chọn khâu giới hạn ban đầu và số xong tối đa sau khi công suất duyệt lên 49.",
    ),
    t(
      "Approval is initially the bottleneck.",
      "Ban đầu khâu duyệt giới hạn số xong.",
    ),
    t(
      "Dispatch limits the improved process to 45 cases a day.",
      "Khâu gửi giới hạn quy trình mới ở 45 hồ sơ mỗi ngày.",
    ),
    t(
      "Intake is initially the bottleneck.",
      "Ban đầu khâu tiếp nhận là chỗ nghẽn.",
    ),
    t(
      "All 52 arrivals finish after approval is increased.",
      "Tăng duyệt xong thì cả 52 hồ sơ đến đều hoàn tất.",
    ),
  ),
  both(
    t(
      "Three library requests are ready at 13:10, 13:30 and 13:40 and sent at 14:00. A transfer takes four setup minutes and one minute per file. Choose the batching benefit and the maximum wait.",
      "Ba yêu cầu thư viện sẵn lúc 13:10, 13:30 và 13:40, đều chuyển lúc 14:00. Mỗi lần chuyển cần bốn phút chuẩn bị và mỗi hồ sơ thêm một phút. Chọn công tiết kiệm và mức chờ dài nhất khi gom.",
    ),
    t(
      "It saves 8 staff-minutes compared with three separate transfers.",
      "Tiết kiệm tám phút công so với ba lần chuyển riêng.",
    ),
    t(
      "Maximum wait for dispatch is 50 minutes.",
      "Thời gian chờ chuyển dài nhất là 50 phút.",
    ),
    t("It saves 4 staff-minutes.", "Tiết kiệm bốn phút công."),
    t("Maximum wait is 30 minutes.", "Chờ dài nhất 30 phút."),
  ),
  both(
    t(
      "Of 26 requests at first inspection, 17 pass. Seven further cases each pass after one more inspection; two are still open and have not retried. Select first-pass yield and reviewer workload.",
      "Trong 26 hồ sơ kiểm lần đầu, 17 hồ sơ đạt. Bảy hồ sơ khác đạt sau đúng một lượt kiểm nữa; hai hồ sơ còn mở, chưa kiểm lại. Chọn tỷ lệ đạt lần đầu và khối lượng công kiểm.",
    ),
    t("First-pass yield is 17/26.", "Tỷ lệ đạt ngay lần đầu là 17/26."),
    t("Review workload is 33 inspections.", "Khối lượng công là 33 lượt kiểm."),
    t("First-pass yield is 24/26.", "Tỷ lệ đạt ngay lần đầu là 24/26."),
    t(
      "Reviewer workload is 24 inspections.",
      "Khối lượng công là 24 lượt kiểm.",
    ),
  ),
  both(
    t(
      "A service needs 132 review minutes at the desk where 125 are available, and 96 online where 108 are available. Review approvals are restricted by channel. Choose two valid conclusions.",
      "Tại quầy cần 132 phút xét nhưng chỉ có 125; trực tuyến cần 96 mà có 108. Quyền xét được quy định riêng theo kênh. Chọn hai kết luận hợp lý.",
    ),
    t(
      "The desk has a 7-minute deficit despite an aggregate surplus.",
      "Quầy thiếu bảy phút dù tổng hai kênh còn dư.",
    ),
    t(
      "Check authorization and staffing before moving online minutes.",
      "Kiểm quyền và nhân sự trước khi chuyển phút công từ trực tuyến.",
    ),
    t(
      "The desk is feasible because overall capacity exceeds total demand.",
      "Quầy đủ công vì tổng công suất lớn hơn tổng nhu cầu.",
    ),
    t(
      "Move anyone with spare time to the desk without checking authority.",
      "Chuyển bất kỳ ai còn rảnh sang quầy mà không kiểm quyền.",
    ),
  ),
];
