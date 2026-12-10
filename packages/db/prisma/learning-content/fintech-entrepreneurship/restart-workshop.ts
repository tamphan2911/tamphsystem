import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const restartWorkshop = fintechLesson({
  key: "recheck-a-pilot-pause-after-corrected-evidence",
  title: t(
    "Is there enough evidence to restart the pilot?",
    "Đã đủ căn cứ để mở lại đợt thử chưa?",
  ),
  concept: t(
    "Restart is a new decision, not the automatic opposite of a stop. Reconciliation can change what is known about a fixed day-30 outcome without changing that historical cutoff. In contrast, a concentration limit uses balances at the current report date. Clearing one gate is not proof that the others pass, and passing the numbers does not replace authorization.",
    "Mở lại là một quyết định mới, không phải cứ sửa xong một lỗi là tự hết dừng. Đối chiếu có thể bổ sung điều đã biết về kết quả ngày thứ 30 mà không đổi mốc đo cũ. Ngược lại, giới hạn tập trung dùng dư nợ tại ngày báo cáo hiện tại. Gỡ một lý do dừng không chứng minh điều kiện khác đã đạt; đạt các ngưỡng số vẫn cần người có thẩm quyền chấp thuận.",
  ),
  method: t(
    "Keep each report version with the source of the correction and the date it was verified. Recompute three independent gates: known outcomes divided by the mature roster, confirmed late outcomes divided by known outcomes, and provider-linked balance divided by all outstanding balance. Preserve an unresolved state where evidence is missing. Test the limits before rounding and record an independent decision using the latest validated numbers.",
    "Giữ từng bản báo cáo, ghi nguồn sửa và ngày xác minh. Tính lại ba điều kiện riêng: số trạng thái đã rõ chia số khoản đủ tuổi; số khoản xác nhận trả chậm chia số đã rõ; dư nợ phụ thuộc nhà cung cấp chia tổng dư nợ hiện có. Khoản thiếu bằng chứng vẫn để chưa xác minh. So ngưỡng trước khi làm tròn và ghi quyết định độc lập theo bộ số mới nhất đã được kiểm.",
  ),
  worked: t(
    "Of 20 mature accounts, 16 are verified, including 2 late. If coverage must reach 90%, another two statuses are needed. The team learns both are late: coverage is now 18/20 = 90%, but observed late rises from 2/16 = 12.5% to 4/18 ≈ 22.2%. Under a 20% cap, the reason for the pause changes from incomplete evidence to confirmed lateness above the limit, even before checking concentration or authorization.",
    "Trong 20 khoản đủ tuổi, đã rõ 16, gồm hai khoản chậm. Nếu cần độ phủ 90%, phải xác minh thêm hai khoản. Cả hai hóa ra đều chậm: tỷ lệ có dữ liệu đạt 18/20 = 90%, nhưng tỷ lệ chậm tăng từ 2/16 = 12,5% lên 4/18 ≈ 22,2%. Nếu trần là 20%, lý do dừng chuyển từ thiếu bằng chứng sang tỷ lệ chậm đã xác minh vượt trần, chưa cần xét tập trung hay thẩm quyền.",
  ),
  variation: t(
    "A payment by an unrelated borrower can push the linked provider share above its cap because the denominator shrinks. A prior review based on the lower share cannot authorize activity against the later balance. Check the report date and the balance components again just before restart.",
    "Một khoản trả nợ của khách không liên quan có thể làm tỷ trọng phụ thuộc nhà cung cấp vượt trần vì mẫu số giảm. Kết quả rà soát dựa vào tỷ trọng cũ thấp hơn không thể dùng để mở lại khi dư nợ đã đổi. Kiểm lại ngày báo cáo và các thành phần dư nợ ngay trước khi mở lại.",
  ),
  practice: [
    t(
      `Open [the four restart reports](${fintechPractice}/restart-evidence.csv) in a spreadsheet. Each row is one loan. Only the \`mature\` cohort enters the fixed day-30 repayment measure; \`unresolved\` is neither confirmed on time nor confirmed late. Reports A and B contain separate versions of that same day-30 measure. Use the B statuses unchanged for C and D. Each \`exposure_*_vnd\` column gives current outstanding principal for the named report, across both cohorts. Require coverage at least 90%, observed lateness at most 20%, provider concentration at most 38%, and written sign-off by an independent reviewer. No sign-off has been issued. For each report, calculate all three measures and write the decision. For A and B, also calculate the lower and upper full-cohort late-rate bounds. Identify why C becomes eligible for sign-off and why the team cannot rely on C after D arrives. Name one task that continues while new commitments are paused.`,
      `Mở [dữ liệu cho bốn lần rà quyết định mở lại](${fintechPractice}/restart-evidence.csv) bằng bảng tính. Mỗi dòng là một khoản vay. Chỉ nhóm \`mature\` đủ tuổi để đo trả nợ tại ngày thứ 30; \`unresolved\` nghĩa là chưa xác minh đúng hạn hay chậm. A và B là hai bản ghi của cùng mốc ngày thứ 30. Dùng nguyên trạng thái của B cho C và D. Mỗi cột \`exposure_*_vnd\` ghi dư nợ gốc hiện tại của cả hai nhóm ở bản báo cáo tương ứng. Yêu cầu tối thiểu 90% có dữ liệu, tỷ lệ chậm trong số đã rõ không quá 20%, tỷ trọng phụ thuộc nhà cung cấp không quá 38%, và có chấp thuận bằng văn bản của người rà soát độc lập. Chưa có chấp thuận. Với từng bản, tính ba chỉ số và ghi quyết định. Riêng A và B, tính thêm cận dưới và cận trên của tỷ lệ chậm toàn nhóm đủ tuổi. Giải thích vì sao C đủ điều kiện để trình duyệt và vì sao không thể dựa vào C sau khi có D. Nêu một việc vẫn phải làm trong lúc dừng cam kết mới.`,
    ),
    t(
      "A: coverage 8/10 = 80%; observed late 1/8 = 12.5%; full-cohort bounds 10%–30%; linked exposure 84/210 = 40%. Pause for coverage and concentration. B: coverage 10/10 = 100%; observed and full-cohort late rate 2/10 = 20%; concentration remains 84/210 = 40%. Equality passes the late gate; concentration still blocks restart. C: coverage and lateness are unchanged; concentration is 69/195 ≈ 35.38% after a verified reduction in linked exposure. All numeric gates pass, but only refer for sign-off; do not restart yet. D: a repayment outside the linked group reduces total exposure, leaving 69/175 ≈ 39.43%; keep the pause. Continue applying and reconciling existing borrowers' repayments; keep A, B, C, and D with their evidence and dates.",
      "A: 8/10 = 80% có dữ liệu; tỷ lệ chậm trong số đã rõ là 1/8 = 12,5%; cận toàn nhóm là 10%–30%; tỷ trọng phụ thuộc là 84/210 = 40%. Dừng vì thiếu độ phủ và vượt trần tập trung. B: 10/10 = 100% có dữ liệu; tỷ lệ chậm quan sát cũng là tỷ lệ toàn nhóm, 2/10 = 20%; tỷ trọng phụ thuộc vẫn là 84/210 = 40%. Chạm đúng 20% vẫn đạt, nhưng chưa gỡ được lý do tập trung. C: độ phủ và tỷ lệ chậm không đổi; tỷ trọng còn 69/195 ≈ 35,38% sau khi xác minh dư nợ nhóm phụ thuộc giảm. Đạt cả ba ngưỡng số nhưng chỉ trình duyệt, chưa mở lại. D: nhóm không phụ thuộc trả bớt nợ, làm tổng dư nợ giảm; tỷ trọng tăng lên 69/175 ≈ 39,43%. Tiếp tục dừng. Vẫn hạch toán và đối chiếu tiền trả nợ của khách hiện có; lưu đủ A, B, C, D kèm ngày và nguồn chứng từ.",
    ),
  ],
  reading: source(
    sources.credit,
    "Basel CRI10, paragraphs 10.64 and 10.74–10.78: monitoring limits and independent review",
    t(
      "Locate where the guidance separates measuring exposures from reporting and resolving exceptions. The exercise's gates are fictional.",
      "Tìm chỗ hướng dẫn tách việc đo dư nợ khỏi việc báo và xử lý khi vượt giới hạn. Các ngưỡng trong bài là giả định.",
    ),
  ),
  check: [
    t(
      "Balances and outcomes pass this morning, but the independent reviewer has not signed and a later update changes the balance. Which action is appropriate?",
      "Sáng nay số dư và kết quả đều đạt, nhưng người rà soát độc lập chưa ký và bản cập nhật sau làm thay đổi dư nợ. Nên làm gì?",
    ),
    t(
      "Recheck all gates using the latest verified report and obtain sign-off before restarting.",
      "Dùng bản mới nhất đã xác minh để kiểm lại mọi điều kiện, rồi xin chấp thuận trước khi mở lại.",
    ),
    t(
      "Restart now based on this morning's numbers.",
      "Mở lại ngay dựa trên số buổi sáng.",
    ),
    t(
      "Restart and ask for sign-off on the next reporting date.",
      "Mở lại rồi đến kỳ báo cáo sau mới xin chấp thuận.",
    ),
  ],
  explanation: t(
    "A historical pass cannot show that current exposure is within limits. The latest measures and decision authority are both required.",
    "Qua ngưỡng ở bản cũ không chứng minh dư nợ hiện tại vẫn trong giới hạn. Cần cả bộ số mới nhất và chấp thuận đúng thẩm quyền.",
  ),
  minutes: 32,
  workshop: true,
});
