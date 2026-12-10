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
  conclusion: Text,
  check: Text,
  misconception: Text,
];

const scenarios: readonly Scenario[] = [
  [
    p(
      "The HTML loads but Network reports 404 for directory.css.",
      "HTML tải được nhưng Network báo 404 cho directory.css.",
    ),
    p(
      "The stylesheet resource was not loaded.",
      "Trình duyệt chưa tải được tệp CSS.",
    ),
    p(
      "Compare the link href with the CSS filename and served folder.",
      "So href của thẻ link với tên tệp CSS và thư mục đang phục vụ.",
    ),
    p(
      "A CSS selector was overridden by a more specific rule.",
      "Một bộ chọn CSS bị quy tắc ưu tiên hơn ghi đè.",
    ),
  ],
  [
    p(
      "Two normal nav a color rules in the same stylesheet layer both match.",
      "Hai quy tắc màu nav a thông thường trong cùng lớp đều khớp.",
    ),
    p(
      "With all earlier cascade factors tied, the rule later in source wins.",
      "Nếu các yếu tố ưu tiên trước đều bằng nhau, quy tắc viết sau thắng.",
    ),
    p(
      "Inspect the declaration that is crossed out and the computed link color.",
      "Xem khai báo bị gạch và màu tính được của liên kết.",
    ),
    p(
      "The browser chooses the rule with the longer declaration.",
      "Trình duyệt chọn quy tắc có khai báo dài hơn.",
    ),
  ],
  [
    p(
      "Within one normal author layer, a link matches both nav a and .hours-link.",
      "Trong cùng lớp của CSS tác giả, liên kết khớp cả nav a và .hours-link, đều là khai báo thường.",
    ),
    p(
      "The class has higher specificity than the two type selectors.",
      "Bộ chọn lớp ưu tiên hơn hai bộ chọn theo thẻ.",
    ),
    p(
      "Confirm both matched rules and check that neither uses a different layer or importance.",
      "Xác nhận hai quy tắc cùng khớp và không khác lớp hay mức quan trọng.",
    ),
    p(
      "A compound path with more characters is necessarily more specific.",
      "Bộ chọn có nhiều ký tự hơn nhất thiết ưu tiên hơn.",
    ),
  ],
  [
    p(
      "The main area sets color, and its paragraph has no declaration for color.",
      "Vùng main đặt color, còn đoạn văn con không khai báo color.",
    ),
    p(
      "Color can be inherited from the parent.",
      "Màu chữ có thể được kế thừa từ phần tử cha.",
    ),
    p(
      "Inspect the paragraph and trace the inherited property to its source.",
      "Kiểm đoạn văn rồi lần thuộc tính kế thừa về nguồn.",
    ),
    p(
      "The paragraph inherits the parent's border because it inherits color.",
      "Đoạn văn kế thừa cả viền vì đã kế thừa màu.",
    ),
  ],
  [
    p(
      "A control changes appearance under the pointer, but Tab leaves no visible indicator.",
      "Điều khiển đổi kiểu khi rê chuột, nhưng khi dùng Tab lại không thấy dấu tiêu điểm.",
    ),
    p(
      "The styling provides pointer feedback but not usable keyboard focus.",
      "Kiểu hiện tại phản hồi chuột nhưng thiếu dấu tiêu điểm cho bàn phím.",
    ),
    p(
      "Add a visible focus style and verify it while tabbing to the control.",
      "Thêm dấu tiêu điểm nhìn thấy được rồi dùng Tab để thử.",
    ),
    p(
      "A pointer hover rule also gives keyboard users a guaranteed indicator.",
      "Quy tắc rê chuột cũng bảo đảm có dấu cho người dùng bàn phím.",
    ),
  ],
  [
    p(
      "A 200px content box has 8px padding and 2px border on each side.",
      "Hộp nội dung rộng 200px có đệm 8px và viền 2px mỗi bên.",
    ),
    p(
      "The outer width before margins is 220px.",
      "Chiều rộng ngoài chưa tính lề là 220px.",
    ),
    p(
      "Read the size diagram and compare again after setting border-box.",
      "Đọc sơ đồ hộp rồi so lại khi đặt border-box.",
    ),
    p(
      "The total width before margins is still 200px.",
      "Tổng chiều rộng chưa tính lề vẫn là 200px.",
    ),
  ],
  [
    p(
      "A 240px border-box has a 12px margin on each side.",
      "Hộp border-box rộng 240px có lề 12px mỗi bên.",
    ),
    p(
      "Before any other layout effects, the box plus these margins accounts for 264px.",
      "Chưa xét tác động khác của bố cục, hộp và hai lề này chiếm 264px.",
    ),
    p(
      "Inspect the margin and border edges separately.",
      "Kiểm mép lề và mép viền riêng.",
    ),
    p(
      "Border-box includes all margins in the specified 240px.",
      "Border-box tính cả lề trong 240px đã đặt.",
    ),
  ],
  [
    p(
      "A header has a fixed height and clips a two-line Vietnamese title.",
      "Đầu trang có chiều cao cứng và cắt mất chữ khi tiêu đề tiếng Việt xuống hai dòng.",
    ),
    p(
      "The height was fixed around a shorter label.",
      "Chiều cao được cố định theo nhãn ngắn hơn.",
    ),
    p(
      "Allow height to grow and repeat the check with the longer text.",
      "Cho chiều cao tăng theo nội dung rồi thử lại với chữ dài.",
    ),
    p(
      "Setting overflow to hidden preserves all the text for readers.",
      "Đặt overflow: hidden giúp người đọc thấy đủ chữ.",
    ),
  ],
  [
    p(
      "The planning box is moved with position: relative and top.",
      "Hộp dự kiến được dời bằng position: relative và top.",
    ),
    p(
      "The box is painted at an offset; its original layout space remains.",
      "Hộp được vẽ lệch đi nhưng chỗ ban đầu trong bố cục vẫn còn.",
    ),
    p(
      "Compare its painted edge with the space reserved next to neighboring content.",
      "So mép hiển thị với chỗ bố cục dành cạnh nội dung kế bên.",
    ),
    p(
      "Relative positioning removes the box from flow like absolute positioning.",
      "Định vị tương đối đưa hộp ra khỏi luồng như định vị tuyệt đối.",
    ),
  ],
  [
    p(
      "An absolutely positioned sidebar overlaps the schedule when the heading wraps.",
      "Thanh bên định vị tuyệt đối đè lên lịch khi tiêu đề xuống dòng.",
    ),
    p(
      "The sidebar reserves no space in normal flow.",
      "Thanh bên không dành chỗ trong luồng mặc định.",
    ),
    p(
      "Use a track or a stacked layout that leaves room for both sections.",
      "Dùng cột Grid hoặc bố cục xếp dọc để dành chỗ cho cả hai mục.",
    ),
    p(
      "Increasing z-index creates enough layout space for the schedule.",
      "Tăng z-index tạo thêm chỗ bố cục cho bảng giờ.",
    ),
  ],
  [
    p(
      "A Flexbox navigation list has a long third label at 320px.",
      "Danh sách Flexbox có nhãn thứ ba dài ở 320px.",
    ),
    p(
      "Flex items may need more than one line to fit.",
      "Các phần tử flex có thể cần nhiều hơn một hàng để vừa.",
    ),
    p(
      "Permit wrapping and check the long link without clipping or hiding it.",
      "Cho phép xuống hàng rồi kiểm liên kết dài không bị cắt hay ẩn.",
    ),
    p(
      "A larger gap lets a nowrap row break into new lines.",
      "Tăng gap sẽ làm hàng nowrap tự xuống hàng.",
    ),
  ],
  [
    p(
      "A flex container changes flex-direction from row to column.",
      "Hộp flex đổi flex-direction từ row sang column.",
    ),
    p(
      "The main axis changes, so main-axis alignment is now across a different direction.",
      "Trục chính thay đổi, nên thuộc tính căn theo trục chính tác động theo hướng khác.",
    ),
    p(
      "Check the main axis before changing justify-content or align-items.",
      "Xác định trục chính trước khi đổi justify-content hoặc align-items.",
    ),
    p(
      "Justify-content always aligns horizontally, whatever the direction.",
      "Justify-content luôn căn ngang dù đặt hướng nào.",
    ),
  ],
  [
    p(
      "The visual first navigation item is third in the source because of CSS order.",
      "Mục điều hướng nhìn thấy đầu tiên đứng thứ ba trong mã do thuộc tính order.",
    ),
    p(
      "Visual order may not match keyboard order.",
      "Thứ tự nhìn thấy có thể không khớp thứ tự bàn phím.",
    ),
    p(
      "Restore a logical source order and test Tab separately.",
      "Khôi phục thứ tự hợp lý trong HTML rồi kiểm Tab riêng.",
    ),
    p(
      "Flexbox order always reorders keyboard focus.",
      "Thuộc tính order của Flexbox luôn đổi thứ tự tiêu điểm.",
    ),
  ],
  [
    p(
      "Two Grid columns are 3fr and 2fr in an 816px container with a 16px gap and no other width limits.",
      "Hai cột Grid có 3fr và 2fr trong khung 816px, cách nhau 16px và không có ràng buộc khác.",
    ),
    p(
      "There are 800px to split; the tracks are 480px and 320px.",
      "Có 800px để chia; hai cột rộng 480px và 320px.",
    ),
    p(
      "Check each computed track after reserving space for the gap.",
      "Kiểm từng cột tính được sau khi trừ khoảng cách giữa cột.",
    ),
    p(
      "The full 816px is available before adding the gap afterward.",
      "Chia cả 816px cho hai cột rồi cộng thêm khoảng cách.",
    ),
  ],
  [
    p(
      "An introduction should span both desktop Grid columns.",
      "Đoạn mở đầu cần trải qua cả hai cột Grid ở màn hình rộng.",
    ),
    p(
      "This is a placement rule for one grid item.",
      "Đây là quy tắc đặt một phần tử trong lưới.",
    ),
    p(
      "Set grid-column: 1 / -1 for that item and verify the sections still have separate tracks.",
      "Đặt grid-column: 1 / -1 cho phần tử đó rồi kiểm hai mục vẫn có cột riêng.",
    ),
    p(
      "Giving main a fixed width makes every item span two columns.",
      "Đặt main rộng cố định làm mọi phần tử trải qua hai cột.",
    ),
  ],
  [
    p(
      "The CSS uses min-width: 48rem with a default 16px initial browser font size.",
      "CSS dùng min-width: 48rem với cỡ chữ ban đầu mặc định của trình duyệt là 16px.",
    ),
    p(
      "The media rule matches at 768px but not at 767px.",
      "Quy tắc khớp ở 768px nhưng không khớp ở 767px.",
    ),
    p(
      "Test both widths to verify the exact switch.",
      "Thử cả hai chiều rộng để kiểm điểm chuyển chính xác.",
    ),
    p(
      "Both widths are below the threshold because min-width excludes equality.",
      "Cả hai đều dưới ngưỡng vì min-width không tính trường hợp bằng.",
    ),
  ],
  [
    p(
      "The route image is wider than the content column on a phone.",
      "Sơ đồ rộng hơn cột nội dung trên điện thoại.",
    ),
    p(
      "The image should be able to shrink while retaining its aspect ratio.",
      "Hình cần co được mà vẫn giữ tỷ lệ.",
    ),
    p(
      "Cap its inline size at 100% and let the block size be automatic.",
      "Giới hạn kích thước ngang ở 100% và để chiều còn lại tự tính.",
    ),
    p(
      "Forcing both dimensions to fill the column preserves proportions automatically.",
      "Ép cả hai chiều lấp đầy cột sẽ tự giữ tỷ lệ hình.",
    ),
  ],
  [
    p(
      "A long string still overflows a narrow Grid track when the track can shrink.",
      "Một chuỗi dài vẫn tràn khỏi cột Grid hẹp dù cột co được.",
    ),
    p(
      "Allowing a track to shrink does not itself make the string wrap.",
      "Cho cột co chưa tự làm chuỗi xuống dòng.",
    ),
    p(
      "Identify the overflowing item and apply an appropriate wrapping rule.",
      "Tìm phần tử tràn rồi dùng quy tắc ngắt dòng phù hợp.",
    ),
    p(
      "The only reliable repair is to hide all page overflow.",
      "Cách sửa đáng tin duy nhất là ẩn mọi phần tràn của trang.",
    ),
  ],
  [
    p(
      "The submit button animates its background in both motion settings.",
      "Nút gửi chuyển động màu nền ở cả hai chế độ.",
    ),
    p(
      "The preference is not respected by the optional transition.",
      "Hiệu ứng tùy chọn chưa tôn trọng tùy chọn giảm chuyển động.",
    ),
    p(
      "Limit the animation to no-preference and verify the focus state still works in reduce.",
      "Chỉ bật hiệu ứng với no-preference rồi kiểm tiêu điểm vẫn có ở reduce.",
    ),
    p(
      "A reduced-motion setting should also disable the submit action.",
      "Bật giảm chuyển động cũng phải tắt thao tác gửi.",
    ),
  ],
  [
    p(
      "Someone proposes a CSS utility library as proof the new directory is accessible.",
      "Có người dùng việc thêm thư viện CSS tiện ích làm bằng chứng danh mục đã dễ tiếp cận.",
    ),
    p(
      "A library can supply styles, but does not establish accessible behavior.",
      "Thư viện có thể cung cấp kiểu, nhưng không chứng minh hành vi dễ tiếp cận.",
    ),
    p(
      "Inspect the applied rules and test narrow reflow, keyboard focus and form behavior.",
      "Xem quy tắc đã áp dụng rồi thử bố cục hẹp, tiêu điểm và biểu mẫu.",
    ),
    p(
      "If the framework loads, accessibility testing is unnecessary.",
      "Nếu framework tải được thì không cần kiểm khả năng tiếp cận.",
    ),
  ],
];

const onlyScreenshot = p(
  "Use only a desktop screenshot to sign off.",
  "Chỉ dùng ảnh màn hình rộng để xác nhận.",
);
const onlyMarkup = p(
  "Inspect the HTML title instead of measuring the style.",
  "Xem title trong HTML thay cho đo kiểu.",
);
const id = webCourseId + "-css";

export function cssReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          {
            key: "identify-css-effect",
            cases: scenarios.map(([q, finding, , mistake]) =>
              one(
                p(
                  q[0] + " What does this show?",
                  q[1] + " Điều này cho thấy gì?",
                ),
                finding,
                mistake,
                onlyScreenshot,
                onlyMarkup,
              ),
            ),
          },
        ],
        medium: [
          {
            key: "find-and-verify-style",
            cases: scenarios.map(([q, finding, evidence, mistake]) =>
              both(
                p(
                  q[0] + " Choose the finding and an appropriate check.",
                  q[1] + " Chọn kết luận và cách kiểm phù hợp.",
                ),
                finding,
                evidence,
                mistake,
                onlyScreenshot,
              ),
            ),
          },
        ],
        hard: [
          {
            key: "correct-a-css-review-claim",
            cases: scenarios.map(([q, finding, evidence, mistake]) =>
              both(
                p(
                  `Observed: ${q[0]} Proposed finding: “${mistake[0]}” Choose the defensible finding and a direct follow-up.`,
                  `Quan sát: ${q[1]} Nhận định đề xuất: “${mistake[1]}” Chọn kết luận có căn cứ và bước kiểm trực tiếp.`,
                ),
                finding,
                evidence,
                mistake,
                onlyMarkup,
              ),
            ),
          },
        ],
        match: scenarios.slice(0, 10).map(([q, finding]) => [q, finding]),
        diagnose: scenarios.slice(10).map(([q, , evidence]) => [q, evidence]),
      }),
    ],
    "SECTION_REVIEW",
  );
}
