import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const layoutWorkloadCode = `from pathlib import Path
from tempfile import TemporaryDirectory
import pyarrow as pa
import pyarrow.dataset as ds

hubs = ["EAST", "NORTH", "SOUTH"]
days = ["2026-04-06", "2026-04-07", "2026-04-08", "2026-04-09"]
records = [
    {"shipment_id": f"{h}{d}{i:02d}", "hub": hub, "day": day,
     "elapsed": None if i % 4 == 0 else i + h + 2 * d}
    for h, hub in enumerate(hubs)
    for d, day in enumerate(days)
    for i in range(8)
]
table = pa.Table.from_pylist(records)
queries = [
    ("north", ds.field("hub") == "NORTH"),
    ("day", ds.field("day") == "2026-04-08"),
    ("both", (ds.field("hub") == "NORTH") & (ds.field("day") == "2026-04-08")),
]

with TemporaryDirectory() as directory:
    results = {}
    for name, keys in [("by_hub", ["hub"]), ("by_day", ["day"]),
                       ("by_hub_day", ["hub", "day"])]:
        root = Path(directory) / name
        layout = ds.partitioning(pa.schema([(key, pa.string()) for key in keys]), flavor="hive")
        ds.write_dataset(table, root, format="parquet", partitioning=layout,
                         use_threads=False)
        dataset = ds.dataset(root, format="parquet", partitioning=layout)
        print(f"{name}:files={len(list(dataset.get_fragments()))}")
        for label, predicate in queries:
            candidates = len(list(dataset.get_fragments(filter=predicate)))
            rows = dataset.to_table(columns=["shipment_id", "elapsed"], filter=predicate)
            pairs = sorted((r["shipment_id"], r["elapsed"]) for r in rows.to_pylist())
            if label not in results:
                results[label] = pairs
            assert pairs == results[label], f"layout changed result for {label}"
            measured = sum(elapsed is not None for _, elapsed in pairs)
            print(f"  {label}:candidates={candidates};rows={len(pairs)};measured={measured}")`;

export const layoutWorkloadOutput = `by_hub:files=3
  north:candidates=1;rows=32;measured=24
  day:candidates=3;rows=24;measured=18
  both:candidates=1;rows=8;measured=6
by_day:files=4
  north:candidates=4;rows=32;measured=24
  day:candidates=1;rows=24;measured=18
  both:candidates=1;rows=8;measured=6
by_hub_day:files=12
  north:candidates=4;rows=32;measured=24
  day:candidates=3;rows=24;measured=18
  both:candidates=1;rows=8;measured=6`;

export const readingLayoutWorkload = note(
  "compare-parquet-layouts-by-query",
  b(
    "Choose a Parquet layout for the queries you run",
    "Chọn cách bố trí Parquet theo truy vấn thường dùng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Storing rows by hub, by day, or by both changes which files can be ruled out at scan time. It does not promise that Spark will group by those fields without an Exchange. Compare layouts using actual filters, not the number of directory levels.",
          "Lưu dòng theo điểm, theo ngày hoặc theo cả hai làm đổi những tệp có thể bỏ qua khi đọc. Cách lưu này không bảo đảm Spark nhóm theo các trường đó mà không có bước Exchange. Hãy so các cách bố trí theo bộ lọc thực tế, không theo số cấp thư mục.",
        )[lang],
        method: b(
          "Run locally with Python 3.12 and PyArrow 17.0.0 (python -m pip install pyarrow==17.0.0). The script makes 96 dispatches in temporary directories: three hubs, four days, eight dispatches per combination. Elapsed minutes are missing on two dispatches in each combination. It writes exactly the same table in three layouts, then compares the full projected ID and duration pairs for each filter.",
          "Chạy trên máy với Python 3.12 và PyArrow 17.0.0 (python -m pip install pyarrow==17.0.0). Chương trình tạo 96 đơn trong thư mục tạm: ba điểm, bốn ngày, tám đơn cho mỗi cặp. Mỗi cặp có hai đơn thiếu số phút thực tế. Cùng một bảng được ghi theo ba cách; với từng bộ lọc, chương trình đối chiếu toàn bộ cặp mã và thời gian đọc ra.",
        )[lang],
        worked: [
          pythonFence(layoutWorkloadCode),
          outputFence(layoutWorkloadOutput),
          b(
            "For a hub-only filter, the hub layout considers one file and the day layout considers four. For a day-only filter, the day layout considers one and the hub layout considers three. The combined filter considers one file in each, but the candidate files cover different numbers of original rows. Twelve files in the two-key layout buy finer slicing here, while placing more pressure on file listing and opening.",
            "Nếu chỉ lọc theo điểm, cách lưu theo điểm có một tệp đủ điều kiện, còn cách lưu theo ngày có bốn. Nếu chỉ lọc theo ngày, cách lưu theo ngày có một tệp, còn cách lưu theo điểm có ba. Khi lọc cả hai, mỗi cách đều có một tệp đủ điều kiện nhưng số dòng gốc trong tệp không giống nhau. Cách lưu hai khóa tạo mười hai tệp để chia nhỏ hơn, đổi lại phải quản lý và mở nhiều tệp hơn.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "Candidate file count is not bytes read. A columnar reader may also skip row groups or columns. To choose a layout, measure the mix of actual queries, file sizes, and file and scan metrics. Then inspect the query's downstream execution separately.",
          "Số tệp đủ điều kiện không phải số byte đã đọc. Trình đọc theo cột còn có thể bỏ qua nhóm dòng hoặc cột. Muốn chọn cách bố trí, đo tần suất từng kiểu truy vấn, kích thước tệp và chỉ số đọc. Sau đó xem riêng kế hoạch thực thi ở các bước sau đọc.",
        )[lang],
        practice: [
          b(
            "Replace the day-only equality with day >= 2026-04-08 and rerun, leaving the other two filters unchanged. Which layouts skip whole directories for the two-day query?",
            "Đổi bộ lọc chỉ theo ngày thành day >= 2026-04-08 rồi chạy lại, giữ nguyên hai bộ lọc khác. Cách lưu nào bỏ được cả thư mục khi truy vấn hai ngày?",
          ),
          b(
            "The day and the two-key layouts retain 2 of 4 and 6 of 12 files, respectively. The hub layout still retains all three. All return the same 48 rows, with 36 measured.",
            "Cách lưu theo ngày giữ 2 trong 4 tệp, còn cách hai khóa giữ 6 trong 12. Cách lưu theo điểm vẫn giữ cả ba. Mọi cách đều trả đúng 48 dòng, trong đó 36 dòng có số đo.",
          ),
        ],
        further: b(
          "See [Arrow Dataset fragments](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.dataset.Dataset.html#pyarrow.dataset.Dataset.get_fragments) and [Spark's partition discovery](https://spark.apache.org/docs/3.5.10/sql-data-sources-parquet.html#partition-discovery).",
          "Xem [phần tệp trong Arrow Dataset](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.dataset.Dataset.html#pyarrow.dataset.Dataset.get_fragments) và [cách Spark nhận diện phân vùng lưu trữ](https://spark.apache.org/docs/3.5.10/sql-data-sources-parquet.html#partition-discovery).",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why can two layouts each list one candidate file and still do different amounts of reading?",
    "Vì sao hai cách đều có một tệp đủ điều kiện mà lượng dữ liệu đọc vẫn có thể khác?",
  ),
  [
    b(
      "The files can differ in rows, bytes, and how much of their contents the scan can skip.",
      "Tệp có thể khác số dòng, dung lượng và phần dữ liệu mà bước đọc bỏ qua được.",
    ),
    b(
      "A file fragment always represents a fixed number of bytes.",
      "Một phần tệp luôn có số byte cố định.",
    ),
    b(
      "One candidate file means at most one result row.",
      "Một tệp đủ điều kiện nghĩa là tối đa một dòng kết quả.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
