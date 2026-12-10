import { b } from "./contract";
import { examBank, five, pair } from "./exam-design";
import { both, codePrompt, one } from "./review-builder";

export const finalIngestion = examBank(
  [
    five("fragment", (at, { hub }) =>
      one(
        codePrompt(
          at(
            "the same projection is used for all hubs. Why might this scan open fewer files?",
            "danh sách cột đọc giống nhau ở mọi điểm. Vì sao lần quét này có thể mở ít tệp hơn?",
          ),
          `table = dataset.to_table(columns=["shipment_id"], filter=ds.field("hub") == "${hub}")`,
        ),
        b(
          "The filter on the partition field can rule out entire folders.",
          "Điều kiện trên trường phân vùng có thể loại cả thư mục.",
        ),
        b(
          "Projecting shipment_id drops every row with a missing duration.",
          "Chọn shipment_id làm mất mọi dòng thiếu thời gian.",
        ),
        b(
          "Reading a column automatically assigns a shorter route.",
          "Đọc một cột tự gán tuyến ngắn hơn.",
        ),
        b(
          "A Parquet projection always skips all files.",
          "Chọn cột Parquet luôn bỏ qua tất cả tệp.",
        ),
      ),
    ),
    five("valid-snapshot", (at, { deadline }) =>
      one(
        at(
          `a row for a ${deadline}-hour service shows status delivered and elapsed hours are null. Which issue does this illustrate?`,
          `một bản ghi cho dịch vụ ${deadline} giờ có trạng thái đã giao nhưng thời gian thực tế là null. Đây là vấn đề gì?`,
        ),
        b(
          "The event can be read but does not meet the delivery measurement rule.",
          "Đọc được bản ghi nhưng không đạt quy tắc đo thời gian giao.",
        ),
        b(
          "Any JSON object with a null field is malformed.",
          "Đối tượng JSON có trường null luôn sai cú pháp.",
        ),
        b(
          "The record proves the order arrived in zero hours.",
          "Bản ghi chứng minh đơn giao trong 0 giờ.",
        ),
        b(
          "The planned route distance is necessarily missing.",
          "Quãng đường dự kiến chắc chắn bị thiếu.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A JSON line parses but lacks delivered hours.",
      "Dòng JSON đọc được nhưng thiếu thời gian khi đã giao.",
      "Reject by a business rule, not a syntax rule.",
      "Loại theo quy tắc nghiệp vụ, không phải quy tắc cú pháp.",
    ),
    pair(
      "One source contains a numeric ID with an unknown original zero prefix.",
      "Một nguồn ghi mã dạng số, không biết ban đầu có bao nhiêu số 0 ở đầu.",
      "Reject the incompatible ID contract rather than guessing the original text.",
      "Từ chối mã sai quy ước thay vì đoán chuỗi ban đầu.",
    ),
    pair(
      "After a scoped backfill, a partition outside the date window has a changed record.",
      "Sau lần sửa theo khoảng ngày, một phân vùng ngoài khoảng có bản ghi bị đổi.",
      "Reject the candidate even if its total number of rows is unchanged.",
      "Loại bản ứng viên kể cả khi tổng số dòng không đổi.",
    ),
    pair(
      "A missing status makes a comparison non-true.",
      "Trạng thái thiếu khiến phép so không cho kết quả true.",
      "Test explicitly for a null status.",
      "Kiểm tra riêng trạng thái null.",
    ),
    pair(
      "One invalid event trips two checks.",
      "Một bản ghi sai hai điều kiện.",
      "A first-reason total counts it once.",
      "Báo cáo lý do đầu tiên chỉ đếm bản ghi một lần.",
    ),
  ],
  {
    diagnose: [
      pair(
        "A weekly feed changes elapsed hours from integers to nested objects.",
        "Nguồn tuần đổi số giờ từ số nguyên sang đối tượng lồng.",
        "Audit the schema mismatch without converting incompatible values into outcomes.",
        "Kiểm tra lệch lược đồ, không biến dữ liệu sai kiểu thành kết quả giao hàng.",
      ),
      pair(
        "One file per order creates a huge listing.",
        "Mỗi vận đơn một tệp khiến danh sách tệp quá lớn.",
        "Choose a coarser partition key aligned with recurring filters.",
        "Chọn khóa phân vùng ít giá trị hơn, phù hợp bộ lọc thường dùng.",
      ),
      pair(
        "An intake has the expected total number of deliveries, but one file was repeated and another is absent.",
        "Lô nhận đúng tổng số lượt giao tệp, nhưng một tệp bị gửi lặp và tệp khác vắng.",
        "Reconcile distinct file IDs against the expected manifest before release.",
        "Đối chiếu từng mã tệp không trùng với bảng kê trước khi công bố.",
      ),
      pair(
        "An invalid event and a valid pending event are both labeled late.",
        "Bản ghi lỗi và bản ghi đang đi hợp lệ đều bị xếp trễ.",
        "Separate data-quality states from observed performance.",
        "Tách trạng thái chất lượng dữ liệu khỏi kết quả đã quan sát.",
      ),
      pair(
        "Adding a projected field is reported as changing the qualifying rows.",
        "Mở rộng danh sách cột nhưng báo rằng đổi các dòng thỏa điều kiện.",
        "Hold the filter fixed and verify the same row keys.",
        "Giữ nguyên bộ lọc và kiểm tra vẫn đúng tập khóa của các dòng.",
      ),
    ],
  },
);

export const finalJoins = examBank(
  [
    five("same-count-edits", (at, { measured }) =>
      one(
        at(
          `two corrected schedules each contain ${measured} rows. An audit finds an ID present in both, with reserved positions going from null to zero. What does that show?`,
          `hai bản lịch đều có ${measured} dòng. Một mã có trong cả hai, với số chỗ đã đặt đổi từ NULL sang 0. Điều đó cho thấy gì?`,
        ),
        b(
          "Its recorded value changed from unknown to a measured zero.",
          "Giá trị ghi nhận đổi từ chưa rõ sang số 0 đã ghi nhận.",
        ),
        b(
          "The slot was added because the old measurement was missing.",
          "Khung này được thêm vì bản cũ thiếu số đo.",
        ),
        b(
          "The extracts are equivalent because the row counts match.",
          "Hai bản giống nhau vì số dòng bằng nhau.",
        ),
        b(
          "It proves actual demand fell between the exports.",
          "Nhu cầu thực tế chắc chắn đã giảm giữa hai lần xuất.",
        ),
      ),
    ),
    five("guard-key", (at, { hub }) =>
      one(
        codePrompt(
          at(
            "key_count contains a row with count = 2. What does it establish?",
            "key_count có một dòng count = 2. Dòng đó cho thấy điều gì?",
          ),
          `ref = routes.where(F.col("hub") == "${hub}")\nkey_count = ref.groupBy("hub", "service").count()`,
        ),
        b(
          "Two route rows share the same composite key.",
          "Hai dòng tuyến có cùng khóa ghép.",
        ),
        b(
          "Two unique shipment IDs arrived late.",
          "Hai mã vận đơn khác nhau giao trễ.",
        ),
        b(
          "There are no duplicate lookup keys.",
          "Không có khóa trùng trong bảng tra.",
        ),
        b(
          "Both routes must have measured elapsed hours.",
          "Cả hai tuyến phải có số giờ thực tế.",
        ),
      ),
    ),
  ],
  [
    pair(
      "An output shows a blank category on both a detail row and a subtotal row.",
      "Đầu ra hiện ô trống ở cột nhóm trên cả một dòng chi tiết và một dòng tổng.",
      "Use the grouping indicator to tell a missing value from an omitted dimension.",
      "Dùng cờ nhóm để phân biệt thiếu giá trị với cột không dùng ở cấp tổng hợp.",
    ),
    pair(
      "Two extracts agree on the set of projected rows, but a repeated pair may have been lost.",
      "Hai bản có cùng tập dòng sau khi chọn cột, nhưng có thể một dòng lặp đã mất.",
      "Compare how many copies of each typed row occur in both extracts.",
      "So số lần xuất hiện của từng dòng cùng kiểu ở hai bản.",
    ),
    pair(
      "One reference version starts on the second dispatch day.",
      "Một phiên bản tuyến bắt đầu hiệu lực vào ngày điều phối thứ hai.",
      "Use the dispatch date to select the applicable version.",
      "Dùng ngày điều phối để chọn phiên bản đúng.",
    ),
    pair(
      "Two distinct UTC instants display the same local clock time at a hub.",
      "Hai thời điểm UTC khác nhau hiển thị cùng giờ địa phương tại một điểm.",
      "Retain the original instant when ordering events; the local label is not unique.",
      "Giữ thời điểm gốc khi sắp xếp sự kiện; nhãn giờ địa phương không duy nhất.",
    ),
    pair(
      "A facility has expected hourly readings but appears in no observation rows.",
      "Một cơ sở phải có số đo mỗi giờ nhưng không xuất hiện trong dữ liệu quan sát.",
      "The roster of expected readings can reveal a full coverage gap at that facility.",
      "Danh sách các mốc phải đo giúp phát hiện cơ sở đó thiếu toàn bộ số đo.",
    ),
  ],
  {
    choose: [
      five("distinguish-errors", (at, { measured }) =>
        both(
          at(
            `the joined output and manifest each have ${measured} rows, but at least one order matched multiple route rows. Which two checks could explain how totals nevertheless agree?`,
            `kết quả nối và danh sách cùng có ${measured} dòng nhưng ít nhất một đơn khớp nhiều tuyến. Hai kiểm tra nào có thể giải thích vì sao tổng vẫn khớp?`,
          ),
          b(
            "Compare output IDs against manifest IDs to look for drops.",
            "So mã trong kết quả với danh sách để tìm đơn bị mất.",
          ),
          b(
            "Check duplicate counts at the output shipment ID grain.",
            "Đếm số dòng theo mã để kiểm tra đơn bị lặp trong kết quả.",
          ),
          b(
            "Check only the average observed duration.",
            "Chỉ kiểm tra thời gian thực tế trung bình.",
          ),
          b(
            "Compare reporting dates while ignoring keys.",
            "So ngày lập báo cáo mà không kiểm tra khóa.",
          ),
        ),
      ),
      five("join-metrics", (at, { hub }) =>
        both(
          codePrompt(
            at(
              "all manifest orders must remain in a coverage report. Which two modifications support this aim?",
              "báo cáo độ bao phủ cần giữ mọi đơn trong danh sách. Hai cách sửa nào phục vụ mục tiêu này?",
            ),
            `SELECT m.shipment_id, r.route_km\nFROM manifest m LEFT JOIN routes r\n  ON m.hub=r.hub AND m.service=r.service\nWHERE m.hub='${hub}' AND r.route_km > 0`,
            "sql",
          ),
          b(
            "Keep the manifest hub restriction, but do not remove orders based on a right-side distance.",
            "Giữ điều kiện về điểm của danh sách, nhưng không loại đơn theo quãng đường ở bảng bên phải.",
          ),
          b(
            "Track route matches and available distances as separate quantities.",
            "Đếm riêng số khớp tuyến và số có quãng đường.",
          ),
          b(
            "Use only rows with positive distances as the complete dispatch denominator.",
            "Chỉ dùng đơn có quãng đường dương làm toàn bộ mẫu số vận đơn.",
          ),
          b(
            "Assume missing route matches have actual distance zero.",
            "Giả định đơn không khớp tuyến thực tế đi 0 km.",
          ),
        ),
      ),
    ],
  },
);
