import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportFormatParityCode = String.raw`import csv
import io
from fractions import Fraction

OLD = "hub,total,measured,on_time,rate\nN,9,3,1,33.3%\nS,5,0,0,NA\n"
NEW = "rate,on_time,measured,hub,total\n,0,0,S,5\n0.3333,1,3,N,9\n"

def read_counts(content):
    reader = csv.DictReader(io.StringIO(content), strict=True)
    columns = reader.fieldnames or []
    if len(columns) != 5 or set(columns) != {"hub", "total", "measured", "on_time", "rate"}:
        raise ValueError("wrong columns")
    result = {}
    for row in reader:
        if None in row or any(value is None for value in row.values()):
            raise ValueError("wrong number of fields")
        hub = row["hub"]
        total, measured, on_time = (int(row[key]) for key in ("total", "measured", "on_time"))
        if not hub or hub in result or not 0 <= on_time <= measured <= total:
            raise ValueError("invalid row: " + hub)
        result[hub] = (total, measured, on_time)
    return result

old_counts = read_counts(OLD)
print("same serialized text:", OLD == NEW)
print("same counts:", old_counts == read_counts(NEW))
for hub, (_, measured, on_time) in sorted(old_counts.items()):
    print(hub, Fraction(on_time, measured) if measured else "NA")
changed = NEW.replace("0.3333,1,3,N,9", "0.3333,1,4,N,9")
print("same counts after denominator change:", old_counts == read_counts(changed))`;

export const reportFormatParityOutput = `same serialized text: False
same counts: True
N 1/3
S NA
same counts after denominator change: False`;

export const readingReportFormatParity = note(
  "separate-report-format-changes-from-changes-in-meaning",
  b(
    "Compare report meaning after a tool upgrade",
    "So nội dung báo cáo sau khi đổi phiên bản công cụ",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Pin the input snapshots and change only the writer when testing a tool upgrade. A new writer can reorder rows or columns and format rates differently. Hashes should still identify each original artifact, but to check analytical equivalence you need the typed counts keyed by hub. A displayed rate is not a primary source for that comparison.",
          "Khi thử nâng cấp công cụ xuất báo cáo, giữ nguyên các bản dữ liệu và chỉ đổi công cụ ghi tệp. Bản mới có thể đảo dòng, đổi thứ tự cột hoặc hiển thị tỷ lệ theo kiểu khác. Vẫn dùng mã băm để nhận diện đúng từng tệp, nhưng muốn biết số liệu có đổi không thì phải so các số đếm theo mã điểm sau khi đọc đúng kiểu. Đừng lấy tỷ lệ đã định dạng làm căn cứ chính.",
        )[lang],
        method: b(
          "Use the embedded CSV strings. Both layouts must have the same five named columns. Compare total dispatched, measured, and confirmed on time as integers, and reject duplicate hubs rather than allowing the last row to win. Ignore the presentation-only rate during this comparison, derive it again from the exact counts, and validate the rendering separately before shipping it.",
          "Dùng hai CSV có sẵn trong mã. Cả hai phải có đúng năm tên cột như nhau. So tổng số đơn, số có số đo và số xác nhận đúng hẹn dưới dạng số nguyên. Nếu trùng mã điểm thì báo lỗi, không lấy dòng cuối đè dòng trước. Khi so số liệu, bỏ qua cột tỷ lệ hiển thị rồi tính lại từ số đếm chính xác. Kiểm tra riêng cách hiển thị trước khi phát hành.",
        )[lang],
        worked: [
          pythonFence(reportFormatParityCode),
          outputFence(reportFormatParityOutput),
          b(
            "N's exact rate is 1/3 in both files. At S, zero measured shipments means the rate is missing, not zero. Changing N's measured count to four breaks equivalence even though the replacement writer still emits the old rate text. Matching counts are necessary here; they do not establish that the new screen displays them accurately.",
            "Tỷ lệ chính xác của N là 1/3 trong cả hai tệp. S không có đơn nào có số đo nên tỷ lệ không xác định, không phải bằng 0. Đổi số đơn có số đo ở N thành bốn làm hai báo cáo lệch nhau, dù tệp mới vẫn ghi tỷ lệ cũ. Số đếm khớp là điều kiện cần, chưa chứng minh màn hình mới hiển thị đúng.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Check presentation and grain separately",
          "Kiểm riêng cách hiển thị và cấp tổng hợp",
        ),
        variation: b(
          "If the upgraded writer renders NA as 0%, the count comparison still passes but the release fails the display check. If an upgrade merges two hubs into one, that is a change of grain, not a layout change. Do not approve either based on file size, total row count, or identical rounded rates.",
          "Nếu công cụ mới hiển thị NA thành 0%, bước so số đếm vẫn qua nhưng kiểm tra hiển thị không đạt. Nếu hai điểm bị gộp thành một, đó là đổi cấp tổng hợp chứ không chỉ đổi bố cục. Không duyệt chỉ vì dung lượng tệp, số dòng hay tỷ lệ đã làm tròn giống nhau.",
        )[lang],
        practice: [
          b(
            "Append a second N row to NEW with the same values as the first. Rerun. Why is accepting the last row weaker than rejecting the duplicate?",
            "Nối thêm một dòng N y hệt dòng cũ vào NEW rồi chạy lại. Vì sao báo lỗi trùng tốt hơn giữ dòng cuối?",
          ),
          b(
            "The precondition of one row per hub is violated even though the numbers happen to agree. Rejecting it also catches a future duplicate with a conflicting count.",
            "Quy tắc mỗi điểm chỉ một dòng đã bị vi phạm, dù tình cờ các số giống nhau. Báo lỗi cũng giúp phát hiện lần sau nếu dòng trùng mang số khác.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "The new CSV and old CSV use a different row order. Which check addresses analytical equivalence?",
    "Hai CSV có thứ tự dòng khác nhau. Cần kiểm tra gì để biết số liệu có tương đương không?",
  ),
  [
    b(
      "Compare typed counts by their unique hub keys.",
      "So các số đếm đã đọc đúng kiểu theo mã điểm không trùng.",
    ),
    b(
      "Require the files to have the same byte hash.",
      "Buộc hai tệp có cùng mã băm theo byte.",
    ),
    b(
      "Compare the graph titles and rounded percentage labels only.",
      "Chỉ so tiêu đề biểu đồ và các tỷ lệ đã làm tròn.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
