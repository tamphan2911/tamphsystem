import { crowdLesson, crowdPractice, t } from "./model";

export const payoutFile = crowdPractice + "/payout-review-cases.csv";

export const readingGovernanceWorkshop = crowdLesson({
  key: "run-a-payout-hold-and-release-review",
  title: t(
    "Decide which payouts still need review",
    "Sàng lọc các khoản chuyển tiền cho chiến dịch",
  ),
  concept: t(
    "A cash check, an independent approval, a verified destination, and a clear dispute status answer different questions. A pass on one does not offset a fail on another. At Foundry, a row marked review-ready can go to the final reviewer; it does not initiate a transfer.",
    "Đối chiếu tiền, phê duyệt độc lập, xác minh tài khoản nhận và kiểm tra tranh chấp là bốn việc khác nhau. Đạt ở bước này không bù được lỗi ở bước kia. Tại Foundry, dòng đủ điều kiện được chuyển cho người duyệt cuối, chứ không làm phát sinh lệnh chuyển tiền.",
  ),
  method: t(
    "Open the [payout review CSV](" +
      payoutFile +
      ") as a table with a header. Each row is a different campaign at the same cutoff. Columns A–H are campaign, cash visible at the provider, documented outgoing pending, recorded amount left, requested payout, independent approval, destination verified, and unresolved dispute. Amounts are in million VND. The ledger has already deducted the pending amounts. A 1 means yes; a 0 means no. These are fictional platform controls, not rules for a real provider.",
    "Mở [tệp CSV rà soát khoản chuyển](" +
      payoutFile +
      ") dưới dạng bảng có hàng tiêu đề. Mỗi dòng là một chiến dịch khác nhau tại cùng thời điểm chốt sổ. Cột A–H là mã chiến dịch, tiền hiển thị ở bên thanh toán, khoản chuyển đi đang chờ có chứng từ, số còn lại theo sổ, số đề nghị chuyển, đã có phê duyệt độc lập, đã xác minh tài khoản nhận và còn tranh chấp chưa giải quyết. Đơn vị tiền là triệu đồng. Sổ đã trừ các khoản đang chờ. Số 1 là có, 0 là không. Đây là quy trình giả định, không phải quy định của đơn vị thanh toán thật.",
  ),
  worked: t(
    'Set I2 to `=B2-C2` and J2 to `=I2-D2`. J records the unexplained discrepancy, signed as adjusted provider cash minus recorded cash. In K2, enter `=IF(AND(J2=0,E2<=D2,F2=1,G2=1,H2=0),"review-ready","hold")` and fill down to row 9. Adapt argument separators to your spreadsheet. For `clear`, I is 45 and J is 0; the request of 28 fits and all other checks pass. For `unexplained_gap`, I is 50 and J is +4, so the row is on hold even though 25 is below the recorded 46. In a new column, list every failed check for each held row. For example, `multiple_holds` has J = +1, no independent approval, and no verified destination.',
    'Tại I2 nhập `=B2-C2`, rồi tại J2 nhập `=I2-D2`. Cột J ghi phần chênh chưa giải thích được: tiền đã điều chỉnh ở bên thanh toán trừ số theo sổ. Tại K2 nhập `=IF(AND(J2=0,E2<=D2,F2=1,G2=1,H2=0),"review-ready","hold")` rồi kéo đến dòng 9. Đổi dấu phân cách đối số nếu ứng dụng yêu cầu. Với `clear`, I là 45 và J là 0; đề nghị 28 không vượt số còn lại và các điều kiện khác đều đạt. Với `unexplained_gap`, I là 50 và J là +4 nên phải tạm giữ dù đề nghị 25 thấp hơn số 46 theo sổ. Thêm cột ghi tất cả lý do tạm giữ cho từng dòng. Ví dụ, `multiple_holds` có J = +1, chưa được duyệt độc lập và chưa xác minh tài khoản nhận.',
  ),
  variationTitle: t(
    "Record both what changed and what did not",
    "Ghi rõ điều đã thay đổi và điều còn vướng",
  ),
  variation: t(
    "For the boundary row, requesting exactly 18 is allowed by the amount check. Raising the request to 19 is a reason to hold even though the two books still agree. If the payout office fixes verified destination on a row with multiple holds, do not erase the other reasons. A corrected row still needs its evidence linked and its payout ID checked for duplicates before approval.",
    "Ở dòng `boundary`, đề nghị đúng 18 triệu vẫn đạt điều kiện về số tiền. Tăng lên 19 triệu thì phải tạm giữ dù hai sổ vẫn khớp. Nếu bộ phận thanh toán xác minh xong tài khoản ở một dòng có nhiều vướng mắc, không xóa các lý do còn lại. Trước khi duyệt vẫn phải gắn chứng từ vào hồ sơ và kiểm tra mã khoản chuyển để tránh trả trùng.",
  ),
  practice: [
    t(
      "On a copy, set destination_verified to 1 for multiple_holds and give it independent approval. Submit your original and revised reasons for holding, the number of review-ready rows before and after, and the next evidence you would ask for.",
      "Trên một bản sao, đổi destination_verified của multiple_holds thành 1 và đánh dấu đã được duyệt độc lập. Nộp các lý do giữ của dòng này trước và sau khi sửa, số dòng đủ điều kiện ở cả hai lần, và nêu chứng từ cần xin tiếp.",
    ),
    t(
      "Originally, clear and boundary are the only two review-ready rows. The revised multiple_holds still has 34 - 3 - 30 = +1, so the count stays at two. Pull the provider statement and campaign ledger entries at the same cutoff, then trace the 1 million difference to a specific movement. Do not change an amount just to force agreement.",
      "Ban đầu chỉ clear và boundary đủ điều kiện, tổng cộng hai dòng. Sau khi sửa, multiple_holds vẫn lệch 34 - 3 - 30 = +1 nên số dòng đủ điều kiện vẫn là hai. Lấy sao kê từ đơn vị thanh toán và các bút toán chiến dịch tại cùng thời điểm, rồi lần theo giao dịch tạo ra chênh lệch 1 triệu. Không sửa số chỉ để hai bên khớp nhau.",
    ),
  ],
  check: [
    t(
      "The ledger agrees and the request is within the balance, but the destination is not verified. How do you classify it?",
      "Hai sổ khớp và số xin chuyển không vượt số dư, nhưng chưa xác minh tài khoản nhận. Xếp dòng này thế nào?",
    ),
    t(
      "Hold it; document and independently verify the destination.",
      "Tạm giữ; ghi nhận lý do và xác minh tài khoản nhận qua kênh độc lập.",
    ),
    t(
      "Release it because the reconciliation is clean.",
      "Cho chuyển vì đối chiếu đã khớp.",
    ),
    t(
      "Reject the entire campaign as fraudulent.",
      "Kết luận cả chiến dịch gian lận.",
    ),
  ],
  minutes: 45,
  workshop: true,
});
