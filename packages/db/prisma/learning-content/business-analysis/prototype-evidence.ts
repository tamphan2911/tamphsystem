import { baLesson, baPractice, t } from "./model";

export const prototypeEvidence = [
  baLesson({
    key: "map-existing-states-from-events-not-labels",
    title: t(
      "Map legacy states from observed transitions",
      "Lập sơ đồ trạng thái cũ từ mốc chuyển, không dựa vào nhãn",
    ),
    minutes: 28,
    concept: t(
      "A state describes a case at a point in time. An event may move it to another state. A transition rule specifies the previous state, event, condition and next state. Similar labels in two screens do not guarantee identical state. The same event can have different effects depending on eligibility or prior work.",
      "Trạng thái cho biết hồ sơ đang ở đâu tại một thời điểm. Sự kiện là việc có thể làm nó chuyển trạng thái. Quy tắc chuyển ghi trạng thái trước, sự kiện, điều kiện và trạng thái sau. Hai màn hình dùng nhãn giống nhau chưa chắc cùng trạng thái. Cùng một mốc có thể cho kết quả khác tùy điều kiện hoặc việc đã làm.",
    ),
    method: t(
      "Use permitted traces to mark exact event and state pairs. Compare candidate explanations with cases that have the same label but different next actions. Include an attempted transition that should be blocked.",
      "Dùng bản ghi được phép để xác định cặp trạng thái và sự kiện. So các cách giải thích bằng ca cùng nhãn nhưng việc tiếp theo khác nhau. Có một ca thử chuyển trạng thái lẽ ra phải chặn.",
    ),
    worked: t(
      "Draft + save remains Draft: no clock starts. Draft + accepted submission becomes Received: a receipt exists. Received + missing proof becomes Awaiting correction; adding a new file alone need not make it Received again until submission is accepted. The report labels both Draft and Awaiting correction as ‘Pending’. Use the event and case key to distinguish them.",
      "Nháp + lưu vẫn là nháp, chưa tính hạn. Nháp + nộp được nhận thành Đã nhận và có xác nhận. Đã nhận + thấy thiếu chứng từ thành Chờ bổ sung; chỉ thêm tệp chưa chắc chuyển lại Đã nhận đến khi lượt nộp được chấp nhận. Báo cáo gọi cả nháp và chờ bổ sung là ‘Đang chờ’. Dùng mốc và mã hồ sơ để tách.",
    ),
    variation: t(
      "If an event arrives twice after a retry, the expected second outcome may be ‘no transition’. Check what repeated before counting a new case.",
      "Nếu nhận lại cùng một lượt do gửi lại, lần hai có thể không được chuyển trạng thái thêm. Kiểm thứ thật sự lặp trước khi đếm một hồ sơ mới.",
    ),
    practice: [
      t(
        "A saved draft and a case returned for missing proof both show ‘Open’. Give a test to distinguish them.",
        "Nháp đã lưu và hồ sơ trả vì thiếu chứng từ đều hiện ‘Mở’. Nêu cách kiểm để phân biệt.",
      ),
      t(
        "Look for a receipt before the proof check. A draft cannot proceed to correction without first being submitted. Test the next allowed action for each state.",
        "Tìm xác nhận nhận trước bước kiểm giấy tờ. Nháp không thể sang chờ bổ sung nếu chưa nộp. Thử việc tiếp theo được phép ở mỗi trạng thái.",
      ),
    ],
    check: [
      t(
        "Can a label alone establish the previous event?",
        "Chỉ nhãn có cho biết mốc trước không?",
      ),
      t(
        "No; corroborate the state using event evidence and the applicable rule.",
        "Không; đối chiếu bằng chứng sự kiện và quy tắc áp dụng.",
      ),
      t("Yes if it is displayed in two registers.", "Có nếu hai sổ đều hiện."),
      t("Yes if the label is short enough.", "Có nếu nhãn đủ ngắn."),
    ],
  }),
  baLesson({
    key: "compare-the-legacy-threshold-to-policy-in-a-worksheet",
    title: t(
      "Reconcile the legacy rule, approved policy and ambiguous samples",
      "Đối chiếu cách chạy cũ, quy tắc đã duyệt và mẫu chưa rõ",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "A useful boundary comparison varies one factor while holding others constant. Threshold effects and eligibility restrictions can interact. A documented rule tells what should happen; an authorised trace shows observed behavior. Reconcile the two with the owner before proposing enforcement.",
      "Phép thử sát ngưỡng chỉ đổi một yếu tố, giữ các yếu tố khác. Ngưỡng có thể đi cùng điều kiện đủ tư cách. Văn bản nói phải chạy thế nào; lượt ghi được phép cho thấy thực tế. Đối chiếu hai phần với người có quyền trước khi đề xuất áp dụng.",
    ),
    method: t(
      "Open [the synthetic legacy cases](" +
        baPractice +
        "/prototype-legacy-cases.csv). For the amount test isolate received, eligible cases with action route_for_review. The sample policy says a second review is required above 500,000 VND. Keep ineligible and unknown cases separate; do not use repeats or saves to infer a threshold. Reconcile notices by record_key as well as by row.",
      "Mở [bảng ca hệ thống cũ giả định](" +
        baPractice +
        "/prototype-legacy-cases.csv). Để kiểm ngưỡng, chỉ chọn hồ sơ đã nhận, đủ điều kiện và có thao tác route_for_review. Quy định mẫu nói trên 500.000 đồng mới xét lần hai. Giữ ca không đủ và chưa biết làm căn cứ riêng; không lấy lưu nháp hay gửi lại để suy ngưỡng. Đối chiếu thông báo theo record_key bên cạnh mã từng dòng.",
    ),
    worked: t(
      "K01 and K05 at 499,999 go to one review. K03 at 500,001 goes to two. K02 and K04 exactly at the boundary go to two, contrary to the stated rule in both channels. K06 and K07 are held, so amount alone is not the only test. Record both boundary examples and ask the owner to resolve the discrepancy.",
      "K01 và K05 ở 499.999 đồng qua một lượt xét. K03 ở 500.001 qua hai. K02 và K04 đúng 500.000 vẫn qua hai, khác quy định ở cả hai kênh. K06 và K07 bị giữ, nên tiền không phải tiêu chí duy nhất. Ghi hai ví dụ đúng ngưỡng rồi hỏi người phụ trách cách xử lý điểm không khớp.",
    ),
    variation: t(
      "K08 and K09 both show a send event but share record_key K08. These are two events for one logical claim. Verify whether the recipient actually saw both notices.",
      "K08 và K09 đều có lượt gửi nhưng chung record_key K08. Đó là hai lượt cho một hồ sơ. Kiểm bên nhận có thực sự thấy hai thông báo không.",
    ),
    practice: [
      t(
        "If the owner confirms the wording must stay ‘above’, list cases whose expected result changes. What should happen to K06 and K07?",
        "Nếu người có quyền chốt giữ chữ ‘trên’, liệt kê ca cần đổi kết quả mong đợi. Với K06 và K07 thì sao?",
      ),
      t(
        "K02 and K04 should go to one review. K06 and K07 remain holds because eligibility is separate. Retest below, at and above the amount in both channels; do not rewrite the observations.",
        "K02 và K04 chỉ xét một lần. K06, K07 vẫn giữ vì điều kiện đủ tư cách là phần riêng. Thử dưới, đúng và trên ngưỡng ở cả hai kênh; không sửa lại kết quả đã quan sát.",
      ),
    ],
    check: [
      t(
        "Which sample distinguishes ‘above’ from ‘at least’?",
        "Mẫu nào phân biệt ‘trên’ với ‘từ ... trở lên’?",
      ),
      t(
        "An eligible case at the exact amount boundary.",
        "Hồ sơ đủ điều kiện có số tiền đúng ngưỡng.",
      ),
      t(
        "A case of unknown eligibility far below both thresholds.",
        "Hồ sơ chưa rõ điều kiện ở xa bên dưới cả hai ngưỡng.",
      ),
      t(
        "Two unrelated reports with different keys.",
        "Hai báo cáo không liên quan với mã khác nhau.",
      ),
    ],
  }),
  baLesson({
    key: "run-a-paper-prototype-as-a-paired-test",
    title: t(
      "Rehearse a paper prototype and record what it cannot show",
      "Thử mẫu giấy theo cặp và ghi điều chưa chứng minh được",
    ),
    minutes: 32,
    workshop: true,
    concept: t(
      "A paper prototype helps test comprehension and the next intended action with no software. A partner can act as the system by showing a card after each choice. The test does not prove production accessibility, response speed or correct persistence.",
      "Mẫu giấy giúp kiểm người dùng hiểu gì và định làm gì tiếp mà không cần phần mềm. Bạn thử cùng có thể đóng vai hệ thống, đổi thẻ sau mỗi lựa chọn. Cách này không chứng minh khả năng tiếp cận, tốc độ hay việc lưu trạng thái ở bản thật.",
    ),
    method: t(
      "Copy the rows below to paper or show them separately on a screen. Ask the same neutral task in both versions and record interpretation and next action. Test them in different order with two people if possible; label a repeat as familiarisation if the person remembers the first answer.",
      "Chép các dòng dưới ra giấy hoặc hiện riêng từng dòng. Dùng cùng đề trung lập ở cả hai bản và ghi cách hiểu, việc làm tiếp. Nếu có hai người, đổi thứ tự thử; nếu người thứ nhất đã nhớ đáp án, ghi lần sau là đã quen.",
    ),
    worked: t(
      "| Variant | Claim Q38 | Evidence visible |\n| --- | --- | --- |\n| A | Processed | Decision recorded 09:10; payment not confirmed |\n| B | Approved; awaiting payment confirmation | Decision recorded 09:10; no deposit confirmed |\n\nTask: ‘Do you need to upload another receipt? Has the bank confirmed payment? What tells you?’ Success: approval complete, no new upload needed in this case, bank confirmation not yet recorded. If a participant chooses to submit again, record an action error rather than an unexplained low score.",
      "| Mẫu | Hồ sơ Q38 | Bằng chứng nhìn thấy |\n| --- | --- | --- |\n| A | Đã xử lý | Đã ghi quyết định 09:10; chưa xác nhận chi |\n| B | Đã duyệt; đang chờ xác nhận chi | Đã ghi quyết định 09:10; chưa có xác nhận tiền vào |\n\nĐề bài: ‘Có cần tải lại chứng từ không? Ngân hàng đã xác nhận chi chưa? Em dựa vào đâu?’. Đạt nếu hiểu đã duyệt, ca này không cần tải thêm và chưa có xác nhận chi. Nếu người thử chọn nộp lại, ghi lỗi hành động thay vì chấm thấp không lý do.",
    ),
    variation: t(
      "To test reachability with a screen reader, move to a narrow interactive prototype and check that path separately.",
      "Muốn kiểm trình đọc màn hình có đi tới thông báo không, làm đoạn tương tác vừa đủ rồi thử riêng tuyến đó.",
    ),
    practice: [
      t(
        "Add a state for a missing receipt. Give the neutral task, the successful action and a reasonable wrong action.",
        "Thêm trạng thái thiếu chứng từ. Viết đề trung lập, cách làm đạt và một thao tác sai hợp lý.",
      ),
      t(
        "Card: ‘Waiting for replacement of receipt dated 4 May; review paused’. Task: ‘What needs to happen next?’ Success is identifying and replacing that receipt; a plausible wrong action is waiting for payment without submitting proof.",
        "Thẻ: ‘Chờ thay chứng từ ngày 4/5; tạm dừng xét’. Đề: ‘Tiếp theo cần làm gì?’. Đạt nếu nhận ra và gửi bản thay đúng chứng từ; thao tác sai có thể là cứ chờ chi mà không nộp giấy.",
      ),
    ],
    check: [
      t(
        "Which conclusion may a paper task support?",
        "Phép thử mẫu giấy có thể hỗ trợ kết luận nào?",
      ),
      t(
        "Whether the participant understood the displayed state.",
        "Người thử có hiểu trạng thái được đưa không.",
      ),
      t(
        "That a real server will respond quickly.",
        "Máy chủ thật sẽ phản hồi nhanh.",
      ),
      t(
        "That a screen reader can reach every future control.",
        "Trình đọc màn hình đi được tới mọi nút bản sau.",
      ),
    ],
  }),
];
