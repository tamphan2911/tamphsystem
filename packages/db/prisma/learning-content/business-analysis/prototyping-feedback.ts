import { t } from "./model";

export const prototypingFeedback: Readonly<
  Record<string, ReturnType<typeof t>>
> = {
  "choose-the-smallest-prototype-that-can-test-a-hypothesis": t(
    "Choose enough detail to observe the behavior in question. A paper screen may show whether people understand a message, but it cannot establish response time in the live system. Extra detail adds work without necessarily answering the question better.",
    "Làm mẫu đủ chi tiết để quan sát đúng hành vi cần kiểm tra. Mẫu giấy có thể cho thấy người dùng hiểu thông báo hay không, nhưng không đo được tốc độ phản hồi của hệ thống thật. Thêm chi tiết tốn công mà chưa chắc trả lời câu hỏi tốt hơn.",
  ),
  "write-a-task-without-naming-the-interface-control": t(
    "Naming the button can give participants the answer to where they should click. Describe their goal and starting state instead, so the test records whether they can find the route unaided.",
    "Nêu tên nút có thể chỉ luôn chỗ cần bấm. Hãy nói mục tiêu và trạng thái ban đầu, rồi quan sát người tham gia có tự tìm ra cách đi tiếp hay không.",
  ),
  "test-keyboard-use-and-text-error-recovery": t(
    "Run the entire task by keyboard, including reaching controls, submitting, and correcting an error. Using the mouse to get past one step would hide exactly the barrier the test is intended to detect.",
    "Thực hiện toàn bộ tác vụ bằng bàn phím, kể cả chuyển tới nút, gửi và sửa lỗi. Dùng chuột để vượt qua một bước sẽ che đúng trở ngại mà phép thử cần phát hiện.",
  ),
  "separate-task-success-from-opinion-and-assistance": t(
    "The participant reached the right result, but only after receiving a hint that revealed the route. Record assisted success. Counting it as independent success would overstate what the design supports on its own.",
    "Người tham gia ra kết quả đúng nhưng chỉ sau khi được chỉ đường. Ghi là làm được khi có hỗ trợ. Nếu tính là tự làm được thì sẽ đánh giá quá cao khả năng tự sử dụng của mẫu.",
  ),
  "derive-an-as-is-rule-from-observed-behavior": t(
    "An observation establishes what happened under the recorded inputs and conditions. It does not make the behavior policy or show that all other cases behave the same way. Compare it with a current rule and more cases.",
    "Quan sát cho biết điều gì xảy ra với đầu vào và điều kiện đã ghi. Nó không biến cách xử lý đó thành quy định, cũng không cho thấy hồ sơ khác đều chạy như vậy. Hãy đối chiếu quy định hiện hành và kiểm thêm trường hợp.",
  ),
  "capture-prototype-versions-and-comparable-trial-conditions": t(
    "To isolate wording as the planned change, hold the task, starting state, timing and help rules constant and record the two versions. If instructions or assistance also change, the results cannot be attributed to wording alone.",
    "Muốn chỉ thay lời văn, hãy giữ nguyên tác vụ, trạng thái ban đầu, cách tính giờ và quy tắc hỗ trợ, rồi ghi rõ hai phiên bản. Nếu chỉ dẫn hoặc mức hỗ trợ cũng đổi, chưa thể quy chênh lệch cho lời văn.",
  ),
  "separate-think-aloud-evidence-from-timing-evidence": t(
    "Comments made during a task can show which words the participant misread and why. Speaking also changes the task pace, so this is not the same evidence as a standardized timing run.",
    "Lời nói khi thực hiện tác vụ có thể cho thấy người tham gia hiểu nhầm từ nào và vì sao. Việc nói cũng làm đổi nhịp thao tác, nên không dùng kết quả đó như một lượt đo thời gian theo quy trình chuẩn.",
  ),
  "separate-visible-service-from-backstage-evidence": t(
    "A sent message shows an attempt to hand off the claim. Under review needs the receiving role to accept it under the agreed definition. Link the displayed state to that event, not merely to an outgoing message.",
    "Thông báo đã gửi chỉ cho thấy có bước chuyển hồ sơ. Muốn hiển thị đang xét, cần bên nhận đã tiếp nhận theo định nghĩa đã thống nhất. Gắn trạng thái hiển thị với sự kiện đó, không chỉ với tin đã gửi đi.",
  ),
  "balance-test-order-across-two-prototypes": t(
    "If the second attempt is faster in both sequences, people may simply have learned the task. Compare the same design in first and second position before attributing the speed difference to that design.",
    "Nếu lượt thứ hai nhanh hơn ở cả hai thứ tự, người tham gia có thể chỉ quen việc hơn. So cùng một mẫu khi đứng ở lượt đầu và lượt sau trước khi cho rằng thiết kế đó giúp làm nhanh.",
  ),
  "separate-repeat-attempts-from-test-participant-coverage": t(
    "Use eligible first exposures to describe first-time use. Retried tasks can inform recovery or training, but they cannot replace first attempts. Disclose how many eligible first outcomes are unknown.",
    "Dùng lượt đầu đủ điều kiện để đánh giá lần đầu sử dụng. Lượt thử lại giúp hiểu khả năng phục hồi hay tác dụng hướng dẫn, nhưng không thay được lượt đầu. Ghi rõ bao nhiêu lượt đầu chưa biết kết quả.",
  ),
  "use-explicit-evidence-gates-to-progress-a-prototype": t(
    "Passing the current check shows the prototype answered its present question. Move to a higher-fidelity test only if it can answer a specific remaining question. Neither step amounts to approval for live use.",
    "Qua bước kiểm tra hiện tại cho thấy mẫu đã trả lời câu hỏi của bước này. Chỉ tăng độ sát thực tế nếu mẫu mới giúp trả lời một câu hỏi cụ thể còn mở. Không bước nào tự cấp quyền đưa vào vận hành.",
  ),
  "map-existing-states-from-events-not-labels": t(
    "A status label is a summary. Several different histories can produce the same text. Check the linked event, timestamp and rule version before using that label as evidence of what happened.",
    "Nhãn trạng thái chỉ là cách tóm tắt. Những quá trình khác nhau có thể hiện cùng một chữ. Trước khi dùng nhãn để kết luận đã xảy ra việc gì, kiểm tra sự kiện, thời điểm và phiên bản quy tắc đi kèm.",
  ),
  "compare-the-legacy-threshold-to-policy-in-a-worksheet": t(
    "Amounts below and above the cutoff give the same result under both operators. Only an otherwise eligible claim exactly at the cutoff tells whether equality is included.",
    "Khoản thấp hơn và khoản cao hơn ngưỡng đều cho cùng kết quả ở hai cách so. Chỉ hồ sơ đủ các điều kiện khác và có số tiền đúng bằng ngưỡng mới cho biết có tính trường hợp bằng hay không.",
  ),
  "run-a-paper-prototype-as-a-paired-test": t(
    "A paper task can show whether people interpret a displayed state or locate the next action. It cannot test live integrations, network delays, or whether the system actually sent a message.",
    "Thao tác với mẫu giấy có thể cho thấy người dùng hiểu trạng thái hiển thị hoặc tìm ra bước tiếp theo không. Nó không kiểm được kết nối hệ thống thật, độ trễ mạng hay việc thông báo có thực sự gửi đi.",
  ),
  "decide-whether-to-retain-replace-or-retire-a-workaround": t(
    "A common workaround may reveal an unmet need, but its popularity does not authorize prohibited sharing. Find what work the workaround helps people do and test a permitted alternative that meets that need.",
    "Cách làm tạm được dùng nhiều có thể cho thấy một nhu cầu chưa được đáp ứng, nhưng không cho phép chia sẻ trái quy định. Tìm xem cách đó giúp làm việc gì rồi thử một cách được phép để đáp ứng cùng nhu cầu.",
  ),
  "measure-inter-rater-agreement-on-prototype-observations": t(
    "The denominator includes only cases both people rated. Agreement counts identical categories in those cases; it does not show that either rating is correct or adjust for agreement by chance.",
    "Mẫu số chỉ gồm trường hợp cả hai người đã chấm. Tỷ lệ đồng thuận đếm các trường hợp họ chọn cùng nhóm, không chứng minh cách chấm đúng và chưa loại phần trùng do ngẫu nhiên.",
  ),
  "reconcile-legacy-and-proposed-decisions-in-a-shadow-trial": t(
    "A shadow trial logs what the proposed route would do alongside the real decision. Sending a notice or committing money changes a real case and needs separate authorization. Keep trial outputs from taking effect.",
    "Chạy thử song song ghi lại luồng đề xuất sẽ làm gì để so với quyết định thật. Gửi thông báo hoặc cam kết chi tiền làm thay đổi hồ sơ thật nên phải được cho phép riêng. Không để đầu ra thử nghiệm tự có hiệu lực.",
  ),
  "audit-first-exposure-before-selecting-a-prototype": t(
    "A retry does not belong in A's first-exposure success rate. It still supplies evidence that a separate disclosure safeguard failed. Report that finding independently rather than throwing it out with the retry.",
    "Lượt thử lại không thuộc tỷ lệ tự làm được ở lần đầu của mẫu A. Lượt đó vẫn cho thấy một điều kiện bảo vệ thông tin đã không đạt. Báo riêng vi phạm này, không bỏ luôn bằng chứng chỉ vì đó là lượt thử lại.",
  ),
};
