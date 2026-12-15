import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";
import { sqlFence, sqlMaterials } from "./model";

type Pair = ReturnType<typeof p>;
type Expected = readonly (string | number | null)[][];
type Trace = readonly [purpose: Pair, data: string, task: Pair, starter: string, initial: Expected, solution: string, expected: Expected, interpretation: Pair];
const c = (...item: Trace) => item;
const payments = "p(id, branch, status, amount) AS (VALUES (1,'A','posted',0),(2,'A','posted',40),(3,'A','posted',NULL),(4,'B','pending',90),(5,'B','posted',40))";
const offices = "o(region, branch) AS (VALUES ('N','A'),('S','A'),('S','B')), p(id,region,branch,amount) AS (VALUES (11,'N','A',40),(21,'S','A',60),(22,'S','A',NULL))";
const clock = "p(id, posted) AS (VALUES (1,TIMESTAMPTZ '2026-01-31 16:59:59+00'),(2,TIMESTAMPTZ '2026-01-31 17:00:00+00'),(3,TIMESTAMPTZ '2026-02-28 17:00:00+00'),(4,NULL))";
const entries = "p(id, account, day_no, amount, flagged) AS (VALUES (11,'A',1,40,false),(12,'A',1,10,true),(13,'A',2,NULL,true),(21,'B',1,7,true))";
const report = "l(k, amount) AS (VALUES ('A',50),('B',30)), s(k, amount) AS (VALUES ('A',50),('C',30)), keys AS (SELECT k FROM l UNION SELECT k FROM s)";
const tagged = "p(id, account) AS (VALUES (1,'A'),(2,'B'),(3,'C')), f(account) AS (VALUES ('A'),('A'),(NULL))";
const events = "e(id, branch, amount) AS (VALUES (1,'N',40),(2,'S',30),(3,'S',-10),(4,'S',NULL))";

export const sqlAuditCases = {
  "query-foundations/textbook-select-and-grain-v1": c(
    p("Keep the transaction identifier in the projection so that equal amounts are still traceable to separate source rows.", "Giữ mã giao dịch trong danh sách cột để còn đối chiếu được các dòng nguồn có cùng số tiền."),
    payments,
    p("Run the query, then return only known, positive amounts while keeping each transaction separate. Which IDs share an amount?", "Chạy truy vấn, rồi chỉ giữ các dòng đã biết số tiền và có số tiền dương; vẫn giữ riêng từng giao dịch. Hai mã nào có cùng số tiền?"),
    "SELECT id, amount FROM p WHERE status = 'posted' ORDER BY id;", [[1,0],[2,40],[3,null],[5,40]],
    "SELECT id, amount FROM p WHERE status = 'posted' AND amount > 0 ORDER BY id;", [[2,40],[5,40]],
    p("IDs 2 and 5 both have 40. Neither a zero amount nor an unknown amount meets `amount > 0`.", "Mã 2 và 5 đều có số tiền 40. Số không và số tiền chưa biết đều không qua điều kiện `amount > 0`."),
  ),
  "query-foundations/textbook-where-and-missing-values-v1": c(
    p("An unknown comparison does not pass WHERE. State the two eligibility paths explicitly and apply status to both.", "Kết quả so sánh chưa xác định không qua WHERE. Nêu rõ hai trường hợp lấy dòng và áp dụng điều kiện trạng thái cho cả hai."),
    payments,
    p("Amend the query to include unknown amounts while still excluding entries that are not posted.", "Sửa truy vấn để lấy cả dòng chưa có số tiền nhưng vẫn loại các giao dịch chưa ghi sổ."),
    "SELECT id FROM p WHERE status = 'posted' AND amount >= 40 ORDER BY id;", [[2],[5]],
    "SELECT id FROM p WHERE status = 'posted' AND (amount >= 40 OR amount IS NULL) ORDER BY id;", [[2],[3],[5]],
    p("ID 3 enters through IS NULL. ID 4 meets the amount condition but not the status condition.", "Mã 3 được giữ nhờ IS NULL. Mã 4 đủ điều kiện về số tiền nhưng sai trạng thái."),
  ),
  "query-foundations/textbook-sort-and-distinct-v1": c(
    p("Filter the eligible population before sorting, then include a unique key before taking the first N rows. This second fixture tests which row survives a tied cutoff.", "Lọc tập dòng đủ điều kiện rồi sắp xếp; thêm khóa duy nhất trước khi lấy N dòng đầu. Mẫu thứ hai kiểm tra dòng nào được giữ khi đồng hạng đúng tại ngưỡng."),
    payments,
    p("Keep the same posted and known population, but take only one row and prefer the larger payment ID when amounts tie.", "Vẫn xét các giao dịch đã ghi sổ có số tiền, nhưng chỉ lấy một dòng và ưu tiên mã lớn hơn khi cùng số tiền."),
    "SELECT id,amount FROM p WHERE status='posted' AND amount IS NOT NULL ORDER BY amount DESC,id LIMIT 2;", [[2,40],[5,40]],
    "SELECT id,amount FROM p WHERE status='posted' AND amount IS NOT NULL ORDER BY amount DESC,id DESC LIMIT 1;", [[5,40]],
    p("ID 5 wins the tie with ID 2. The change in row membership is deliberate, not a duplicate-removal operation.", "Mã 5 đứng trước mã 2 khi cùng số tiền. Thay đổi dòng được lấy là chủ ý, không phải do loại trùng."),
  ),
  "types-and-import/textbook-identifiers-and-exact-amounts-v1": c(
    p("Preserve a code as text even when it contains only digits. Store amounts as exact numeric values after their format is validated.", "Giữ mã dưới dạng văn bản kể cả khi mã chỉ có chữ số. Lưu số tiền bằng kiểu số chính xác sau khi đã kiểm tra định dạng."),
    "s(code, amount_text) AS (VALUES ('001','2.10'),('1','0.20'))",
    p("Return the codes as text and the amounts as NUMERIC(6,2). Explain why the codes must not be merged.", "Trả mã ở dạng văn bản và số tiền kiểu NUMERIC(6,2). Giải thích vì sao không được gộp hai mã."),
    "SELECT code, amount_text FROM s ORDER BY code;", [["001","2.10"],["1","0.20"]],
    "SELECT code, CAST(amount_text AS numeric(6,2)) AS amount FROM s ORDER BY code;", [["001","2.10"],["1","0.20"]],
    p("The result preserves two decimal places without changing either code. Converting both codes to integers would erase their distinct identities.", "Kết quả giữ hai chữ số thập phân mà không đổi mã. Nếu đổi cả hai mã sang số nguyên thì mất cách phân biệt chúng."),
  ),
  "types-and-import/textbook-staging-and-csv-v1": c(
    p("This fixture shows the text cells after a correctly configured CSV read. A delimiter inside a quoted field never creates a new column. SQL NULL and an empty string are kept separate for validation.", "Dữ liệu mẫu là các ô sau khi CSV được đọc đúng. Dấu phân cách nằm trong một trường có ngoặc kép không tạo cột mới. Giữ riêng SQL NULL và chuỗi rỗng để kiểm tra."),
    "s(id, memo, amount_text) AS (VALUES (1,'fee, gross','0'),(2,'', ''),(3,'late',NULL))",
    p("Add a classification for missing, blank and present amounts. Do not replace the original source cells.", "Thêm cột phân loại số tiền thành NULL, chuỗi rỗng và có dữ liệu. Không thay giá trị ô nguồn."),
    "SELECT id, memo, amount_text FROM s ORDER BY id;", [[1,"fee, gross","0"],[2,"",""],[3,"late",null]],
    "SELECT id, CASE WHEN amount_text IS NULL THEN 'missing' WHEN amount_text = '' THEN 'blank' ELSE 'present' END FROM s ORDER BY id;", [[1,"present"],[2,"blank"],[3,"missing"]],
    p("ID 1 has one memo cell and a present zero. Inspect the original CSV and COPY options if blank and NULL collapse unexpectedly.", "Mã 1 có một ô ghi chú và số tiền 0 có ghi nhận. Nếu chuỗi rỗng và NULL bị gộp ngoài dự kiến, kiểm tra CSV gốc và các tùy chọn COPY."),
  ),
  "types-and-import/textbook-validation-and-reconciliation-v1": c(
    p("Validate the whole amount before casting. The example accepts nonnegative text with up to two fractional digits, then totals accepted rows separately from review and rejection.", "Kiểm tra toàn bộ số tiền trước khi ép kiểu. Ví dụ nhận chuỗi số không âm có tối đa hai chữ số thập phân, rồi tính riêng các dòng hợp lệ, cần rà soát và bị loại."),
    "s(id, a) AS (VALUES (1,'20.50'),(2,'bad'),(3,NULL),(4,'0.00'))",
    p("Count all source rows, accepted amounts and missing amounts in one result. Use PostgreSQL for the regular expression.", "Trả một dòng gồm tổng số dòng nguồn, số giá trị hợp lệ và số giá trị thiếu. Dùng PostgreSQL để chạy biểu thức chính quy."),
    "SELECT id, CASE WHEN a ~ '^[0-9]+([.][0-9]{1,2})?$' THEN a::numeric END FROM s ORDER BY id;", [[1,"20.50"],[2,null],[3,null],[4,"0.00"]],
    "SELECT count(*), count(*) FILTER (WHERE a ~ '^[0-9]+([.][0-9]{1,2})?$'), count(*) FILTER (WHERE a IS NULL) FROM s;", [[4,2,1]],
    p("There are two accepted amounts, one missing, and one nonmissing rejection. Zero is accepted.", "Có hai số tiền hợp lệ, một dòng thiếu và một dòng có dữ liệu nhưng không hợp lệ. Số 0 vẫn hợp lệ."),
  ),
  "keys-and-joins/textbook-relationships-and-grain-v1": c(
    p("One row in the joined result represents one eligible pair. Branch codes repeat across regions, so a branch-only join gives false pairs.", "Mỗi dòng sau phép nối là một cặp thỏa điều kiện. Mã chi nhánh có thể lặp giữa các vùng; chỉ nối theo chi nhánh sẽ sinh cặp sai."),
    offices,
    p("Fix the join so each payment pairs with its office only. Compare the number of eligible pairs before and after.", "Sửa để mỗi giao dịch chỉ ghép đúng chi nhánh của nó. So số cặp trước và sau khi sửa."),
    "SELECT o.region, p.id FROM o JOIN p ON o.branch = p.branch ORDER BY o.region, p.id;", [["N",11],["N",21],["N",22],["S",11],["S",21],["S",22]],
    "SELECT o.region, p.id FROM o JOIN p ON o.branch = p.branch AND o.region = p.region ORDER BY o.region, p.id;", [["N",11],["S",21],["S",22]],
    p("All three payments remain. Only the three spurious cross-region matches disappear.", "Vẫn có đủ ba giao dịch. Chỉ mất ba cặp ghép nhầm vùng."),
  ),
  "keys-and-joins/textbook-preserving-unmatched-branches-v1": c(
    p("LEFT JOIN preserves a branch without payments as one placeholder. Check an ID on the payment side to distinguish that placeholder from a real payment with a missing amount.", "LEFT JOIN giữ chi nhánh không có giao dịch dưới dạng một dòng bù. Kiểm tra mã ở phía giao dịch để phân biệt dòng bù với giao dịch thật chưa ghi số tiền."),
    offices,
    p("Group by the full office key and return both the payment count and the known-amount count.", "Gom theo đủ cột khóa của chi nhánh và trả hai số đếm: số giao dịch và số giao dịch có số tiền."),
    "SELECT o.region,o.branch,p.id,p.amount FROM o LEFT JOIN p USING(region,branch) ORDER BY o.region,o.branch,p.id;", [["N","A",11,40],["S","A",21,60],["S","A",22,null],["S","B",null,null]],
    "SELECT o.region,o.branch,count(p.id),count(p.amount) FROM o LEFT JOIN p USING(region,branch) GROUP BY o.region,o.branch ORDER BY o.region,o.branch;", [["N","A",1,1],["S","A",2,1],["S","B",0,0]],
    p("South A has two real payments but only one known amount. South B remains visible with two counts of zero.", "Chi nhánh A miền Nam có hai giao dịch thật nhưng chỉ một giao dịch có số tiền. Chi nhánh B miền Nam vẫn xuất hiện với cả hai số đếm bằng 0."),
  ),
  "keys-and-joins/textbook-constraints-and-integrity-v1": c(
    p("A nonnegative CHECK and NOT NULL answer different questions. Trace the predicate first; a CHECK rejects false but does not reject unknown.", "CHECK không âm và NOT NULL kiểm tra hai điều khác nhau. Xem trạng thái điều kiện trước: CHECK từ chối sai nhưng không từ chối chưa xác định."),
    "s(id, amount) AS (VALUES (1,-4),(2,0),(3,NULL))",
    p("Change the trace to show which rows pass a rule imposing both nonnegative and known amounts.", "Sửa truy vấn để thấy dòng nào qua quy tắc yêu cầu vừa không âm vừa có số tiền."),
    "SELECT id, CASE WHEN amount >= 0 THEN 'true' WHEN amount < 0 THEN 'false' ELSE 'unknown' END FROM s ORDER BY id;", [[1,"false"],[2,"true"],[3,"unknown"]],
    "SELECT id FROM s WHERE amount IS NOT NULL AND amount >= 0 ORDER BY id;", [[2]],
    p("Only recorded zero meets both. In a real table, declare CHECK and NOT NULL explicitly; the workshop tests the actual constraints.", "Chỉ dòng có số tiền bằng 0 đạt cả hai điều kiện. Trên bảng thật, khai báo riêng CHECK và NOT NULL; buổi thực hành kiểm thử ràng buộc thật."),
  ),
  "aggregation-and-quality/textbook-group-grain-and-filters-v1": c(
    p("WHERE chooses input records. HAVING chooses output groups after the aggregate is known. Moving a condition from one stage to the other changes the question.", "WHERE chọn dòng đầu vào. HAVING chọn nhóm sau khi đã tính chỉ tiêu tổng hợp. Đưa điều kiện từ chỗ này sang chỗ kia sẽ đổi câu hỏi."),
    payments,
    p("Keep only branch groups with at least two posted entries. A posted entry with unknown amount is still an entry.", "Chỉ giữ chi nhánh có ít nhất hai giao dịch đã ghi sổ. Giao dịch đã ghi sổ dù thiếu số tiền vẫn được đếm."),
    "SELECT branch,count(*) FROM p WHERE status='posted' GROUP BY branch ORDER BY branch;", [["A",3],["B",1]],
    "SELECT branch,count(*) FROM p WHERE status='posted' GROUP BY branch HAVING count(*) >= 2 ORDER BY branch;", [["A",3]],
    p("A survives with three rows, including a zero and an unknown amount. Filtering `amount IS NOT NULL` first would answer a different question.", "A còn ba dòng, gồm một dòng bằng 0 và một dòng thiếu số tiền. Lọc `amount IS NOT NULL` trước sẽ trả lời câu hỏi khác."),
  ),
  "aggregation-and-quality/textbook-count-and-missing-amounts-v1": c(
    p("COUNT(*) includes all eligible rows, COUNT(amount) counts known amounts, and COUNT with a zero filter measures recorded zeros only.", "COUNT(*) đếm mọi dòng đủ điều kiện; COUNT(amount) đếm số có dữ liệu; thêm điều kiện bằng 0 chỉ đếm các số 0 có ghi nhận."),
    payments,
    p("For branch A only, add a recorded-zero count. Reconcile it with the number of known and missing amounts.", "Chỉ xét chi nhánh A, thêm số đếm giá trị bằng 0 đã ghi. Đối chiếu với số khoản đã biết và số khoản bị thiếu."),
    "SELECT count(*),count(amount) FROM p WHERE branch='A';", [[3,2]],
    "SELECT count(*),count(amount),count(*) FILTER (WHERE amount=0) FROM p WHERE branch='A';", [[3,2,1]],
    p("Three = one zero + one nonzero + one unknown. The known subtotal is not automatically a complete total.", "Ba dòng gồm một khoản bằng 0, một khoản khác 0 và một khoản chưa biết. Tổng các khoản đã biết không mặc nhiên là tổng đầy đủ."),
  ),
  "aggregation-and-quality/textbook-coverage-and-denominators-v1": c(
    p("An overall coverage rate weights each group by its eligible row count. Averaging group percentages weights each group equally instead.", "Tỷ lệ có dữ liệu chung dùng số dòng đủ điều kiện của từng nhóm làm trọng số. Trung bình các tỷ lệ nhóm lại cho mỗi nhóm trọng số như nhau."),
    "g(branch, known, eligible) AS (VALUES ('A',9,10),('B',0,2))",
    p("Return known, eligible and overall percentage, rounded to two decimals. Compare with the simple average of group percentages.", "Trả tổng số đã biết, tổng số đủ điều kiện và tỷ lệ chung làm tròn hai chữ số. So với trung bình đơn giản của các tỷ lệ nhóm."),
    "SELECT branch,100*known/eligible FROM g ORDER BY branch;", [["A",90],["B",0]],
    "SELECT sum(known),sum(eligible),ROUND(100.0*sum(known)/NULLIF(sum(eligible),0),2) FROM g;", [[9,12,"75.00"]],
    p("9/12 is 75%; the unweighted group average is 45%. If no row qualifies, the guarded rate is unknown, not zero.", "9/12 là 75%; trung bình không trọng số của hai nhóm là 45%. Nếu không có dòng đủ điều kiện thì tỷ lệ không xác định, không phải 0%."),
  ),
  "aggregation-and-quality/textbook-mean-median-and-outliers-v1": c(
    p("Describe the same observed population with mean and median. A large value pulls the mean more than it pulls the middle rank.", "Dùng trung bình và trung vị trên cùng tập quan sát. Một giá trị lớn kéo số trung bình nhiều hơn kéo vị trí ở giữa."),
    "p(amount) AS (VALUES (10),(20),(90),(NULL))",
    p("Add the median and the observed count in PostgreSQL. Explain why the result is not the mean of all four payments.", "Thêm trung vị và số khoản đã biết trong PostgreSQL. Giải thích vì sao kết quả không phải trung bình của cả bốn giao dịch."),
    "SELECT ROUND(AVG(amount),2) FROM p;", [["40.00"]],
    "SELECT ROUND(AVG(amount),2),PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount),COUNT(amount) FROM p;", [["40.00",20,3]],
    p("The observed mean is 40 and median 20 for three known payments. The unrecorded fourth amount cannot enter as zero without evidence.", "Ba khoản đã biết có trung bình 40 và trung vị 20. Không thể tự mặc định khoản thứ tư là 0."),
  ),
  "reporting-periods/textbook-dates-wall-times-and-instants-v1": c(
    p("A posting instant may belong to one UTC date and another local business date. Explicit conversion keeps the report independent of your session timezone.", "Cùng một thời điểm ghi sổ có thể thuộc ngày này theo UTC nhưng sang ngày khác theo giờ nghiệp vụ. Chỉ rõ múi giờ để kết quả không phụ thuộc thiết lập của phiên làm việc."),
    clock,
    p("Show the Ho Chi Minh City calendar date instead of the UTC date. Find the rows whose day changes.", "Hiển thị ngày theo giờ Thành phố Hồ Chí Minh thay cho ngày UTC. Tìm các dòng có ngày thay đổi."),
    "SELECT id, TO_CHAR(posted AT TIME ZONE 'UTC','YYYY-MM-DD') FROM p ORDER BY id;", [[1,"2026-01-31"],[2,"2026-01-31"],[3,"2026-02-28"],[4,null]],
    "SELECT id, TO_CHAR(posted AT TIME ZONE 'Asia/Ho_Chi_Minh','YYYY-MM-DD') FROM p ORDER BY id;", [[1,"2026-01-31"],[2,"2026-02-01"],[3,"2026-03-01"],[4,null]],
    p("IDs 2 and 3 cross midnight in the reporting timezone. ID 4 still has no posting instant.", "Mã 2 và 3 vượt qua nửa đêm trong múi giờ báo cáo. Mã 4 vẫn chưa có thời điểm ghi sổ."),
  ),
  "reporting-periods/textbook-report-zone-and-boundaries-v1": c(
    p("Interpret a wall-clock midnight as an instant in the reporting zone before comparing it with timestamps stored as instants.", "Đổi mốc nửa đêm theo giờ địa phương thành thời điểm tuyệt đối trước khi so với cột thời điểm ghi sổ."),
    clock,
    p("Replace the UTC lower bound with midnight on February 1 in Ho Chi Minh City. Do not add an upper bound yet; this query tests only the start.", "Thay mốc dưới UTC bằng nửa đêm đầu ngày 1/2 ở Thành phố Hồ Chí Minh. Chưa thêm mốc trên; truy vấn này chỉ kiểm tra đầu kỳ."),
    "SELECT id FROM p WHERE posted >= TIMESTAMPTZ '2026-02-01 00:00+00' ORDER BY id;", [[3]],
    "SELECT id FROM p WHERE posted >= (TIMESTAMP '2026-02-01 00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh') ORDER BY id;", [[2],[3]],
    p("The local start is January 31, 17:00 UTC. ID 2 falls exactly on it and is included.", "Mốc đầu kỳ địa phương là 17:00 UTC ngày 31/1. Mã 2 đúng mốc nên được tính."),
  ),
  "reporting-periods/textbook-half-open-filters-and-audits-v1": c(
    p("Use the start of the next period as an exclusive upper bound. Keep unknown timestamps in a separate bucket rather than assigning a fictional date.", "Loại đúng mốc bắt đầu kỳ tiếp theo bằng mốc trên không bao gồm. Thời điểm chưa biết được tách riêng, không tự gán ngày."),
    clock,
    p("Fix the month filter so it no longer includes the first instant in March. Identify the missing-time row separately from the query results.", "Sửa bộ lọc tháng để không lấy thời điểm đầu tiên của tháng 3. Chỉ ra riêng dòng thiếu thời điểm, không đưa nó vào kết quả tháng."),
    "SELECT id FROM p WHERE posted BETWEEN TIMESTAMPTZ '2026-01-31 17:00+00' AND TIMESTAMPTZ '2026-02-28 17:00+00' ORDER BY id;", [[2],[3]],
    "SELECT id FROM p WHERE posted >= TIMESTAMPTZ '2026-01-31 17:00+00' AND posted < TIMESTAMPTZ '2026-02-28 17:00+00' ORDER BY id;", [[2]],
    p("ID 3 belongs to March if adjoining reports share the same boundary. ID 4 remains unassignable until the time is recovered.", "Mã 3 thuộc tháng 3 nếu hai báo cáo dùng cùng mốc nối. Chưa thể xếp mã 4 vào kỳ nào cho đến khi bổ sung thời điểm."),
  ),
  "reporting-periods/textbook-calendar-period-vs-elapsed-time-v1": c(
    p("Compare elapsed hours between two adjacent local midnights after converting both to instants. Calendar day count and elapsed hours answer different questions.", "Tính số giờ thực trôi qua giữa hai mốc nửa đêm liên tiếp sau khi đổi cả hai thành thời điểm tuyệt đối. Số ngày theo lịch và số giờ thực trả lời hai câu hỏi khác nhau."),
    "d(start_at,end_at) AS (VALUES (TIMESTAMP '2026-03-08 00:00',TIMESTAMP '2026-03-09 00:00'))",
    p("Replace Ho Chi Minh City with New York. Re-run the query and explain the difference.", "Thay Thành phố Hồ Chí Minh bằng New York. Chạy lại truy vấn và giải thích chênh lệch."),
    "SELECT EXTRACT(epoch FROM ((end_at AT TIME ZONE 'Asia/Ho_Chi_Minh')-(start_at AT TIME ZONE 'Asia/Ho_Chi_Minh')))::int / 3600 FROM d;", [[24]],
    "SELECT EXTRACT(epoch FROM ((end_at AT TIME ZONE 'America/New_York')-(start_at AT TIME ZONE 'America/New_York')))::int / 3600 FROM d;", [[23]],
    p("March 8, 2026 is one local day in both zones. New York advances the clock that day, so only 23 elapsed hours separate its midnights.", "Ngày 8/3/2026 vẫn là một ngày theo lịch ở cả hai nơi. Đồng hồ New York nhảy tới một giờ trong ngày này nên giữa hai mốc nửa đêm chỉ có 23 giờ thực."),
  ),
  "subqueries-and-windows/textbook-subquery-result-shapes-v1": c(
    p("Use EXISTS when the question is whether a match exists, not how many matches there are. An ordinary join repeats the outer row for each eligible pair.", "Dùng EXISTS nếu chỉ cần biết có dòng khớp hay không. Phép nối thường lặp dòng bên ngoài theo số cặp khớp."),
    tagged,
    p("Return each matching payment exactly once without adding branch data. Do not use DISTINCT to hide repeated join rows.", "Mỗi giao dịch khớp chỉ được trả một lần và không thêm dữ liệu tài khoản. Không dùng DISTINCT để che các dòng do phép nối nhân lên."),
    "SELECT p.id FROM p JOIN f ON f.account=p.account ORDER BY p.id;", [[1],[1]],
    "SELECT p.id FROM p WHERE EXISTS (SELECT 1 FROM f WHERE f.account=p.account) ORDER BY p.id;", [[1]],
    p("ID 1 qualifies even though the lookup has duplicate matches. A NULL label neither proves nor disproves that a particular account is listed.", "Mã 1 đủ điều kiện dù bảng tra có nhiều dòng khớp. Mã tài khoản NULL không chứng minh một tài khoản cụ thể có hay không có trong danh sách."),
  ),
  "subqueries-and-windows/textbook-cte-stages-and-populations-v1": c(
    p("Measure the complete account history in one stage, then filter what you display. A flag can mark a row for review without defining the population used in the measure.", "Tính trên toàn bộ lịch sử tài khoản ở một bước rồi mới lọc dòng hiển thị. Cờ rà soát đánh dấu dòng cần xem, không nhất thiết xác định tập dòng dùng để tính."),
    entries,
    p("Return only flagged rows, retaining each row's running subtotal over the full history.", "Chỉ hiển thị dòng có cờ rà soát, vẫn giữ tổng lũy kế đã tính trên toàn bộ lịch sử."),
    "SELECT id,SUM(amount) OVER (PARTITION BY account ORDER BY id ROWS UNBOUNDED PRECEDING) FROM p WHERE flagged ORDER BY id;", [[12,10],[13,10],[21,7]],
    " , measured AS (SELECT id, flagged, SUM(amount) OVER (PARTITION BY account ORDER BY id ROWS UNBOUNDED PRECEDING) AS known_total FROM p) SELECT id,known_total FROM measured WHERE flagged ORDER BY id;", [[12,50],[13,50],[21,7]],
    p("The unflagged opening amount contributes 40 to account A. The third row's unchanged number is a known subtotal, not proof the missing change is zero.", "Khoản 40 ở dòng đầu tài khoản A vẫn được tính dù dòng không có cờ. Dòng thứ ba không đổi tổng các khoản đã biết, nhưng không thể kết luận khoản thiếu bằng 0."),
  ),
  "subqueries-and-windows/textbook-window-grain-and-ties-v1": c(
    p("Partitioning sets which rows belong together. Adding an ordered frame produces a running total without losing the individual rows.", "PARTITION BY xác định dòng nào thuộc cùng nhóm. Thêm thứ tự và phạm vi tính giúp tạo tổng lũy kế mà vẫn giữ từng dòng."),
    entries,
    p("Return the running observed subtotal ordered by day, breaking same-day ties by ID. Keep all the output rows.", "Tính tổng lũy kế các khoản đã biết theo ngày; trong cùng ngày xếp theo mã. Giữ đủ các dòng đầu ra."),
    "SELECT id,SUM(amount) OVER (PARTITION BY account) FROM p ORDER BY id;", [[11,50],[12,50],[13,50],[21,7]],
    "SELECT id,SUM(amount) OVER (PARTITION BY account ORDER BY day_no,id ROWS UNBOUNDED PRECEDING) FROM p ORDER BY id;", [[11,40],[12,50],[13,50],[21,7]],
    p("Account A starts at 40 rather than immediately showing 50. Both the day and ID are used to define the preceding rows.", "Tài khoản A bắt đầu ở 40 thay vì hiện ngay 50. Ngày và mã cùng xác định các dòng đứng trước."),
  ),
  "subqueries-and-windows/textbook-frames-and-missing-values-v1": c(
    p("A day-based RANGE includes all rows with the same day. SUM ignores missing values, so keep a separate cumulative missing count when deciding if the subtotal is complete.", "RANGE theo ngày bao gồm các dòng có cùng ngày. SUM bỏ qua giá trị thiếu; cần đếm lũy kế số dòng thiếu để biết tổng đã đầy đủ chưa."),
    entries,
    p("Add a running count of unknown amounts, using the same day-based frame as the subtotal.", "Thêm số đếm lũy kế các khoản chưa biết, dùng cùng phạm vi theo ngày với tổng."),
    "SELECT id,SUM(amount) OVER w FROM p WINDOW w AS (PARTITION BY account ORDER BY day_no RANGE UNBOUNDED PRECEDING) ORDER BY id;", [[11,50],[12,50],[13,50],[21,7]],
    "SELECT id,SUM(amount) OVER w,COUNT(*) OVER w - COUNT(amount) OVER w FROM p WINDOW w AS (PARTITION BY account ORDER BY day_no RANGE UNBOUNDED PRECEDING) ORDER BY id;", [[11,50,0],[12,50,0],[13,50,1],[21,7,0]],
    p("The two same-day rows share a subtotal. By ID 13, the count shows why 50 is no longer a complete balance.", "Hai dòng cùng ngày có cùng tổng. Tới mã 13, số đếm cho biết vì sao 50 không còn là số dư đầy đủ."),
  ),
  "views-and-query-plans/textbook-view-contract-and-refresh-v1": c(
    p("A reusable report must specify its grain and whether it excludes unmeasured values. Use stable column names for consumers; do not depend on an implicit sort order in a view.", "Báo cáo dùng lại phải xác định cấp dữ liệu và có loại các giá trị chưa đo hay không. Đặt tên cột ổn định và không dựa vào thứ tự ngầm định của khung nhìn."),
    events,
    p("Design the SELECT behind a one-row-per-branch view: return known_amount and unknown_count, with no stored snapshot. Use an outer ORDER BY for the display.", "Viết SELECT làm định nghĩa cho khung nhìn mỗi chi nhánh một dòng: trả known_amount và unknown_count, không lưu ảnh chụp kết quả. Khi hiển thị, dùng ORDER BY ở truy vấn ngoài."),
    "SELECT id,branch,amount FROM e ORDER BY id;", [[1,"N",40],[2,"S",30],[3,"S",-10],[4,"S",null]],
    " , branch_report AS (SELECT branch,SUM(amount) AS known_amount,COUNT(*)-COUNT(amount) AS unknown_count FROM e GROUP BY branch) SELECT branch,known_amount,unknown_count FROM branch_report ORDER BY branch;", [["N",40,0],["S",20,1]],
    p("The report's live definition gives South 20 from known entries and flags a missing amount. The lab then checks freshness with an actual database view.", "Theo định nghĩa truy vấn, miền Nam có tổng đã biết là 20 và một khoản thiếu. Bài lab kiểm tra việc cập nhật bằng một khung nhìn thật trong cơ sở dữ liệu."),
  ),
  "views-and-query-plans/textbook-query-equivalence-before-performance-v1": c(
    p("Two report totals can agree while individual rows differ. Test changes in row membership in both directions before comparing query plans.", "Tổng hai báo cáo có thể giống dù từng dòng khác nhau. Kiểm tra chênh lệch tập dòng theo hai chiều trước khi so kế hoạch thực thi."),
    events,
    p("Reverse the difference so it returns IDs only in the explicit missing-inclusive policy. Explain why a one-sided test initially returns no IDs.", "Đảo chiều phép hiệu để lấy mã chỉ có trong cách lọc bao gồm giá trị thiếu. Giải thích vì sao kiểm tra một chiều ban đầu không trả mã nào."),
    "SELECT id FROM e WHERE amount>=0 EXCEPT SELECT id FROM e WHERE amount>=0 OR amount IS NULL;", [],
    "SELECT id FROM e WHERE amount>=0 OR amount IS NULL EXCEPT SELECT id FROM e WHERE amount>=0;", [[4]],
    p("The narrower result is contained in the wider result. Test both ways; if duplicate rows are meaningful, use a multiset-aware comparison such as PostgreSQL EXCEPT ALL.", "Tập hẹp nằm trong tập rộng. Kiểm tra cả hai chiều; nếu số lần lặp có ý nghĩa, dùng phép so có tính số lần lặp như EXCEPT ALL trên PostgreSQL."),
  ),
  "views-and-query-plans/textbook-indexes-and-selectivity-v1": c(
    p("Count what the predicate actually selects before proposing an index. A very small eligible portion is one reason an index may help; it does not guarantee that the planner will choose it.", "Đếm phần dữ liệu thỏa điều kiện trước khi đề xuất chỉ mục. Nếu tỷ lệ dòng đủ điều kiện rất nhỏ, chỉ mục có thể hữu ích, nhưng bộ lập kế hoạch không nhất thiết chọn nó."),
    "e AS (SELECT i, CASE WHEN i%50=0 THEN 'rare' ELSE 'common' END AS status FROM generate_series(1,100) AS g(i))",
    p("Measure the selectivity of the rare status. Report the eligible count and the fraction of the full table it represents.", "Đo độ chọn lọc của trạng thái hiếm. Trả số dòng đủ điều kiện và tỷ lệ trên cả bảng."),
    "SELECT count(*),count(*) FILTER (WHERE status='common') FROM e;", [[100,98]],
    "SELECT count(*) FILTER (WHERE status='rare'),ROUND(100.0*count(*) FILTER (WHERE status='rare')/count(*),2) FROM e;", [[2,"2.00"]],
    p("Two of one hundred rows match. On this small source, a scan can still be cheaper; the workshop measures a larger indexed table.", "Có hai trên một trăm dòng khớp. Nguồn nhỏ vẫn có thể quét nhanh hơn; bài thực hành đo trên một bảng lớn hơn có chỉ mục."),
  ),
  "views-and-query-plans/textbook-explain-estimates-and-observations-v1": c(
    p("Know the actual number a plan should report before running EXPLAIN ANALYZE. Use a read-only example: ANALYZE in EXPLAIN runs the statement.", "Biết trước số dòng thực tế cần đối chiếu rồi mới chạy EXPLAIN ANALYZE. Dùng ví dụ chỉ đọc: tùy chọn ANALYZE của EXPLAIN thực thi câu lệnh thật."),
    "e AS (SELECT i FROM generate_series(1,10) AS g(i))",
    p("Use the query to check how many rows a filter for i=10 returns. As a separate step, prefix the changed statement with EXPLAIN (ANALYZE, TIMING OFF) and compare actual output with your result.", "Dùng truy vấn kiểm tra bộ lọc i=10 trả bao nhiêu dòng. Sau đó đặt EXPLAIN (ANALYZE, TIMING OFF) trước câu đã sửa và đối chiếu số dòng thực tế với kết quả của em."),
    "SELECT i FROM e WHERE i>=8 ORDER BY i;", [[8],[9],[10]],
    "SELECT i FROM e WHERE i=10 ORDER BY i;", [[10]],
    p("The changed query returns one row. Find that actual row count in the plan, but do not treat the estimated cost as elapsed milliseconds.", "Truy vấn sửa trả đúng một dòng. Tìm số dòng thực tế trong kế hoạch; không coi chi phí ước lượng là số mili giây."),
  ),
  "reconciliation/textbook-control-grain-and-exceptions-v1": c(
    p("A matched key and a matched amount are separate checks. If a key exists only on one side, classify missing evidence before computing a difference.", "Khóa khớp và số tiền khớp là hai kiểm tra riêng. Nếu khóa chỉ có một phía, phân loại phần thiếu bằng chứng trước khi tính chênh lệch."),
    report,
    p("Return one status for each key: match, ledger only, or statement only for these inputs.", "Trả một trạng thái cho mỗi khóa trong mẫu: khớp, chỉ có sổ nội bộ hoặc chỉ có sao kê."),
    "SELECT k,l.amount,s.amount FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;", [["A",50,50],["B",30,null],["C",null,30]],
    "SELECT k,CASE WHEN l.k IS NULL THEN 'statement only' WHEN s.k IS NULL THEN 'ledger only' ELSE 'match' END FROM keys LEFT JOIN l USING(k) LEFT JOIN s USING(k) ORDER BY k;", [["A","match"],["B","ledger only"],["C","statement only"]],
    p("Both sources total 80, yet B and C remain open exceptions. The simplified match branch is appropriate for this fixture because A is the only shared key and both amounts are known and equal.", "Cả hai bên tổng 80, nhưng B và C vẫn là ngoại lệ. Nhánh khớp đơn giản phù hợp với mẫu này vì A là khóa chung duy nhất và hai số tiền đã biết, bằng nhau."),
  ),
  "reconciliation/textbook-reproducible-handoff-v1": c(
    p("Prove how the report population relates to the source populations. An independent key count can catch a reconciliation that drops missing-side keys even when totals look plausible.", "Kiểm chứng tập dòng báo cáo đối chiếu với tập dòng nguồn thế nào. Đếm khóa riêng có thể phát hiện báo cáo bỏ khóa thiếu một phía dù tổng số nhìn có vẻ hợp lý."),
    report,
    p("Return the two independent source counts and the count of distinct keys that the handoff must contain.", "Trả hai số đếm từ từng nguồn và số khóa phân biệt phải có trong báo cáo bàn giao."),
    "SELECT (SELECT count(*) FROM l),(SELECT count(*) FROM s);", [[2,2]],
    "SELECT (SELECT count(*) FROM l),(SELECT count(*) FROM s),(SELECT count(*) FROM keys);", [[2,2,3]],
    p("Two source rows per side do not imply two output rows. A is shared; B and C each occur on only one side, so three report keys must survive.", "Mỗi bên có hai dòng nhưng báo cáo không chỉ có hai dòng. A xuất hiện cả hai bên, B và C mỗi khóa chỉ có một bên, nên phải giữ ba khóa."),
  ),
} satisfies Record<string, Trace>;

const traceColumns = {
  "query-foundations/textbook-select-and-grain-v1": [["id", "amount"], ["id", "amount"]],
  "query-foundations/textbook-where-and-missing-values-v1": [["id"], ["id"]],
  "query-foundations/textbook-sort-and-distinct-v1": [["id", "amount"], ["id", "amount"]],
  "types-and-import/textbook-identifiers-and-exact-amounts-v1": [["code", "amount_text"], ["code", "amount"]],
  "types-and-import/textbook-staging-and-csv-v1": [["id", "memo", "amount_text"], ["id", "verdict"]],
  "types-and-import/textbook-validation-and-reconciliation-v1": [["id", "parsed_amount"], ["source_rows", "accepted", "missing"]],
  "keys-and-joins/textbook-relationships-and-grain-v1": [["region", "payment_id"], ["region", "payment_id"]],
  "keys-and-joins/textbook-preserving-unmatched-branches-v1": [["region", "branch", "payment_id", "amount"], ["region", "branch", "payment_count", "known_count"]],
  "keys-and-joins/textbook-constraints-and-integrity-v1": [["id", "check_result"], ["id"]],
  "aggregation-and-quality/textbook-group-grain-and-filters-v1": [["branch", "posted_count"], ["branch", "posted_count"]],
  "aggregation-and-quality/textbook-count-and-missing-amounts-v1": [["eligible", "known"], ["eligible", "known", "recorded_zero"]],
  "aggregation-and-quality/textbook-coverage-and-denominators-v1": [["branch", "coverage_pct"], ["known", "eligible", "coverage_pct"]],
  "aggregation-and-quality/textbook-mean-median-and-outliers-v1": [["observed_mean"], ["observed_mean", "observed_median", "known_count"]],
  "reporting-periods/textbook-dates-wall-times-and-instants-v1": [["id", "utc_date"], ["id", "report_date"]],
  "reporting-periods/textbook-report-zone-and-boundaries-v1": [["id"], ["id"]],
  "reporting-periods/textbook-half-open-filters-and-audits-v1": [["id"], ["id"]],
  "reporting-periods/textbook-calendar-period-vs-elapsed-time-v1": [["elapsed_hours"], ["elapsed_hours"]],
  "subqueries-and-windows/textbook-subquery-result-shapes-v1": [["id"], ["id"]],
  "subqueries-and-windows/textbook-cte-stages-and-populations-v1": [["id", "known_total"], ["id", "known_total"]],
  "subqueries-and-windows/textbook-window-grain-and-ties-v1": [["id", "account_total"], ["id", "running_total"]],
  "subqueries-and-windows/textbook-frames-and-missing-values-v1": [["id", "running_total"], ["id", "running_total", "missing_count"]],
  "views-and-query-plans/textbook-view-contract-and-refresh-v1": [["id", "branch", "amount"], ["branch", "known_amount", "unknown_count"]],
  "views-and-query-plans/textbook-query-equivalence-before-performance-v1": [["id"], ["id"]],
  "views-and-query-plans/textbook-indexes-and-selectivity-v1": [["source_rows", "common_rows"], ["rare_rows", "rare_pct"]],
  "views-and-query-plans/textbook-explain-estimates-and-observations-v1": [["i"], ["i"]],
  "reconciliation/textbook-control-grain-and-exceptions-v1": [["key", "ledger_amount", "statement_amount"], ["key", "status"]],
  "reconciliation/textbook-reproducible-handoff-v1": [["ledger_rows", "statement_rows"], ["ledger_rows", "statement_rows", "report_keys"]],
} as const satisfies Record<keyof typeof sqlAuditCases, readonly [readonly string[], readonly string[]]>;

export type SqlAuditConcept = keyof typeof sqlAuditCases;

export function sqlAuditColumns(key: SqlAuditConcept, solved: boolean) {
  return traceColumns[key][solved ? 1 : 0];
}

export function sqlAuditEntries() {
  return Object.keys(sqlAuditCases).map((key) => [key as SqlAuditConcept, sqlAuditCases[key as SqlAuditConcept]] as const);
}

export function sqlAuditQuery(item: Trace, solved: boolean) {
  const query = item[solved ? 5 : 3].trimStart();
  return query.startsWith(",")
    ? `WITH ${item[1]},\n${query.slice(1).trimStart()}`
    : `WITH ${item[1]}\n${query}`;
}

export function sqlAuditDownload(key: string, lang: 0 | 1, solved: boolean) {
  return `${sqlMaterials}/concept-${key.split("/")[1].replace(/^textbook-/, "").replace(/-v1$/, "")}-${solved ? "solution" : "starter"}-${lang ? "vi" : "en"}.sql`;
}

export function sqlAuditFile(item: Trace, lang: 0 | 1, solved: boolean) {
  return [
    `-- ${item[0][lang]}`,
    `-- ${item[2][lang]}`,
    solved ? `-- ${item[7][lang]}` : `-- ${lang ? "Chạy trên PostgreSQL, rồi sửa truy vấn SELECT bên dưới." : "Run in PostgreSQL, then edit the SELECT below."}`,
    sqlAuditQuery(item, solved),
  ].join("\n") + "\n";
}

export function sqlAuditCase(key: SqlAuditConcept, item: Trace, lang: 0 | 1) {
  const formatValue = (value: string | number | null) => value === null ? "NULL" : value === "" ? "''" : String(value);
  const trace = (rows: Expected, solved: boolean) => {
    if (!rows.length) return lang ? "Không trả dòng nào." : "No rows returned.";
    const columns = sqlAuditColumns(key, solved).map((name) => `\`${name}\``);
    const row = (values: string[]) => `| ${values.join(" | ")} |`;
    return [row(columns), row(columns.map(() => "---")), ...rows.map((values) => row(values.map(formatValue)))].join("\n");
  };
  const solution = (locale: 0 | 1) => [
    item[7][locale],
    locale === lang ? trace(item[6], true) : "",
    `[${locale ? "Tải SQL lời giải" : "Download solution SQL"}](${sqlAuditDownload(key, locale, true)})`,
  ].filter(Boolean).join("\n\n");
  return [
    lang ? "## Đọc kết quả trước khi sửa truy vấn" : "## Trace the query before changing it",
    item[0][lang], `[${lang ? "Tải SQL để bắt đầu" : "Download starter SQL"}](${sqlAuditDownload(key, lang, false)})`,
    sqlFence(sqlAuditQuery(item, false)), trace(item[4], false),
    independentPractice([item[2], p(solution(0), solution(1))], lang),
  ].join("\n\n");
}
