import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const canvasDecisionWorkshop = fintechLesson({
  key: "update-a-lean-canvas-when-a-faster-variant-fails-a-guardrail",
  title: t(
    "Workshop: Revise the canvas after a failed accuracy check",
    "Thực hành: Sửa Lean Canvas khi phép kiểm độ đúng không đạt",
  ),
  concept: t(
    "An observed improvement can justify a narrow update even when the next decision is to hold. A Canvas is more useful when it records stronger and weaker claims separately. Comparing tested variants does not guarantee a causal effect if their groups were assigned without a controlled design.",
    "Kết quả tốt hơn có thể đủ để sửa một nhận định hẹp, dù quyết định vẫn là chưa đi tiếp. Canvas hữu ích hơn khi ghi riêng điều có căn cứ mạnh và yếu. So hai phiên bản đã thử chưa chứng minh tác động nếu cách chia nhóm không được kiểm soát.",
  ),
  method: t(
    "Use the same staged denominators for both variants. Separate time among verified correct completions, critical errors among all starts, and actual setup payments. Compare with the written gates. Make a new Canvas version covering the same segment, name the boxes the evidence changes, and leave the others explicitly unverified when appropriate.",
    "Dùng cùng mẫu số theo từng bước cho hai bản. Tách thời gian trong số tự làm đúng, lỗi trọng yếu trong toàn bộ lượt bắt đầu và tiền cài đặt thật. So với các ngưỡng đã ghi. Lập bản Canvas mới cho cùng nhóm khách, nêu ô nào thay đổi theo bằng chứng và ô nào vẫn chưa xác minh.",
  ),
  worked: t(
    "A small test records four eligible starts and three accepted reports, but an excluded fifth shop asks to join after the cutoff. Keep the result at 3/4. If the protocol required four accepted outputs, mark it not met. The late interest can shape recruitment for a new run, but cannot add to the earlier success count.",
    "Phép thử nhỏ có bốn lượt đủ điều kiện và ba báo cáo đạt; quầy thứ năm muốn tham gia sau khi chốt. Giữ kết quả 3/4. Nếu quy tắc cần bốn kết quả đạt, ghi chưa đạt. Lượt quan tâm sau có thể giúp tuyển cho lần mới, không được cộng vào lượt thành công cũ.",
  ),
  variation: t(
    "Correcting one error in a replay is useful for diagnosis. It does not turn a recorded failure in the original cohort into an original success. Plan a fresh check with the same acceptance rules and preserve both versions of evidence.",
    "Sửa được một lỗi khi chạy lại giúp tìm nguyên nhân. Điều đó không biến một lần trượt đã ghi trong nhóm cũ thành lượt đạt ngay từ đầu. Lập lần thử mới với cùng quy tắc và giữ cả hai bản bằng chứng.",
  ),
  practice: [
    t(
      `Open [the workflow-variant roster](${fintechPractice}/canvas-variants.csv). Each row is a different invited owner-run shop. The two small convenience groups used equivalent synthetic tasks; there was no random assignment. For each variant calculate starts/invited, unassisted correct/all starters, median minutes among those correct without help, critical false accepts, staff minutes among starters, and total one-time setup cash. A false accept means the workflow marked a known wrong balance as correct and is not a qualifying success. A candidate may advance only if at least 80% of starters are correct without help, its conditional median is at most 12 minutes, and it has zero critical false accepts. A live trial also needs separate record approval. The Canvas v1 says: (1) owner-run stalls; (2) manual matching delays daily close; (3) reliably close in less time; (4) compare a plain versus guided checklist; (5) one directory, assumed; (6) proposed monthly fee, not tested; (7) staff time plus provider costs, still estimates; (8) completion, time and critical accuracy; (9) no demonstrated durable advantage. Update boxes 3, 4, 6, 7 and 8 with bounded statements, and mark what in the remaining boxes stays unchanged. Recommend a next synthetic test with an explicit stop rule. Explain why correcting B06 in a later replay does not change the original record.`,
      `Mở [danh sách thử hai cách làm](${fintechPractice}/canvas-variants.csv). Mỗi dòng là một quầy tự quản khác nhau đã được mời. Hai nhóm nhỏ tuyển thuận tiện, dùng nhiệm vụ giả lập tương đương nhưng không chia ngẫu nhiên. Với mỗi bản, tính số bắt đầu trên số mời, số tự làm đúng trên tất cả lượt bắt đầu, trung vị thời gian trong số tự làm đúng, số xác nhận nhầm ca trọng yếu, tổng phút hỗ trợ trong số bắt đầu và tổng tiền cài đặt một lần. Xác nhận nhầm nghĩa là quy trình đánh dấu số dư sai đã biết thành đúng; không tính lượt đó là đạt. Chỉ chuyển bước nếu ít nhất 80% số bắt đầu tự làm đúng, trung vị trong số làm đúng không quá 12 phút và không xác nhận nhầm ca trọng yếu nào. Thử hồ sơ thật còn cần duyệt riêng. Canvas bản 1 ghi: (1) quầy do chủ tự quản; (2) đối soát tay làm chậm chốt sổ ngày; (3) chốt nhanh hơn mà vẫn đúng; (4) so danh sách kiểm thường và có hướng dẫn; (5) một danh mục giới thiệu, chưa kiểm; (6) phí tháng dự kiến, chưa thử; (7) công hỗ trợ và phí nhà cung cấp còn là ước tính; (8) tỷ lệ tự làm đúng, thời gian và độ đúng ở ca trọng yếu; (9) chưa chứng minh lợi thế khó sao chép. Cập nhật có giới hạn các ô 3, 4, 6, 7, 8 và ghi điều không đổi ở ô còn lại. Đề xuất lần thử giả tiếp theo kèm quy tắc dừng rõ ràng. Giải thích vì sao sửa B06 khi chạy lại không đổi hồ sơ ban đầu.`,
    ),
    t(
      "Both start at 6/8 = 75%. Baseline: 4/6 ≈ 66.7% independently correct, median 14.5 minutes, zero critical false accepts, 26 staff minutes, 120,000 VND in setup payments. Guided: 5/6 ≈ 83.3%, median 9 minutes, one critical false acceptance, 20 staff minutes, 240,000 VND in setup payments. Baseline misses completion and time; guided misses critical accuracy. No live trial is authorized. Canvas changes: (3) report observed speed among the guided successes, not a reliably faster result for everyone; (4) keep guidance as a candidate but correct the wrong-balance check; (6) label receipts as setup only, monthly price untested; (7) record 26 and 20 observed support minutes for these small groups, not a monthly cost estimate; (8) preserve the separate metrics and failed gate. Boxes 1 and 2 remain the stated target and problem, 5 a channel assumption, and 9 unproved. Retest the critical case with synthetic records, then use a fresh fixed roster with the same three gates and stop on a verified critical error. Record any replay separately from version 1.",
      "Cả hai có 6/8 = 75% bắt đầu. Bản thường: 4/6 ≈ 66,7% tự làm đúng, trung vị 14,5 phút, không xác nhận nhầm ca trọng yếu, 26 phút hỗ trợ và thu cài đặt 120.000 đồng. Bản có hướng dẫn: 5/6 ≈ 83,3%, trung vị 9 phút, một ca trọng yếu bị xác nhận nhầm, 20 phút hỗ trợ, thu cài đặt 240.000 đồng. Bản thường trượt tỷ lệ và thời gian; bản có hướng dẫn trượt độ đúng trọng yếu. Chưa được duyệt thử thật. Sửa Canvas: (3) ghi nhanh hơn trong số lượt đạt của bản có hướng dẫn, không khẳng định ai cũng nhanh và đúng; (4) giữ hướng dẫn là phương án cần thử, sửa bước kiểm số dư sai; (6) tiền đã thu là cài đặt, giá tháng chưa thử; (7) ghi 26 và 20 phút hỗ trợ của hai nhóm nhỏ, không dùng làm chi phí tháng; (8) giữ các chỉ số riêng và ngưỡng đã trượt. Giữ ô 1 và 2 là đối tượng, vấn đề đã nêu; ô 5 vẫn là giả định kênh, ô 9 chưa chứng minh. Thử lại ca trọng yếu với hồ sơ giả, rồi thử nhóm mới có danh sách cố định, giữ ba ngưỡng và dừng khi xác minh lỗi trọng yếu. Ghi lượt chạy lại riêng với bản 1.",
    ),
  ],
  reading: source(
    sources.canvas,
    "Running Lean, chapter 1: Refining Your Lean Canvas",
    t(
      "Use the relevant boxes to show what each trial result can support.",
      "Dùng từng ô liên quan để chỉ ra kết quả thử đủ căn cứ cho nhận định nào.",
    ),
  ),
  check: [
    t(
      "A guided workflow improves median time but accepts one wrong critical balance. Which high-level update is warranted?",
      "Cách có hướng dẫn giảm thời gian trung vị nhưng chấp nhận nhầm một số dư trọng yếu. Nên cập nhật thế nào?",
    ),
    t(
      "Record the narrower speed result and the failed accuracy check, then retest before advancement.",
      "Ghi kết quả thời gian trong phạm vi đã đo và điều kiện độ đúng đã trượt, rồi thử lại trước khi chuyển bước.",
    ),
    t(
      "Rewrite the old result as a success if the error is fixed afterward.",
      "Khi sửa lỗi xong, đổi kết quả cũ thành đã đạt.",
    ),
    t(
      "Declare the recurring business model proven because the median fell.",
      "Kết luận mô hình thu định kỳ đã chứng minh vì trung vị giảm.",
    ),
  ],
  explanation: t(
    "A shorter successful attempt and an accuracy failure are both real observations. Neither can erase the other.",
    "Lượt đạt nhanh hơn và ca sai đều là quan sát thật. Không lấy số này để xóa số kia.",
  ),
  minutes: 38,
  workshop: true,
});
