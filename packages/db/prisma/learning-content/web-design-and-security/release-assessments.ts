import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Check = readonly [
  observation: ReturnType<typeof p>,
  finding: ReturnType<typeof p>,
  followUp: ReturnType<typeof p>,
];
const evidence: Record<string, readonly Check[]> = {
  internet: [
    [
      p(
        "The catalog document is 200; its diagram request is 404.",
        "Tài liệu danh mục trả 200; yêu cầu sơ đồ trả 404.",
      ),
      p(
        "The page arrived, but a separate asset is missing.",
        "Trang đã tải nhưng thiếu một tài nguyên riêng.",
      ),
      p(
        "Check the image request path and file in the served folder.",
        "Kiểm đường dẫn yêu cầu hình và tệp trong thư mục phục vụ.",
      ),
    ],
    [
      p(
        "Moving notices.html into a subfolder changes the resolved data request.",
        "Chuyển notices.html vào thư mục con làm đổi đích yêu cầu dữ liệu.",
      ),
      p(
        "The relative address is resolved from the document location.",
        "Địa chỉ tương đối được giải từ vị trí tài liệu.",
      ),
      p(
        "Inspect the actual URL rather than only the source string.",
        "Xem URL thực tế, không chỉ chuỗi trong mã.",
      ),
    ],
    [
      p(
        "A name resolves successfully, but the requested route returns 404.",
        "Tên miền phân giải được nhưng đường dẫn yêu cầu trả 404.",
      ),
      p(
        "Name resolution and route availability are separate.",
        "Phân giải tên và việc có đường dẫn là hai việc khác.",
      ),
      p(
        "Verify the HTTP path and deployed route record.",
        "Kiểm đường dẫn HTTP và hồ sơ tuyến đã triển khai.",
      ),
    ],
    [
      p(
        "The page and module are on the same host name but different ports.",
        "Trang và mô-đun cùng tên máy nhưng khác cổng.",
      ),
      p(
        "Different ports make different origins.",
        "Khác cổng tạo nguồn gốc khác nhau.",
      ),
      p(
        "Compare scheme, host and port for the actual requests.",
        "So giao thức, tên máy và cổng của yêu cầu thực tế.",
      ),
    ],
    [
      p(
        "A stylesheet URL returns a document with a text/html type.",
        "URL CSS trả tài liệu với kiểu text/html.",
      ),
      p(
        "A success status alone does not establish the expected resource type.",
        "Chỉ mã thành công chưa xác nhận đúng loại tài nguyên.",
      ),
      p(
        "Inspect the response type and correct the served resource.",
        "Kiểm loại phản hồi rồi sửa tài nguyên được phục vụ.",
      ),
    ],
    [
      p(
        "A bookmark adds #hours and moves to the matching section without a new request.",
        "Địa chỉ thêm #hours và tới mục khớp mà không có yêu cầu mới.",
      ),
      p(
        "The fragment identifies a location within the document.",
        "Phần neo xác định vị trí trong tài liệu.",
      ),
      p(
        "Check the matching element ID and keyboard destination.",
        "Kiểm id khớp và vị trí đến khi dùng bàn phím.",
      ),
    ],
  ],
  design: [
    [
      p(
        "The requirement says visitors should find the hours without searching the whole site.",
        "Yêu cầu nêu khách cần tìm giờ mà không phải dò cả trang.",
      ),
      p(
        "The user task is observable if the starting point and destination are specified.",
        "Có thể kiểm việc này khi nêu điểm bắt đầu và đích.",
      ),
      p(
        "Define a route and expected current hours for acceptance.",
        "Nêu đường dẫn và giờ hiện hành mong đợi để nghiệm thu.",
      ),
    ],
    [
      p(
        "The staging page looks correct, but the release list points to a different source revision.",
        "Trang thử nghiệm đúng nhưng danh mục phát hành trỏ phiên bản nguồn khác.",
      ),
      p(
        "The evidence does not yet identify the candidate that will ship.",
        "Bằng chứng chưa xác định bản dự kiến sẽ phát hành.",
      ),
      p(
        "Match the tested artifact to the recorded release inventory.",
        "Đối chiếu bản đã thử với danh mục phát hành.",
      ),
    ],
    [
      p(
        "The service owner changes Thursday hours and the page still shows Wednesday's schedule.",
        "Người phụ trách đổi giờ thứ Năm nhưng trang vẫn hiện lịch thứ Tư.",
      ),
      p(
        "A route can work while its published data are out of date.",
        "Đường dẫn có thể chạy dù dữ liệu công khai đã cũ.",
      ),
      p(
        "Compare the displayed record with its approved effective date.",
        "So bản ghi hiển thị với ngày hiệu lực đã duyệt.",
      ),
    ],
    [
      p(
        "A candidate passes its heading check but fails a required stylesheet check.",
        "Bản dự kiến đạt kiểm tiêu đề nhưng không đạt kiểm CSS bắt buộc.",
      ),
      p(
        "A partial pass does not meet all acceptance criteria.",
        "Đạt một phần chưa đáp ứng đủ tiêu chí.",
      ),
      p(
        "Hold the candidate and check the missing file before retrying.",
        "Dừng bản dự kiến rồi kiểm tệp thiếu trước khi thử lại.",
      ),
    ],
    [
      p(
        "The baseline and candidate were tested from different folders.",
        "Bản nền và bản dự kiến được thử từ hai thư mục riêng.",
      ),
      p(
        "Each result must remain associated with its own build.",
        "Mỗi kết quả phải gắn với đúng bản dựng của nó.",
      ),
      p(
        "Record both revision and preview address for each check.",
        "Ghi phiên bản và địa chỉ thử cho từng phép kiểm.",
      ),
    ],
    [
      p(
        "A publisher has a candidate and a preserved prior copy.",
        "Người phát hành có bản dự kiến và bản trước được giữ lại.",
      ),
      p(
        "The prior copy is evidence only after its restore is rehearsed.",
        "Bản trước chỉ trở thành bằng chứng khi đã thử khôi phục.",
      ),
      p(
        "Restore it separately and verify the required routes.",
        "Khôi phục ra chỗ riêng rồi kiểm các đường dẫn bắt buộc.",
      ),
    ],
  ],
  html: [
    [
      p(
        "The services list is visually bold but has no list elements.",
        "Danh sách dịch vụ in đậm nhưng không dùng phần tử danh sách.",
      ),
      p(
        "Appearance alone does not communicate list structure.",
        "Chỉ hình thức chưa truyền đạt cấu trúc danh sách.",
      ),
      p(
        "Use meaningful list elements and inspect their exposed roles.",
        "Dùng phần tử danh sách đúng nghĩa và kiểm vai trò.",
      ),
    ],
    [
      p(
        "The form label points to a different ID than the hour input.",
        "Nhãn biểu mẫu trỏ id khác với id của ô nhập giờ.",
      ),
      p(
        "The association between label and input is missing.",
        "Liên kết nhãn với ô nhập bị thiếu.",
      ),
      p(
        "Match for and id, then check the accessible name.",
        "Cho for khớp id rồi kiểm tên trợ năng.",
      ),
    ],
    [
      p(
        "A table caption names the schedule but individual columns have no headings.",
        "Caption đặt tên lịch nhưng từng cột không có tiêu đề.",
      ),
      p(
        "The table is named but the cells' column meanings are absent.",
        "Bảng có tên nhưng thiếu ý nghĩa cột của các ô.",
      ),
      p(
        "Add scoped column headers and keep the caption.",
        "Thêm tiêu đề cột đúng phạm vi và giữ caption.",
      ),
    ],
    [
      p(
        "The map image is unavailable but its description still gives the route.",
        "Không tải được sơ đồ nhưng mô tả vẫn chỉ đường.",
      ),
      p(
        "Essential direction is available independently of the image file.",
        "Chỉ dẫn thiết yếu vẫn có mà không cần tệp ảnh.",
      ),
      p(
        "Verify the text actually identifies the intended location.",
        "Kiểm mô tả trỏ đúng địa điểm cần tìm.",
      ),
    ],
    [
      p(
        "The weekday-hours link uses a fragment that no element matches.",
        "Liên kết giờ ngày thường dùng phần neo không khớp phần tử nào.",
      ),
      p(
        "The address lacks a usable in-page target.",
        "Địa chỉ chưa có đích dùng được trong trang.",
      ),
      p(
        "Match the fragment to a unique target ID and follow the link.",
        "Cho phần neo khớp id duy nhất rồi thử mở.",
      ),
    ],
    [
      p(
        "The hours form accepts a valid number and reloads a static page.",
        "Biểu mẫu nhận số hợp lệ và tải lại trang tĩnh.",
      ),
      p(
        "Native form submission does not imply a reservation was stored.",
        "Gửi biểu mẫu HTML không có nghĩa đã lưu lịch.",
      ),
      p(
        "Check the submitted query and separate it from any stored outcome.",
        "Kiểm truy vấn gửi đi và tách khỏi kết quả thực sự được lưu.",
      ),
    ],
  ],
  css: [
    [
      p(
        "A phone layout has the hour controls cut off after text enlargement.",
        "Bố cục điện thoại cắt ô nhập giờ sau khi phóng chữ.",
      ),
      p(
        "The layout does not reflow adequately.",
        "Bố cục chưa tự sắp lại đủ tốt.",
      ),
      p(
        "Allow content to wrap and test at the same width and larger text.",
        "Cho nội dung xuống dòng rồi kiểm cùng chiều rộng với chữ lớn.",
      ),
    ],
    [
      p(
        "The directory defines two normal declarations with equal specificity in the same layer.",
        "Danh mục có hai khai báo thường cùng độ ưu tiên và cùng lớp.",
      ),
      p(
        "Source order can determine the winning declaration.",
        "Thứ tự khai báo có thể quyết định quy tắc thắng.",
      ),
      p(
        "Inspect rule order and the computed value.",
        "Kiểm thứ tự quy tắc và giá trị tính được.",
      ),
    ],
    [
      p(
        "A wide screenshot looks right but Tab does not show a focus indicator.",
        "Ảnh màn hình rộng trông đúng nhưng Tab không hiện dấu tiêu điểm.",
      ),
      p(
        "Visual layout evidence does not establish keyboard usability.",
        "Bằng chứng bố cục không xác nhận dùng được bằng bàn phím.",
      ),
      p(
        "Restore visible focus and repeat the keyboard path.",
        "Khôi phục dấu tiêu điểm rồi thử lại đường bàn phím.",
      ),
    ],
    [
      p(
        "A fixed-height section clips a translated heading.",
        "Mục có chiều cao cứng cắt mất tiêu đề đã dịch.",
      ),
      p(
        "The box does not adapt to longer content.",
        "Hộp không thích ứng với nội dung dài hơn.",
      ),
      p(
        "Allow height to follow content and retest the longer heading.",
        "Cho chiều cao theo nội dung rồi thử lại tiêu đề dài.",
      ),
    ],
    [
      p(
        "The design adds optional hover motion but users request reduced motion.",
        "Thiết kế thêm hiệu ứng rê chuột nhưng người dùng yêu cầu giảm chuyển động.",
      ),
      p(
        "The finished state should remain legible without the animation.",
        "Kiểu kết thúc vẫn cần rõ khi không có hiệu ứng.",
      ),
      p(
        "Check duration and readable focus in both preference states.",
        "Kiểm thời lượng và tiêu điểm ở cả hai tùy chọn.",
      ),
    ],
    [
      p(
        "A change moves a breakpoint to 56rem with initial text size 16px.",
        "Thay đổi chuyển điểm ngắt sang 56rem, cỡ chữ ban đầu 16px.",
      ),
      p(
        "The declared condition changes at 896 CSS pixels.",
        "Điều kiện khai báo đổi tại 896 pixel CSS.",
      ),
      p(
        "Compare 895 and 896 rather than only distant viewports.",
        "So 895 và 896 thay vì chỉ thử hai cỡ cách xa.",
      ),
    ],
  ],
  javascript: [
    [
      p(
        "The room opens at 10 and closes at 14 under a half-open rule.",
        "Phòng mở 10 và đóng 14 theo khoảng nửa kín.",
      ),
      p("10 is open and 14 is closed.", "10 là mở, 14 là đóng."),
      p(
        "Add direct assertions at both endpoints.",
        "Thêm phép kiểm trực tiếp ở hai điểm biên.",
      ),
    ],
    [
      p(
        "A pure hours function gives the expected result in Node, but the page never updates.",
        "Hàm giờ trả đúng trong Node nhưng trang không cập nhật.",
      ),
      p(
        "Logic evidence alone does not verify event integration.",
        "Kiểm hàm chưa xác nhận nối sự kiện.",
      ),
      p(
        "Trace the submitted value and the status result through the browser.",
        "Lần theo giá trị gửi và thông báo trong trình duyệt.",
      ),
    ],
    [
      p(
        "The UI passes an input value as text where the function expects an integer.",
        "Giao diện truyền chữ trong khi hàm cần số nguyên.",
      ),
      p(
        "The interface and function disagree on the input type.",
        "Giao diện và hàm không khớp kiểu đầu vào.",
      ),
      p(
        "Read the numeric value at the control and test a blank separately.",
        "Đọc số ở ô điều khiển rồi kiểm riêng ô trống.",
      ),
    ],
    [
      p(
        "The browser cannot load an imported hours module.",
        "Trình duyệt không tải được mô-đun giờ đã nhập.",
      ),
      p(
        "The enhanced path cannot initialize.",
        "Phần JavaScript bổ sung không khởi chạy.",
      ),
      p(
        "Check that the existing static timetable remains usable.",
        "Kiểm bảng giờ tĩnh có sẵn vẫn dùng được.",
      ),
    ],
    [
      p(
        "The page shows an old result after a different service is selected.",
        "Trang còn kết quả cũ sau khi chọn dịch vụ khác.",
      ),
      p("The displayed result is stale.", "Kết quả hiển thị đã cũ."),
      p(
        "Clear it on input change and verify the next native submit.",
        "Xóa khi đổi đầu vào rồi thử lần gửi tiếp bằng biểu mẫu chuẩn.",
      ),
    ],
    [
      p(
        "The new room works only when clicking the button with a mouse.",
        "Phòng mới chỉ hoạt động khi bấm nút bằng chuột.",
      ),
      p(
        "The expected form behavior has not been demonstrated for keyboard users.",
        "Chưa xác nhận biểu mẫu hoạt động với bàn phím.",
      ),
      p(
        "Test submission via Enter and check the translated status.",
        "Gửi bằng Enter rồi kiểm thông báo đã dịch.",
      ),
    ],
  ],
  "dom-async": [
    [
      p(
        "The XML source replies 200 but its root is inventory.",
        "Nguồn XML trả 200 nhưng có gốc inventory.",
      ),
      p(
        "Transport passed, but the reader's contract did not.",
        "Truyền dữ liệu thành công nhưng sai cấu trúc bộ đọc.",
      ),
      p(
        "Check the root before rendering and report the error.",
        "Kiểm gốc trước khi hiển thị rồi báo lỗi.",
      ),
    ],
    [
      p(
        "A refreshed local JSON file is [] and the previous list had three items.",
        "Tệp JSON vừa tải lại là [] còn danh sách cũ có ba mục.",
      ),
      p(
        "The current result is a valid empty list.",
        "Kết quả hiện tại là danh sách rỗng hợp lệ.",
      ),
      p(
        "Clear previous results and verify the separate empty message.",
        "Xóa kết quả cũ và kiểm thông báo rỗng riêng.",
      ),
    ],
    [
      p(
        "Two activations occur before the first asynchronous request returns.",
        "Hai lần kích hoạt diễn ra trước khi yêu cầu bất đồng bộ đầu trả về.",
      ),
      p(
        "The pending guard should prevent a duplicate request.",
        "Điều kiện đang chờ cần chặn yêu cầu trùng.",
      ),
      p(
        "Check Network and verify the control can retry after completion.",
        "Kiểm Network và xác nhận nút thử lại được sau khi xong.",
      ),
    ],
    [
      p(
        "A no-script visitor can still see room C4 in the HTML.",
        "Người xem tắt mã vẫn thấy phòng C4 trong HTML.",
      ),
      p(
        "The essential room information has a static baseline.",
        "Thông tin phòng thiết yếu có sẵn trong HTML nền.",
      ),
      p(
        "Keep unavailable dynamic controls out of that fallback.",
        "Không hiện điều khiển động chưa dùng được trong chế độ dự phòng.",
      ),
    ],
    [
      p(
        "JSON and XML have different lengths but supply matching localized rows.",
        "JSON và XML có độ dài khác nhau nhưng cho các dòng dịch khớp.",
      ),
      p(
        "The two formats can be equivalent at the record boundary.",
        "Hai định dạng có thể tương đương ở mức bản ghi.",
      ),
      p(
        "Compare ordered output and the exact room text, not byte length.",
        "So thứ tự và chữ phòng chính xác, không so độ dài byte.",
      ),
    ],
    [
      p(
        "The missing file is restored, and retry loads the amended third result.",
        "Khôi phục tệp thiếu rồi thử lại thấy mục thứ ba đã sửa.",
      ),
      p(
        "The interface successfully read and rendered the current copy.",
        "Giao diện đọc và hiển thị được bản hiện tại.",
      ),
      p(
        "Record the new response and confirm stale errors clear.",
        "Ghi phản hồi mới rồi kiểm thông báo lỗi cũ đã mất.",
      ),
    ],
  ],
  "json-migration": [
    [
      p(
        "Two valid catalogs contain the same services but use different field names.",
        "Hai danh mục hợp lệ chứa cùng dịch vụ nhưng khác tên trường.",
      ),
      p(
        "Explicit normalization can turn them into the same shape.",
        "Chuẩn hóa tường minh có thể chuyển về cùng cấu trúc.",
      ),
      p(
        "Compare normalized objects before formatting view rows.",
        "So đối tượng đã chuẩn hóa trước khi định dạng hàng.",
      ),
    ],
    [
      p(
        "The Vietnamese name changed while the service ID stayed quiet-study.",
        "Tên tiếng Việt đổi còn mã dịch vụ vẫn là quiet-study.",
      ),
      p(
        "The display label changed but identity did not.",
        "Tên hiển thị đổi nhưng danh tính không đổi.",
      ),
      p(
        "Check both the localized title and stable ID.",
        "Kiểm cả tên theo ngôn ngữ và mã ổn định.",
      ),
    ],
    [
      p(
        "An old record is missing its Vietnamese label.",
        "Một bản ghi cũ thiếu nhãn tiếng Việt.",
      ),
      p(
        "The decoded input fails the bilingual contract.",
        "Đầu vào đọc được nhưng không đáp ứng cấu trúc song ngữ.",
      ),
      p(
        "Reject the incomplete record and retain a regression test.",
        "Từ chối bản ghi thiếu rồi giữ phép kiểm tái phát.",
      ),
    ],
    [
      p(
        "Each migration fixture has three rows, but one room value differs.",
        "Hai tệp chuyển đổi đều có ba hàng nhưng khác một giá trị phòng.",
      ),
      p(
        "Matching counts do not establish parity.",
        "Số hàng giống nhau chưa chứng minh tương đương.",
      ),
      p(
        "Compare canonical values by stable IDs.",
        "So giá trị chuẩn theo mã ổn định.",
      ),
    ],
    [
      p(
        "A historical template uses track by service code.",
        "Mẫu giao diện cũ dùng track by với mã dịch vụ.",
      ),
      p(
        "The code identifies each repeated row.",
        "Mã nhận diện từng hàng lặp.",
      ),
      p(
        "Preserve the identity rule in the supported replacement.",
        "Giữ quy tắc nhận diện trong cách thay thế được hỗ trợ.",
      ),
    ],
    [
      p(
        "The service file declares a new version that has not been implemented.",
        "Tệp khai phiên bản mới mà ứng dụng chưa triển khai hỗ trợ.",
      ),
      p(
        "The reader should not guess the input contract.",
        "Bộ đọc không nên tự đoán cấu trúc đầu vào.",
      ),
      p(
        "Reject the version and define a migration test before accepting it.",
        "Từ chối phiên bản rồi định nghĩa phép kiểm chuyển đổi trước khi nhận.",
      ),
    ],
  ],
  defense: [
    [
      p(
        "A reader signs in, but the role table does not allow publishing.",
        "Người đọc đăng nhập nhưng bảng vai trò không cho phát hành.",
      ),
      p(
        "Known identity is not publication authority.",
        "Biết danh tính không đồng nghĩa có quyền phát hành.",
      ),
      p(
        "Verify the explicit grant for the requested operation.",
        "Kiểm quyền tường minh cho thao tác yêu cầu.",
      ),
    ],
    [
      p(
        "A restored copy has room C5 instead of approved room C4.",
        "Bản phục hồi có phòng C5 thay vì C4 đã duyệt.",
      ),
      p(
        "The copy does not match approved content.",
        "Bản sao không khớp nội dung duyệt.",
      ),
      p(
        "Hold the result and verify the separate restored record.",
        "Tạm dừng rồi kiểm bản ghi trong bản phục hồi riêng.",
      ),
    ],
    [
      p(
        "The log records a denied edit followed by an incomplete preview.",
        "Nhật ký ghi lần sửa bị từ chối rồi bản thử bị thiếu.",
      ),
      p(
        "The observations do not establish a causal link.",
        "Các quan sát chưa chứng minh quan hệ nhân quả.",
      ),
      p(
        "Record both references and investigate the release artifact separately.",
        "Ghi cả hai mã rồi kiểm riêng bản phát hành.",
      ),
    ],
    [
      p("A local checker reports PASS.", "Công cụ cục bộ báo PASS."),
      p(
        "The copy met the checker rules, not the authorization requirement.",
        "Bản sao đạt quy tắc kiểm, chưa có quyền phát hành.",
      ),
      p(
        "Provide the evidence to the designated publisher.",
        "Chuyển bằng chứng cho người được giao phát hành.",
      ),
    ],
    [
      p(
        "The new label needs to appear as ordinary text in an existing list item.",
        "Nhãn mới cần hiện dưới dạng chữ trong mục danh sách đã có.",
      ),
      p(
        "The intended output context is text.",
        "Ngữ cảnh đầu ra dự kiến là chữ.",
      ),
      p(
        "Assign textContent and verify the intended page structure.",
        "Gán textContent rồi kiểm cấu trúc trang mong đợi.",
      ),
    ],
    [
      p(
        "The candidate updates an included component, but rollback is untested.",
        "Bản dự kiến cập nhật thành phần được dùng nhưng chưa thử quay lại.",
      ),
      p(
        "The inventory records a change without recovery evidence.",
        "Danh mục đã ghi thay đổi nhưng chưa có bằng chứng phục hồi.",
      ),
      p(
        "Check the prior artifact in a separate local restore and document the result.",
        "Kiểm bản trước trong bản phục hồi cục bộ riêng rồi ghi kết quả.",
      ),
    ],
  ],
};

const perspectives = [
  [
    p("Candidate release checklist", "Phiếu kiểm bản dự kiến"),
    p(
      "Use the recorded observation and do not assume release approval.",
      "Dùng quan sát đã ghi, không giả định đã được duyệt.",
    ),
  ],
  [
    p("Independent reviewer notes", "Ghi chú của người rà soát độc lập"),
    p(
      "Separate what the evidence supports from the next verification.",
      "Tách kết luận có căn cứ khỏi bước kiểm tiếp theo.",
    ),
  ],
] as const;
const wrong = [
  p(
    "Ignore the recorded observation and certify the entire release.",
    "Bỏ qua quan sát đã ghi rồi xác nhận toàn bộ bản phát hành.",
  ),
  p(
    "Assume the behavior is correct because a different feature passed.",
    "Coi hành vi đúng vì tính năng khác đã đạt.",
  ),
  p(
    "Decide using only the visual appearance of the page.",
    "Chỉ dựa vào hình thức trang để quyết định.",
  ),
] as const;

function examPool(moduleId: string, kind: "MIDTERM" | "FINAL") {
  const rows = evidence[moduleId.slice(webCourseId.length + 1)];
  if (!rows) throw new Error("Missing examination evidence: " + moduleId);
  const cases =
    kind === "MIDTERM" ? rows : [...rows.slice(3), ...rows.slice(0, 3)];
  const questionPrefix =
    kind === "MIDTERM"
      ? p("Local directory checkpoint", "Mốc kiểm danh mục cục bộ")
      : p(
          "Quiet-study release review",
          "Rà soát phát hành dịch vụ học yên tĩnh",
        );
  const pool = analyticsPool(moduleId, {
    easy: [
      {
        key: "release-findings",
        cases: perspectives.flatMap(([label]) =>
          cases.map(([q, finding]) =>
            one(
              p(
                `${questionPrefix[0]} / ${label[0]}: ${q[0]} What is supported?`,
                `${questionPrefix[1]} / ${label[1]}: ${q[1]} Kết luận nào có căn cứ?`,
              ),
              finding,
              ...wrong,
            ),
          ),
        ),
      },
    ],
    medium: [],
    hard: [
      {
        key: "release-verification",
        cases: perspectives.flatMap(([label, focus]) =>
          cases.map(([q, finding, next]) =>
            both(
              p(
                `${questionPrefix[0]} / ${label[0]}: ${q[0]} ${focus[0]} Select both.`,
                `${questionPrefix[1]} / ${label[1]}: ${q[1]} ${focus[1]} Chọn cả hai.`,
              ),
              finding,
              next,
              wrong[0],
              wrong[1],
            ),
          ),
        ),
      },
    ],
    match: cases.map(([q, finding]) => [q, finding]),
    diagnose: cases.map(([q, , next]) => [q, next]),
  });
  return {
    ...pool,
    questions: pool.questions.map((row) =>
      row.kind !== "MATCHING"
        ? row
        : {
            ...row,
            prompt: `${questionPrefix[0]}: ${row.prompt}`,
            promptVi: `${questionPrefix[1]}: ${row.promptVi}`,
          },
    ),
  };
}

export function webExam(kind: "MIDTERM" | "FINAL", scope: readonly string[]) {
  const id = webCourseId + "-" + kind.toLowerCase();
  return composeAssessment(
    id,
    scope.map((moduleId) => examPool(moduleId, kind)),
    kind,
  );
}
