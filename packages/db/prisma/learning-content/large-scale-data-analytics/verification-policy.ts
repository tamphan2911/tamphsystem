import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const verificationPolicyCode = `from collections import Counter

# ID, promise in minutes, gate elapsed minutes, proof elapsed minutes.
rows = [
    ("01", 40, 32, 32), ("02", 40, 41, 42), ("03", 40, 39, 40),
    ("04", 40, 40, 41), ("05", 40, 0, None), ("06", 40, None, None),
    ("07", 40, 0, 0), ("08", 40, 15, 35),
]

def reference_status(promise, gate, proof, policy):
    if gate is None or proof is None:
        return "missing_source"
    agrees_on_time = (gate <= promise) == (proof <= promise)
    if not agrees_on_time:
        return "boundary_dispute"
    limit = {"exact": 0, "within_two": 2, "status_only": None}[policy]
    if limit is not None and abs(gate - proof) > limit:
        return "duration_dispute"
    return "on_time" if gate <= promise else "late"

for policy in ("exact", "within_two", "status_only"):
    results = {id: reference_status(promise, gate, proof, policy) for id, promise, gate, proof in rows}
    counts = Counter(results.values())
    resolved = counts["on_time"] + counts["late"]
    print(f"{policy}:resolved={resolved}/{len(rows)},on_time={counts['on_time']}/{resolved},"
          f"duration_dispute={counts['duration_dispute']},boundary_dispute={counts['boundary_dispute']},"
          f"missing_source={counts['missing_source']}")
    print("accepted:" + ",".join(id for id, result in results.items() if result in ("on_time", "late")))`;

export const verificationPolicyOutput = `exact:resolved=2/8,on_time=2/2,duration_dispute=3,boundary_dispute=1,missing_source=2
accepted:01,07
within_two:resolved=4/8,on_time=3/4,duration_dispute=1,boundary_dispute=1,missing_source=2
accepted:01,02,03,07
status_only:resolved=5/8,on_time=4/5,duration_dispute=0,boundary_dispute=1,missing_source=2
accepted:01,02,03,07,08`;

export const readingVerificationPolicy = note(
  "compare-duration-and-outcome-verification-policies",
  b(
    "Compare what different verification rules actually establish",
    "So các quy tắc xác minh để biết mỗi quy tắc kết luận được gì",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Exact agreement on elapsed minutes is stricter than agreement on whether a shipment was on time. A process owner may permit a small disagreement when both readings fall on the same side of the promise. Compare the policies on one fixed dispatch population; otherwise changes in who was counted obscure changes in the rule.",
          "Hai nguồn ghi trùng số phút là yêu cầu chặt hơn việc cùng xác định đơn đúng hay trễ. Người phụ trách có thể cho phép chênh lệch nhỏ nếu hai số đo đều dẫn tới cùng kết luận về cam kết. So các quy tắc trên cùng một danh sách điều phối, để việc thay đổi thành phần đơn không che tác động của quy tắc.",
        )[lang],
        method: b(
          "Run with standard Python. Inputs are eight synthetic shipments with a 40-minute promise and at most one valid nonnegative reading per source. Check missing readings first, then disagreement about the promise. Exact requires the same elapsed minutes, within_two permits at most two minutes of difference with the same on-time classification, and status_only accepts any same-side pair. Do not pick one source or average readings to construct a supposedly verified duration.",
          "Chạy bằng Python có sẵn. Dữ liệu gồm tám đơn mô phỏng, cam kết 40 phút, mỗi nguồn có tối đa một số đo hợp lệ không âm. Kiểm tra thiếu số đo trước, sau đó kiểm tra hai nguồn có cùng kết luận về cam kết không. Exact yêu cầu trùng số phút; within_two cho chênh tối đa hai phút nếu cùng kết luận đúng hay trễ; status_only chấp nhận mọi cặp cùng kết luận. Không chọn một nguồn hoặc lấy trung bình để tạo ra số phút rồi gọi đó là đã xác minh.",
        )[lang],
        worked: [
          b(
            "Shipment 04 has readings of 40 and 41 minutes. They differ by only one minute but disagree at the promise boundary, so every policy leaves it unresolved. Shipment 08 has readings 15 and 35; status_only confirms the classification but not the duration. Shipment 05 has a measured zero from one source but no second reading. Each policy covers a different number of the same eight shipments, so the resolved-only rates are not directly comparable as fleet rates.",
            "Đơn 04 có hai số đo 40 và 41 phút. Chỉ lệch một phút nhưng hai nguồn kết luận khác nhau ở mốc cam kết, nên cả ba quy tắc đều chưa xác nhận. Đơn 08 có số đo 15 và 35; status_only xác nhận được đúng hẹn nhưng không xác nhận được số phút. Đơn 05 có số đo 0 ở một nguồn nhưng thiếu nguồn thứ hai. Mỗi quy tắc xác nhận được số đơn khác nhau trên cùng tám đơn, nên không so trực tiếp các tỷ lệ trong nhóm đã xác nhận như tỷ lệ toàn bộ.",
          )[lang],
          pythonFence(verificationPolicyCode),
          outputFence(verificationPolicyOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Choose a policy for the reporting question",
          "Chọn quy tắc theo câu hỏi báo cáo",
        ),
        variation: b(
          "Even two agreeing sources may share an upstream error. If the report needs exact duration for a service-time distribution, status agreement is insufficient. Choose and document any tolerance from the measurement process, not from which threshold gives a better dashboard. Keep disputed IDs for independent checks.",
          "Hai nguồn cùng kết luận vẫn có thể dùng chung dữ liệu gốc bị lỗi. Nếu cần thời lượng chính xác để lập phân bố thời gian giao hàng, chỉ cùng kết luận đúng hay trễ là chưa đủ. Chọn và ghi rõ mức chênh cho phép dựa vào cách đo, không chọn vì cho chỉ tiêu đẹp hơn. Giữ các mã mâu thuẫn để xác minh độc lập.",
        )[lang],
        practice: [
          b(
            "Change shipment 03's second reading to 42 and rerun. What changes under the two relaxed policies?",
            "Đổi số đo thứ hai của đơn 03 thành 42 rồi chạy lại. Hai quy tắc nới điều kiện thay đổi thế nào?",
          ),
          b(
            "It moves from on time to boundary dispute under within_two and status_only. The exact policy still does not accept it, but now reports a boundary dispute instead of a duration dispute.",
            "Đơn đó chuyển từ đúng hẹn sang mâu thuẫn ở mốc cam kết theo within_two và status_only. Quy tắc exact vẫn không chấp nhận, nhưng nay ghi mâu thuẫn ở mốc cam kết thay vì mâu thuẫn số phút.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "The two sources differ by one minute but give different on-time classifications. Does the within_two rule resolve this shipment?",
    "Hai nguồn lệch một phút nhưng kết luận đúng hẹn khác nhau. Quy tắc within_two có xác nhận đơn này không?",
  ),
  [
    b(
      "No; the on-time classifications must also agree.",
      "Không; hai nguồn còn phải cùng kết luận đúng hay trễ.",
    ),
    b(
      "Yes; any difference up to two minutes is accepted.",
      "Có; mọi chênh lệch không quá hai phút đều được chấp nhận.",
    ),
    b(
      "Yes; classify from whichever source reports fewer minutes.",
      "Có; lấy kết luận của nguồn báo ít phút hơn.",
    ),
  ],
  { correct: 0, minutes: 34 },
);
