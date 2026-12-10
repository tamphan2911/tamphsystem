import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const baselineGroupAuditCode = `from collections import defaultdict

# One dispatch per row; None is an unresolved delivery, not a zero duration.
dispatches = [("N", "day", 45, 44), ("N", "night", 45, 51),
              ("S", "day", 60, 60), ("S", "night", 60, None)]
expected = defaultdict(lambda: [0, 0, 0])
for hub, shift, promise, actual in dispatches:
    counts = expected[hub, shift]
    counts[0] += 1
    if actual is not None:
        counts[1] += 1
        counts[2] += actual <= promise

candidate = [("N", "day", 1, 1, 0), ("N", "night", 1, 1, 1),
             ("S", "day", 1, 1, 1), ("S", "night", 1, 0, 0)]

def compare(report):
    keys = [(hub, shift) for hub, shift, *_ in report]
    if len(set(keys)) != len(keys):
        raise ValueError("duplicate hub-shift group")
    observed = {key: tuple(row[2:]) for key, row in zip(keys, report)}
    print("fleet counts agree:", tuple(map(sum, zip(*observed.values()))) ==
          tuple(map(sum, zip(*expected.values()))))
    for key in sorted(expected.keys() | observed.keys()):
        before = tuple(expected[key]) if key in expected else "ABSENT"
        after = observed.get(key, "ABSENT")
        if before != after:
            print(f"{'/'.join(key)}: expected={before}, report={after}")

compare(candidate)`;

export const baselineGroupAuditOutput = `fleet counts agree: True
N/day: expected=(1, 1, 1), report=(1, 1, 0)
N/night: expected=(1, 1, 0), report=(1, 1, 1)`;

export const readingBaselineGroupAudit = note(
  "reconcile-a-candidate-with-a-local-hub-shift-baseline",
  b(
    "Use a local baseline to check every hub and shift",
    "Dùng kết quả đối chiếu trên máy để kiểm tra từng điểm và ca",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "Before trusting a faster pipeline, use a small input that you can check independently. Compare at the grain of the intended decision. A hub table cannot validate a decision by hub and shift; a wrong assignment to a shift can disappear in the hub and fleet totals.",
          "Trước khi tin chương trình chạy nhanh hơn, hãy dùng bộ dữ liệu nhỏ mà bạn tự đối chiếu được. So ở cấp sẽ dùng để ra quyết định. Bảng theo điểm không kiểm tra được quyết định theo từng điểm-ca: gán nhầm ca có thể không làm đổi tổng theo điểm hay toàn hệ thống.",
        )[lang],
        method: b(
          "Compute a lookup from the raw dispatches using simple Python. Times are minutes and inclusive at the promise. Each (hub, shift) key has counts (dispatches, measured, on time). Require exactly one candidate row per key; compare the union of keys so a missing or unexpected group cannot silently disappear. In this fixture both reports contain at least one group.",
          "Tự tính bảng tra từ các đơn gốc bằng Python cơ bản. Đơn vị là phút và đúng bằng cam kết vẫn tính đúng hẹn. Mỗi cặp (điểm, ca) có ba số: tổng đơn, số có số đo, số đúng hẹn. Mỗi khóa trong báo cáo chỉ được có một dòng; so trên hợp của hai tập khóa để không bỏ sót nhóm thiếu hoặc thừa. Trong bài này hai bảng đều có ít nhất một nhóm.",
        )[lang],
        worked: [
          pythonFence(baselineGroupAuditCode),
          outputFence(baselineGroupAuditOutput),
          b(
            "The fleet matches because N's two errors cancel. Trace the two N shipments to their original shifts before release. S/day meets the promise exactly and S/night has no measurement; these rows each pass a different edge case.",
            "Tổng chung khớp vì hai lỗi ở N bù nhau. Trước khi công bố, tra lại ca gốc của hai đơn tại N. S/ngày đúng bằng cam kết, còn S/đêm chưa có số đo; hai dòng này kiểm tra hai trường hợp biên khác nhau.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Missing group is different from a present group with zero measured",
          "Thiếu nhóm khác với nhóm có mặt nhưng chưa có số đo",
        ),
        variation: b(
          "A filter that drops unresolved shipments entirely would remove S/night although the manifest still contains it. Compare it as absent, not as (1, 0, 0). This protects denominators even when the numerator and the reported rate for other shifts are unchanged.",
          "Nếu lọc bỏ hẳn các đơn chưa rõ, dòng S/đêm sẽ mất dù danh sách vẫn có đơn. Khi so, ghi vắng dòng, không tự thay bằng (1, 0, 0). Nhờ vậy vẫn phát hiện mất mẫu số dù tử số và tỷ lệ các ca khác giữ nguyên.",
        )[lang],
        practice: [
          b(
            "Remove only the S/night candidate row and rerun. Then try appending a duplicate of the N/day row.",
            "Xóa riêng dòng S/đêm của báo cáo rồi chạy lại. Sau đó thử thêm một dòng lặp N/ngày.",
          ),
          b(
            "The first run prints S/night as ABSENT. The second raises a duplicate-group error before comparison.",
            "Lần đầu báo S/đêm vắng dòng. Lần sau báo lỗi trùng nhóm trước khi so kết quả.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "The fleet totals agree, but two shifts disagree. Which result should guide release?",
    "Tổng chung khớp nhưng hai ca lệch. Kết quả nào dùng để quyết định công bố?",
  ),
  [
    b(
      "Hold the report until the shift-level discrepancies are reconciled.",
      "Chưa công bố cho tới khi đối chiếu xong sai lệch ở cấp ca.",
    ),
    b(
      "Publish the shifts because the fleet total is correct.",
      "Công bố vì tổng toàn hệ thống đúng.",
    ),
    b(
      "Delete the incomplete shift before both calculations.",
      "Xóa ca thiếu dữ liệu khỏi cả hai phép tính.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
