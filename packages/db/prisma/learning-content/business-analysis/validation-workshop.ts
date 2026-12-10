import { baLesson, baPractice, t } from "./model";

export const validationWorkshop = baLesson({
  key: "reconcile-observed-results-with-the-accepted-version",
  title: t(
    "Audit an acceptance run before recommending release",
    "Rà kết quả nghiệm thu trước khi đề xuất đưa vào dùng",
  ),
  minutes: 42,
  workshop: true,
  concept: t(
    "An acceptance audit compares each observed outcome with the expected behavior in the applicable requirement version. A release decision should report blockers and contradictions, not only a pass rate. Older-version controls still matter but are not evidence about the behavior of a new version.",
    "Rà nghiệm thu là so kết quả quan sát với cách cần chạy theo phiên bản áp dụng. Quyết định đưa vào dùng phải báo chỗ chặn và mâu thuẫn, không chỉ tỷ lệ đạt. Bộ kiểm cũ vẫn có ích nhưng không tự chứng minh bản mới chạy đúng.",
  ),
  method: t(
    "Open [the synthetic acceptance results](" +
      baPractice +
      "/validation-acceptance.csv). Both versions require an eligible claim, a recorded receipt and at least one independent check before Ready. Version R7v1 needs two checks at or above 400,000 VND; R7v2 needs two at or above 300,000. Hold when any condition is missing. In a separate column, derive expected states for both versions, then compare against the observed state. Do not replace or delete observations.",
    "Mở [kết quả nghiệm thu giả định](" +
      baPractice +
      "/validation-acceptance.csv). Cả hai bản đều đòi hồ sơ đủ điều kiện, ghi nhận đã nhận và ít nhất một lượt kiểm độc lập trước khi vào Sẵn sàng. R7v1 cần hai lượt từ 400.000 đồng; R7v2 cần hai lượt từ 300.000. Thiếu điều kiện nào thì Giữ. Thêm cột tự tính trạng thái mong đợi theo từng bản rồi so với quan sát. Không xóa hay sửa số đã quan sát.",
  ),
  worked: t(
    "| Version | Tested cases | Outcome |\n| --- | ---: | --- |\n| R7v2 | 8 | Five match; V02, V04 and V06 were marked Ready incorrectly |\n| R7v1 | 2 | Both match the earlier threshold and receipt rules |\n\nV02 hits the threshold but has only one check. V04 is ineligible regardless of two checks. V06 has no recorded receipt. Recommend holding release; group the mismatches by rule, verify workflow and data, and keep both old-version tests for regression.",
    "| Phiên bản | Số ca | Kết quả |\n| --- | ---: | --- |\n| R7v2 | 8 | Năm ca khớp; V02, V04 và V06 bị ghi Sẵn sàng sai |\n| R7v1 | 2 | Cả hai khớp ngưỡng và quy tắc nhận cũ |\n\nV02 đúng ngưỡng nhưng chỉ có một lượt kiểm. V04 không đủ điều kiện dù có hai lượt kiểm. V06 không có ghi nhận đã nhận. Đề nghị chưa đưa vào dùng; nhóm ca lệch theo quy tắc, kiểm dữ liệu và luồng, giữ hai ca bản cũ để kiểm không hỏng lại.",
  ),
  variation: t(
    "If version 2 uses a strict ‘above 300,000’ threshold instead, V02 would match the changed expected result. That is a change to the requirement, not an acceptable silent repair. V04 and V06 would still fail.",
    "Nếu bản 2 đổi sang ‘trên 300.000’, V02 sẽ khớp kết quả mới. Đó là thay yêu cầu, không được tự sửa cho khớp. V04, V06 vẫn không đạt.",
  ),
  practice: [
    t(
      "Propose three retests for the mismatches and one regression check for an expected pass. Explain who approves a different threshold if the sponsor requests it.",
      "Đề nghị ba ca kiểm lại cho chỗ lệch và một ca kiểm không hỏng lại cho kết quả đang đúng. Ai duyệt nếu người bảo trợ muốn đổi ngưỡng?",
    ),
    t(
      "Retest the exact threshold with one check, the ineligible case with both checks, and the eligible case whose receipt is absent. Retain V07 to prove a valid exact-threshold case still reaches Ready. Record a separate proposal and obtain the authorised policy decision before changing expected results.",
      "Thử đúng ngưỡng chỉ có một lượt, ca không đủ dù đủ hai lượt và ca đủ nhưng thiếu xác nhận nhận. Giữ V07 để chứng minh đúng ngưỡng và đủ điều kiện vẫn vào Sẵn sàng. Ghi đề nghị riêng và xin người có quyền duyệt trước khi đổi kết quả mong đợi.",
    ),
  ],
  check: [
    t(
      "Why separate V09 and V10 from version 2's pass rate?",
      "Vì sao không gộp V09, V10 vào tỷ lệ đạt bản 2?",
    ),
    t(
      "They test a different rule version; report them separately as regression evidence.",
      "Hai ca kiểm bản quy tắc khác; báo riêng làm bằng chứng không hỏng lại.",
    ),
    t(
      "They have no useful evidence for any purpose.",
      "Hai ca không có tác dụng gì.",
    ),
    t(
      "Because only failures can enter a pass-rate denominator.",
      "Vì mẫu số tỷ lệ đạt chỉ được tính ca hỏng.",
    ),
  ],
});
