import { p } from "../textbook-path/model";
import {
  importCopyPsql,
  importStagingExample,
  sqlImportLab,
} from "./import-lab";
import { pgDocs, sqlChapter, sqlFence, sqlMaterials } from "./model";

const source = "https://github.com/anthonydb/practical-sql-2/blob/main/";
const count =
  "SELECT COUNT(*) AS source_rows,\n       COUNT(note) AS notes_not_null,\n       SUM(CASE WHEN note = '' THEN 1 ELSE 0 END) AS empty_notes\nFROM batch_raw;";
const chapter = sqlChapter({
  key: "types-and-import",
  title: p(
    "Data types, missing values, and CSV imports",
    "Kiểu dữ liệu, giá trị thiếu và nhập tệp CSV",
  ),
  bookRange: p(
    "Practical SQL, 2nd edition, Chapters 4–5; PostgreSQL 16 COPY and numeric types.",
    "Practical SQL, ấn bản 2, chương 4–5; tham khảo COPY và các kiểu số trong PostgreSQL 16.",
  ),
  map: p(
    "Choose types from meaning and units. Read the CSV into a staging table, preserve its raw values, then validate, cast, and reconcile the batch.",
    "Chọn kiểu dữ liệu theo ý nghĩa và đơn vị. Nạp CSV vào bảng tạm, giữ dữ liệu gốc, rồi kiểm tra, đổi kiểu và đối chiếu cả lô.",
  ),
  outcomes: [
    p(
      "Keep numeric-looking identifiers as text and choose an exact type for money.",
      "Giữ mã trông giống số ở dạng văn bản và chọn kiểu số chính xác cho tiền.",
    ),
    p(
      "Read quoted fields, empty strings and missing cells according to a declared CSV format.",
      "Đọc ô có dấu ngoặc kép, chuỗi rỗng và ô thiếu theo định dạng CSV đã quy định.",
    ),
    p(
      "Classify and retain every incoming row before converting valid amounts.",
      "Phân loại và giữ mọi dòng nguồn trước khi đổi các số tiền hợp lệ sang kiểu số.",
    ),
  ],
  concepts: [
    {
      key: "identifiers-and-exact-amounts",
      after: "introduction",
      title: p(
        "Give identifiers and amounts different types",
        "Chọn kiểu riêng cho mã và số tiền",
      ),
      passage: [
        "DeBarros, Ch. 4 examples: strings, exact decimals and CAST",
        source + "Chapter_04/Chapter_04.sql",
      ],
      focus: p(
        "Compare the examples for text, numeric, and explicit conversion.",
        "Đối chiếu các ví dụ dùng văn bản, số thập phân chính xác và ép kiểu.",
      ),
      companion: {
        passage: ["PostgreSQL 16: numeric types", pgDocs("datatype-numeric")],
        focus: p(
          "Compare exact numeric and approximate floating-point types.",
          "So kiểu numeric chính xác với kiểu số dấu phẩy động gần đúng.",
        ),
      },
      theory: [
        [
          p("A code is not a quantity", "Mã không phải đại lượng để tính"),
          p(
            "Keep '0007' as text if it identifies a payment. Integer conversion removes the leading zeros and can turn two supplier codes into the same value. Set units for quantities separately. Whole VND can use integer or bigint if the expected range fits; fractional amounts needing exact decimals can use numeric. Floating-point types approximate many decimal fractions, so they are a poor default for reconciling exact money totals.",
            "Nếu '0007' là mã giao dịch, hãy lưu dạng văn bản. Đổi thành số nguyên sẽ mất số 0 ở đầu và có thể làm hai mã nguồn khác nhau thành cùng một giá trị. Với số tiền, xác định đơn vị riêng. Số tiền tính bằng đồng nguyên có thể dùng integer hoặc bigint nếu đủ phạm vi; nếu cần giữ chính xác phần thập phân, có thể dùng numeric. Kiểu dấu phẩy động biểu diễn gần đúng nhiều số thập phân nên không phải lựa chọn mặc định tốt khi đối chiếu tổng tiền chính xác.",
          ),
        ],
        [
          p(
            "Precision, scale, and deliberate conversion",
            "Tổng số chữ số, số chữ số thập phân và quy tắc đổi kiểu",
          ),
          p(
            "In numeric(8,2), precision 8 includes the two decimal places, leaving six places before the decimal point. PostgreSQL rounds extra fractional digits to the declared scale and rejects values that then exceed the allowed size. Choose rounding explicitly before loading when extra precision is an error rather than something to round. A type is not the same as a business rule: a signed integer still allows negative amounts.",
            "Trong numeric(8,2), tổng cộng có tám chữ số, gồm hai chữ số sau dấu thập phân, nên còn sáu chữ số ở phần nguyên. PostgreSQL làm tròn khi có quá nhiều chữ số thập phân rồi báo lỗi nếu kết quả vượt phạm vi cột. Nếu dữ liệu thừa chữ số là lỗi nghiệp vụ, hãy kiểm tra trước khi nạp, đừng để cột tự làm tròn. Kiểu dữ liệu khác với quy tắc nghiệp vụ: kiểu số nguyên có dấu vẫn cho phép số âm.",
          ),
        ],
      ],
    },
    {
      key: "staging-and-csv",
      after: "identifiers-and-exact-amounts",
      title: p(
        "Read the CSV before interpreting its values",
        "Đọc đúng định dạng CSV trước khi diễn giải giá trị",
      ),
      passage: [
        "DeBarros, Ch. 5 examples: delimited data and COPY",
        source + "Chapter_05/Chapter_05.sql",
      ],
      focus: p(
        "Find the column list, CSV header option, and checks after loading.",
        "Tìm danh sách cột, tùy chọn tiêu đề CSV và bước đối chiếu sau khi nạp.",
      ),
      companion: {
        passage: [
          "PostgreSQL 16: COPY, CSV format",
          pgDocs("sql-copy") + "#id-1.9.3.55.9.3",
        ],
        focus: p(
          "Compare the default representations of NULL and empty text.",
          "So cách biểu diễn mặc định của NULL và chuỗi rỗng.",
        ),
      },
      theory: [
        [
          p("Records, columns and quoting", "Bản ghi, cột và dấu ngoặc kép"),
          p(
            "An unquoted comma separates fields; a comma inside a quoted field is part of its value. Under PostgreSQL's default CSV rules, an unquoted empty field becomes NULL and a quoted empty field becomes empty text. A note of 'manual, checked' occupies one field, and a record can span physical lines if it contains a quoted newline. In this exercise, line_no is a supplied record ID, not a count of newlines in the file.",
            "Dấu phẩy ngoài ngoặc kép ngăn cách các trường; dấu phẩy trong ngoặc kép thuộc nội dung. Theo mặc định khi PostgreSQL đọc CSV, ô rỗng không có ngoặc kép thành NULL, còn ô rỗng có ngoặc kép thành chuỗi rỗng. Ghi chú 'manual, checked' nằm trong một trường. Bản ghi còn có thể kéo dài sang dòng vật lý khác nếu bên trong ngoặc kép có dấu xuống dòng. Trong bài, line_no là mã bản ghi có sẵn, không phải số thứ tự dấu xuống dòng trong tệp.",
          ),
        ],
        [
          p(
            "A staging table delays irreversible choices",
            "Bảng nạp tạm giúp chưa phải đổi kiểu ngay",
          ),
          p(
            "Stage incoming codes and amounts as text before casting. Keep the source ID to trace mistakes, and keep the original file so values can be checked after normalization. A successful copy means the fields parsed into the staging columns, not that the business data is valid. HEADER MATCH in PostgreSQL 16 checks that the supplied header matches the selected column names and order. A malformed CSV record is an import problem to resolve before applying the row-level business checks.",
            "Nạp mã và số tiền vào cột văn bản trước khi ép kiểu. Giữ mã bản ghi nguồn để tìm lại dòng lỗi và giữ tệp gốc để đối chiếu sau khi chuẩn hóa. COPY chạy thành công chỉ cho biết dữ liệu đã vào được các cột tạm, chưa chứng minh giá trị đúng nghiệp vụ. HEADER MATCH trong PostgreSQL 16 kiểm tra tên và thứ tự cột trong tiêu đề tệp. Nếu cấu trúc CSV bị lỗi, hãy xử lý lỗi nhập tệp trước khi kiểm tra quy tắc nghiệp vụ từng dòng.",
          ),
        ],
      ],
    },
    {
      key: "validation-and-reconciliation",
      after: "staging-and-csv",
      title: p(
        "Validate before casting and reconcile counts",
        "Kiểm tra trước khi ép kiểu và đối chiếu số dòng",
      ),
      passage: [
        "PostgreSQL 16: conditional expressions",
        pgDocs("functions-conditional"),
      ],
      focus: p(
        "Compare CASE with NULLIF. Notice how the chosen branch controls what is returned.",
        "So sánh CASE với NULLIF. Xem nhánh được chọn quyết định giá trị trả về ra sao.",
      ),
      theory: [
        [
          p(
            "Separate missing, valid and rejected",
            "Tách dữ liệu thiếu, dữ liệu hợp lệ và dữ liệu bị loại",
          ),
          p(
            "NULLIF(TRIM(amount_text), '') maps empty or space-only text to SQL NULL and keeps '0' as text. Validate the remaining text before casting. In this batch, after removing ASCII digits from the ends, valid all-digit text leaves nothing. Limit the length too: text made entirely of digits can still exceed the approved range. In a row-dependent CASE expression, put the cast only inside the branch for validated amounts instead of assuming a database will test predicates in their written order.",
            "NULLIF(TRIM(amount_text), '') đổi chuỗi rỗng hoặc chỉ có dấu cách thành NULL, nhưng vẫn giữ '0'. Kiểm tra phần văn bản còn lại rồi mới ép kiểu. Trong lô này, nếu cắt các chữ số 0–9 ở hai đầu và chuỗi còn lại rỗng, chuỗi chỉ chứa các chữ số đó. Cần kiểm độ dài vì chuỗi toàn chữ số vẫn có thể vượt phạm vi. Trong CASE xét theo từng dòng, đặt CAST trong nhánh đã kiểm xong số tiền, thay vì mặc định hệ quản trị luôn chạy điều kiện theo thứ tự viết.",
          ),
        ],
        [
          p("Keep rows visible during the audit", "Giữ mọi dòng để đối chiếu"),
          p(
            "COUNT(*) OVER (PARTITION BY payment_code) attaches the code count to each input row without grouping it away. A CASE reports one reason per line in priority order: bad code, duplicate valid code, missing amount, bad amount, then recorded amount. Source rows must equal accepted plus rejected; accepted rows split into recorded and missing. Report the sum of accepted recorded amounts alongside their count. A known total of zero and an unknown total are not the same report.",
            "COUNT(*) OVER (PARTITION BY payment_code) gắn số lần xuất hiện của mã vào từng dòng, không gộp mất dòng. CASE gán một lý do theo thứ tự: sai mã, trùng mã hợp lệ, thiếu số tiền, số tiền sai, rồi đến số tiền hợp lệ. Số dòng nguồn phải bằng số nhận cộng số loại; số nhận gồm dòng có số tiền và dòng thiếu. Khi cộng số tiền đã ghi ở các dòng được nhận, hãy báo kèm số dòng đóng góp. Tổng đã biết bằng 0 khác với chưa biết tổng.",
          ),
        ],
      ],
    },
  ],
  checks: [
    [
      p(
        "The file contains an unquoted blank amount, a quoted empty note, and a recorded zero. How should they appear after the default PostgreSQL CSV import?",
        "Tệp có số tiền để trống không ngoặc, ghi chú rỗng có ngoặc kép và số tiền ghi bằng 0. Sau khi nhập CSV theo mặc định của PostgreSQL, ba ô có giá trị gì?",
      ),
      p(
        "The unquoted blank becomes SQL NULL, the quoted empty note is zero-length text, and zero remains a recorded value. Later business rules may choose to normalize selected fields.",
        "Ô trống không ngoặc thành NULL, ghi chú rỗng có ngoặc là chuỗi độ dài 0, còn số 0 vẫn là giá trị đã ghi. Quy tắc nghiệp vụ ở bước sau có thể chuẩn hóa riêng từng trường.",
      ),
    ],
    [
      p(
        "A source sends the valid code '0045' twice, once with a recorded amount and once without. Why should neither row be automatically kept as the winner?",
        "Nguồn gửi mã hợp lệ '0045' hai lần, một dòng có số tiền và một dòng thiếu. Vì sao không tự chọn một dòng để giữ?",
      ),
      p(
        "The contract treats every repeat of a valid code as a duplicate. Preserving both IDs lets the source correct the conflict; an amount alone does not establish which record is authoritative.",
        "Quy tắc của lô coi mọi lần xuất hiện của mã hợp lệ bị lặp là trùng. Giữ cả hai mã bản ghi nguồn để bên gửi sửa; chỉ dựa vào số tiền không xác định được dòng nào đúng.",
      ),
    ],
    [
      p(
        "An import reports 80 accepted rows after reading 100 records. No rejection table was saved. What must be checked before trusting the report?",
        "Báo cáo cho biết nhận 80 dòng sau khi đọc 100 bản ghi, nhưng không lưu bảng dòng bị loại. Cần kiểm tra gì trước khi tin kết quả?",
      ),
      p(
        "Trace the remaining 20 IDs to explicit dispositions. Check whether any IDs were dropped by filtering or deduplication, verify accepted count and recorded-amount count separately, and retain the reasons before reporting totals.",
        "Đối chiếu 20 mã còn lại với lý do cụ thể. Kiểm tra có dòng nào biến mất khi lọc hoặc bỏ trùng không; tách số dòng nhận khỏi số dòng có số tiền và lưu lý do rồi mới báo tổng.",
      ),
    ],
  ],
  reviewLinks: [
    [
      "Ch. 4 exercises (try type selection and CAST before reading answers)",
      source + "Try_It_Yourself/Try_It_Yourself.sql#L116-L162",
    ],
    [
      "Ch. 5 exercises (try the CSV options and export tasks)",
      source + "Try_It_Yourself/Try_It_Yourself.sql#L166-L197",
    ],
  ],
});

const copyWorkshop = {
  key: "import-and-check-csv",
  title: "Load the source CSV and audit its rows",
  titleVi: "Nạp CSV nguồn và kiểm tra các dòng đã nạp",
  type: "LESSON_WORKSHOP" as const,
  estimatedMinutes: 18,
  content: copyBody(0),
  contentVi: copyBody(1),
};

function copyBody(lang: 0 | 1) {
  const vi = lang === 1;
  return [
    vi ? "## Nhập tệp CSV trên máy" : "## Import the CSV locally",
    `[${vi ? "Tải import-batch.csv" : "Download import-batch.csv"}](${sqlMaterials}/import-batch.csv)`,
    vi
      ? "Mở terminal ở thư mục chứa tệp CSV. Kết nối cơ sở dữ liệu thực hành bằng psql, ví dụ `psql -h localhost -U postgres -d learn_sql`. Thay người dùng, cổng hoặc tên cơ sở dữ liệu nếu cấu hình của em khác. Nếu psql không có trong PATH, mở SQL Shell được cài cùng PostgreSQL rồi chỉ rõ đường dẫn tuyệt đối đến tệp ở lệnh nhập. Không mở hoặc lưu lại CSV bằng bảng tính vì mã có thể mất số 0 đầu."
      : "Open the terminal in the folder containing the CSV. Connect to the practice database with psql, for example `psql -h localhost -U postgres -d learn_sql`. Adjust the user, port, or database to match your setup. If psql is not on your PATH, open the SQL Shell installed with PostgreSQL and use the absolute CSV path in the import command. Do not resave the CSV in a spreadsheet: it may strip leading zeros from codes.",
    vi
      ? "1. Trong cùng phiên psql, tạo bảng tạm sau."
      : "1. Create this temporary table in the same psql connection.",
    importStagingExample,
    vi
      ? "2. Chạy lệnh dưới đây trên một dòng. Thay đường dẫn nếu cần; trên Windows có thể dùng dấu gạch chéo xuôi. Đây là lệnh riêng của psql, không dán vào pgAdmin Query Tool. Kết quả dự kiến là `COPY 8`."
      : "2. Enter this on one line. Replace the path if needed; forward slashes work in a Windows path. This is a psql command, not SQL for pgAdmin Query Tool. Expect `COPY 8`.",
    "\x60\x60\x60text\n" + importCopyPsql + "\n\x60\x60\x60",
    vi
      ? "3. Viết truy vấn trả ba số: số dòng nguồn, số dòng mà note không NULL, và số dòng có note là chuỗi rỗng. Đối chiếu riêng mã ở dòng 1; ghi chú có dấu phẩy phải nằm trong một cột. Đóng phiên psql khi làm xong để xóa bảng tạm."
      : "3. Write a query with three counts: source rows, rows whose note is not NULL, and rows whose note is empty text. Inspect the code in line 1; its note must contain a comma inside one field. Close psql when finished to discard the temporary table.",
    "::reading-answer",
    sqlFence(count),
    vi
      ? "Kết quả là 8, 3, 1. Dòng 1 giữ mã 0007 và ghi chú manual, checked. COUNT(note) không đếm NULL nhưng có đếm chuỗi rỗng."
      : "The result is 8, 3, 1. Line 1 retains code 0007 and note manual, checked. COUNT(note) skips NULL but counts empty strings.",
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlImportUnit = {
  id: chapter.id,
  title: chapter.title,
  titleVi: chapter.titleVi,
  lessons: [
    chapter.opening,
    ...chapter.concepts,
    copyWorkshop,
    sqlImportLab,
    chapter.practice,
  ],
};
