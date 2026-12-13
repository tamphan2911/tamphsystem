import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { sqlCapstoneId } from "./reconciliation-unit";

const key = "sql-settlement-capstone-structure";
export const sqlProjectFigures: Record<string, ReadingFigure> = {
  [key]: {
    kind: "flow",
    title: p("How the reconciliation query is organized", "Cách tổ chức truy vấn đối soát"),
    caption: p("Summarize each source before joining; otherwise daily totals can be duplicated.", "Tổng hợp riêng từng nguồn trước khi nối để tránh nhân đôi số tiền theo ngày."),
    steps: [
      node(p("Set the reporting window", "Đặt mốc kỳ"), p("Use local calendar dates and keep unknown posting times separate.", "Dùng ngày địa phương và tách các dòng chưa biết thời điểm ghi sổ.")),
      node(p("Join checked totals", "Nối số liệu đã đối chiếu"), p("Use a full join by region, branch and day.", "Nối đầy đủ theo khu vực, chi nhánh và ngày.")),
      node(p("Reconcile and restore", "Đối chiếu và khôi phục"), p("Test one amount in a savepoint and verify rollback.", "Thử sửa một khoản tiền trong savepoint rồi kiểm tra khi hoàn tác.")),
    ],
    target: { id: sqlCapstoneId },
    inline: true,
  },
};

export function renderSqlProject(id: string, body: string, lang: 0 | 1) {
  if (id !== sqlCapstoneId || !body.includes("close-project-starter-") || body.includes("close-project-solution-")) return body;
  const solution = "/course-materials/practice/sql/close-project-solution-" + (lang ? "vi" : "en") + ".sql";
  return [
    "::reading-figure " + key,
    body,
    "::reading-answer",
    lang
      ? "Đối chiếu riêng số bút toán không xác định kỳ. Chi nhánh C/05 ngày 14/2 có tổng bằng nhau nhưng số giao dịch khác nhau; không thể kết luận từng giao dịch đã khớp. Kiểm thử rồi hoàn tác thay đổi ở N/01 ngày 1/2."
      : "Reconcile posted rows with unknown dates separately. C/05 on February 14 has equal amounts but different counts; daily totals cannot prove that individual transactions match. Test and restore the changed N/01 amount on February 1.",
    (lang ? "[Tải tệp SQL lời giải]" : "[Download the SQL solution]") + "(" + solution + ")",
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlProjectCheck = `-- Verify the report against independently counted source rows.
DO $verify$
BEGIN
    IF (SELECT count(*) FROM close_report) <> 9
       OR (SELECT sum(ledger_rows) FROM close_report) IS DISTINCT FROM (
           SELECT count(*) FROM close_ledger l CROSS JOIN close_period p
           WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at
       )
       OR (SELECT count(bank_rows) FROM close_report) <> (
           SELECT count(*) FROM close_bank b CROSS JOIN close_period p
           WHERE b.settled_on >= p.first_day AND b.settled_on < p.next_day
       )
       OR NOT EXISTS (SELECT FROM close_report WHERE region = 'C' AND branch_code = '05'
                      AND business_day = DATE '2024-02-14' AND result = 'mismatch' AND difference_vnd = 0)
    THEN RAISE EXCEPTION 'Coverage or count-only mismatch did not reconcile'; END IF;
END $verify$;

CREATE TEMP TABLE original_close_report AS TABLE close_report;
SAVEPOINT changed_entry;
UPDATE close_ledger SET amount_vnd = amount_vnd + 1000 WHERE entry_id = 104;
SELECT * FROM close_report
WHERE region = 'N' AND branch_code = '01' AND business_day = DATE '2024-02-01';
DO $change$
BEGIN
    IF NOT EXISTS (SELECT FROM close_report WHERE region = 'N' AND branch_code = '01'
                   AND business_day = DATE '2024-02-01' AND result = 'mismatch' AND difference_vnd = -1000)
       OR (SELECT count(*) FROM (TABLE close_report EXCEPT TABLE original_close_report) changed) <> 1
    THEN RAISE EXCEPTION 'The checked change should affect one key'; END IF;
END $change$;
ROLLBACK TO SAVEPOINT changed_entry;
DO $restore$
BEGIN
    IF EXISTS (TABLE close_report EXCEPT TABLE original_close_report)
       OR EXISTS (TABLE original_close_report EXCEPT TABLE close_report)
    THEN RAISE EXCEPTION 'Rollback did not restore the original report'; END IF;
END $restore$;
ROLLBACK;`;
