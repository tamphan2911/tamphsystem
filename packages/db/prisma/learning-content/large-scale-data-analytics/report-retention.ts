import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportRetentionCode = `# Logical clock in minutes; 40 minutes of grace after retirement.
retired_at = {"v1": 30, "v2": 60, "v3": 80}
current = "v4"
rollback = {"v3"}
# Each lease expires at its deadline, not after its deadline.
leases = [("v1", 100), ("v2", 98), ("v1", 118)]

def plan(now, grace, retired, active, rollback, leases):
    leased = {version for version, until in leases if now < until}
    reasons = {}
    for version, retired_time in sorted(retired.items()):
        keep = []
        if version == active:
            keep.append("current")
        if version in rollback:
            keep.append("rollback")
        if version in leased:
            keep.append("reader")
        if now < retired_time + grace:
            keep.append("grace")
        reasons[version] = "+".join(keep) or "eligible"
    return reasons

def show(now):
    outcome = plan(now, 40, retired_at, current, rollback, leases)
    print(f"minute {now}: " + ", ".join(f"{v}={state}" for v, state in outcome.items()))

show(99)
show(100)
show(118)`;

export const reportRetentionOutput = `minute 99: v1=reader, v2=grace, v3=rollback+grace
minute 100: v1=reader, v2=eligible, v3=rollback+grace
minute 118: v1=eligible, v2=eligible, v3=rollback+grace`;

export const readingReportRetention = note(
  "retain-report-versions-for-in-flight-readers-and-rollback",
  b(
    "Keep old versions while readers or rollback still need them",
    "Giữ phiên bản cũ khi còn người đọc hoặc còn cần quay lui",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A reader begins on one immutable version, but it may need the files long after another version becomes current. Deleting everything except the current version makes that read fail. Separate retention for readers, rollback, and a grace period. Retain a version while any of those protections applies.",
          "Người đọc bắt đầu với một phiên bản cố định nhưng có thể vẫn cần tệp sau khi hệ thống chuyển sang bản mới. Xóa hết các bản trừ bản hiện hành sẽ làm lượt đọc đó lỗi. Hãy tách ba lý do giữ bản: còn người đang đọc, cần quay lui và chưa hết thời gian giữ tối thiểu. Chỉ cần còn một lý do thì chưa được xóa.",
        )[lang],
        method: b(
          "An input map gives the minute at which each candidate stopped being current. The grace deadline is that minute plus 40. Readers hold renewable leases, represented here by a version and an exclusive expiry minute. A version is still in use if any lease for it is active. Check all protections using the same reference clock. The code only proposes eligibility; it does not delete files.",
          "Bảng đầu vào ghi phút mỗi bản thôi là bản hiện hành. Hạn giữ tối thiểu bằng phút đó cộng 40. Quyền giữ bản cho người đọc có thể gia hạn; ở đây mỗi quyền có mã phiên bản và phút hết hạn, không tính chính phút đó. Một bản còn người dùng nếu ít nhất một quyền vẫn hiệu lực. Kiểm tra mọi điều kiện theo cùng một mốc giờ. Mã chỉ đề xuất bản nào đủ điều kiện, không xóa tệp.",
        )[lang],
        worked: [
          pythonFence(reportRetentionCode),
          outputFence(reportRetentionOutput),
          b(
            "At minute 99, v2's reader has expired but its grace period has not. At 100, v2 becomes eligible. The first v1 lease ends at 100, but the second keeps v1 protected until minute 118. At 118 v3 is still protected for both rollback and grace. Current v4 is not a retired candidate at all.",
            "Ở phút 99, quyền giữ v2 đã hết hạn nhưng thời gian giữ tối thiểu chưa hết. Đến phút 100, v2 đủ điều kiện dọn. Quyền thứ nhất của v1 hết lúc 100, nhưng quyền thứ hai giữ v1 tới phút 118. Ở phút 118, v3 vẫn được giữ vì còn cả nhu cầu quay lui và thời gian giữ tối thiểu. Bản hiện hành v4 không nằm trong danh sách các bản đã thôi dùng.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Recheck eligibility when committing removal",
          "Kiểm tra lại ngay lúc chốt việc thu hồi",
        ),
        variation: b(
          "A cleanup plan can become stale if a lease renews or someone selects the version as the rollback target. A real system must coordinate publication, the reader's initial pin and renewals, and cleanup under compatible coordination rules. For example, require a live lease while reading, close a version to new pins before removal, and recheck protections under the same lock before committing its retirement from storage. This snapshot function supplies none of that coordination.",
          "Kế hoạch dọn có thể lỗi thời nếu quyền đọc được gia hạn hoặc bản được chọn để quay lui. Hệ thống thật phải phối hợp việc công bố, giữ bản lúc bắt đầu đọc, gia hạn và thu hồi theo cùng quy tắc. Chẳng hạn, yêu cầu quyền còn hiệu lực khi đọc, không nhận lượt giữ bản mới trước khi thu hồi, rồi kiểm tra lại các điều kiện dưới cùng một khóa trước khi chốt. Hàm tính trên bản chụp này không làm các bước phối hợp đó.",
        )[lang],
        practice: [
          b(
            "Print show(120). Then add a v1 lease that expires at minute 125 and run again. Which version's eligibility changes?",
            "In show(120), sau đó thêm một quyền giữ v1 hết hạn vào phút 125 rồi chạy lại. Bản nào đổi điều kiện dọn?",
          ),
          b(
            "At 120 v3 stays protected by rollback alone. The new lease changes v1 from eligible to reader; it does not affect v2 or v3.",
            "Ở phút 120, v3 chỉ còn được giữ để quay lui. Quyền mới đổi v1 từ đủ điều kiện dọn sang đang có người đọc; v2 và v3 không đổi.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Why can't the cleanup job delete v1 as soon as the first lease expires?",
    "Vì sao tác vụ dọn không được xóa v1 ngay khi quyền giữ thứ nhất hết hạn?",
  ),
  [
    b(
      "Another reader still holds an active lease.",
      "Một người đọc khác vẫn còn quyền giữ bản.",
    ),
    b(
      "Every old version always stays current for 40 more minutes.",
      "Mọi bản cũ luôn là bản hiện hành thêm 40 phút.",
    ),
    b(
      "The first lease can retire only v2.",
      "Quyền thứ nhất chỉ có thể cho thu hồi v2.",
    ),
  ],
  { correct: 0, minutes: 38 },
);
