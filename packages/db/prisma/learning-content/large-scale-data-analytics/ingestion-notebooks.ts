import { boundedBackfillCoding } from "./bounded-backfill-coding";
import { b } from "./contract";
import { correctionLedgerCoding } from "./correction-ledger-coding";
import { deliveryManifestCoding } from "./delivery-manifest-coding";
import { incrementalCoding } from "./incremental-coding";
import { scanCoding } from "./ingestion-coding";
import { ingestionGateCoding } from "./ingestion-gate-coding";
import { layoutWorkloadCoding } from "./layout-workload-coding";
import {
  jsonExample,
  type AnalyticsNotebookGroup,
} from "./notebook-companions";
import { rawTextCoding } from "./raw-text-coding";
import { replayCoding } from "./replay-coding";
import { rowGroupPruningCoding } from "./row-group-pruning-coding";

export const analyticsIngestionNotebooks: AnalyticsNotebookGroup = {
  moduleKey: "ingestion-and-storage",
  filePrefix: "ingestion",
  multilineInput: true,
  plans: [
    {
      exercise: ingestionGateCoding,
      sample: jsonExample(
        {
          feeds: [
            ["dock", true, 2000],
            ["overflow", false, 0],
            ["yard", true, 500],
          ],
          records: [
            ["dock", "measured", 3],
            ["dock", "unmeasured", 1],
            ["dock", "rejected", 1],
            ["yard", "measured", 8],
            ["yard", "rejected", 1],
            ["extra", "measured", 0],
          ],
          overall_limit: 1500,
        },
        "dock:5,4,3,1,OK\noverflow:0,0,0,0,ABSENT\nyard:9,8,8,1,OVER\nglobal:2/14,OK\ndecision:HOLD",
      ),
      explanation: b(
        "A passing overall rate does not excuse a source that exceeds its own limit. Keep the received, accepted and measured counts separate and compare rates by cross-multiplication.",
        "Tỷ lệ chung đạt không có nghĩa là từng nguồn đều đạt. Tách số dòng đã nhận, số dòng hợp lệ và số dòng có số đo. Khi so tỷ lệ với mức cho phép, nhân chéo hai vế để không phải làm tròn.",
      ),
      walkthrough: b(
        "The dock rejects 1 of 5 rows, exactly its 20% limit. The yard rejects 1 of 9, above its 5% limit. Overall, 2 of 14 is below 15%, but the yard still blocks publication. The optional absent feed and the unknown feed with zero rows do not block it.",
        "Nguồn dock loại 1 trên 5 dòng, đúng bằng mức cho phép 20%. Nguồn yard loại 1 trên 9 dòng, vượt mức 5%. Tỷ lệ chung 2 trên 14 thấp hơn 15%, nhưng vẫn phải dừng công bố vì yard vượt mức. Việc không có dữ liệu từ nguồn tùy chọn và việc nguồn lạ có số dòng bằng 0 không làm thay đổi kết luận.",
      ),
      program: `from collections import Counter

counts = {feed: Counter() for feed, _, _ in data["feeds"]}
unknown = 0
for feed, category, quantity in data["records"]:
    if feed in counts:
        counts[feed][category] += quantity
    else:
        unknown += quantity

def rate_status(rejected, received, limit):
    return "OVER" if rejected * 10000 > received * limit else "OK"

received_all = rejected_all = unknown
hold = unknown > 0
for feed, required, limit in sorted(data["feeds"]):
    bucket = counts[feed]
    measured, rejected = bucket["measured"], bucket["rejected"]
    accepted = measured + bucket["unmeasured"]
    received = accepted + rejected
    if received:
        status = rate_status(rejected, received, limit)
    else:
        status = "MISSING" if required else "ABSENT"
    hold = hold or status in {"MISSING", "OVER"}
    received_all += received
    rejected_all += rejected
    print(f"{feed}:{received},{accepted},{measured},{rejected},{status}")

overall = rate_status(rejected_all, received_all, data["overall_limit"]) if received_all else "NO_DATA"
print(f"global:{rejected_all}/{received_all},{overall}")
print("decision:" + ("HOLD" if hold or overall != "OK" else "PUBLISH"))`,
    },
    {
      exercise: deliveryManifestCoding,
      sample: jsonExample(
        {
          expected: [
            ["002", 0, "empty"],
            ["2", 12, "dock"],
            ["late", 7, "yard"],
            ["shift", 6, "am"],
          ],
          receipts: [
            ["2", 12, "dock"],
            ["002", 0, "empty"],
            ["2", 12, "dock"],
            ["002", 0, "empty"],
            ["shift", 6, "am"],
            ["shift", 6, "pm"],
            ["extra", 1, "ok"],
          ],
        },
        "002:OK\n2:OK\nextra:UNEXPECTED\nlate:MISSING\nshift:CONFLICT\nverified:2/4\ndecision:HOLD",
      ),
      explanation: b(
        "Index expected files by their original string IDs. Put distinct received count and digest pairs in a set for each ID before applying the status rules.",
        "Lập bảng kê theo mã tệp dạng chuỗi gốc. Với mỗi mã, gom các cặp số dòng và mã kiểm tra khác nhau vào một tập hợp rồi mới xét trạng thái.",
      ),
      walkthrough: b(
        "IDs `002` and `2` are different files; retries verify each one only once. The zero-row file `002` is valid. For `shift`, one copy matches but another has a different digest, so report `CONFLICT`, not `OK`.",
        "`002` và `2` là hai mã tệp khác nhau; nhận lại bản giống hệt không làm tăng số tệp đã xác minh. Tệp `002` có 0 dòng nhưng vẫn hợp lệ. Với `shift`, một bản khớp bảng kê nhưng bản kia có mã kiểm tra khác, nên kết quả là `CONFLICT`, không phải `OK`.",
      ),
      program: `from collections import defaultdict

manifest = {name: (rows, digest) for name, rows, digest in data["expected"]}
received = defaultdict(set)
for name, rows, digest in data["receipts"]:
    received[name].add((rows, digest))

def verify(name):
    if name not in manifest:
        return "UNEXPECTED"
    versions = received.get(name, set())
    if not versions:
        return "MISSING"
    if len(versions) > 1:
        return "CONFLICT"
    rows, digest = next(iter(versions))
    expected_rows, expected_digest = manifest[name]
    if rows != expected_rows:
        return "COUNT_MISMATCH"
    return "OK" if digest == expected_digest else "DIGEST_MISMATCH"

statuses = {name: verify(name) for name in sorted(manifest.keys() | received.keys())}
for name, status in statuses.items():
    print(f"{name}:{status}")
verified = sum(status == "OK" for status in statuses.values())
print(f"verified:{verified}/{len(manifest)}")
print("decision:" + ("PUBLISH" if verified == len(statuses) else "HOLD"))`,
    },
    {
      exercise: rawTextCoding,
      sample: [
        [
          "SCAN id=041 hub=RIVER status=DELIVERED hours=0",
          "SCAN id=042 hub=RIVER status=IN_TRANSIT hours=NA",
          "SCAN id=043 hub=RIVER status=STOPPED hours=-3",
          "SCAN id=044 hub=RIVER status=DELIVERED hours=-1",
          "SCAN id=045 hub=RIVER status=DELIVERED hours=NA",
          " SCAN id=046 hub=RIVER status=DELIVERED hours=4",
          "",
          "END",
          "SCAN id=999 hub=RIVER status=DELIVERED hours=1",
          "",
        ].join("\n"),
        "accepted:2\nmissing_delivery_hours:1\nnegative_hours:1\nnot_a_scan:2\nunknown_status:1",
      ],
      explanation: b(
        "Use the pattern on the original whole line and return the first matching reason. Do not delete blanks or trim spaces: they distinguish format failures from valid scans.",
        "So mẫu với cả dòng nguyên gốc rồi lấy lý do đầu tiên phù hợp. Không bỏ dòng trống hoặc xóa khoảng trắng hai đầu, vì chúng giúp phân biệt dòng sai định dạng với dòng quét hợp lệ.",
      ),
      walkthrough: b(
        "The line for `043` has two problems, but unknown status is tested first. The line for `046` has a leading space and fails the format, as does the blank line. `999` comes after `END` and is not counted.",
        "Dòng `043` có hai lỗi, nhưng trạng thái không hợp lệ được xét trước. Dòng `046` có dấu cách ở đầu nên sai định dạng, cũng như dòng trống. Dòng `999` nằm sau `END` nên không được đếm.",
      ),
      program: `def reason(line):
    match = pattern.fullmatch(line)
    if not match:
        return "not_a_scan"
    _, _, status, hours = match.groups()
    if status not in {"DELIVERED", "IN_TRANSIT"}:
        return "unknown_status"
    if hours != "NA" and int(hours) < 0:
        return "negative_hours"
    if status == "DELIVERED" and hours == "NA":
        return "missing_delivery_hours"
    return "accepted"

counts = Counter(reason(line) for line in lines)
for label, count in sorted(counts.items()):
    print(f"{label}:{count}")
if not counts:
    print("NO LINES")`,
    },
    {
      exercise: replayCoding,
      sample: jsonExample(
        {
          hours: [
            ["008", "087", "RIVER", "delivered", 2],
            ["009", "088", "RIVER", "in_transit", null],
            ["010", "089", "RIVER", "delivered", 1],
          ],
          minutes: [
            ["008", "087", "RIVER", "delivered", 120],
            ["010", "089", "RIVER", "delivered", 60],
            ["010", "089", "RIVER", "delivered", 65],
            ["011", "090", "RIVER", "delivered", null],
          ],
        },
        "accepted:2\nreplay_rows:1\nconflict_keys:1\nconflict_rows:3\nrejected:1\n008:120\n009:NA",
      ),
      explanation: b(
        "Validate rows before grouping. Normalize the duration to minutes but keep nulls. Classify each group from all its valid payloads, not just the first pair seen.",
        "Kiểm tra từng dòng trước khi gom nhóm. Đổi thời gian về phút nhưng giữ nguyên giá trị null. Xét toàn bộ nội dung hợp lệ trong mỗi nhóm, không kết luận chỉ từ hai dòng đầu tiên.",
      ),
      walkthrough: b(
        "Two hours and 120 minutes agree for `008`, so one row is a replay. For `010`, the two copies at 60 minutes do not count as a replay because the same key also has a 65-minute copy: all three are conflict rows. `009` stays missing; `011` is rejected because it is marked delivered.",
        "Với `008`, hai giờ bằng 120 phút nên một dòng là bản gửi lại. Với `010`, hai dòng cùng ghi 60 phút không được tính là gửi lại vì vẫn có dòng ghi 65 phút: cả ba đều thuộc nhóm mâu thuẫn. `009` vẫn chưa có số đo; `011` bị loại vì đã giao nhưng thiếu thời gian.",
      ),
      program: `from collections import defaultdict

groups = defaultdict(list)
rejected = 0
for unit, factor in (("hours", 60), ("minutes", 1)):
    for key, shipment, hub, status, duration in data[unit]:
        missing_key = None in (key, shipment, hub)
        invalid_status = status not in {"delivered", "in_transit"}
        invalid_duration = (duration is None and status == "delivered") or (duration is not None and duration < 0)
        if missing_key or invalid_status or invalid_duration:
            rejected += 1
            continue
        minutes = duration * factor if duration is not None else None
        groups[key].append((shipment, hub, status, minutes))

accepted = {}
replay_rows = conflict_keys = conflict_rows = 0
for key, rows in groups.items():
    if len(set(rows)) == 1:
        accepted[key] = rows[0][-1]
        replay_rows += len(rows) - 1
    else:
        conflict_keys += 1
        conflict_rows += len(rows)

print(f"accepted:{len(accepted)}")
print(f"replay_rows:{replay_rows}")
print(f"conflict_keys:{conflict_keys}")
print(f"conflict_rows:{conflict_rows}")
print(f"rejected:{rejected}")
for key, minutes in sorted(accepted.items()):
    print(f"{key}:{'NA' if minutes is None else minutes}")`,
    },
    {
      exercise: incrementalCoding,
      sample: jsonExample(
        [
          [
            "Dock",
            [
              ["089", null],
              ["090", 12],
            ],
          ],
          [
            "Yard",
            [
              ["091", 7],
              ["089", 0],
            ],
          ],
          [
            "Yard",
            [
              ["092", 9],
              ["089", null],
            ],
          ],
          [
            "Dock",
            [
              ["090", 12],
              ["089", null],
            ],
          ],
          [
            "Yard",
            [
              ["092", 9],
              ["089", null],
            ],
          ],
        ],
        "Dock:COMMIT:2,0\nYard:CONFLICT\nYard:COMMIT:1,1\nDock:CHANGED\nYard:SKIP\nBATCHES:Dock,Yard\nEVENTS:089,090,092",
      ),
      explanation: b(
        "Stage events in a temporary copy and save the batch ID only on success. Compare a previously committed batch as an ordered list, and never equate zero with null.",
        "Thử ghi vào bản sao và chỉ lưu mã lô khi mọi dòng đều hợp lệ. Khi nhận lại lô đã ghi, so danh sách theo đúng thứ tự. Không coi 0 và null là một.",
      ),
      walkthrough: b(
        "The first Yard attempt stages `091` but then conflicts on `089`. Nothing from that attempt remains, so the corrected Yard can commit `092`. Reversing the original Dock rows is a changed batch under this exercise's rule, even though the set of rows is the same.",
        "Lần đầu, Yard ghi tạm `091` rồi gặp mâu thuẫn ở `089`. Lần đó không để lại dữ liệu, nên Yard đã sửa có thể ghi `092`. Đảo thứ tự các dòng của Dock vẫn bị coi là lô đã đổi theo quy tắc của bài, dù vẫn là các dòng cũ.",
      ),
      program: `events, ledger = {}, {}
for batch_id, rows in batches:
    if batch_id in ledger:
        status = "SKIP" if ledger[batch_id] == rows else "CHANGED"
        print(f"{batch_id}:{status}")
        continue
    staged = events.copy()
    inserted = replayed = 0
    for event, minutes in rows:
        if event not in staged:
            staged[event] = minutes
            inserted += 1
        elif staged[event] != minutes:
            print(f"{batch_id}:CONFLICT")
            break
        else:
            replayed += 1
    else:
        events = staged
        ledger[batch_id] = rows
        print(f"{batch_id}:COMMIT:{inserted},{replayed}")

print("BATCHES:" + (",".join(sorted(ledger)) or "NONE"))
print("EVENTS:" + (",".join(sorted(events)) or "NONE"))`,
    },
    {
      exercise: correctionLedgerCoding,
      sample: jsonExample(
        {
          dispatch: [
            ["008", "RIVER", 8],
            ["8", "RIVER", 6],
          ],
          batches: [
            [
              ["008", 0, 0],
              ["8", 0, 7],
            ],
            [
              ["008", 1, null],
              ["8", 0, 2],
            ],
            [["008", 1, null]],
          ],
          cutoffs: [3, 0, 2, 1],
        },
        "batches:OK,REJECT,OK\n3,RIVER:2,1,0\n0,RIVER:2,0,0\n2,RIVER:2,2,1\n1,RIVER:2,2,1",
      ),
      explanation: b(
        "Validate the whole batch against current revisions before changing any record. Save a snapshot after every position, including a rejected batch, and report cutoffs in the requested order.",
        "Đối chiếu toàn bộ lô với phiên bản hiện hành trước khi sửa bản ghi nào. Lưu trạng thái sau mỗi vị trí, kể cả lô bị loại, rồi in các mốc theo đúng thứ tự được yêu cầu.",
      ),
      walkthrough: b(
        "The second batch tries to update `8` using stale revision 0. Its proposed removal of the measurement on `008` must also be discarded, so cutoffs 1 and 2 are identical. The third batch can remove that measurement; it advances the revision even though the new value is null.",
        "Lô thứ hai dùng phiên bản cũ 0 để sửa đơn `8`. Thao tác xóa số đo của `008` trong cùng lô cũng phải hủy, nên kết quả ở mốc 1 và 2 giống nhau. Lô thứ ba xóa được số đo đó; phiên bản vẫn tăng dù giá trị mới là null.",
      ),
      program: `from collections import defaultdict

dispatch = data["dispatch"]
current = {key: (0, None) for key, _, _ in dispatch}
snapshots = [current.copy()]
outcomes = []
for batch in data["batches"]:
    changes = {}
    for key, expected, minutes in batch:
        if key in changes or key not in current or expected != current[key][0]:
            outcomes.append("REJECT")
            break
        changes[key] = (expected + 1, minutes)
    else:
        current.update(changes)
        outcomes.append("OK")
    snapshots.append(current.copy())

print("batches:" + ",".join(outcomes))
for cutoff in data["cutoffs"]:
    counts = defaultdict(lambda: [0, 0, 0])
    for key, hub, promised in dispatch:
        _, minutes = snapshots[cutoff][key]
        values = counts[hub]
        values[0] += 1
        if minutes is not None:
            values[1] += 1
            values[2] += minutes <= promised
    for hub, (total, measured, on_time) in sorted(counts.items()):
        print(f"{cutoff},{hub}:{total},{measured},{on_time}")`,
    },
    {
      exercise: layoutWorkloadCoding,
      sample: jsonExample(
        {
          layouts: [
            [
              "wide",
              ["hub", "shift"],
              [
                ["RIVER", "AM"],
                ["YARD", "AM"],
                ["YARD", "PM"],
                ["YARD", "PM"],
              ],
            ],
            ["byhub", ["hub"], [["RIVER"], ["YARD"], ["YARD"]]],
            ["plain", [], [[], []]],
          ],
          queries: [
            [4, { hub: "RIVER" }],
            [1, { shift: "AM" }],
          ],
          limit: 3,
        },
        "wide:4,6,OVER\nbyhub:3,7,OK\nplain:2,10,OK\nbest:byhub",
      ),
      explanation: b(
        "Exclude a file only when a known partition value contradicts a filter. Count files, not distinct partition paths, and enforce the budget before ranking by workload score.",
        "Chỉ loại tệp nếu giá trị phân vùng đã biết không khớp bộ lọc. Đếm từng tệp, không gộp theo đường dẫn phân vùng. Chỉ xếp hạng những cách lưu không vượt giới hạn số tệp.",
      ),
      walkthrough: b(
        "For `byhub`, the four RIVER queries each read one candidate, and the AM query retains all three files because shift is unknown there: 4 × 1 + 1 × 3 = 7. `wide` scores 6 but exceeds the budget. These are candidate counts, not measured speed or bytes read.",
        "Với `byhub`, mỗi truy vấn RIVER giữ một tệp. Truy vấn ca AM giữ cả ba vì cách lưu này không có thông tin ca: 4 × 1 + 1 × 3 = 7. `wide` chỉ có điểm 6 nhưng vượt giới hạn số tệp. Các số này là số tệp có thể phải đọc, không phải thời gian chạy hay số byte đã đọc.",
      ),
      program: `def might_match(keys, values, filters):
    return all(filters.get(key, value) == value for key, value in zip(keys, values))

choices = []
for name, keys, files in data["layouts"]:
    score = 0
    for frequency, filters in data["queries"]:
        candidates = sum(might_match(keys, values, filters) for values in files)
        score += frequency * candidates
    count = len(files)
    eligible = count <= data["limit"]
    print(f"{name}:{count},{score},{'OK' if eligible else 'OVER'}")
    if eligible:
        choices.append((score, count, name))

print("best:" + (min(choices)[2] if choices else "none"))`,
    },
    {
      exercise: rowGroupPruningCoding,
      sample: jsonExample(
        {
          hub: "RIVER",
          minimum: 40,
          files: [
            [
              "warehouse",
              null,
              [
                [5, 5, null],
                [5, null, null],
                [4, 0, 39],
                [6, 3, 40],
              ],
            ],
            ["otherhub", "YARD", [[3, 0, 45]]],
            ["empty", "RIVER", [[0, 0, null]]],
          ],
        },
        "empty:NONE\notherhub:SKIP_FILE\nwarehouse:1,3\ntotal_candidates:2",
      ),
      explanation: b(
        "Skip a group only when the metadata proves it cannot match. Keep unknown statistics and a known maximum equal to the threshold.",
        "Chỉ bỏ qua nhóm khi siêu dữ liệu cho thấy chắc chắn không thể khớp. Nếu thống kê còn thiếu hoặc giá trị lớn nhất đúng bằng ngưỡng, vẫn giữ nhóm để xét.",
      ),
      walkthrough: b(
        "In `warehouse`, group 0 has only nulls and group 2 has maximum 39, so neither can meet 40. Group 1 has unknown statistics; group 3 has a maximum of exactly 40. Retaining those groups is not a claim that any row has the requested hub.",
        "Trong `warehouse`, nhóm 0 chỉ có giá trị null và nhóm 2 có giá trị lớn nhất là 39, nên không nhóm nào đạt 40. Nhóm 1 còn thiếu thống kê; nhóm 3 có giá trị lớn nhất đúng bằng 40. Giữ hai nhóm này không có nghĩa là đã tìm thấy dòng thuộc điểm trung chuyển cần lọc.",
      ),
      program: `def might_match(rows, missing, maximum, minimum):
    if rows == 0 or missing == rows:
        return False
    return maximum is None or maximum >= minimum

total = 0
for name, hub, groups in sorted(data["files"]):
    if hub is not None and hub != data["hub"]:
        print(f"{name}:SKIP_FILE")
        continue
    retained = [str(i) for i, stats in enumerate(groups) if might_match(*stats, data["minimum"])]
    total += len(retained)
    print(f"{name}:" + (",".join(retained) or "NONE"))
print(f"total_candidates:{total}")`,
    },
    {
      exercise: boundedBackfillCoding,
      sample: jsonExample(
        {
          start: "2025-05-05",
          end: "2025-05-08",
          baseline: [
            ["041", "2025-05-05", "RIVER", null],
            ["41", "2025-05-08", "RIVER", 0],
            ["050", "2025-05-06", "YARD", 10],
          ],
          candidate: [
            ["050", "2025-05-06", "YARD", 10],
            ["41", "2025-05-08", "RIVER", null],
            ["041", "2025-05-05", "RIVER", 0],
          ],
        },
        "FAIL:41",
      ),
      explanation: b(
        "Check duplicates before turning rows into a dictionary. Compare the original IDs and fields, and allow a duration change only within the start-inclusive, end-exclusive window.",
        "Kiểm tra mã trùng trước khi chuyển các dòng thành bảng tra. So từng mã và từng trường gốc. Chỉ cho phép sửa thời gian từ ngày bắt đầu, không tính ngày kết thúc.",
      ),
      walkthrough: b(
        "`041` is in bounds on the start date; going from null to zero is allowed and counts as a change. `41` is a different shipment and lies on the excluded end date, so its change is a violation. Reordering `050` does not change the data.",
        "`041` nằm đúng ngày bắt đầu nên được phép đổi từ null sang 0, và đây là một thay đổi thật. `41` là đơn khác, nằm đúng ngày kết thúc nên việc sửa là vi phạm. Đổi vị trí của `050` không làm đổi dữ liệu.",
      ),
      program: `from collections import Counter

def report():
    before, after = data["baseline"], data["candidate"]
    repeats = {key for rows in (before, after)
               for key, n in Counter(row[0] for row in rows).items() if n > 1}
    if repeats:
        print("DUPLICATE:" + ",".join(sorted(repeats)))
        return

    prev = {key: (date, hub, minutes) for key, date, hub, minutes in before}
    new = {key: (date, hub, minutes) for key, date, hub, minutes in after}
    violations = prev.keys() ^ new.keys()
    changes = set()
    for key in prev.keys() & new.keys():
        date, hub, minutes = prev[key]
        new_date, new_hub, new_minutes = new[key]
        if (date, hub) != (new_date, new_hub):
            violations.add(key)
        elif minutes != new_minutes:
            if data["start"] <= date < data["end"]:
                changes.add(key)
            else:
                violations.add(key)
    if violations:
        print("FAIL:" + ",".join(sorted(violations)))
    else:
        print("PASS:" + (",".join(sorted(changes)) or "NONE"))

report()`,
    },
    {
      exercise: scanCoding,
      sample: [
        [
          { shipment_id: null, hub: null, scan: { status: "lost", hours: -2 } },
          { shipment_id: "042", hub: null, scan: { status: "delivered" } },
          { shipment_id: "043", hub: "RIVER" },
          {
            shipment_id: "044",
            hub: "RIVER",
            scan: { status: "in_transit", hours: -1 },
          },
          {
            shipment_id: "045",
            hub: "RIVER",
            scan: { status: "delivered", hours: null },
          },
          {
            shipment_id: "046",
            hub: "RIVER",
            scan: { status: "delivered", hours: 0 },
          },
          { shipment_id: "047", hub: "RIVER", scan: { status: "in_transit" } },
        ]
          .map((row) => JSON.stringify(row))
          .join("\n\n") + "\n",
        "accepted:2\nmissing_delivered_hours:1\nmissing_hub:1\nmissing_id:1\nnegative_hours:1\nunknown_status:1",
      ],
      explanation: b(
        "Assign exactly one reason inside the input loop. Test for null explicitly before comparing a duration; zero is a valid measurement.",
        "Trong vòng lặp đọc dữ liệu, gán đúng một lý do cho mỗi bản ghi. Kiểm tra giá trị null trước khi so sánh thời gian; số 0 là một số đo hợp lệ.",
      ),
      walkthrough: b(
        "The first event lacks both IDs and has an invalid status, but it counts only as `missing_id`. A missing scan on `043` is an unknown status. Both `046` with measured zero and `047` still in transit without a measurement are accepted. Blank lines are skipped in this JSON-lines exercise, unlike the raw scanner log.",
        "Bản ghi đầu thiếu cả mã vận đơn lẫn mã điểm, lại sai trạng thái, nhưng chỉ được đếm vào `missing_id`. Đơn `043` thiếu trường quét nên chưa xác định được trạng thái. Cả `046` có số giờ bằng 0 và `047` đang đi chưa có số đo đều hợp lệ. Bài JSON theo dòng này bỏ qua dòng trống, khác với bài nhật ký máy quét.",
      ),
      placeholderIndent: "        ",
      program: `        scan = event.get("scan") or {}
        status, hours = scan.get("status"), scan.get("hours")
        if event.get("shipment_id") is None:
            reason = "missing_id"
        elif event.get("hub") is None:
            reason = "missing_hub"
        elif status not in {"delivered", "in_transit"}:
            reason = "unknown_status"
        elif hours is not None and hours < 0:
            reason = "negative_hours"
        elif status == "delivered" and hours is None:
            reason = "missing_delivered_hours"
        else:
            reason = "accepted"
        counts[reason] += 1

for reason, count in sorted(counts.items()):
    print(f"{reason}:{count}")
if not counts:
    print("NO EVENTS")`,
    },
  ],
};
