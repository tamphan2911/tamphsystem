import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { localSparkSetup } from "./architecture";
import {
  b,
  courseFiles,
  outputFence,
  pythonFence,
  sectionBrief,
} from "./contract";
import { reportCode, reportOutput } from "./report-code";
import { readingNotebookToScript } from "./notebook-lab";
import { reconcileCoding } from "./reconcile-coding";
import { publishVersionCoding } from "./publish-version-coding";
import { readingPublishVersion } from "./publish-version";
import { readingReportChangeAudit } from "./report-change-audit";
import { readingReportActionSensitivity } from "./report-action-sensitivity";
import { readingReportCleanRoom } from "./report-clean-room";
import { readingReportDecisionRules } from "./report-decision-rules";
import { readingReportDecisionTable } from "./report-decision-table";
import { reportEvidenceCoding } from "./report-evidence-coding";
import { readingReportFormatParity } from "./report-format-parity";
import { readingReportFlagOverlap } from "./report-flag-overlap";
import { reportHeadCoding } from "./report-head-coding";
import { readingReportIndependentCheck } from "./report-independent-check";
import { readingReportNegativeControls } from "./report-negative-controls";
import { readingReportPublishCas } from "./report-publish-cas";
import { readingReportProjectRehearsal } from "./report-project-rehearsal";
import { readingReportRetention } from "./report-retention";
import { reportRollupCoding } from "./report-rollup-coding";
import { readingReportRollupParity } from "./report-rollup-parity";
import { reportShiftCoding } from "./report-shift-coding";

export const readingReport = note(
  "repeatable-shipment-report",
  b(
    "Build a report a colleague can rerun",
    "Lập báo cáo để đồng nghiệp chạy lại được",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The operations manager wants to know whether to investigate delayed shipments or broken data feeds first. The manifest determines which orders belong in the report; the scan snapshot determines which have a valid delivery time. The route table supplies a separate coverage check. Each source answers a different question. Even when an ID matches, a conflicting hub prevents the scan from becoming evidence about the shipment.",
          "Quản lý vận hành muốn biết nên kiểm tra đơn giao trễ hay nguồn dữ liệu lỗi trước. Danh sách điều phối xác định đơn nào thuộc báo cáo; bảng chụp dữ liệu quét xác định đơn nào có thời gian giao hợp lệ. Bảng tuyến giúp kiểm tra riêng thông tin tuyến. Mỗi nguồn trả lời một câu hỏi khác nhau. Dù mã vận đơn khớp, nếu điểm trung chuyển mâu thuẫn thì không dùng bản ghi quét làm bằng chứng cho đơn đó.",
        )[lang],
        method: [
          localSparkSetup[lang],
          b(
            `Put [shipments.csv](${courseFiles}/shipments.csv), [shipment-scans.jsonl](${courseFiles}/shipment-scans.jsonl) and [routes.csv](${courseFiles}/routes.csv) in one fresh folder. Save the code as report.py and run it there with python report.py. The inputs are synthetic snapshots, not a live feed. The script uses the manifest's promised hours and ignores its redundant elapsed column, using only valid delivered scan hours to measure outcomes.`,
            `Đặt [shipments.csv](${courseFiles}/shipments.csv), [shipment-scans.jsonl](${courseFiles}/shipment-scans.jsonl) và [routes.csv](${courseFiles}/routes.csv) vào cùng thư mục mới. Lưu mã thành report.py rồi chạy python report.py trong thư mục đó. Tệp là dữ liệu giả lập chụp tại một thời điểm, không phải nguồn cập nhật liên tục. Mã lấy thời gian cam kết từ danh sách điều phối, bỏ qua cột thời gian thực tế trùng thông tin và chỉ đo kết quả từ bản ghi đã giao hợp lệ.`,
          )[lang],
          b(
            "Check uniqueness first. A left join keeps the manifest in scope. A row has exactly one delivery state: measured, pending, no scan, invalid scan, or conflicting hub. Invalid takes precedence over conflict. Missing route is a separate flag and can overlap any state. The anti join counts scan-only IDs outside the manifest without including them in performance. Only collect the small hub and state summaries, not the underlying shipment records.",
            "Kiểm tra khóa không trùng trước. Nối trái giữ nguyên phạm vi danh sách điều phối. Mỗi đơn chỉ có một trạng thái: có số đo, đang đi, không có bản ghi quét, bản ghi quét không hợp lệ hoặc sai điểm trung chuyển. Nếu có cả lỗi dữ liệu và mâu thuẫn, ưu tiên ghi lỗi dữ liệu. Thiếu tuyến là cờ riêng và có thể đi cùng mọi trạng thái. Phép nối loại trừ đếm mã chỉ có ở nguồn quét mà không đưa chúng vào tỷ lệ giao hàng. Chỉ lấy bảng tổng hợp nhỏ theo điểm và trạng thái về máy điều phối, không lấy toàn bộ vận đơn.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "Each hub has four manifest shipments: three measured, two confirmed on time, and one pending. SOUTH additionally has two unlisted routes; those are not necessarily the two late or pending orders. Scan-only IDs 009 and 010 are invalid but outside the manifest. Neither changes the eight-order denominator. The CSV is the decision evidence; run.json records the input fingerprints and runtime used to produce it.",
            "Mỗi điểm có bốn vận đơn trong danh sách: ba đơn có số đo, hai đơn xác nhận đúng hẹn và một đơn đang đi. SOUTH còn có hai đơn không tìm thấy tuyến; không thể từ số đó kết luận chúng là các đơn trễ hay đang đi. Hai mã 009 và 010 chỉ có ở nguồn quét, đều không hợp lệ và nằm ngoài danh sách. Chúng không làm đổi mẫu số tám đơn. Tệp CSV là bằng chứng dùng cho quyết định; run.json ghi dấu vân tay tệp đầu vào cùng phiên bản môi trường chạy.",
          )[lang],
          pythonFence(reportCode),
          outputFence(reportOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Same totals do not prove the same inputs",
          "Tổng số giống nhau không chứng minh đầu vào giống nhau",
        ),
        variation: b(
          "If the only edit is changing the unused WEST route distance, the hub table is unchanged but the routes fingerprint changes. Copy the same three files and report.py into a second empty folder and compare both output files. For this tiny exercise the script hashes input files on the driver; in production use a versioned, immutable storage snapshot and its manifest rather than reading huge files there. Matching hashes establish byte identity, not accuracy of the source.",
          "Nếu chỉ đổi quãng đường của tuyến WEST không được dùng, bảng theo điểm vẫn y nguyên nhưng dấu vân tay của tệp tuyến đổi. Chép cùng ba tệp và report.py sang thư mục trống thứ hai rồi so cả hai tệp kết quả. Bài nhỏ nên mã đọc tệp để tính dấu vân tay trên máy điều phối; khi triển khai thật, dùng bản dữ liệu lưu cố định có phiên bản và bản kê, không gom tệp lớn về máy đó. Dấu vân tay khớp chứng minh nội dung tệp giống nhau từng byte, không chứng minh dữ liệu đúng.",
        )[lang],
        practice: [
          b(
            "In a fresh copy, change scan 003's hub to NORTH without changing the manifest. Rerun. Record which SOUTH counts move, which stay fixed and whether you would investigate service performance or reconcile the data first.",
            "Trong bản sao mới, đổi điểm của bản ghi quét 003 thành NORTH nhưng không sửa danh sách điều phối. Chạy lại. Ghi rõ số đếm nào của SOUTH thay đổi, số nào giữ nguyên, và nên điều tra hiệu suất giao hàng hay đối chiếu dữ liệu trước.",
          ),
          b(
            "SOUTH retains four orders, one pending, and two without route matches. Measured falls from three to two, on time from two to one, and conflict rises to one. The apparent rate changes from 2/3 to 1/2 without any demonstrated deterioration in delivery. Reconcile the conflict before acting on the change.",
            "SOUTH giữ bốn đơn, một đơn đang đi và hai đơn không khớp tuyến. Số có số đo giảm từ ba xuống hai, số đúng hẹn từ hai xuống một, số mâu thuẫn tăng lên một. Tỷ lệ quan sát giảm từ 2/3 xuống 1/2 nhưng chưa có bằng chứng giao hàng chậm hơn. Hãy đối chiếu bản ghi mâu thuẫn trước khi hành động.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "If a scan-only ID contains a valid delivery time, where should it appear?",
    "Nếu một mã chỉ có trong nguồn quét và có thời gian giao hợp lệ, nên ghi ở đâu?",
  ),
  [
    b(
      "In the scan-only audit, outside the manifest's performance denominator.",
      "Trong phần đối chiếu mã chỉ có ở nguồn quét, không tính vào mẫu số báo cáo vận đơn.",
    ),
    b(
      "As an extra measured shipment in the manifest hub summary.",
      "Là một đơn có số đo bổ sung trong bảng điều phối theo điểm.",
    ),
    b(
      "As a duplicate manifest row.",
      "Là một dòng bị trùng trong danh sách điều phối.",
    ),
  ],
  { correct: 0, minutes: 42 },
);

export const analyticsReport = {
  key: "reproducible-report",
  title: b("Reproducible reporting", "Lập báo cáo có thể chạy lại"),
  lessons: [
    sectionBrief(
      b(
        "Which evidence can support a dispatch decision?",
        "Bằng chứng nào đủ để ra quyết định điều phối?",
      ),
      [
        b(
          "Reconcile a manifest, a scan snapshot and a route table",
          "Đối chiếu danh sách điều phối, dữ liệu quét và bảng tuyến",
        ),
        b(
          "Publish count checks and input fingerprints",
          "Công bố số đếm đối chiếu và dấu vân tay đầu vào",
        ),
        b(
          "Separate a change in evidence from a change in performance",
          "Phân biệt thay đổi trong bằng chứng với thay đổi hiệu suất",
        ),
        b(
          "Rerun notebook logic from a fresh command-line process",
          "Chạy lại logic notebook từ một tiến trình dòng lệnh mới",
        ),
        b(
          "Verify a complete report version before switching readers to it",
          "Đối chiếu đủ tệp của phiên bản trước khi chuyển người đọc sang bản đó",
        ),
        b(
          "Check the approved change by hub, then protect the current head and in-flight reads",
          "Đối chiếu lần sửa đã duyệt theo điểm, rồi bảo vệ bản hiện hành và các lượt đọc đang chạy",
        ),
        b(
          "Separate format drift from changed results and audit release checks with independent evidence",
          "Phân biệt đổi định dạng với đổi số liệu và kiểm tra bước chặn công bố bằng bằng chứng độc lập",
        ),
        b(
          "Present evidence with its denominators, choose an investigation and rehearse a clean handoff",
          "Trình bày bằng chứng kèm mẫu số, chọn việc cần kiểm tra và diễn tập bàn giao",
        ),
        b(
          "Verify report rollups and state which findings would change the next action",
          "Đối chiếu các cấp tổng hợp và nêu kết quả nào sẽ làm đổi việc cần làm tiếp",
        ),
      ],
      b(
        "Two teams must reproduce a hub report before using it to decide what to investigate.",
        "Hai nhóm phải chạy lại được cùng một báo cáo trước khi dùng nó để chọn việc cần điều tra.",
      ),
      b(
        "Produce the same evidence from clean inputs, then explain which decision would change if a scan were corrected.",
        "Tạo lại cùng bằng chứng từ đầu vào sạch, rồi giải thích quyết định nào có thể đổi nếu chỉnh một bản ghi quét.",
      ),
    ),
    readingReport,
    reconcileCoding,
    readingNotebookToScript,
    readingReportFormatParity,
    readingReportChangeAudit,
    readingReportIndependentCheck,
    reportEvidenceCoding,
    readingPublishVersion,
    publishVersionCoding,
    readingReportPublishCas,
    readingReportRetention,
    readingReportNegativeControls,
    reportHeadCoding,
    readingReportDecisionTable,
    readingReportRollupParity,
    reportRollupCoding,
    readingReportDecisionRules,
    readingReportActionSensitivity,
    reportShiftCoding,
    readingReportFlagOverlap,
    readingReportCleanRoom,
    readingReportProjectRehearsal,
  ],
} as const;
