import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import { b, courseFiles, outputFence, pythonFence } from "./contract";
import { startSpark } from "./joins";

export const windowCode = `${startSpark("Point-in-time delivery baseline")}
from pyspark.sql import Window

try:
    rows = read_csv(
        "release-history.csv",
        "shipment_id STRING, hub STRING, dispatch_seq INT, promised_hours INT, elapsed_hours INT, known_before_seq INT",
    )
    if rows.groupBy("hub", "dispatch_seq").count().where(F.col("count") > 1).limit(1).count():
        raise ValueError("dispatch order must be unique within a hub")
    prior_three = Window.partitionBy("hub").orderBy("dispatch_seq").rowsBetween(-3, -1)
    naive = rows.select(
        "shipment_id",
        F.count("elapsed_hours").over(prior_three).alias("retrospective_measured"),
    )

    m, h = rows.alias("m"), rows.alias("h")
    distance = F.col("m.dispatch_seq") - F.col("h.dispatch_seq")
    candidates = m.join(h, (F.col("m.hub") == F.col("h.hub")) & distance.between(1, 3), "left")
    visible = F.col("h.known_before_seq") <= F.col("m.dispatch_seq")
    selected = candidates.groupBy("m.shipment_id").agg(
        F.count(F.when(visible & F.col("h.elapsed_hours").isNotNull(), 1)).alias("known"),
        F.count(F.when(visible & (F.col("h.elapsed_hours") <= F.col("h.promised_hours")), 1)).alias("on_time"),
    )
    for row in naive.join(selected, "shipment_id").orderBy("shipment_id").collect():
        rate = f"{row.on_time}/{row.known}" if row.known else "NA"
        print(f"{row.shipment_id}:{row.retrospective_measured},{row.known},{rate}")
finally:
    spark.stop()`;

export const windowOutput = [
  "0001:0,0,NA",
  "0002:1,1,1/1",
  "0003:2,1,1/1",
  "0004:2,1,1/1",
  "0005:2,2,1/2",
  "0006:2,2,2/2",
  "0007:0,0,NA",
  "0008:1,1,1/1",
  "0009:2,2,1/2",
  "0010:3,3,2/3",
].join("\n");

export const readingWindowHistory = note(
  "use-only-outcomes-known-at-dispatch",
  b(
    "Build a rolling baseline without using future outcomes",
    "Tính chỉ tiêu gần nhất mà không dùng kết quả chưa biết",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The dispatch team wants a simple historical signal at the moment it releases each shipment. Even if a shipment was dispatched earlier, its outcome might not be known yet. A window over dispatch order avoids using the current or a later dispatch, but it does not by itself prevent using an earlier shipment's future delivery outcome.",
          "Nhóm điều phối cần một chỉ tiêu từ lịch sử ngay lúc xuất từng đơn. Một đơn được điều phối trước vẫn có thể chưa biết đã giao ra sao. Cửa sổ theo thứ tự điều phối tránh dùng đơn hiện tại hoặc đơn sau, nhưng chưa tự ngăn việc dùng kết quả giao hàng lúc đó vẫn chưa biết của một đơn trước.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Use [release-history.csv](${courseFiles}/release-history.csv). Within each hub, dispatch_seq is a unique consecutive sequence number, starting at 1. known_before_seq is the first dispatch at which an earlier shipment's elapsed hours were available. Time columns are measured in hours; sequence fields are positions, not durations. Compare a retrospective window covering the previous three rows with an as-of calculation. The second calculation considers the previous three dispatches and counts only outcomes with \`known_before_seq <= current dispatch_seq\`. Keep the current shipment even when there is no history.`,
            `Dùng [release-history.csv](${courseFiles}/release-history.csv). Trong mỗi điểm, dispatch_seq là số thứ tự điều phối liên tiếp, không trùng và bắt đầu từ 1. known_before_seq chỉ lượt điều phối đầu tiên mà tại đó thời gian giao của đơn trước đã có. Cột thời gian tính bằng giờ; hai trường thứ tự là vị trí chứ không phải thời lượng. So cửa sổ nhìn lại ba dòng trước với phép tính chỉ dùng những gì biết được lúc điều phối. Phép tính thứ hai xét ba đơn trước và chỉ đếm kết quả có \`known_before_seq <= dispatch_seq của đơn hiện tại\`. Vẫn giữ đơn hiện tại khi chưa có lịch sử.`,
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Each output line gives the retrospective number measured, the number known at dispatch, and the on-time fraction among those known. COAST order 0003 sees two measured durations in the completed extract. However, order 0002's nine-hour outcome was first available by dispatch 5, so 0003 can use only the seven-hour outcome from 0001. At dispatch 5, outcomes for 0002 and 0004 are now both available; their on-time rate is 1/2.",
            "Mỗi dòng ghi số đơn có số đo khi nhìn lại, số kết quả đã biết lúc điều phối và phân số đúng hẹn trong nhóm đã biết. Đơn COAST 0003 thấy hai số đo trong bản trích về sau. Nhưng thời gian chín giờ của 0002 chỉ có từ lượt điều phối số 5, nên 0003 chỉ dùng số đo bảy giờ của 0001. Đến lượt số 5, kết quả của 0002 và 0004 đều đã có; tỷ lệ đúng hẹn là 1/2.",
          )[lang],
          pythonFence(windowCode),
          outputFence(windowOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Three earlier dispatches are not three available outcomes",
          "Ba đơn trước không đồng nghĩa ba kết quả đã biết",
        ),
        variation: b(
          "This definition searches only the previous three dispatches and can produce fewer than three observations. A different metric searches farther back for the three latest outcomes already known and may use other shipments. State which rule the decision needs. If dispatch sequence numbers have gaps, subtracting sequence values no longer selects the previous three rows; first order the data and use a consecutive rank or explicit time interval instead.",
          "Chỉ tiêu ở đây chỉ xét ba đơn trước nên có thể có ít hơn ba số đo. Chỉ tiêu khác có thể tìm xa hơn để lấy ba kết quả gần đây đã biết và dùng các đơn khác. Hãy ghi rõ quyết định cần quy tắc nào. Nếu số thứ tự bị nhảy, lấy hiệu hai số không còn chọn đúng ba dòng trước; nên sắp dữ liệu rồi đánh lại số liên tiếp hoặc dùng một khoảng thời gian rõ ràng.",
        )[lang],
        practice: [
          b(
            "Change only the availability of order 0002 from dispatch 5 to dispatch 3, leaving its nine-hour outcome unchanged. Which COAST orders gain a known outcome? Why do the retrospective counts stay fixed?",
            "Chỉ đổi lúc biết kết quả của 0002 từ lượt 5 sang lượt 3, vẫn giữ chín giờ. Những đơn COAST nào có thêm kết quả đã biết? Vì sao số đếm nhìn lại không đổi?",
          ),
          b(
            "Orders 0003 and 0004 now know 0002's outcome and change from 1/1 to 1/2. Order 0005 already knew that outcome before the change, and 0006's search window no longer includes 0002. A retrospective count tests whether the extract contains a measured duration, not when it became available.",
            "Đơn 0003 và 0004 nay biết kết quả 0002, tỷ lệ đổi từ 1/1 thành 1/2. Đơn 0005 vốn đã biết kết quả đó, còn cửa sổ 0006 không còn chứa 0002. Số đếm nhìn lại chỉ kiểm tra bản trích có số đo hay không, không xét lúc có số đo.",
          ),
        ],
        further: b(
          "Source: [Window frames in Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-window.html). Compare a frame ending before the current row with one that includes it.",
          "Source (tiếng Anh): [Phạm vi cửa sổ trong Spark SQL](https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-window.html). So cửa sổ kết thúc trước dòng hiện tại với cửa sổ có chứa dòng đó.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why can a historical outcome be unusable at the time of dispatch?",
    "Vì sao một kết quả của đơn trước lại chưa dùng được lúc điều phối?",
  ),
  [
    b(
      "Its shipment was released earlier, but its delivery had not yet been observed.",
      "Đơn đó được điều phối trước nhưng lúc này chưa có kết quả giao hàng.",
    ),
    b("Its ID has leading zeros.", "Mã của đơn có số 0 ở đầu."),
    b(
      "Every earlier shipment must have the same promise.",
      "Mọi đơn trước bắt buộc có cùng cam kết.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
