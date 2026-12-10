import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const parquetCompactionCode = `from pathlib import Path
from tempfile import TemporaryDirectory
import pyarrow as pa
import pyarrow.dataset as ds
import pyarrow.parquet as pq

schema = pa.schema([("id", pa.string()), ("minutes", pa.int32())])
measurements = {"NORTH": [0, None, 7, 4, None, 9], "SOUTH": [8, 6, 0, 2, 11, None]}

def read_hub(root, hub):
    folder = root / f"hub={hub}"
    files = sorted(folder.glob("*.parquet"))
    chunks = [pq.ParquetFile(path).read() for path in files]
    assert all(table.schema == schema for table in chunks), "schema changed"
    rows = pa.concat_tables(chunks).sort_by("id")
    values = rows["id"].to_pylist()
    assert None not in values and len(set(values)) == len(values), "invalid dispatch keys"
    groups = sum(pq.ParquetFile(path).metadata.num_row_groups for path in files)
    return rows, len(files), groups

def scan_north(root):
    dataset = ds.dataset(root, format="parquet", partitioning="hive")
    return dataset.to_table(
        columns=["id", "minutes"],
        filter=(ds.field("hub") == "NORTH") & (ds.field("minutes") >= 7),
    ).sort_by("id")

with TemporaryDirectory() as directory:
    root = Path(directory)
    source, compacted = root / "source", root / "compacted"
    for hub, minutes in measurements.items():
        folder = source / f"hub={hub}"
        folder.mkdir(parents=True)
        values = pa.Table.from_arrays(
            [pa.array([f"{hub[0]}{i:02d}" for i in range(len(minutes))]), pa.array(minutes, pa.int32())],
            schema=schema,
        )
        for start in range(0, len(values), 2):
            pq.write_table(values.slice(start, 2), folder / f"part-{start}.parquet")

    for hub in sorted(measurements):
        before, old_files, old_groups = read_hub(source, hub)
        target = compacted / f"hub={hub}"
        target.mkdir(parents=True)
        pq.write_table(before, target / "compacted.parquet", row_group_size=2)
        after, new_files, new_groups = read_hub(compacted, hub)
        assert before.equals(after), f"row values changed for {hub}"
        known = len(after) - after["minutes"].null_count
        print(f"{hub}:files={old_files}->{new_files};row_groups={old_groups}->{new_groups};rows={len(after)};measured={known}")

    before_query = scan_north(source)
    after_query = scan_north(compacted)
    assert before_query.equals(after_query)
    print("query:NORTH>=7:" + ",".join(after_query["id"].to_pylist()))`;

export const parquetCompactionOutput = `NORTH:files=3->1;row_groups=3->3;rows=6;measured=4
SOUTH:files=3->1;row_groups=3->3;rows=6;measured=5
query:NORTH>=7:N02,N05`;

export const readingParquetCompaction = note(
  "verify-compaction-preserves-logical-rows",
  b(
    "Compact small Parquet files without changing the data",
    "Gộp tệp Parquet nhỏ mà không đổi dữ liệu",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Many small files can make each scan open more files, even when there is little data. Compaction changes the physical layout, not the report's business logic. Compare the full typed rows, and then separately check a representative filtered query.",
          "Nhiều tệp nhỏ có thể buộc mỗi lần đọc mở thêm tệp dù dữ liệu không nhiều. Gộp tệp làm đổi cách lưu vật lý, không đổi cách tính nghiệp vụ. Hãy đối chiếu toàn bộ dòng cùng kiểu dữ liệu, rồi kiểm tra riêng một truy vấn lọc thường dùng.",
        )[lang],
        method: b(
          "Run with Python 3.12 and PyArrow 17.0.0. The example creates two hub directories, each with three two-row Parquet files. Rewrite into a separate candidate directory, keeping the hub folder and using two rows per row group. Read both versions, require exactly the same schema and unique nonnull IDs within each hub, and compare all rows in key order. This small in-memory comparison is appropriate for twelve rows; do not collect real production partitions just to compare them on the driver.",
          "Chạy với Python 3.12 và PyArrow 17.0.0. Ví dụ tạo hai thư mục điểm, mỗi thư mục có ba tệp Parquet, mỗi tệp hai dòng. Ghi lại vào thư mục ứng viên riêng, giữ thư mục theo điểm và hai dòng mỗi nhóm. Đọc cả hai bản, yêu cầu cùng lược đồ, mã không thiếu và không trùng trong từng điểm, rồi so mọi dòng theo thứ tự mã. So trong bộ nhớ phù hợp với mười hai dòng ở đây; không lấy cả phân vùng lớn về máy điều phối chỉ để đối chiếu.",
        )[lang],
        worked: [
          pythonFence(parquetCompactionCode),
          outputFence(parquetCompactionOutput),
          b(
            "Each hub goes from three files to one, still with three row groups. NORTH retains six dispatches and four measurements, including its genuine zero. The query returns the same IDs in both versions. Fewer files do not imply fewer row groups or prove a lower request time. This script validates a candidate but leaves publication to the separate report-version procedure.",
            "Mỗi điểm giảm từ ba tệp còn một nhưng vẫn có ba nhóm dòng. NORTH giữ sáu đơn và bốn số đo, kể cả số 0 thật. Truy vấn trả cùng các mã ở hai bản. Ít tệp hơn không có nghĩa ít nhóm dòng hơn hoặc chắc chắn đọc nhanh hơn. Mã chỉ đối chiếu bản ứng viên; bước công bố dùng quy trình phiên bản báo cáo riêng.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "A row count or aggregate total can agree even when one row was duplicated and another lost. In a production compaction, check schema, key constraints and a distributed comparison of affected partitions, or a canonical content digest with a defined ordering and encoding. Do not compare raw file hashes across rewrites: the physical bytes are expected to change.",
          "Tổng số dòng hoặc chỉ tiêu có thể vẫn khớp khi một dòng bị lặp còn dòng khác bị mất. Khi gộp tệp thật, kiểm tra lược đồ, ràng buộc khóa và đối chiếu phân tán các phân vùng chịu tác động; hoặc dùng dấu vân tay nội dung với thứ tự và cách mã hóa đã quy định. Không so dấu vân tay byte của cả tệp vì cách ghi mới thường đổi nội dung vật lý.",
        )[lang],
        practice: [
          b(
            "Change only the compacted writer's row_group_size from 2 to 3. Which measurements in the printed audit can change, and which must stay the same?",
            "Chỉ đổi row_group_size ở bước gộp từ 2 thành 3. Đại lượng nào trong bảng kiểm tra có thể đổi, đại lượng nào phải giữ nguyên?",
          ),
          b(
            "The compacted file now has two row groups per hub. The file count, typed rows, measurement totals, and selected NORTH IDs stay unchanged.",
            "Tệp đã gộp giờ có hai nhóm dòng mỗi điểm. Số tệp, các dòng cùng kiểu, số có số đo và các mã NORTH thỏa điều kiện đều giữ nguyên.",
          ),
        ],
        further: b(
          "Read [PyArrow write_table](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.parquet.write_table.html) for the row group size option.",
          "Xem [write_table của PyArrow](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.parquet.write_table.html) để tra tùy chọn kích thước nhóm dòng.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Which check matters if file count falls but a record might have been lost?",
    "Nếu số tệp giảm nhưng có thể thất lạc một bản ghi, cần kiểm tra gì?",
  ),
  [
    b(
      "Match logical rows and values across versions, not just file and row counts.",
      "Đối chiếu từng dòng và giá trị giữa hai bản, không chỉ đếm tệp và dòng.",
    ),
    b(
      "Check whether the compressed bytes are identical.",
      "Kiểm tra byte đã nén có giống từng byte không.",
    ),
    b(
      "Accept the result whenever the rewrites produce one file.",
      "Chấp nhận hễ ghi lại thành một tệp.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
