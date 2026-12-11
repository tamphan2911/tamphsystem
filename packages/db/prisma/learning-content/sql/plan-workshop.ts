import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";
import { reportSchema, viewReference } from "./view-lab";

export const planLoad = `INSERT INTO settlement_entries
SELECT n, 'B' || LPAD((n % 50)::text, 2, '0'),
       DATE '2024-01-01' + (n / 50) % 120,
       CASE WHEN (n / 6000) % 5 = 0 THEN 'pending' ELSE 'posted' END,
       CASE WHEN (n / 6000) % 4 = 0 THEN NULL ELSE (n / 6000) * 1000 END
FROM generate_series(0, 119999) AS g(n);`;

export const planSelective = `SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07'
  AND posted_on >= DATE '2024-01-10'
  AND posted_on < DATE '2024-01-11';`;

export const planEquivalent = `SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
WHERE branch_code = 'B07' AND posted_on + 0 = DATE '2024-01-10';`;

export const planBroad = `SELECT COUNT(*) AS posted_count, SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted';`;

export const planIndex = `CREATE INDEX settlement_branch_day_idx
ON settlement_entries (branch_code, posted_on);`;

export const planDifference = `WITH direct_report AS (
    ${planSelective.slice(0, -1)}
), wrapped_report AS (
    ${planEquivalent.slice(0, -1)}
), differences AS (
    (SELECT * FROM direct_report EXCEPT ALL SELECT * FROM wrapped_report)
    UNION ALL
    (SELECT * FROM wrapped_report EXCEPT ALL SELECT * FROM direct_report)
)
SELECT COUNT(*) AS differing_rows FROM differences;`;

export function planDownload(lang: 0 | 1) {
  const note = (en: string, vi: string) =>
    p(en, vi)
      [lang].split("\n")
      .map((line) => "-- " + line)
      .join("\n");
  const explain = (query: string) => "EXPLAIN (ANALYZE, BUFFERS)\n" + query;
  return [
    note(
      "1. Open a separate PostgreSQL practice database. Run each numbered block in order; read each result before moving on.",
      "1. Mở cơ sở dữ liệu PostgreSQL thực hành riêng. Chạy lần lượt từng khối và đọc kết quả trước khi sang khối kế tiếp.",
    ),
    "BEGIN;",
    reportSchema,
    planLoad,
    viewReference,
    "ANALYZE settlement_entries;",
    note(
      "2. Read the report for one branch and day, then inspect its plan without a branch/date index.\nExpected report: B07, 2024-01-10, 16 posted, 12 known amounts, 120000 VND known total.",
      "2. Đọc báo cáo của một chi nhánh trong một ngày, rồi xem kế hoạch khi chưa có chỉ mục theo chi nhánh và ngày.\nKết quả dự kiến: B07, 2024-01-10, 16 dòng đã ghi sổ, 12 dòng có số tiền, tổng đã biết 120000 đồng.",
    ),
    planSelective,
    explain(planSelective),
    note(
      "3. Add the index, update planner statistics, and repeat the same report and plan.",
      "3. Tạo chỉ mục, cập nhật thống kê phục vụ lập kế hoạch, rồi xem lại cùng báo cáo và kế hoạch.",
    ),
    planIndex,
    "ANALYZE settlement_entries;",
    planSelective,
    explain(planSelective),
    note(
      "4. Verify that the wrapped date expression returns the same report. Compare only the date/branch index conditions, not one noisy timing value.",
      "4. Kiểm tra biểu thức biến đổi ngày có trả cùng báo cáo không. So sánh điều kiện dùng chỉ mục theo ngày và chi nhánh, không kết luận từ một lần đo thời gian.",
    ),
    planEquivalent,
    planDifference,
    explain(planEquivalent),
    note(
      "5. Inspect the plan for a broad scan. It should count 96000 posted entries. Plans can vary; explain why a sequential scan is reasonable for this query.",
      "5. Xem kế hoạch của truy vấn lấy phần lớn dữ liệu. Kết quả phải đếm được 96000 dòng đã ghi sổ. Kế hoạch có thể khác; hãy giải thích vì sao quét tuần tự là hợp lý.",
    ),
    planBroad,
    explain(planBroad),
    note(
      "6. Remove all objects created by this exercise in the same session.",
      "6. Hủy mọi đối tượng đã tạo trong bài thực hành ở cùng phiên.",
    ),
    "ROLLBACK;\n",
  ].join("\n\n");
}

function workshopBody(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Compare plans without changing the report",
      "## So sánh kế hoạch thực thi mà không đổi kết quả báo cáo",
    )[lang],
    p(
      `Open the [PostgreSQL plan worksheet](${sqlMaterials}/settlement-plans-${locale}.sql) in a separate practice database. Run each numbered block in the same Query Tool tab. The script creates 120,000 synthetic rows, a temporary report view and one index. For each plan collect the scan name, its Index Cond or Filter, estimated and actual rows at the scan node, and the buffer counters. Do not compare total timing from one run.`,
      `Mở [tệp thực hành đọc kế hoạch PostgreSQL](${sqlMaterials}/settlement-plans-${locale}.sql) trong cơ sở dữ liệu thực hành riêng. Chạy lần lượt các khối trong cùng cửa sổ Query Tool. Tệp tạo 120.000 dòng giả lập, một khung nhìn báo cáo tạm và một chỉ mục. Với mỗi kế hoạch, ghi tên cách quét, mục Index Cond hoặc Filter, số dòng dự kiến và thực tế ở bước quét, cùng thông tin bộ đệm. Không so sánh chỉ dựa vào tổng thời gian của một lần chạy.`,
    )[lang],
    p(
      "1. Read the branch/day report before and after adding the index. Do both return the same five values?\n2. Verify differing_rows is zero in the two-way EXCEPT ALL comparison. Then compare the plan for posted_on + 0 with the direct date range. Can the ordinary index still narrow the date range as directly?\n3. Inspect the report across all posted rows. Why can a sequential scan make sense here even if an index helps a single branch and day? Run ROLLBACK when done.",
      "1. Đọc báo cáo chi nhánh/ngày trước và sau khi tạo chỉ mục. Năm giá trị có giống nhau không?\n2. Kiểm tra differing_rows bằng 0 khi dùng EXCEPT ALL theo hai chiều. Sau đó so sánh kế hoạch dùng posted_on + 0 với cách lọc khoảng ngày trực tiếp. Chỉ mục thường còn thu hẹp phạm vi ngày trực tiếp như trước không?\n3. Xem báo cáo trên mọi dòng đã ghi sổ. Vì sao quét tuần tự có thể hợp lý dù chỉ mục có ích khi lấy một chi nhánh và một ngày? Chạy ROLLBACK khi xong.",
    )[lang],
    "::reading-answer",
    p(
      "Both selective queries return B07 on January 10, with 16 posted entries, 12 recorded amounts, and 120,000 VND known. The baseline uses a scan and filters rows; on the tested dataset the indexed plan can narrow by both branch and date before checking status. With posted_on + 0, the ordinary index can still help with the branch, but the transformed date is a separate filter on the tested PostgreSQL plan. The broad request counts 96,000 posted rows; reading the table in order can cost less than looking up most of its rows via the index. Treat the plan as evidence for this dataset, not a universal guarantee.",
      "Cả hai truy vấn hẹp đều trả B07 ngày 10/1: 16 dòng đã ghi sổ, 12 dòng có số tiền và tổng đã biết 120.000 đồng. Khi chưa có chỉ mục phù hợp, hệ quản trị quét rồi lọc dòng. Với dữ liệu thử nghiệm, kế hoạch có chỉ mục thu hẹp theo cả chi nhánh và ngày trước khi kiểm trạng thái. Khi viết posted_on + 0, chỉ mục thường vẫn có thể hỗ trợ tìm chi nhánh, nhưng biểu thức ngày được xử lý như điều kiện lọc riêng trong kế hoạch đã kiểm tra. Truy vấn rộng đếm 96.000 dòng đã ghi sổ; đọc tuần tự có thể ít tốn công hơn tra gần hết bảng qua chỉ mục. Kế hoạch chỉ là bằng chứng cho bộ dữ liệu này, không phải quy luật luôn đúng.",
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlPlanWorkshop = {
  key: "compare-index-plans",
  title: "Verify the result and compare PostgreSQL plans",
  titleVi: "Kiểm tra kết quả và so sánh kế hoạch PostgreSQL",
  type: "LESSON_WORKSHOP" as const,
  estimatedMinutes: 25,
  content: workshopBody(0),
  contentVi: workshopBody(1),
};
