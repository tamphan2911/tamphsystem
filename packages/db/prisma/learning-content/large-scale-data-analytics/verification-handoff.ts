import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, courseFiles, outputFence, pythonFence } from "./contract";

export const verificationHandoffCode = `import csv
import io
import json
import sys
from collections import Counter
from fractions import Fraction
from hashlib import sha256
from pathlib import Path

if len(sys.argv) != 5:
    raise SystemExit("usage: build_handoff.py input.csv evidence.json numerator denominator")
source, destination = map(Path, sys.argv[1:3])
numerator, denominator = map(int, sys.argv[3:])
if not 0 <= numerator <= denominator or denominator <= 0:
    raise ValueError("invalid target")
target = Fraction(numerator, denominator)

# Fingerprint and parse the exact same bytes.
raw = source.read_bytes()
rows = csv.DictReader(io.StringIO(raw.decode("utf-8"), newline=""), strict=True)
if rows.fieldnames != ["shipment_id", "hub", "status"]:
    raise ValueError("invalid header")
ids = set()
counts = Counter()
for row in rows:
    shipment = row["shipment_id"]
    if (None in row or not shipment or not row["hub"]
            or row["status"] not in {"O", "L", "?"} or shipment in ids):
        raise ValueError(f"invalid or duplicate shipment on line {rows.line_num}")
    ids.add(shipment)
    counts[row["status"]] += 1
total = len(ids)
if not total:
    raise ValueError("empty manifest")

low = Fraction(counts["O"], total)
high = Fraction(counts["O"] + counts["?"], total)
decision = "meets" if low >= target else "below" if high < target else "unresolved"
report = {
    "schema_version": 1,
    "status_rule": "verified-binary-v1",
    "input_sha256": sha256(raw).hexdigest(),
    "target": str(target),
    "counts": {"total": total, "on_time": counts["O"], "late": counts["L"], "unresolved": counts["?"]},
    "bounds": [str(low), str(high)],
    "decision": decision,
}
payload = (json.dumps(report, sort_keys=True, indent=2) + "\\n").encode("utf-8")
destination.parent.mkdir(parents=True, exist_ok=True)
with destination.open("xb") as output:
    output.write(payload)
print(f"{total} shipments; bounds {low}..{high}; {decision}")`;

export const verificationHandoffOutput =
  "8 shipments; bounds 5/8..7/8; unresolved";

export const readingVerificationHandoff = note(
  "hand-off-and-independently-rerun-a-local-verification-report",
  b(
    "Hand off a local report someone else can rerun",
    "Bàn giao báo cáo để người khác tự chạy lại",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Send enough evidence for a colleague to verify the result without using your working directory. A useful handoff identifies the exact input bytes, the rule and target, the command, and the expected result. A byte fingerprint detects differences against a trusted reference. It does not prove who published the data or whether the source confirmations are right.",
          "Bàn giao đủ để đồng nghiệp kiểm tra mà không cần vào thư mục làm việc của bạn. Hồ sơ cần chỉ rõ tệp đầu vào, quy tắc và mục tiêu, lệnh chạy, cùng kết quả mong đợi. Mã băm giúp phát hiện tệp khác với bản đối chiếu đáng tin; nó không chứng minh ai phát hành dữ liệu hay các xác nhận gốc có đúng không.",
        )[lang],
        method: [
          b(
            "Download the synthetic roster below. Save the code as build_handoff.py alongside it, and use Python 3.12 (standard library only). Each row is one distinct shipment; IDs are text, and O, L and ? mean confirmed on time, confirmed late and unresolved. The CSV already contains reconciled statuses. This script validates their shape and records the rule ID; it does not derive statuses from scan times.",
            "Tải danh sách giả lập bên dưới. Lưu mã thành build_handoff.py cạnh tệp đó và dùng Python 3.12 (chỉ thư viện chuẩn). Mỗi dòng là một vận đơn riêng; mã đơn là chuỗi. O, L và ? lần lượt là xác nhận đúng hẹn, xác nhận trễ và chưa rõ. CSV đã có trạng thái sau đối soát. Mã chỉ kiểm tra cấu trúc và ghi mã quy tắc, không tự suy ra trạng thái từ giờ quét.",
          )[lang],
          b(
            `[Download the verification roster CSV](${courseFiles}/verification-handoff.csv)`,
            `[Tải CSV danh sách vận đơn cần đối soát](${courseFiles}/verification-handoff.csv)`,
          )[lang],
        ].join("\n\n"),
        worked: [
          pythonFence(verificationHandoffCode),
          "\`\`\`sh\npython build_handoff.py verification-handoff.csv first/evidence.json 3 4\npython build_handoff.py verification-handoff.csv rerun/evidence.json 3 4\npython -c \"from pathlib import Path; print(Path('first/evidence.json').read_bytes() == Path('rerun/evidence.json').read_bytes())\"\n\`\`\`",
          outputFence(
            verificationHandoffOutput +
              "\n" +
              verificationHandoffOutput +
              "\nTrue",
          ),
          b(
            "The 3/4 target requires six successes. The file has five confirmed on time, one confirmed late and two unresolved. Give your colleague the input, a pinned script version (for example, a commit ID), the command including 3 4, this expected count and range, and the original evidence.json through a trusted channel. They should rerun in an empty directory, compare the exact input fingerprint first, then compare counts, bounds and decision.",
            "Mục tiêu 3/4 cần sáu đơn đúng hẹn. Tệp có năm đơn xác nhận đúng hẹn, một đơn xác nhận trễ và hai đơn chưa rõ. Gửi cho đồng nghiệp tệp đầu vào, phiên bản mã cố định (chẳng hạn mã commit), lệnh có tham số 3 4, số đếm và hai cận dự kiến, cùng evidence.json gốc qua kênh tin cậy. Người nhận nên chạy trong thư mục trống, đối chiếu mã băm đầu vào trước rồi so số đếm, hai cận và kết luận.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "A byte difference does not always change the metric",
          "Tệp khác chưa chắc làm chỉ tiêu thay đổi",
        ),
        variation: b(
          "Reverse the data-row order, retaining the header. The fingerprint changes, but the result does not. That is a provenance mismatch, not evidence of a new delivery outcome. If someone instead changes a status, review both the fingerprint and the changed rows. The exclusive open guards against replacing an existing evidence file; this small lab does not provide atomic publication or crash recovery.",
          "Đảo thứ tự các dòng dữ liệu, giữ nguyên dòng tiêu đề. Mã băm thay đổi nhưng số liệu không đổi. Đây là sai khác ở tệp nguồn, chưa phải bằng chứng kết quả giao hàng thay đổi. Nếu có người sửa trạng thái, cần xem cả mã băm lẫn các dòng đã sửa. Chế độ mở tệp ngăn ghi đè hồ sơ cũ; bài này không bảo đảm công bố nguyên tử hay khôi phục khi máy lỗi.",
        )[lang],
        practice: [
          b(
            "Make a corrected copy in which 006 is confirmed on time. Generate evidence in a fresh directory. Compare the new count, bounds and decision to the original. Then try duplicating ID 001 in another copy: what should be written?",
            "Tạo bản đã sửa, trong đó xác nhận 006 đúng hẹn. Ghi hồ sơ vào thư mục mới. So số đếm, hai cận và kết luận với bản gốc. Sau đó thử lặp mã 001 ở một bản khác: chương trình được phép ghi gì?",
          ),
          b(
            "With 006 verified, the range is 3/4 to 7/8 and the target is established. Keep both fingerprints. The duplicate input is rejected before writing any evidence; a row count is not a substitute for the unique-ID check.",
            "Khi xác nhận 006, hai cận là 3/4 và 7/8, nên chắc chắn đạt mục tiêu. Giữ cả hai mã băm. Bản có mã trùng bị từ chối trước khi ghi hồ sơ; đếm dòng không thay được bước kiểm tra trùng mã.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "A colleague reproduces the counts but the input fingerprint is different. What should they report?",
    "Đồng nghiệp chạy lại ra cùng số đếm nhưng mã băm đầu vào khác. Nên báo gì?",
  ),
  [
    b(
      "The result matched, but the exact input could not be verified.",
      "Số liệu khớp, nhưng chưa xác nhận được đúng tệp đầu vào.",
    ),
    b(
      "The original input is verified because the counts match.",
      "Tệp gốc đã được xác nhận vì số đếm khớp.",
    ),
    b(
      "The different fingerprint proves that the on-time status of a shipment changed.",
      "Mã băm khác chứng minh có đơn đổi trạng thái đúng hẹn.",
    ),
  ],
  { correct: 0, minutes: 40 },
);
