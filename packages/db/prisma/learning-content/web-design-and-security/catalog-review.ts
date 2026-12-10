import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p, webCourseId } from "./model";

type Evidence = readonly [
  situation: Text,
  finding: Text,
  check: Text,
  misconception: Text,
];
const cases: readonly Evidence[] = [
  [
    p(
      "A file contains an unquoted object key.",
      "Tệp có tên trường đối tượng không đặt trong dấu nháy.",
    ),
    p("It is not valid JSON syntax.", "Đây không phải cú pháp JSON hợp lệ."),
    p(
      "Quote the property name and verify the document decodes.",
      "Đặt tên trường trong dấu nháy kép rồi kiểm tệp đọc được.",
    ),
    p(
      "The application version field makes unquoted keys valid JSON.",
      "Trường phiên bản làm tên không có dấu nháy hợp lệ trong JSON.",
    ),
  ],
  [
    p('The hours.open value is "8".', 'Giá trị hours.open là "8".'),
    p(
      "The value is a JSON string, not a numeric hour.",
      "Đó là chuỗi JSON, không phải giờ dạng số.",
    ),
    p(
      "Use an integer number and run the hour-domain check.",
      "Dùng số nguyên rồi chạy phép kiểm khoảng giờ.",
    ),
    p(
      "The file is invalid JSON because it contains a quoted digit.",
      "Tệp sai cú pháp JSON vì chứa chữ số trong dấu nháy.",
    ),
  ],
  [
    p("JSON.parse returns a boolean.", "JSON.parse trả giá trị đúng sai."),
    p(
      "The syntax may be valid, but a catalog must be an object.",
      "Cú pháp có thể hợp lệ, nhưng danh mục phải là đối tượng.",
    ),
    p(
      "Check the top-level shape before inspecting fields.",
      "Kiểm cấu trúc cấp ngoài trước khi đọc trường.",
    ),
    p(
      "A successful parse proves the value is a catalog.",
      "Đọc được JSON chứng minh đó là danh mục.",
    ),
  ],
  [
    p("Version 2 contains services: [].", "Phiên bản 2 có services: []."),
    p(
      "An empty list can be a valid supported catalog.",
      "Danh sách rỗng có thể là danh mục hợp lệ.",
    ),
    p(
      "Verify the reader returns an empty result rather than a version error.",
      "Kiểm bộ đọc trả kết quả rỗng chứ không báo lỗi phiên bản.",
    ),
    p(
      "All empty catalogs have an invalid version.",
      "Mọi danh mục rỗng đều sai phiên bản.",
    ),
  ],
  [
    p(
      "The version number is 3 while the reader only supports 1 and 2.",
      "Tệp ghi phiên bản 3 trong khi bộ đọc chỉ hỗ trợ 1 và 2.",
    ),
    p(
      "The version is unsupported regardless of familiar-looking field names.",
      "Phiên bản chưa được hỗ trợ dù tên trường trông quen.",
    ),
    p(
      "Reject it and add an explicit reader only after defining its contract.",
      "Từ chối tệp; chỉ thêm bộ đọc khi đã xác định cấu trúc mới.",
    ),
    p(
      "Assume it is the latest format and render any matching fields.",
      "Coi đó là định dạng mới nhất rồi hiện trường nào khớp.",
    ),
  ],
  [
    p(
      "Version 1 has entries while version 2 has services.",
      "Phiên bản 1 dùng entries còn phiên bản 2 dùng services.",
    ),
    p(
      "The two versions have different keys for the collection.",
      "Hai phiên bản dùng tên trường khác nhau cho danh sách.",
    ),
    p(
      "Select a reader by version and map each list explicitly.",
      "Chọn bộ đọc theo phiên bản rồi ánh xạ từng danh sách tường minh.",
    ),
    p(
      "The renderer must check both field names on every row.",
      "Bộ hiển thị phải tự kiểm cả hai tên trường ở mỗi hàng.",
    ),
  ],
  [
    p(
      "Version 1 calls the library key code; version 2 calls it id.",
      "Phiên bản 1 gọi mã thư viện là code, phiên bản 2 gọi là id.",
    ),
    p(
      "Both fields represent the same stable identity.",
      "Hai trường đều biểu thị một mã dịch vụ ổn định.",
    ),
    p(
      "Normalize both to id and compare the canonical records.",
      "Chuẩn hóa cả hai về id rồi so bản ghi chuẩn.",
    ),
    p(
      "Every field rename requires a new service identity.",
      "Mỗi lần đổi tên trường phải cấp mã dịch vụ mới.",
    ),
  ],
  [
    p("Two services both use ID library.", "Hai dịch vụ cùng dùng mã library."),
    p(
      "The uniqueness rule is violated even if the names differ.",
      "Đã vi phạm quy tắc mã duy nhất dù tên khác nhau.",
    ),
    p(
      "Reject the duplicate before building view rows.",
      "Từ chối mã trùng trước khi tạo hàng hiển thị.",
    ),
    p(
      "Different display names make the duplicate IDs harmless.",
      "Tên hiển thị khác nhau khiến mã trùng không có vấn đề.",
    ),
  ],
  [
    p("The room field contains only spaces.", "Trường phòng chỉ có dấu cách."),
    p(
      "The string has no usable room value.",
      "Chuỗi không chứa giá trị phòng dùng được.",
    ),
    p(
      "Check trimmed text, not only the string type.",
      "Kiểm chữ sau khi bỏ dấu cách ở hai đầu, không chỉ kiểm kiểu.",
    ),
    p(
      "Any value of type string passes the nonempty rule.",
      "Mọi giá trị kiểu chuỗi đều thỏa yêu cầu không rỗng.",
    ),
  ],
  [
    p(
      "A service opens at 10 and closes at 9 under the same-day contract.",
      "Dịch vụ mở 10 giờ và đóng 9 giờ theo quy ước cùng ngày.",
    ),
    p(
      "The ordering violates the window contract.",
      "Thứ tự giờ không đúng quy ước.",
    ),
    p(
      "Verify that the version reader rejects the record with a range error.",
      "Xác nhận bộ đọc từ chối bản ghi vì sai khoảng.",
    ),
    p(
      "Silently assume the service remains open until the next day.",
      "Ngầm cho rằng dịch vụ mở qua ngày hôm sau.",
    ),
  ],
  [
    p(
      "After changing locale, the English and Vietnamese labels are different but the ID remains library.",
      "Sau khi đổi ngôn ngữ, nhãn Anh và Việt khác nhau nhưng mã vẫn là library.",
    ),
    p(
      "The presentation changed without changing service identity.",
      "Cách hiển thị thay đổi nhưng danh tính dịch vụ không đổi.",
    ),
    p(
      "Assert that labels translate and IDs stay equal.",
      "Kiểm nhãn được dịch và mã vẫn bằng nhau.",
    ),
    p(
      "A changed label necessarily creates a new service.",
      "Đổi nhãn nhất thiết tạo dịch vụ khác.",
    ),
  ],
  [
    p(
      "The displayed hour is 08:00 and the stored opening hour is 8.",
      "Giờ hiện là 08:00 còn giờ mở được lưu là 8.",
    ),
    p(
      "Formatting changed the representation, not the underlying hour.",
      "Định dạng đổi cách thể hiện, không đổi giá trị giờ gốc.",
    ),
    p(
      "Test the numeric value and its formatted view independently.",
      "Kiểm riêng giờ dạng số và chữ hiển thị.",
    ),
    p(
      "The store should replace every numeric hour with its formatted string.",
      "Nên thay mọi giờ dạng số trong dữ liệu bằng chuỗi đã định dạng.",
    ),
  ],
  [
    p(
      "The replacement has three rows in both versions, but one room differs.",
      "Cách mới cho ba dòng ở cả hai phiên bản nhưng một phòng khác nhau.",
    ),
    p(
      "Matching counts do not establish equivalence.",
      "Số hàng bằng nhau chưa chứng minh nội dung tương đương.",
    ),
    p(
      "Compare normalized content and view rows, including room.",
      "So bản ghi chuẩn hóa và hàng hiển thị, kể cả phòng.",
    ),
    p(
      "Three rows in both files prove parity even if room values differ.",
      "Cả hai có ba dòng là đủ chứng minh tương đương dù khác phòng.",
    ),
  ],
  [
    p(
      "Version 1 is missing titleVi in only one row.",
      "Phiên bản 1 thiếu titleVi ở đúng một hàng.",
    ),
    p(
      "The old source fails the same bilingual requirement as the new source.",
      "Nguồn cũ không đạt cùng yêu cầu song ngữ áp dụng cho nguồn mới.",
    ),
    p(
      "Repair the specific field and retain a regression check for missing text.",
      "Sửa đúng trường rồi giữ phép kiểm lỗi thiếu chữ.",
    ),
    p(
      "Ignore old missing translations because only new data has a contract.",
      "Bỏ qua bản dịch thiếu ở tệp cũ vì chỉ tệp mới có quy ước.",
    ),
  ],
  [
    p(
      "The legacy template uses ng-repeat for entries.",
      "Mẫu cũ dùng ng-repeat cho entries.",
    ),
    p(
      "The old view represents each entry as its own row.",
      "Giao diện cũ biểu diễn mỗi bản ghi bằng một hàng.",
    ),
    p(
      "Compare the replacement's rows with the intended list and order.",
      "So các hàng của cách mới với danh sách và thứ tự cần giữ.",
    ),
    p(
      "One ng-repeat directive displays only the first entry.",
      "Một chỉ thị ng-repeat chỉ hiện bản ghi đầu tiên.",
    ),
  ],
  [
    p(
      "The old template uses track by entry.code.",
      "Mẫu cũ dùng track by entry.code.",
    ),
    p(
      "The old view identifies a repeated row by service code.",
      "Giao diện cũ nhận diện hàng lặp qua mã dịch vụ.",
    ),
    p(
      "Use the normalized ID and check that rows retain their identities after migration.",
      "Dùng id đã chuẩn hóa rồi kiểm mã hàng không đổi sau chuyển đổi.",
    ),
    p(
      "Use the rendered English title instead of the service key.",
      "Dùng tên tiếng Anh đang hiện thay cho mã dịch vụ.",
    ),
  ],
  [
    p(
      "A team reads the AngularJS source to understand the old output.",
      "Nhóm đọc mã AngularJS để hiểu kết quả cũ.",
    ),
    p(
      "Historical behavior can be documented without deploying a legacy runtime.",
      "Có thể ghi nhận hành vi cũ mà không cần triển khai môi trường cũ.",
    ),
    p(
      "Capture expected rows and test a supported replacement.",
      "Ghi các hàng mong đợi rồi kiểm cách thay thế.",
    ),
    p(
      "Reading legacy code obliges the team to install it in production.",
      "Đọc mã cũ buộc nhóm phải cài nó lên hệ thống thật.",
    ),
  ],
  [
    p(
      "The adapter compares new and old views in English only.",
      "Bộ chuyển đổi chỉ so kết quả cũ và mới bằng tiếng Anh.",
    ),
    p(
      "Vietnamese regressions could still be missed.",
      "Vẫn có thể bỏ sót lỗi ở tiếng Việt.",
    ),
    p(
      "Compare the two view models in Vietnamese as well.",
      "So hai bộ dữ liệu giao diện bằng tiếng Việt nữa.",
    ),
    p(
      "Matching English labels establishes all language behavior.",
      "Tên tiếng Anh khớp chứng minh mọi ngôn ngữ đều đúng.",
    ),
  ],
  [
    p(
      "A producer still sends version 1 while the team plans to retire its reader.",
      "Một nguồn vẫn gửi phiên bản 1 trong khi nhóm định bỏ bộ đọc cũ.",
    ),
    p(
      "Removing the reader now can break a supported producer.",
      "Bỏ bộ đọc lúc này có thể làm hỏng nguồn còn được hỗ trợ.",
    ),
    p(
      "Confirm producers have switched and rehearse a rollback first.",
      "Xác nhận các nguồn đã chuyển rồi kiểm phương án quay lại.",
    ),
    p(
      "Delete the adapter once one example version-2 file works.",
      "Xóa bộ chuyển đổi ngay khi một tệp phiên bản 2 chạy được.",
    ),
  ],
  [
    p(
      "Printing has room B2 and hours 10 to 15 in both sources.",
      "Dịch vụ in có phòng B2 và giờ 10 đến 15 ở cả hai nguồn.",
    ),
    p(
      "It should add the same third row in each locale and both versions.",
      "Bản ghi nên tạo cùng hàng thứ ba ở mỗi ngôn ngữ và cả hai phiên bản.",
    ),
    p(
      "Confirm the third ID, Vietnamese room and rejection of a closing hour of 9.",
      "Kiểm mã thứ ba, phòng ở hàng tiếng Việt và việc từ chối giờ đóng 9.",
    ),
    p(
      "Only the count of added rows needs testing.",
      "Chỉ cần kiểm số hàng được thêm.",
    ),
  ],
];

const unrelated = p(
  "Check only the name of the download file.",
  "Chỉ kiểm tên tệp tải xuống.",
);
const appearance = p(
  "Use the page header color as the evidence.",
  "Dùng màu đầu trang làm bằng chứng.",
);
const id = webCourseId + "-json-migration";

export function catalogMigrationReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          {
            key: "read-the-catalog-contract",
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
            key: "verify-migration-evidence",
            cases: cases.map(([q, finding, check, wrong]) =>
              both(
                p(
                  q[0] + " Choose the finding and an appropriate check.",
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
            key: "audit-a-catalog-migration-claim",
            cases: cases.map(([q, finding, check, wrong]) =>
              both(
                p(
                  `Observed: ${q[0]} Proposed claim: “${wrong[0]}” Choose the correction and evidence.`,
                  `Quan sát: ${q[1]} Nhận định đề xuất: “${wrong[1]}” Chọn cách sửa nhận định và bằng chứng.`,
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
