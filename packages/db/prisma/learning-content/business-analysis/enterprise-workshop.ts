import { baLesson, t } from "./model";

export const enterpriseWorkshop = baLesson({
  key: "test-the-handoff-change-against-the-target-and-constraints",
  title: t(
    "Test a target process without moving the problem downstream",
    "Thử quy trình mục tiêu mà không đẩy chỗ vướng sang bước sau",
  ),
  minutes: 33,
  workshop: true,
  concept: t(
    "An improvement is local when it changes only one step's work or queue. It helps the whole service only if the relevant end-to-end outcome changes without creating unacceptable downstream work or risk. A bottleneck is the step or dependency that limits the flow under stated demand and resources. It can move when you change the design.",
    "Cải thiện cục bộ chỉ đổi công việc hoặc hàng chờ ở một bước. Nó chỉ có ích cho cả dịch vụ nếu kết quả đầu–cuối tốt hơn mà không tạo thêm việc hoặc rủi ro quá mức ở khâu sau. Điểm nghẽn là bước hoặc phụ thuộc đang giới hạn luồng xử lý với lượng hồ sơ và nguồn lực đã nêu. Đổi cách làm có thể làm điểm nghẽn chuyển chỗ.",
  ),
  method: t(
    "For each option, list the timed outcome, handoff workload and nonnegotiable rules. Apply the rules first. Compare total minutes with the same arrival, operational window and endpoint. Mark a queue-reduction estimate as a hypothesis until observed. Measure check failures after transfer and name who owns the exception.",
    "Với mỗi phương án, ghi thời gian đầu–cuối, công ở bước bàn giao và điều kiện không được bỏ. Kiểm điều kiện trước. So tổng phút với cùng giờ đến, cùng khung làm việc và cùng mốc kết thúc. Mức giảm chờ còn là giả định đến khi được đo. Theo dõi lỗi sau bàn giao và ghi người xử lý ngoại lệ.",
  ),
  worked: t(
    "| Option | Intake, min | Wait for review, min | Review, min | Keep required document check? |\n| --- | ---: | ---: | ---: | --- |\n| Current | 8 | 36 | 10 | Yes |\n| Shorter form | 4 | 36 | 13 | Yes |\n| Staggered handoff | 8 | 18 | 10 | Yes |\n| Immediate pass-through | 4 | 0 | 10 | No |\n\nThe target is at most 40 minutes from arrival through review, and the check is mandatory. Current takes 54 minutes, shorter form 53, staggered handoff 36. Immediate pass-through fails the check regardless of time. Ask to pilot the staggered handoff. Check whether measured wait stays below the 22-minute allowance (40 − 8 − 10) and whether afternoon work crowds out scheduled reviews.",
    "| Phương án | Tiếp nhận, phút | Chờ xét, phút | Xét duyệt, phút | Giữ bước kiểm chứng từ? |\n| --- | ---: | ---: | ---: | --- |\n| Hiện tại | 8 | 36 | 10 | Có |\n| Biểu mẫu ngắn | 4 | 36 | 13 | Có |\n| Bàn giao rải theo giờ | 8 | 18 | 10 | Có |\n| Chuyển ngay | 4 | 0 | 10 | Không |\n\nMục tiêu là tối đa 40 phút từ lúc đến đến khi xét xong; kiểm chứng từ là bắt buộc. Hiện tại mất 54 phút, biểu mẫu ngắn 53, bàn giao rải theo giờ 36. Chuyển ngay không đạt vì bỏ kiểm, dù nhanh. Xin thử bàn giao rải theo giờ. Theo dõi thời gian chờ có giữ trong mức cho phép 22 phút (40 − 8 − 10) không và công việc buổi chiều có lấn lịch xét đã bố trí không.",
  ),
  variation: t(
    "At the end of month, wait under the staggered plan is 24 minutes. Total is 42, so the option fails that segment even though an ordinary day passes. Report the month-end result separately and test a rule for shifting capacity, instead of averaging away the failure.",
    "Cuối tháng, phương án bàn giao rải theo giờ phải chờ 24 phút, tổng 42 nên không đạt ở giai đoạn này dù ngày thường đạt. Báo riêng kết quả cuối tháng rồi thử quy tắc điều chuyển người, thay vì lấy trung bình làm mất dấu trường hợp không đạt.",
  ),
  practice: [
    t(
      "A site needs a maximum of 45 minutes and must preserve independent approval. A uses 7 / 27 / 9 minutes for intake / wait / review and retains approval. B uses 5 / 24 / 10 but leaves no independent evidence of approval. Rank the options and state how much extra wait A can absorb.",
      "Một cơ sở cần tối đa 45 phút và phải giữ phê duyệt độc lập. A mất 7 / 27 / 9 phút cho tiếp nhận / chờ / xét và có phê duyệt. B mất 5 / 24 / 10 phút nhưng không có bằng chứng duyệt độc lập. Xếp hai phương án và tính A chịu thêm được bao nhiêu phút chờ.",
    ),
    t(
      "A is eligible with 43 minutes and can absorb two extra minutes. B is faster at 39 but not eligible. Record the approval evidence and compare A again during peak periods.",
      "A đủ điều kiện với 43 phút, còn dư 2 phút chờ. B nhanh hơn, 39 phút, nhưng không đủ điều kiện. Ghi bằng chứng duyệt và kiểm lại A vào giờ cao điểm.",
    ),
  ],
  check: [
    t(
      "A candidate leaves 9 minutes for intake and 11 for review. What is the longest permitted wait for a total of at most 44 minutes?",
      "Phương án cần 9 phút tiếp nhận và 11 phút xét. Có thể chờ tối đa bao nhiêu phút nếu tổng không quá 44?",
    ),
    t("24 minutes.", "24 phút."),
    t("35 minutes.", "35 phút."),
    t("20 minutes.", "20 phút."),
  ],
});
