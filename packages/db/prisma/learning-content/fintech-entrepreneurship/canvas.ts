import { fintechLesson, source, sources, t } from "./model";

export const canvas = [
  fintechLesson({
    key: "turn-a-canvas-claim-into-a-test",
    title: t(
      "Turn a Lean Canvas claim into a test",
      "Biến giả định trên Lean Canvas thành phép thử",
    ),
    concept: t(
      "A Lean Canvas is a one-page model of how a venture might work. It records the customer segment, problem, value proposition, solution, channels, revenue, costs, key metrics and advantage. The boxes summarize assumptions; completing a box does not validate it. A hypothesis links a defined group and action to an observable result, a time window, and a decision rule.",
      "Lean Canvas là bản tóm tắt một trang về cách dự án có thể hoạt động. Bản này ghi nhóm khách hàng, vấn đề, giá trị mang lại, giải pháp, kênh tiếp cận, doanh thu, chi phí, chỉ số chính và lợi thế khó sao chép. Điền đủ các ô chỉ giúp thấy rõ giả định, không có nghĩa giả định đã đúng. Giả thuyết cần nêu nhóm khách, hành động, kết quả quan sát được, thời gian đo và quy tắc ra quyết định.",
    ),
    method: t(
      "Define which attempts enter the denominator before running the test. Select one success measure matching the job and one guardrail measuring an unacceptable cost or failure. Keep the threshold and time window fixed. Define what evidence warrants a second test and what should stop this design; do not quietly remove failed attempts afterward.",
      "Xác định lượt nào được tính vào mẫu số trước khi thử. Chọn một chỉ số phản ánh đúng việc khách muốn làm, và một giới hạn an toàn để tránh chi phí hoặc sai sót không chấp nhận được. Giữ nguyên ngưỡng và thời gian đo. Quy định trước khi nào nên thử tiếp, khi nào phải dừng thiết kế này; đừng âm thầm loại lượt thất bại sau khi đo.",
    ),
    worked: t(
      "Sổ Quầy tests whether small food merchants can match two payout files without help. The team invites 12 eligible owners and counts everyone who starts; 10 start, seven finish within 10 minutes, two finish with staff help, and one gives up. The success rate is 7/10 = 70%, not 9/10. If the pre-set requirement was at least 80% success and no incorrect payout matches, the first criterion already fails even if all completed matches were right.",
      "Sổ Quầy thử xem chủ quầy ăn có tự đối chiếu hai tệp bảng kê được không. Nhóm mời 12 chủ quầy đủ điều kiện và tính tất cả người bắt đầu: có 10 người bắt đầu, 7 người tự xong trong 10 phút, 2 người cần nhân viên hỗ trợ và 1 người bỏ dở. Tỷ lệ đạt là 7/10 = 70%, không phải 9/10. Nếu đã đặt ngưỡng ít nhất 80% và không được ghép sai giao dịch thì phép thử đã trượt tiêu chí thứ nhất, dù các giao dịch đã đối chiếu đều đúng.",
    ),
    variation: t(
      "A test of the invitation channel would count eligible owners reached, not just starters. Keep that metric separate from the proportion of starters who complete the task. A good invitation can bring more people to a poor workflow; neither rate alone explains the other.",
      "Nếu muốn đánh giá kênh mời dùng thử, mẫu số là số chủ quầy đủ điều kiện đã tiếp cận, không chỉ người bắt đầu. Hãy tách chỉ số đó khỏi tỷ lệ người bắt đầu rồi làm xong. Cách mời tốt có thể kéo nhiều người vào một quy trình khó dùng; chỉ nhìn một tỷ lệ không giải thích được tỷ lệ còn lại.",
    ),
    practice: [
      t(
        "In a second clinic, 16 eligible owners were reached, 12 started, and 10 finished unassisted in time. One of the ten had an incorrect match. Calculate the unassisted completion rate among starters and decide whether the design passes thresholds of 80% unassisted completion and zero incorrect matches.",
        "Lần thử thứ hai tiếp cận 16 chủ quầy đủ điều kiện, 12 người bắt đầu và 10 người tự làm xong đúng thời gian. Trong số 10 người đó có 1 người ghép sai. Tính tỷ lệ tự hoàn thành trong nhóm bắt đầu và kết luận thiết kế có đạt hai yêu cầu: ít nhất 80% tự làm xong và không có lượt ghép sai hay không.",
      ),
      t(
        "Completion is 10/12 ≈ 83.3%, so the speed and independence criterion passes. The incorrect match fails the guardrail. Fix and retest the matching workflow before expanding the trial; a pass on one metric cannot override a failed safety condition.",
        "Tỷ lệ tự hoàn thành là 10/12 ≈ 83,3%, đạt tiêu chí về thời gian và không cần trợ giúp. Nhưng một lượt ghép sai làm trượt giới hạn an toàn. Hãy sửa rồi thử lại bước so khớp trước khi mở rộng; đạt một chỉ số không bù cho việc vi phạm điều kiện an toàn.",
      ),
    ],
    reading: source(
      sources.canvas,
      "Running Lean, chapter 1: Key Metrics",
      t(
        "Decide whether unassisted completion or invitation reach better measures the task in the worked example.",
        "Xác định tỷ lệ tự hoàn thành hay số người nhận lời mời phản ánh đúng nhiệm vụ trong ví dụ.",
      ),
    ),
    check: [
      t(
        "A team changes its denominator to exclude people who gave up after starting. What does that do to the test?",
        "Nhóm sửa mẫu số để loại những người đã bắt đầu rồi bỏ dở. Việc này ảnh hưởng thế nào đến kết quả thử?",
      ),
      t(
        "It drops relevant failures and can inflate the success rate.",
        "Bỏ mất lượt thất bại có liên quan và có thể làm tỷ lệ đạt cao giả tạo.",
      ),
      t(
        "It measures adoption among all eligible owners.",
        "Đo được mức độ sử dụng của toàn bộ chủ quầy đủ điều kiện.",
      ),
      t(
        "It proves the original safety threshold was met.",
        "Chứng minh đã đạt giới hạn an toàn ban đầu.",
      ),
    ],
    explanation: t(
      "Completion among starters includes people who stop after starting. Removing them after the event changes the metric and prevents a fair comparison with the pre-set threshold.",
      "Khi đo tỷ lệ hoàn thành trong nhóm bắt đầu, phải tính cả người bỏ dở. Loại họ sau buổi thử làm đổi chỉ số, nên không thể so công bằng với ngưỡng đã đặt.",
    ),
    minutes: 17,
  }),
];
