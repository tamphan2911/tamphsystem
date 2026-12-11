import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlImportUnit } from "./import-unit";

const cases = [
  item(
    "A vendor uses the text IDs '0035' and '35' for different items.|Nhà cung cấp dùng hai mã văn bản '0035' và '35' cho hai mặt hàng khác nhau.",
    "Converting the IDs to integers can merge distinct keys.|Đổi mã sang số nguyên có thể làm hai khóa khác nhau thành một.",
    "Keep the field as text and test that both original codes survive import.|Giữ trường ở dạng văn bản và kiểm tra cả hai mã còn nguyên.",
    "The two IDs are identical because both contain digits.|Hai mã giống nhau vì đều chứa chữ số.",
    "Cast both values to INTEGER before checking whether they are unique.|Đổi cả hai sang INTEGER rồi mới kiểm tra tính duy nhất.",
  ),
  item(
    "The default PostgreSQL CSV importer reads a note with nothing between two commas and a note containing two double quotes with nothing inside.|Theo mặc định, PostgreSQL đọc một ô ghi chú trống giữa hai dấu phẩy và một ô ghi chú chỉ có cặp ngoặc kép rỗng.",
    "The first becomes NULL; the second is empty text.|Ô đầu thành NULL; ô thứ hai là chuỗi rỗng.",
    "Before normalizing notes, check the two distinct representations from the source.|Trước khi chuẩn hóa ghi chú, kiểm tra hai cách biểu diễn riêng từ nguồn.",
    "Both notes become the integer 0.|Cả hai ghi chú thành số nguyên 0.",
    "Use a numeric column so both kinds of missing text can be preserved.|Dùng cột kiểu số để giữ riêng hai dạng văn bản thiếu.",
  ),
  item(
    "A vendor's UTF-8 CSV contains a quoted note with a comma. The comma is inside the note rather than a field boundary.|CSV UTF-8 từ bên gửi có ghi chú đặt trong ngoặc kép và chứa dấu phẩy. Dấu phẩy là một phần của ghi chú.",
    "The quoted comma belongs in one column value.|Dấu phẩy trong ngoặc kép phải nằm trong cùng giá trị cột.",
    "Use CSV-aware import and inspect the stored note for that source row.|Dùng chế độ nhập hiểu định dạng CSV rồi kiểm ghi chú của dòng nguồn đó.",
    "The note adds an extra data column for every row.|Ghi chú làm mọi dòng có thêm một cột dữ liệu.",
    "Split at every comma to recover the correct columns.|Tách tại mọi dấu phẩy để khôi phục đúng các cột.",
  ),
  item(
    "In PostgreSQL 16, a CSV header lists note before amount_text, but a COPY column list places amount_text first.|Trong PostgreSQL 16, tiêu đề CSV để note trước amount_text, còn danh sách cột COPY để amount_text trước.",
    "HEADER MATCH rejects the mismatch; a plain HEADER merely skips the first record.|HEADER MATCH báo lỗi không khớp; HEADER thông thường chỉ bỏ dòng tiêu đề.",
    "Align the file header and the explicit column list before importing.|Đối chiếu và sửa thứ tự tiêu đề cho khớp danh sách cột trước khi nạp.",
    "COPY automatically matches every incoming field by header name.|COPY tự ghép từng trường đầu vào dựa vào tên tiêu đề.",
    "Remove the column list to make COPY reorder the input by name.|Bỏ danh sách cột để COPY tự sắp lại đầu vào theo tên.",
  ),
  item(
    "An analyst writes CAST(amount_text AS INTEGER) for a column containing '12x'.|Người phân tích viết CAST(amount_text AS INTEGER) cho cột có giá trị '12x'.",
    "PostgreSQL does not accept that text as an integer.|PostgreSQL không chấp nhận chuỗi đó ở kiểu số nguyên.",
    "Stage the raw text and cast only in the CASE branch that validates it.|Nạp văn bản gốc và chỉ CAST trong nhánh CASE đã kiểm tra giá trị.",
    "PostgreSQL always reads the longest numeric prefix and returns 12.|PostgreSQL luôn lấy phần đầu là số rồi trả 12.",
    "Convert all invalid amounts to zero before evaluating any reporting rule.|Đổi mọi số tiền sai thành 0 trước khi xét quy tắc báo cáo.",
  ),
  item(
    "A NUMERIC(8,2) column receives 10.129, and the business forbids rounding reported values on import.|Cột NUMERIC(8,2) nhận 10,129 trong khi quy tắc cấm tự làm tròn số lúc nhập.",
    "The column's scale can round the value; it does not enforce the no-rounding business rule.|Số chữ số thập phân của cột có thể làm tròn giá trị, không tự tuân thủ quy tắc cấm làm tròn.",
    "Check the source scale before inserting to the typed column.|Kiểm tra số chữ số thập phân trong dữ liệu nguồn trước khi chèn vào cột kiểu số.",
    "Scale 2 means two places before the decimal point.|Scale 2 nghĩa là có hai chữ số trước dấu thập phân.",
    "Use floating point to guarantee exact decimal storage without any validation.|Dùng số dấu phẩy động để lưu thập phân chính xác mà không cần kiểm tra.",
  ),
  item(
    "A valid code occurs twice and the batch rules say to reject both occurrences. The query currently uses DISTINCT payment_code.|Một mã hợp lệ xuất hiện hai lần và quy tắc yêu cầu loại cả hai. Truy vấn hiện dùng DISTINCT payment_code.",
    "DISTINCT hides which source records are duplicates.|DISTINCT làm mất thông tin về các bản ghi nguồn bị trùng.",
    "Attach the count per code to each row and retain the original line_no.|Gắn số lần xuất hiện của mã cho mỗi dòng và giữ line_no gốc.",
    "A distinct output proves that the source had no repeated keys.|Kết quả không trùng chứng minh nguồn không lặp mã.",
    "Keep the first visible row and discard all other occurrences silently.|Giữ dòng đầu tiên nhìn thấy và bỏ các dòng khác mà không ghi lý do.",
  ),
  item(
    "Four accepted rows contain amounts 0, NULL, 100 and NULL. A report needs the number of recorded amounts.|Bốn dòng được nhận có số tiền 0, NULL, 100 và NULL. Báo cáo cần số dòng có số tiền đã ghi.",
    "There are two recorded values; zero is known.|Có hai giá trị đã ghi; số 0 là giá trị đã biết.",
    "Use COUNT(amount_vnd) after restricting to the accepted rows.|Dùng COUNT(amount_vnd) sau khi chỉ giữ các dòng được nhận.",
    "All four amounts are recorded because all four rows were accepted.|Cả bốn số tiền đã ghi vì cả bốn dòng đều được nhận.",
    "Use COUNT(*) to exclude unknown amounts from the count.|Dùng COUNT(*) để không đếm số tiền thiếu.",
  ),
  item(
    "A batch result has three accepted rows, but none of their amounts are known.|Lô có ba dòng được nhận, nhưng không có dòng nào biết số tiền.",
    "The accepted count is three; the known-amount count is zero.|Số dòng nhận là ba; số dòng biết tiền là không.",
    "Report both counts and distinguish SUM of no known amounts from a recorded total of zero.|Báo cả hai số đếm và phân biệt tổng khi không có số tiền nào với tổng đã xác định bằng 0.",
    "The known payment total must be zero whenever accepted rows have no amounts.|Tổng tiền đã biết phải bằng 0 khi các dòng đã nhận đều thiếu tiền.",
    "Replace every missing amount with zero so the report needs no count of missing values.|Thay mọi số tiền thiếu bằng 0 để không phải báo số dòng thiếu.",
  ),
  item(
    "PostgreSQL COPY opened from a server process cannot see a CSV in a student's local Downloads directory on a different machine.|Lệnh COPY do máy chủ PostgreSQL chạy không thấy CSV trong thư mục Downloads trên máy khác của sinh viên.",
    "Server-side file paths and client-side paths refer to different machines.|Đường dẫn trên máy chủ và máy khách trỏ tới hai máy khác nhau.",
    "Use psql's client-side copy from the machine that holds the CSV.|Dùng lệnh nhập phía máy khách của psql trên máy đang giữ CSV.",
    "Changing the CSV header will make the server find the local file.|Đổi tiêu đề CSV sẽ làm máy chủ tìm thấy tệp trên máy sinh viên.",
    "Move the query to a different editor without changing which process opens the file.|Đổi trình soạn thảo nhưng vẫn để cùng tiến trình mở tệp.",
  ),
] as const;

const observations = pairs([
  [
    "A code keeps meaningful zeros at the start.|Mã có số 0 đầu mang ý nghĩa nhận diện.",
    "An identifier stored as text|Mã định danh lưu dưới dạng văn bản",
  ],
  [
    "A data field may include its own separator between quotes.|Một trường dữ liệu có thể chứa dấu phân cách bên trong ngoặc kép.",
    "A quoted CSV field|Trường CSV có ngoặc kép",
  ],
  [
    "The original values are retained in columns before conversion.|Các giá trị gốc được giữ trong cột trước khi đổi kiểu.",
    "A staging table|Bảng nạp tạm",
  ],
  [
    "A number has an explicitly chosen number of places after the decimal point.|Một giá trị số có quy định số chữ số sau dấu thập phân.",
    "Declared numeric scale|Số chữ số thập phân đã khai báo",
  ],
  [
    "The number of input records equals accepted plus rejected.|Số bản ghi nguồn bằng số dòng nhận cộng số dòng loại.",
    "A row-count reconciliation|Đối chiếu số dòng",
  ],
  [
    "A code frequency is attached without collapsing the records.|Số lần xuất hiện của mã được gắn vào mà không gộp các bản ghi.",
    "A window count for each key|Đếm theo cửa sổ cho mỗi khóa",
  ],
]);
const corrections = [0, 2, 3, 4, 6, 9].map((i) => {
  const [context, , action] = cases[i]!;
  return [context, action] as const;
});

export const sqlImportPool = analyticsPool(sqlImportUnit.id, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([c, a, , w, w2], i) =>
        one(
          p(
            c[0] + " Which conclusion follows?",
            c[1] + " Kết luận nào có căn cứ?",
          ),
          a,
          w,
          w2,
          cases[(i + 2) % cases.length]![3],
        ),
      ),
    },
    {
      key: "choose-check",
      cases: cases.map(([c, , a, w, w2], i) =>
        one(
          p(
            c[0] + " What should the analyst do?",
            c[1] + " Nên xử lý thế nào?",
          ),
          a,
          w,
          w2,
          cases[(i + 3) % cases.length]![4],
        ),
      ),
    },
  ],
  medium: [
    {
      key: "verify-import",
      cases: cases.flatMap(([c, a, b, w, w2]) => [
        both(
          p(
            c[0] + " Select the supported finding and next step.",
            c[1] + " Chọn kết luận có căn cứ và bước tiếp theo.",
          ),
          a,
          b,
          w,
          w2,
        ),
        both(
          p(
            c[0] + " Select the two claims to reject.",
            c[1] + " Chọn hai nhận định cần bác bỏ.",
          ),
          w,
          w2,
          a,
          b,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "correct-two-reports",
      cases: cases.flatMap(([c, , a, , w], i) =>
        cases
          .slice(i + 1)
          .map(([d, , b, , w2]) =>
            both(
              p(
                c[0] +
                  " In a separate batch: " +
                  d[0] +
                  " Select one appropriate action for each.",
                c[1] +
                  " Ở một lô khác: " +
                  d[1] +
                  " Chọn một bước xử lý phù hợp cho mỗi lô.",
              ),
              a,
              b,
              w,
              w2,
            ),
          ),
      ),
    },
  ],
  match: observations,
  diagnose: corrections,
});

export const sqlImportReview = () =>
  composeAssessment(
    `${sqlImportUnit.id}-review`,
    [sqlImportPool],
    "SECTION_REVIEW",
  );
