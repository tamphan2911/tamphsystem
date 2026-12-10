import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const underwritingWorkshop = fintechLesson({
  key: "route-a-credit-file-with-an-auditable-reason",
  title: t(
    "Workshop: Route a credit file without inventing a decision",
    "Thực hành: Chuyển hồ sơ đúng bước, không tự ghi đã duyệt",
  ),
  concept: t(
    "Credit origination starts when an application enters a process. Evidence checks establish whether the file can be evaluated. Screening applies written conditions; independent approval determines whether the venture may commit, and disbursement is a later event. A decision log makes each step traceable. Missing data and a failed rule need different responses even if neither file can be approved today.",
    "Quy trình cấp tín dụng bắt đầu khi tiếp nhận đơn. Kiểm chứng từ để biết có đủ điều kiện thẩm định chưa. Sàng lọc áp dụng quy tắc đã viết; người có quyền duyệt độc lập mới quyết định có được cam kết cho vay không. Giải ngân là việc sau đó. Sổ quyết định giúp truy lại từng bước. Thiếu dữ liệu và không đạt điều kiện cần xử lý khác nhau dù cả hai đều chưa thể duyệt hôm nay.",
  ),
  method: t(
    "Use one row per application and apply checks in the stated order. For a coverage ratio, divide cash available before debt service by the full existing and proposed scheduled payments for the same period. A zero denominator in a request expected to have installments means the schedule needs verification; it is not automatic strong capacity. Compare the unrounded ratio to the threshold and round only for display. Record the first blocking reason if rules explicitly use that order.",
    "Dùng mỗi dòng cho một đơn và kiểm đúng thứ tự đã nêu. Với hệ số trả nợ, lấy tiền dùng được trước trả nợ chia cho toàn bộ khoản nợ cũ và mới đến hạn trong cùng kỳ. Khi mẫu số bằng 0 ở khoản dự kiến phải trả từng kỳ, cần xác minh lịch, không tự coi khả năng trả rất cao. So hệ số chưa làm tròn với ngưỡng, chỉ làm tròn để trình bày. Ghi lý do chặn đầu tiên nếu quy tắc đã đặt thứ tự.",
  ),
  worked: t(
    "A file requests 15 million VND with all receipts authorized and weeks complete. Stressed receipts total 24 million and essential costs 16 million. Existing and proposed payments total 7 million. Coverage is 8/7 ≈ 1.14. If the threshold is 1.20, the case fails capacity even though it meets a 16 million amount cap. Document which evidence was used and that the ratio, not collateral or a missing form, triggered the result.",
    "Đơn xin 15 triệu đồng có đủ tuần và được phép dùng toàn bộ chứng từ. Thu bất lợi 24 triệu, chi thiết yếu 16 triệu. Tổng trả nợ cũ và mới 7 triệu. Hệ số 8/7 ≈ 1,14. Nếu ngưỡng là 1,20, hồ sơ không đạt khả năng trả dù trong trần số tiền 16 triệu. Ghi đã dùng chứng từ nào và lý do không đạt là hệ số, không phải tài sản bảo đảm hay thiếu đơn.",
  ),
  variation: t(
    "After a missing week is supplied, rerun the full screen using the current policy. Do not backdate a new result or overwrite a previous pending reason. If the applicants ask for a smaller amount, use a new dated schedule rather than reducing the cash-flow number by guesswork.",
    "Khi có tuần còn thiếu, chạy lại toàn bộ theo chính sách đang áp dụng. Không ghi lùi ngày kết quả mới hay xóa lý do chờ trước đó. Nếu người vay xin số tiền thấp hơn, dùng lịch mới có ngày chứ không tự ước tùy ý để giảm số phải trả.",
  ),
  practice: [
    t(
      `Open [the synthetic application roster](${fintechPractice}/origination-cases.csv). Amounts are in VND for the same stress month except the requested principal. Use this order and stop at the first blocker: (1) hold any case without authorized evidence; (2) request records if fewer than four complete weeks; (3) verify the schedule if the total scheduled debt payment is zero or the proposed schedule is not positive; (4) do not advance when stressed DSCR is below 1.20; (5) do not advance a request above 18 million VND; (6) otherwise send for independent review without disbursing. Compare the actual ratio with the threshold before rounding. Use the figures only after the first two gates pass. For every case, write its route and first reason. Then test U04 after the lender submits a documented revised proposed payment of 2.4 million VND, without changing anything else. What changes, and who still decides?`,
      `Mở [danh sách hồ sơ vay giả lập](${fintechPractice}/origination-cases.csv). Các số tính bằng đồng và cùng tháng bất lợi, trừ số tiền gốc đề nghị. Xét theo thứ tự, dừng ở lý do chặn đầu tiên: (1) giữ hồ sơ nếu chưa có quyền dùng chứng từ; (2) yêu cầu bổ sung nếu chưa đủ bốn tuần; (3) xác minh lịch nếu tổng phải trả bằng 0 hoặc lịch khoản mới không có số dương; (4) không chuyển tiếp nếu hệ số bất lợi dưới 1,20; (5) không chuyển tiếp nếu xin trên 18 triệu đồng; (6) các hồ sơ còn lại chuyển người rà độc lập, chưa giải ngân. So hệ số thật với ngưỡng trước khi làm tròn. Chỉ dùng số sau khi qua hai bước đầu. Với từng hồ sơ, ghi hướng xử lý và lý do đầu tiên. Sau đó kiểm U04 khi bên cấp khoản vay gửi lịch mới ghi kỳ trả đề xuất 2,4 triệu đồng và không đổi gì khác. Điều gì thay đổi, ai vẫn có quyền quyết?`,
    ),
    t(
      "U01: 8.8/6.5 ≈ 1.35, send for independent review. U02: request week four; do not use a provisional ratio. U03: hold while verifying evidence authorization. U04: 6.7/6.3 ≈ 1.06, fails capacity. U05: 9.8/7.6 ≈ 1.29, but exceeds the amount limit. U06: 7.2/6 = 1.20 and exactly 18 million, so it passes the screen and goes to review. U07: no positive scheduled payment, so verify the terms; the ratio is undefined. U04 with the documented change becomes 6.7/(3.1 + 2.4) ≈ 1.22, within the amount limit and eligible for independent review. Keep both schedules and decision dates. No case is approved or disbursed by this spreadsheet.",
      "U01: 8,8/6,5 ≈ 1,35, chuyển rà độc lập. U02: yêu cầu tuần thứ tư, chưa dùng hệ số tạm. U03: giữ hồ sơ để xác minh quyền dùng chứng từ. U04: 6,7/6,3 ≈ 1,06, không đạt trả nợ. U05: 9,8/7,6 ≈ 1,29 nhưng vượt trần số tiền. U06: 7,2/6 = 1,20 và đúng 18 triệu, nên qua sàng lọc và được chuyển rà. U07: không có kỳ trả dương, phải xác minh lịch; chưa tính được hệ số. U04 sau khi đổi lịch có chứng từ đạt 6,7/(3,1 + 2,4) ≈ 1,22, trong trần tiền, đủ điều kiện chuyển rà độc lập. Giữ cả hai lịch và ngày quyết định. Bảng tính này không duyệt hay giải ngân hồ sơ nào.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.40–10.42: established process and audit trail",
    t(
      "Identify how the source distinguishes who contributes information from who makes the decision. All exercise limits are fictional.",
      "Tìm chỗ nguồn phân biệt ai cung cấp thông tin và ai quyết định. Mọi ngưỡng trong bài là giả định.",
    ),
  ),
  check: [
    t(
      "An application exactly meets the ratio floor and the requested amount cap, with all earlier checks verified. What should the classroom screen report?",
      "Hồ sơ đạt đúng ngưỡng hệ số và trần số tiền, đã qua mọi bước trước. Theo bài, sàng lọc ghi gì?",
    ),
    t(
      "Forward for authorized review; it has met these screens, not been approved.",
      "Chuyển người có quyền rà; hồ sơ qua sàng lọc, chưa được duyệt.",
    ),
    t(
      "Approve and pay automatically because the limits match.",
      "Tự duyệt và trả tiền vì đúng các ngưỡng.",
    ),
    t(
      "Reject because exactly equal is always below the floor.",
      "Từ chối vì bằng ngưỡng luôn tính là thấp hơn.",
    ),
  ],
  explanation: t(
    "The rules include equality, and meeting them only qualifies the file for the next stage. The independent decision is still required.",
    "Quy tắc tính cả trường hợp bằng ngưỡng. Đạt điều kiện chỉ giúp đi tiếp, vẫn cần người độc lập quyết định.",
  ),
  minutes: 29,
  workshop: true,
});
