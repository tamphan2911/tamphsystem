import { allocationCoding } from "./allocation-coding";
import { chargeCoding } from "./charge-coding";
import { clockCoding } from "./clock-coding";
import { b } from "./contract";
import { handoffCoding } from "./handoff-coding";
import { intervalCoding } from "./interval-coding";
import {
  jsonExample,
  type AnalyticsNotebookGroup,
} from "./notebook-companions";
import { routeCoding } from "./route-coding";
import { snapshotCoding } from "./snapshot-coding";
import { temporalCoding } from "./temporal-coding";
import { historyCoding } from "./window-coding";

export const analyticsTransformNotebooks: AnalyticsNotebookGroup = {
  moduleKey: "dataframe-transforms",
  filePrefix: "transforms",
  multilineInput: true,
  plans: [
    {
      exercise: routeCoding,
      sample: jsonExample(
        {
          shipments: [
            ["061", "PORT", "rush", 8, 8],
            ["062", "PORT", "local", 6, 0],
            ["063", "PORT", "remote", 10, 11],
            ["064", "YARD", "rush", 8, null],
          ],
          routes: [
            ["PORT", "rush", null],
            ["PORT", "local", 0],
            ["YARD", "rush", 15],
          ],
        },
        "PORT:3,2,1,3,2\nYARD:1,1,1,0,0",
      ),
      explanation: b(
        "Check the route table for duplicate pairs before counting any shipments. Then keep every shipment and count a matched key separately from a known distance.",
        "Kiểm tra bảng tuyến có trùng cặp khóa hay không trước khi đếm. Sau đó giữ mọi vận đơn và đếm riêng số đơn khớp tuyến với số đơn có thông tin quãng đường.",
      ),
      walkthrough: b(
        "PORT has three orders. `rush` matches but lacks a distance, `local` matches and has a recorded distance of zero, and `remote` does not match. The unmatched shipment still contributes to the measured count because its elapsed time is known.",
        "PORT có ba vận đơn. `rush` khớp tuyến nhưng thiếu quãng đường; `local` khớp tuyến và có quãng đường ghi nhận bằng 0; `remote` không khớp tuyến. Đơn không khớp vẫn được đếm vào nhóm có số đo vì biết thời gian giao thực tế.",
      ),
      program: `from collections import defaultdict

def audit():
    routes = {}
    for hub, service, km in data["routes"]:
        key = (hub, service)
        if key in routes:
            print("DUPLICATE ROUTE")
            return
        routes[key] = km

    totals = defaultdict(lambda: [0, 0, 0, 0, 0])
    for _, hub, service, promise, actual in data["shipments"]:
        key = (hub, service)
        counts = totals[hub]
        counts[0] += 1
        counts[1] += key in routes
        counts[2] += routes.get(key) is not None
        if actual is not None:
            counts[3] += 1
            counts[4] += actual <= promise

    for hub, counts in sorted(totals.items()):
        print(hub + ":" + ",".join(map(str, counts)))
    if not totals:
        print("NO SHIPMENTS")

audit()`,
    },
    {
      exercise: temporalCoding,
      sample: jsonExample(
        {
          shipments: [
            ["1", "PORT", "local", 5],
            ["003", "PORT", "local", -1],
            ["001", "PORT", "local", 4],
            ["010", "PORT", "rush", 8],
          ],
          routes: [
            ["PORT", "local", "open", 5, null, 0],
            ["PORT", "rush", "trial", 1, 8, null],
            ["PORT", "local", "early", 0, 5, 10],
          ],
        },
        "001:early,10\n003:NO ROUTE,NA\n010:NO ROUTE,NA\n1:open,0",
      ),
      explanation: b(
        "Validate interval lengths before overlaps. After the reference is valid, look up the interval that contains each order's dispatch hour, including the start but not the end.",
        "Kiểm tra từng khoảng có thời gian bắt đầu và kết thúc hợp lệ trước khi xét chồng lấn. Khi bảng tuyến đã hợp lệ, tìm khoảng chứa giờ điều phối của từng đơn, tính cả điểm đầu nhưng không tính điểm cuối.",
      ),
      walkthrough: b(
        "At hour 5, `early` no longer applies and `open` has just started. Its distance is 0, not `NA`. The rush order at hour 8 has no match: `trial` ended at 8 and no later version is listed.",
        "Đúng giờ 5, `early` hết hiệu lực và `open` vừa có hiệu lực. Quãng đường của `open` là 0, không phải `NA`. Đơn rush lúc 8 giờ không có tuyến khớp: `trial` kết thúc ở giờ 8 và không có phiên bản nối tiếp.",
      ),
      program: `from collections import defaultdict

def report():
    routes = defaultdict(list)
    for hub, service, version, start, end, km in data["routes"]:
        if end is not None and end <= start:
            print("INVALID INTERVAL")
            return
        routes[hub, service].append((start, end, version, km))

    for intervals in routes.values():
        intervals.sort(key=lambda row: row[0])
        for previous, following in zip(intervals, intervals[1:]):
            end = previous[1]
            if end is None or end > following[0]:
                print("OVERLAP")
                return

    for ident, hub, service, when in sorted(data["shipments"]):
        for start, end, version, km in routes.get((hub, service), []):
            if start <= when and (end is None or when < end):
                print(f"{ident}:{version},{'NA' if km is None else km}")
                break
        else:
            print(f"{ident}:NO ROUTE,NA")
    if not data["shipments"]:
        print("NO SHIPMENTS")

report()`,
    },
    {
      exercise: historyCoding,
      sample: jsonExample(
        [
          ["005", "PORT", 5, 1, null, null],
          ["003", "PORT", 3, 8, 9, 6],
          ["001", "PORT", 1, 4, 0, 2],
          ["099", "YARD", 1, 8, null, null],
          ["004", "PORT", 4, 7, null, null],
          ["002", "PORT", 2, 10, 9, 5],
        ],
        "001:0,0\n002:1,1\n003:1,1\n004:1,1\n005:1,1\n099:0,0",
      ),
      explanation: b(
        "Sort each hub's dispatches, select the previous three rows first, then filter by outcome availability. Compare each retained outcome with that shipment's own promise.",
        "Sắp các đơn theo thứ tự điều phối tại từng điểm. Lấy tối đa ba đơn ngay trước đơn đang xét, rồi mới lọc theo thời điểm có kết quả. So thời gian thực tế với cam kết của chính đơn trước đó.",
      ),
      walkthrough: b(
        "For `005`, look at sequences 2, 3 and 4 only. The result for `002` is known at sequence 5 and its 9 hours meet its own 10-hour promise, not `005`'s 1-hour promise. `003` will not be known until sequence 6. Do not bring back `001` to replace either excluded row.",
        "Với `005`, chỉ xét các đơn ở vị trí 2, 3 và 4. Đến vị trí 5 đã biết kết quả của `002`: 9 giờ đạt cam kết 10 giờ của chính đơn đó, không so với cam kết 1 giờ của `005`. Kết quả `003` phải đến vị trí 6 mới biết. Không lấy thêm `001` để bù cho các đơn bị loại.",
      ),
      program: `from collections import defaultdict

by_hub = defaultdict(list)
for row in rows:
    by_hub[row[1]].append(row)

answers = {}
for dispatches in by_hub.values():
    dispatches.sort(key=lambda row: row[2])
    for i, (ident, _, seq, _, _, _) in enumerate(dispatches):
        known = on_time = 0
        for _, _, _, promise, elapsed, available in dispatches[max(0, i - 3):i]:
            if elapsed is not None and available <= seq:
                known += 1
                on_time += elapsed <= promise
        answers[ident] = known, on_time

for ident, (known, on_time) in sorted(answers.items()):
    print(f"{ident}:{known},{on_time}")
if not answers:
    print("NO SHIPMENTS")`,
    },
    {
      exercise: handoffCoding,
      sample: [
        [
          "shipment_id,hub,service,promised_hours,elapsed_hours",
          "301,PORT,rush,6,8",
          "302,PORT,rush,4,2",
          "303,PORT,local,6,",
          "304,YARD,local,4,0",
          "305,YARD,local,4,4",
          "",
        ].join("\n"),
        "PORT,local:1,0,0,NA\nPORT,rush:2,2,1,0\nYARD,local:2,2,0,-4",
      ],
      explanation: b(
        "Count every row, but compute gaps only for measured rows. Sum signed differences and track late shipments separately; a net gap of zero does not imply all deliveries were on time.",
        "Đếm tất cả các dòng, nhưng chỉ tính chênh lệch cho đơn có số đo. Cộng các chênh lệch có dấu và đếm riêng số đơn trễ. Tổng chênh lệch bằng 0 không có nghĩa là không có đơn trễ.",
      ),
      walkthrough: b(
        "PORT rush has gaps +2 and −2 hours: their sum is 0 even though one shipment was late. PORT local has no measurements, so its gap sum is `NA`. At YARD a measured zero contributes −4 hours and a delivery exactly on its promise contributes zero.",
        "Dịch vụ rush ở PORT có chênh lệch +2 và −2 giờ: tổng bằng 0 dù có một đơn trễ. Dịch vụ local ở PORT không có số đo nên tổng là `NA`. Ở YARD, đơn có thời gian thực tế bằng 0 cho chênh lệch −4 giờ; đơn giao đúng bằng thời gian cam kết cho chênh lệch 0.",
      ),
      program: `from collections import defaultdict

summary = defaultdict(lambda: [0, 0, 0, 0])
for row in rows:
    values = summary[row["hub"], row["service"]]
    values[0] += 1
    elapsed = row["elapsed_hours"]
    if elapsed != "":
        gap = int(elapsed) - int(row["promised_hours"])
        values[1] += 1
        values[2] += gap > 0
        values[3] += gap

for (hub, service), (total, measured, late, gap_sum) in sorted(summary.items()):
    print(f"{hub},{service}:{total},{measured},{late},{gap_sum if measured else 'NA'}")
if not summary:
    print("NO SHIPMENTS")`,
    },
    {
      exercise: snapshotCoding,
      sample: jsonExample(
        {
          before: [
            ["005", 12, 0],
            ["001", 10, null],
            ["1", null, null],
            ["009", 5, 3],
          ],
          after: [
            ["1", null, null],
            ["010", 12, 0],
            ["001", 10, 0],
            ["005", 12, 0],
          ],
        },
        "001:changed\n005:unchanged\n009:removed\n010:added\n1:unchanged",
      ),
      explanation: b(
        "Reject duplicate or null IDs in either input before comparing values. Check each original string ID against both tables; separate additions and removals from changes to shared IDs.",
        "Loại bản xuất có mã trùng hoặc mã null trước khi so giá trị. Đối chiếu từng mã chuỗi gốc ở cả hai bản; tách mã thêm hoặc bỏ khỏi các thay đổi ở mã có mặt trong cả hai bản.",
      ),
      walkthrough: b(
        "`001` changes from missing occupancy to measured zero, while `1` has two equal null fields in both snapshots. The extracts have the same number of rows, yet `009` was removed and `010` was added.",
        "`001` đổi từ chưa biết số chỗ sử dụng sang số đo bằng 0; còn `1` có cả hai trường là null ở cả hai bản nên không đổi. Hai bản có cùng số dòng nhưng `009` đã bị bỏ và `010` mới được thêm.",
      ),
      program: `def index(rows):
    result = {}
    for ident, capacity, occupied in rows:
        if ident is None or ident in result:
            raise ValueError("invalid ID")
        result[ident] = (capacity, occupied)
    return result

try:
    before, after = (index(data[field]) for field in ("before", "after"))
except ValueError:
    print("INVALID IDS")
else:
    ids = before.keys() | after.keys()
    for ident in sorted(ids):
        if ident not in before:
            status = "added"
        elif ident not in after:
            status = "removed"
        else:
            status = "unchanged" if before[ident] == after[ident] else "changed"
        print(f"{ident}:{status}")
    if not ids:
        print("NO SLOTS")`,
    },
    {
      exercise: clockCoding,
      sample: jsonExample(
        {
          width: 6,
          observations: [
            ["A", 16, 9],
            ["A", 12, null],
            ["B", 11, 8],
            ["A", 10, 0],
            ["A", 10, 2],
            ["A", 9, 4],
          ],
          queries: [
            ["A", 16],
            ["B", 16],
            ["A", 25],
            ["A", 12],
            ["A", 10],
          ],
        },
        "A,16:3,2,2\nB,16:1,1,8\nA,25:0,0,NA\nA,12:3,3,6\nA,10:1,1,4",
      ),
      explanation: b(
        "Use a half-open time range in the requested zone. Count repeated observations as separate rows and print `NA` only when there is no measured count in the window.",
        "Lọc theo đúng khu vực, tính cả phút đầu nhưng không tính phút cuối. Hai lượt ghi nhận cùng phút là hai dòng riêng. Chỉ in `NA` khi trong cửa sổ không có số đo nào.",
      ),
      walkthrough: b(
        "For A at minute 16, the range is [10, 16): it includes both measurements at minute 10 and the missing observation at 12, but not the reading at 16. The recorded 0 still counts as a measurement; the sum is 0 + 2 = 2.",
        "Với khu A ở phút 16, cửa sổ [10, 16) chứa hai số đo ở phút 10 và lượt ghi thiếu số đo ở phút 12, nhưng không chứa lượt ở phút 16. Số 0 vẫn là số đo; tổng là 0 + 2 = 2.",
      ),
      program: `observations = data["observations"]
queries = data["queries"]
width = data["width"]
for zone, minute in queries:
    waiting = [count for source, time, count in observations
               if source == zone and minute - width <= time < minute]
    measured = [count for count in waiting if count is not None]
    total = sum(measured) if measured else "NA"
    print(f"{zone},{minute}:{len(waiting)},{len(measured)},{total}")
if not queries:
    print("NO QUERIES")`,
    },
    {
      exercise: allocationCoding,
      sample: jsonExample(
        {
          cutoff: 30,
          records: [
            ["001", 3, 18, "cancel", null],
            ["001", 1, 25, "set", 5],
            ["001", 4, 31, "set", 7],
            ["1", 1, 29, "set", 3],
            ["1", 2, 20, "set", 0],
            ["1", 2, 30, "set", 0],
            ["1", 2, 31, "set", 4],
            ["010", 1, 30, "set", null],
          ],
        },
        "010:1,NA\n1:2,0",
      ),
      explanation: b(
        "Filter by receipt time, check all visible payloads for conflicts, then choose the highest revision. Apply cancellations only after choosing the winner.",
        "Lọc theo thời điểm nhận, kiểm tra tất cả nội dung đã nhận có mâu thuẫn hay không, rồi mới chọn phiên bản cao nhất. Chỉ bỏ đơn đã hủy sau khi xác định phiên bản được chọn.",
      ),
      walkthrough: b(
        "Booking `001` stays canceled: revision 4 arrives after the cutoff, and the later receipt of revision 1 does not outrank revision 3. For `1`, the two visible revision-2 rows agree on zero bays. Its conflicting copy at minute 31 is not visible.",
        "Lịch đặt `001` vẫn bị hủy: phiên bản 4 đến sau mốc chốt, còn phiên bản 1 tuy đến muộn hơn nhưng không thay được phiên bản 3. Với `1`, hai bản phiên bản 2 đã nhận đều ghi 0 vị trí. Bản mâu thuẫn ở phút 31 chưa được tính.",
      ),
      program: `def resolve():
    versions = {}
    for booking, revision, received, operation, bays in data["records"]:
        if received > data["cutoff"]:
            continue
        version = (booking, revision)
        payload = (operation, bays)
        if version in versions and versions[version] != payload:
            print("CONFLICT")
            return
        versions[version] = payload

    latest = {}
    for (booking, revision), payload in versions.items():
        if booking not in latest or revision > latest[booking][0]:
            latest[booking] = (revision, *payload)

    emitted = False
    for booking, (revision, operation, bays) in sorted(latest.items()):
        if operation == "set":
            print(f"{booking}:{revision},{'NA' if bays is None else bays}")
            emitted = True
    if not emitted:
        print("NO ACTIVE BOOKINGS")

resolve()`,
    },
    {
      exercise: chargeCoding,
      sample: jsonExample(
        [
          {
            id: "P9",
            charge: 11,
            weights: [
              ["D", 0],
              ["C", 1],
              ["B", 2],
              ["A", 2],
            ],
          },
          {
            id: "P2",
            charge: 6,
            weights: [
              ["Y", 0],
              ["X", 0],
            ],
          },
        ],
        "P2:unallocated,6\nP9,A:5\nP9,B:4\nP9,C:2\nP9,D:0",
      ),
      explanation: b(
        "Use integer quotient and remainder, then allocate the remaining units by descending remainder and ascending category ID. Check the final shares sum to the original charge.",
        "Dùng phép chia nguyên để lấy phần nguyên và phần dư. Chia số đơn vị còn lại theo phần dư từ lớn đến nhỏ; nếu bằng nhau, chọn mã nhóm đứng trước. Kiểm tra tổng phần đã chia bằng đúng số phí ban đầu.",
      ),
      walkthrough: b(
        "P9 starts with whole shares A=4, B=4, C=2 and D=0, so one unit remains. A and B have the same largest remainder (2), so A receives the extra unit. P2 has no positive weights; report its charge as unallocated.",
        "Phần nguyên của P9 là A=4, B=4, C=2 và D=0, nên còn một đơn vị. A và B cùng có phần dư lớn nhất là 2; A đứng trước nên nhận thêm một đơn vị. P2 không có trọng số dương nên báo toàn bộ phí là chưa phân bổ.",
      ),
      program: `for load in sorted(loads, key=lambda row: row["id"]):
    ident, charge, weights = load["id"], load["charge"], load["weights"]
    denominator = sum(weight for _, weight in weights)
    if denominator == 0:
        print(f"{ident}:unallocated,{charge}")
        continue

    shares = {category: divmod(charge * weight, denominator) for category, weight in weights}
    leftover = charge - sum(whole for whole, _ in shares.values())
    order = sorted(shares, key=lambda category: (-shares[category][1], category))
    bonus = set(order[:leftover])
    allocated = {category: whole + (category in bonus) for category, (whole, _) in shares.items()}
    assert sum(allocated.values()) == charge
    for category, units in sorted(allocated.items()):
        print(f"{ident},{category}:{units}")
if not loads:
    print("NO LOADS")`,
    },
    {
      exercise: intervalCoding,
      sample: jsonExample(
        [
          ["PORT", 20, 32],
          ["YARD", 4, 5],
          ["PORT", 5, 9],
          ["PORT", 9, 13],
          ["PORT", 5, 9],
          ["PORT", 7, 11],
          ["PORT", 31, 33],
          ["YARD", 30, 10000030],
        ],
        "PORT:5-13\nPORT:20-33\nPORT:total=21\nYARD:4-5\nYARD:30-10000030\nYARD:total=10000001",
      ),
      explanation: b(
        "Sort intervals per hub and extend the current span only when the next interval touches or overlaps it. Sum span lengths; never allocate a row for every minute.",
        "Sắp các khoảng tại từng điểm. Chỉ kéo dài khoảng đang gộp nếu khoảng tiếp theo chạm hoặc chồng lên nó. Cộng độ dài các khoảng đã gộp; không tạo một dòng cho mỗi phút.",
      ),
      walkthrough: b(
        "PORT's [5, 9) and [9, 13) touch, and the duplicate and overlapping records add no extra time. The next merged span is [20, 33), leaving a gap. PORT's total is 8 + 13 = 21 minutes. YARD's long interval takes one subtraction, not a list of ten million items.",
        "Ở PORT, [5, 9) và [9, 13) liền nhau. Các báo cáo trùng hoặc chồng lên chúng không làm tăng thời lượng. Khoảng gộp tiếp theo là [20, 33), nên vẫn có một đoạn trống. Tổng của PORT là 8 + 13 = 21 phút. Khoảng dài ở YARD chỉ cần một phép trừ, không cần tạo danh sách mười triệu phần tử.",
      ),
      program: `from collections import defaultdict

groups = defaultdict(list)
for hub, start, end in reports:
    groups[hub].append((start, end))

def merge(intervals):
    spans = []
    for start, end in sorted(intervals):
        if spans and start <= spans[-1][1]:
            prev_start, prev_end = spans[-1]
            spans[-1] = (prev_start, max(prev_end, end))
        else:
            spans.append((start, end))
    return spans

for hub, intervals in sorted(groups.items()):
    spans = merge(intervals)
    for start, end in spans:
        print(f"{hub}:{start}-{end}")
    print(f"{hub}:total={sum(end - start for start, end in spans)}")
if not groups:
    print("NO INTERRUPTIONS")`,
    },
  ],
};
