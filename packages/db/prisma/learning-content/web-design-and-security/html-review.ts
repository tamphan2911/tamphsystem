import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Evidence = readonly [
  symptom: Text,
  diagnosis: Text,
  correction: Text,
  temptingMistake: Text,
];

const cases: readonly Evidence[] = [
  [
    p(
      "The Vietnamese page still declares lang=en.",
      "Trang tiếng Việt vẫn khai báo lang=en.",
    ),
    p(
      "The document language does not match the text.",
      "Ngôn ngữ khai báo không khớp nội dung.",
    ),
    p(
      "Set lang=vi on the root element and check it after reloading.",
      "Đặt lang=vi ở phần tử gốc rồi kiểm lại sau khi tải trang.",
    ),
    p(
      "Translating the title automatically changes the document language.",
      "Dịch title sẽ tự đổi ngôn ngữ tài liệu.",
    ),
  ],
  [
    p(
      "On page load, Tab passes several menu links before reaching the content.",
      "Khi mới mở trang, Tab phải qua nhiều liên kết menu mới đến nội dung.",
    ),
    p(
      "Keyboard users lack a direct shortcut to the main region.",
      "Người dùng bàn phím thiếu đường tắt đến vùng chính.",
    ),
    p(
      "Put a working skip link first and test that it focuses main.",
      "Đặt liên kết bỏ qua ở đầu rồi kiểm xem nó chuyển tiêu điểm tới main không.",
    ),
    p(
      "Making the menu text larger gives keyboard users an equivalent shortcut.",
      "Tăng cỡ chữ menu tạo đường tắt tương đương cho bàn phím.",
    ),
  ],
  [
    p(
      "The directory shows a page title and subsections, all made with bold paragraphs.",
      "Tên trang và các mục con đều được viết bằng đoạn văn in đậm.",
    ),
    p(
      "Visual emphasis alone does not expose a heading hierarchy.",
      "Chữ đậm không tự tạo thứ bậc tiêu đề.",
    ),
    p(
      "Assign heading levels by document hierarchy and inspect the resulting outline.",
      "Chọn cấp tiêu đề theo cấu trúc rồi kiểm dàn ý tạo ra.",
    ),
    p(
      "Making the same paragraphs larger supplies the missing hierarchy.",
      "Tăng cỡ chữ các đoạn văn là đủ để tạo thứ bậc.",
    ),
  ],
  [
    p(
      "Three links say 'More', but they open hours, directions and the help page.",
      "Ba liên kết đều ghi ‘Xem thêm’ nhưng mở giờ, chỉ đường và trang trợ giúp.",
    ),
    p(
      "The link names do not distinguish their destinations.",
      "Tên liên kết không phân biệt được nơi đến.",
    ),
    p(
      "Name each destination in the visible link text and follow each link once.",
      "Ghi rõ đích ngay trong chữ liên kết và thử mở từng liên kết.",
    ),
    p(
      "The three names are unambiguous because the destinations differ.",
      "Ba tên đã rõ nghĩa vì chúng trỏ đến ba nơi khác nhau.",
    ),
  ],
  [
    p(
      "A link points to #hours, but the section heading has id=opening.",
      "Liên kết trỏ tới #hours nhưng tiêu đề mục có id=opening.",
    ),
    p(
      "No element matches the destination fragment.",
      "Không có phần tử nào khớp phần neo ở đích.",
    ),
    p(
      "Make the fragment and unique target ID agree, then follow the link.",
      "Đổi để phần neo và id duy nhất của đích khớp nhau rồi mở thử.",
    ),
    p(
      "A successful page response means the fragment target is correct.",
      "Trang trả phản hồi thành công nghĩa là phần neo đã trỏ đúng.",
    ),
  ],
  [
    p(
      "A route diagram loads and has alt='route.svg'.",
      "Sơ đồ tải được nhưng alt chỉ ghi ‘route.svg’.",
    ),
    p(
      "The filename does not communicate the direction.",
      "Tên tệp không truyền đạt hướng đi.",
    ),
    p(
      "Describe the relevant direction in alt and keep essential directions in text.",
      "Dùng alt nêu hướng đi và giữ chỉ dẫn thiết yếu bằng chữ.",
    ),
    p(
      "Because the image loads, the alt value is sufficient.",
      "Vì hình tải được nên alt hiện tại đã đủ.",
    ),
  ],
  [
    p(
      "A purely decorative border image repeats nothing useful and lacks an alt attribute.",
      "Hình viền chỉ để trang trí, không bổ sung thông tin và không có alt.",
    ),
    p(
      "Omitting alt is different from marking an image as decorative.",
      "Bỏ thuộc tính alt khác với chủ động đánh dấu hình trang trí.",
    ),
    p(
      "Supply an empty alt and verify the surrounding content stands on its own.",
      "Đặt alt rỗng rồi kiểm xem nội dung xung quanh đã đủ nghĩa chưa.",
    ),
    p(
      "All images should announce their filenames to assistive technology.",
      "Mọi hình đều nên đọc tên tệp cho công nghệ hỗ trợ.",
    ),
  ],
  [
    p(
      "The table's 'Room' and 'Hours' cells in the top row are bold td elements.",
      "Hai ô ‘Phòng’ và ‘Giờ’ ở hàng đầu là td in đậm.",
    ),
    p(
      "The table lacks semantic column headers in those positions.",
      "Hai vị trí đó chưa có tiêu đề cột theo ngữ nghĩa.",
    ),
    p(
      "Use th scope=col for both fields and confirm their column associations.",
      "Dùng th scope=col cho cả hai ô rồi kiểm chúng gắn với đúng cột.",
    ),
    p(
      "Any bold cell is a semantic header by default.",
      "Ô in đậm nào cũng tự là ô tiêu đề.",
    ),
  ],
  [
    p(
      "A new row has Room B2 but no proper header for Printing.",
      "Hàng mới có phòng B2 nhưng không có ô tiêu đề đúng cho Dịch vụ in.",
    ),
    p(
      "The row lacks a header naming the service to which its values belong.",
      "Hàng chưa có tiêu đề cho biết các giá trị thuộc dịch vụ nào.",
    ),
    p(
      "Mark Printing as th scope=row and keep B2 and the hours in td cells.",
      "Dùng th scope=row cho Dịch vụ in và giữ B2 cùng giờ trong các ô td.",
    ),
    p(
      "A repeated caption inside the row serves the same purpose.",
      "Lặp tên bảng trong hàng có công dụng tương đương.",
    ),
  ],
  [
    p(
      "Two tables have identical column names but list different weekday and weekend hours.",
      "Hai bảng cùng tiêu đề cột nhưng một bảng ghi giờ ngày thường, một bảng ghi giờ cuối tuần.",
    ),
    p(
      "Column labels do not identify which table represents which schedule.",
      "Tên cột không cho biết mỗi bảng dành cho lịch nào.",
    ),
    p(
      "Use distinct captions that name the two schedules.",
      "Đặt caption riêng ghi rõ lịch ngày thường và lịch cuối tuần.",
    ),
    p(
      "The shared column headings already name both schedules unambiguously.",
      "Các tiêu đề cột giống nhau đã nêu rõ cả hai lịch.",
    ),
  ],
  [
    p(
      "Clicking the Visit hour label does not focus the field with id=visit-hour; the label uses for=time.",
      "Bấm nhãn Giờ đến không đưa tiêu điểm vào ô id=visit-hour; nhãn dùng for=time.",
    ),
    p(
      "The label's association is broken.",
      "Liên kết giữa nhãn và ô nhập bị sai.",
    ),
    p(
      "Change for to visit-hour and retest focus and the accessible name.",
      "Đổi for thành visit-hour rồi kiểm lại tiêu điểm và tên trợ năng.",
    ),
    p(
      "Changing only name to time repairs the label association.",
      "Chỉ đổi name thành time là sửa được liên kết nhãn.",
    ),
  ],
  [
    p(
      "The browser reads the label correctly but the control without a name never appears in the query.",
      "Trình duyệt đọc đúng nhãn nhưng ô không có name không xuất hiện trong truy vấn.",
    ),
    p(
      "Having an accessible name does not create a submitted key.",
      "Có tên trợ năng không tự tạo tên trường được gửi.",
    ),
    p(
      "Set name on the control and verify the key in a valid query.",
      "Thêm name vào ô và kiểm tên trường trong truy vấn hợp lệ.",
    ),
    p(
      "A field's visible label is always used as its query key.",
      "Chữ trên nhãn luôn được dùng làm tên trường trong truy vấn.",
    ),
  ],
  [
    p(
      "The only instruction inside a number field disappears when a user types.",
      "Dòng hướng dẫn duy nhất trong ô số biến mất khi người dùng nhập.",
    ),
    p(
      "The placeholder is not a persistent label.",
      "Chữ gợi ý không phải nhãn luôn hiện.",
    ),
    p(
      "Add a visible label and keep the allowed range available outside the input.",
      "Thêm nhãn luôn hiện và để khoảng hợp lệ ở ngoài ô nhập.",
    ),
    p(
      "Making the placeholder more descriptive keeps it visible after typing.",
      "Viết chữ gợi ý rõ hơn sẽ khiến nó không biến mất khi nhập.",
    ),
  ],
  [
    p(
      "The value 7 is typed into a required number field whose minimum is 8.",
      "Người dùng gõ được 7 vào ô số bắt buộc có giá trị nhỏ nhất là 8.",
    ),
    p(
      "Ability to type a value does not establish validity.",
      "Gõ được giá trị chưa có nghĩa là giá trị hợp lệ.",
    ),
    p(
      "Submit 7 and then 8 and compare whether each changes the URL.",
      "Gửi lần lượt 7 và 8 rồi so xem lần nào làm URL đổi.",
    ),
    p(
      "The field accepts 7 because the browser allows its characters to be typed.",
      "Ô chấp nhận 7 vì trình duyệt cho gõ ký tự đó.",
    ),
  ],
  [
    p(
      "A numeric field accepts an empty submission although min=1 is present.",
      "Ô số vẫn gửi được khi để trống dù có min=1.",
    ),
    p(
      "A minimum does not make entering a value mandatory.",
      "Giá trị nhỏ nhất không bắt buộc người dùng phải nhập.",
    ),
    p(
      "Add required if a value is mandatory and retest the empty field.",
      "Thêm required nếu phải nhập rồi thử lại khi để trống.",
    ),
    p(
      "Making the minimum 2 is enough to reject an empty field.",
      "Đổi giá trị nhỏ nhất thành 2 là đủ để chặn ô trống.",
    ),
  ],
  [
    p(
      "A valid local request contains ?visit-hour=12; the directory table is unchanged.",
      "Yêu cầu cục bộ hợp lệ có ?visit-hour=12 nhưng bảng không đổi.",
    ),
    p(
      "The browser serialized the field; the static page did not process it.",
      "Trình duyệt đưa trường vào URL; trang tĩnh không xử lý giá trị.",
    ),
    p(
      "Record the submitted key and keep the practice description explicit about its limits.",
      "Ghi tên trường đã gửi và nêu rõ giới hạn của bài thực hành.",
    ),
    p(
      "The visible query proves that the application saved a reservation.",
      "Thấy truy vấn là đủ chứng minh hệ thống đã lưu lịch.",
    ),
  ],
  [
    p(
      "A real booking application's design lists only browser-side required and range checks.",
      "Thiết kế của ứng dụng đặt lịch thật chỉ ghi kiểm trường bắt buộc và khoảng trong trình duyệt.",
    ),
    p(
      "Those checks guide users but are not receiving-application enforcement.",
      "Các phép kiểm đó hỗ trợ nhập liệu chứ chưa bảo đảm quy tắc ở nơi nhận.",
    ),
    p(
      "Require the application that receives data to independently enforce its rules.",
      "Yêu cầu ứng dụng nhận dữ liệu tự kiểm tra và áp dụng quy tắc của nó.",
    ),
    p(
      "Adding native constraints proves all bookings satisfy the service rules.",
      "Thêm ràng buộc HTML là đủ chứng minh mọi lịch đều đúng quy định.",
    ),
  ],
  [
    p(
      "A frame shows the route properly but has no descriptive title.",
      "Khung nhúng hiển thị sơ đồ đúng nhưng không có title rõ nghĩa.",
    ),
    p(
      "Visible content does not supply a descriptive title for the frame element.",
      "Nội dung nhìn thấy không tự đặt tên mô tả cho phần tử khung.",
    ),
    p(
      "Name the frame by its purpose and provide a visible independent link.",
      "Đặt tên khung theo mục đích và thêm liên kết nhìn thấy để mở riêng.",
    ),
    p(
      "The embedded page's heading always makes the host frame's name clear.",
      "Tiêu đề trong trang nhúng luôn làm rõ tên khung của trang chính.",
    ),
  ],
  [
    p(
      "The HTML checker reports no errors, but Tab cannot reach the interactive control.",
      "Công cụ báo HTML không lỗi nhưng Tab không đến được điều khiển.",
    ),
    p(
      "Markup validity does not prove keyboard usability.",
      "HTML hợp lệ không chứng minh dùng được với bàn phím.",
    ),
    p(
      "Use an appropriate native control and walk through Tab and activation.",
      "Dùng điều khiển HTML chuẩn phù hợp rồi thử Tab và thao tác kích hoạt.",
    ),
    p(
      "Passing the validator outweighs the observed keyboard problem.",
      "Kết quả qua công cụ kiểm đủ để bỏ qua vấn đề bàn phím.",
    ),
  ],
  [
    p(
      "A navigation link and a submit button use the same styling.",
      "Liên kết điều hướng và nút gửi có cùng kiểu trình bày.",
    ),
    p(
      "Visual similarity does not make their roles interchangeable.",
      "Giống nhau về hình thức không có nghĩa là vai trò thay được cho nhau.",
    ),
    p(
      "Keep the anchor for navigation and the submit button for form submission.",
      "Giữ thẻ a cho điều hướng và nút submit cho thao tác gửi biểu mẫu.",
    ),
    p(
      "Both should be represented as links because their colors match.",
      "Cả hai phải là liên kết vì có cùng màu.",
    ),
  ],
];

const visual = p(
  "Change only its color and accept the result.",
  "Chỉ đổi màu rồi chấp nhận kết quả.",
);
const unrelated = p(
  "Use the page title as proof instead of testing that element.",
  "Lấy tên trang làm bằng chứng thay vì kiểm chính phần tử đó.",
);
const lessonId = webCourseId + "-html";

export function htmlReview() {
  return composeAssessment(
    lessonId + "-review",
    [
      analyticsPool(lessonId, {
        easy: [
          {
            key: "read-semantic-evidence",
            cases: cases.map(([q, finding, , mistake]) =>
              one(
                p(
                  q[0] + " What can you conclude?",
                  q[1] + " Có thể kết luận gì?",
                ),
                finding,
                mistake,
                visual,
                unrelated,
              ),
            ),
          },
        ],
        medium: [
          {
            key: "connect-finding-and-repair",
            cases: cases.map(([q, finding, repair, mistake]) =>
              both(
                p(
                  q[0] + " Choose the finding and a direct repair or check.",
                  q[1] + " Chọn kết luận và cách sửa hoặc kiểm trực tiếp.",
                ),
                finding,
                repair,
                mistake,
                visual,
              ),
            ),
          },
        ],
        hard: [
          {
            key: "review-an-acceptance-claim",
            cases: cases.map(([q, finding, repair, mistake]) =>
              both(
                p(
                  `Observation: ${q[0]} Proposed conclusion: “${mistake[0]}” Choose what the evidence actually supports and what would verify the behavior.`,
                  `Quan sát: ${q[1]} Kết luận đề xuất: “${mistake[1]}” Chọn kết luận có căn cứ và cách kiểm hành vi.`,
                ),
                finding,
                repair,
                mistake,
                unrelated,
              ),
            ),
          },
        ],
        match: cases.slice(0, 10).map(([q, finding]) => [q, finding]),
        diagnose: cases.slice(10).map(([q, , repair]) => [q, repair]),
      }),
    ],
    "SECTION_REVIEW",
  );
}
