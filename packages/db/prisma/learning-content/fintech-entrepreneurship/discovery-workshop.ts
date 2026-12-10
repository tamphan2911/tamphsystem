import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const discoveryWorkshop = fintechLesson({
  key: "audit-interview-evidence-before-choosing-a-pilot",
  title: t(
    "Workshop: Decide what the interviews actually support",
    "Thực hành: Xem cuộc phỏng vấn thực sự chứng minh được gì",
  ),
  concept: t(
    "Triangulation compares sources that answer closely related questions, such as an episode described by a participant and a workflow observed on a reconstruction. Different sources are not interchangeable. A favorable expectation is not consent or use; a timed demonstration is not the elapsed time of the original case. To choose a pilot, write the narrowest claim supported and include observations that challenge it.",
    "Đối chiếu nhiều nguồn là so các bằng chứng trả lời những mặt gần nhau của một câu hỏi, chẳng hạn tình huống do khách kể và quy trình nhìn thấy khi dựng lại. Không thể dùng nguồn này thay nguồn kia. Mong đợi tốt chưa phải quyền dùng hay đã sử dụng; thời gian bấm ở buổi thử không phải thời gian của lần thật. Khi chọn đợt thử, ghi nhận định hẹp nhất có căn cứ, kể cả điều trái với dự đoán.",
  ),
  method: t(
    "Start from the invitation roster, not attendance alone. Separate attendance, whether the recent event was reported, evidence type and follow-up booking. Do not count an unknown episode as no, or a blank on an absent row as a measured zero. Use only comparable timed demonstrations to describe measured duration, and preserve a contrasting case with its current alternative.",
    "Bắt đầu từ danh sách mời, không chỉ số người có mặt. Tách việc tham gia, có kể tình huống gần đây hay không, loại bằng chứng và việc đặt lịch lần sau. Không tính ‘chưa rõ’ thành ‘không’, cũng không tính ô trống của người vắng thành số đo 0. Chỉ dùng các lượt trình diễn có bấm giờ tương đương để mô tả thời lượng đã đo, và giữ tình huống đối lập cùng cách họ đang dùng.",
  ),
  worked: t(
    "An earlier test invites four merchants; three attend, two describe the event and one is uncertain. Quote 3/4 attendance, two confirmed reports out of three interviews, and one unknown. These are counts of reported episodes, not a verified event rate for all merchants. A prototype might test matching for the people who report a recent problem, while interviews with nonresponders check whether the recruitment route missed an important alternative.",
    "Đợt trước mời bốn chủ quầy, ba người tham gia, hai kể đúng tình huống và một chưa rõ. Báo 3/4 tham gia, hai trường hợp có lời kể trong ba cuộc phỏng vấn và một chưa rõ. Đây là số tình huống được kể, không phải tỷ lệ sự kiện đã xác minh cho mọi chủ quầy. Có thể thử nguyên mẫu ghép cho người kể đã gặp vấn đề gần đây, đồng thời hỏi thêm người chưa phản hồi để xem kênh mời có bỏ sót một cách đang dùng quan trọng không.",
  ),
  variation: t(
    "A solved case using a provider alert can be useful evidence that the problem is narrower than the team thought. Ask why that alert works for the shop, rather than grouping every nonbuyer as uninterested. If another route runs a different script, record the difference before comparing results.",
    "Một quầy đã xử lý được nhờ thông báo của nhà cung cấp là bằng chứng vấn đề có thể hẹp hơn dự đoán. Hỏi vì sao thông báo có tác dụng ở quầy đó, đừng gộp mọi người không mua thành không quan tâm. Nếu kênh khác dùng kịch bản hỏi khác, ghi khác biệt trước khi so.",
  ),
  practice: [
    t(
      `Open [the synthetic interview roster](${fintechPractice}/interview-evidence.csv). Each row is one eligible invitation. For attendees, a yes under recent episode means a relevant event was reported; it is not independent verification of the original episode. Use session_minutes only where evidence basis is timed_demo: the 22-minute reconstruction includes discussion and is not a comparable task time. Estimated minutes are self-reported. Using a spreadsheet, summarize invited, attended, episode yes/no/unknown, and follow-up bookings for each route. Report attendance and booking as shares of invitees; report the positive episode share among attendees and give the count of unknowns. Summarize measured task duration only across the two comparable timed demos. Select one narrower group to test next, one contrasting case, and one condition that would make you reconsider. Do not infer market demand or paid use.`,
      `Mở [danh sách phỏng vấn giả lập](${fintechPractice}/interview-evidence.csv). Mỗi dòng là một lượt mời đủ điều kiện. Trong số tới phỏng vấn, yes ở cột tình huống gần đây nghĩa là có lời kể về sự kiện phù hợp, chưa phải kiểm chứng độc lập lần thật. Chỉ dùng session_minutes nếu loại bằng chứng là timed_demo: 22 phút của lần dựng lại có cả thời gian trao đổi, không so được với thời gian thao tác. Cột estimated_minutes là số người tham gia ước lượng. Dùng bảng tính để tổng hợp từng kênh: số được mời, số đến, có/không/chưa rõ tình huống và số đặt lịch sau. Chia số đến và số đặt lịch cho số mời; chia số có tình huống cho số đến và ghi số chưa rõ. Chỉ tóm tắt thời gian thao tác đã đo từ hai buổi trình diễn bấm giờ tương đương. Chọn một nhóm hẹp để thử tiếp, một trường hợp đối lập và một điều kiện khiến bạn xem lại quyết định. Không suy nhu cầu toàn thị trường hay việc đã trả tiền.`,
    ),
    t(
      "Supplier list: six invited, five attend (83.3%), four yes, one no, zero unknown, and three book (50% of invitees). Co-op: six invited, four attend (66.7%), one yes, two no, one unknown, and one books (16.7% of invitees). Positive episode reports are 4/5 and 1/4 among attendees; the co-op unknown remains one of the four, not a no. Only 19 and 16 minutes were measured on the two demos; mean 17.5 minutes, not the average time of real cases. Trial owners who recently used a paper list to manage the event, and contrast a bank-alert user whose case was resolved. If the current alert already closes comparable cases without follow-up, narrow the proposed target or test a different job. The bookings are not purchases.",
      "Danh sách nhà cung cấp: mời sáu, năm đến (83,3%), bốn có tình huống, một không, không ai chưa rõ và ba đặt lịch (50% số mời). Hợp tác xã: mời sáu, bốn đến (66,7%), một có, hai không, một chưa rõ và một đặt lịch (16,7% số mời). Tỷ lệ có lời kể là 4/5 và 1/4 trong số tham gia; trường hợp chưa rõ ở hợp tác xã vẫn thuộc mẫu số bốn, không ghi thành không. Chỉ có hai số đo 19 và 16 phút ở buổi thử; trung bình 17,5 phút, không phải thời gian trung bình của hồ sơ thật. Có thể thử với chủ gần đây dùng sổ giấy để xử lý, rồi so với người có thông báo ngân hàng đã xử lý được. Nếu thông báo sẵn có giải quyết các trường hợp tương đương mà không cần theo dõi, thu hẹp nhóm đích hoặc thử công việc khác. Đặt lịch chưa phải mua.",
    ),
  ],
  reading: source(
    sources.interview,
    "Running Lean, chapter 8: Capturing Insights",
    t(
      "Choose which observation changes the target segment and which requires another interview.",
      "Chọn quan sát nào làm đổi nhóm đích, quan sát nào cần hỏi thêm.",
    ),
  ),
  check: [
    t(
      "One route has four interviewees and one unresolved answer about the recent problem. What should the report do?",
      "Một kênh có bốn người phỏng vấn và một câu trả lời chưa rõ về tình huống gần đây. Nên báo thế nào?",
    ),
    t(
      "Keep the unresolved response distinct and report the denominator used for each claim.",
      "Tách trường hợp chưa rõ và ghi mẫu số của từng nhận định.",
    ),
    t(
      "Automatically mark the unresolved response as no.",
      "Tự động ghi trường hợp chưa rõ là không.",
    ),
    t(
      "Replace the missing answer with the rate from the other route.",
      "Điền kết quả còn thiếu theo tỷ lệ của kênh kia.",
    ),
  ],
  explanation: t(
    "Unresolved is not no. A visible denominator and unknown count help readers see what the evidence actually covers.",
    "Chưa rõ không phải không. Nêu mẫu số và số chưa rõ để người đọc biết bằng chứng bao quát đến đâu.",
  ),
  minutes: 29,
  workshop: true,
});
