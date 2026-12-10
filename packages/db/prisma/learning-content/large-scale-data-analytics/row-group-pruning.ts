import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const rowGroupPruningCode = `from pathlib import Path
from tempfile import TemporaryDirectory
import pyarrow as pa
import pyarrow.dataset as ds
import pyarrow.parquet as pq

HUB = "NORTH"
LIMIT = 9
durations = {
    "NORTH": [None, None, 2, 3, 9, 12, 6, 15],
    "SOUTH": [3, 11, 0, 12, None, 18, 1, 8],
}

def write(root, with_stats):
    for hub, values in durations.items():
        group = root / f"hub={hub}"
        group.mkdir(parents=True)
        table = pa.table({"id": [f"{hub[0]}{i:02d}" for i in range(len(values))],
                          "minutes": pa.array(values, pa.int32())})
        pq.write_table(table, group / "part.parquet", row_group_size=2,
                       write_statistics=with_stats)

def inspect(root):
    dataset = ds.dataset(root, format="parquet", partitioning="hive")
    hub_filter = ds.field("hub") == HUB
    duration_filter = ds.field("minutes") >= LIMIT
    eligible_files = list(dataset.get_fragments(filter=hub_filter))
    print(f"{root.name}:files={len(eligible_files)}/{len(list(dataset.get_fragments()))}")
    for file in eligible_files:
        groups = file.split_by_row_group(filter=duration_filter)
        ids = [group.row_groups[0].id for group in groups]
        label = ",".join(map(str, ids)) or "none"
        print(f"  groups={label};total_groups={file.metadata.num_row_groups}")
    result = dataset.to_table(columns=["id", "minutes"], filter=hub_filter & duration_filter)
    rows = sorted((row["id"], row["minutes"]) for row in result.to_pylist())
    print("  matches=" + (",".join(f"{key}:{minutes}" for key, minutes in rows) or "none"))
    return rows

with TemporaryDirectory() as directory:
    base = Path(directory)
    with_stats, without_stats = base / "stats", base / "no_stats"
    write(with_stats, True)
    write(without_stats, False)
    assert inspect(with_stats) == inspect(without_stats)`;

export const rowGroupPruningOutput = `stats:files=1/2
  groups=2,3;total_groups=4
  matches=N04:9,N05:12,N07:15
no_stats:files=1/2
  groups=0,1,2,3;total_groups=4
  matches=N04:9,N05:12,N07:15`;

export const readingRowGroupPruning = note(
  "separate-directory-row-group-and-row-filters",
  b(
    "See what Parquet can skip inside a file",
    "Xem Parquet bỏ qua được phần nào trong tệp",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A directory key can rule out a whole file; Parquet column statistics may rule out a smaller row group inside a file. Neither makes every row in a candidate group a match. Compare the same filtered result with and without row-group statistics.",
          "Khóa trong tên thư mục có thể loại cả tệp; thống kê cột của Parquet có thể loại nhóm dòng nhỏ hơn trong tệp. Không cách nào bảo đảm mọi dòng trong nhóm còn lại đều thỏa điều kiện. Hãy so kết quả lọc khi có và khi không có thống kê nhóm dòng.",
        )[lang],
        method: b(
          "Use Python 3.12 and PyArrow 17.0.0. The code generates two layouts with the same data and one file per hub. Each file has four row groups of two rows. First use the hub expression to find candidate files. Then inspect groups with the duration predicate alone, and use both predicates when scanning actual rows. Predicate here is measured minutes at least 9, not strictly greater.",
          "Dùng Python 3.12 và PyArrow 17.0.0. Mã tự tạo hai bộ tệp có cùng dữ liệu, mỗi điểm một tệp. Mỗi tệp có bốn nhóm, mỗi nhóm hai dòng. Trước hết dùng bộ lọc điểm để chọn tệp có thể đọc. Sau đó xem nhóm dòng với điều kiện số phút, rồi dùng cả hai điều kiện khi đọc dòng thật. Ở đây giữ đơn có số đo từ 9 phút trở lên, tính cả đúng 9.",
        )[lang],
        worked: [
          pythonFence(rowGroupPruningCode),
          outputFence(rowGroupPruningOutput),
          b(
            "Both layouts rule out SOUTH by directory. With statistics, NORTH's all-null row group and the group with values 2 and 3 can be skipped. Group 3 stays because it contains 15 even though its other row has 6 and fails the filter. Without statistics, Arrow keeps all groups as candidates, then returns exactly the same three records.",
            "Cả hai cách đều loại SOUTH theo thư mục. Khi có thống kê, có thể bỏ nhóm toàn null ở NORTH và nhóm có số đo 2 và 3. Nhóm 3 phải giữ vì có 15, dù dòng còn lại là 6 và không thỏa. Khi không có thống kê, Arrow giữ mọi nhóm để xem rồi vẫn trả đúng ba bản ghi như trước.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "This is a count of groups that cannot be ruled out, not a measurement of bytes fetched. Statistics can be absent for a column, and range overlap does not prove any particular row exists. Clustering related values can make ranges narrower, but changes to writer behavior must be tested on the real workload.",
          "Đây là số nhóm chưa thể loại, không phải số byte đã đọc. Một cột có thể thiếu thống kê, và khoảng giao nhau chưa chứng minh có dòng cụ thể phù hợp. Xếp các giá trị gần nhau vào cùng nhóm có thể làm khoảng hẹp hơn, nhưng cần kiểm tra thay đổi cách ghi trên tải làm việc thật.",
        )[lang],
        practice: [
          b(
            "Raise LIMIT to 12 and rerun. Which groups remain, and why does a mid-group value of 6 not appear? Then choose a limit above every value and compare the two layouts again.",
            "Nâng LIMIT lên 12 rồi chạy lại. Nhóm nào còn lại, và vì sao dòng có giá trị 6 không xuất hiện? Sau đó chọn ngưỡng lớn hơn mọi số đo và so hai bộ tệp lần nữa.",
          ),
          b(
            "At 12, groups 2 and 3 still qualify; only N05 and N07 match. Above 15 for NORTH, statistics eliminate all groups, while the reader without statistics still has to consider every group. Both return no matching records.",
            "Ở ngưỡng 12, nhóm 2 và 3 vẫn được xét; chỉ N05 và N07 thỏa. Ở NORTH, nếu ngưỡng trên 15, thống kê loại hết nhóm, còn bên đọc không có thống kê vẫn phải xét cả bốn. Cả hai không trả dòng nào.",
          ),
        ],
        further: b(
          "See [Arrow split_by_row_group](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.dataset.ParquetFileFragment.html#pyarrow.dataset.ParquetFileFragment.split_by_row_group) for the metadata predicate.",
          "Xem [split_by_row_group của Arrow](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.dataset.ParquetFileFragment.html#pyarrow.dataset.ParquetFileFragment.split_by_row_group) để tra điều kiện dựa trên siêu dữ liệu.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why can an eligible row group contain a row that fails the filter?",
    "Vì sao nhóm còn được xét vẫn có dòng không thỏa điều kiện?",
  ),
  [
    b(
      "The metadata only says the group cannot be ruled out; individual rows still need filtering.",
      "Siêu dữ liệu chỉ cho biết chưa thể loại cả nhóm; vẫn phải lọc từng dòng.",
    ),
    b(
      "Choosing a row group disables the duration predicate.",
      "Chọn nhóm dòng làm tắt điều kiện số phút.",
    ),
    b(
      "Every group has exactly one value for all its rows.",
      "Mọi dòng trong một nhóm luôn có đúng cùng một giá trị.",
    ),
  ],
  { correct: 0, minutes: 37 },
);
