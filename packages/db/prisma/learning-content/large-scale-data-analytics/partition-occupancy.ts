import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, outputFence, pythonFence } from "./contract";

export const partitionOccupancyCode = `from pyspark.sql import SparkSession, functions as F

spark = (SparkSession.builder.master("local[2]")
         .appName("Profile dispatch positions before choosing a layout")
         .config("spark.sql.adaptive.enabled", "false")
         .config("spark.sql.shuffle.partitions", 8)
         .config("spark.ui.enabled", "false").getOrCreate())
spark.sparkContext.setLogLevel("ERROR")


def describe(name, frame):
    slots = frame.rdd.getNumPartitions()
    # Capture layout at this point, before the diagnostic's own aggregation.
    per_slot = (frame.select("minutes", F.spark_partition_id().alias("pid"))
                .groupBy("pid").agg(
                    F.count("*").alias("total"),
                    F.count("minutes").alias("measured"),
                    F.count(F.when(F.col("minutes") <= 6, 1)).alias("on_time"),
                ).collect())
    present = {row.pid: row.total for row in per_slot}
    loads = sorted(present.get(i, 0) for i in range(slots))
    totals = tuple(sum(row[key] for row in per_slot) for key in ("total", "measured", "on_time"))
    display = ",".join(map(str, loads))
    print(f"{name}:occupied={len(present)}/{slots};loads={display};counts={totals}")
    return totals


try:
    # range assigns 12 consecutive IDs to each original partition.
    eligible = spark.range(96, numPartitions=8).where("id < 36").select(
        F.lit("NIGHT").alias("shift"),
        F.when(F.col("id") % 4 != 0, F.col("id") % 11).alias("minutes"),
    )
    for name, frame in [
        ("filtered", eligible),
        ("coalesce_one", eligible.coalesce(1)),
        ("hash_shift", eligible.repartition(8, "shift")),
        ("round_robin", eligible.repartition(4)),
    ]:
        counts = describe(name, frame)
        if name == "filtered":
            baseline = counts
        assert counts == baseline
finally:
    spark.stop()`;

export const partitionOccupancyOutput = `filtered:occupied=3/8;loads=0,0,0,0,0,12,12,12;counts=(36, 27, 18)
coalesce_one:occupied=1/1;loads=36;counts=(36, 27, 18)
hash_shift:occupied=1/8;loads=0,0,0,0,0,0,0,36;counts=(36, 27, 18)
round_robin:occupied=4/4;loads=9,9,9,9;counts=(36, 27, 18)`;

export const readingPartitionOccupancy = note(
  "measure-occupied-partitions-after-filtering",
  b(
    "Measure which Spark partitions actually have work",
    "Đo phân vùng Spark nào thật sự có dữ liệu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A large scan keeps only the earliest dispatch IDs. The original plan still has eight partitions at this point, but the filter leaves most empty. Compare three deliberate changes: reduce partitions without redistributing records across the network, hash by a constant shift label, and repartition without a key. Each change can keep the same rows while changing how they are divided.",
          "Bước đọc lớn chỉ giữ các mã điều phối đầu tiên. Ở bước này kế hoạch vẫn có tám phân vùng, nhưng sau lọc phần lớn đã rỗng. So ba cách thay đổi: giảm số phân vùng mà không phân lại dữ liệu qua mạng, chia theo hàm băm của một nhãn ca không đổi, và phân lại không theo khóa. Tập dòng có thể giữ nguyên dù cách chia thay đổi.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            "This lab generates 96 IDs and uses no download. Keep the first 36 and observe only the stage after filtering or repartition. Mark each row's current partition ID before the diagnostic's groupBy, then collect only the per-partition counts. Reinsert a zero for each empty slot; a grouped count emits no row for an empty partition. The comparable business counts are dispatches, measured dispatches and deliveries at or below a six-minute promise.",
            "Bài tự tạo 96 mã, không cần tải tệp. Giữ 36 mã đầu và chỉ quan sát bước sau lọc hoặc phân lại. Đánh dấu mã phân vùng hiện tại của từng dòng trước khi dùng groupBy để đo, rồi chỉ lấy về các số đếm theo phân vùng. Thêm số 0 cho mỗi phân vùng rỗng vì phép nhóm không trả dòng cho phân vùng đó. Ba số nghiệp vụ để đối chiếu là tổng đơn, số có số đo và số giao trong tối đa sáu phút cam kết.",
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(partitionOccupancyCode),
          outputFence(partitionOccupancyOutput),
          b(
            "Filtering leaves three occupied partitions. Coalescing to one trades away parallelism without a redistribution shuffle. Hashing by the same NIGHT label also gives one occupied partition, but keeps eight slots and incurs redistribution. Repartitioning without a key spreads these rows across four slots, but does not arrange future joins or groups by a business key.",
            "Sau lọc còn ba phân vùng có dữ liệu. Gộp còn một làm giảm khả năng chạy song song mà không cần bước trao đổi để phân lại dòng. Chia theo nhãn NIGHT giống nhau cũng chỉ có một phân vùng chứa dữ liệu, nhưng vẫn giữ tám vị trí và phải trao đổi. Phân lại không theo khóa trải dữ liệu ra bốn vị trí, nhưng không sắp trước theo khóa nghiệp vụ cho phép nối hoặc nhóm sau đó.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "The sorted loads show distribution, not partition identities. Equal row counts do not establish equal byte sizes, CPU cost, or task duration. Choose the layout for the next operation and check the corresponding metrics; do not add a shuffle solely to improve this table.",
          "Danh sách tải đã sắp chỉ cho thấy cách chia nhiều hay ít, không cho biết mã phân vùng nào. Số dòng bằng nhau không chứng minh số byte, chi phí xử lý hoặc thời gian tác vụ bằng nhau. Chọn cách chia theo bước tiếp theo rồi xem đúng chỉ số; không thêm trao đổi chỉ để bảng này trông đều.",
        )[lang],
        practice: [
          b(
            'Change the filter to "id < 24" and rerun. Predict the occupied original partitions. Does changing the layout reduce the dispatch population further?',
            'Đổi bộ lọc thành "id < 24" rồi chạy lại. Dự đoán số phân vùng gốc còn dữ liệu. Việc đổi cách chia có làm số vận đơn giảm thêm không?',
          ),
          b(
            "The filter leaves two original partitions with twelve rows each. Every layout must still have 24 dispatches; the repartition does not perform a business filter. The resulting aggregate is checked separately from the partition counts.",
            "Bộ lọc còn hai phân vùng gốc, mỗi phân vùng mười hai dòng. Mọi cách chia vẫn phải có 24 đơn; phép phân lại không lọc theo nghiệp vụ. Kết quả tổng hợp được đối chiếu riêng với số phân vùng.",
          ),
        ],
        further: b(
          "See [PySpark's partition ID reference](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.spark_partition_id.html) before using a partition ID in a diagnostic. It is not a stable shipment identifier.",
          "Xem [tài liệu PySpark về mã phân vùng](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.functions.spark_partition_id.html) trước khi dùng để đo. Đây không phải mã vận đơn ổn định.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which plan increased the occupied slots in this case without changing the business population?",
    "Cách nào trong bài tăng số phân vùng có dữ liệu mà không đổi tập đơn?",
  ),
  [
    b(
      "Repartition without a key into four slots.",
      "Phân lại không theo khóa thành bốn phân vùng.",
    ),
    b(
      "Hash by the constant NIGHT label into eight slots.",
      "Chia vào tám phân vùng theo nhãn NIGHT không đổi.",
    ),
    b("Coalesce to one slot.", "Gộp thành một phân vùng."),
  ],
  { correct: 0, minutes: 34 },
);
