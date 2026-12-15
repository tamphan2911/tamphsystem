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

export function renderDispatchProject(id: string, body: string, lang: 0 | 1) {
  if (id !== analyticsProjectSessionId || !dispatchProjectFiles.every((file) => body.includes(file))) return body;
  if (body.includes("::reading-figure " + figureId)) return body;
  const rehearsal = "/courses/large-scale-data-analytics/sessions/large-scale-data-analytics-reproducible-report-rehearse-the-dispatch-brief-and-reproducibility-appendix";
  return [
    "::reading-figure " + figureId,
    body,
    lang
      ? "Đặt ba tệp dữ liệu vào cùng thư mục với notebook rồi chạy các ô chuẩn bị trong Jupyter. Viết mã ở các ô được đánh dấu; giữ tệp nguồn nguyên vẹn."
      : "Keep the three data files beside the notebook and run the setup cells in Jupyter. Write your analysis in the marked cells without editing the source files.",
    companionLink(dispatchProjectPlan, lang),
    lang
      ? `[Diễn tập với tình huống khác và lời giải mẫu](${rehearsal}) trước khi làm bản đề xuất và phụ lục.`
      : `[Rehearse the brief and appendix on a different case with a worked solution](${rehearsal}).`,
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
