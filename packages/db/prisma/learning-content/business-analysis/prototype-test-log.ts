import { baLesson, baPractice, t } from "./model";

export const prototypeTestLog = baLesson({
  key: "audit-first-exposure-before-selecting-a-prototype",
  title: t(
    "Workshop: Choose a notice prototype from a mixed test log",
    "Thực hành: Chọn mẫu thông báo từ nhật ký thử có nhiều loại lượt",
  ),
  minutes: 38,
  workshop: true,
  concept: t(
    "First-time comprehension, assisted recovery and unauthorized disclosure are different outcomes. Set the unit and decision rule before looking at success figures. A first-attempt rate should count one observed first attempt per participant; a privacy guardrail can include all valid attempts, because a late disclosure matters too.",
    "Hiểu ngay lần đầu, làm lại được khi có trợ giúp và lộ thông tin không có quyền xem là ba kết quả khác nhau. Chốt đơn vị đếm và quy tắc quyết trước khi nhìn tỷ lệ. Tỷ lệ lần đầu chỉ lấy một lượt quan sát đầu mỗi người; điều kiện bảo vệ thông tin có thể xét mọi lượt hợp lệ vì lộ ở lượt sau vẫn là vi phạm.",
  ),
  method: t(
    "Open [the synthetic prototype trial log](" +
      baPractice +
      "/prototype-first-exposure.csv). Group by participant. An observed first attempt must have attempt_no = 1 and valid = 1. Count independent successes where outcome is success and assisted = 0. Report missing first exposure separately. Review restricted_data_shown = 1 on any valid attempt. The owner permits the next interactive test only if at least two of three observed first attempts succeed independently, all three include a verified outcome, and there is no disclosure. This is a decision for the sampled group, not an inference for everyone.",
    "Mở [nhật ký giả lập đợt thử mẫu](" +
      baPractice +
      "/prototype-first-exposure.csv). Nhóm theo mã người tham gia. Lượt đầu quan sát được phải có attempt_no = 1 và valid = 1. Tự làm được khi outcome là success và assisted = 0. Báo riêng người thiếu lượt đầu. Kiểm restricted_data_shown = 1 ở bất kỳ lượt hợp lệ nào. Người phụ trách chỉ cho thử tương tác bước tiếp nếu ít nhất hai trong ba lượt đầu có thể xác minh là tự làm được, đủ kết quả cho cả ba và không lộ thông tin. Đây là quyết định trên nhóm đã thử, không phải kết luận cho mọi người dùng.",
  ),
  worked: t(
    "Prototype A has three valid first attempts: P01 succeeds independently, P02 fails, and P03 succeeds only with help. P02 succeeds on a retry but also sees restricted data. P04's invalid first attempt cannot be replaced with a later success. Result for A: 1/3 independent first-time success, one participant without a valid first result, and one disclosure. Prototype B has first results for P05–P07: two independent successes and one failure. B has no disclosure in the observed attempts. Advance B only to the planned interactive test; stop A and correct the access issue.",
    "Mẫu A có ba lượt đầu hợp lệ: P01 tự làm được, P02 không làm được, P03 chỉ làm được khi có người giúp. P02 làm được khi thử lại nhưng lại thấy thông tin hạn chế. Lượt đầu của P04 không hợp lệ, không lấy lượt sau thay thế. Kết quả A: 1/3 tự làm được lần đầu, một người thiếu kết quả lần đầu hợp lệ và một lượt lộ thông tin. Mẫu B có kết quả lần đầu của P05–P07: hai người tự làm được, một người không. Các lượt quan sát ở B không lộ thông tin. Chỉ đưa B vào bước thử tương tác đã định; dừng A để sửa quyền xem.",
  ),
  variation: t(
    "If the disclosure occurred only on a retry in B, the first-attempt rate would stay 2/3, but B would fail the separate disclosure guardrail. Do not filter the privacy check to the same rows used for first-time comprehension.",
    "Nếu chính B lộ thông tin ở lượt thử lại, tỷ lệ lần đầu vẫn 2/3 nhưng B trượt điều kiện bảo vệ thông tin. Đừng lọc ca kiểm quyền xem về đúng tập dòng dùng để đo đọc hiểu lần đầu.",
  ),
  practice: [
    t(
      "Suppose P07's first outcome becomes invalid, but their successful second attempt remains. Recompute what is known for B and decide whether the stated gate still passes.",
      "Giả sử kết quả lần đầu của P07 không còn hợp lệ nhưng lượt hai vẫn thành công. Tính lại phần biết được của B và quyết định còn đủ điều kiện qua bước tiếp không.",
    ),
    t(
      "Two of two observed first attempts succeeded independently, one first outcome is now unknown, and the later success is not first exposure. B no longer meets the minimum of three verified first attempts. Request a replacement first-exposure observation rather than reporting 100% as a pass.",
      "Hai trên hai lượt đầu quan sát được là tự làm được, còn một kết quả lần đầu chưa biết. Thành công lần hai không tính thay lần đầu. B không còn đủ tối thiểu ba lượt đầu xác minh được. Hãy thu thêm một quan sát lần đầu hợp lệ, không báo 100% rồi cho qua.",
    ),
  ],
  check: [
    t(
      "Why does P02's retry matter if it is excluded from A's first-exposure rate?",
      "Vì sao lượt thử lại của P02 vẫn quan trọng dù không tính vào tỷ lệ lần đầu của A?",
    ),
    t(
      "It is evidence of a separate disclosure failure.",
      "Nó là bằng chứng vi phạm điều kiện bảo vệ thông tin.",
    ),
    t("It replaces P02's first outcome.", "Nó thay kết quả lần đầu của P02."),
    t(
      "It increases the number of participants in the trial.",
      "Nó làm tăng số người tham gia.",
    ),
  ],
});
