import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const ingestionGateCode = `from contextlib import closing
import sqlite3

# Limits in basis points: 2000 = 20%. The global limit is 1500 = 15%.
GLOBAL_LIMIT = 1500
POLICIES = [
    ("scanner", 2000, 1), ("partner", 2000, 1), ("manual", 2000, 0),
]
ROWS = (
    [("scanner", "measured")] * 36 + [("scanner", "unmeasured")] * 4
    + [("partner", "measured")] * 3 + [("partner", "unmeasured")]
    + [("partner", "wrong_unit"), ("partner", "invalid_number")]
)

with closing(sqlite3.connect(":memory:")) as db:
    db.executescript("""
        CREATE TABLE policy(feed TEXT PRIMARY KEY, limit_bps INTEGER, required INTEGER);
        CREATE TABLE staging(feed TEXT, status TEXT);
    """)
    db.executemany("INSERT INTO policy VALUES (?, ?, ?)", POLICIES)
    db.executemany("INSERT INTO staging VALUES (?, ?)", ROWS)
    unknown = db.execute("""
        SELECT COUNT(*) FROM staging AS s
        LEFT JOIN policy AS p ON p.feed=s.feed WHERE p.feed IS NULL
    """).fetchone()[0]
    decisions = db.execute("""
        WITH counts AS (
            SELECT p.feed, p.limit_bps, p.required, COUNT(s.feed) AS received,
                   SUM(CASE WHEN s.status IN ('measured','unmeasured') THEN 1 ELSE 0 END) AS accepted,
                   SUM(CASE WHEN s.status = 'measured' THEN 1 ELSE 0 END) AS measured
            FROM policy AS p LEFT JOIN staging AS s ON p.feed=s.feed GROUP BY p.feed
        )
        SELECT feed, received, accepted, measured, received-accepted,
               CASE
                 WHEN received=0 THEN CASE WHEN required=1 THEN 'MISSING' ELSE 'ABSENT' END
                 WHEN (received-accepted)*10000 > received*limit_bps THEN 'OVER'
                 ELSE 'OK'
               END AS decision
        FROM counts ORDER BY feed
    """).fetchall()
    blockers = []
    for feed, received, accepted, measured, rejects, decision in decisions:
        print(f"{feed}:received={received};accepted={accepted};measured={measured};rejects={rejects};{decision}")
        if decision in ("OVER", "MISSING"):
            blockers.append(feed)
    incoming = sum(row[1] for row in decisions) + unknown
    rejects = sum(row[4] for row in decisions) + unknown
    if unknown:
        blockers.append("unknown_feed")
    global_status = ("NO_DATA" if incoming == 0 else
                     "OVER" if rejects * 10000 > incoming * GLOBAL_LIMIT else "OK")
    if global_status != "OK":
        blockers.append("global")
    print(f"global:{rejects}/{incoming};{global_status}")
    print("decision:HOLD:" + ",".join(blockers) if blockers else "decision:PUBLISH")`;

export const ingestionGateOutput = `manual:received=0;accepted=0;measured=0;rejects=0;ABSENT
partner:received=6;accepted=4;measured=3;rejects=2;OVER
scanner:received=40;accepted=40;measured=36;rejects=0;OK
global:2/46;OK
decision:HOLD:partner`;

export const readingIngestionGate = note(
  "gate-batches-by-source-not-just-overall",
  b(
    "Do not let a large clean source hide a failing feed",
    "Đừng để nguồn lớn ít lỗi che mất nguồn đang lỗi",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The intake team counts accepted, measured and quarantined rows separately. A global rejection rate can pass because one source contributes many clean rows. Compare the global test with each configured feed, keeping required feeds visible even when they send nothing.",
          "Nhóm tiếp nhận đếm riêng số dòng được nhận, số có số đo và số bị loại. Tỷ lệ loại chung có thể đạt vì một nguồn gửi rất nhiều dòng sạch. Hãy kiểm tra cả mức chung lẫn từng nguồn đã cấu hình và vẫn hiện nguồn bắt buộc dù nguồn đó không gửi dòng nào.",
        )[lang],
        method: b(
          "Run with Python 3.12 and SQLite. The example embeds a separate synthetic batch of classified outcomes. Accepted is measured plus unmeasured; every other status is quarantined. Start the query from the source policy and left-join staging so a missing required feed is visible. Count a staging field rather than COUNT(*) for received rows, since the left join yields a placeholder for absent feeds. Compare rejection counts in basis points using integer multiplication; equality passes. Unknown sources go into the global rejected count and block release regardless of size.",
          "Chạy với Python 3.12 và SQLite. Mã có sẵn một lô mô phỏng riêng gồm các trạng thái đã phân loại. Số được nhận bằng số có số đo cộng số chưa đo; các trạng thái khác bị loại. Bắt đầu từ bảng quy định nguồn rồi nối trái với bảng tạm để thấy cả nguồn bắt buộc không gửi dữ liệu. Đếm một trường của bảng tạm thay COUNT(*) vì phép nối trái vẫn tạo dòng giữ chỗ cho nguồn vắng. So tỷ lệ loại theo điểm cơ bản bằng phép nhân số nguyên; đúng bằng ngưỡng thì đạt. Nguồn lạ vào số dòng bị loại chung và chặn công bố dù có rất ít dòng.",
        )[lang],
        worked: [
          pythonFence(ingestionGateCode),
          outputFence(ingestionGateOutput),
          b(
            "The total rejection share is 2/46, below the 15% global limit. But the pipeline rejected 2 of 6 partner rows, above the partner's 20% limit. The scanner's 40 accepted records do not cancel that defect. The optional manual feed is absent, and five accepted rows across the two other feeds are unmeasured.",
            "Tỷ lệ loại chung là 2/46, dưới ngưỡng 15%. Nhưng nguồn đối tác bị loại 2 trong 6 dòng, vượt ngưỡng riêng 20%. Bốn mươi dòng được nhận của nguồn máy quét không xóa được vấn đề đó. Nguồn nhập tay là tùy chọn và vắng mặt. Tổng dòng được nhận nhưng chưa có số đo ở hai nguồn là năm.",
          )[lang],
        ].join("\n\n"),
        variation: b(
          "The release rule is a stated policy, not a claim that rejection rate alone certifies the batch. Inspect the reasons and whether missing or rejected rows concentrate by hub, date or source. A quiet required source needs investigation even if all other feeds pass.",
          "Quy tắc công bố là chính sách đã đặt, không phải cứ tỷ lệ loại thấp là dữ liệu đạt mọi yêu cầu. Xem lý do và kiểm tra dòng thiếu hay bị loại có tập trung theo điểm, ngày hoặc nguồn không. Nguồn bắt buộc không gửi gì vẫn cần kiểm tra dù các nguồn khác đều đạt.",
        )[lang],
        practice: [
          b(
            "Replace the partner's wrong_unit row with measured, keeping its total at six. Then run a separate variation that removes all partner rows instead. Compare the two decisions.",
            "Đổi dòng wrong_unit của đối tác thành measured, vẫn giữ tổng sáu dòng. Sau đó thử riêng trường hợp bỏ hết dòng đối tác. So hai kết luận.",
          ),
          b(
            "One remaining rejection out of six is below 20%, so the first variation publishes. No partner rows triggers MISSING and the second variation holds, even though its global rejection rate is zero.",
            "Còn một dòng bị loại trong sáu, thấp hơn 20%, nên lần đầu cho công bố. Không có dòng đối tác thì báo MISSING và giữ lô thứ hai, dù tỷ lệ loại chung bằng 0.",
          ),
        ],
        further: b(
          "Compare [SQLite COUNT](https://www.sqlite.org/lang_aggfunc.html#count) with the left-join placeholder.",
          "Đối chiếu [COUNT của SQLite](https://www.sqlite.org/lang_aggfunc.html#count) với dòng giữ chỗ của phép nối trái.",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "What should the batch decision be when the total passes but a required partner exceeds its own limit?",
    "Nếu tỷ lệ loại chung đạt nhưng nguồn đối tác bắt buộc vượt ngưỡng riêng, quyết định cho cả lô là gì?",
  ),
  [
    b("Hold and report the failing source.", "Giữ lô và báo nguồn không đạt."),
    b(
      "Publish because the global rate is the only relevant count.",
      "Công bố vì chỉ tỷ lệ chung mới liên quan.",
    ),
    b(
      "Set the rejected rows to zero minutes and republish.",
      "Đặt các dòng bị loại thành 0 phút rồi công bố lại.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
