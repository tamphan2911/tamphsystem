import { baLesson, baPractice, t } from "./model";

export const enterpriseRework = [
  baLesson({
    key: "measure-first-pass-yield-without-hiding-rework",
    title: t(
      "Distinguish first-pass success from eventual completion",
      "Tách hồ sơ đạt ngay lần đầu khỏi hồ sơ cuối cùng cũng xong",
    ),
    minutes: 29,
    concept: t(
      "First-pass yield is the fraction of cases meeting an agreed check without a return or correction at that step. Eventual completion includes cases recovered after rework. One can improve while the other falls. Define the unit before counting: several review passes may belong to one claim.",
      "Tỷ lệ đạt ngay lần đầu là phần hồ sơ qua một bước kiểm mà không bị trả hoặc sửa ở bước đó. Tỷ lệ hoàn tất cuối cùng tính cả hồ sơ sửa xong rồi đạt. Một tỷ lệ có thể tốt lên trong khi tỷ lệ kia giảm. Phải chốt đơn vị trước khi đếm: một hồ sơ có thể qua nhiều lượt xét.",
    ),
    method: t(
      "Start with unique cases reaching their first review in the stated period. Use a rule that classifies each first outcome. Record returns explicitly and count total review passes separately as workload. Report eventual completion at a common follow-up point and disclose unresolved outcomes.",
      "Bắt đầu từ các hồ sơ khác nhau đến lượt xét đầu tiên trong kỳ. Dùng một quy tắc để xếp kết quả lần đầu. Ghi riêng ca trả lại; tổng lượt xét là chỉ số khối lượng công. Báo hoàn tất cuối cùng ở cùng mốc theo dõi và nói rõ ca chưa biết kết quả.",
    ),
    worked: t(
      "Of 24 River cases, 16 pass first review. Six of the eight returns each pass on a second review and two stay open without a second review. First-pass yield is 16/24; eventual completion is 22/24 at this cutoff. The team used 24 + 6 = 30 review passes. Dividing 16 by 30 reports direct passes per unit of reviewer workload, not first-pass yield across claims.",
      "Trong 24 hồ sơ River, 16 đạt ngay khi xét lần đầu. Sáu trong tám hồ sơ bị trả đạt ở lần xét thứ hai; hai còn mở và chưa xét lần hai. Tỷ lệ đạt ngay là 16/24, tỷ lệ hoàn tất tại mốc này là 22/24. Nhóm đã làm 24 + 6 = 30 lượt xét. Lấy 16 chia 30 cho số hồ sơ đạt ngay trên mỗi lượt công xét, không phải tỷ lệ hồ sơ đạt lần đầu.",
    ),
    variation: t(
      "A new screening form can raise eventual completion by helping people recover, while leaving first-pass yield unchanged. That is a valid benefit; do not report it as fewer original errors.",
      "Biểu mẫu mới có thể giúp sửa hồ sơ dễ hơn, làm tỷ lệ cuối cùng tăng dù tỷ lệ đạt lần đầu không đổi. Đó vẫn là lợi ích thật; đừng báo thành số lỗi ban đầu đã giảm.",
    ),
    practice: [
      t(
        "Thirty cases have confirmed first outcomes. Twenty-one pass first; five each pass on one retry; the remaining four have not been reviewed again. Compute first-pass yield, eventual completion and review passes at cutoff.",
        "Ba mươi hồ sơ có kết quả lần đầu rõ. Hai mươi mốt đạt ngay; năm hồ sơ khác đạt sau đúng một lần xét lại; bốn hồ sơ còn lại chưa xét lại. Tính tỷ lệ đạt lần đầu, tỷ lệ hoàn tất và số lượt xét tại mốc chốt.",
      ),
      t(
        "First-pass yield is 21/30 = 70%. Eventual completion at cutoff is 26/30, about 86.7%. With no other retries there are 35 passes of review work.",
        "Đạt lần đầu 21/30 = 70%. Hoàn tất tại mốc 26/30, khoảng 86,7%. Không có lượt xét lại nào khác nên tổng công là 35 lượt xét.",
      ),
    ],
    check: [
      t(
        "What changes when a returned claim later passes?",
        "Hồ sơ bị trả rồi mới đạt làm đổi chỉ số nào?",
      ),
      t(
        "Eventual completion and workload, but not its first outcome.",
        "Kết quả hoàn tất và lượng công, nhưng không đổi kết quả lần đầu.",
      ),
      t(
        "First-pass success automatically increases.",
        "Tỷ lệ đạt lần đầu tự tăng.",
      ),
      t("The number of original claims increases.", "Số hồ sơ gốc tăng."),
    ],
  }),
  baLesson({
    key: "audit-workload-and-guardrails-by-service-shift",
    title: t(
      "Workshop: Find the constrained role before changing staffing",
      "Thực hành: Tìm khâu quá công trước khi đổi lịch nhân sự",
    ),
    minutes: 39,
    workshop: true,
    concept: t(
      "Per-role capacity and case outcomes answer different questions. A good daily total does not make each shift feasible when hours cannot move between shifts. When rework adds review passes, the resource load can exceed its limit even though eventual completion remains high.",
      "Công suất từng vai trò và kết quả hồ sơ trả lời hai câu hỏi riêng. Tổng cả ngày nhìn đủ không bảo đảm từng ca đủ công nếu không chuyển giờ giữa các ca được. Làm lại làm tăng lượt xét, nên khâu xét có thể quá công trong khi tỷ lệ cuối cùng hoàn tất vẫn khá cao.",
    ),
    method: t(
      "Open [the shift worksheet](" +
        baPractice +
        "/enterprise-shift-workload.csv). For each row calculate intake minutes = first_cases×4, review minutes = (first_cases + repeat_passes)×6, and notice minutes = completed_cases×3. Compare each with its own role limit. These are minutes required by the observed work, not recorded staffing times. The row proportions describe the supplied cohort only: first_pass/first_cases, and completed_cases/first_cases at cutoff.",
      "Mở [bảng khối lượng theo ca](" +
        baPractice +
        "/enterprise-shift-workload.csv). Mỗi dòng tính phút tiếp nhận = first_cases×4, phút xét = (first_cases + repeat_passes)×6, phút gửi báo = completed_cases×3. So từng số với giới hạn vai trò tương ứng. Đây là công cần cho lượng việc quan sát được, không phải giờ nhân viên đã chấm công. Các tỷ lệ chỉ mô tả nhóm trong bảng: first_pass/first_cases và completed_cases/first_cases tại mốc chốt.",
    ),
    worked: t(
      "Counter-evening has 14 cases and 8 repeat passes. Intake needs 56 of 60 minutes; review needs 132 of 120; notice needs 36 of 45. Only review is over, by 12 minutes. Its first-pass yield is 8/14 but 12/14 finish. Across all rows the review calculation is 558 minutes against 580 available, yet the evening counter cannot automatically use minutes assigned to electronic cases. The other three rows fit as listed.",
      "Ca tối tại quầy có 14 hồ sơ và tám lượt xét lại. Tiếp nhận cần 56 trên 60 phút; xét cần 132 trên 120; gửi báo cần 36 trên 45. Chỉ khâu xét quá công 12 phút. Đạt ngay là 8/14, nhưng xong ở mốc chốt là 12/14. Cộng mọi dòng, khâu xét cần 558 phút trong khi có 580, nhưng ca tối tại quầy không tự lấy được thời gian đã bố trí cho hồ sơ điện tử. Ba dòng còn lại đều vừa công theo bảng.",
    ),
    variation: t(
      "If improved guidance removes two review passes for the evening counter without changing eligibility or completion count, its review load falls by 12 minutes to exactly 120. Verify the guidance caused less rework before removing standby time, and monitor the independent review requirement.",
      "Nếu hướng dẫn tốt hơn làm ca tối tại quầy bớt được hai lượt xét lại mà không đổi điều kiện hay số hồ sơ xong, công xét giảm 12 phút xuống đúng 120. Cần kiểm hướng dẫn thật sự giảm làm lại trước khi rút giờ dự phòng, và vẫn theo dõi điều kiện xét độc lập.",
    ),
    practice: [
      t(
        "An extra 15 review minutes can move from online day to counter evening. Recheck both rows, then say whether keeping work separate was only a cost issue.",
        "Có thể chuyển 15 phút công xét từ ca ngày trực tuyến sang ca tối tại quầy. Tính lại hai dòng, rồi nêu vì sao không thể chỉ xét chi phí khi chuyển công.",
      ),
      t(
        "Online-day needs 162 minutes and would retain 155 (170 − 15), a gap of 7; counter-evening would have 135 against 132. The move shifts the overload instead of solving it. Also confirm the roles, training and authority transfer before any less costly alternative.",
        "Ca ngày trực tuyến cần 162 phút nhưng chỉ còn 155 (170 − 15), thiếu bảy; ca tối tại quầy có 135, cần 132. Dời công chỉ chuyển chỗ quá tải. Với phương án khác, ngoài chi phí còn phải kiểm vai trò, đào tạo và quyền xét.",
      ),
    ],
    check: [
      t(
        "Why can total review capacity look sufficient while a shift cannot meet the work?",
        "Vì sao tổng công xét có vẻ đủ mà một ca vẫn không làm hết việc?",
      ),
      t(
        "Capacity may be in the wrong channel or shift and not interchangeable.",
        "Giờ công có thể nằm ở kênh hoặc ca khác và không dùng thay được.",
      ),
      t(
        "An overall surplus means every line is feasible.",
        "Tổng dư nghĩa là dòng nào cũng đủ.",
      ),
      t(
        "A repeat pass never consumes additional review time.",
        "Xét lại không bao giờ tốn thêm thời gian.",
      ),
    ],
  }),
];
