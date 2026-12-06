export const researchStages = [
  {
    name: ["Question", "Câu hỏi"],
    title: [
      "Focus on repeat use, not adoption in general",
      "Tập trung vào sử dụng lại, không nghiên cứu tiếp nhận nói chung",
    ],
    body: [
      "Among first-year students who registered for mobile banking this term, is completing a guided setup associated with making a second transaction within 30 days?",
      "Trong nhóm sinh viên năm nhất đăng ký ngân hàng di động trong học kỳ này, việc hoàn thành hướng dẫn ban đầu có liên hệ với giao dịch thứ hai trong 30 ngày không?",
    ],
    evidence: [
      "Specify the population, exposure, outcome, and time window before you collect any data.",
      "Xác định tổng thể, yếu tố khảo sát, kết quả và khoảng thời gian trước khi thu thập dữ liệu.",
    ],
  },
  {
    name: ["Search log", "Nhật ký tìm kiếm"],
    title: [
      "Make the search reproducible",
      "Ghi lại quy trình tìm kiếm để có thể lặp lại",
    ],
    body: [
      'Start with ("mobile banking" OR "mobile payments") AND ("continued use" OR retention) AND (student OR university). Run a second search with no student filter to find useful measures from other settings.',
      'Bắt đầu với ("mobile banking" OR "mobile payments") AND ("continued use" OR retention) AND (student OR university). Tìm lần hai không lọc theo sinh viên để tìm thước đo phù hợp từ bối cảnh khác.',
    ],
    evidence: [
      "Record the database, date, query, filters, and reasons for exclusion. Import only verified sources into EndNote.",
      "Ghi lại cơ sở dữ liệu, ngày, truy vấn, bộ lọc và lý do loại bài. Chỉ nhập nguồn đã xác minh vào EndNote.",
    ],
  },
  {
    name: ["Measures", "Đo lường"],
    title: [
      "Make the outcome observable",
      "Định nghĩa kết quả có thể quan sát",
    ],
    body: [
      "Define repeat use as at least two completed transactions within 30 days of registration. Exclude canceled transactions and count each student once. Use consented, de-identified records if available; a survey about intended use measures a different outcome.",
      "Định nghĩa sử dụng lại là có ít nhất hai giao dịch hoàn tất trong 30 ngày kể từ đăng ký. Loại giao dịch đã hủy và mỗi sinh viên chỉ tính một lần. Nếu có thể, dùng bản ghi đã được đồng ý sử dụng và khử định danh; khảo sát ý định sử dụng đo một kết quả khác.",
    ],
    evidence: [
      "Write a data dictionary entry with the unit, event definition, window, and rules for missing records.",
      "Viết mục từ điển dữ liệu gồm đơn vị quan sát, định nghĩa sự kiện, khoảng thời gian và quy tắc xử lý bản ghi thiếu.",
    ],
  },
  {
    name: ["Design and limits", "Thiết kế và giới hạn"],
    title: [
      "Compare groups without overclaiming",
      "So sánh hai nhóm mà không kết luận quá mức",
    ],
    body: [
      "Compare the 30-day repeat-use rates for students who completed setup and those who did not. Students who choose setup may already be more comfortable with technology. Unless the design addresses such differences, report association, not the effect of setup.",
      "So sánh tỷ lệ sử dụng lại trong 30 ngày giữa nhóm hoàn thành hướng dẫn và nhóm không hoàn thành. Nhóm tự chọn hoàn thành có thể đã quen dùng công nghệ hơn. Nếu thiết kế chưa xử lý được khác biệt đó, chỉ báo cáo mối liên hệ, không khẳng định tác động của hướng dẫn.",
    ],
    evidence: [
      "State the comparison, the possible selection bias, and what design would be needed to make a stronger causal claim.",
      "Nêu phép so sánh, nguy cơ sai lệch chọn mẫu và thiết kế cần có để củng cố kết luận nhân quả.",
    ],
  },
] as const;

export const memoClaims = [
  {
    claim: [
      "Sixty percent of respondents reported using a budgeting app.",
      "Sáu mươi phần trăm người trả lời cho biết họ dùng ứng dụng quản lý chi tiêu.",
    ],
    verdict: ["Supported", "Có căn cứ"],
    source: [
      "Survey table: 48 of 80 respondents answered yes when asked about current use.",
      "Bảng khảo sát: 48 trong 80 người trả lời “Có” khi được hỏi hiện có dùng ứng dụng hay không.",
    ],
    revision: [
      "Keep the denominator: 48 of 80 respondents (60%) reported current use.",
      "Giữ rõ mẫu số: 48 trong 80 người trả lời (60%) cho biết đang dùng ứng dụng.",
    ],
  },
  {
    claim: [
      "Using a budgeting app caused students to save more.",
      "Dùng ứng dụng quản lý chi tiêu khiến sinh viên tiết kiệm nhiều hơn.",
    ],
    verdict: ["Overstated", "Kết luận quá mức"],
    source: [
      "Methods note: app users reported higher savings in a one-time survey. No group was randomly assigned and no prior savings were recorded.",
      "Ghi chú phương pháp: người dùng ứng dụng báo cáo tiết kiệm cao hơn trong khảo sát một thời điểm. Không phân nhóm ngẫu nhiên và không ghi nhận tiết kiệm trước đó.",
    ],
    revision: [
      "App users reported higher savings in this sample. The survey does not show whether the app caused the difference.",
      "Trong mẫu này, người dùng ứng dụng báo cáo tiết kiệm cao hơn. Khảo sát không cho biết ứng dụng có gây ra khác biệt hay không.",
    ],
  },
  {
    claim: [
      "The result applies to students across Vietnam.",
      "Kết quả áp dụng cho sinh viên trên cả Việt Nam.",
    ],
    verdict: ["Not established", "Chưa đủ căn cứ"],
    source: [
      "Sampling note: respondents were volunteers from two classes at one campus.",
      "Ghi chú lấy mẫu: người trả lời là sinh viên tình nguyện từ hai lớp tại một cơ sở.",
    ],
    revision: [
      "Describe the 80 respondents and avoid a national claim. A broader sampling design would be needed.",
      "Chỉ mô tả 80 người trả lời, không kết luận trên phạm vi cả nước. Cần một thiết kế lấy mẫu rộng hơn.",
    ],
  },
] as const;
