import { baLesson, reading, t } from "./model";

export const prototypeTrials = [
  baLesson({
    key: "test-keyboard-use-and-text-error-recovery",
    title: t(
      "Check keyboard access and understandable error recovery",
      "Kiểm thao tác bàn phím và cách hiểu, sửa lỗi",
    ),
    minutes: 31,
    concept: t(
      "A visible control is not evidence that it is operable with a keyboard. An error indicator that only changes colour does not describe an input error in text. In a prototype, distinguish what can be observed in the interaction from full accessibility conformance, which needs wider testing.",
      "Nhìn thấy nút không chứng minh dùng được bằng bàn phím. Chỉ đổi màu chưa nói bằng chữ ô nào sai và sai gì. Khi thử mẫu, tách phần quan sát được trong thao tác khỏi kết luận đáp ứng toàn bộ tiêu chuẩn tiếp cận, vốn cần nhiều phép kiểm hơn.",
    ),
    method: t(
      "Start with the keyboard only. Follow the visible focus through needed controls and test activation, error and recovery. Check that the error identifies the field and explains how to proceed. Record the path, original input and any help. Use a separate check for screen reader announcement rather than treating visual text as proof of it.",
      "Bắt đầu chỉ dùng bàn phím. Theo vị trí đang được chọn qua các điều khiển cần dùng; thử kích hoạt, gây lỗi và sửa. Kiểm thông báo nêu đúng trường và chỉ cách làm tiếp. Ghi tuyến thao tác, đầu vào ban đầu và lần được nhắc. Muốn biết trình đọc màn hình có đọc lỗi phải kiểm riêng; thấy chữ chưa chứng minh được.",
    ),
    reading: reading(
      "W3C WCAG 2.2 Understanding SC 2.1.1 and 3.3.1",
      "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html",
      t(
        "Use the keyboard criterion with [Error Identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) to label which observation supports which requirement.",
        "Đọc tiêu chí bàn phím và [Nhận diện lỗi](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), rồi chỉ ra mỗi quan sát giúp kiểm yêu cầu nào.",
      ),
    ),
    worked: t(
      "Tab reaches the claim input and the lookup control. Enter submits. A blank ID produces only a red border until the participant uses a mouse to open help. The activation path worked for the tested controls, but the error recovery did not: the field and error must be stated in text and the explanation must be reachable without a mouse. Re-run the empty case, then restore a valid ID. No single pass proves conformance across the whole site.",
      "Tab đến được ô mã và nút tra. Enter gửi. Khi để trống mã, chỉ có viền đỏ cho đến lúc người thử dùng chuột mở trợ giúp. Kích hoạt bằng phím ở các nút đã thử thì được, nhưng sửa lỗi chưa đạt: phải nêu ô lỗi và lý do bằng chữ, đọc được mà không cần chuột. Thử lại trường hợp trống rồi nhập mã hợp lệ. Một ca đạt không chứng minh cả trang đạt chuẩn.",
    ),
    variation: t(
      "A hidden tooltip that appears only on hover may not help a keyboard user. Test discovery and access to the guidance with the same input method used for the main task.",
      "Chú thích chỉ hiện khi rê chuột có thể không giúp người dùng bàn phím. Thử xem họ có tìm và đọc được chỉ dẫn bằng đúng cách nhập của bài chính không.",
    ),
    practice: [
      t(
        "A prototype shows 'Error' at the top after submission. Design two checks that reveal whether recovery works.",
        "Mẫu hiện ‘Lỗi’ ở đầu trang sau khi gửi. Thiết kế hai phép kiểm để biết người dùng sửa được không.",
      ),
      t(
        "Use the keyboard to find and return to the invalid field without losing other entries. Confirm the message names the field and describes what is wrong; enter corrected input and verify the intended result. Check assistive announcements separately.",
        "Dùng phím tìm và quay lại đúng ô sai mà không mất phần đã nhập. Kiểm câu chữ nêu ô nào và sai gì; sửa rồi xem có ra kết quả đúng không. Kiểm thông báo qua công cụ hỗ trợ riêng.",
      ),
    ],
    check: [
      t(
        "Which observation directly tests whether a keyboard user can complete the task?",
        "Quan sát nào trực tiếp kiểm người dùng bàn phím hoàn tất được việc?",
      ),
      t(
        "Perform the whole task using the keyboard, with no mouse intervention.",
        "Thực hiện trọn việc bằng bàn phím, không dùng chuột.",
      ),
      t("Check that a keyboard icon appears.", "Kiểm có biểu tượng bàn phím."),
      t(
        "Read that a mouse user completed the same task.",
        "Đọc kết quả người dùng chuột đã hoàn thành.",
      ),
    ],
  }),
  baLesson({
    key: "separate-task-success-from-opinion-and-assistance",
    title: t(
      "Record what people did, what they said, and what help they got",
      "Tách việc người thử làm, lời họ nói và mức trợ giúp",
    ),
    minutes: 26,
    concept: t(
      "Observed behavior, stated preference, and moderator assistance are distinct observations. A participant can like an interface and still take the wrong action. If assistance changes the task result, keep assisted completion separate rather than using it as proof of independent success.",
      "Thao tác quan sát được, ý thích được nêu và trợ giúp của người dẫn là ba loại thông tin khác nhau. Người thử thích giao diện vẫn có thể làm sai. Nếu được nhắc mới hoàn thành, ghi đạt có trợ giúp, không coi là tự làm được.",
    ),
    method: t(
      "Define categories with a reproducible rule. Capture starting state, outcome, action taken and assistance as separate fields. Report numbers with denominators and describe recruitment. When comparing versions, account for order and prior exposure; avoid changing both task phrasing and interface at once.",
      "Đặt quy tắc phân loại để người khác dùng lại được. Ghi riêng trạng thái ban đầu, kết quả, thao tác và trợ giúp. Báo số kèm mẫu số và cách mời người thử. Khi so bản, xem ảnh hưởng thứ tự và việc đã quen mẫu; tránh đổi cả câu giao việc và giao diện cùng lúc.",
    ),
    worked: t(
      "In a five-person exercise, three independently find the correct case state; one succeeds after the moderator points to the status list; one says the page is easy but gives the wrong next action. Report 3/5 unassisted, 1/5 assisted and 1/5 incorrect. The compliment is a preference note. Do not report 4/5 independent or delete the wrong action.",
      "Trong ca thử năm người, ba tự tìm đúng trạng thái; một làm được sau khi được chỉ danh sách; một nói trang dễ dùng nhưng chọn sai việc làm tiếp. Báo 3/5 tự đạt, 1/5 đạt có nhắc, 1/5 hiểu sai. Lời khen ghi riêng là ý kiến. Không báo 4/5 tự đạt hay bỏ thao tác sai.",
    ),
    variation: t(
      "The same participant may improve on the second screen because they learned the task in the first trial. Rotate order or recruit fresh users before attributing every improvement to the new version.",
      "Cùng người thử có thể giỏi hơn ở màn hình thứ hai vì đã học thao tác ở lần đầu. Đổi thứ tự giữa các nhóm hoặc mời người mới trước khi quy mọi cải thiện cho bản mới.",
    ),
    practice: [
      t(
        "Six participants try a case. Two succeed alone, two after a hint, one abandons it and one selects the wrong withdrawal reason. Report independent success and one useful revision question.",
        "Sáu người làm một ca. Hai tự đạt, hai đạt sau khi nhắc, một bỏ dở, một chọn sai lý do rút. Báo tỷ lệ tự đạt và một câu hỏi để sửa mẫu.",
      ),
      t(
        "Independent success is 2/6. Inspect which cue the two prompted users needed and how withdrawal options are distinguished. Retest using the same task without hints; keep the abandoned case in the denominator.",
        "Tự đạt 2/6. Xem hai người được nhắc thiếu dấu hiệu gì và các lý do rút được phân biệt ra sao. Thử lại cùng đề, không nhắc; vẫn tính người bỏ dở trong mẫu số.",
      ),
    ],
    check: [
      t(
        "A participant got the right output after the moderator named the button. How do you record the outcome?",
        "Người thử ra đúng kết quả sau khi được chỉ tên nút. Ghi kết quả thế nào?",
      ),
      t("Success with assistance.", "Đạt có trợ giúp."),
      t("Unassisted success.", "Tự đạt."),
      t("Omit the trial.", "Bỏ lần thử khỏi báo cáo."),
    ],
  }),
  baLesson({
    key: "derive-an-as-is-rule-from-observed-behavior",
    title: t(
      "Infer an existing business rule from authorised samples",
      "Suy quy tắc hệ thống cũ từ mẫu được phép kiểm",
    ),
    minutes: 28,
    concept: t(
      "In business analysis, reverse engineering can mean reconstructing the observable rules of an existing service from authorised records, demonstrations and input/output samples. A candidate rule explains the cases you tested; an approved policy states what should happen. Do not confuse the two or claim to know the internal implementation.",
      "Trong phân tích nghiệp vụ, tìm hiểu ngược hệ thống là dựng lại quy tắc quan sát được từ bản ghi được phép, thao tác trình diễn và mẫu đầu vào, đầu ra. Quy tắc suy ra giải thích các ca đã kiểm; quy định đã duyệt nói điều phải làm. Không đánh đồng hai loại hay khẳng định biết mã chạy bên trong.",
    ),
    method: t(
      "Start with an approved export or demo, not an unauthorized system. Keep other inputs constant as you compare one boundary. Record exact observations and competing explanations. Check the effective rule and ask a domain owner about conflicts before carrying observed behavior forward.",
      "Bắt đầu từ tệp xuất hoặc bản trình diễn được phép, không truy cập hệ thống chưa được phép. Giữ đầu vào khác như nhau khi kiểm một ranh giới. Ghi kết quả chính xác và các cách giải thích còn có thể đúng. Xem quy tắc hiệu lực và hỏi người phụ trách khi mâu thuẫn, rồi mới quyết có giữ cách chạy cũ không.",
    ),
    worked: t(
      "With all other fields identical, examples below 500,000 VND go through a single review, while examples at and above 500,000 go through two. A plausible threshold is ‘at least 500,000’. The archived procedure says ‘above 500,000’. At exactly 500,000 the two differ. Confirm which version applies, capture a paired test at the boundary, and do not assume the observed rule should be reproduced.",
      "Giữ các trường khác như nhau: dưới 500.000 đồng qua một lượt xét; bằng hoặc cao hơn 500.000 qua hai. Giả thuyết hệ thống là ‘từ 500.000 trở lên’. Quy trình lưu cũ ghi ‘trên 500.000’. Đúng 500.000 thì hai cách cho khác nhau. Xác nhận bản nào áp dụng, giữ ca kiểm sát ngưỡng và không mặc định bản mới phải sao chép cách cũ.",
    ),
    variation: t(
      "If amount and service channel changed together, either could explain the routing. Request a controlled pair from the same channel before suggesting an amount rule.",
      "Nếu số tiền và kênh đổi cùng lúc, cả hai đều có thể giải thích đổi luồng. Xin một cặp cùng kênh trước khi đề xuất quy tắc theo tiền.",
    ),
    practice: [
      t(
        "An old service displays ‘Returned’ on two cases after different actors finish. Both also have missing proof. Propose a discriminating check.",
        "Hệ thống cũ hiện ‘Trả lại’ sau khi hai vai trò khác nhau hoàn tất. Cả hai hồ sơ đều thiếu chứng từ. Đề nghị phép đối chiếu phân biệt được nguyên nhân.",
      ),
      t(
        "Use approved examples with complete and missing proof under the same role, then compare roles at the same evidence state. Inspect event or reason codes before attributing the label to either input.",
        "Dùng mẫu được phép, trong cùng vai trò so đủ với thiếu giấy; rồi giữ cùng tình trạng giấy và đổi vai trò. Đọc mốc hoặc mã lý do trước khi quy nhãn cho đầu vào nào.",
      ),
    ],
    check: [
      t(
        "What does an observed legacy decision prove by itself?",
        "Một quyết định quan sát ở hệ thống cũ tự nó chứng minh được gì?",
      ),
      t(
        "That this approved observation exhibited that outcome in its stated conditions.",
        "Ca được phép quan sát đã cho kết quả đó với các điều kiện nêu.",
      ),
      t(
        "That the behaviour is required by current policy.",
        "Hành vi đó bắt buộc theo chính sách hiện hành.",
      ),
      t(
        "That all untested combinations behave the same.",
        "Mọi kết hợp chưa thử cũng chạy y như vậy.",
      ),
    ],
  }),
];
