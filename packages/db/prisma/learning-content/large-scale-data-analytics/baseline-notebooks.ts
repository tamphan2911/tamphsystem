import { courseFiles, b } from "./contract";
import { cohortCoding } from "./cohort-coding";
import { extractMembershipCoding } from "./extract-membership-coding";
import { fleetBoundsCoding } from "./fleet-bounds-coding";
import { followupPriorityCoding } from "./followup-priority-coding";
import { shipmentCoding } from "./shipments-coding";
import { sourceReconciliationCoding } from "./source-reconciliation-coding";

type Exercise = Pick<
  typeof shipmentCoding,
  "key" | "title" | "titleVi" | "content" | "contentVi" | "initialCode"
>;
type Example = readonly [input: string, output: string];
type Notebook = {
  exercise: Exercise;
  sample: Example;
  explanation: ReturnType<typeof b>;
  program: string;
};
const json = (input: unknown, output: string): Example => [
  JSON.stringify(input, null, 2),
  output,
];

export const analyticsBaselineNotebooks: readonly Notebook[] = [
  {
    exercise: shipmentCoding,
    sample: [
      "shipment_id,hub,promised_hours,elapsed_hours\n071,DOCK,8,8\n072,DOCK,8,\n073,MARKET,5,0\n074,MARKET,5,6\n",
      "DOCK:2,1,1,1\nMARKET:2,2,1,0",
    ],
    explanation: b(
      "Count every CSV row before deciding whether its duration is known. A blank changes only the missing count; zero and a duration equal to the promise both count as on time.",
      "Đếm mọi dòng CSV trước khi xét có số đo hay không. Ô trống chỉ làm tăng số đơn thiếu số đo; số 0 và thời gian đúng bằng cam kết đều được tính là đúng hẹn.",
    ),
    program: `from collections import defaultdict

counts = defaultdict(lambda: [0, 0, 0, 0])
for row in rows:
    values = counts[row["hub"]]
    values[0] += 1
    duration = row["elapsed_hours"]
    if duration == "":
        values[3] += 1
    else:
        values[1] += 1
        values[2] += int(duration) <= int(row["promised_hours"])
for hub, values in sorted(counts.items()):
    print(hub + ":" + ",".join(map(str, values)))
if not counts:
    print("NO SHIPMENTS")`,
  },
  {
    exercise: cohortCoding,
    sample: json(
      {
        start: 10,
        end: 20,
        cutoffs: [20, 25],
        manifest: [
          ["021", "DOCK", 10, 4],
          ["022", "DOCK", 19, 5],
          ["023", "MARKET", 20, 6],
          ["024", "MARKET", 16, 5],
        ],
        scans: [
          ["021", 16, 4],
          ["022", 20, 7],
          ["023", 22, 0],
          ["024", 25, 1],
        ],
      },
      "20,DOCK:2,1,1\n20,MARKET:1,0,0\n25,DOCK:2,2,1\n25,MARKET:1,0,0",
    ),
    explanation: b(
      "Fix the cohort before iterating through reporting cutoffs. A shipment at the dispatch end is outside the cohort, and a scan exactly at a cutoff is not yet available for that report.",
      "Chốt danh sách vận đơn trước khi duyệt từng mốc báo cáo. Đơn điều phối đúng mốc kết thúc nằm ngoài nhóm; lượt quét đến đúng mốc báo cáo cũng chưa được tính cho lần đó.",
    ),
    program: `from collections import defaultdict

scans = {ident: (at, hours) for ident, at, hours in data["scans"]}
cohort = [
    (ident, hub, promise)
    for ident, hub, dispatch, promise in data["manifest"]
    if data["start"] <= dispatch < data["end"]
]
for cutoff in data["cutoffs"]:
    counts = defaultdict(lambda: [0, 0, 0])
    for ident, hub, promise in cohort:
        values = counts[hub]
        values[0] += 1
        if ident in scans:
            at, hours = scans[ident]
            if at < cutoff:
                values[1] += 1
                values[2] += hours <= promise
    for hub, values in sorted(counts.items()):
        print(f"{cutoff},{hub}:" + ",".join(map(str, values)))
if not cohort:
    print("NO DISPATCHES")`,
  },
  {
    exercise: extractMembershipCoding,
    sample: json(
      {
        before: [
          ["0008", "DOCK"],
          ["8", "DOCK"],
          ["032", "MARKET"],
        ],
        after: [
          ["0008", "MARKET"],
          ["8", "DOCK"],
          ["033", "DOCK"],
        ],
      },
      "DOCK:2,2,1,0,0,1\nMARKET:1,1,0,1,1,0",
    ),
    explanation: b(
      "Index both extracts by original string ID and reject duplicates before printing. An ID in both extracts can move across hubs, but a move is distinct from an addition or removal.",
      "Lập bảng tra cho từng bản theo mã chuỗi gốc và báo lỗi trùng trước khi in. Đơn có mặt trong cả hai bản có thể chuyển điểm; không đếm đơn chuyển như đơn mới thêm hay bị bỏ.",
    ),
    program: `from collections import defaultdict

def by_id(rows):
    index = {}
    for ident, hub in rows:
        if ident in index:
            raise ValueError("duplicate shipment ID")
        index[ident] = hub
    return index

try:
    before, after = by_id(data["before"]), by_id(data["after"])
except ValueError:
    print("INVALID EXTRACT")
else:
    counts = defaultdict(lambda: [0, 0, 0, 0, 0, 0])
    for hub in before.values():
        counts[hub][0] += 1
    for hub in after.values():
        counts[hub][1] += 1
    for ident in after.keys() - before.keys():
        counts[after[ident]][2] += 1
    for ident in before.keys() - after.keys():
        counts[before[ident]][3] += 1
    for ident in before.keys() & after.keys():
        if before[ident] != after[ident]:
            counts[after[ident]][4] += 1
            counts[before[ident]][5] += 1
    for hub, values in sorted(counts.items()):
        print(hub + ":" + ",".join(map(str, values)))
    if not counts:
        print("NO SHIPMENTS")`,
  },
  {
    exercise: sourceReconciliationCoding,
    sample: json(
      {
        dispatch: [
          ["011", "DOCK", 4],
          ["012", "DOCK", 4],
          ["013", "DOCK", 4],
          ["014", "MARKET", 6],
          ["015", "MARKET", 6],
        ],
        gate: [
          ["011", 0],
          ["012", 3],
          ["014", 6],
        ],
        proof: [
          ["011", 0],
          ["012", 4],
          ["015", 5],
        ],
      },
      "DOCK:3,1,1,0,0,1,1/1\nMARKET:2,0,0,1,1,0,NA",
    ),
    explanation: b(
      "Iterate over the full roster, not either scan feed. Only equal, recorded durations in both feeds count as verified; measured zero is neither missing nor late. Use the verified denominator for the final fraction.",
      "Duyệt toàn bộ danh sách điều phối, không duyệt riêng một nguồn quét. Chỉ xác minh khi hai nguồn cùng có số đo và bằng nhau; số đo bằng 0 không phải ô thiếu hoặc giao trễ. Dùng số đơn đã xác minh làm mẫu số cuối.",
    ),
    program: `from collections import defaultdict

gate, proof = dict(data["gate"]), dict(data["proof"])
counts = defaultdict(lambda: [0] * 7)
for ident, hub, promise in data["dispatch"]:
    first, second = gate.get(ident), proof.get(ident)
    values = counts[hub]
    values[0] += 1
    if first is not None and second is not None:
        if first == second:
            values[1] += 1
            values[6] += first <= promise
        else:
            values[2] += 1
    elif first is not None:
        values[3] += 1
    elif second is not None:
        values[4] += 1
    else:
        values[5] += 1
for hub, values in sorted(counts.items()):
    rate = f"{values[6]}/{values[1]}" if values[1] else "NA"
    print(hub + ":" + ",".join(map(str, values[:6])) + "," + rate)
if not counts:
    print("NO DISPATCHES")`,
  },
  {
    exercise: fleetBoundsCoding,
    sample: json(
      {
        target: [3, 4],
        hubs: [
          ["MARKET", 4, 2, 1],
          ["DOCK", 8, 6, 0],
          ["CLOSED", 0, 0, 0],
        ],
      },
      "CLOSED:measured=NA,bounds=NA,decision=unknown\nDOCK:measured=1,bounds=3/4..1,decision=meets\nMARKET:measured=2/3,bounds=1/2..3/4,decision=unresolved\nALL:measured=8/9,bounds=2/3..11/12,decision=unresolved",
    ),
    explanation: b(
      "Compute the measured rate and the two roster bounds with different denominators. Use exact fractions, keep equality at the lower bound as a pass, and pool integer counts before calling the reporting function for ALL.",
      "Tính tỷ lệ trong nhóm có số đo và hai cận của toàn bộ danh sách với mẫu số khác nhau. Dùng phân số chính xác; cận dưới bằng mục tiêu vẫn đạt. Cộng các số đếm trước khi gọi hàm báo dòng ALL.",
    ),
    program: `target = Fraction(*data["target"])

def report(hub, total, on_time, late):
    if total == 0:
        print(f"{hub}:measured=NA,bounds=NA,decision=unknown")
        return
    known = on_time + late
    measured = Fraction(on_time, known) if known else "NA"
    lower = Fraction(on_time, total)
    upper = Fraction(total - late, total)
    decision = "meets" if lower >= target else "below" if upper < target else "unresolved"
    print(f"{hub}:measured={measured},bounds={lower}..{upper},decision={decision}")

hubs = data["hubs"]
for row in sorted(hubs):
    report(*row)
report("ALL", *(sum(row[column] for row in hubs) for column in (1, 2, 3)))`,
  },
  {
    exercise: followupPriorityCoding,
    sample: json(
      {
        target: [4, 5],
        hubs: [
          ["MARKET", 4, 2, 1],
          ["DOCK", 6, 4, 0],
        ],
      },
      "ALL:needed=8,status=unresolved\nDOCK:min_on_time=1,all_late=below,all_on_time=meets\nMARKET:min_on_time=0,all_late=unresolved,all_on_time=unresolved",
    ),
    explanation: b(
      "Convert the fleet target to a required whole-shipment count. Resolve one hub at a time and leave every outside unknown in the bounds; otherwise a local follow-up can falsely look decisive.",
      "Đổi mục tiêu chung thành số đơn nguyên cần đúng hẹn. Chỉ xác định kết quả giả định cho một điểm mỗi lần; giữ mọi đơn bên ngoài chưa rõ trong khoảng cận để không đánh giá quá mức tác dụng của việc xác minh tại một điểm.",
    ),
    program: `hubs = data["hubs"]
numerator, denominator = data["target"]
total = sum(row[1] for row in hubs)
known = sum(row[2] for row in hubs)
unknown = total - known - sum(row[3] for row in hubs)
needed = (numerator * total + denominator - 1) // denominator

def decide(on_time, pending):
    if on_time >= needed:
        return "meets"
    return "below" if on_time + pending < needed else "unresolved"

if total == 0:
    print("ALL:needed=NA,status=unknown")
else:
    print(f"ALL:needed={needed},status={decide(known, unknown)}")
    for hub, size, on_time, late in sorted(hubs):
        here = size - on_time - late
        outside = unknown - here
        required = max(0, needed - known - outside)
        minimum = required if required <= here else "NA"
        print(f"{hub}:min_on_time={minimum},all_late={decide(known, outside)},"
              f"all_on_time={decide(known + here, outside)}")`,
  },
];

export const baselineNotebookPath = (
  key: string,
  lang: 0 | 1,
  solution = false,
) =>
  `${courseFiles}/baseline-${key.slice("code-".length)}${solution ? "-solution" : ""}-${lang ? "vi" : "en"}.ipynb`;

export function baselineNotebookSupport(
  id: string,
  starter: string | null,
  body: string,
  lang: 0 | 1,
) {
  const plan = analyticsBaselineNotebooks.find(
    ({ exercise }) =>
      id === `large-scale-data-analytics-trustworthy-baseline-${exercise.key}`,
  );
  if (
    !plan ||
    body !== (lang ? plan.exercise.contentVi : plan.exercise.content) ||
    starter !== plan.exercise.initialCode
  )
    return body;
  return [
    body,
    lang
      ? `[Tải notebook thực hành](${baselineNotebookPath(plan.exercise.key, lang)}) để mở trong Jupyter Notebook. Tệp có dữ liệu mẫu, kết quả cần in và phần mã khởi đầu của bài. Sau khi chạy đúng mẫu, gõ phần xử lý vào chỗ tương ứng trên Learn, không đưa mã cấp dữ liệu thử vào trình chấm.`
      : `[Download the practice notebook](${baselineNotebookPath(plan.exercise.key, lang)}) and open it in Jupyter Notebook. It includes sample data, expected output and the exercise starter. After passing the sample, type your processing logic into the matching part of the Learn editor without the notebook's test harness.`,
    "::reading-answer",
    plan.explanation[lang],
    lang
      ? `[Tải notebook lời giải](${baselineNotebookPath(plan.exercise.key, lang, true)})`
      : `[Download the solution notebook](${baselineNotebookPath(plan.exercise.key, lang, true)})`,
    "::end-reading-answer",
  ].join("\n\n");
}
