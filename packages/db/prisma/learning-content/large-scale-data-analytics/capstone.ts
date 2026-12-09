import { analyticsProjectSessionId } from "../../../../../apps/web/sites/learn/lib/projectRules";
import { courseFiles } from "./contract";

export const analyticsCapstone = {
  id: analyticsProjectSessionId,
  type: "PROJECT" as const,
  title: "Dispatch audit: decide what to investigate first",
  titleVi: "Đối chiếu vận đơn: chọn việc cần điều tra trước",
  estimatedMinutes: 135,
  content: `## Your assignment

You have one shift to investigate either a delivery problem or a data feed problem. Write a 500–800 word decision brief in English or Vietnamese, with one labeled chart or table. Submit a separate PDF appendix with selectable code, the run commands, and enough outputs for another analyst to rerun your work. Use the local Spark environment: Python 3.12, Java 17, and \`python -m pip install pyspark==3.5.10\` in an isolated environment. This is a distinct synthetic case; the answers from the worked example do not apply.

## Data and reporting rules

| File | Unit and relevant fields |
| --- | --- |
| [Project manifest](${courseFiles}/project-manifest.csv) | One dispatched shipment per row. Keep \`shipment_id\` as a string. \`promised_hours\` is a positive number of hours. |
| [Project scans](${courseFiles}/project-scans.jsonl) | One snapshot row per scanned shipment. \`scan.hours\` is elapsed hours; zero is valid. \`scan.status\` is delivered or in transit. |
| [Project routes](${courseFiles}/project-routes.csv) | One lookup row per hub and service. \`route_km\` is kilometers; blank means a known route with no listed distance. |

1. Validate shipment IDs in both sources and the composite route key. Use Spark SQL or DataFrames. The manifest sets the population. Keep rows without a scan or a route and list the scan-only IDs separately.
2. Assign one delivery state per manifest shipment: valid delivery, valid in transit, no scan, invalid scan, or conflicting hub. A delivered scan without non-negative hours is invalid. Invalid takes precedence over a hub conflict. A nonmatching hub on an otherwise valid scan is a conflict; do not count its hours. A shipment is known on time only if valid delivery hours do not exceed the promise.
3. For each hub, show total, measured, known on time, unmeasured by reason, unmatched route, and matched but missing distance. State both denominators: measured divided by all shipments, and on time divided by measured. Reconcile the state counts to the totals. Handle a zero denominator without reporting 0%.
4. Save your input hashes and runtime versions. Rerun from a fresh working folder and compare the output counts. Then test one change separately: correct the hub in scan 0907 from DELTA to COAST, leaving the manifest and original input files untouched. State which counts and reported rates change, and which do not.

## Decision and submission

Recommend one investigation, name who should perform it and what record would change your decision. Explain a reasonable alternative and why the current evidence does not yet support it. Do not claim that a missing scan was late or that a change in a reported rate proves a change in operations.

Submit the brief and appendix as separate PDFs. Include the runnable Spark script as selectable text in the appendix, not a screenshot. The instructor scores reconciliation, metrics and coverage, reproduction, the decision, and the change check on five criteria worth two points each.`,
  contentVi: `## Nhiệm vụ

Bạn có một ca làm việc để điều tra vấn đề giao hàng hoặc lỗi nguồn dữ liệu. Viết bản đề xuất 500–800 từ bằng tiếng Việt hoặc tiếng Anh, có một bảng hoặc biểu đồ ghi nhãn rõ. Nộp tệp PDF riêng làm phụ lục, gồm mã có thể sao chép, lệnh chạy và kết quả để người khác chạy lại. Dùng Spark trên máy với Python 3.12, Java 17; cài trong môi trường riêng bằng \`python -m pip install pyspark==3.5.10\`. Đây là bộ dữ liệu giả lập khác, không dùng đáp án của ví dụ đã giải.

## Dữ liệu và quy tắc báo cáo

| Tệp | Đơn vị từng dòng và trường cần dùng |
| --- | --- |
| [Danh sách điều phối](${courseFiles}/project-manifest.csv) | Mỗi dòng là một vận đơn đã điều phối. Giữ \`shipment_id\` dưới dạng chuỗi. \`promised_hours\` là số giờ cam kết, lớn hơn 0. |
| [Dữ liệu quét](${courseFiles}/project-scans.jsonl) | Mỗi dòng là trạng thái chụp tại một thời điểm của một vận đơn có lượt quét. \`scan.hours\` là thời gian thực tế tính bằng giờ; số 0 vẫn hợp lệ. \`scan.status\` cho biết đã giao hay đang đi. |
| [Bảng tuyến](${courseFiles}/project-routes.csv) | Mỗi dòng ứng với một cặp điểm trung chuyển và dịch vụ. \`route_km\` tính bằng kilômét; ô trống nghĩa là biết tuyến nhưng chưa có quãng đường. |

1. Kiểm tra mã vận đơn trong cả hai nguồn và khóa ghép của bảng tuyến. Dùng Spark SQL hoặc DataFrame. Lấy danh sách điều phối làm phạm vi báo cáo. Giữ các đơn không có dữ liệu quét hoặc không tìm thấy tuyến; liệt kê riêng mã chỉ có ở nguồn quét.
2. Gán đúng một trạng thái cho mỗi đơn: đã giao hợp lệ, đang đi hợp lệ, không có dữ liệu quét, dữ liệu quét không hợp lệ hoặc sai điểm trung chuyển. Đơn đã giao mà thiếu số giờ hoặc có số giờ âm là không hợp lệ. Ưu tiên ghi lỗi dữ liệu trước mâu thuẫn điểm trung chuyển. Nếu lượt quét hợp lệ nhưng điểm không khớp thì ghi mâu thuẫn, không dùng số giờ đó. Chỉ xác nhận đúng hẹn khi đơn đã giao hợp lệ và thời gian không vượt cam kết.
3. Theo mỗi điểm, ghi tổng số đơn, số có số đo, số xác nhận đúng hẹn, số thiếu số đo theo lý do, số không khớp tuyến và số khớp tuyến nhưng thiếu quãng đường. Nêu rõ hai mẫu số: tỷ lệ có số đo chia cho tổng số đơn; tỷ lệ đúng hẹn chia cho số có số đo. Đối chiếu các trạng thái với tổng số. Khi mẫu số bằng 0, không báo tỷ lệ 0%.
4. Lưu dấu vân tay đầu vào và phiên bản môi trường chạy. Chạy lại từ thư mục mới rồi so các số đếm. Sau đó thử riêng một thay đổi: sửa điểm của bản ghi quét 0907 từ DELTA sang COAST, giữ nguyên danh sách điều phối và các tệp đầu vào gốc. Nêu số đếm và tỷ lệ nào thay đổi, số nào giữ nguyên.

## Đề xuất và nộp bài

Chọn việc cần điều tra trước, nêu ai nên thực hiện và bằng chứng nào sẽ khiến bạn đổi hướng. Nêu một phương án khác hợp lý và giải thích vì sao bằng chứng hiện có chưa ủng hộ phương án đó. Không coi đơn thiếu lượt quét là giao trễ, cũng không suy từ tỷ lệ báo cáo thay đổi rằng vận hành đã thay đổi.

Nộp bản đề xuất và phụ lục dưới dạng hai tệp PDF riêng. Trong phụ lục, đưa mã Spark có thể sao chép thay vì ảnh chụp màn hình. Giảng viên chấm năm tiêu chí, mỗi tiêu chí hai điểm: đối chiếu dữ liệu, chỉ tiêu và mức độ có số đo, khả năng chạy lại, quyết định và kiểm tra thay đổi.`,
};
