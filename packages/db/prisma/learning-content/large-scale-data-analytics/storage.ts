import { note, bilingual } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const parquetCode = `from pathlib import Path
from tempfile import TemporaryDirectory

import pandas as pd
import pyarrow.dataset as ds

rows = pd.read_csv(
    "shipments.csv",
    dtype={"shipment_id": "string", "promised_hours": "Int64", "elapsed_hours": "Int64"},
)
with TemporaryDirectory(prefix="shipments-") as temp:
    folder = Path(temp, "by_hub")
    rows.to_parquet(folder, engine="pyarrow", partition_cols=["hub"], index=False)
    dataset = ds.dataset(folder, format="parquet", partitioning="hive")
    hub = "SOUTH"
    hub_filter = ds.field("hub") == hub
    fragments = list(dataset.get_fragments(filter=hub_filter))
    selected = dataset.to_table(
        columns=["shipment_id", "elapsed_hours"],
        filter=hub_filter,
    ).to_pandas()
    print(f"{hub}_fragments:{len(fragments)}")
    for row in selected.sort_values("shipment_id").itertuples(index=False):
        time = "missing" if pd.isna(row.elapsed_hours) else str(int(row.elapsed_hours))
        print(f"{row.shipment_id}:{time}")`;
export const parquetOutput =
  "SOUTH_fragments:1\n003:24\n004:missing\n006:30\n007:40";

export const readingStorage = note(
  "project-columns-prune-partitions",
  b("Read less from a Parquet dataset", "Đọc ít dữ liệu hơn từ bộ tệp Parquet"),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The hub lead needs only shipment ID and elapsed duration for SOUTH. Projection picks columns. A filter picks rows. Partition pruning can skip whole file groups when their directory value rules them out. These are related but distinct decisions; the same filtered rows can result from a full scan if the files are laid out differently.",
          "Người phụ trách SOUTH chỉ cần mã vận đơn và thời gian thực tế. Chọn cột quyết định trường nào được đọc. Lọc quyết định dòng nào được giữ. Bỏ qua phân vùng cho phép không mở cả nhóm tệp nếu giá trị thư mục đã loại nhóm đó. Các việc này liên quan nhưng khác nhau; bố trí tệp khác đi có thể vẫn cho cùng dòng qua lọc dù phải quét tất cả.",
        )[lang],
        method: b(
          `[Download shipments.csv](${courseFiles}/shipments.csv). Run locally in its folder with Python 3.12. Install the libraries in an isolated environment with \`python -m pip install pandas==2.2.3 pyarrow==17.0.0\`. The writer puts records into directories such as hub=SOUTH. The reader discovers those directory labels using Hive-style partitioning and passes a filter plus a two-column projection to the scanner. A temporary directory prevents one run from appending to the previous run's output. This lesson creates files with PyArrow; the same partition layout is readable in Spark.`,
          `[Tải shipments.csv](${courseFiles}/shipments.csv). Chạy trên máy, trong cùng thư mục, với Python 3.12. Cài thư viện trong môi trường riêng bằng \`python -m pip install pandas==2.2.3 pyarrow==17.0.0\`. Phần ghi chia bản ghi vào thư mục như hub=SOUTH. Phần đọc nhận ra nhãn trong tên thư mục theo kiểu Hive rồi gửi bộ lọc và danh sách hai cột cho bộ quét. Thư mục tạm ngăn lần chạy mới ghi nối vào kết quả cũ. Bài dùng PyArrow để tạo tệp; Spark cũng đọc được cách bố trí này.`,
        )[lang],
        worked: [
          b(
            "The writer creates one small file for each hub in this fixture. With the SOUTH filter, only one file fragment remains eligible. Four IDs are printed, with 004 still marked missing. The code requests two columns, although the filter can use the hub partition label. File counts in a real pipeline depend on how the writer runs.",
            "Với dữ liệu nhỏ này, phần ghi tạo một tệp cho mỗi điểm. Lọc SOUTH chỉ còn một phần tệp đủ điều kiện đọc. Bốn mã được in, trong đó 004 vẫn thiếu số đo. Mã chỉ yêu cầu hai cột dù bộ lọc vẫn dùng được nhãn phân vùng hub. Số tệp trong quy trình thật còn tùy cách chạy phần ghi.",
          )[lang],
          pythonFence(parquetCode),
          outputFence(parquetOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A partition key with too many values makes small files",
          "Khóa phân vùng có quá nhiều giá trị dễ tạo tệp nhỏ",
        ),
        variation: b(
          "One directory per shipment would have eight directories for this tiny fixture, each with one record. At production scale, that layout can spend time listing metadata instead of scanning data. Pick a partition key based on filters that recur and check file sizes; do not partition by every column users might search.",
          "Nếu mỗi vận đơn một thư mục, tệp nhỏ này tạo tám thư mục, mỗi thư mục một dòng. Ở quy mô thật, cách đó có thể tốn thời gian liệt kê thông tin tệp thay vì đọc dữ liệu. Chọn khóa theo bộ lọc dùng thường xuyên rồi kiểm tra kích thước tệp; không chia theo mọi cột người dùng có thể tìm.",
        )[lang],
        practice: [
          b(
            "Set hub to NORTH. Predict the number of candidate fragments and which shipment has a missing duration. Then change only the projection to add promised_hours and compare the number of rows.",
            "Đặt hub thành NORTH. Dự đoán số phần tệp đủ điều kiện và mã nào thiếu thời gian. Sau đó chỉ thêm promised_hours vào danh sách cột và so số dòng.",
          ),
          b(
            "There is one candidate fragment. NORTH has IDs 001, 002, 005 and 008, with 008 missing. Adding a projected column changes what fields appear but not which rows meet the unchanged filter.",
            "Có một phần tệp đủ điều kiện. NORTH có mã 001, 002, 005 và 008; mã 008 thiếu thời gian. Thêm cột vào danh sách đọc làm đổi trường hiện ra, không đổi dòng thỏa bộ lọc giữ nguyên.",
          ),
        ],
        further: b(
          "Source: [Spark Parquet partition discovery](https://spark.apache.org/docs/3.5.10/sql-data-sources-parquet.html#partition-discovery). Compare the directory convention with the example here.",
          "Source (tiếng Anh): [Spark nhận diện phân vùng Parquet](https://spark.apache.org/docs/3.5.10/sql-data-sources-parquet.html#partition-discovery). So cách đặt tên thư mục trong tài liệu với ví dụ.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which change can keep the same rows while making each returned row wider?",
    "Thay đổi nào giữ nguyên các dòng nhưng làm mỗi dòng kết quả có thêm trường?",
  ),
  [
    b(
      "Change the region filter from SOUTH to NORTH.",
      "Đổi bộ lọc khu vực từ SOUTH thành NORTH.",
    ),
    b("Remove the filter altogether.", "Bỏ hẳn bộ lọc."),
    b(
      "Keep the filter and project one more column.",
      "Giữ bộ lọc và chọn thêm một cột.",
    ),
  ],
  { correct: 2, minutes: 27 },
);
