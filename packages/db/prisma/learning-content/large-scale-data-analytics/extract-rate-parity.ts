import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";
import { extractFiles } from "./extract-membership";

export const extractRateCode = `import pandas as pd

def load(name):
    data = pd.read_csv(name, dtype={"id": "string", "promise_min": "Int64", "elapsed_min": "Int64"})
    if data.id.isna().any() or data.id.str.strip().eq("").any() or data.id.duplicated().any():
        raise ValueError("invalid shipment IDs")
    if data.promise_min.isna().any() or data.promise_min.le(0).any() or data.elapsed_min.lt(0).any():
        raise ValueError("invalid promise or duration")
    return data[["id", "promise_min", "elapsed_min"]]

def tally(data, suffix=""):
    elapsed, promise = data["elapsed_min" + suffix], data["promise_min" + suffix]
    return f"orders={len(data)},measured={elapsed.count()},on_time={elapsed.le(promise).sum()}"

before = load("dispatch-extract-first.csv")
after = load("dispatch-extract-corrected.csv")
print("all_before:" + tally(before))
print("all_after:" + tally(after))
shared = before.merge(after, on="id", how="inner", suffixes=("_before", "_after"), validate="one_to_one")
same_promise = shared.promise_min_before.eq(shared.promise_min_after)
measured_before = shared.elapsed_min_before.notna()
measured_after = shared.elapsed_min_after.notna()
paired = shared.loc[same_promise & measured_before & measured_after]
print(f"shared:{len(shared)},promise_revised={(~same_promise).sum()},"
      f"gained_measurement={(~measured_before & measured_after).sum()},"
      f"lost_measurement={(measured_before & ~measured_after).sum()}")
print("paired_before:" + tally(paired, "_before"))
print("paired_after:" + tally(paired, "_after"))
for row in paired.sort_values("id").itertuples(index=False):
    old = "on_time" if row.elapsed_min_before <= row.promise_min_before else "late"
    new = "on_time" if row.elapsed_min_after <= row.promise_min_after else "late"
    if old != new:
        print(f"changed_status:{row.id},{old}->{new}")`;

export const extractRateOutput = `all_before:orders=6,measured=5,on_time=3
all_after:orders=6,measured=5,on_time=4
shared:4,promise_revised=0,gained_measurement=1,lost_measurement=1
paired_before:orders=2,measured=2,on_time=1
paired_after:orders=2,measured=2,on_time=2
changed_status:002,late->on_time`;

export const readingExtractRateParity = note(
  "compare-same-dispatches-across-extract-revisions",
  b(
    "Compare rates on the same measured shipments",
    "So tỷ lệ trên cùng các vận đơn có số đo",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A report revised after the dispatch week can contain different shipments, corrected durations, or corrected promises. The before-and-after fleet rates describe two publications, not a change in operating performance. To see which reported outcomes changed for the same shipments, compare shared IDs with measurements in both versions and unchanged promises. Keep the exclusions visible.",
          "Bản báo cáo sửa sau tuần điều phối có thể chứa nhóm đơn khác, sửa thời gian hoặc sửa cam kết. Tỷ lệ trước và sau mô tả hai bản công bố, chưa cho thấy hiệu quả vận hành thay đổi. Muốn biết kết quả báo cáo của cùng các đơn có đổi không, chỉ so những mã chung có số đo ở cả hai bản và cam kết không đổi. Vẫn phải báo các đơn không đủ điều kiện so sánh.",
        )[lang],
        method: [
          extractFiles[lang],
          b(
            "Use Python 3.12 and pandas 2.2.3. Promise and elapsed time are whole minutes; a measured delivery at or below the promise counts on time. Keep nullable integers and reject missing promises, negative times, and invalid IDs. Report totals, measured counts and known on-time counts for each complete extract, then inner-join on ID for the separate fixed-pair view. From the shared IDs report changed promises and gained or lost measurements before restricting the comparison. These flags can overlap if a promise and measurement change on the same row.",
            "Dùng Python 3.12 và pandas 2.2.3. Cam kết và thời gian thực tế tính bằng phút nguyên; nếu có số đo và không vượt cam kết thì đúng hẹn. Dùng kiểu số nguyên cho phép thiếu, từ chối cam kết trống, thời gian âm và mã không hợp lệ. Báo tổng số đơn, số có số đo và số xác nhận đúng hẹn của từng bản đầy đủ. Sau đó nối trong theo mã để lập bảng so cặp riêng. Trong các mã chung, báo số đổi cam kết, có thêm hoặc mất số đo trước khi lọc. Những dấu hiệu này có thể trùng nhau nếu cùng một dòng đổi cả cam kết lẫn số đo.",
          )[lang],
        ].join("\n\n"),
        worked: [
          b(
            "The published measured rate moves from 3/5 to 4/5. Four IDs are in both extracts, but shipment 1 gains a measurement and 003 loses one, leaving only two comparable pairs. In those two, 002 changes from late at 60 minutes to on time at 40, with a fixed 45-minute promise. The paired result goes from 1/2 to 2/2. Do not subtract the two rate changes and label the remainder as the causal effect of selection.",
            "Tỷ lệ công bố trong nhóm có số đo tăng từ 3/5 lên 4/5. Có bốn mã chung, nhưng đơn 1 có thêm số đo còn 003 mất số đo, nên chỉ còn hai cặp so được. Trong hai cặp này, 002 từ trễ ở 60 phút thành đúng hẹn ở 40 phút, với cam kết giữ nguyên 45 phút. Kết quả theo cặp đổi từ 1/2 lên 2/2. Không lấy chênh lệch giữa hai mức thay đổi tỷ lệ rồi gọi phần còn lại là tác động nhân quả của việc chọn đơn.",
          )[lang],
          pythonFence(extractRateCode),
          outputFence(extractRateOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A corrected outcome describes the report, not the trip",
          "Sửa số liệu báo cáo không làm chuyến hàng thay đổi",
        ),
        variation: b(
          "The trip already happened. A corrected duration can reflect a better observation or a processing change. Verify the original source and preserve both extract versions. The paired result describes two common measured cases, not all six shipments and not the likely on-time rate of future weeks.",
          "Chuyến hàng đã diễn ra. Sửa thời gian có thể do tìm được số đo tốt hơn hoặc đổi cách xử lý. Hãy xác minh nguồn gốc và giữ cả hai bản xuất. Kết quả theo cặp chỉ mô tả hai đơn có số đo chung, không đại diện cho cả sáu đơn hay dự báo tỷ lệ đúng hẹn của các tuần sau.",
        )[lang],
        practice: [
          b(
            "In a fresh copy of the corrected extract, change shipment 002's promise from 45 to 50. Rerun. Does it remain in the fixed-pair comparison?",
            "Trong bản sao mới của bản sửa, đổi cam kết đơn 002 từ 45 lên 50 rồi chạy lại. Đơn đó còn trong phép so theo cặp cố định không?",
          ),
          b(
            "No. The fleet counts and rates stay as before because 002 is still on time in the correction. The promise-revised count becomes one; the paired table retains only shipment 001.",
            "Không. Số đếm và tỷ lệ toàn bộ vẫn như trước vì 002 vẫn đúng hẹn ở bản sửa. Số đơn đổi cam kết tăng lên một; bảng so cặp chỉ còn đơn 001.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "An ID appears in both extracts but its promised time changed. Should it be used in this fixed-promise pair comparison?",
    "Một mã có ở cả hai bản nhưng thời gian cam kết đổi. Có dùng mã đó để so theo cặp giữ nguyên cam kết không?",
  ),
  [
    b(
      "No. Count the changed promise separately and exclude it from this pair definition.",
      "Không. Đếm riêng đơn đổi cam kết và không đưa vào nhóm cặp này.",
    ),
    b(
      "Yes, because the ID matches no other row.",
      "Có, vì mã không khớp với dòng nào khác.",
    ),
    b(
      "Yes, after silently replacing the original promise with the new one.",
      "Có, sau khi âm thầm thay cam kết gốc bằng cam kết mới.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
