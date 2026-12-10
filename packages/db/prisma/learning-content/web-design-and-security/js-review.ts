import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Case = readonly [
  observation: Text,
  finding: Text,
  verification: Text,
  mistake: Text,
];

const cases: readonly Case[] = [
  [
    p(
      'The caller passes "8" to a function that requires an integer hour.',
      'Bên gọi truyền "8" vào hàm cần giờ nguyên.',
    ),
    p(
      "The argument is a string, not a number.",
      "Đối số là chuỗi, không phải số.",
    ),
    p(
      "Check the input at its boundary and pass a numeric value.",
      "Kiểm đầu vào tại nơi tiếp nhận rồi truyền giá trị số.",
    ),
    p(
      "Quotation marks do not affect the type of a digit.",
      "Dấu nháy không ảnh hưởng kiểu của chữ số.",
    ),
  ],
  [
    p(
      "A const binding refers to an object that has not been frozen.",
      "Tên khai báo const trỏ tới đối tượng chưa được đóng băng.",
    ),
    p(
      "The binding cannot be reassigned; its property values can still change.",
      "Không thể gán lại tên nhưng vẫn có thể sửa thuộc tính.",
    ),
    p(
      "Test reassignment and a property write as distinct operations.",
      "Thử gán lại tên và sửa thuộc tính như hai thao tác khác nhau.",
    ),
    p(
      "Const alone makes every nested value read-only.",
      "Riêng const làm mọi giá trị lồng bên trong chỉ đọc.",
    ),
  ],
  [
    p(
      "The function logs open but has no return statement.",
      "Hàm in open nhưng không có câu lệnh return.",
    ),
    p(
      "The printed message is an effect; the call returns undefined.",
      "Dòng in là tác động; lời gọi trả undefined.",
    ),
    p(
      "Assert the returned value independently of console output.",
      "Kiểm giá trị trả về độc lập với dòng in trong Console.",
    ),
    p(
      "A logged string automatically becomes the return value.",
      "Chuỗi được in tự trở thành giá trị trả về.",
    ),
  ],
  [
    p(
      "The same service and hour are passed twice to a function that reads no clock or page state.",
      "Truyền cùng dịch vụ và giờ hai lần vào hàm không đọc đồng hồ hay trạng thái trang.",
    ),
    p(
      "A deterministic function can return the same status in both environments.",
      "Hàm xác định có thể trả cùng trạng thái ở cả hai môi trường.",
    ),
    p(
      "Run the same input pair in Node and at the browser integration boundary.",
      "Thử cùng cặp đầu vào ở Node và tại điểm nối với trình duyệt.",
    ),
    p(
      "The function must read the device hour to be usable.",
      "Hàm phải đọc giờ thiết bị thì mới dùng được.",
    ),
  ],
  [
    p(
      "Hours from 0 through 23 are supported. The caller supplies 24.",
      "Giờ hợp lệ từ 0 đến 23. Bên gọi truyền 24.",
    ),
    p(
      "The value is an integer but outside the domain.",
      "Đó là số nguyên nhưng ngoài khoảng cho phép.",
    ),
    p(
      "Check both integrality and the numeric bounds before looking up the service.",
      "Kiểm cả kiểu số nguyên lẫn khoảng trước khi tra dịch vụ.",
    ),
    p("Every integer is a valid hour.", "Mọi số nguyên đều là giờ hợp lệ."),
  ],
  [
    p(
      "The library uses the half-open interval [8, 17).",
      "Thư viện mở trong khoảng nửa kín [8, 17).",
    ),
    p(
      "The library opens at 8 and is closed at 17.",
      "Thư viện mở đúng 8 giờ và đóng đúng 17 giờ.",
    ),
    p(
      "Test both endpoints with numeric arguments.",
      "Dùng đối số dạng số để kiểm cả hai điểm biên.",
    ),
    p("Both endpoints are included.", "Cả hai đầu mút đều được tính."),
  ],
  [
    p(
      "The loop returns unknown-service immediately after its first nonmatching record.",
      "Vòng lặp trả unknown-service ngay sau bản ghi không khớp đầu tiên.",
    ),
    p(
      "A later matching record will never be checked.",
      "Bản ghi khớp ở phía sau sẽ không được xét.",
    ),
    p(
      "Move the fallback after the loop and test an ID in the second row.",
      "Chuyển lệnh trả dự phòng xuống sau vòng rồi kiểm một mã ở dòng thứ hai.",
    ),
    p(
      "One mismatch proves the ID is absent from the array.",
      "Một dòng không khớp chứng minh mã không có trong mảng.",
    ),
  ],
  [
    p(
      "The input is a valid hour but there is no schedule record for archive.",
      "Giờ hợp lệ nhưng không có bản ghi lịch cho archive.",
    ),
    p(
      "The service is unknown, not known to be closed.",
      "Dịch vụ không có trong danh mục, không phải đã biết là đóng.",
    ),
    p(
      "Keep a separate assertion for an unknown service.",
      "Giữ phép kiểm riêng cho mã dịch vụ không có.",
    ),
    p(
      "Any missing service should be reported as verified closed.",
      "Mọi dịch vụ thiếu dữ liệu đều nên báo đã xác nhận đóng.",
    ),
  ],
  [
    p(
      "A new service uses the same opening and closing rule as the first two.",
      "Dịch vụ mới dùng cùng quy tắc mở và đóng như hai dịch vụ đầu.",
    ),
    p(
      "It can be represented as another record rather than a separate branch.",
      "Có thể biểu diễn bằng một bản ghi mới thay vì viết nhánh riêng.",
    ),
    p(
      "Add the record and test both of its boundaries without changing the rule.",
      "Thêm bản ghi rồi kiểm hai điểm biên, không đổi quy tắc chung.",
    ),
    p(
      "A third service necessarily requires a third version of serviceStatus.",
      "Dịch vụ thứ ba nhất thiết phải có phiên bản serviceStatus thứ ba.",
    ),
  ],
  [
    p(
      "Changing < to <= breaks the real closing-time assertion.",
      "Đổi < thành <= làm phép kiểm đúng giờ đóng bị lỗi.",
    ),
    p(
      "The assertion distinguishes the two interval contracts.",
      "Phép kiểm phân biệt được hai quy ước về khoảng.",
    ),
    p(
      "Restore the comparison and rerun the same checks.",
      "Khôi phục dấu so sánh rồi chạy lại đúng bộ kiểm.",
    ),
    p(
      "Remove the closing assertion so unrelated cases can pass.",
      "Bỏ phép kiểm giờ đóng để những ca khác đạt.",
    ),
  ],
  [
    p(
      "The HTML document loads but its module import returns 404.",
      "HTML tải được nhưng tệp mô-đun được nhập trả 404.",
    ),
    p(
      "The browser enhancement cannot initialize from that module graph.",
      "Phần bổ sung của trình duyệt chưa thể khởi chạy do thiếu tệp trong chuỗi mô-đun.",
    ),
    p(
      "Check the relative path and verify that the HTML timetable still works.",
      "Kiểm đường dẫn tương đối và xác nhận bảng giờ HTML vẫn dùng được.",
    ),
    p(
      "Matching the HTML heading text fixes the import.",
      "Sửa chữ tiêu đề HTML cho khớp sẽ làm tệp nhập tải được.",
    ),
  ],
  [
    p(
      "The visitor presses Enter in the number input rather than clicking the submit button.",
      "Người dùng nhấn Enter trong ô số thay vì bấm nút gửi.",
    ),
    p(
      "The control should be handled through the form submission path.",
      "Cần xử lý qua đường gửi của biểu mẫu.",
    ),
    p(
      "Listen for submit on the form and test the keyboard interaction.",
      "Lắng nghe submit trên biểu mẫu rồi thử thao tác bàn phím.",
    ),
    p(
      "Rely only on mouse pointer events on a decorative wrapper.",
      "Chỉ dựa vào sự kiện chuột của phần tử bọc để trang trí.",
    ),
  ],
  [
    p("The required number field is blank.", "Ô số bắt buộc đang trống."),
    p(
      "Normal submission is blocked before the form's submit handler runs.",
      "Lần gửi thông thường bị chặn trước khi bộ xử lý submit chạy.",
    ),
    p(
      "Check the native validity state and confirm no new schedule result appears.",
      "Kiểm trạng thái hợp lệ của trình duyệt và xác nhận không có kết quả giờ mới.",
    ),
    p(
      "Treat the blank as a deliberate choice of midnight.",
      "Coi ô trống là người dùng đã chọn nửa đêm.",
    ),
  ],
  [
    p(
      "The number field displays 8 but field.value is passed directly.",
      "Ô số hiển thị 8 nhưng mã truyền trực tiếp field.value.",
    ),
    p(
      "The DOM value property gives the text representation.",
      "Thuộc tính value của DOM trả dạng chuỗi.",
    ),
    p(
      "Read valueAsNumber and check a blank separately from a valid zero.",
      "Đọc valueAsNumber rồi kiểm riêng ô trống và trường hợp nhập số 0 hợp lệ.",
    ),
    p(
      "Input type number guarantees that value itself has numeric type.",
      "Chỉ cần type=number thì value luôn có kiểu số.",
    ),
  ],
  [
    p(
      "A valid enhanced submission updates the result and leaves the URL unchanged.",
      "Lần gửi hợp lệ khi có mã làm đổi kết quả nhưng giữ nguyên URL.",
    ),
    p(
      "The local handler handled the result and canceled the default navigation.",
      "Bộ xử lý cục bộ đã hiện kết quả và chặn điều hướng mặc định.",
    ),
    p(
      "Confirm the role=status text is correct for the selected service and hour.",
      "Đối chiếu chữ trong role=status với dịch vụ và giờ đã chọn.",
    ),
    p(
      "The browser must have sent the details to a booking database.",
      "Trình duyệt chắc chắn đã gửi thông tin vào cơ sở dữ liệu đặt lịch.",
    ),
  ],
  [
    p(
      "The message still says open after the visitor changes from 8 to 17 but hasn't submitted again.",
      "Thông báo vẫn báo mở sau khi đổi từ 8 sang 17 dù chưa gửi lại.",
    ),
    p(
      "The displayed result refers to the previous input.",
      "Kết quả hiển thị thuộc về đầu vào trước.",
    ),
    p(
      "Clear the status on input and verify a new submit reports the updated result.",
      "Xóa trạng thái lúc đổi ô rồi kiểm lần gửi mới hiện kết quả tương ứng.",
    ),
    p(
      "Leave the stale message because the service label did not change.",
      "Giữ thông báo cũ vì tên dịch vụ không đổi.",
    ),
  ],
  [
    p(
      "The status changes while keyboard focus stays in the hours field.",
      "Thông báo đổi nhưng tiêu điểm bàn phím vẫn ở ô giờ.",
    ),
    p(
      "Advisory feedback does not require moving focus.",
      "Thông báo không khẩn cấp không đòi hỏi chuyển tiêu điểm.",
    ),
    p(
      "Inspect the status role and text; separately confirm focus with the keyboard.",
      "Kiểm vai trò và chữ thông báo, rồi kiểm tiêu điểm riêng bằng bàn phím.",
    ),
    p(
      "A result is accessible only if the script forces focus to it.",
      "Kết quả chỉ tiếp cận được khi mã ép chuyển tiêu điểm sang đó.",
    ),
  ],
  [
    p(
      "Disabling JavaScript leaves a readable timetable and a native GET form.",
      "Khi tắt JavaScript, vẫn đọc được bảng giờ và dùng được biểu mẫu GET.",
    ),
    p(
      "The document provides a fallback independent of the script.",
      "Tài liệu có phương án dự phòng độc lập với mã.",
    ),
    p(
      "Submit a valid fictional hour and verify the query without claiming a calculated status.",
      "Gửi một giờ giả định hợp lệ, kiểm truy vấn nhưng không kết luận có kết quả tính.",
    ),
    p(
      "If the fallback works, the browser must have executed the enhancement.",
      "Phương án dự phòng hoạt động nghĩa là trình duyệt đã chạy phần bổ sung.",
    ),
  ],
  [
    p(
      "A legacy direct selection matches two forms, but one querySelector call returns a single element.",
      "Lệnh chọn trực tiếp kiểu cũ khớp hai biểu mẫu, còn một querySelector chỉ trả một phần tử.",
    ),
    p(
      "The selection scope changed even when the event name stayed the same.",
      "Phạm vi chọn đã đổi dù tên sự kiện vẫn giống.",
    ),
    p(
      "Check the intended count and attach to each form if both need listeners.",
      "Kiểm số biểu mẫu cần xử lý; nếu cần cả hai hãy gắn vào từng biểu mẫu.",
    ),
    p(
      "The same selector characters guarantee the same number of listeners.",
      "Chuỗi bộ chọn giống nhau bảo đảm số bộ xử lý giống nhau.",
    ),
  ],
  [
    p(
      "The new option is labeled Printing, but its value does not match the added printing record ID.",
      "Option mới có chữ Dịch vụ in nhưng value không khớp id printing của bản ghi.",
    ),
    p(
      "The visible label and the stable lookup key are different responsibilities.",
      "Nhãn nhìn thấy và mã dùng để tra cứu đảm nhiệm hai việc khác nhau.",
    ),
    p(
      "Match the option value to the ID and test 10 and 15 through the actual form.",
      "Đặt value khớp id rồi thử 10 và 15 giờ trên biểu mẫu thật.",
    ),
    p(
      "Translating the visible label to English will repair the key.",
      "Dịch nhãn nhìn thấy sang tiếng Anh sẽ sửa được mã.",
    ),
  ],
];

const unrelated = p(
  "Verify only that the HTML title is displayed.",
  "Chỉ kiểm tên trang HTML có xuất hiện.",
);
const appearance = p("Compare only the button colors.", "Chỉ so màu nút.");
const id = webCourseId + "-javascript";

export function javascriptReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          {
            key: "interpret-logic-and-events",
            cases: cases.map(([q, finding, , wrong]) =>
              one(
                p(
                  q[0] + " What does this show?",
                  q[1] + " Điều này cho thấy gì?",
                ),
                finding,
                wrong,
                unrelated,
                appearance,
              ),
            ),
          },
        ],
        medium: [
          {
            key: "connect-the-observation-and-check",
            cases: cases.map(([q, finding, check, wrong]) =>
              both(
                p(
                  q[0] + " Choose the finding and a relevant check.",
                  q[1] + " Chọn kết luận và phép kiểm phù hợp.",
                ),
                finding,
                check,
                wrong,
                unrelated,
              ),
            ),
          },
        ],
        hard: [
          {
            key: "audit-the-browser-claim",
            cases: cases.map(([q, finding, check, wrong]) =>
              both(
                p(
                  `Observed: ${q[0]} Proposed conclusion: “${wrong[0]}” Select a defensible conclusion and the check that supports it.`,
                  `Quan sát: ${q[1]} Kết luận đề xuất: “${wrong[1]}” Chọn kết luận có căn cứ và phép kiểm phù hợp.`,
                ),
                finding,
                check,
                wrong,
                appearance,
              ),
            ),
          },
        ],
        match: cases.slice(0, 10).map(([q, finding]) => [q, finding]),
        diagnose: cases.slice(10).map(([q, , check]) => [q, check]),
      }),
    ],
    "SECTION_REVIEW",
  );
}
