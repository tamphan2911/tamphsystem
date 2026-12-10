import { fintechLesson, source, sources, t } from "./model";

export const discovery = [
  fintechLesson({
    key: "observe-a-recent-workaround",
    title: t(
      "Find evidence in the customer's current workaround",
      "Tìm bằng chứng từ cách khách hàng đang tự xoay xở",
    ),
    concept: t(
      "A customer problem is a difficulty in achieving a particular outcome, not a missing feature. An existing alternative is whatever the customer does today, including a spreadsheet, paper, a second employee or nothing. A workaround can reveal time, money or risk the customer already accepts. Its existence does not prove the customer would switch or pay.",
      "Vấn đề của khách hàng là trở ngại khi họ muốn đạt một kết quả cụ thể, không phải việc ứng dụng thiếu một tính năng. Cách làm hiện tại có thể là bảng tính, sổ giấy, nhờ thêm người hoặc không làm gì. Một cách xoay xở cho thấy khách đang bỏ công, mất tiền hoặc chấp nhận rủi ro gì. Nhưng có cách xoay xở chưa chứng minh họ sẽ đổi cách làm hay chịu trả tiền.",
    ),
    method: t(
      "Ask for the last occurrence, the sequence of steps, and what the customer did next. Separate observed behavior, an estimate, and a preference in your notes. Record the time window and whose work it was. Ask for a redacted example or a reconstruction with fake values; do not collect live account statements during a discovery interview.",
      "Hỏi lần gần nhất việc đó xảy ra, khách đã làm những bước nào và sau đó xử lý ra sao. Ghi riêng hành vi đã xảy ra, số ước tính và điều khách mong muốn. Ghi rõ khoảng thời gian và ai làm việc đó. Có thể xin ví dụ đã che thông tin, hoặc nhờ khách mô tả lại bằng số giả; không thu bảng sao kê thật trong buổi phỏng vấn tìm hiểu nhu cầu.",
    ),
    worked: t(
      "A cashier says, 'An app would be great.' That is a preference. On Tuesday the cashier spent 17 minutes comparing two exports before asking the owner about one missing payout; that is a reported event. The next step is to ask the owner whether that exception delayed closing, and to verify elapsed effort on a few comparable days. Do not multiply 17 minutes by all merchants or every day without evidence.",
      "Nhân viên thu ngân nói: ‘Có ứng dụng thì tốt quá.’ Đây là ý kiến. Hôm thứ Ba, người này mất 17 phút so hai tệp xuất rồi hỏi chủ quầy về một khoản chưa thấy tiền về; đây là một sự việc được kể lại. Hãy hỏi chủ quầy khoản đó có làm chậm việc chốt sổ không, rồi đo lại công sức vào vài ngày tương tự. Chưa có căn cứ để lấy 17 phút nhân với mọi chủ quầy hoặc mọi ngày.",
    ),
    variation: t(
      "A large chain can have the same payout exceptions but a centralized team and a mandatory vendor. It may experience a different cost and face a different switching barrier. Record the small merchant and chain observations separately.",
      "Một chuỗi lớn cũng có thể gặp khoản thanh toán không khớp, nhưng đã có bộ phận đối soát tập trung và bắt buộc dùng nhà cung cấp do công ty chọn. Chi phí và trở ngại khi đổi cách làm có thể khác. Hãy ghi riêng dữ liệu của quầy nhỏ và của chuỗi.",
    ),
    practice: [
      t(
        "Classify the following notes: (A) 'I would pay for an alert'; (B) 'I spent 25 minutes phoning support last Friday'; (C) 'Support probably takes an hour most days.' Write a neutral follow-up for B and name one piece of evidence to check.",
        "Phân loại ba lời ghi: (A) ‘Tôi sẽ trả tiền để có cảnh báo’; (B) ‘Thứ Sáu trước tôi mất 25 phút gọi hỗ trợ’; (C) ‘Chắc ngày nào hỗ trợ cũng mất cả tiếng.’ Viết một câu hỏi tiếp theo không dẫn dắt cho mục B và nêu một bằng chứng có thể đối chiếu.",
      ),
      t(
        "A is expressed purchase intent, not a commitment. B names a recent event and a reported duration. C is a broad estimate. Ask, 'What happened from the time you noticed the problem until it was resolved?' A redacted call-duration entry, paired with a reconstruction of the work before and after the call, can confirm part of the account.",
        "A là ý định mua được nói ra, chưa phải cam kết. B kể một sự việc gần đây và nêu thời lượng theo lời người trả lời. C là ước tính chung. Có thể hỏi: ‘Từ lúc phát hiện vấn đề đến lúc xử lý xong, anh/chị đã làm những gì?’ Nhật ký thời lượng cuộc gọi đã che thông tin, kèm mô tả những việc trước và sau cuộc gọi, giúp đối chiếu một phần lời kể.",
      ),
    ],
    reading: source(
      sources.alternatives,
      "Running Lean, chapter 2: Existing Alternatives",
      t(
        "Compare a named competitor with the non-software workaround in this lesson.",
        "So sánh một sản phẩm cạnh tranh với cách xử lý không cần phần mềm trong bài.",
      ),
    ),
    check: [
      t(
        "Which interview note is strongest evidence of a workaround already in use?",
        "Ghi chú nào là bằng chứng rõ nhất cho thấy khách đang dùng một cách xử lý tạm?",
      ),
      t(
        "At yesterday's close, the cashier exported two files and highlighted unmatched rows before calling the owner.",
        "Lúc chốt sổ hôm qua, thu ngân xuất hai tệp, đánh dấu các dòng không khớp rồi gọi chủ quầy.",
      ),
      t(
        "A cashier said a real-time feature sounds useful.",
        "Thu ngân nói tính năng cập nhật ngay nghe có vẻ hữu ích.",
      ),
      t(
        "A founder believes most cashiers lose half an hour a day.",
        "Nhà sáng lập nghĩ hầu hết thu ngân mất nửa giờ mỗi ngày.",
      ),
    ],
    explanation: t(
      "The first note specifies an event, the actions taken and their sequence. It is a better lead for verification than a preference or a founder's estimate, but still does not establish willingness to pay.",
      "Ghi chú này nêu sự việc cụ thể, các thao tác và thứ tự thực hiện. Đây là đầu mối tốt hơn ý thích hay ước tính của người sáng lập, nhưng vẫn chưa chứng minh khách sẵn lòng trả tiền.",
    ),
    minutes: 15,
    workshop: true,
  }),
];
