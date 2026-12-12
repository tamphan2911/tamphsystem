import { approxAuditCoding } from "./approx-audit-coding";
import { b } from "./contract";
import { executionAuditCoding } from "./execution-audit-coding";
import {
  jsonExample,
  type AnalyticsNotebookGroup,
} from "./notebook-companions";
import { partialsCoding } from "./partials";
import { partitionOccupancyCoding } from "./partition-occupancy-coding";
import { percentileFrequencyCoding } from "./percentile-frequency-coding";
import { skewCoding } from "./skew-coding";
import { taskAttemptCoding } from "./task-attempt-coding";

export const analyticsExecutionNotebooks: AnalyticsNotebookGroup = {
  moduleKey: "local-and-distributed",
  filePrefix: "execution",
  plans: [
    {
      exercise: executionAuditCoding,
      sample: jsonExample(
        {
          observations: [
            ["preview", true, 0, null, null],
            ["refresh", true, 1, 0, 12],
            ["metrics", true, 1, 6, null],
            ["publish", true, 2, 3, 9],
            ["recheck", true, 1, 8, 0],
          ],
        },
        "preview:cached,not_run\nrefresh:cached,source_only\nmetrics:cached,unknown\npublish:cached,mixed\nrecheck:cached,cache_only\nfirst_cache_read:publish",
      ),
      explanation: b(
        "Report the plan separately from what ran. Check for no job first, then for missing counters, and only then check the two observed counts. Keep the first proven read in the original order.",
        "Tách bước đọc dự kiến khỏi số liệu thực tế. Kiểm tra theo thứ tự: chưa gửi tác vụ, thiếu số đếm, rồi mới xét hai số lượt đọc. Ghi lại bước có bằng chứng đọc bộ nhớ đệm đầu tiên theo đúng thứ tự đầu vào.",
      ),
      walkthrough: b(
        "`metrics` has a reported cache count but an unknown source count, so it is `unknown` under this exercise's rule. `publish` is the first row with both counters known and a positive cache count. Do not use these synthetic counters to claim Spark's job tracker exposes the same data.",
        "`metrics` có số lượt đọc bộ nhớ đệm nhưng thiếu số lượt đọc nguồn, nên theo quy tắc của bài, kết quả là `unknown`. `publish` là dòng đầu tiên có đủ hai số đếm và có lượt đọc bộ nhớ đệm. Đây là số liệu mô phỏng, không phải các trường do bộ theo dõi công việc Spark cung cấp.",
      ),
      program: `def classify(jobs, cached, source):
    if jobs == 0:
        return "not_run"
    if cached is None or source is None:
        return "unknown"
    if cached > 0:
        return "mixed" if source > 0 else "cache_only"
    return "source_only" if source > 0 else "no_reads"

first = "none"
for name, planned, jobs, cached, source in data["observations"]:
    status = classify(jobs, cached, source)
    print(f"{name}:{'cached' if planned else 'uncached'},{status}")
    if first == "none" and status in ("cache_only", "mixed"):
        first = name
print(f"first_cache_read:{first}")`,
    },
    {
      exercise: partitionOccupancyCoding,
      sample: jsonExample(
        {
          baseline: [6, 4, 3],
          layouts: [
            ["packed", 3, [[2, 6, 4, 3]]],
            [
              "unequal",
              3,
              [
                [0, 2, 2, 1],
                [1, 2, 1, 1],
                [2, 2, 1, 0],
              ],
            ],
            [
              "wider",
              4,
              [
                [0, 3, 3, 2],
                [3, 3, 1, 1],
              ],
            ],
            [
              "lean",
              2,
              [
                [1, 3, 1, 1],
                [0, 3, 3, 2],
              ],
            ],
          ],
        },
        "packed:1/3,0,0,6,OK\nunequal:3/3,2,2,2,CHANGED\nwider:2/4,0,0,3,3,OK\nlean:2/2,3,3,OK\nleast_peak:lean",
      ),
      explanation: b(
        "Restore every empty slot as zero and compare all three business counts before comparing loads. Rank valid plans by peak, slot count and input position, in that order.",
        "Điền tải bằng 0 cho phân vùng rỗng và đối chiếu cả ba số đếm nghiệp vụ trước khi so tải. Chỉ xếp hạng phương án có kết quả khớp, lần lượt theo tải cao nhất, số phân vùng và thứ tự đầu vào.",
      ),
      walkthrough: b(
        "`unequal` has the lowest peak (2), but counts only two on-time shipments instead of three. Of the remaining layouts, `wider` and `lean` tie at a peak of 3. `lean` wins because it has two slots, not four. This does not establish which one runs faster.",
        "`unequal` có tải cao nhất chỉ là 2 nhưng đếm được hai đơn đúng hẹn thay vì ba. Trong các phương án còn lại, `wider` và `lean` cùng có tải cao nhất là 3. Chọn `lean` vì có hai phân vùng thay vì bốn. Kết quả này chưa cho biết phương án nào chạy nhanh hơn.",
      ),
      program: `candidates = []
for position, (name, slots, rows) in enumerate(data["layouts"]):
    loads = [0] * slots
    totals = [0, 0, 0]
    for partition, total, measured, on_time in rows:
        loads[partition] = total
        totals[0] += total
        totals[1] += measured
        totals[2] += on_time

    matches = totals == data["baseline"]
    ordered_loads = ",".join(map(str, sorted(loads)))
    status = "OK" if matches else "CHANGED"
    print(f"{name}:{len(rows)}/{slots},{ordered_loads},{status}")
    if matches:
        candidates.append((max(loads), slots, position, name))

winner = min(candidates)[3] if candidates else "none"
print(f"least_peak:{winner}")`,
    },
    {
      exercise: taskAttemptCoding,
      sample: jsonExample(
        {
          partitions: 3,
          events: [
            [1, 0, "discarded", 12, 999],
            [2, 4, "accepted", 0, 0],
            [0, 0, "failed", 8, 500],
            [1, 1, "accepted", 5, 64],
            [0, 1, "accepted", 2, 64],
          ],
        },
        "report:7,128\nother_attempts:2\nheaviest:0",
      ),
      explanation: b(
        "Group accepted attempts by logical partition, reject duplicates before missing results, and only then total rows and bytes. Non-accepted metrics do not enter the totals.",
        "Gom lượt được chấp nhận theo phân vùng. Kiểm tra phân vùng có nhiều kết quả trước, rồi kiểm tra phân vùng còn thiếu. Chỉ khi mỗi phân vùng có đúng một kết quả mới cộng số dòng và số byte; lượt lỗi hoặc bị loại không được cộng.",
      ),
      walkthrough: b(
        "Partition 2 is present even though it processed zero rows and read zero bytes. Partitions 0 and 1 tie at 64 bytes, so 0 is heaviest. The failed and discarded attempts contribute only to `other_attempts`.",
        "Phân vùng 2 vẫn có kết quả hợp lệ dù xử lý 0 dòng và đọc 0 byte. Phân vùng 0 và 1 đều đọc 64 byte nên chọn mã nhỏ hơn là 0. Lượt lỗi và lượt bị loại chỉ được tính vào `other_attempts`.",
      ),
      program: `accepted = [[] for _ in range(data["partitions"])]
other = 0
for partition, attempt, status, rows, size in data["events"]:
    if status == "accepted":
        accepted[partition].append((rows, size))
    else:
        other += 1

def ids(partitions):
    return ",".join(map(str, partitions))

duplicate = [i for i, results in enumerate(accepted) if len(results) > 1]
missing = [i for i, results in enumerate(accepted) if not results]
if duplicate:
    print(f"AMBIGUOUS:{ids(duplicate)}")
elif missing:
    print(f"INCOMPLETE:{ids(missing)}")
else:
    chosen = [results[0] for results in accepted]
    print(f"report:{sum(rows for rows, _ in chosen)},{sum(size for _, size in chosen)}")
    print(f"other_attempts:{other}")
    heaviest = max(range(len(chosen)), key=lambda i: (chosen[i][1], -i), default="none")
    print(f"heaviest:{heaviest}")`,
    },
    {
      exercise: partialsCoding,
      sample: [
        "hub,on_time,measured,total\nRIVER,1,1,4\nMARKET,0,0,3\nRIVER,3,7,9\n",
        "MARKET:NA,0/3\nRIVER:4/8,8/13",
      ],
      explanation: b(
        "Merge integer counts before calculating either fraction. Keep the original numerator and denominator when printing; `NA` is reserved for the undefined on-time fraction.",
        "Cộng số đếm rồi mới lập hai phân số. Khi in, giữ nguyên tử và mẫu; chỉ dùng `NA` cho tỷ lệ đúng hẹn khi không có số đo.",
      ),
      walkthrough: b(
        "For RIVER, add 1 + 3 on-time shipments, 1 + 7 measurements and 4 + 9 total shipments. Print 4/8 and 8/13, not the simple average of 1/1 and 3/7. For MARKET, 0/3 is valid coverage even though its on-time rate is unknown.",
        "Ở RIVER, cộng 1 + 3 đơn đúng hẹn, 1 + 7 đơn có số đo và 4 + 9 đơn tổng cộng. In 4/8 và 8/13, không lấy trung bình cộng của 1/1 và 3/7. Với MARKET, tỷ lệ có số đo là 0/3, nhưng chưa tính được tỷ lệ đúng hẹn.",
      ),
      program: `from collections import defaultdict

counts = defaultdict(lambda: [0, 0, 0])
for row in partials:
    totals = counts[row["hub"]]
    for i, field in enumerate(("on_time", "measured", "total")):
        totals[i] += int(row[field])

for hub, (on_time, measured, total) in sorted(counts.items()):
    rate = f"{on_time}/{measured}" if measured else "NA"
    print(f"{hub}:{rate},{measured}/{total}")
if not counts:
    print("NO PARTIALS")`,
    },
    {
      exercise: percentileFrequencyCoding,
      sample: jsonExample(
        {
          batches: [
            [
              "RIVER",
              4,
              [
                [10, 1],
                [0, 1],
              ],
            ],
            [
              "RIVER",
              3,
              [
                [30, 1],
                [10, 1],
              ],
            ],
            ["MARKET", 3, []],
          ],
        },
        "MARKET:0/3,NA,NA\nRIVER:4/7,10.0,24.0",
      ),
      explanation: b(
        "Add frequencies at the same minute, then find each rank by walking cumulative counts. Interpolate using the two rank values without expanding a list of individual observations.",
        "Cộng tần số của cùng một số phút rồi tìm từng hạng bằng tổng tần số tích lũy. Nội suy từ hai giá trị ở hai hạng cần tìm, không tạo danh sách chứa từng số đo.",
      ),
      walkthrough: b(
        "For RIVER the sorted values would be 0, 10, 10, 30. At p90 the zero-based position is 2.7, so use 10 + 0.7 × (30 − 10) = 24.0. In the code, only distinct durations are stored; the frequency of 10 covers positions 1 and 2.",
        "Nếu liệt kê số đo của RIVER theo thứ tự, ta có 0, 10, 10, 30. Vị trí p90 là 2,7 khi đánh số từ 0, nên lấy 10 + 0,7 × (30 − 10) = 24,0. Chương trình chỉ lưu các mốc phút khác nhau; tần số ở mốc 10 bao trùm vị trí 1 và 2.",
      ),
      program: `from collections import Counter, defaultdict

dispatches = Counter()
histograms = defaultdict(Counter)
for hub, total, bins in data["batches"]:
    dispatches[hub] += total
    for minute, count in bins:
        histograms[hub][minute] += count

def minute_at(bins, rank):
    end = 0
    for minute, count in bins:
        end += count
        if rank < end:
            return minute
    raise ValueError("rank beyond the measured count")

def percentile(bins, n, tenths):
    if not n:
        return "NA"
    left, remainder = divmod((n - 1) * tenths, 10)
    a = minute_at(bins, left)
    b = minute_at(bins, left + 1) if remainder else a
    total_tenths = 10 * a + remainder * (b - a)
    return f"{total_tenths // 10}.{total_tenths % 10}"

for hub in sorted(dispatches):
    bins = sorted(histograms[hub].items())
    n = sum(count for _, count in bins)
    print(f"{hub}:{n}/{dispatches[hub]},{percentile(bins, n, 5)},{percentile(bins, n, 9)}")`,
    },
    {
      exercise: approxAuditCoding,
      sample: jsonExample(
        {
          groups: [
            ["threshold", 40, 39, 40, 250],
            ["unchanged", 40, 36, 20, 250],
            ["boundary", 80, 84, 60, 500],
            ["both", 40, 30, 35, 250],
            ["zero", 0, 2, 5, 250],
          ],
        },
        "both:BOTH\nboundary:PASS\nthreshold:DECISION\nunchanged:ERROR\nzero:UNKNOWN",
      ),
      explanation: b(
        "Check the integer error inequality separately from crossing the decision threshold. Equality is within error tolerance; reaching the decision threshold triggers review.",
        "Tách phép so sai số bằng số nguyên khỏi phép kiểm tra kết luận tại ngưỡng. Sai số đúng bằng mức cho phép vẫn đạt; số đếm đúng bằng ngưỡng thì phải xem lại.",
      ),
      walkthrough: b(
        "For `threshold`, a difference of 1 out of 40 is exactly 250 basis points. The numerical check passes, but 39 and 40 fall on different sides of the review rule. In `zero` there is no valid relative error against the exact count.",
        "Ở nhóm `threshold`, chênh 1 trên 40 đúng bằng 250 điểm cơ bản nên sai số vẫn đạt. Tuy nhiên 39 dưới ngưỡng, còn 40 chạm ngưỡng phải xem lại. Với `zero`, không thể tính sai số tương đối vì số đếm chính xác bằng 0.",
      ),
      program: `statuses = {(False, False): "PASS", (True, False): "ERROR",
            (False, True): "DECISION", (True, True): "BOTH"}
groups = data["groups"]
for name, exact, estimate, threshold, tolerance in sorted(groups):
    status = "UNKNOWN"
    if exact:
        too_far = 10000 * abs(estimate - exact) > tolerance * exact
        changed = (exact >= threshold) != (estimate >= threshold)
        status = statuses[too_far, changed]
    print(f"{name}:{status}")
if not groups:
    print("NO GROUPS")`,
    },
    {
      exercise: skewCoding,
      sample: [
        "partition,hub,orders,measured,on_time\n3,RIVER,6,5,3\n1,MARKET,4,0,0\n1,RIVER,2,2,1\n",
        "loads:0,6,0,6\nlargest:1\nMARKET:4,0,0\nRIVER:8,7,4",
      ],
      explanation: b(
        "Keep separate counters by partition and by hub. Initialize all four partition loads, then use original partition IDs when breaking a tie for the maximum.",
        "Dùng hai bảng đếm riêng: một theo phân vùng, một theo điểm. Khởi tạo tải bằng 0 cho cả bốn phân vùng rồi dùng mã phân vùng gốc để chọn khi có tải cao nhất bằng nhau.",
      ),
      walkthrough: b(
        "Partition 1 has four MARKET orders and two RIVER orders; partition 3 also has six orders. The tie goes to 1, and empty partitions 0 and 2 still appear. RIVER's report combines its rows on partitions 1 and 3.",
        "Phân vùng 1 có bốn đơn MARKET và hai đơn RIVER; phân vùng 3 cũng có sáu đơn. Chọn mã 1 vì nhỏ hơn; hai phân vùng rỗng 0 và 2 vẫn xuất hiện. Báo cáo RIVER cộng số đếm từ cả phân vùng 1 và 3.",
      ),
      program: `from collections import defaultdict

loads = [0] * 4
hubs = defaultdict(lambda: [0, 0, 0])
for row in records:
    partition = int(row["partition"])
    orders = int(row["orders"])
    loads[partition] += orders
    counts = hubs[row["hub"]]
    counts[0] += orders
    counts[1] += int(row["measured"])
    counts[2] += int(row["on_time"])

print("loads:" + ",".join(map(str, loads)))
print(f"largest:{loads.index(max(loads))}")
for hub, counts in sorted(hubs.items()):
    print(hub + ":" + ",".join(map(str, counts)))`,
    },
  ],
};
