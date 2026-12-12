import { b } from "./contract";
import {
  jsonExample,
  type AnalyticsNotebookGroup,
} from "./notebook-companions";
import { publishVersionCoding } from "./publish-version-coding";
import { reconcileCoding } from "./reconcile-coding";
import { reportEvidenceCoding } from "./report-evidence-coding";
import { reportHeadCoding } from "./report-head-coding";
import { reportRollupCoding } from "./report-rollup-coding";
import { reportShiftCoding } from "./report-shift-coding";

export const analyticsReportNotebooks: AnalyticsNotebookGroup = {
  moduleKey: "reproducible-report",
  filePrefix: "reporting",
  multilineInput: true,
  plans: [
    {
      exercise: reconcileCoding,
      sample: jsonExample(
        {
          manifest: [
            ["071", "DOCK", 5],
            ["072", "DOCK", 8],
            ["073", "DOCK", 7],
            ["074", "DOCK", 3],
            ["075", "YARD", 6],
          ],
          scans: [
            ["071", "DOCK", "delivered", 0],
            ["072", "DOCK", "in_transit", null],
            ["073", "YARD", "lost", -1],
            ["075", "DOCK", "delivered", 6],
            ["099", "YARD", "lost", null],
          ],
        },
        "DOCK:4,1,1,1,1,1,0\nYARD:1,0,0,0,0,0,1\nSCAN_ONLY:099",
      ),
      explanation: b(
        "Use the manifest as the population. Validate both ID lists before reporting, and apply the scan checks in order. Report scan-only IDs separately even when their scans are invalid.",
        "Dùng danh sách điều phối làm tập đơn cần đối chiếu. Kiểm tra mã trùng ở cả hai danh sách trước khi lập báo cáo, rồi xét các quy tắc theo thứ tự. Liệt kê riêng mã chỉ có ở nhật ký, kể cả khi lượt quét đó không hợp lệ.",
      ),
      walkthrough: b(
        "The scan for `073` has a wrong hub and an invalid status; count it once as invalid. `075` has a valid scan but the wrong hub, so it is a conflict at YARD. `071` has measured zero and counts as on time. The unlisted `099` still appears under `SCAN_ONLY`.",
        "Lượt quét của `073` vừa sai điểm vừa có trạng thái không hợp lệ; chỉ đếm vào nhóm không hợp lệ. `075` có lượt quét hợp lệ nhưng sai điểm, nên là trường hợp mâu thuẫn ở YARD. Thời gian của `071` bằng 0 và được tính là đúng hẹn. `099` không có trong danh sách điều phối nhưng vẫn xuất hiện ở `SCAN_ONLY`.",
      ),
      program: `from collections import defaultdict

def report():
    manifest = {key: (hub, promise) for key, hub, promise in data["manifest"]}
    if len(manifest) != len(data["manifest"]):
        print("DUPLICATE MANIFEST")
        return
    scans = {key: (hub, status, hours) for key, hub, status, hours in data["scans"]}
    if len(scans) != len(data["scans"]):
        print("DUPLICATE SCAN")
        return

    totals = defaultdict(lambda: [0] * 7)
    for key, (hub, promise) in manifest.items():
        counts = totals[hub]
        counts[0] += 1
        if key not in scans:
            counts[4] += 1
            continue
        scan_hub, status, hours = scans[key]
        invalid = (status not in ("delivered", "in_transit") or
                   (hours is not None and hours < 0) or
                   (status == "delivered" and hours is None))
        if invalid:
            counts[5] += 1
        elif scan_hub != hub:
            counts[6] += 1
        elif status == "in_transit":
            counts[3] += 1
        else:
            counts[1] += 1
            counts[2] += hours <= promise

    for hub, counts in sorted(totals.items()):
        print(hub + ":" + ",".join(map(str, counts)))
    extras = sorted(scans.keys() - manifest.keys())
    print("SCAN_ONLY:" + (",".join(extras) or "NONE"))

report()`,
    },
    {
      exercise: reportEvidenceCoding,
      sample: jsonExample(
        {
          reference: [
            ["007", "UNKNOWN"],
            ["7", "ON"],
            ["012", "LATE"],
            ["019", "ON"],
          ],
          report: [
            ["007", "UNKNOWN"],
            ["7", "LATE"],
            ["016", "UNKNOWN"],
            ["019", "ON"],
          ],
        },
        "012:LATE->ABSENT\n016:ABSENT->UNKNOWN\n7:ON->LATE",
      ),
      explanation: b(
        "Reject duplicate IDs before indexing. Compare presence and state over the union of the original string IDs. `UNKNOWN` means a row exists; `ABSENT` means it does not.",
        "Báo lỗi mã trùng trước khi lập bảng tra. Dùng hợp các mã chuỗi gốc để so cả sự có mặt lẫn trạng thái. `UNKNOWN` là có dòng nhưng chưa biết kết quả; `ABSENT` là không có dòng.",
      ),
      walkthrough: b(
        "`007` is unchanged and is not the same ID as `7`. The candidate drops `012`, adds an unresolved `016`, and changes `7` from on time to late. All three differences should be visible despite the equal number of rows.",
        "`007` không đổi và không phải cùng mã với `7`. Bảng cần kiểm tra bỏ `012`, thêm `016` chưa rõ kết quả, và đổi `7` từ đúng hẹn sang trễ. Cả ba sai lệch đều phải hiện dù hai bảng có cùng số dòng.",
      ),
      program: `def audit():
    indexed = {}
    for label in ("reference", "report"):
        rows = data[label]
        indexed[label] = dict(rows)
        if len(indexed[label]) != len(rows):
            print("INVALID:" + label)
            return
    reference, report = indexed["reference"], indexed["report"]
    differences = []
    for key in sorted(reference.keys() | report.keys()):
        old = reference.get(key, "ABSENT")
        new = report.get(key, "ABSENT")
        if old != new:
            differences.append(f"{key}:{old}->{new}")
    print("\\n".join(differences) if differences else "MATCH")

audit()`,
    },
    {
      exercise: publishVersionCoding,
      sample: jsonExample(
        {
          required: ["summary", "evidence"],
          commits: ["r1", "r9", "r2"],
          manifests: {
            r1: { summary: "a1", evidence: "b1" },
            r9: { summary: "a9", evidence: "b9" },
            r2: { summary: "a2", evidence: "b2" },
            staged: { summary: "as", evidence: "bs" },
          },
          observed: [
            ["r2", "summary", "a2"],
            ["staged", "summary", "as"],
            ["r9", "summary", "a9"],
            ["r2", "evidence", "b2"],
            ["r9", "evidence", "b9"],
            ["r2", "evidence", "b2"],
            ["staged", "evidence", "bs"],
          ],
        },
        "VISIBLE:r9\nSKIPPED:r2",
      ),
      explanation: b(
        "Read commits newest first in their recorded order. For each version, compare the required filenames, the number of observations, and the checksum mapping. A duplicate row does not become valid because a dictionary drops it.",
        "Duyệt các bản đã công bố từ mới đến cũ theo thứ tự ghi nhận. Với mỗi bản, so danh sách tên tệp bắt buộc, số dòng quan sát và mã kiểm tra từng tệp. Không được coi dòng trùng là hợp lệ chỉ vì bảng tra đã gộp nó đi.",
      ),
      walkthrough: b(
        "`r2` is the newest commit even though its label sorts before `r9`. It has two observations for evidence and must be skipped. `r9` passes. Do not inspect the older `r1`, and do not release `staged` because it has no commit.",
        "`r2` là bản công bố mới nhất dù mã của nó đứng trước `r9` khi sắp theo chữ. Nó có hai dòng quan sát cho tệp evidence nên phải bỏ qua. `r9` đạt. Không cần xét tiếp `r1`, và không được công bố `staged` vì bản này chưa có lần ghi nhận công bố.",
      ),
      program: `from collections import defaultdict

required = set(data["required"])
observed_by_version = defaultdict(list)
for version, name, checksum in data["observed"]:
    observed_by_version[version].append((name, checksum))

def verified(version):
    manifest = data["manifests"].get(version)
    if manifest is None or set(manifest) != required:
        return False
    observed = observed_by_version[version]
    return len(observed) == len(required) and dict(observed) == manifest

visible, skipped = "NONE", []
for version in reversed(data["commits"]):
    if verified(version):
        visible = version
        break
    skipped.append(version)
print(f"VISIBLE:{visible}")
print("SKIPPED:" + (",".join(skipped) or "NONE"))`,
    },
    {
      exercise: reportHeadCoding,
      sample: jsonExample(
        {
          head: [4, "port", 8],
          requests: [
            [4, "yard", 9],
            [4, "yard", 9],
            [4, "new", 10],
            [5, "old", 9],
            [5, "yard", 10],
          ],
        },
        "published:g5:yard:r9\nalready-current:g5:yard:r9\nstale-head:g5:yard:r9\nold-evidence:g5:yard:r9\npublished:g6:yard:r10",
      ),
      explanation: b(
        "Compare the full build identity first, then the expected generation, then the source revision. Only successful publication advances the head.",
        "So cả tên bản và phiên bản dữ liệu trước, rồi mới xét số thế hệ dự kiến và phiên bản dữ liệu gửi đến. Chỉ lần công bố thành công mới cập nhật bản đang hiển thị.",
      ),
      walkthrough: b(
        "The second request retries a build already visible and succeeds as `already-current`, even with the old generation. A different revision under the same label is not the same build: the last request publishes `yard` with revision 10 and advances the generation.",
        "Yêu cầu thứ hai gửi lại đúng bản đang hiển thị nên nhận `already-current` dù dùng số thế hệ cũ. Cùng tên nhưng khác phiên bản dữ liệu là hai bản khác nhau: yêu cầu cuối công bố `yard` với phiên bản dữ liệu 10 và tăng số thế hệ.",
      ),
      program: `generation, active, revision = data["head"]
requests = data["requests"]
for expected, candidate, source in requests:
    if (candidate, source) == (active, revision):
        result = "already-current"
    elif expected != generation:
        result = "stale-head"
    elif source <= revision:
        result = "old-evidence"
    else:
        generation += 1
        active, revision = candidate, source
        result = "published"
    print(f"{result}:g{generation}:{active}:r{revision}")
if not requests:
    print(f"no-requests:g{generation}:{active}:r{revision}")`,
    },
    {
      exercise: reportRollupCoding,
      sample: jsonExample(
        {
          detail: [
            ["DOCK", "fast", 5, 4, 3],
            ["DOCK", "bulk", 2, 0, 0],
            ["YARD", "bulk", 0, 0, 0],
          ],
          claimed: [
            ["DOCK", 7, 4, 3],
            ["ALL", 7, 4, 2],
            ["TEMP", 0, 0, 0],
          ],
        },
        "ALL:expected=7,4,3;claimed=7,4,2\nTEMP:expected=ABSENT;claimed=0,0,0\nYARD:expected=0,0,0;claimed=ABSENT",
      ),
      explanation: b(
        "Add the three integer counts independently from the detail rows, once by hub and once for the fleet. Compare the union of expected and claimed labels without filling missing rows with zeros.",
        "Cộng riêng ba số đếm từ các dòng chi tiết, một lần theo điểm và một lần cho toàn bộ mạng lưới. Đối chiếu hợp các nhãn ở hai phía, không tự điền dòng còn thiếu bằng các số 0.",
      ),
      walkthrough: b(
        "The DOCK counts agree and are not printed. `ALL` is off by one on-time shipment. An explicit zero-count YARD is expected but absent in the claim; TEMP is the opposite. Neither discrepancy can be detected by comparing rates alone.",
        "Các số đếm của DOCK khớp nên không in. Dòng `ALL` lệch một đơn đúng hẹn. Kết quả tính lại có dòng YARD với toàn số 0 nhưng báo cáo thiếu dòng này; TEMP thì ngược lại. Chỉ so tỷ lệ sẽ không phát hiện được hai trường hợp đó.",
      ),
      program: `expected = {"ALL": [0, 0, 0]}
for hub, _, *counts in data["detail"]:
    for key in (hub, "ALL"):
        bucket = expected.setdefault(key, [0, 0, 0])
        for i, count in enumerate(counts):
            bucket[i] += count

claimed = {hub: counts for hub, *counts in data["claimed"]}
def display(counts):
    return "ABSENT" if counts is None else ",".join(map(str, counts))

differences = []
for hub in sorted(expected.keys() | claimed.keys()):
    actual, submitted = expected.get(hub), claimed.get(hub)
    if actual != submitted:
        differences.append(f"{hub}:expected={display(actual)};claimed={display(submitted)}")
print("\\n".join(differences) if differences else "MATCH")`,
    },
    {
      exercise: reportShiftCoding,
      sample: jsonExample(
        {
          coverage: [3, 4],
          on_time: [2, 3],
          minimum_measured: 6,
          hubs: [
            ["YARD", 8, 4, 2],
            ["WEST", 8, 3, 3],
            ["SOFT", 4, 3, 0],
            ["NORTH", 8, 5, 0],
            ["CLOSED", 0, 0, 0],
          ],
        },
        "CLOSED:0/0,0/0,no-dispatches\nNORTH:5/8,5/5,check-evidence\nSOFT:3/4,3/3,insufficient-support\nWEST:6/8,3/6,review-delivery\nYARD:6/8,4/6,monitor",
      ),
      explanation: b(
        "Evaluate the rules in order. First check whether there are dispatches and enough evidence, then evaluate performance among measured shipments. Compare each ratio exactly and do not infer a cause from the resulting status.",
        "Xét các quy tắc theo thứ tự. Trước hết xem có vận đơn và đủ bằng chứng hay không, sau đó mới đánh giá kết quả trong nhóm có số đo. So từng tỷ lệ chính xác và không suy ra nguyên nhân chỉ từ trạng thái được chọn.",
      ),
      walkthrough: b(
        "NORTH is on time for 5 of 5 measured shipments but coverage is only 5/8, so check evidence first. SOFT meets coverage exactly but has fewer than six measured shipments. YARD meets both rate floors and the minimum exactly, so it remains under monitoring.",
        "NORTH có 5 trên 5 đơn có số đo đúng hẹn nhưng chỉ đo được 5 trên 8 đơn, nên kiểm tra bằng chứng trước. SOFT vừa đủ tỷ lệ có số đo nhưng chưa có sáu đơn được đo. YARD vừa đạt cả hai ngưỡng tỷ lệ và số đo tối thiểu, nên tiếp tục theo dõi.",
      ),
      program: `def below(n, d, threshold):
    floor_n, floor_d = threshold
    return n * floor_d < d * floor_n

def decide(total, measured, on_time):
    if not total:
        return "no-dispatches"
    if below(measured, total, data["coverage"]):
        return "check-evidence"
    if measured < data["minimum_measured"]:
        return "insufficient-support"
    if below(on_time, measured, data["on_time"]):
        return "review-delivery"
    return "monitor"

for hub, total, on_time, late in sorted(data["hubs"]):
    measured = on_time + late
    decision = decide(total, measured, on_time)
    print(f"{hub}:{measured}/{total},{on_time}/{measured},{decision}")
if not data["hubs"]:
    print("NO HUBS")`,
    },
  ],
};
