import { analyticsProjectSessionId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { companionLink } from "../coding-companions";
import { node, p, type ReadingFigure } from "../lesson-figures/model";

export const dispatchProjectPlan = { course: "large-scale-data-analytics", stem: "dispatch-project", base: "ipynb" };
export const dispatchProjectFiles = ["project-manifest.csv", "project-scans.jsonl", "project-routes.csv"] as const;
const figureId = "big-data-dispatch-project-structure";
export const dispatchProjectFigures: Record<string, ReadingFigure> = {
  [figureId]: {
    kind: "flow",
    title: p("From Spark inputs to a checked report", "Từ đầu vào Spark đến báo cáo đã đối chiếu"),
    caption: p("The manifest defines the population. The second run changes a scan in memory, not the source files.", "Danh sách điều phối xác định phạm vi báo cáo. Lượt chạy thứ hai sửa một bản ghi trong bộ nhớ, không thay các tệp gốc."),
    steps: [
      node(p("Load and validate", "Nạp và kiểm tra"), p("Use explicit schemas; keep shipment IDs as text.", "Khai báo kiểu dữ liệu; giữ mã vận đơn ở dạng chuỗi.")),
      node(p("Join and classify", "Nối và phân loại"), p("Keep every manifest row and give it one delivery state.", "Giữ đủ các dòng điều phối và gán đúng một trạng thái mỗi dòng.")),
      node(p("Summarize and compare", "Tổng hợp và so sánh"), p("Reconcile counts by hub and use the two different denominators.", "Đối chiếu số đếm theo điểm trung chuyển và dùng hai mẫu số khác nhau.")),
    ],
    target: { id: analyticsProjectSessionId },
    inline: true,
  },
};

export const dispatchProjectCheck = p(
  "COAST originally has 2 of 6 measured shipments, of which 1 is on time. Correcting scan 0907 changes these to 3 of 6 and 2 of 3; the conflict count falls from 1 to 0. DELTA and the route audit do not change. One defensible first investigation is for the data-feed owner to reconcile hub assignments against the original scan and dispatch logs. A delivery investigation remains plausible, but three COAST shipments are still unmeasured even after the correction.",
  "COAST ban đầu có 2 trên 6 đơn đo được, trong đó 1 đơn đúng hẹn. Sau khi sửa lượt quét 0907, tỷ lệ có số đo là 3/6 và tỷ lệ đúng hẹn là 2/3; số đơn sai điểm trung chuyển giảm từ 1 xuống 0. DELTA và kết quả kiểm tra tuyến không đổi. Một hướng ưu tiên hợp lý là để nhóm quản lý nguồn dữ liệu đối chiếu mã điểm trung chuyển với nhật ký quét và điều phối gốc. Vẫn có thể điều tra vận hành giao hàng, nhưng sau khi sửa, COAST vẫn còn ba đơn chưa có số đo.",
);

export function renderDispatchProject(id: string, body: string, lang: 0 | 1) {
  if (id !== analyticsProjectSessionId || !dispatchProjectFiles.every((file) => body.includes(file))) return body;
  if (body.includes("dispatch-project-solution-")) return body;
  return [
    "::reading-figure " + figureId,
    body,
    lang
      ? "Đặt ba tệp dữ liệu vào cùng thư mục với notebook rồi chạy các ô chuẩn bị trong Jupyter. Viết mã ở các ô được đánh dấu; giữ tệp nguồn nguyên vẹn."
      : "Keep the three data files beside the notebook and run the setup cells in Jupyter. Write your analysis in the marked cells without editing the source files.",
    companionLink(dispatchProjectPlan, lang),
    "::reading-answer",
    dispatchProjectCheck[lang],
    companionLink(dispatchProjectPlan, lang, true),
    "::end-reading-answer",
  ].join("\n\n");
}

export const dispatchProjectSetup = `import hashlib
import json
import platform
from pathlib import Path
import pyspark
from pyspark.sql import SparkSession, functions as F

files = ("project-manifest.csv", "project-scans.jsonl", "project-routes.csv")
hashes = {name: hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in files}
spark = SparkSession.builder.master("local[2]").appName("dispatch-project").config("spark.sql.shuffle.partitions", "2").getOrCreate()
spark.sparkContext.setLogLevel("ERROR")
manifest = spark.read.option("header", True).schema(
    "shipment_id string, hub string, service string, promised_hours double"
).csv(files[0])
scans = spark.read.schema("shipment_id string, hub string, scan struct<status:string,hours:double>").json(files[1])
routes = spark.read.option("header", True).schema("hub string, service string, route_km double").csv(files[2])
run_info = {"python": platform.python_version(), "pyspark": pyspark.__version__,
            "spark": spark.version, "java": spark._jvm.java.lang.System.getProperty("java.version"),
            "input_sha256": hashes}
print(json.dumps(run_info, sort_keys=True))`;

export const dispatchProjectCode = [
  `def assert_key(frame, *cols):
    for name in cols:
        assert not frame.where(F.col(name).isNull() | (F.trim(F.col(name)) == "")).take(1), name
    assert not frame.groupBy(*cols).count().where("count > 1").take(1), cols

assert_key(manifest, "shipment_id")
assert_key(scans, "shipment_id")
assert_key(routes, "hub", "service")
assert not manifest.where(F.col("promised_hours").isNull() | (F.col("promised_hours") <= 0)).take(1)
scan_only = [r.shipment_id for r in scans.join(manifest, "shipment_id", "left_anti").select("shipment_id").orderBy("shipment_id").collect()]
print("Scan-only IDs:", scan_only)`,
  `def classify(events):
    e = events.select("shipment_id", F.col("hub").alias("scan_hub"),
                      F.col("scan.status").alias("status"), F.col("scan.hours").alias("hours"),
                      F.lit(True).alias("scan_present"))
    j = manifest.join(e, "shipment_id", "left").join(
        routes.withColumn("route_present", F.lit(True)), ["hub", "service"], "left")
    state = (F.when(F.col("scan_present").isNull(), "no_scan")
             .when(F.col("status").isNull() | ~F.col("status").isin("delivered", "in_transit")
                   | (F.col("hours") < 0)
                   | ((F.col("status") == "delivered") & F.col("hours").isNull()), "invalid_scan")
             .when(~F.col("scan_hub").eqNullSafe(F.col("hub")), "conflicting_hub")
             .when(F.col("status") == "in_transit", "in_transit")
             .otherwise("valid_delivery"))
    return j.withColumn("state", state)`,
  `def summarize(events):
    j = classify(events)
    def count_when(condition):
        return F.sum(F.when(condition, 1).otherwise(0))
    state = F.col("state")
    totals = j.groupBy("hub").agg(
        F.count("*").alias("total"),
        count_when(state == "valid_delivery").alias("measured"),
        count_when((state == "valid_delivery") & (F.col("hours") <= F.col("promised_hours"))).alias("on_time"),
        *[count_when(state == label).alias(label) for label in ("in_transit", "no_scan", "invalid_scan", "conflicting_hub")],
        count_when(F.col("route_present").isNull()).alias("unmatched_route"),
        count_when(F.col("route_present").isNotNull() & F.col("route_km").isNull()).alias("missing_distance"),
    ).orderBy("hub").collect()
    result = {}
    for row in totals:
        r = row.asDict()
        assert r["total"] == sum(r[k] for k in ("measured", "in_transit", "no_scan", "invalid_scan", "conflicting_hub"))
        r["coverage"] = r["measured"] / r["total"] if r["total"] else None
        r["on_time_among_measured"] = r["on_time"] / r["measured"] if r["measured"] else None
        result[r.pop("hub")] = r
    return result

original = summarize(scans)
assert original["COAST"]["total"] == 6 and original["COAST"]["measured"] == 2
assert original["COAST"]["on_time"] == 1 and original["COAST"]["unmatched_route"] == 3
assert original["DELTA"]["measured"] == 5 and original["DELTA"]["missing_distance"] == 3
print(json.dumps(original, indent=2, sort_keys=True))`,
  `updated = scans.withColumn("hub", F.when(F.col("shipment_id") == "0907", "COAST").otherwise(F.col("hub")))
changed = summarize(updated)
assert changed["DELTA"] == original["DELTA"]
assert (changed["COAST"]["measured"], changed["COAST"]["on_time"], changed["COAST"]["conflicting_hub"]) == (3, 2, 0)
assert changed["COAST"]["unmatched_route"] == original["COAST"]["unmatched_route"]
assert {name: hashlib.sha256(Path(name).read_bytes()).hexdigest() for name in files} == hashes
Path("dispatch-project-result.json").write_text(
    json.dumps({"run": run_info, "scan_only": scan_only, "original": original, "corrected": changed}, indent=2, sort_keys=True) + "\\n",
    encoding="utf-8",
)
print(json.dumps(changed, indent=2, sort_keys=True))`,
] as const;
