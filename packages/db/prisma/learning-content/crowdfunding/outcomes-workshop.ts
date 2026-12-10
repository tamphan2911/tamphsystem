import { crowdLesson, crowdPractice, t } from "./model";

export const reviewCohortsFile =
  crowdPractice + "/repayment-review-cohorts.csv";

export const readingOutcomesWorkshop = crowdLesson({
  key: "run-a-frozen-capacity-limited-credit-review",
  title: t(
    "Run the same credit review rule on a later cohort",
    "Dùng nguyên quy tắc rà soát khoản vay trên nhóm về sau",
  ),
  concept: t(
    "Separate choosing a rule from measuring it. Pay attention to three counts: loans meeting the score threshold, loans actually selected under capacity, and selected loans that were late. The first two can differ. The workshop assesses targeting of follow-up, not whether follow-up caused better repayment.",
    "Chọn quy tắc là một việc, đo kết quả của quy tắc là việc khác. Theo dõi ba số: khoản có điểm đạt ngưỡng, khoản thực sự được chọn trong giới hạn xử lý, và khoản trễ trong số được chọn. Hai số đầu có thể khác nhau. Bài đánh giá việc chọn người để liên hệ, không chứng minh liên hệ giúp trả nợ tốt hơn.",
  ),
  method: t(
    "Open the [repayment review CSV](" +
      reviewCohortsFile +
      "). In a spreadsheet, separate validation and test into two sheets, leaving column E (observed late flag) on the test sheet hidden until you commit the rule. Assume a fixed score available 14 days before the due date, later known outcomes, and no follow-up intervention in these cohorts. A score is a ranking, not a probability. Capacity is four per cohort. Candidate cutoffs are 60 and 80; choose the lower cutoff only if it fits capacity, so that more eligible loans can be reached. For any excess, rank score descending, then loan ID ascending.",
    "Mở [CSV rà soát khoản vay](" +
      reviewCohortsFile +
      "). Trong bảng tính, tách nhóm chọn ngưỡng và nhóm kiểm tra thành hai trang. Ở trang kiểm tra, ẩn cột E chứa kết quả trả trễ cho tới khi ghi lại quy tắc đã chốt. Giả sử điểm đã có trước hạn 14 ngày, sau đó xác minh được kết quả, và chưa có can thiệp liên hệ trong hai nhóm. Điểm dùng để xếp thứ tự, không phải xác suất. Mỗi nhóm xử lý tối đa bốn khoản. So ngưỡng 60 với 80; chỉ chọn ngưỡng thấp nếu không vượt số chỗ, để tiếp cận được nhiều khoản hơn. Nếu vượt số chỗ, xếp điểm giảm dần, bằng điểm thì xếp mã tăng dần.",
  ),
  worked: t(
    "On each sheet, columns A–E are loan, cohort, channel, score and observed outcome (1 = late). Sort all rows by score descending then loan ID ascending. In F2 put the cutoff check (D2 >= cutoff); in G2 require both the cutoff and sorted position at most 4 (ROW()-1 <= 4 with headers in row 1). Fill both through row 13. Count TRUE in F and G; count rows with G TRUE and E = 1, then divide by all selected for precision and by all E = 1 for recall. Validation yields 6 eligible at 60 and 3 at 80; lock 80. Validation selects 3, of which 2 are late, with 5 late overall. Test yields 5 eligible but selects T01–T04; 2 of the 4 are late, so precision is 50% and recall is 2 / 5 = 40%. T05 is tied with T04 but skipped by the fixed rule.",
    "Cột A–E trên mỗi trang là mã khoản, nhóm, nguồn hồ sơ, điểm và kết quả (1 = trễ). Sắp toàn bộ bảng theo điểm giảm dần, rồi mã tăng dần. Tại F2 kiểm tra đạt ngưỡng (D2 >= ngưỡng); tại G2 yêu cầu vừa đạt ngưỡng vừa đứng trong bốn dòng đầu đã sắp (ROW()-1 <= 4 khi tiêu đề ở dòng 1). Kéo hai công thức đến dòng 13. Đếm TRUE ở F và G; đếm số dòng vừa có G là TRUE vừa có E = 1. Chia số đếm này cho tổng được chọn để tính precision, và chia cho tất cả E = 1 để tính recall. Nhóm chọn ngưỡng có sáu khoản ở ngưỡng 60 và ba ở 80, nên chốt 80. Chọn ba khoản, trong đó hai khoản trễ, trên tổng năm khoản trễ. Nhóm kiểm tra có năm khoản đạt ngưỡng nhưng chỉ chọn T01–T04; hai trong bốn khoản đã chọn trả trễ nên precision là 50%, recall là 2 / 5 = 40%. T05 bằng điểm T04 nhưng không được chọn theo quy tắc đã chốt.",
  ),
  variationTitle: t(
    "Use the same rule when comparing results by channel",
    "Giữ nguyên quy tắc khi so kết quả theo nguồn hồ sơ",
  ),
  variation: t(
    "The test selects two of six loans from each channel. For late cases it catches one of two open loans and one of three referral loans. Equal shares selected (2 / 6 in both channels) do not imply equal recall. These counts are tiny and synthetic, so do not claim a discrimination finding or change the rule after opening this test.",
    "Trong nhóm kiểm tra, mỗi nguồn có hai trong sáu khoản được chọn. Trong số khoản trễ, phát hiện một trong hai khoản đăng ký mở và một trong ba khoản được giới thiệu. Tỷ lệ được chọn bằng nhau (đều 2 / 6) không có nghĩa tỷ lệ phát hiện cũng bằng nhau. Mẫu giả định rất nhỏ, không kết luận có phân biệt đối xử và không sửa quy tắc sau khi mở nhóm kiểm tra.",
  ),
  practice: [
    t(
      "Document a counterfactual staffing case with five slots and the same fixed cutoff. Keep it separate from the primary four-slot result. Submit both confusion matrices and one sentence about why selecting more late loans does not establish a gain caused by calls.",
      "Lập thêm kịch bản giả định đủ người xử lý năm khoản, giữ ngưỡng cũ. Tách kết quả này khỏi kết quả chính bốn khoản. Nộp hai ma trận nhầm lẫn và giải thích bằng một câu vì sao phát hiện nhiều khoản trễ hơn chưa chứng minh việc gọi điện đem lại lợi ích.",
    ),
    t(
      "At four slots there are 2 true positives, 2 false positives, 3 false negatives and 5 true negatives. The fifth adds T05, a late loan, so at five slots the counts are 3, 2, 2 and 5, yielding 60% precision and 60% recall. You are comparing whom the rule selects, not the effect a reminder would have on each borrower.",
      "Với bốn chỗ: chọn đúng 2 khoản trễ, chọn nhầm 2 khoản đúng hạn, bỏ sót 3 khoản trễ và không chọn đúng 5 khoản trả đúng hạn. Thêm chỗ thứ năm sẽ chọn T05, một khoản trễ, nên các số lần lượt là 3, 2, 2 và 5; precision và recall đều 60%. Đây là so sánh đối tượng được chọn, không phải tác động của lời nhắc lên từng người vay.",
    ),
  ],
  check: [
    t(
      "When five test loans clear the cutoff, which outcomes determine the four actually selected?",
      "Khi có năm khoản bên nhóm kiểm tra đạt ngưỡng, dùng kết quả trả nợ nào để chọn bốn khoản thực sự?",
    ),
    t(
      "None; selection uses the precommitted score and ID order, then observed outcomes are used for evaluation.",
      "Không dùng kết quả trả nợ; chọn theo điểm và mã đã chốt trước, sau đó mới dùng kết quả để đánh giá.",
    ),
    t(
      "Choose the four whose actual repayment was latest.",
      "Chọn bốn khoản thực tế trả muộn nhất.",
    ),
    t(
      "Raise the threshold until all selected loans were late.",
      "Tăng ngưỡng tới khi mọi khoản được chọn đều trả trễ.",
    ),
  ],
  minutes: 47,
  workshop: true,
});
