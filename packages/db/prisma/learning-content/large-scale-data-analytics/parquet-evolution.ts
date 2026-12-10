import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const parquetEvolutionCode = `from pathlib import Path
from tempfile import TemporaryDirectory
import pyarrow as pa
import pyarrow.compute as pc
import pyarrow.parquet as pq

contract = pa.schema([
    ("id", pa.string()), ("minutes", pa.int32()),
    ("scanner", pa.string()), ("source_version", pa.int8()),
])

def normalize(path, version):
    file = pq.ParquetFile(path)
    schema = file.schema_arrow
    duration = {1: "elapsed", 2: "minutes"}[version]
    required = {"id", duration}
    allowed = required | ({"scanner"} if version == 2 else set())
    names = set(schema.names)
    if len(schema.names) != len(names) or not required <= names <= allowed:
        raise ValueError("unexpected fields")
    if schema.field("id").type != pa.string():
        raise ValueError("ID must already be text")
    if schema.field(duration).type not in (pa.int16(), pa.int32(), pa.int64()):
        raise ValueError("duration must already be whole minutes")
    if "scanner" in names and schema.field("scanner").type != pa.string():
        raise ValueError("scanner must be text")
    rows = file.read()
    if rows["id"].null_count or pc.any(pc.equal(rows["id"], "")).as_py():
        raise ValueError("missing identifier")
    minutes = pc.cast(rows[duration], pa.int32(), safe=True)
    if pc.any(pc.less(minutes, 0)).as_py():
        raise ValueError("negative minutes")
    scanners = rows["scanner"] if "scanner" in names else pa.nulls(len(rows), pa.string())
    return pa.Table.from_arrays([rows["id"], minutes, scanners,
                                 pa.array([version] * len(rows), pa.int8())], schema=contract)

with TemporaryDirectory() as directory:
    root = Path(directory)
    files = [
        ("old", 1, pa.table({"id": ["001", "002"], "elapsed": pa.array([5, None], pa.int16())})),
        ("new", 2, pa.table({"id": ["1", "003"], "minutes": [0, 8], "scanner": ["A", None]})),
        ("overflow", 2, pa.table({"id": ["004"], "minutes": [2**31]})),
        ("numeric_id", 2, pa.table({"id": [5], "minutes": [10]})),
    ]
    accepted = []
    for name, version, table in files:
        path = root / (name + ".parquet")
        pq.write_table(table, path)
        try:
            ready = normalize(path, version)
        except (ValueError, pa.ArrowInvalid) as exc:
            print(f"{name}:rejected:{type(exc).__name__}")
        else:
            accepted.append(ready)
            print(f"{name}:accepted:{len(ready)}")
    combined = pa.concat_tables(accepted)
    assert combined.schema == contract
    assert pc.count_distinct(combined["id"]).as_py() == len(combined)
    for row in sorted(combined.to_pylist(), key=lambda item: item["id"]):
        print(f"{row['id']}:{row['minutes']},{row['scanner']},v{row['source_version']}")`;

export const parquetEvolutionOutput = `old:accepted:2
new:accepted:2
overflow:rejected:ArrowInvalid
numeric_id:rejected:ValueError
001:5,None,v1
002:None,None,v1
003:8,None,v2
1:0,A,v2`;

export const readingParquetEvolution = note(
  "normalize-parquet-versions-before-combining",
  b(
    "Bring old and new Parquet files into one schema",
    "Đưa các tệp Parquet cũ và mới về cùng lược đồ",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A renamed field, a wider integer, and a new optional field need different treatment. The producer's file version says which field represents minutes. The consumer chooses one schema, validates each file separately, and checks value ranges before combining. Inferring one schema from whichever file is first cannot recover the meaning of a rename.",
          "Đổi tên trường, tăng độ rộng số nguyên và thêm trường tùy chọn là ba việc khác nhau. Phiên bản của tệp cho biết trường nào chứa số phút. Bên đọc chọn một lược đồ chung, kiểm tra từng tệp và kiểm tra miền giá trị trước khi gộp. Suy lược đồ từ tệp đọc đầu tiên không cho biết một trường đã được đổi tên thế nào.",
        )[lang],
        method: b(
          "Use Python 3.12 and PyArrow 17.0.0. The script writes four synthetic files to a temporary directory, so there is nothing to download. Version 1 calls the minutes field elapsed; version 2 calls it minutes and can add scanner. Both versions use whole, nonnegative minutes. The accepted output uses text IDs, int32 minutes, nullable scanner and a source-version field. Reject numeric IDs instead of guessing how many leading zeros they used to have.",
          "Dùng Python 3.12 và PyArrow 17.0.0. Mã ghi bốn tệp mô phỏng trong thư mục tạm, không cần tải tệp. Bản 1 gọi trường số phút là elapsed; bản 2 gọi là minutes và có thể có thêm scanner. Cả hai đều dùng số phút nguyên không âm. Đầu ra giữ mã chuỗi, số phút int32, scanner có thể thiếu và trường phiên bản nguồn. Từ chối mã dạng số thay vì đoán trước kia có bao nhiêu số 0 ở đầu.",
        )[lang],
        worked: [
          pythonFence(parquetEvolutionCode),
          outputFence(parquetEvolutionOutput),
          b(
            "The old file gets a null scanner, not a fabricated device. The int64 values in the new file fit in int32; the file with 2³¹ minutes does not and its safe cast fails. IDs 001 and 1 remain different, and both null and measured zero survive the conversion. The final uniqueness check is for this manifest's one-row-per-dispatch contract; raw scan histories might legitimately have repeated dispatch IDs.",
            "Tệp cũ được thêm scanner dạng null, không gán bừa thiết bị. Các số int64 ở tệp mới nằm trong miền int32; tệp có 2³¹ phút vượt miền nên ép kiểu an toàn báo lỗi. Mã 001 và 1 vẫn khác nhau; giá trị thiếu và số đo 0 được giữ nguyên. Kiểm tra không trùng cuối bài theo quy tắc mỗi đơn một dòng của danh sách này; lịch sử quét thô có thể có nhiều dòng cùng mã đơn.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "File format compatibility is weaker than business compatibility. If a third producer changes minutes to seconds, a successful integer cast is not enough: require a declared unit conversion and decide how to handle fractions. In production, record rejected file identities and publish only an acceptable batch, not merely every file that happened to parse.",
          "Đọc được định dạng tệp chưa có nghĩa số liệu dùng chung được. Nếu nguồn thứ ba đổi phút thành giây, ép kiểu số nguyên thành công vẫn chưa đủ: cần quy tắc đổi đơn vị rõ ràng và cách xử lý phần lẻ. Khi chạy thật, ghi lại mã các tệp bị loại và chỉ công bố lô đạt yêu cầu, không phải cứ đọc được tệp nào là công bố tệp đó.",
        )[lang],
        practice: [
          b(
            "Change only the overflow file to 2**31 - 1 and rerun. Then change that field to -1. Which check accepts the boundary, and which check rejects the negative time?",
            "Chỉ đổi tệp tràn miền thành 2**31 - 1 rồi chạy lại. Sau đó đổi trường đó thành -1. Kiểm tra nào chấp nhận giá trị sát biên, và kiểm tra nào loại số phút âm?",
          ),
          b(
            "The largest int32 value passes, so 004 enters the combined table. Negative one fits int32 but fails the separate nonnegative duration check.",
            "Giá trị int32 lớn nhất qua kiểm tra nên mã 004 được thêm vào bảng chung. Âm một vẫn vừa int32 nhưng bị loại ở bước kiểm tra thời gian không âm.",
          ),
        ],
        further: b(
          "See [Arrow safe casting](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.compute.cast.html) for why range checks do not silently wrap.",
          "Xem [ép kiểu an toàn trong Arrow](https://arrow.apache.org/docs/17.0/python/generated/pyarrow.compute.cast.html) để hiểu vì sao kiểm tra miền không âm thầm làm tràn số.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "Why is file schema compatibility not enough to combine two durations?",
    "Vì sao hai trường đọc được theo cùng lược đồ vẫn chưa chắc gộp được?",
  ),
  [
    b(
      "Their units or actual values may violate the shared business contract.",
      "Đơn vị hoặc giá trị thực có thể không đúng quy ước dùng chung.",
    ),
    b(
      "Parquet always requires an ID column of integer type.",
      "Parquet luôn yêu cầu cột mã dạng số nguyên.",
    ),
    b(
      "A missing optional field must be replaced with zero.",
      "Trường tùy chọn bị thiếu phải thay bằng 0.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
