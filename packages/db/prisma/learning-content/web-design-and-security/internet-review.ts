import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Trace = {
  label: Text;
  observation: Text;
  meaning: Text;
  next: Text;
  mistaken: Text;
};
const traces: readonly Trace[] = [
  {
    label: p("Directory load", "Tải trang danh mục"),
    observation: p(
      "GET /index.html returns 200 with text/html.",
      "GET /index.html trả 200 kèm text/html.",
    ),
    meaning: p(
      "The requested HTML document was returned.",
      "Máy chủ đã trả tài liệu HTML được yêu cầu.",
    ),
    next: p(
      "Check linked resources in separate rows.",
      "Kiểm các tài nguyên liên kết ở dòng riêng.",
    ),
    mistaken: p(
      "All stylesheet requests also succeeded.",
      "Mọi yêu cầu CSS cũng đã thành công.",
    ),
  },
  {
    label: p("Missing stylesheet", "Thiếu tệp định kiểu"),
    observation: p(
      "The document is 200; GET /site.css returns 404.",
      "Tài liệu trả 200; GET /site.css trả 404.",
    ),
    meaning: p(
      "The document loaded but the stylesheet was not found at that path.",
      "Tài liệu đã tải nhưng không tìm thấy CSS tại đường dẫn đó.",
    ),
    next: p(
      "Check the stylesheet name and served directory.",
      "Kiểm tên tệp CSS và thư mục máy chủ đang phục vụ.",
    ),
    mistaken: p(
      "No HTTP response from the server exists.",
      "Máy chủ không hề gửi phản hồi HTTP.",
    ),
  },
  {
    label: p("Connection refused", "Kết nối bị từ chối"),
    observation: p(
      "The browser has no HTTP response when it opens the loopback address.",
      "Trình duyệt không nhận được phản hồi HTTP khi mở địa chỉ vòng lặp.",
    ),
    meaning: p(
      "There is no response status to interpret.",
      "Không có mã phản hồi để diễn giải.",
    ),
    next: p(
      "Check whether the local process is listening at the written host and port.",
      "Kiểm xem tiến trình cục bộ có lắng nghe đúng địa chỉ và cổng không.",
    ),
    mistaken: p(
      "The server must have returned 404.",
      "Máy chủ chắc chắn đã trả 404.",
    ),
  },
  {
    label: p("Different port", "Khác cổng"),
    observation: p(
      "Both URLs use http and 127.0.0.1, but one uses port 8765 and one uses 8766.",
      "Hai URL đều dùng http và 127.0.0.1, nhưng một cổng 8765 và một cổng 8766.",
    ),
    meaning: p(
      "The two URLs are on different origins.",
      "Hai URL thuộc hai nguồn Web khác nhau.",
    ),
    next: p(
      "Use the port of the local process running the directory.",
      "Dùng cổng của tiến trình đang chạy danh mục trên máy.",
    ),
    mistaken: p(
      "Sharing an IP address guarantees one origin.",
      "Cùng IP bảo đảm cùng nguồn Web.",
    ),
  },
  {
    label: p("Fragment navigation", "Di chuyển tới đoạn neo"),
    observation: p(
      "The address changes from /index.html#lib to /index.html#desk.",
      "Địa chỉ đổi từ /index.html#lib sang /index.html#desk.",
    ),
    meaning: p("Only the fragment changed.", "Chỉ phần neo thay đổi."),
    next: p(
      "Inspect the destination element ID in the current document.",
      "Kiểm ID của phần tử đích trong tài liệu hiện tại.",
    ),
    mistaken: p(
      "The server must read a file named desk.",
      "Máy chủ phải đọc một tệp tên desk.",
    ),
  },
  {
    label: p("A query on a static page", "Tham số trên trang tĩnh"),
    observation: p(
      "The server returns the same HTML for /hours.html?day=mon and /hours.html?day=tue.",
      "Máy chủ trả cùng HTML cho /hours.html?day=mon và /hours.html?day=tue.",
    ),
    meaning: p(
      "The query values do not necessarily select different static representations.",
      "Giá trị truy vấn không nhất thiết chọn hai nội dung tĩnh khác nhau.",
    ),
    next: p(
      "Check whether the project defines any logic for the day parameter.",
      "Kiểm dự án có xử lý tham số day hay không.",
    ),
    mistaken: p(
      "The query values are part of the filename.",
      "Giá trị truy vấn là một phần tên tệp.",
    ),
  },
  {
    label: p("URL with a numeric host", "URL dùng địa chỉ số"),
    observation: p(
      "The classroom URL uses the IPv4 address 127.0.0.1 directly.",
      "URL bài thực hành ghi trực tiếp địa chỉ IPv4 127.0.0.1.",
    ),
    meaning: p(
      "A public DNS lookup is not needed for that host.",
      "Không cần tra DNS công khai cho máy chủ đó.",
    ),
    next: p(
      "Keep the address on loopback and verify the port in the terminal.",
      "Giữ địa chỉ vòng lặp và kiểm cổng ở cửa sổ lệnh.",
    ),
    mistaken: p(
      "The address automatically publishes the page to the internet.",
      "Địa chỉ đó tự đưa trang ra internet.",
    ),
  },
  {
    label: p("Named host already resolves", "Tên máy chủ đã phân giải"),
    observation: p(
      "The hostname resolves and the server returns 404 for /hours.html.",
      "Tên máy chủ phân giải được và máy chủ trả 404 cho /hours.html.",
    ),
    meaning: p(
      "Both name resolution and an HTTP exchange occurred.",
      "Đã tra tên và đã có trao đổi HTTP.",
    ),
    next: p(
      "Inspect the requested file path or route.",
      "Kiểm đường dẫn tệp hoặc tuyến xử lý được yêu cầu.",
    ),
    mistaken: p(
      "Resolving a hostname proves the requested file exists.",
      "Tra được tên là đã chứng minh tệp tồn tại.",
    ),
  },
  {
    label: p("HEAD check", "Kiểm bằng HEAD"),
    observation: p(
      "HEAD /hours.html returns 200 with headers but no body.",
      "HEAD /hours.html trả 200 kèm tiêu đề nhưng không có thân.",
    ),
    meaning: p(
      "The response shape is expected for HEAD.",
      "Dạng phản hồi đó phù hợp với HEAD.",
    ),
    next: p(
      "Issue a normal GET to inspect the document content.",
      "Dùng GET thông thường để xem nội dung tài liệu.",
    ),
    mistaken: p(
      "An empty response body proves the document has no text.",
      "Không có thân phản hồi chứng minh tài liệu không có chữ.",
    ),
  },
  {
    label: p("Local form", "Biểu mẫu cục bộ"),
    observation: p(
      "An HTML form is added to a directory served only as static files.",
      "Thêm biểu mẫu HTML vào danh mục chỉ được phục vụ dưới dạng tệp tĩnh.",
    ),
    meaning: p(
      "The markup alone does not implement a submission handler.",
      "Chỉ có mã biểu mẫu chưa tạo bộ xử lý dữ liệu gửi.",
    ),
    next: p(
      "Keep this exercise read-only and identify the missing application responsibility.",
      "Giữ bài này chỉ đọc và xác định phần xử lý ứng dụng còn thiếu.",
    ),
    mistaken: p(
      "The browser automatically writes submitted records into the project folder.",
      "Trình duyệt tự ghi hồ sơ đã gửi vào thư mục dự án.",
    ),
  },
  {
    label: p("File-manager preview", "Mở từ trình quản lý tệp"),
    observation: p(
      "The page opens and the address starts with file:.",
      "Trang mở được và địa chỉ bắt đầu bằng file:.",
    ),
    meaning: p(
      "The browser displayed a local file without testing an HTTP server.",
      "Trình duyệt hiện tệp cục bộ nhưng chưa kiểm máy chủ HTTP.",
    ),
    next: p(
      "Open the matching loopback HTTP address for a request trace.",
      "Mở địa chỉ HTTP vòng lặp tương ứng để xem nhật ký yêu cầu.",
    ),
    mistaken: p(
      "The visible page proves the loopback server responded 200.",
      "Trang hiển thị chứng minh máy chủ vòng lặp đã trả 200.",
    ),
  },
  {
    label: p("HTTPS missing page", "Thiếu trang qua HTTPS"),
    observation: p(
      "The browser accepts the public site's certificate and receives 404 for one path.",
      "Trình duyệt chấp nhận chứng chỉ của trang công khai và nhận 404 cho một đường dẫn.",
    ),
    meaning: p(
      "A protected connection can successfully carry an HTTP not-found response.",
      "Kết nối được bảo vệ vẫn có thể truyền phản hồi không tìm thấy.",
    ),
    next: p(
      "Investigate the path without changing certificate settings.",
      "Kiểm đường dẫn mà không đổi thiết lập chứng chỉ.",
    ),
    mistaken: p(
      "The 404 means the certificate must have failed.",
      "Mã 404 có nghĩa chứng chỉ đã kiểm không đạt.",
    ),
  },
  {
    label: p(
      "Public certificate warning",
      "Cảnh báo chứng chỉ trang công khai",
    ),
    observation: p(
      "A public URL shows a certificate warning before the document loads.",
      "URL công khai báo lỗi chứng chỉ trước khi tải tài liệu.",
    ),
    meaning: p(
      "The browser has not established a trusted connection for this URL.",
      "Trình duyệt chưa thiết lập kết nối tin cậy cho URL.",
    ),
    next: p(
      "Ask the site owner to correct the deployment; do not bypass the warning.",
      "Báo người quản lý sửa triển khai; không bỏ qua cảnh báo.",
    ),
    mistaken: p(
      "The warning proves the document was deleted.",
      "Cảnh báo chứng minh tài liệu đã bị xóa.",
    ),
  },
  {
    label: p("Static source edit", "Sửa mã nguồn tĩnh"),
    observation: p(
      "Editing saved hours.html changes what the next uncached request displays.",
      "Sửa hours.html làm nội dung đổi ở lượt tải kế tiếp không lấy từ bộ đệm.",
    ),
    meaning: p(
      "The observed change is consistent with serving the edited file.",
      "Biến động phù hợp với việc phục vụ tệp vừa sửa.",
    ),
    next: p(
      "Verify the response content matches the saved document.",
      "Đối chiếu nội dung phản hồi với tài liệu đã lưu.",
    ),
    mistaken: p(
      "The change proves a server database exists.",
      "Biến động chứng minh có cơ sở dữ liệu máy chủ.",
    ),
  },
  {
    label: p("Browser-side filter", "Bộ lọc phía trình duyệt"),
    observation: p(
      "Filtering a static page changes visible rows without another document request.",
      "Lọc trên trang tĩnh làm đổi các dòng hiển thị mà không tải lại tài liệu.",
    ),
    meaning: p(
      "Visible content can change in the browser without requiring a new HTML response.",
      "Nội dung hiển thị có thể đổi trong trình duyệt mà không cần phản hồi HTML mới.",
    ),
    next: p(
      "Check the page's browser-side logic for the filter.",
      "Kiểm đoạn mã lọc chạy phía trình duyệt.",
    ),
    mistaken: p(
      "Every interaction generates a new HTML document on the server.",
      "Mọi tương tác đều làm máy chủ tạo tài liệu HTML mới.",
    ),
  },
  {
    label: p("Wrong folder", "Sai thư mục"),
    observation: p(
      "The loopback index page lists files from another practice folder.",
      "Trang đầu vòng lặp liệt kê tệp từ thư mục thực hành khác.",
    ),
    meaning: p(
      "A local service responded, but its served folder is not the intended directory.",
      "Máy chủ cục bộ có trả lời nhưng đang phục vụ sai thư mục.",
    ),
    next: p(
      "Stop that process and start the lab command inside the intended folder.",
      "Dừng tiến trình đó rồi chạy lệnh ngay trong thư mục bài tập.",
    ),
    mistaken: p(
      "Changing an HTML heading changes the server's directory.",
      "Đổi tiêu đề HTML sẽ đổi thư mục máy chủ.",
    ),
  },
  {
    label: p("Same host, different path", "Cùng máy chủ, khác đường dẫn"),
    observation: p(
      "Two pages have identical scheme, host and port, but distinct paths.",
      "Hai trang cùng giao thức, máy chủ và cổng nhưng khác đường dẫn.",
    ),
    meaning: p("These two pages share an origin.", "Hai trang cùng nguồn Web."),
    next: p(
      "Check each path separately when comparing which resource was returned.",
      "Kiểm riêng từng đường dẫn khi so tài nguyên đã trả.",
    ),
    mistaken: p(
      "A change of path always makes a new origin.",
      "Đổi đường dẫn luôn tạo nguồn Web mới.",
    ),
  },
  {
    label: p("Error on the new help link", "Liên kết trợ giúp mới bị lỗi"),
    observation: p(
      "A new anchor requests /desk.html, which returns 404; /hours.html still works.",
      "Liên kết mới yêu cầu /desk.html và trả 404; /hours.html vẫn mở được.",
    ),
    meaning: p(
      "The service still works for at least one document.",
      "Máy chủ vẫn trả được ít nhất một tài liệu.",
    ),
    next: p(
      "Add or locate the correctly named desk.html within the served directory.",
      "Thêm hoặc tìm đúng tệp desk.html trong thư mục đang phục vụ.",
    ),
    mistaken: p(
      "Both documents are missing because one path returned 404.",
      "Cả hai tài liệu đều thiếu vì một đường dẫn trả 404.",
    ),
  },
  {
    label: p("One reused result", "Một kết quả được dùng lại"),
    observation: p(
      "A reload uses a cached document rather than downloading a fresh copy.",
      "Lượt tải lại dùng tài liệu đã lưu thay vì tải bản mới.",
    ),
    meaning: p(
      "The trace may not show a full new transfer of that document.",
      "Nhật ký có thể không ghi một lượt tải mới đầy đủ cho tài liệu đó.",
    ),
    next: p(
      "Disable cache while DevTools is open and repeat the observation.",
      "Tắt bộ nhớ đệm khi đang mở DevTools rồi quan sát lại.",
    ),
    mistaken: p(
      "The missing transfer proves the server removed the file.",
      "Không có lượt truyền mới chứng minh máy chủ đã xóa tệp.",
    ),
  },
  {
    label: p(
      "Missing anchor on a loaded page",
      "Thiếu điểm neo trong trang đã tải",
    ),
    observation: p(
      "The response is 200 but adding #help does not move the browser to the expected section.",
      "Phản hồi là 200 nhưng thêm #help không cuộn đến mục mong muốn.",
    ),
    meaning: p(
      "Document retrieval and fragment navigation can have different outcomes.",
      "Tải tài liệu và đi đến đoạn neo có thể cho kết quả khác nhau.",
    ),
    next: p(
      "Check that the document has an element whose ID exactly matches help.",
      "Kiểm tài liệu có phần tử mang ID đúng là help hay không.",
    ),
    mistaken: p(
      "An absent target always forces the server to return 404.",
      "Thiếu điểm neo luôn buộc máy chủ trả 404.",
    ),
  },
];

const alternative = p(
  "Browser zoom is the primary evidence for this conclusion.",
  "Độ thu phóng là bằng chứng chính cho kết luận này.",
);
const noEvidence = p(
  "Skip the request trace and infer success from the file's name.",
  "Bỏ qua nhật ký yêu cầu và suy ra thành công chỉ từ tên tệp.",
);
const easy: Choice[] = traces.map(({ label, observation, meaning, mistaken }) =>
  one(
    p(
      `${label[0]}. ${observation[0]} What follows directly?`,
      `${label[1]}. ${observation[1]} Kết luận trực tiếp nào đúng?`,
    ),
    meaning,
    mistaken,
    p(
      "It establishes that all other resources loaded.",
      "Kết quả chứng minh mọi tài nguyên khác đã tải.",
    ),
    alternative,
  ),
);
const medium: Choice[] = traces.map(
  ({ label, observation, meaning, next, mistaken }) =>
    both(
      p(
        `${label[0]}. ${observation[0]} Select the supported observation and the appropriate next check.`,
        `${label[1]}. ${observation[1]} Chọn nhận định có căn cứ và bước kiểm tiếp theo.`,
      ),
      meaning,
      next,
      mistaken,
      noEvidence,
    ),
);
const hard: Choice[] = traces.map(
  ({ label, observation, meaning, next, mistaken }) =>
    both(
      p(
        `${label[0]}. An author proposes this conclusion: “${mistaken[0]}” The local log shows: ${observation[0]} Select the replacement conclusion and the evidence to gather next.`,
        `${label[1]}. Người soạn trang cho rằng: “${mistaken[1]}” Nhật ký cục bộ ghi: ${observation[1]} Chọn kết luận thay thế và bằng chứng cần thu thập tiếp.`,
      ),
      meaning,
      next,
      mistaken,
      noEvidence,
    ),
);

const match: Pair[] = traces
  .slice(0, 8)
  .map(({ observation, meaning }) => [observation, meaning]);
const diagnose: Pair[] = traces
  .slice(8, 16)
  .map(({ observation, next }) => [observation, next]);
export const internetReviewId = `${webCourseId}-internet-review`;
export function internetReview() {
  const module = `${webCourseId}-internet`;
  return composeAssessment(
    internetReviewId,
    [
      analyticsPool(module, {
        easy: [{ key: "read-a-result", cases: easy }],
        medium: [{ key: "pair-evidence-and-check", cases: medium }],
        hard: [{ key: "correct-an-unsupported-claim", cases: hard }],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
