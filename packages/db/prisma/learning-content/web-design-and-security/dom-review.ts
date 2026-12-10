import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Scenario = readonly [
  observation: Text,
  finding: Text,
  next: Text,
  mistake: Text,
];
const scenarios: readonly Scenario[] = [
  [
    p(
      "The script creates an li but does not attach it to the document.",
      "Mã tạo li nhưng chưa gắn vào tài liệu.",
    ),
    p(
      "The created node is not yet part of the displayed list.",
      "Nút vừa tạo chưa thuộc danh sách đang hiển thị.",
    ),
    p(
      "Check the intended parent and insert the finished item.",
      "Kiểm phần tử cha cần dùng rồi chèn mục hoàn chỉnh.",
    ),
    p(
      "Creating an element automatically adds it to the document body.",
      "Tạo phần tử là tự thêm vào thân trang.",
    ),
  ],
  [
    p(
      "The input is a plain room label intended for one list item.",
      "Đầu vào là nhãn phòng dạng chữ để hiện trong một mục.",
    ),
    p(
      "The label is display text, not a description of page structure.",
      "Nhãn dùng để hiển thị, không mô tả cấu trúc trang.",
    ),
    p(
      "Create the li explicitly and assign the label with textContent.",
      "Tạo li tường minh rồi gán nhãn bằng textContent.",
    ),
    p(
      "The label should decide what element the browser constructs.",
      "Nhãn nên tự quyết định trình duyệt tạo phần tử nào.",
    ),
  ],
  [
    p(
      "A two-row file is loaded twice and four rows appear.",
      "Tệp hai bản ghi được tải hai lần, kết quả hiện bốn mục.",
    ),
    p(
      "The rendering path is retaining rows from the previous result.",
      "Đường hiển thị đang giữ các mục của lần trước.",
    ),
    p(
      "Replace the list children and verify a repeat load still shows two.",
      "Thay các phần tử con và kiểm lần tải lặp vẫn có hai mục.",
    ),
    p(
      "The request must have returned four distinct records.",
      "Yêu cầu chắc chắn đã trả bốn bản ghi khác nhau.",
    ),
  ],
  [
    p(
      "The no-script page still shows two room details.",
      "Trang không có mã JavaScript vẫn hiện thông tin hai phòng.",
    ),
    p(
      "The room details are part of the HTML baseline.",
      "Thông tin phòng thuộc phần HTML nền.",
    ),
    p(
      "Check that the unavailable load control is not offered in this mode.",
      "Kiểm chế độ này không hiện nút tải chưa dùng được.",
    ),
    p(
      "The script must have run even though it was disabled.",
      "Mã chắc đã chạy dù bị tắt.",
    ),
  ],
  [
    p(
      "The JSON file has loaded, but the Vietnamese page shows English labels.",
      "Tệp JSON tải được nhưng trang tiếng Việt hiện nhãn tiếng Anh.",
    ),
    p(
      "Transport succeeded; the chosen display language is wrong.",
      "Truyền dữ liệu thành công; sai ở bước chọn ngôn ngữ hiển thị.",
    ),
    p(
      "Check the page language and the selected label property.",
      "Kiểm ngôn ngữ trang và thuộc tính nhãn được chọn.",
    ),
    p(
      "A successful response always renders the correct language.",
      "Phản hồi thành công luôn hiển thị đúng ngôn ngữ.",
    ),
  ],
  [
    p(
      "A valid second response has zero records after a previously populated load.",
      "Phản hồi thứ hai hợp lệ nhưng không có bản ghi, sau lần trước có dữ liệu.",
    ),
    p(
      "The current result is empty; old notices should not remain.",
      "Kết quả hiện tại rỗng; không nên giữ các thông báo cũ.",
    ),
    p(
      "Verify both the empty status and an empty list.",
      "Kiểm cả thông báo rỗng và danh sách đã rỗng.",
    ),
    p(
      "Showing old notices verifies the new response was populated.",
      "Hiện thông báo cũ chứng minh phản hồi mới có dữ liệu.",
    ),
  ],
  [
    p(
      "The server returns 404 for the requested JSON file.",
      "Máy chủ trả 404 cho tệp JSON được yêu cầu.",
    ),
    p(
      "The Response is available but its ok flag is false.",
      "Có đối tượng Response nhưng cờ ok là false.",
    ),
    p(
      "Report unavailable data rather than assuming the file held no records.",
      "Báo chưa đọc được dữ liệu thay vì cho rằng tệp không có bản ghi.",
    ),
    p(
      "A 404 Response is the same as a successful empty JSON array.",
      "Phản hồi 404 giống mảng JSON rỗng thành công.",
    ),
  ],
  [
    p(
      "Network shows a successful response, but the body is not valid JSON.",
      "Network báo phản hồi thành công nhưng nội dung không phải JSON hợp lệ.",
    ),
    p(
      "The body decoder can fail after successful transport.",
      "Bước giải mã nội dung có thể lỗi dù truyền dữ liệu thành công.",
    ),
    p(
      "Handle the decoding error and compare with an intentionally empty fixture.",
      "Xử lý lỗi giải mã rồi so với tệp rỗng được chủ ý tạo.",
    ),
    p(
      "Response.ok proves response.json cannot fail.",
      "Response.ok chứng minh response.json không thể lỗi.",
    ),
  ],
  [
    p(
      "JSON decoding returns an object with a rows key, while the reader expects an array.",
      "Đọc JSON ra đối tượng có khóa rows trong khi bộ đọc cần mảng.",
    ),
    p(
      "The file is syntactically valid but does not match the contracted shape.",
      "Tệp đúng cú pháp nhưng không khớp cấu trúc đã quy định.",
    ),
    p(
      "Check the decoded value before trying to render any records.",
      "Kiểm giá trị đã đọc trước khi hiển thị bản ghi.",
    ),
    p(
      "Every valid JSON value is a valid notice list.",
      "Giá trị JSON hợp lệ nào cũng là danh sách thông báo hợp lệ.",
    ),
  ],
  [
    p(
      "A record has an English label and room but no Vietnamese label.",
      "Một bản ghi có nhãn tiếng Anh và phòng nhưng thiếu nhãn tiếng Việt.",
    ),
    p(
      "It does not meet the shared bilingual record contract.",
      "Bản ghi không đáp ứng cấu trúc song ngữ chung.",
    ),
    p(
      "Supply both nonempty labels and verify the record in each locale.",
      "Cung cấp cả hai nhãn không rỗng rồi kiểm ở từng ngôn ngữ.",
    ),
    p(
      "A valid English label means the record is complete in both languages.",
      "Có nhãn tiếng Anh hợp lệ là bản ghi đã đủ cho cả hai ngôn ngữ.",
    ),
  ],
  [
    p(
      "A slow load is followed by another Enter on the same button.",
      "Trong khi tải chậm, người dùng nhấn Enter thêm lần nữa trên cùng nút.",
    ),
    p(
      "A second activation should not start duplicate work while pending.",
      "Lần kích hoạt thứ hai không nên mở yêu cầu trùng khi còn chờ.",
    ),
    p(
      "Check that the pending guard leaves only one request in Network.",
      "Kiểm điều kiện chặn khi chờ để Network chỉ có một yêu cầu.",
    ),
    p(
      "A pending button must always start a second independent load.",
      "Nút đang chờ luôn phải mở thêm một lượt tải riêng.",
    ),
  ],
  [
    p(
      "The button sets aria-disabled but the callback has no pending guard.",
      "Nút đặt aria-disabled nhưng hàm xử lý không kiểm đang chờ.",
    ),
    p(
      "The accessibility state alone does not stop the callback.",
      "Riêng trạng thái trợ năng không chặn hàm xử lý.",
    ),
    p(
      "Keep the announced state and add a guard for repeated activation.",
      "Giữ trạng thái thông báo và thêm điều kiện chặn thao tác lặp.",
    ),
    p(
      "ARIA automatically cancels click and keyboard events.",
      "ARIA tự hủy sự kiện chuột và bàn phím.",
    ),
  ],
  [
    p(
      "A response fails, and afterward the control still refuses all retries.",
      "Phản hồi lỗi, sau đó điều khiển vẫn từ chối mọi lần thử lại.",
    ),
    p(
      "The terminal error path did not restore the control.",
      "Nhánh kết thúc do lỗi chưa khôi phục điều khiển.",
    ),
    p(
      "Clear the pending guard in cleanup and retry after restoring the file.",
      "Bỏ chặn khi dọn dẹp rồi thử lại sau khi khôi phục tệp.",
    ),
    p(
      "Reading the visible error text is enough to verify retry.",
      "Chỉ đọc thông báo lỗi là đủ kiểm thử lại.",
    ),
  ],
  [
    p(
      "The format changes from JSON to XML with a previous result still visible.",
      "Đổi từ JSON sang XML trong khi kết quả cũ vẫn hiện.",
    ),
    p(
      "The existing rows describe the previous choice until the new load completes.",
      "Các mục cũ mô tả lựa chọn trước cho đến khi lần tải mới xong.",
    ),
    p(
      "Clear the old state on selection change and then load the chosen format.",
      "Xóa trạng thái cũ khi đổi lựa chọn rồi tải định dạng đã chọn.",
    ),
    p(
      "The old rows can be considered verified XML before requesting XML.",
      "Có thể coi mục cũ là kết quả XML đã kiểm trước khi yêu cầu XML.",
    ),
  ],
  [
    p(
      "The XML response body has a missing closing element.",
      "Nội dung XML thiếu thẻ đóng.",
    ),
    p(
      "The parser cannot read it as a well-formed document.",
      "Bộ phân tích không đọc được thành tài liệu đúng cú pháp.",
    ),
    p(
      "Check for a parser error before inspecting records.",
      "Kiểm lỗi phân tích trước khi đọc các bản ghi.",
    ),
    p(
      "A missing closing tag creates a successful empty list.",
      "Thiếu thẻ đóng làm danh sách rỗng thành công.",
    ),
  ],
  [
    p(
      "An XML document has a well-formed inventory root instead of notices.",
      "Một tài liệu XML đúng cú pháp có gốc inventory thay cho notices.",
    ),
    p(
      "It uses the wrong document contract for this reader.",
      "Tài liệu không đúng cấu trúc mà bộ đọc này cần.",
    ),
    p(
      "Check the root name before mapping any children.",
      "Kiểm tên gốc trước khi ánh xạ phần tử con.",
    ),
    p(
      "A well-formed document always matches the app's XML vocabulary.",
      "XML đúng cú pháp luôn khớp bộ từ vựng của ứng dụng.",
    ),
  ],
  [
    p(
      "One notice has room on the element and en and vi child elements.",
      "Một notice có room ngay trên phần tử và hai phần tử con en, vi.",
    ),
    p(
      "The room is an attribute; the labels are text in child elements.",
      "Phòng là thuộc tính; nhãn là chữ trong phần tử con.",
    ),
    p(
      "Extract the attribute and both labels before handing off to the renderer.",
      "Đọc thuộc tính và cả hai nhãn trước khi chuyển cho bộ hiển thị.",
    ),
    p(
      "The two language elements are attributes of the notice.",
      "Hai phần tử ngôn ngữ là thuộc tính của notice.",
    ),
  ],
  [
    p(
      "The well-formed XML root is notices and has no records.",
      "XML đúng cú pháp có gốc notices và không có bản ghi.",
    ),
    p(
      "This is a valid empty source under the fixture contract.",
      "Đây là nguồn rỗng hợp lệ theo cấu trúc của bài.",
    ),
    p(
      "Verify the empty message and zero items, not an error message.",
      "Kiểm thông báo rỗng và không có mục, không phải báo lỗi.",
    ),
    p(
      "Any document without records should be reported as malformed.",
      "Tài liệu không có bản ghi phải bị báo sai cú pháp.",
    ),
  ],
  [
    p(
      "The matching JSON and XML sources use different syntax but list the same records.",
      "Hai nguồn JSON và XML khác cú pháp nhưng có cùng các bản ghi.",
    ),
    p(
      "Their outputs should agree once mapped into the same record shape.",
      "Kết quả nên giống nhau sau khi ánh xạ sang cùng cấu trúc bản ghi.",
    ),
    p(
      "Compare the exact texts and order in one locale using both readers.",
      "Dùng hai bộ đọc rồi so đúng chữ và thứ tự trong cùng ngôn ngữ.",
    ),
    p(
      "Use byte counts instead of comparing the rendered records.",
      "So số byte thay cho đối chiếu bản ghi hiển thị.",
    ),
  ],
  [
    p(
      "A retry after restoring edited XML shows the new third row without a page reload.",
      "Thử lại sau khi khôi phục XML đã sửa thấy mục thứ ba mới mà không tải lại trang.",
    ),
    p(
      "The restored source was read and the current results were rendered.",
      "Nguồn đã khôi phục được đọc và kết quả mới được hiển thị.",
    ),
    p(
      "Verify the room and label in both languages against the amended fixture.",
      "So phòng và nhãn ở cả hai ngôn ngữ với tệp đã sửa.",
    ),
    p(
      "Keeping the old error message would also prove recovery.",
      "Giữ thông báo lỗi cũ cũng chứng minh đã phục hồi.",
    ),
  ],
];

const unrelated = p(
  "Check only the browser's tab title.",
  "Chỉ kiểm tên tab của trình duyệt.",
);
const appearance = p(
  "Use button color as the only evidence.",
  "Chỉ lấy màu nút làm bằng chứng.",
);
const id = webCourseId + "-dom-async";

export function domAsyncReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          {
            key: "identify-dom-and-response-state",
            cases: scenarios.map(([q, finding, , wrong]) =>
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
            key: "connect-state-to-direct-evidence",
            cases: scenarios.map(([q, finding, check, wrong]) =>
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
            key: "audit-a-data-loading-claim",
            cases: scenarios.map(([q, finding, check, wrong]) =>
              both(
                p(
                  `Observed: ${q[0]} Proposed claim: “${wrong[0]}” Select the defensible finding and follow-up.`,
                  `Quan sát: ${q[1]} Nhận định đề xuất: “${wrong[1]}” Chọn kết luận có căn cứ và bước kiểm tiếp.`,
                ),
                finding,
                check,
                wrong,
                appearance,
              ),
            ),
          },
        ],
        match: scenarios.slice(0, 10).map(([q, finding]) => [q, finding]),
        diagnose: scenarios.slice(10).map(([q, , check]) => [q, check]),
      }),
    ],
    "SECTION_REVIEW",
  );
}
