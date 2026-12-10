import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const followupCode = `from fractions import Fraction
from random import Random

# Target frame: shipments still unconfirmed at the end of the follow-up window.
frame = {"day": [f"D{i:02}" for i in range(1, 9)], "night": [f"N{i:02}" for i in range(1, 5)]}
budget = {"day": 2, "night": 2}
seed = 23

def select(frame):
    rng = Random(seed)
    return {shift: sorted(rng.sample(sorted(frame[shift]), budget[shift])) for shift in sorted(frame)}

sample = select(frame)
assert sample == select({s: rows[::-1] for s, rows in reversed(list(frame.items()))})
# Independent desk verification returns one state per sampled shipment.
evidence = {"D05": "on_time", "D07": "unknown", "N01": "late", "N04": "on_time"}
assert set(evidence) == {id for ids in sample.values() for id in ids}, "evidence does not match sampled IDs"

low, high = Fraction(0), Fraction(0)
known_weight = Fraction(0)
for shift, ids in sample.items():
    weight = Fraction(len(frame[shift]), len(ids))
    states = [evidence[id] for id in ids]
    yes, unknown = states.count("on_time"), states.count("unknown")
    low += weight * yes
    high += weight * (yes + unknown)
    known_weight += weight * (len(ids) - unknown)
    print(f"{shift}:ids={','.join(ids)},weight={weight},on_time={yes},unknown={unknown}")

population = sum(map(len, frame.values()))
print(f"weighted_resolved:{known_weight}/{population}")
print(f"completed_sample_estimate_range:{low/population}..{high/population}")`;

export const followupOutput = `day:ids=D05,D07,weight=4,on_time=1,unknown=1
night:ids=N01,N04,weight=2,on_time=1,unknown=0
weighted_resolved:8/12
completed_sample_estimate_range:1/2..5/6`;

export const readingFollowupSample = note(
  "draw-and-weight-a-stratified-followup-sample",
  b(
    "Draw a follow-up sample and keep unresolved cases visible",
    "Lấy mẫu xác minh và giữ riêng các đơn chưa rõ kết quả",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The team can verify only four of twelve shipments with missing confirmations. The question is about those twelve, not about all shipments. Build the frame from the original manifest after the fixed observation window. Take a random sample without replacement within each shift so the smaller night shift is represented, and keep the sample draw separate from what investigators later discover.",
          "Nhóm chỉ có thể xác minh bốn trong mười hai đơn chưa có xác nhận. Câu hỏi nói về mười hai đơn này, không phải mọi đơn. Lập danh sách lấy mẫu từ bảng điều phối sau khi hết khoảng theo dõi cố định. Rút ngẫu nhiên không hoàn lại trong từng ca để ca đêm ít đơn hơn vẫn có mặt. Giữ danh sách đã rút tách biệt với kết quả xác minh có sau đó.",
        )[lang],
        method: b(
          "Run with Python 3.12. Sort IDs and stratum names before drawing with the recorded seed, then retain the sampled IDs and frame sizes. For simple random sampling within a stratum, each chosen shipment represents N_h / n_h units. Match results by ID, not by row order. Compute the smallest and largest possible design-weighted point estimates for this realized sample by treating only the unresolved sample outcomes as all late or all on time. The interval is about unresolved outcomes in a given sample, not sampling error or a population guarantee.",
          "Chạy với Python 3.12. Sắp mã đơn và tên tầng trước khi rút theo seed đã ghi, rồi lưu mã đã chọn và quy mô từng tầng. Nếu lấy mẫu ngẫu nhiên đơn giản trong tầng, mỗi đơn được chọn đại diện N_h / n_h đơn. Ghép kết quả theo mã, không theo thứ tự dòng. Để xem ước lượng điểm có trọng số của mẫu này có thể thay đổi đến đâu, tính hai trường hợp: mọi đơn chưa xác minh trong mẫu đều trễ hoặc đều đúng hẹn. Khoảng này chỉ phản ánh phần chưa rõ trong mẫu đã rút, không phải sai số chọn mẫu hay giới hạn chắc chắn của tổng thể.",
        )[lang],
        worked: [
          b(
            "The two day selections each represent four shipments; each night selection represents two. Known on-time outcomes contribute six weighted units. The unresolved day selection represents four more, so the estimate spans 6/12 to 10/12. Eight of twelve weighted units have resolved outcomes in the sample. A raw two-on-time-out-of-three-resolved calculation both changes the denominator and discards the different selection probabilities.",
            "Mỗi đơn được chọn ở ca ngày đại diện bốn đơn, còn ca đêm là hai. Các đơn xác nhận đúng hẹn đóng góp sáu đơn vị có trọng số. Đơn ca ngày chưa xác minh đại diện thêm bốn, nên ước lượng có thể từ 6/12 đến 10/12. Tính theo trọng số, phần đã xác minh là tám trên mười hai. Nếu chỉ lấy hai đơn đúng hẹn chia ba đơn đã xác minh thì vừa đổi mẫu số vừa bỏ qua xác suất được chọn khác nhau.",
          )[lang],
          pythonFence(followupCode),
          outputFence(followupOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Sampling weights do not solve nonresponse",
          "Trọng số chọn mẫu không giải quyết việc thiếu xác minh",
        ),
        variation: b(
          "A small probability sample still has sampling uncertainty even when every case resolves. The printed range is not a confidence interval and does not rule out population rates beyond either endpoint. Do not substitute convenient cases for unresolved ones. Record the investigation evidence and reason independently, then consider a larger follow-up or a design-aware uncertainty analysis.",
          "Mẫu xác suất nhỏ vẫn có sai số chọn mẫu ngay cả khi xác minh được tất cả. Khoảng in ra không phải khoảng tin cậy, cũng không loại trừ tỷ lệ tổng thể nằm ngoài hai đầu mút. Không tự thay đơn chưa xác minh bằng đơn dễ liên hệ. Ghi riêng bằng chứng và lý do chưa xác minh, rồi cân nhắc kiểm tra thêm hoặc đánh giá độ bất định theo đúng thiết kế mẫu.",
        )[lang],
        practice: [
          b(
            "Change the D07 outcome to late and rerun without changing the frame, budget, or seed. Interpret the new range.",
            "Đổi kết quả D07 thành trễ, giữ nguyên danh sách, số đơn được kiểm tra và seed rồi chạy lại. Giải thích khoảng mới.",
          ),
          b(
            "The range collapses to 1/2 because every sampled outcome is now known. That is a point estimate from one sample, not the confirmed rate for all twelve shipments.",
            "Khoảng thu về đúng 1/2 vì đã biết kết quả của mọi đơn trong mẫu. Đây là ước lượng điểm từ một mẫu, không phải tỷ lệ xác nhận của cả mười hai đơn.",
          ),
        ],
        further: b(
          "[Source](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch6/5214809-eng.htm): Statistics Canada on design weights. Explain why the two day selections get more weight even though both shifts supplied the same sample count.",
          "[Source](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch6/5214809-eng.htm): Statistics Canada giải thích trọng số thiết kế (tiếng Anh). Vì sao hai đơn ca ngày có trọng số lớn hơn dù hai ca rút cùng số đơn?",
        )[lang],
      },
      lang,
    ),
  ),
  b(
    "All sampled outcomes become known. Does a collapsed range remove sampling uncertainty?",
    "Đã biết kết quả của mọi đơn trong mẫu nên khoảng thu về một điểm. Sai số chọn mẫu có mất không?",
  ),
  [
    b(
      "No. It removes only the ambiguity from unresolved sampled results.",
      "Không. Chỉ hết phần chưa rõ do các đơn trong mẫu chưa được xác minh.",
    ),
    b(
      "Yes. The point must equal the actual rate for the entire frame.",
      "Có. Điểm đó chắc chắn bằng tỷ lệ thật của toàn bộ danh sách.",
    ),
    b(
      "Yes, because each shift had the same number sampled.",
      "Có, vì mỗi ca rút cùng số đơn.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
