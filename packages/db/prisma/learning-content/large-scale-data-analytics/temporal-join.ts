import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const temporalCode = `${startSpark("Effective-dated route lookup")}
from pyspark.sql import Window

spark.conf.set("spark.sql.session.timeZone", "UTC")
try:
    dispatches = read_csv(
        "dated-dispatches.csv",
        "shipment_id STRING, hub STRING, service STRING, dispatched_at TIMESTAMP",
    )
    routes = read_csv(
        "route-versions.csv",
        "hub STRING, service STRING, route_version STRING, valid_from TIMESTAMP, valid_to TIMESTAMP, route_km INT",
    )
    bad_shipments = dispatches.where(
        F.col("shipment_id").isNull() | F.col("dispatched_at").isNull()
        | F.col("hub").isNull() | F.col("service").isNull()
    )
    duplicate_ids = dispatches.groupBy("shipment_id").count().where(F.col("count") > 1)
    if bad_shipments.limit(1).count() or duplicate_ids.limit(1).count():
        raise ValueError("invalid dispatch key or timestamp")

    bad_periods = routes.where(
        F.col("hub").isNull() | F.col("service").isNull()
        | F.col("route_version").isNull() | F.col("valid_from").isNull()
        | (F.col("valid_to") <= F.col("valid_from"))
    )
    if bad_periods.limit(1).count():
        raise ValueError("invalid route interval")
    timeline = Window.partitionBy("hub", "service").orderBy("valid_from", "route_version")
    overlaps = routes.withColumn("next_start", F.lead("valid_from").over(timeline)).where(
        F.col("next_start").isNotNull()
        & (F.col("valid_to").isNull() | (F.col("valid_to") > F.col("next_start")))
    )
    if overlaps.limit(1).count():
        raise ValueError("overlapping route intervals")

    m, r = dispatches.alias("m"), routes.alias("r")
    condition = (
        (F.col("m.hub") == F.col("r.hub"))
        & (F.col("m.service") == F.col("r.service"))
        & (F.col("m.dispatched_at") >= F.col("r.valid_from"))
        & (F.col("r.valid_to").isNull() | (F.col("m.dispatched_at") < F.col("r.valid_to")))
    )
    joined = m.join(r, condition, "left").select(
        "m.shipment_id", "r.route_version", "r.route_km",
    )
    if joined.count() != dispatches.count():
        raise ValueError("lookup changed shipment grain")
    for row in joined.orderBy("shipment_id").collect():
        version = row.route_version if row.route_version is not None else "NO ROUTE"
        km = row.route_km if row.route_km is not None else "NA"
        print(f"{row.shipment_id}:{version},{km}")
finally:
    spark.stop()`;

export const temporalOutput = [
  "0001:d-ex-old,72",
  "0002:d-ex-new,86",
  "0003:d-ex-new,86",
  "0004:c-st-old,135",
  "0005:NO ROUTE,NA",
  "0006:c-st-new,140",
  "0007:NO ROUTE,NA",
  "0008:d-st-1,NA",
].join("\n");

export const readingTemporalJoin = note(
  "match-the-route-effective-at-dispatch",
  b(
    "Match a shipment to the route valid at dispatch",
    "Tra tuyến có hiệu lực tại lúc điều phối",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A road change updates DELTA express at noon. Matching by hub and service is still necessary, but not enough: there are two legitimate versions of that route. A shipment launched before noon should not inherit the later distance. Use the dispatch timestamp to select a version valid at that instant.",
          "Tuyến express của DELTA đổi lúc giữa trưa. Vẫn phải nối theo điểm và dịch vụ, nhưng như vậy chưa đủ vì tuyến có hai phiên bản hợp lệ. Đơn xuất phát trước giữa trưa không được lấy quãng đường của phiên bản sau. Dùng thời điểm điều phối để tìm phiên bản có hiệu lực lúc đó.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [dated-dispatches.csv](${courseFiles}/dated-dispatches.csv) and [route-versions.csv](${courseFiles}/route-versions.csv) in the same folder. Times are UTC, and distance is planned kilometers. Each dispatch has one string ID. A route row has a version, a required start, and an optional end. Use \`start <= dispatched_at < end\`; a blank end is open. Sort versions per hub and service. If the next start is before the current end, or after an open interval, fail before joining. The time conditions belong in the left join, not in a filter on the result.`,
            `Đặt [dated-dispatches.csv](${courseFiles}/dated-dispatches.csv) và [route-versions.csv](${courseFiles}/route-versions.csv) trong cùng thư mục. Thời gian theo UTC, quãng đường dự kiến tính bằng kilômét. Mỗi đơn có một mã chuỗi. Mỗi dòng tuyến có mã phiên bản, mốc bắt đầu bắt buộc và mốc kết thúc có thể để trống. Dùng điều kiện \`bắt đầu <= thời điểm điều phối < kết thúc\`; ô kết thúc trống nghĩa là chưa có mốc kết thúc. Sắp phiên bản theo từng cặp điểm và dịch vụ. Nếu phiên bản sau bắt đầu trước mốc kết thúc hiện tại, hoặc xuất hiện sau khoảng không có mốc kết thúc, dừng trước khi nối. Đặt điều kiện thời gian trong phép nối trái, không lọc sau khi nối.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Order 0001 leaves just before noon, using 72 km. Order 0002 leaves at noon exactly and uses the new 86 km route. Order 0005 falls in the COAST gap and stays in the manifest with no route. For 0008 the version exists, but distance is not recorded. Because the left join kept every input record and we verified the count did not increase, no shipment gained a second row.",
            "Đơn 0001 xuất phát ngay trước giữa trưa, dùng tuyến 72 km. Đơn 0002 xuất phát đúng giữa trưa, dùng tuyến mới 86 km. Đơn 0005 rơi vào khoảng COAST chưa có tuyến nhưng vẫn được giữ trong danh sách. Đơn 0008 khớp phiên bản, chỉ thiếu quãng đường. Nối trái giữ mọi dòng đầu vào và kiểm tra cho thấy số dòng không tăng, nên không đơn nào có thêm dòng thứ hai.",
          )[lang],
          pythonFence(temporalCode),
          outputFence(temporalOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A gap is not an overlap",
          "Khoảng trống khác với khoảng chồng lấn",
        ),
        variation: b(
          "A gap is allowed here and is reported as missing route coverage. An overlap is rejected even when no sampled shipment falls inside it; the lookup must be safe for new shipments. Choosing the latest row for every order would conceal both problems and rewrite earlier reports.",
          "Bài cho phép có khoảng trống và báo thiếu thông tin tuyến cho các đơn nằm trong khoảng đó. Khoảng chồng lấn bị loại dù mẫu hiện tại không có đơn nào rơi vào đó, vì bảng tra còn dùng cho đơn mới. Lấy phiên bản mới nhất cho mọi đơn sẽ che cả hai vấn đề và làm thay đổi báo cáo về các đơn cũ.",
        )[lang],
        practice: [
          b(
            "First change the COAST new route's start from April 4 to April 3 at 00:00 UTC. Which order changes? Then in a fresh copy extend the old DELTA express route until 12:01 UTC on April 1. What should happen before the join?",
            "Trước hết đổi ngày bắt đầu của tuyến COAST mới từ 4/4 sang 3/4 lúc 00:00 UTC. Đơn nào đổi? Sau đó dùng bản sao mới và kéo dài tuyến DELTA express cũ đến 12:01 UTC ngày 1/4. Điều gì phải xảy ra trước khi nối?",
          ),
          b(
            "Order 0005 now matches c-st-new. An end equal to the next start is allowed. Extending the DELTA route after noon instead creates a one-minute overlap; the validation stops before producing a report.",
            "Đơn 0005 nay khớp c-st-new. Mốc kết thúc bằng mốc bắt đầu kế tiếp vẫn hợp lệ. Kéo dài tuyến DELTA quá giữa trưa tạo một phút chồng lấn; bước kiểm tra dừng trước khi lập báo cáo.",
          ),
        ],
        further: b(
          "Source: [Spark SQL window functions](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-window.html). Review LEAD, which lets the validation inspect the next interval in each route timeline.",
          "Source (tiếng Anh): [Hàm cửa sổ trong Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-window.html). Xem LEAD, hàm lấy mốc bắt đầu kế tiếp trong lịch hiệu lực của từng tuyến.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "When one interval ends at noon and the next starts at noon, which version covers a dispatch at noon?",
    "Nếu khoảng trước kết thúc đúng giữa trưa và khoảng sau bắt đầu ngay lúc đó, đơn xuất phát đúng giữa trưa thuộc phiên bản nào?",
  ),
  [
    b("Only the newer version.", "Chỉ phiên bản mới."),
    b("Both versions.", "Cả hai phiên bản."),
    b("Neither version.", "Không phiên bản nào."),
  ],
  { correct: 0, minutes: 37 },
);
