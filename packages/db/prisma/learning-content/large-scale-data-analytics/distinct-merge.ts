import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const distinctMergeCode = `from collections import defaultdict
from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Merge distinct customers across extracts")
         .config("spark.sql.shuffle.partitions", 4)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")
try:
    # Each row is a dispatch. Batches may serve the same customer.
    source = [
        ("NORTH", "A", "001"), ("NORTH", "A", "001"), ("NORTH", "A", "1"),
        ("NORTH", "B", "001"), ("NORTH", "B", "002"), ("NORTH", "B", None),
        ("SOUTH", "A", "101"), ("SOUTH", "B", "102"), ("SOUTH", "B", "102"),
        ("EAST", "A", None), ("EAST", "B", None),
    ]
    rows = spark.createDataFrame(source, "hub STRING, batch STRING, customer STRING")
    local_counts = rows.groupBy("hub", "batch").agg(F.count_distinct("customer").alias("known"))
    summed = {r.hub: r.naive for r in local_counts.groupBy("hub").agg(F.sum("known").alias("naive")).collect()}
    exact = {r.hub: r.known for r in rows.groupBy("hub").agg(F.count_distinct("customer").alias("known")).collect()}
    pairs = rows.where(F.col("customer").isNotNull()).select("hub", "customer").dropDuplicates()
    # Include hubs without any known customer on the left side.
    merged = (rows.groupBy("hub").agg(F.count("*").alias("dispatches"),
                                     F.count("customer").alias("identified"))
              .join(pairs.groupBy("hub").count().withColumnRenamed("count", "known"),
                    "hub", how="left").fillna({"known": 0}))

    expected = defaultdict(set)
    for hub, _, customer in source:
        if customer is not None:
            expected[hub].add(customer)
    for r in sorted(merged.collect(), key=lambda row: row.hub):
        assert r.known == exact[r.hub] == len(expected[r.hub])
        print(f"{r.hub}:dispatches={r.dispatches};identified={r.identified};sum_local={summed[r.hub]};exact={r.known}")
finally:
    spark.stop()`;

export const distinctMergeOutput = `EAST:dispatches=2;identified=0;sum_local=0;exact=0
NORTH:dispatches=6;identified=5;sum_local=4;exact=3
SOUTH:dispatches=3;identified=3;sum_local=2;exact=2`;

export const readingDistinctMerge = note(
  "merge-distinct-keys-not-distinct-counts",
  b(
    "Count distinct customers across extracts",
    "Đếm khách hàng không trùng giữa các lô",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two dispatch batches can serve the same customer. Adding their separate distinct counts overstates how many known customers the hub served. Count distinct customer IDs at the final reporting grain, not at the grain where extracts were produced.",
          "Hai lô vận đơn có thể phục vụ cùng một khách. Cộng số khách không trùng của từng lô sẽ đếm thừa số khách đã biết tại điểm đó. Hãy loại trùng theo mức chi tiết của báo cáo cuối, không phải theo cách chia tệp ban đầu.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "Run the embedded dispatch table; no download is needed. A null customer marks a dispatch with no usable customer ID, not a new customer. Keep customer IDs as strings: 001 and 1 are distinct. Compare (1) the wrong sum of batch counts, (2) count_distinct over the whole hub, and (3) explicit deduplication of (hub, customer) followed by a count. Keep dispatch totals separate from customer totals; deduplication does not remove dispatches from the original report.",
            "Chạy với bảng vận đơn có sẵn, không cần tải tệp. Mã khách null nghĩa là chưa có mã dùng được, không phải một khách mới. Giữ mã khách ở dạng chuỗi: 001 và 1 là hai mã khác nhau. So (1) cách sai là cộng số đếm theo lô, (2) count_distinct trên toàn điểm và (3) loại trùng cặp (điểm, khách) rồi đếm. Giữ tổng đơn riêng với tổng khách; loại trùng khách không xóa đơn khỏi báo cáo gốc.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(distinctMergeCode),
          outputFence(distinctMergeOutput),
          b(
            "NORTH has six dispatches, five with known customers. Batch A sees 001 and 1; B sees 001 and 002. Adding 2 + 2 yields 4, but the union has only 3 IDs. SOUTH's separate counts happen to add correctly because its IDs do not overlap across batches. EAST still has two dispatches and zero known customer IDs. This does not mean it served zero people.",
            "NORTH có sáu đơn, năm đơn có mã khách. Lô A có 001 và 1; lô B có 001 và 002. Cộng 2 + 2 ra 4, nhưng gộp mã không trùng chỉ còn 3. Tại SOUTH, số đếm theo lô tình cờ cộng đúng vì hai lô không trùng mã. EAST vẫn có hai đơn và không có mã khách đã biết. Không thể kết luận điểm đó không phục vụ ai.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "An exact distinct count can require redistribution by key and memory proportional to intermediate distinct keys. Do not collect all IDs to the driver for a production report. If an approximate count is acceptable, choose and validate a mergeable estimator with an explicit accuracy policy; do not merge its final estimates by addition.",
          "Đếm không trùng chính xác có thể phải phân lại theo khóa và dùng bộ nhớ theo số khóa không trùng ở bước trung gian. Không lấy toàn bộ mã về máy điều phối khi làm báo cáo thật. Nếu chấp nhận số gần đúng, chọn và kiểm định phương pháp có trạng thái gộp được, với yêu cầu sai số rõ ràng; không cộng các con số ước lượng cuối để gộp.",
        )[lang],
        practice: [
          b(
            'Replace NORTH batch B customer "002" with "1". Rerun. Which counts change, and why does the sum of local counts stay at four?',
            'Ở NORTH lô B, đổi mã "002" thành "1". Chạy lại. Số đếm nào đổi, và vì sao tổng số theo lô vẫn bằng bốn?',
          ),
          b(
            "The hub has only 001 and 1, so the exact count falls from three to two. Each batch still has two distinct known IDs, and no dispatch or identified row was removed.",
            "Cả điểm chỉ còn mã 001 và 1, nên số chính xác giảm từ ba còn hai. Mỗi lô vẫn có hai mã đã biết không trùng; không có đơn hay dòng có mã nào bị bỏ.",
          ),
        ],
        further: b(
          "Compare [Spark count_distinct](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.count_distinct.html) with the explicit two-stage key-based calculation.",
          "Đối chiếu [count_distinct của Spark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.count_distinct.html) với phép tính hai bước dựa trên khóa.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why is summing the distinct counts wrong for NORTH?",
    "Vì sao cộng số khách không trùng theo lô lại sai với NORTH?",
  ),
  [
    b(
      "One known customer ID belongs to both batches.",
      "Một mã khách đã biết xuất hiện ở cả hai lô.",
    ),
    b(
      "There is a null ID, and null always counts as one customer.",
      "Có mã null, mà null luôn tính thành một khách.",
    ),
    b(
      "Distinct counting should replace all dispatch counts.",
      "Số khách không trùng phải thay cho mọi số đếm vận đơn.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
