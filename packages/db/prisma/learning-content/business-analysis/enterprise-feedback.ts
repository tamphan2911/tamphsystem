import { t } from "./model";

export const enterpriseFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "name-capabilities-before-drawing-the-flow": t(
    "A capability describes what the service can do, such as deciding whether a claim meets its rules. A new register or image recognition describes a tool. Several different tools could support the same capability.",
    "Năng lực mô tả việc dịch vụ làm được, chẳng hạn xác định hồ sơ có đủ điều kiện không. Sổ mới hay công cụ nhận dạng ảnh chỉ là cách hỗ trợ. Có thể dùng nhiều công cụ khác nhau để làm cùng một việc.",
  ),
  "draw-a-boundary-that-keeps-dependent-events-visible": t(
    "An activity can sit outside the pilot without being irrelevant to it. Document what the pilot hands off to payment, then state explicitly that receiving a claim is not the same as executing a payment.",
    "Một bước có thể nằm ngoài phạm vi thử nghiệm nhưng vẫn liên quan. Ghi rõ bộ phận thanh toán nhận gì từ khâu thử nghiệm, đồng thời nêu rằng tiếp nhận hồ sơ không đồng nghĩa đã chuyển tiền.",
  ),
  "compare-current-and-target-states-at-the-same-grain": t(
    "The target is 70% of 50, or 35 timely notices. The current process has 32, so it needs three more timely notices on the same 50 cases. The rate gap is six percentage points; that is not a count of notices.",
    "Mục tiêu là 70% của 50, tức 35 thông báo đúng hạn. Hiện có 32, nên cần thêm ba thông báo đúng hạn trên cùng 50 hồ sơ. Chênh lệch sáu điểm phần trăm là chênh lệch tỷ lệ, không phải số thông báo.",
  ),
  "separate-touch-time-from-waiting-at-a-handoff": t(
    "Staff work for 6 + 9 = 15 minutes. The case also waits for 27 minutes between steps, so it takes 42 minutes from start to finish. A change can cut waiting without changing the staff time per case.",
    "Nhân viên trực tiếp xử lý 6 + 9 = 15 phút. Hồ sơ còn chờ 27 phút giữa hai bước nên từ đầu đến cuối mất 42 phút. Có thể rút ngắn thời gian chờ mà không đổi số phút nhân viên làm trên mỗi hồ sơ.",
  ),
  "map-suppliers-inputs-and-service-results": t(
    "For this output, the customer is the next team that relies on it to do its job: the payment team. The software vendor may supply a tool, but it does not use this instruction to make a payment.",
    "Với đầu ra này, bên nhận là nhóm cần lệnh chi để làm bước tiếp theo: bộ phận thanh toán. Nhà cung cấp phần mềm có thể cung cấp công cụ, nhưng không dùng lệnh này để chuyển tiền.",
  ),
  "map-events-and-responsibility-in-swimlanes": t(
    "A send record shows what Intake did. A receipt recorded by Review against the same claim ID shows that the receiving team got it. An intake date alone cannot establish that handoff.",
    "Bản ghi đã gửi cho biết bộ phận tiếp nhận đã làm gì. Xác nhận của bộ phận xét duyệt gắn với đúng mã hồ sơ mới chứng minh bên nhận đã nhận được. Chỉ biết ngày tiếp nhận thì chưa xác nhận được lần bàn giao.",
  ),
  "choose-the-right-gateway": t(
    "Both checks are required, so completion of one branch does not make the claim ready. Wait for the second outcome and apply the acceptance rule to both results. A fast average cannot substitute for a missing check.",
    "Cả hai bước kiểm tra đều bắt buộc, nên xong một nhánh chưa đủ để hồ sơ đi tiếp. Chờ kết quả thứ hai rồi áp dụng quy tắc duyệt cho cả hai. Thời gian xử lý bình quân thấp không thay được bước còn thiếu.",
  ),
  "reconcile-queue-stock-and-flow": t(
    "Start with six, add 11 arrivals, then remove nine reviewed and one withdrawn: 6 + 11 − 9 − 1 = 7. A withdrawn claim leaves this queue but is not counted as reviewed.",
    "Đầu kỳ có 6 hồ sơ, thêm 11, bớt 9 đã xét và 1 đã rút: 6 + 11 − 9 − 1 = 7. Hồ sơ đã rút ra khỏi hàng chờ nhưng không được tính là đã xét.",
  ),
  "keep-open-claims-visible-at-the-cutoff": t(
    "This claim was eligible and its deadline has already passed. Leaving it out because it is still open would hide a late case. The claims due tomorrow are not yet eligible for this deadline-based comparison.",
    "Hồ sơ này đủ điều kiện và đã qua hạn. Bỏ nó chỉ vì còn mở sẽ che mất một hồ sơ trễ. Hồ sơ đến hạn ngày mai chưa thuộc phép tính dựa trên hạn tại mốc báo cáo này.",
  ),
  "identify-the-process-constraint-before-adding-capacity": t(
    "When review limits throughput, extra intake adds arrivals rather than completed claims. Add usable review capacity and check whether payment or another downstream step becomes the new limit before promising higher throughput.",
    "Khi khâu xét duyệt giới hạn số hồ sơ hoàn tất, tăng năng lực tiếp nhận chỉ làm thêm hồ sơ đi vào. Tăng năng lực xét duyệt thực sự dùng được, rồi kiểm tra thanh toán hoặc bước sau có trở thành điểm nghẽn mới không.",
  ),
  "compare-batch-and-continuous-handoff-on-the-same-clock": t(
    "Fewer transfers can reduce staff effort while a case arriving just after a batch waits longer. Report the effort and the spread of waiting times, including slow cases, to see both sides of the change.",
    "Chuyển theo đợt có thể giảm công của nhân viên, nhưng hồ sơ đến ngay sau lúc chốt đợt có thể đợi lâu hơn. Cần báo cả công xử lý lẫn mức chờ của các hồ sơ, kể cả những hồ sơ chờ lâu.",
  ),
  "measure-first-pass-yield-without-hiding-rework": t(
    "The original review still required a return. Passing a later review improves eventual completion and adds work, but it does not turn the first review into a pass or create a new claim.",
    "Lần xét đầu vẫn phải trả hồ sơ về. Qua ở lần sau làm tăng số cuối cùng hoàn tất và phát sinh thêm công, nhưng không biến lần xét đầu thành đạt hay tạo ra hồ sơ mới.",
  ),
  "audit-workload-and-guardrails-by-service-shift": t(
    "A surplus in one shift can coexist with a shortage in another. Check where staff time is available and whether staff can actually move across channels or hours. Include every repeat pass in the shifts that handle it.",
    "Ca này có thể dư người trong khi ca khác thiếu. Hãy xem giờ công có ở đâu và nhân viên có thể chuyển kênh hay đổi giờ thật không. Tính cả công xét lại vào đúng ca đã làm việc đó.",
  ),
  "connect-popit-gaps-to-a-common-target": t(
    "To match records, both systems need a common claim identifier. Test that the same real case gets the same ID in both and that separate cases cannot be merged accidentally. A staffing or title change alone does not create that link.",
    "Muốn ghép bản ghi, hai hệ thống cần cùng mã hồ sơ. Kiểm tra một hồ sơ có cùng mã ở cả hai nơi và hai hồ sơ khác nhau không bị ghép nhầm. Đổi lịch trực hay tên chức danh không tạo được liên kết này.",
  ),
  "prove-a-handoff-with-a-decision-table": t(
    "An unchecked item needs a check; an item verified missing may need a request for evidence or an exception. If the next actions differ, the decision table must preserve both states even though neither can pass yet.",
    "Mục chưa kiểm tra thì cần kiểm tra. Mục đã kiểm tra và xác nhận thiếu có thể cần yêu cầu bổ sung hoặc xử lý ngoại lệ. Khi cách xử lý khác nhau, bảng quyết định phải giữ riêng hai trạng thái dù cả hai chưa đạt.",
  ),
  "test-the-handoff-change-against-the-target-and-constraints": t(
    "Intake and review use 9 + 11 = 20 minutes. Under the 44-minute elapsed-time limit, waiting can use at most 44 − 20 = 24 minutes. Longer waits fail even if the work itself is unchanged.",
    "Tiếp nhận và xét duyệt mất 9 + 11 = 20 phút. Để tổng thời gian không quá 44 phút thì chỉ được chờ tối đa 44 − 20 = 24 phút. Chờ lâu hơn vẫn không đạt dù thời gian xử lý không đổi.",
  ),
  "separate-volume-and-mix-in-segmented-results": t(
    "The overall rate weights each group by its share of cases. A larger share from groups that already had higher rates can raise the total with no improvement within any group. Compare the case mix before crediting the change.",
    "Tỷ lệ chung đặt trọng số theo tỷ trọng hồ sơ của từng nhóm. Nếu nhóm vốn đúng hạn nhiều chiếm tỷ trọng lớn hơn, tỷ lệ chung có thể tăng dù không nhóm nào cải thiện. Hãy kiểm tra cơ cấu hồ sơ trước khi quy kết quả cho thay đổi.",
  ),
  "reconcile-same-claim-across-sources": t(
    "Send events measure activity, but claim coverage counts unique claim IDs. Two valid sends attached to the same claim can add to workload without reaching a second claim.",
    "Lượt gửi đo hoạt động của hệ thống, còn độ bao phủ hồ sơ đếm theo mã hồ sơ riêng biệt. Hai lượt gửi hợp lệ cho cùng một hồ sơ có thể làm tăng khối lượng công việc nhưng không phục vụ thêm một hồ sơ.",
  ),
  "audit-the-enterprise-pilot-in-a-worksheet": t(
    "At minute 60, P05 still has 13 minutes until its deadline. Keep it in the open-work report but out of the deadline-based rate for now. An open claim already past deadline is different and should remain in that rate.",
    "Tại phút 60, P05 còn 13 phút mới tới hạn. Vẫn ghi trong danh sách đang xử lý, nhưng chưa tính vào tỷ lệ theo hạn. Hồ sơ còn mở mà đã quá hạn là trường hợp khác và phải được tính.",
  ),
  "pilot-a-disruption-without-abandoning-control": t(
    "Fast normal runs do not show who owns a stalled case when the system fails. Assign an accountable owner for the outage path and rerun that test before adopting the process. A good average cannot resolve a case nobody owns.",
    "Chạy nhanh khi bình thường không cho biết ai chịu trách nhiệm nếu hệ thống gián đoạn. Chỉ định người phụ trách hồ sơ trong tình huống đó rồi thử lại trước khi áp dụng. Kết quả trung bình tốt không xử lý được hồ sơ không có người phụ trách.",
  ),
};
