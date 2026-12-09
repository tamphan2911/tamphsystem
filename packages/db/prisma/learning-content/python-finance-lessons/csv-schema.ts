import { independentPractice } from "../reading-structure";
import { py } from "./shared";

export const csvSchemaSample =
  'id,memo,amount_cents\nTX-01,"Lunch, client",1200\n';

export const csvSchemaCode = `import csv
from io import StringIO


def inspect_csv(text):
    reader = csv.DictReader(StringIO(text))
    required = {"id", "memo", "amount_cents"}
    header = reader.fieldnames or []
    missing = required.difference(header)
    if missing:
        print("Missing columns: " + ", ".join(sorted(missing)))
        return
    if len(set(header)) != len(header):
        print("Duplicate column names")
        return

    for record, row in enumerate(reader, start=1):
        if None in row or any(row[key] is None for key in required):
            print(f"Wrong field count in record {record}")
            continue
        try:
            amount = int(row["amount_cents"])
        except ValueError:
            print(f"Invalid amount in record {record}")
            continue
        print(row["id"], row["memo"], amount)


sample = ${JSON.stringify(csvSchemaSample)}
inspect_csv(sample)`;

export function csvSchemaLesson(lang: 0 | 1) {
  const practice = independentPractice(
    [
      [
        "Run the example first. Then replace `amount_cents` in the header with `total` and rerun. Restore the header and replace `1200` with `unknown`; append another record with amount `0`. Which input stops the import, and which lets processing continue?",
        "Chạy ví dụ gốc trước. Sau đó đổi tên cột `amount_cents` thành `total` và chạy lại. Khôi phục tiêu đề, đổi `1200` thành `unknown` rồi thêm một bản ghi có số tiền `0`. Lỗi nào làm dừng cả lượt đọc? Lỗi nào vẫn cho phép đọc tiếp?",
      ],
      [
        "The changed header produces `Missing columns: amount_cents` before any record is read. With the correct header, the bad first record produces `Invalid amount in record 1`. The second record still prints with amount `0`, a valid amount. If a record is shorter than expected, `DictReader` uses `None` for missing fields; a blank cell is the empty string instead.",
        "Khi sửa sai tên cột, chương trình in `Missing columns: amount_cents` rồi dừng trước khi đọc dữ liệu. Với tiêu đề đúng, bản ghi đầu in `Invalid amount in record 1`; bản ghi sau vẫn được in với số tiền `0` hợp lệ. Dòng thiếu trường được `DictReader` điền `None`; ô có mặt nhưng bỏ trống lại là chuỗi rỗng.",
      ],
    ],
    lang,
  );
  return [
    lang
      ? "## Kiểm tra cột trước, kiểm tra dữ liệu sau"
      : "## Check the header before reading records",
    lang
      ? 'Cột `memo` có thể chứa dấu phẩy, chẳng hạn `"Lunch, client"`. Tách bằng `split(",")` sẽ tạo nhầm một trường. Dùng `csv.DictReader` để đọc đúng dấu ngoặc kép và truy cập cột theo tên. Trong bài này, số tiền phải là số nguyên tính bằng cent.'
      : 'The `memo` field can contain a comma, as in `"Lunch, client"`. `split(",")` would split the memo in two. Use `csv.DictReader` to respect quoting and read values by column name. Amounts in this example must be integers in cents.',
    py(csvSchemaCode).trim(),
    lang
      ? "Ví dụ in `TX-01 Lunch, client 1200`. Tệp thiếu cột bắt buộc hoặc trùng tên cột bị từ chối ngay. Với tiêu đề đúng, chương trình báo số thứ tự bản ghi sai rồi đọc tiếp. Số thứ tự bản ghi bắt đầu từ 1 và không nhất thiết trùng với số dòng trong tệp, vì một ghi chú CSV có thể trải qua nhiều dòng."
      : "The example prints `TX-01 Lunch, client 1200`. A missing or duplicate column stops the whole import. With a valid header, a bad record is reported and the reader continues. The record number starts at 1 and may differ from the physical line number because a quoted memo can span lines.",
    "::reading-figure python-csv-fields",
    practice,
  ].join("\n\n");
}
