import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { queryTrace } from "./query-depth";
import { pgDocs, sqlBook, sqlFence } from "./model";

type Pair = ReturnType<typeof p>;
type Trace = {
  title: Pair;
  chapter: Pair;
  source: string;
  theory: Pair;
  query: string;
  expected: readonly (string | number)[];
  output: Pair;
  task: Pair;
  solution: string;
  answer: Pair;
  changed: readonly (string | number)[];
  postgresOnly?: true;
};

const one = (data: string, query: string) => "WITH " + data + "\n" + query;
const t = p;
const queryNotes: Trace = {
  title: t(
    "Queries, row meaning and deterministic results",
    "Truy vấn, ý nghĩa mỗi dòng và thứ tự kết quả",
  ),
  chapter: t(
    "Practical SQL 2e, Chapter 3: SELECT, filtering and sorting. The publisher provides the chapter as a sample PDF.",
    "Practical SQL ấn bản 2, chương 3: SELECT, lọc và sắp xếp. Nhà xuất bản cung cấp bản đọc thử PDF.",
  ),
  source: sqlBook.chapter3,
  theory: t(
    "Define what each result row represents before choosing the selected columns. A where clause changes the population; a select list changes what is visible about those rows. A sort adds no rows and drops none, but determines which qualify when you subsequently keep a prefix. In this ledger the first sort key separates missing amounts, the second ranks known amounts and the final key breaks ties using the unique payment ID.",
    "Xác định một dòng kết quả đại diện cho gì trước khi chọn cột. WHERE đổi tập dòng; SELECT đổi thông tin hiện ra trên các dòng được giữ. Sắp xếp không thêm hay bớt dòng, nhưng quyết định dòng nào đứng đầu khi giới hạn kết quả. Trong sổ này, khóa đầu tách số tiền thiếu, khóa hai xếp số đã biết và khóa cuối phân biệt các giao dịch bằng nhau theo mã duy nhất.",
  ),
  query: queryTrace.sort,
  expected: [11, 12, 16, 13],
  output: t(
    "Payment IDs: 11, 12, 16, 13. IDs 11 and 12 remain distinct despite the equal amount. The missing amount is sorted last by an explicit key.",
    "Mã giao dịch: 11, 12, 16, 13. Mã 11 và 12 vẫn tách riêng dù cùng số tiền. Khóa sắp xếp dành riêng đưa số tiền thiếu xuống cuối.",
  ),
  task: t(
    "Keep only the first three rows, with a larger ID first when amounts tie. Run the edited query and record the order and which eligible row was omitted.",
    "Chỉ giữ ba dòng đầu, với mã lớn hơn xếp trước khi hai số tiền bằng nhau. Chạy câu đã sửa, ghi thứ tự và mã nào đủ điều kiện lọc nhưng không được lấy.",
  ),
  solution: queryTrace.practice,
  changed: [12, 11, 16],
  answer: t(
    "The ordered IDs are 12, 11, 16. ID 13 passes the filter but is fourth after sorting, so LIMIT excludes it from the displayed result.",
    "Thứ tự mã là 12, 11, 16. Mã 13 thỏa điều kiện lọc nhưng đứng thứ tư, nên LIMIT không hiện mã đó.",
  ),
};

const importData =
  "staging(row_id, branch_code, amount_text) AS (\n  VALUES (1, '001', '20.50'), (2, '002', ''),\n         (3, '', '0.00'), (4, '003', 'N/A')\n)";
const importRules = `SELECT CASE
  WHEN branch_code = '' THEN 'reject: missing branch'
  WHEN amount_text = '' THEN 'review: missing amount'
  WHEN amount_text !~ '^[0-9]+([.][0-9]{1,2})?$' THEN 'reject: format'
  WHEN amount_text::numeric >= 10000000000 THEN 'reject: range'
  ELSE 'accept'
END AS verdict
FROM staging ORDER BY row_id;`;
const joinData =
  "offices(region, branch) AS (VALUES ('N','A'), ('S','A'), ('S','B')),\npayments(region, branch, status, amount) AS (\n  VALUES ('N','A','posted',40), ('S','A','posted',60), ('S','B','pending',90)\n)";
const joinQuery = `SELECT o.region || '-' || o.branch || ':' ||
       COALESCE(CAST(SUM(p.amount) AS text), 'none') AS evidence
FROM offices o
LEFT JOIN payments p
  ON p.region = o.region AND p.branch = o.branch AND p.status = 'posted'
GROUP BY o.region, o.branch
ORDER BY o.region, o.branch;`;
const aggData =
  "payments(branch, amount) AS (\n  VALUES ('A',0), ('A',NULL), ('A',40), ('B',NULL)\n)";
const aggQuery = `SELECT branch || ':' || COUNT(*) || ':' || COUNT(amount) || ':' ||
       COALESCE(CAST(SUM(amount) AS text), 'unknown') AS evidence
FROM payments
GROUP BY branch
ORDER BY branch;`;
const periodData =
  "payments(id, posted_at) AS (\n  VALUES (1, TIMESTAMPTZ '2026-01-31 16:59:59+00'),\n         (2, TIMESTAMPTZ '2026-01-31 17:00:00+00'),\n         (3, TIMESTAMPTZ '2026-02-28 16:59:59+00'),\n         (4, TIMESTAMPTZ '2026-02-28 17:00:00+00')\n)";
const feb = `SELECT id FROM payments
WHERE posted_at >= TIMESTAMP '2026-02-01 00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh'
  AND posted_at <  TIMESTAMP '2026-03-01 00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh'
ORDER BY id;`;
const windowData =
  "payments(id, branch, amount, flagged) AS (\n  VALUES (11,'A',50,0),(12,'A',30,1),(13,'A',20,1),(21,'B',10,1)\n)";
const windowQuery = `SELECT id || ':' || running AS evidence
FROM (
  SELECT id, flagged, SUM(amount) OVER (
    PARTITION BY branch ORDER BY id ROWS UNBOUNDED PRECEDING
  ) AS running
  FROM payments
) totals
WHERE flagged = 1
ORDER BY id;`;
const viewData =
  "payments(id, region, status) AS (\n  VALUES (1,'N','posted'),(2,'S','pending'),(3,'S','posted')\n)";
const compare = `SELECT id FROM payments WHERE region = 'S' AND status = 'posted'
EXCEPT
SELECT id FROM payments WHERE region = 'S';`;
const recur = `SELECT id FROM payments WHERE region = 'S'
EXCEPT
SELECT id FROM payments WHERE region = 'S' AND status = 'posted';`;
const reconcileData =
  "ledger(branch, amount) AS (VALUES ('A',100), ('B',50)),\nstatement(branch, amount) AS (VALUES ('A',90), ('C',20)),\nkeys AS (SELECT branch FROM ledger UNION SELECT branch FROM statement)";
const reconcile = `SELECT k.branch || ':' || CASE
  WHEN l.branch IS NULL THEN 'statement only'
  WHEN s.branch IS NULL THEN 'ledger only'
  ELSE CAST(l.amount - s.amount AS text)
END AS evidence
FROM keys k
LEFT JOIN ledger l ON l.branch = k.branch
LEFT JOIN statement s ON s.branch = k.branch
ORDER BY k.branch;`;

export const sqlSectionWorkshops = {
  "query-foundations": queryNotes,
  "types-and-import": {
    title: t("Types, NULL and import", "Kiểu dữ liệu, NULL và nhập dữ liệu"),
    chapter: t(
      "Practical SQL 2e, Chapters 4–5. PostgreSQL 16: COPY and text input rules.",
      "Practical SQL ấn bản 2, chương 4–5. PostgreSQL 16: COPY và quy tắc nhập văn bản.",
    ),
    source: pgDocs("sql-copy"),
    postgresOnly: true,
    theory: t(
      "Keep source fields as text in a staging table so that codes such as 001 do not lose leading zeros and invalid records remain auditable. Transform into an exact numeric field only after classification. An empty string needs its own rule: it is not a recorded zero. In this example the targets allow at most two fractional digits and the nonnegative range of numeric(12,2); the amount format and upper bound are checked separately.",
      "Giữ trường nguồn ở dạng văn bản trong bảng tạm để mã 001 không mất số 0 đầu và dòng lỗi vẫn truy được. Chỉ chuyển sang kiểu số chính xác sau khi phân loại. Chuỗi rỗng cần quy tắc riêng, không phải số 0 đã ghi nhận. Ví dụ này cho tối đa hai chữ số thập phân và phạm vi không âm của numeric(12,2); định dạng và cận trên được kiểm riêng.",
    ),
    query: one(importData, importRules),
    expected: [
      "accept",
      "review: missing amount",
      "reject: missing branch",
      "reject: format",
    ],
    output: t(
      "The first row is accepted. The second has an absent amount, the third lacks a branch even though it records zero, and the fourth has invalid amount text. The raw values remain unchanged.",
      "Dòng 1 được nhận; dòng 2 thiếu tiền; dòng 3 thiếu mã dù số tiền bằng 0; dòng 4 sai định dạng tiền. Dữ liệu thô vẫn nguyên vẹn.",
    ),
    task: t(
      "Replace the last amount with 10000000000.00. Run the classifier again and explain which gate changes that row's result.",
      "Đổi số tiền dòng cuối thành 10000000000.00. Chạy bộ phân loại rồi giải thích bước kiểm nào làm đổi kết quả.",
    ),
    solution: one(importData.replace("'N/A'", "'10000000000.00'"), importRules),
    answer: t(
      "The format passes but the field can store only ten digits before the decimal point. Row 4 is rejected for range; the other three verdicts stay unchanged.",
      "Định dạng đúng nhưng trường chỉ chứa tối đa mười chữ số trước dấu thập phân. Dòng 4 bị loại do vượt miền; ba kết quả kia giữ nguyên.",
    ),
    changed: [
      "accept",
      "review: missing amount",
      "reject: missing branch",
      "reject: range",
    ],
  },
  "keys-and-joins": {
    title: t("Keys, joins and constraints", "Khóa, phép nối và ràng buộc"),
    chapter: t(
      "Practical SQL 2e, Chapters 7–8. PostgreSQL 16: joins between tables.",
      "Practical SQL ấn bản 2, chương 7–8. PostgreSQL 16: nối bảng.",
    ),
    source: pgDocs("tutorial-join"),
    theory: t(
      "A join encodes which observations belong together. If branch A exists in two regions, branch alone is not a complete key. The left side defines the offices that must appear, including those with no eligible payment. A status test in ON limits which payments can match; in WHERE it can remove the unmatched office after the join. These are different populations, not two equivalent ways of writing the report.",
      "Phép nối xác định quan sát nào thuộc cùng một đối tượng. Nếu hai vùng cùng có chi nhánh A, mã chi nhánh riêng lẻ không phải khóa đầy đủ. Bảng trái xác định các chi nhánh phải hiện, kể cả không có giao dịch hợp lệ. Kiểm trạng thái trong ON giới hạn giao dịch có thể nối; chuyển xuống WHERE có thể bỏ cả chi nhánh không khớp. Hai cách cho hai phạm vi báo cáo khác nhau.",
    ),
    query: one(joinData, joinQuery),
    expected: ["N-A:40", "S-A:60", "S-B:none"],
    output: t(
      "N-A and S-A retain 40 and 60 respectively. S-B remains visible but has no posted amount. The string none here is a display label, not a stored zero.",
      "N-A và S-A lần lượt có 40 và 60. S-B vẫn hiện nhưng không có số tiền đã ghi sổ. Chữ none chỉ là nhãn hiển thị, không phải số 0 lưu trong dữ liệu.",
    ),
    task: t(
      "Add WHERE p.status = 'posted' after ON and remove the status condition from ON. Run it and identify which office disappeared.",
      "Thêm WHERE p.status = 'posted' sau ON và bỏ điều kiện trạng thái trong ON. Chạy và chỉ ra chi nhánh bị mất.",
    ),
    solution: one(
      joinData,
      joinQuery.replace(
        " AND p.status = 'posted'",
        "\nWHERE p.status = 'posted'",
      ),
    ),
    changed: ["N-A:40", "S-A:60"],
    answer: t(
      "S-B disappears because its pending row fails the WHERE condition. Filtering inside ON is the correct formulation when all offices must stay in scope.",
      "S-B biến mất vì dòng pending không qua WHERE. Nếu phải giữ đủ chi nhánh, đặt điều kiện lọc giao dịch ở ON.",
    ),
  },
  "aggregation-and-quality": {
    title: t("Aggregation and data quality", "Tổng hợp và chất lượng dữ liệu"),
    chapter: t(
      "Practical SQL 2e, Chapters 6, 9 and 11. PostgreSQL 16: aggregate functions.",
      "Practical SQL ấn bản 2, chương 6, 9 và 11. PostgreSQL 16: hàm tổng hợp.",
    ),
    source: pgDocs("tutorial-agg"),
    theory: t(
      "Before aggregating, write down what one output row represents and which source rows are eligible. COUNT(*) counts rows, even with unknown amounts. COUNT(amount) counts only recorded amounts, including zero. SUM ignores NULL but returns NULL for an all-unknown group, not zero. The input audit and the measure have different denominators; keep both visible.",
      "Trước khi tổng hợp, ghi rõ mỗi dòng kết quả đại diện cho gì và dòng nguồn nào được tính. COUNT(*) đếm mọi dòng, kể cả thiếu số tiền. COUNT(amount) đếm số tiền đã ghi nhận, gồm cả 0. SUM bỏ qua NULL nhưng trả NULL nếu cả nhóm đều thiếu, không trả 0. Kiểm tra nguồn và đo đại lượng có mẫu số khác nhau; nên giữ cả hai.",
    ),
    query: one(aggData, aggQuery),
    expected: ["A:3:2:40", "B:1:0:unknown"],
    output: t(
      "The compact output encodes branch, rows, known amounts and sum. A has three rows and two known amounts totaling 40. B has a row but no known amount, so its sum is unknown.",
      "Kết quả ghi lần lượt chi nhánh, số dòng, số dòng biết tiền và tổng. A có ba dòng, hai dòng biết tiền với tổng 40. B có một dòng nhưng chưa biết tiền nên tổng chưa xác định.",
    ),
    task: t(
      "Set B's amount to a confirmed zero, rerun, and explain exactly which reported numbers change.",
      "Xác nhận số tiền ở B là 0, sửa dữ liệu rồi chạy lại. Giải thích chính xác số nào đổi.",
    ),
    solution: one(aggData.replace("('B',NULL)", "('B',0)"), aggQuery),
    changed: ["A:3:2:40", "B:1:1:0"],
    answer: t(
      "B still has one row. Known amount count rises from 0 to 1, and the sum changes from unknown to 0. The new evidence did not add a transaction.",
      "B vẫn có một dòng. Số dòng biết tiền tăng từ 0 lên 1; tổng đổi từ chưa biết thành 0. Việc bổ sung thông tin không tạo giao dịch mới.",
    ),
  },
  "reporting-periods": {
    title: t("Reporting periods and time zones", "Kỳ báo cáo và múi giờ"),
    chapter: t(
      "Practical SQL 2e, Chapter 12. PostgreSQL 16: date/time types.",
      "Practical SQL ấn bản 2, chương 12. PostgreSQL 16: kiểu ngày và giờ.",
    ),
    source: pgDocs("datatype-datetime"),
    postgresOnly: true,
    theory: t(
      "A timestamp with a zone represents an instant. A reporting month belongs to a particular local calendar. Convert the local start of this month and next month to instants before comparing them with the stored posting time. Use the half-open interval [start, next start): a record at the next boundary belongs to the next month, and fractional seconds are not lost.",
      "Thời điểm có múi giờ biểu diễn một mốc trên trục thời gian. Tháng báo cáo thuộc lịch tại một nơi. Đổi đầu tháng này và đầu tháng sau ở múi giờ báo cáo thành các mốc thời gian rồi so với thời điểm ghi sổ. Dùng khoảng nửa kín [đầu kỳ, đầu kỳ sau): dòng đúng mốc sau vào tháng sau và không bị bỏ phần lẻ của giây.",
    ),
    query: one(periodData, feb),
    expected: [2, 3],
    output: t(
      "IDs 2 and 3 belong to February in Ho Chi Minh City. The next month starts at 17:00 UTC on 28 February, excluding ID 4.",
      "Mã 2 và 3 thuộc tháng 2 tại TP. Hồ Chí Minh. Tháng sau bắt đầu lúc 17:00 UTC ngày 28/2 nên không lấy mã 4.",
    ),
    task: t(
      "Change only the zone to UTC. Run it again and explain which rows move in or out.",
      "Chỉ đổi múi giờ thành UTC. Chạy lại và giải thích mã nào vào hoặc ra khỏi kỳ.",
    ),
    solution: one(periodData, feb.replaceAll("Asia/Ho_Chi_Minh", "UTC")),
    changed: [3, 4],
    answer: t(
      "The UTC February contains IDs 3 and 4. ID 2 is still in January in UTC; ID 4 is not yet in March in UTC. No source timestamp was changed.",
      "Tháng 2 theo UTC gồm mã 3 và 4. Mã 2 vẫn nằm trong tháng 1 theo UTC; mã 4 chưa qua tháng 3 theo UTC. Không sửa thời điểm nào trong dữ liệu nguồn.",
    ),
  },
  "subqueries-and-windows": {
    title: t(
      "Subqueries, CTEs and window functions",
      "Truy vấn con, CTE và hàm cửa sổ",
    ),
    chapter: t(
      "Practical SQL 2e, Chapters 12–13. PostgreSQL 16: window function tutorial.",
      "Practical SQL ấn bản 2, chương 12–13. PostgreSQL 16: hướng dẫn hàm cửa sổ.",
    ),
    source: pgDocs("tutorial-window"),
    theory: t(
      "A grouped result collapses all related rows to one per key; a window attaches a statistic to existing rows. Decide the population feeding the window, its partition, order and frame. Here the question concerns running amounts across all payments, followed by display of only flagged entries. Filtering before the window changes its denominator and removes earlier payments from the running sum.",
      "GROUP BY gộp các dòng thành một dòng mỗi nhóm; hàm cửa sổ gắn thống kê lên từng dòng gốc. Hãy xác định tập dòng đưa vào cửa sổ, nhóm, thứ tự và khung. Ở đây cần chạy tổng trên mọi giao dịch rồi chỉ hiện dòng được đánh dấu. Lọc trước cửa sổ sẽ đổi tập tính và bỏ các giao dịch trước đó khỏi tổng.",
    ),
    query: one(windowData, windowQuery),
    expected: ["12:80", "13:100", "21:10"],
    output: t(
      "IDs 12 and 13 carry cumulative amounts 80 and 100, which include unflagged ID 11. Branch B starts its own partition at 10.",
      "Mã 12 và 13 có tổng cộng dồn 80 và 100, gồm cả mã 11 không được đánh dấu. Nhóm B bắt đầu riêng với 10.",
    ),
    task: t(
      "Move the flagged test inside the subquery before the window is evaluated. Compare totals and explain which report would answer the intended question.",
      "Chuyển điều kiện flagged vào truy vấn con trước khi hàm cửa sổ tính tổng. So các kết quả và nêu câu nào trả lời đúng yêu cầu.",
    ),
    solution: one(
      windowData,
      windowQuery
        .replace("  FROM payments", "  FROM payments WHERE flagged = 1")
        .replace("\nWHERE flagged = 1", ""),
    ),
    changed: ["12:30", "13:50", "21:10"],
    answer: t(
      "The early filter produces 30 and 50 for branch A. Those are flagged-only running amounts, not the all-payment amounts requested. Keep the filter outside for the stated report.",
      "Lọc sớm cho tổng 30 và 50 ở A. Đó là tổng chỉ trên dòng được đánh dấu, không phải trên mọi giao dịch. Giữ điều kiện ở ngoài cho báo cáo đã nêu.",
    ),
  },
  "views-and-query-plans": {
    title: t(
      "Reusable reports and query plans",
      "Báo cáo dùng lại và kế hoạch truy vấn",
    ),
    chapter: t(
      "Practical SQL 2e, Chapters 8, 17 and 19. PostgreSQL 16: EXPLAIN.",
      "Practical SQL ấn bản 2, chương 8, 17 và 19. PostgreSQL 16: EXPLAIN.",
    ),
    source: pgDocs("using-explain"),
    theory: t(
      "A view packages a query contract. A faster version is useful only if it returns the same report under the stated assumptions. Start with correctness checks before comparing plans. EXCEPT in one direction finds only missing values from the other result; run both directions. Here payment IDs are unique, so set equality suffices. For duplicate-sensitive output on PostgreSQL, compare multiplicities too, for example with EXCEPT ALL.",
      "Khung nhìn đóng gói định nghĩa truy vấn. Câu lệnh nhanh hơn chỉ có ích nếu vẫn cho đúng báo cáo. Hãy kiểm tính tương đương trước khi so kế hoạch chạy. EXCEPT theo một chiều chỉ tìm phần tử vắng ở bên kia; phải chạy cả hai chiều. Mã giao dịch ở đây duy nhất, nên so tập hợp là đủ. Nếu kết quả có dòng lặp mang ý nghĩa, cần so số lần xuất hiện, chẳng hạn dùng EXCEPT ALL trong PostgreSQL.",
    ),
    query: one(viewData, compare),
    expected: [],
    output: t(
      "This produces no rows. It shows every required ID is present in the broader candidate, not that the candidate is correct.",
      "Không có dòng nào. Điều này chỉ cho thấy bản ứng viên chứa đủ các mã bắt buộc, chưa chứng minh kết quả ứng viên đúng.",
    ),
    task: t(
      "Reverse the two sides and execute the difference. Identify the extra ID and the missing constraint in the candidate.",
      "Đảo hai vế rồi chạy phép hiệu. Chỉ ra mã thừa và điều kiện bị thiếu trong truy vấn ứng viên.",
    ),
    solution: one(viewData, recur),
    changed: [2],
    answer: t(
      "Candidate minus reference gives ID 2, a pending payment. The candidate omitted the status filter. Restore correctness before comparing plans or elapsed time.",
      "Hiệu ứng viên trừ truy vấn chuẩn còn mã 2, đang pending. Truy vấn ứng viên thiếu điều kiện trạng thái. Sửa đúng rồi mới so kế hoạch hoặc thời gian chạy.",
    ),
  },
  reconciliation: {
    title: t("Settlement reconciliation", "Đối soát thanh toán"),
    chapter: t(
      "Practical SQL 2e, Chapter 20 for evidence handoff; apply join and query techniques from Chapters 7 and 13.",
      "Practical SQL ấn bản 2, chương 20 về bàn giao bằng chứng; vận dụng nối bảng ở chương 7 và truy vấn ở chương 13.",
    ),
    source: pgDocs("queries-table-expressions"),
    theory: t(
      "Reconciliation compares two populations under a shared key, date policy and units. Confirm uniqueness or aggregate each side to the comparison grain before joining. Start with an inventory of keys from both inputs so one-sided amounts survive. Classify an absent record separately from a present zero amount. A signed difference has meaning only when both sides are present and measured comparably. This small fictional batch has one row per branch, not the full key required by the assessed project.",
      "Đối soát so hai tập dữ liệu theo cùng khóa, cách xác định kỳ và đơn vị. Kiểm tính duy nhất hoặc gộp từng bên đúng cấp trước khi nối. Bắt đầu bằng danh sách khóa từ cả hai bên để giữ các khoản chỉ có ở một nguồn. Phân biệt thiếu bản ghi với có bản ghi bằng 0. Chênh lệch có dấu chỉ có ý nghĩa nếu hai bên đều có dữ liệu và đo theo cùng cách. Lô giả định này có một dòng mỗi chi nhánh, không phải khóa đầy đủ của bài tổng hợp tính điểm.",
    ),
    query: one(reconcileData, reconcile),
    expected: ["A:10", "B:ledger only", "C:statement only"],
    output: t(
      "A differs by 10. B exists only in the ledger; C only on the statement. Neither one-sided item is a verified numeric difference.",
      "A lệch 10. B chỉ có ở sổ, C chỉ có ở sao kê. Hai khoản chỉ có một bên chưa phải chênh lệch số đã xác nhận.",
    ),
    task: t(
      "Add B with an explicit zero to the statement. Rerun the query and explain why B is no longer a missing record.",
      "Thêm B với số tiền 0 đã ghi nhận vào sao kê. Chạy lại truy vấn và giải thích vì sao B không còn là khoản thiếu bản ghi.",
    ),
    solution: one(
      reconcileData.replace(
        "('A',90), ('C',20)",
        "('A',90), ('B',0), ('C',20)",
      ),
      reconcile,
    ),
    changed: ["A:10", "B:50", "C:statement only"],
    answer: t(
      "B now exists in both files and its difference is 50 − 0 = 50. C remains one-sided. The test changes the classification only where the input changed.",
      "B nay có mặt ở cả hai tệp, lệch 50 − 0 = 50. C vẫn chỉ có ở một bên. Phép thử chỉ đổi phân loại ở khóa có dữ liệu thay đổi.",
    ),
  },
} satisfies Record<string, Trace>;

export type SqlSectionWorkshop = keyof typeof sqlSectionWorkshops;
export const sqlWorkshopPdf = (key: SqlSectionWorkshop, lang: 0 | 1) =>
  "/course-materials/further-reading/sql-study-" +
  key +
  "-" +
  (lang ? "vi" : "en") +
  ".pdf";

export function sqlWorkshopBody(item: Trace, lang: 0 | 1) {
  const outputTable = item.expected.length
    ? [
        lang
          ? "| Dòng trả về | Giá trị kiểm tra |"
          : "| Result row | Value to verify |",
        "| ---: | --- |",
        ...item.expected.map((value, i) => `| ${i + 1} | \`${value}\` |`),
      ].join("\n")
    : null;
  return [
    lang ? "## Khái niệm và cách kiểm tra" : "## Concept and reasoning",
    item.theory[lang],
    lang ? "## Ví dụ có thể chạy" : "## Runnable worked example",
    item.postgresOnly
      ? lang
        ? "Chạy toàn bộ câu lệnh trong PostgreSQL; ví dụ dùng cú pháp riêng của hệ này."
        : "Run the whole statement in PostgreSQL; it uses PostgreSQL-specific syntax."
      : lang
        ? "Chạy toàn bộ câu lệnh trong PostgreSQL hoặc SQLite. Dữ liệu giả lập nằm ngay trong câu lệnh."
        : "Run the whole statement in PostgreSQL or SQLite. The synthetic fixture is inside the statement.",
    sqlFence(item.query),
    outputTable,
    item.output[lang],
    independentPractice(
      [
        item.task,
        t(
          sqlFence(item.solution) + "\n\n" + item.answer[0],
          sqlFence(item.solution) + "\n\n" + item.answer[1],
        ),
      ],
      lang,
    ),
    lang ? "## Phần đọc đối chiếu" : "## Reading by section",
    `${item.chapter[lang]} [Source](${item.source})`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
