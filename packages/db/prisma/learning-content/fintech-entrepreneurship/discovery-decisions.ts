import { fintechLesson, fintechPractice, t } from "./model";

export const discoveryDecisions = fintechLesson({
  key: "decide-which-discovery-result-is-ready-for-a-follow-up",
  title: t(
    "Workshop: Decide what to test next with two customer groups",
    "Thực hành: Chọn lần thử tiếp theo cho hai nhóm khách",
  ),
  concept: t(
    "Early discovery can show a problem worth investigating, a workflow users can operate, or willingness to commit. These are different stages. The group that works fastest in a demonstration need not be able to buy or authorize a live test. A fixed-roster comparison keeps unanswered observations visible rather than silently changing the denominator.",
    "Khảo sát ban đầu có thể cho thấy vấn đề đáng tìm hiểu, cách làm khách dùng được, hoặc mức sẵn sàng cam kết. Đó là các bước khác nhau. Nhóm thao tác nhanh nhất khi trình diễn chưa chắc có quyền mua hoặc cho thử thật. So theo danh sách gốc giúp giữ các lượt chưa rõ thay vì lặng lẽ thay mẫu số.",
  ),
  method: t(
    "Show invitations, starter counts and independent verified completions separately. Use all starters for the pre-set completion gate, counting just verified successes as the lower bound. Use time only among independently correct outcomes. Reconcile authorization and cash from their own records; do not infer them from task times. A next-test recommendation should identify what remains unknown and who can resolve it.",
    "Tách số được mời, số bắt đầu và số tự làm đúng đã kiểm. Đánh giá ngưỡng hoàn tất bằng toàn bộ người đã bắt đầu, chỉ dùng lượt xác minh đạt ở cận dưới. Chỉ tính thời gian trong số tự làm đúng. Kiểm quyền mua và tiền thu từ chứng từ riêng, không suy từ thời gian thao tác. Khi đề xuất thử tiếp, nêu còn thiếu gì và ai có thể xác minh.",
  ),
  worked: t(
    "Six sites start a test: three finish independently, two require help and one has an unresolved result. The confirmed rate is 3/6 = 50% and could rise to 4/6 if the unresolved case qualifies. Two other sites were invited but did not start, so start rate is 6/8, not the completion denominator. If one owner paid a refundable setup fee, record it separately and do not claim a paid renewal.",
    "Sáu điểm bắt đầu: ba điểm tự làm đúng, hai điểm cần trợ giúp, một chưa rõ kết quả. Tỷ lệ xác nhận là 3/6 = 50%, có thể lên 4/6 nếu lượt chưa rõ đạt. Hai điểm khác được mời nhưng không bắt đầu, nên tỷ lệ bắt đầu là 6/8, không dùng mẫu số đó cho hoàn tất. Nếu một chủ điểm trả phí cài đặt có thể hoàn, ghi khoản đó riêng, chưa gọi là gia hạn.",
  ),
  variation: t(
    "A completed demonstration with synthetic records provides no permission for real statements. Purchase authority in the file applies only to the stated setup offer; a live-data review is an independent step even for an authorized buyer.",
    "Trình diễn xong với hồ sơ giả không tạo quyền dùng bảng kê thật. Quyền mua trong tệp chỉ áp dụng cho gói cài đặt đã nêu; kể cả người mua có quyền vẫn phải rà riêng việc dùng dữ liệu thật.",
  ),
  practice: [
    t(
      `Open [the synthetic two-segment trial log](${fintechPractice}/discovery-decisions.csv) in a spreadsheet. One row is one eligible site invited; \`started\` means the participant tried the task with synthetic records. Result \`independent\` means verified correct and unassisted; \`assisted\` and \`incorrect\` are known non-successes, \`unresolved\` is unknown, and \`not_started\` never enters the starter denominator. For each segment report starts among invitations, confirmed independent completions among starters, fixed-starter bounds, and median minutes among independent completions. A segment is eligible for a follow-up review only if the lower completion bound is at least 60%, the median at most 15 minutes, and at least one authorized setup payment remains after refunds. No records are yet approved for a live-data trial. Calculate gross setup receipts and refunds separately, then suggest one next evidence request for each segment. What changes if D06 is confirmed as independent at 16 minutes and nothing else changes?`,
      `Mở [nhật ký giả lập của hai nhóm khách](${fintechPractice}/discovery-decisions.csv) bằng bảng tính. Mỗi dòng là một điểm đủ điều kiện đã được mời; \`started\` nghĩa là đã thử thao tác bằng hồ sơ giả. \`independent\` là tự làm đúng đã kiểm; \`assisted\` (có hỗ trợ) và \`incorrect\` (làm sai) đều không đạt; \`unresolved\` là chưa rõ; \`not_started\` không thuộc nhóm đã bắt đầu. Với từng nhóm, tính tỷ lệ bắt đầu trong số được mời, tỷ lệ xác nhận tự làm đúng trong số bắt đầu, cận dưới và cận trên trên danh sách bắt đầu gốc, và thời gian trung vị của những lượt tự làm đúng. Chỉ đủ điều kiện để rà bước tiếp nếu cận dưới hoàn tất ít nhất 60%, trung vị không quá 15 phút và còn ít nhất một khoản phí cài đặt do người có quyền mua trả mà chưa được hoàn hết. Chưa hồ sơ nào được duyệt thử thật. Tính tổng tiền cài đặt đã thu trước hoàn và số đã hoàn, rồi nêu mỗi nhóm một bằng chứng cần xin tiếp. Nếu D06 được xác minh tự làm đúng trong 16 phút và không đổi gì khác, kết quả đổi thế nào?`,
    ),
    t(
      "Both segments start at 6/8 = 75%. Independents: confirmed 3/6 = 50%; bounds 50%–66.7%; median 14 minutes. Gross setup receipts are 240,000 VND, refunds 120,000 and net 120,000; one payment remains. They miss only the lower-bound gate, so verify D06 before expanding. Branches: confirmed 4/6 ≈ 66.7%; bounds 66.7%–83.3%; median 8.5 minutes. There are no receipts or authorized purchases; request a scoped decision from headquarters instead of treating usable demos as sales. Initially neither segment passes all three gates. Confirming D06 at 16 minutes changes independents to 4/6 ≈ 66.7% with equal bounds and median (14 + 16)/2 = 15 minutes. The median is exactly on the allowed limit and the group now qualifies for follow-up review only, not for automatic live use or recurring sales claims.",
      "Cả hai nhóm đều có 6/8 = 75% bắt đầu. Quầy độc lập: xác nhận 3/6 = 50%; cận 50%–66,7%; trung vị 14 phút. Tổng thu cài đặt 240.000 đồng, hoàn 120.000, ròng 120.000 và còn một khoản đã trả. Chỉ trượt cận dưới, nên kiểm D06 trước khi mở rộng. Chi nhánh: xác nhận 4/6 ≈ 66,7%; cận 66,7%–83,3%; trung vị 8,5 phút. Chưa có tiền thu hay lượt mua được duyệt; đề nghị trụ sở quyết trong phạm vi cụ thể, không biến trình diễn chạy được thành doanh số. Ban đầu không nhóm nào đạt cả ba điều kiện. Khi xác minh D06 tự làm đúng trong 16 phút, nhóm độc lập đạt 4/6 ≈ 66,7% với hai cận bằng nhau và trung vị (14 + 16)/2 = 15 phút. Trung vị bằng đúng ngưỡng cho phép; nhóm đủ điều kiện để rà bước tiếp, chưa được tự động dùng hồ sơ thật hay nói đã có doanh thu định kỳ.",
    ),
  ],
  check: [
    t(
      "One group has the faster median and meets its completion gate, but the participating employees have no buying authority. What is supported?",
      "Một nhóm có trung vị nhanh hơn và đạt ngưỡng hoàn tất, nhưng nhân viên tham gia không có quyền mua. Có bằng chứng cho điều gì?",
    ),
    t(
      "Verified task performance in the trial; purchasing still needs separate evidence.",
      "Kết quả thao tác đã kiểm trong đợt thử; việc mua vẫn cần bằng chứng riêng.",
    ),
    t(
      "A verified purchase because the work was faster.",
      "Đã xác minh mua vì thao tác nhanh hơn.",
    ),
    t(
      "Permission for a live rollout because the median passed.",
      "Được phép triển khai thật vì trung vị đạt.",
    ),
  ],
  explanation: t(
    "The task outcome supports usability for the observed group. It does not show who can buy or who authorized live data use.",
    "Kết quả thao tác cho thấy nhóm đã quan sát có thể dùng; chưa nói ai có quyền mua hay ai đã duyệt dùng hồ sơ thật.",
  ),
  minutes: 37,
  workshop: true,
});
