import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const replayCode = `${startSpark("Normalize and reconcile scan batches")}

try:
    v1 = read_csv(
        "scan-batch-hours.csv",
        "event_id STRING, shipment_id STRING, hub STRING, status STRING, duration_hours INT",
    ).select(
        "event_id", "shipment_id", "hub", "status",
        (F.col("duration_hours").cast("long") * 60).alias("duration_minutes"),
    )
    v2 = (
        spark.read.option("mode", "FAILFAST")
        .schema("event_id STRING, shipment_id STRING, scan STRUCT<hub: STRING, status: STRING, duration_minutes: BIGINT>")
        .json(Path("scan-batch-minutes.jsonl").resolve().as_uri())
        .select("event_id", "shipment_id", "scan.hub", "scan.status", "scan.duration_minutes")
    )
    normalized = v1.unionByName(v2)
    checked = normalized.withColumn(
        "reason",
        F.when(
            F.col("event_id").isNull() | F.col("shipment_id").isNull() | F.col("hub").isNull(),
            "missing_key",
        ).when(
            F.col("status").isNull() | ~F.col("status").isin("delivered", "in_transit"),
            "unknown_status",
        ).when(
            F.col("duration_minutes") < 0, "negative_duration",
        ).when(
            (F.col("status") == "delivered") & F.col("duration_minutes").isNull(),
            "missing_delivery_duration",
        ),
    )
    rejects = checked.where(F.col("reason").isNotNull())
    valid = checked.where(F.col("reason").isNull()).drop("reason")
    payloads = valid.select(
        "event_id", F.struct("shipment_id", "hub", "status", "duration_minutes").alias("payload"),
    )
    keys = payloads.groupBy("event_id").agg(
        F.count("*").alias("copies"),
        F.countDistinct("payload").alias("versions"),
    )
    conflicts = keys.where(F.col("versions") > 1)
    stable = keys.where(F.col("versions") == 1)
    accepted = valid.join(stable.select("event_id"), "event_id", "left_semi").distinct()

    rejected_count = rejects.count()
    conflict_rows = conflicts.agg(F.sum("copies")).first()[0] or 0
    replay_rows = stable.agg(F.sum(F.col("copies") - 1)).first()[0] or 0
    accepted_count = accepted.count()
    input_count = normalized.count()
    assert input_count == rejected_count + conflict_rows + replay_rows + accepted_count
    print(f"input:{input_count}")
    for row in rejects.groupBy("reason").count().orderBy("reason").collect():
        print(f"reject.{row.reason}:{row['count']}")
    print(f"conflict_keys:{conflicts.count()}")
    print(f"conflict_rows:{conflict_rows}")
    print(f"replay_rows:{replay_rows}")
    print(f"accepted:{accepted_count}")
    for row in accepted.orderBy("event_id").collect():
        minutes = row.duration_minutes if row.duration_minutes is not None else "NA"
        print(f"{row.event_id}:{row.shipment_id},{row.hub},{row.status},{minutes}")
finally:
    spark.stop()`;

export const replayOutput = [
  "input:13",
  "reject.missing_delivery_duration:1",
  "reject.missing_key:1",
  "reject.negative_duration:1",
  "reject.unknown_status:1",
  "conflict_keys:1",
  "conflict_rows:2",
  "replay_rows:3",
  "accepted:4",
  "e01:0001,NORTH,delivered,120",
  "e02:0002,NORTH,in_transit,NA",
  "e06:0006,NORTH,delivered,0",
  "e07:0007,EAST,delivered,45",
].join("\n");

export const readingBatchReplay = note(
  "normalize-versions-before-reconciling",
  b(
    "Normalize two scan formats and reconcile a replay",
    "Chuẩn hóa hai định dạng quét và đối chiếu bản gửi lại",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The same scan event can arrive in an older export of whole hours and in a newer export of minutes. Equal numbers need not mean equal durations, and different numbers can represent the same duration. A safe intake declares both input schemas and compares a canonical payload for each event ID. Event ID is the key here; a shipment can have multiple legitimate events.",
          "Cùng một lượt quét có thể xuất hiện trong bản cũ tính theo giờ nguyên và bản mới tính theo phút. Hai số bằng nhau chưa chắc cùng thời lượng; hai số khác nhau vẫn có thể chỉ cùng thời lượng. Hãy khai báo lược đồ của cả hai nguồn rồi so nội dung đã chuẩn hóa theo mã sự kiện. Khóa ở đây là mã sự kiện; một vận đơn có thể có nhiều lượt quét hợp lệ.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [scan-batch-hours.csv](${courseFiles}/scan-batch-hours.csv) and [scan-batch-minutes.jsonl](${courseFiles}/scan-batch-minutes.jsonl) in the same folder. The CSV stores whole hours. The JSON Lines file stores minutes inside the scan object. Multiply hours by 60, preserve null duration, and combine the two typed tables by column name. Reject invalid rows before grouping valid payloads. Count exact retries by event ID; keep one record if every valid copy agrees, and hold all valid copies for review if they disagree.`,
            `Đặt [scan-batch-hours.csv](${courseFiles}/scan-batch-hours.csv) và [scan-batch-minutes.jsonl](${courseFiles}/scan-batch-minutes.jsonl) trong cùng thư mục. CSV ghi giờ nguyên. Tệp JSON Lines ghi phút trong trường scan. Nhân số giờ với 60, giữ giá trị thiếu, rồi ghép dọc hai bảng theo tên cột. Tách các dòng sai trước khi nhóm dòng hợp lệ. Với mỗi mã sự kiện, giữ một bản nếu các bản hợp lệ trùng nội dung; nếu chúng mâu thuẫn thì giữ riêng tất cả các bản hợp lệ để kiểm tra.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "e01's two hours equal 120 minutes, so its later copy is not a distinct event. e02 appears twice with no duration and is accepted once; the payload struct includes a null field without erasing the identity of the payload. e03's 60 and 75 minutes disagree, so both rows are held for review. The thirteen inputs reconcile to four accepted events, three redundant copies, two conflict rows and four rejected rows.",
            "Hai giờ của e01 bằng 120 phút, nên bản gửi sau không phải sự kiện khác. e02 xuất hiện hai lần và đều thiếu thời gian nên chỉ nhận một bản; cấu trúc các trường vẫn nhận diện được toàn bộ nội dung dù một trường null. e03 có 60 và 75 phút, không khớp nhau, nên giữ riêng cả hai dòng. Mười ba dòng đầu vào gồm bốn sự kiện được nhận, ba bản gửi lặp, hai dòng mâu thuẫn và bốn dòng không hợp lệ.",
          )[lang],
          pythonFence(replayCode),
          outputFence(replayOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Deduplicating by key alone can hide a conflict",
          "Chỉ xóa trùng theo khóa có thể che mất mâu thuẫn",
        ),
        variation: b(
          "Taking the first record per ID before comparing payloads can keep 60 or 75 minutes depending on record order. If a producer supports corrections, design an explicit revision or supersession rule and retain the previous values for audit. This batch example has no revision field. For production, persist the raw file and batch identifiers alongside the outcomes, and use an on-disk writer for large accepted and rejected datasets.",
          "Nếu lấy bản ghi đầu mỗi mã rồi mới so nội dung, e03 có thể còn 60 hoặc 75 phút tùy thứ tự dòng. Nếu nguồn hỗ trợ sửa dữ liệu, cần quy định rõ phiên bản hoặc bản ghi thay thế và giữ giá trị cũ để đối chiếu. Ví dụ này không có trường phiên bản. Khi triển khai thật, giữ mã tệp gốc và mã lô cạnh kết quả, đồng thời ghi các bảng lớn ra kho lưu trữ.",
        )[lang],
        practice: [
          b(
            "In a copy of the newer file, change e03 to 60 minutes and append a second copy of e07. Predict the accepted, replay and conflict counts; then rerun and reconcile all fourteen input rows.",
            "Trong bản sao tệp mới, đổi e03 thành 60 phút rồi thêm một bản e07 giống hệt. Dự đoán số nhận, số gửi lặp và số mâu thuẫn; chạy lại và đối chiếu đủ mười bốn dòng.",
          ),
          b(
            "e03 now contributes one accepted record and one replay; e07 keeps one accepted record and gains one replay. The report has five accepted events, five replay rows, no conflict rows and four rejected rows.",
            "e03 nay có một sự kiện được nhận và một bản gửi lặp; e07 vẫn được nhận một bản, thêm một bản gửi lặp. Báo cáo có năm sự kiện được nhận, năm dòng gửi lặp, không còn dòng mâu thuẫn và bốn dòng bị loại.",
          ),
        ],
        further: b(
          "Source: [Spark unionByName](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.unionByName.html). Compare name-based alignment with business-level normalization of units and keys.",
          "Source (tiếng Anh): [unionByName trong Spark](https://spark.apache.org/docs/3.5.10/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.unionByName.html). Phân biệt ghép cột theo tên với chuẩn hóa đơn vị và khóa theo nghiệp vụ.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "When would you count one redundant replay rather than a conflict?",
    "Khi nào đếm một bản gửi lặp thay vì ghi mâu thuẫn?",
  ),
  [
    b(
      "Two valid rows share an event ID and all normalized payload fields agree.",
      "Hai dòng hợp lệ cùng mã sự kiện và mọi trường sau chuẩn hóa đều khớp.",
    ),
    b(
      "Two valid rows share an event ID but disagree on elapsed minutes.",
      "Hai dòng hợp lệ cùng mã sự kiện nhưng khác số phút thực tế.",
    ),
    b(
      "Two different event IDs share the same shipment and duration.",
      "Hai mã sự kiện khác nhau có cùng vận đơn và số phút.",
    ),
  ],
  { correct: 0, minutes: 40 },
);
