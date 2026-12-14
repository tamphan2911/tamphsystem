import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { pgDocs, sqlBook, sqlFence } from "./model";

const fixture =
  "WITH payments(payment_id, branch, status, amount_kvnd) AS (\n  VALUES (11, 'A', 'posted', 720), (12, 'A', 'posted', 720),\n         (13, 'B', 'posted', NULL), (14, 'B', 'pending', NULL),\n         (15, 'A', 'posted', 499), (16, 'B', 'posted', 500)\n)";
const posted =
  "WHERE status = 'posted'\n  AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)";
export const queryTrace = {
  grain:
    fixture +
    "\nSELECT payment_id, branch, amount_kvnd\nFROM payments WHERE branch = 'A' ORDER BY payment_id;",
  filter:
    fixture +
    "\nSELECT payment_id, status, amount_kvnd\nFROM payments\n" +
    posted +
    "\nORDER BY payment_id;",
  sort:
    fixture +
    "\nSELECT payment_id, amount_kvnd\nFROM payments\n" +
    posted +
    "\nORDER BY CASE WHEN amount_kvnd IS NULL THEN 1 ELSE 0 END,\n         amount_kvnd DESC, payment_id ASC;",
  practice:
    fixture +
    "\nSELECT payment_id, amount_kvnd\nFROM payments\n" +
    posted +
    "\nORDER BY CASE WHEN amount_kvnd IS NULL THEN 1 ELSE 0 END,\n         amount_kvnd DESC, payment_id DESC\nLIMIT 3;",
};

const source = p(
  `[Practical SQL 2e, Chapter 3, publisher sample PDF (English)](${sqlBook.chapter3})`,
  `[Practical SQL ấn bản 2, chương 3, tệp đọc thử của nhà xuất bản (PDF tiếng Anh)](${sqlBook.chapter3})`,
);
export const sqlQueryDepth = {
  "query-foundations-introduction": {
    after: p(
      "## The order of study\n\nAfter testing your local connection, use the same small fixture across the three foundation readings. First identify a payment by its key and inspect the output columns. Next trace the three truth states through the reporting condition. Finally impose a total ordering before selecting the first rows. Each reading starts from the same payment records; only the query changes. The browser lab asks you to run the rule on a different batch, not to copy these outputs.\n\n" +
        source[0],
      "## Học theo trình tự nào?\n\nSau khi thử kết nối, dùng cùng bộ dữ liệu nhỏ ở ba bài nền tảng. Trước hết nhận diện giao dịch bằng mã và xem các cột kết quả. Sau đó theo dõi ba trạng thái đúng, sai và chưa xác định khi lọc. Cuối cùng, quy định thứ tự đến từng dòng trước khi lấy những dòng đầu. Dữ liệu ban đầu giữ nguyên, chỉ đổi truy vấn. Bài thực hành trình duyệt yêu cầu chạy quy tắc trên một lô khác, không chép kết quả mẫu.\n\n" +
        source[1],
    ),
  },
  "query-foundations-textbook-select-and-grain-v1": {
    after: p(
      "## Trace the same amount back to two payments\n\nRun the query as a complete statement in PostgreSQL or SQLite. The common table expression supplies six synthetic records for this statement only. Select the rows for branch A, and keep the payment key alongside the amount so you can identify each transaction. The result shows how a projection changes columns without merging source rows.\n\n" +
        sqlFence(queryTrace.grain) +
        "\n\n| payment_id | branch | amount_kvnd |\n| ---: | --- | ---: |\n| 11 | A | 720 |\n| 12 | A | 720 |\n| 15 | A | 499 |\n\nIf the display only includes branch and amount, the first two rows look identical but still refer to different payments. A `DISTINCT` on just those two columns would collapse them. That would answer a question about unique branch–amount combinations, not the question of which payments were made.",
      "## Cùng số tiền nhưng là hai giao dịch\n\nChạy toàn bộ câu lệnh trong PostgreSQL hoặc SQLite. Biểu thức bảng chung cung cấp sáu dòng giả lập, chỉ tồn tại trong câu lệnh này. Lấy các dòng của chi nhánh A và giữ mã giao dịch bên cạnh số tiền để truy ngược từng khoản. Kết quả cho thấy thao tác chọn cột chỉ đổi thông tin hiển thị, không gộp các dòng nguồn.\n\n" +
        sqlFence(queryTrace.grain) +
        "\n\n| payment_id | branch | amount_kvnd |\n| ---: | --- | ---: |\n| 11 | A | 720 |\n| 12 | A | 720 |\n| 15 | A | 499 |\n\nNếu chỉ hiện chi nhánh và số tiền, hai dòng đầu nhìn giống nhau nhưng vẫn là hai giao dịch. Dùng `DISTINCT` chỉ trên hai cột đó sẽ gộp chúng. Khi ấy ta trả lời câu hỏi có những cặp chi nhánh–số tiền nào, chứ không còn trả lời giao dịch nào đã phát sinh.",
    ),
  },
  "query-foundations-textbook-where-and-missing-values-v1": {
    after: p(
      "## Trace which gate each row passes\n\nThe report needs posted payments of at least 500 thousand VND, plus posted payments with a missing amount for follow-up. The parenthesized test is the amount gate; the status gate applies to both branches. An unknown amount does not by itself pass `>= 500`. It enters the report because `IS NULL` is true.\n\n| Payment ID | Status | Amount, thousand VND | Condition that decides the result | Keep? |\n| ---: | --- | ---: | --- | --- |\n| 13 | posted | NULL | IS NULL is true and status is posted | Yes |\n| 14 | pending | NULL | The status condition fails | No |\n| 15 | posted | 499 | Below threshold and not NULL | No |\n| 16 | posted | 500 | The threshold includes equality | Yes |\n\n" +
        sqlFence(queryTrace.filter) +
        "\n\nExpect IDs 11, 12, 13 and 16. Now run it again after removing the parentheses. ID 14 appears because the OR test now stands apart from the posted gate. That changed output is evidence of a logic error, not missing data.",
      "## Từng dòng qua những điều kiện nào?\n\nBáo cáo lấy giao dịch đã ghi sổ có số tiền từ 500 nghìn đồng, và cả giao dịch đã ghi sổ nhưng thiếu số tiền để rà soát. Điều kiện trong ngoặc xét số tiền; điều kiện trạng thái áp dụng cho cả hai nhánh. Số tiền chưa biết không tự thỏa `>= 500`; dòng đó vào báo cáo vì `IS NULL` đúng.\n\n| Mã | Trạng thái | Số tiền (nghìn đồng) | Điều kiện quyết định | Giữ? |\n| ---: | --- | ---: | --- | --- |\n| 13 | posted | NULL | IS NULL đúng, trạng thái đã ghi sổ | Có |\n| 14 | pending | NULL | Không đúng trạng thái | Không |\n| 15 | posted | 499 | Dưới ngưỡng và không thiếu | Không |\n| 16 | posted | 500 | Có lấy giá trị đúng bằng ngưỡng | Có |\n\n" +
        sqlFence(queryTrace.filter) +
        "\n\nKết quả có mã 11, 12, 13 và 16. Bỏ ngoặc rồi chạy lại: mã 14 xuất hiện vì nhánh OR không còn bị ràng buộc bởi trạng thái đã ghi sổ. Đây là lỗi logic trong điều kiện, không phải do dữ liệu bị thiếu.",
    ),
  },
  "query-foundations-textbook-sort-and-distinct-v1": {
    after: p(
      "## Trace the sort keys before taking a prefix\n\nThe first key separates known amounts (0) from missing amounts (1), so both PostgreSQL and SQLite put missing values last in this query. The next key orders known amounts from largest to smallest. By itself it cannot decide which of two 720 payments comes first. The unique payment ID is the last key, fully determining the result for this fixture. [Source](" +
        pgDocs("queries-order") +
        ") · PostgreSQL 16 §7.5.\n\n" +
        sqlFence(queryTrace.sort) +
        "\n\n| Order | ID | Missing key | amount_kvnd |\n| ---: | ---: | ---: | ---: |\n| 1 | 11 | 0 | 720 |\n| 2 | 12 | 0 | 720 |\n| 3 | 16 | 0 | 500 |\n| 4 | 13 | 1 | NULL |",
      "## Tính từng khóa sắp xếp trước khi lấy các dòng đầu\n\nKhóa thứ nhất tách số tiền đã biết (0) khỏi số tiền thiếu (1). Với truy vấn này, PostgreSQL và SQLite đều đưa số tiền thiếu xuống cuối. Khóa tiếp theo xếp số tiền đã biết từ lớn đến nhỏ, nhưng không quyết định giao dịch nào đứng trước nếu cùng bằng 720. Khóa cuối là mã giao dịch duy nhất nên mỗi dòng có vị trí xác định. [Source](" +
        pgDocs("queries-order") +
        ") · PostgreSQL 16 mục 7.5.\n\n" +
        sqlFence(queryTrace.sort) +
        "\n\n| Thứ tự | Mã | Khóa thiếu | amount_kvnd |\n| ---: | ---: | ---: | ---: |\n| 1 | 11 | 0 | 720 |\n| 2 | 12 | 0 | 720 |\n| 3 | 16 | 0 | 500 |\n| 4 | 13 | 1 | NULL |",
    ),
    practice: [
      p(
        "Run the statement above. Modify it to keep the same report population and show only its first three rows, with the larger ID first for equal amounts. Run your revised statement and check the ordered IDs and the row that was left out. Do not remove a payment using DISTINCT.",
        "Chạy câu lệnh trên. Sửa câu lệnh để vẫn xét cùng tập giao dịch, chỉ hiện ba dòng đầu, và xếp mã lớn hơn trước nếu số tiền bằng nhau. Chạy lại để kiểm tra thứ tự mã và dòng không xuất hiện. Không dùng DISTINCT để loại giao dịch.",
      ),
      p(
        sqlFence(queryTrace.practice) +
          "\n\nExpected IDs: 12, 11, 16. ID 13 is still eligible, but the missing-amount key puts it after the three retained rows.",
        sqlFence(queryTrace.practice) +
          "\n\nKết quả theo thứ tự: 12, 11, 16. Mã 13 vẫn thỏa điều kiện lọc, nhưng khóa dành cho số tiền thiếu đưa nó xuống sau ba dòng được lấy.",
      ),
    ] satisfies Parameters<typeof independentPractice>[0],
  },
};
