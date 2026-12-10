import { crowdLesson, t } from "./model";

export const readingGovernanceDisclosure = crowdLesson({
  key: "correct-a-misleading-investor-dashboard",
  title: t(
    "Correct a dashboard that mixes promised and realized returns",
    "Sửa bảng theo dõi đang lẫn lãi cam kết với kết quả thực tế",
  ),
  concept: t(
    "A loan's headline rate is a contract input. A realized net result depends on cash actually received, including fees and losses, and on the initial amount invested. A dashboard needs to name the cohort, cutoff, and denominator. A correction should go back to the audience that saw the mistake.",
    "Lãi suất công bố là một thông số của hợp đồng. Kết quả ròng thực tế phụ thuộc vào số vốn ban đầu và tiền đã nhận, sau phí và cả phần mất vốn. Bảng theo dõi phải ghi rõ đang xét nhóm khoản vay nào, chốt số vào ngày nào và dùng mẫu số gì. Khi sửa sai, cần thông báo lại cho những người đã thấy số cũ.",
  ),
  method: t(
    "Foundry invested 100 million VND on behalf of a fictional teaching portfolio. The loans all begin and mature on the same dates; there are no intermediate cash flows. At year-end, 103 million has come back after fees and credit losses, and all loans are closed. The dashboard had shown the common 12% contractual rate as '12% earned'. Compare two measures from the same starting cohort, not an average limited to loans that paid in full.",
    "Danh mục giả định tại Foundry bỏ ra 100 triệu đồng. Các khoản vay cùng ngày giải ngân và đáo hạn, không có dòng tiền giữa kỳ. Cuối năm, danh mục đã thu ròng 103 triệu sau phí và tổn thất tín dụng; tất cả khoản vay đã tất toán. Bảng theo dõi lấy lãi suất hợp đồng chung 12% rồi ghi 'đã lãi 12%'. Hãy so hai chỉ tiêu trên cùng nhóm khoản vay ban đầu, không lấy trung bình riêng các khoản trả đủ.",
  ),
  worked: t(
    "Use the headline '12% contractual annual rate; +3% realized net return on the closed cohort'. The second number is (103 - 100) / 100 = 3%. Note that 103 is total cash received after fees and losses and keep the amount invested in all loans as denominator. Correct the affected report and notify the recipients. Preserve the old version and log who corrected it, when and why.",
    "Có thể ghi: 'Lãi suất năm theo hợp đồng: 12%; tỷ suất ròng thực tế của nhóm đã tất toán: +3%'. Số thứ hai là (103 - 100) / 100 = 3%. Ghi rõ 103 là tổng tiền đã thu sau phí và tổn thất; mẫu số vẫn là vốn bỏ vào tất cả khoản vay ban đầu. Sửa báo cáo và thông báo cho nhóm đã nhận. Giữ bản cũ và lưu ai sửa, lúc nào, vì sao.",
  ),
  variationTitle: t(
    "Do not blend a later recovery into the closed report",
    "Không gộp khoản thu hồi về sau vào báo cáo đã chốt",
  ),
  variation: t(
    "If a previously closed loss yields an unexpected 2 million recovery after the cutoff, keep the original dated 3% comparison and show the recovery in a later as-of view. Cumulative receipts then total 105 million. The resulting 5% gain relative to principal is over a longer period, not the original one-year return.",
    "Nếu sau ngày chốt thu hồi bất ngờ thêm 2 triệu từ khoản đã ghi nhận tổn thất, giữ kết quả 3% ở báo cáo gốc và đưa khoản thu vào báo cáo tại ngày mới. Tiền thu lũy kế lúc này là 105 triệu. Mức lãi 5% so với vốn gốc tính cho thời gian dài hơn, không phải tỷ suất của năm đầu.",
  ),
  practice: [
    t(
      "On another closed cohort, 80 million invested returned 76 million after fees. The dashboard still displays an 8% contract rate as a gain. Write a correction that someone could use without opening the source table.",
      "Nhóm khác đã tất toán: bỏ ra 80 triệu, thu về 76 triệu sau phí. Bảng vẫn ghi lãi 8% theo hợp đồng là khoản lãi đã đạt. Viết bản đính chính sao cho người đọc hiểu được mà không cần mở bảng nguồn.",
    ),
    t(
      "At the cohort cutoff, net receipts were 76 million against 80 million invested, a 5% net loss. The 8% is contractual, not an observed return. Give the cutoff date when publishing and send the correction through the original reporting channel.",
      "Tại ngày chốt của nhóm, thu ròng 76 triệu trên 80 triệu đã bỏ ra, tức lỗ ròng 5%. Mức 8% là lãi suất hợp đồng, không phải kết quả thực tế. Khi phát hành, ghi rõ ngày chốt và gửi đính chính qua kênh đã dùng cho báo cáo cũ.",
    ),
  ],
  check: [
    t(
      "How should a realized net return on a closed cohort be labeled?",
      "Nên ghi tỷ suất ròng thực tế của một nhóm đã tất toán thế nào?",
    ),
    t(
      "With the cohort and cutoff, using net cash and the full original principal.",
      "Ghi rõ nhóm và ngày chốt, dùng tiền đã thu ròng và toàn bộ số vốn gốc.",
    ),
    t(
      "Using only loans that paid their full contractual interest.",
      "Chỉ tính các khoản đã trả đủ lãi hợp đồng.",
    ),
    t(
      "Using the quoted rate and ignoring timing and fees.",
      "Dùng lãi suất công bố, bỏ qua thời điểm và phí.",
    ),
  ],
  minutes: 31,
});
