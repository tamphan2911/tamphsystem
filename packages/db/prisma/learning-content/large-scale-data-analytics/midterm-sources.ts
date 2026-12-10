import { b } from "./contract";
import { examBank, five, pair } from "./exam-design";
import { codePrompt, one } from "./review-builder";

export const midtermIngestion = examBank(
  [
    five("format", (at, { deadline }) =>
      one(
        codePrompt(
          at(
            `a new export has one response like the example per line. Which input convention does it follow?`,
            `bản xuất mới có mỗi dòng là một bản ghi như dưới đây. Tệp theo quy ước nào?`,
          ),
          `line = '{"shipment_id":"${deadline}","scan":{"status":"in_transit"}}'`,
        ),
        b(
          "JSON Lines containing nested records.",
          "JSON Lines chứa bản ghi có trường lồng.",
        ),
        b(
          "A comma-separated table with a header row.",
          "Bảng phân cách bằng dấu phẩy có dòng tiêu đề.",
        ),
        b(
          "A Parquet dataset with a binary column footer.",
          "Bộ tệp Parquet có thông tin cột dạng nhị phân ở cuối tệp.",
        ),
        b(
          "A plain list of shipment durations in hours.",
          "Danh sách thuần các số giờ vận chuyển.",
        ),
      ),
    ),
    five("skip", (at, { hub }) =>
      one(
        at(
          `only the hub=${hub} folder can match the filter. Which behavior saves opening unrelated files?`,
          `chỉ thư mục hub=${hub} có thể thỏa bộ lọc. Cách nào giúp không phải mở các tệp không liên quan?`,
        ),
        b(
          "Use partition metadata to skip nonmatching folders.",
          "Dùng thông tin phân vùng để bỏ thư mục không khớp.",
        ),
        b(
          "Read all columns from every file and drop them in the final result.",
          "Đọc mọi cột từ mọi tệp rồi mới bỏ khỏi kết quả.",
        ),
        b(
          "Replace all durations with zero before reading.",
          "Thay mọi số giờ bằng 0 trước khi đọc.",
        ),
        b(
          "Copy all rows to one notebook before applying the filter.",
          "Chép mọi dòng vào notebook rồi mới lọc.",
        ),
      ),
    ),
  ],
  [
    pair(
      "A nested status field is missing from an otherwise readable object.",
      "Đối tượng đọc được nhưng thiếu trường trạng thái lồng.",
      "The nullable schema can parse the object; the business rule must still check the status.",
      "Lược đồ cho phép thiếu nên vẫn đọc được; quy tắc nghiệp vụ vẫn phải kiểm tra trạng thái.",
    ),
    pair(
      "The same filter picks one file in two layouts, but the files have different sizes.",
      "Cùng bộ lọc chọn một tệp ở mỗi cách bố trí, nhưng kích thước hai tệp khác nhau.",
      "Inspect file and scan metrics before comparing the reading cost.",
      "Xem kích thước tệp và chỉ số đọc trước khi so chi phí.",
    ),
    pair(
      "A large clean source masks a partner whose rejection rate exceeds its limit.",
      "Nguồn lớn có dữ liệu sạch che mất việc đối tác vượt ngưỡng tỷ lệ loại riêng.",
      "Hold the batch even when the global rate passes.",
      "Giữ lô dù tỷ lệ loại chung vẫn đạt.",
    ),
    pair(
      "The status is in transit and elapsed hours are absent.",
      "Trạng thái là đang đi và thiếu thời gian thực tế.",
      "This can be a valid event without a measured delivery outcome.",
      "Bản ghi có thể hợp lệ dù chưa có thời gian giao đo được.",
    ),
    pair(
      "A historical report excludes later correction releases.",
      "Báo cáo cũ không lấy các bản sửa công bố sau mốc cần xem.",
      "Choose the latest eligible revision for each dispatch after applying the cutoff.",
      "Áp dụng mốc trước rồi chọn phiên bản đủ điều kiện mới nhất của mỗi đơn.",
    ),
  ],
  {
    diagnose: [
      pair(
        "A file contains a syntax error among otherwise valid JSON Lines.",
        "Một dòng sai cú pháp giữa các dòng JSON hợp lệ.",
        "Inspect the original line and handle the parse failure before reporting accepted events.",
        "Xem dòng gốc và xử lý lỗi đọc trước khi báo số bản ghi được nhận.",
      ),
      pair(
        "An equals filter on a discovered folder field still scans unrelated hubs.",
        "Bộ lọc bằng theo trường thư mục vẫn quét các điểm không liên quan.",
        "Inspect the scan plan and verify the partition filter is used.",
        "Xem kế hoạch quét và kiểm tra bộ lọc phân vùng được áp dụng chưa.",
      ),
      pair(
        "An ingest writes a separate tiny file for each of one million shipment IDs.",
        "Quy trình ghi một tệp rất nhỏ cho từng mã trong một triệu vận đơn.",
        "Choose a partition key that aligns with recurring queries without creating excessive files.",
        "Chọn khóa phân vùng phù hợp truy vấn thường gặp mà không sinh quá nhiều tệp.",
      ),
      pair(
        "A report treats accepted in-transit scans as delivered orders.",
        "Báo cáo coi bản ghi đang đi được nhận là đơn đã giao.",
        "Keep eligibility for delivery measurement separate from validity of the scan event.",
        "Tách điều kiện có số đo giao hàng khỏi tính hợp lệ của bản ghi quét.",
      ),
      pair(
        "Invalid and absent status values do not both appear in the rejection output.",
        "Kết quả loại không có đủ cả trạng thái sai và trạng thái thiếu.",
        "Check for null explicitly as well as unsupported text.",
        "Kiểm tra riêng null bên cạnh các giá trị chữ không hợp lệ.",
      ),
    ],
  },
);

export const midtermJoins = examBank(
  [
    five("key-multiple-fields", (at, { measured }) =>
      one(
        at(
          `a manifest has ${measured} shipments across two services and the lookup has one row per hub and service. How should the manifest obtain a route?`,
          `danh sách có ${measured} đơn thuộc hai dịch vụ và bảng tra có một dòng mỗi cặp điểm và dịch vụ. Nên tra tuyến bằng cách nào?`,
        ),
        b(
          "Use both key fields to match the correct lookup row.",
          "Dùng cả hai trường khóa để tìm đúng dòng tra cứu.",
        ),
        b(
          "Match only on hub and use either service's distance.",
          "Chỉ nối theo điểm và dùng quãng đường của dịch vụ bất kỳ.",
        ),
        b(
          "Match using duration and ignore the route fields.",
          "Nối theo thời gian rồi bỏ qua các trường tuyến.",
        ),
        b(
          "Use the file's row order as the join key.",
          "Dùng thứ tự dòng trong tệp làm khóa nối.",
        ),
      ),
    ),
    five("match-flag", (at, { deadline }) =>
      one(
        codePrompt(
          at(
            `an order promised ${deadline} hours has a matching route with null distance. Which value should count whether a reference row exists?`,
            `một đơn cam kết ${deadline} giờ khớp tuyến nhưng thiếu quãng đường. Nên dùng giá trị nào để đếm đã tìm thấy dòng tra cứu?`,
          ),
          'routes = routes.withColumn("route_found", F.lit(True))\njoined = shipments.join(routes, ["hub", "service"], "left")',
        ),
        b("The non-null route_found flag.", "Cờ route_found không null."),
        b(
          "Only the distance column when it is non-null.",
          "Chỉ cột quãng đường khi có số đo.",
        ),
        b(
          "The promised duration, without reference to the join.",
          "Số giờ cam kết, không xét kết quả nối.",
        ),
        b(
          "The number of grouped rows in the manifest.",
          "Số dòng của danh sách sau khi nhóm.",
        ),
      ),
    ),
  ],
  [
    pair(
      "The reference side has no element with this composite key.",
      "Bảng tra không có dòng nào mang khóa ghép này.",
      "The retained left record has null lookup attributes.",
      "Dòng bên trái được giữ và các thuộc tính tra cứu để thiếu.",
    ),
    pair(
      "One manifest ID has three joined records.",
      "Một mã trong danh sách có ba dòng sau khi nối.",
      "The output does not preserve the shipment grain.",
      "Kết quả không giữ mỗi đơn một dòng.",
    ),
    pair(
      "A known route has a missing distance.",
      "Tuyến có trong bảng nhưng không có quãng đường.",
      "This is a match but not a measured distance.",
      "Đã khớp tuyến nhưng chưa có quãng đường.",
    ),
    pair(
      "The audit only requests shipments with no reference match.",
      "Bản đối chiếu chỉ cần các đơn không khớp bảng tra.",
      "Use a left anti join for this audit.",
      "Dùng phép nối loại trừ bên trái cho bản đối chiếu.",
    ),
    pair(
      "A route has no shipment on the analysis date.",
      "Một tuyến không có vận đơn vào ngày phân tích.",
      "It does not contribute a dispatch to a manifest-first left join.",
      "Tuyến không làm tăng số đơn khi nối trái từ danh sách.",
    ),
  ],
  {
    diagnose: [
      pair(
        "A hub-only lookup associates standard orders with express routes.",
        "Chỉ tra theo điểm nên đơn standard khớp cả tuyến express.",
        "Include service in the lookup key.",
        "Thêm dịch vụ vào khóa tra.",
      ),
      pair(
        "An inner join report hides orders from a route missing from the reference.",
        "Báo cáo nối trong che các đơn thuộc tuyến không có trong bảng tra.",
        "Use a manifest-first left join and mark unmatched routes.",
        "Nối trái từ danh sách và ghi rõ tuyến không khớp.",
      ),
      pair(
        "A distance of zero is assumed for every unmatched row.",
        "Mọi dòng không khớp bị gán quãng đường 0.",
        "Keep unknown distances absent and report reference coverage separately.",
        "Giữ quãng đường thiếu và báo riêng mức độ khớp bảng tra.",
      ),
      pair(
        "Combining current and historical route versions gives multiple matches.",
        "Gộp phiên bản tuyến cũ và mới làm mỗi đơn khớp nhiều dòng.",
        "Join using effective periods and check exactly the intended version.",
        "Nối theo khoảng hiệu lực và xác minh phiên bản cần dùng.",
      ),
      pair(
        "The join drops one ID and duplicates another, leaving the total unchanged.",
        "Phép nối làm mất một mã và lặp mã khác, tổng vẫn y nguyên.",
        "Check ID coverage and per-ID multiplicity separately.",
        "Kiểm tra tập mã còn đủ và số dòng của từng mã.",
      ),
    ],
  },
);
