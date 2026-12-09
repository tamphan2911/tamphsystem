import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { readShipments, startSpark } from "./joins";

export const sqlReportCode = `${startSpark("Shipment SQL report")}
try:
${readShipments}
    shipments.createOrReplaceTempView("shipments")
    sql = spark.sql("""
        SELECT hub, service,
               COUNT(*) AS orders,
               COUNT(elapsed_hours) AS measured,
               SUM(CASE WHEN elapsed_hours <= promised_hours THEN 1 ELSE 0 END) AS on_time
        FROM shipments
        GROUP BY hub, service
    """)
    by_api = shipments.groupBy("hub", "service").agg(
        F.count("*").alias("orders"),
        F.count("elapsed_hours").alias("measured"),
        F.sum(F.when(F.col("elapsed_hours") <= F.col("promised_hours"), 1).otherwise(0)).alias("on_time"),
    )
    # Compare counts at the same grain, including multiplicities.
    if sql.exceptAll(by_api).limit(1).count() or by_api.exceptAll(sql).limit(1).count():
        raise ValueError("SQL and DataFrame results differ")
    for row in sql.orderBy("hub", "service").collect():
        rate = f"{row.on_time}/{row.measured}" if row.measured else "NA"
        print(f"{row.hub},{row.service}:{row.orders},{row.measured},{rate}")
finally:
    spark.stop()`;

export const sqlReportOutput =
  "NORTH,express:2,1,1/1\nNORTH,standard:2,2,1/2\nSOUTH,express:2,2,1/2\nSOUTH,standard:2,1,1/1";

export const readingSqlReport = note(
  "sql-and-dataframe-parity",
  b(
    "Check Spark SQL against the DataFrame report",
    "Đối chiếu Spark SQL với báo cáo DataFrame",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Two systems publish a report with one row per hub and service. One uses SQL, the other the DataFrame API. They must agree on total records, known measurements and on-time counts. Matching only the grand total can miss a swap between services; compare the grouped rows instead.",
          "Hai hệ thống lập báo cáo theo từng cặp điểm trung chuyển và dịch vụ. Một bên dùng SQL, bên kia dùng API DataFrame. Cả hai phải khớp tổng số đơn, số có số đo và số giao đúng hẹn. Chỉ so tổng chung có thể bỏ sót việc đếm nhầm từ dịch vụ này sang dịch vụ kia; hãy đối chiếu từng nhóm.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Keep [shipments.csv](${courseFiles}/shipments.csv) in the working folder. Register a temporary view so the SQL and the DataFrame start from the same typed input. COUNT(*) counts each record, COUNT(elapsed_hours) skips null durations, and CASE adds 1 only if the shipment is known on time. EXCEPT ALL compares rows by column position and preserves extra copies; align column order and check both directions.`,
            `Đặt [shipments.csv](${courseFiles}/shipments.csv) trong thư mục làm việc. Tạo bảng nhìn tạm để SQL và DataFrame dùng cùng đầu vào đã khai báo kiểu. COUNT(*) đếm mọi dòng, COUNT(elapsed_hours) bỏ qua ô thời gian thiếu, còn CASE chỉ cộng 1 khi biết đơn giao đúng hẹn. EXCEPT ALL so theo vị trí cột và giữ phần dư nếu một dòng xuất hiện nhiều lần. Đặt cột cùng thứ tự và so hai chiều.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Each line contains the hub and service, then total, measured and the observed on-time fraction. NORTH express has two orders but only one measured, which was on time. NORTH standard measures both orders and one was on time. Combining NORTH gives 2/3, not the mean of 100% and 50%.",
            "Mỗi dòng ghi điểm trung chuyển và dịch vụ, rồi đến tổng đơn, số có số đo và phân số đúng hẹn trong nhóm có số đo. NORTH express có hai đơn, chỉ một đơn đo được và đơn đó đúng hẹn. NORTH standard đo được cả hai, một đơn đúng hẹn. Gộp NORTH được 2/3, không phải trung bình của 100% và 50%.",
          )[lang],
          pythonFence(sqlReportCode),
          outputFence(sqlReportOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A condition in WHERE can silently change the denominator",
          "Điều kiện WHERE có thể âm thầm đổi mẫu số",
        ),
        variation: b(
          "Filtering elapsed_hours IS NOT NULL before grouping removes unmeasured orders from the total. If a whole group is unmeasured, the group disappears entirely. Keep the rows and use separate aggregate expressions for the separate measures. Also avoid counting a CASE with ELSE 0 using COUNT: it counts zeros as non-null.",
          "Nếu lọc elapsed_hours IS NOT NULL trước khi nhóm, các đơn thiếu số đo biến mất khỏi tổng. Nếu cả nhóm không có số đo, nhóm ấy cũng biến mất. Hãy giữ các dòng rồi dùng biểu thức tổng hợp riêng cho từng chỉ tiêu. Cũng đừng dùng COUNT với CASE có ELSE 0: số 0 vẫn là giá trị không thiếu nên vẫn được đếm.",
        )[lang],
        practice: [
          b(
            "In a copy of the CSV, clear shipment 001's elapsed hours. Run both implementations again. Predict the three values printed for NORTH express and explain why its row remains.",
            "Trong bản sao CSV, xóa thời gian thực tế của vận đơn 001 rồi chạy lại hai cách. Dự đoán ba giá trị của NORTH express và giải thích vì sao nhóm vẫn còn.",
          ),
          b(
            "NORTH express becomes 2,0,NA. Both shipments are still present, but there is no measurement. Both implementations should still agree.",
            "NORTH express thành 2,0,NA. Hai vận đơn vẫn còn nhưng không có số đo. Hai cách vẫn phải khớp.",
          ),
        ],
        further: b(
          "Source: [Spark SQL null semantics](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html). Read the aggregate and filtering sections.",
          "Source (tiếng Anh): [Cách Spark SQL xử lý NULL](https://spark.apache.org/docs/3.5.10/sql-ref-null-semantics.html). Đọc phần hàm tổng hợp và điều kiện lọc.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why compare grouped rows in both directions?",
    "Vì sao cần đối chiếu các dòng đã nhóm theo cả hai chiều?",
  ),
  [
    b(
      "One comparison proves only that the left has no excess rows; the right could still contain extras.",
      "So một chiều chỉ cho thấy bảng trái không thừa dòng; bảng phải vẫn có thể thừa.",
    ),
    b(
      "Both checks force Spark SQL to run on a cluster.",
      "Hai phép so buộc Spark SQL chạy trên cụm.",
    ),
    b(
      "The second comparison turns null measurements into known durations.",
      "Phép so thứ hai đổi thời gian thiếu thành số đo.",
    ),
  ],
  { correct: 0, minutes: 31 },
);
