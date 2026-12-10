import { both } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const prototypeMethodReview = [
  both(
    t(
      "A museum compares new welcome text with old text, but only the new version preselects a language. Choose two ways to strengthen the comparison.",
      "Bảo tàng so lời chào mới với lời cũ, nhưng chỉ bản mới chọn sẵn ngôn ngữ. Chọn hai cách làm phép so có căn cứ hơn.",
    ),
    t(
      "Keep the starting selection the same.",
      "Giữ lựa chọn ban đầu giống nhau.",
    ),
    t(
      "Record precise build, prompt and assistance policy.",
      "Ghi đúng phiên bản, đề và cách hỗ trợ.",
    ),
    t(
      "Credit any faster result to text alone.",
      "Quy mọi mức nhanh hơn cho câu chữ.",
    ),
    t(
      "Remove the old condition from the notes.",
      "Xóa điều kiện thử bản cũ khỏi ghi chép.",
    ),
  ),
  both(
    t(
      "One group narrates its work while another completes the same screen silently. Select a valid use of each result.",
      "Một nhóm vừa làm vừa nói, nhóm còn lại dùng cùng màn hình và làm im lặng. Chọn cách dùng hợp lý với mỗi kết quả.",
    ),
    t(
      "Use narrated cases to identify interpretation problems.",
      "Dùng lượt có lời kể để tìm chỗ hiểu sai.",
    ),
    t(
      "Compare durations only between trials with comparable timing protocols.",
      "Chỉ so thời lượng giữa các lượt có cách đo tương đương.",
    ),
    t(
      "Use the longest narration as a population speed estimate.",
      "Lấy lượt nói lâu nhất ước thời gian cho mọi người.",
    ),
    t(
      "Treat facilitator prompts as evidence of unaided success.",
      "Coi câu người hướng dẫn nhắc là bằng chứng tự làm được.",
    ),
  ),
  both(
    t(
      "A maintenance portal says ‘technician assigned’ when a request enters a queue. Choose two requirements for a defensible rehearsal.",
      "Cổng bảo trì báo ‘đã phân kỹ thuật viên’ khi yêu cầu vừa vào hàng. Chọn hai điều cần kiểm để diễn tập có căn cứ.",
    ),
    t(
      "Separate queued state from accepted assignment.",
      "Tách trạng thái vào hàng khỏi lúc người được giao đã nhận việc.",
    ),
    t(
      "Test the displayed message when nobody accepts the handoff.",
      "Thử câu hiện ra khi chưa có ai nhận bàn giao.",
    ),
    t(
      "Assume an available technician has already accepted.",
      "Coi có người đang rảnh là đã nhận việc.",
    ),
    t("Test only the color of the label.", "Chỉ kiểm màu của nhãn."),
  ),
  both(
    t(
      "A depot prints private customer details on a public list to manage callbacks. Choose two steps before replacing the system.",
      "Kho in thông tin riêng của khách trên danh sách công khai để theo dõi việc gọi lại. Chọn hai việc trước khi đổi hệ thống.",
    ),
    t(
      "Identify the callback and ownership need separately from the printed list.",
      "Tách nhu cầu gọi lại và biết ai phụ trách khỏi cách in danh sách.",
    ),
    t(
      "Test a permitted handoff that does not disclose private details.",
      "Thử luồng bàn giao được phép mà không lộ thông tin riêng.",
    ),
    t(
      "Keep the list unchanged because it is familiar.",
      "Giữ nguyên danh sách vì đã quen dùng.",
    ),
    t(
      "Remove the callback tracking without checking what replaces it.",
      "Bỏ theo dõi gọi lại mà không kiểm có gì thay.",
    ),
  ),
  both(
    t(
      "Two observers agree on 15 of 20 task ratings. Their disagreements involve assistance. Choose the agreement rate and a next step.",
      "Hai người quan sát chấm giống ở 15 trong 20 lượt. Các lượt khác nhau liên quan đến trợ giúp. Chọn độ nhất trí và bước tiếp theo.",
    ),
    t("Observed agreement is 75%.", "Độ nhất trí quan sát là 75%."),
    t(
      "Clarify assistance criteria and recheck an independently rated sample.",
      "Làm rõ tiêu chí trợ giúp rồi cho chấm riêng một mẫu mới.",
    ),
    t("Task success must be 75%.", "Tỷ lệ làm được chắc chắn là 75%."),
    t(
      "Discard one observer without checking which cases differed.",
      "Bỏ điểm của một người mà không xem các lượt chấm khác nhau.",
    ),
  ),
  both(
    t(
      "A shadow register has 12 cases, 11 paired. Nine pairs match, one differs by approved design and one differs without authorization. Choose two defensible statements.",
      "Sổ chạy thử song song có 12 hồ sơ, 11 ghép được. Chín cặp khớp, một cặp khác theo thiết kế đã duyệt và một cặp khác không có căn cứ. Chọn hai nhận định phù hợp.",
    ),
    t("Pairing coverage is 11 of 12.", "Độ bao phủ ghép cặp là 11 trên 12."),
    t(
      "Investigate the unexplained difference and missing pair separately.",
      "Điều tra riêng ca khác chưa rõ và hồ sơ chưa ghép được.",
    ),
    t(
      "The missing pair should be added to the nine matches.",
      "Nên cộng hồ sơ thiếu vào chín cặp đã khớp.",
    ),
    t(
      "The authorized difference is automatically a defect.",
      "Khác biệt đã được duyệt chắc chắn là lỗi.",
    ),
  ),
];
