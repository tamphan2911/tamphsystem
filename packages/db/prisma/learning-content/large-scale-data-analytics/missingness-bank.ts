import { createHash } from "node:crypto";
import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { pair } from "./exam-design";
import { analyticsPool, type Pair } from "./review-builder";

export const missingnessPool = "large-scale-data-analytics-sql-and-exploration";

const review: readonly Pair[] = [
  pair(
    "For every shipment, a separately randomized archive job suppresses a duration with the same probability, regardless of any shipment feature.",
    "Với mỗi vận đơn, chương trình lưu trữ chọn ngẫu nhiên có bỏ số đo hay không, cùng một xác suất và không xét đặc điểm nào của đơn.",
    "MCAR is consistent with this design: missingness is independent of the observed fields and the duration.",
    "Thiết kế phù hợp với MCAR: khả năng thiếu không phụ thuộc vào thông tin đã ghi hoặc thời gian giao.",
  ),
  pair(
    "An audit finds that devices differ in recording rates. Within each recorded device model, the probability of recording does not depend on delivery time.",
    "Kết quả kiểm tra cho thấy các mẫu thiết bị có tỷ lệ ghi nhận khác nhau. Trong từng mẫu thiết bị đã biết, xác suất ghi nhận không phụ thuộc vào thời gian giao.",
    "MAR is plausible given device model; an unweighted analysis may overrepresent devices with higher recording rates.",
    "MAR hợp lý khi xét mẫu thiết bị; phân tích không điều chỉnh có thể đặt quá nhiều trọng số vào thiết bị có tỷ lệ ghi nhận cao.",
  ),
  pair(
    "With device and route held fixed, an independent log shows that later deliveries are more often missing from the scanning system.",
    "Khi giữ cùng thiết bị và tuyến, nhật ký độc lập cho thấy những đơn giao muộn hơn bị thiếu số đo trong hệ thống quét nhiều hơn.",
    "The original scan data support MNAR even after adjusting for device and route.",
    "Dữ liệu quét ban đầu có bằng chứng ủng hộ MNAR, ngay cả sau khi xét thiết bị và tuyến.",
  ),
  pair(
    "Analysts compare the scan-only file with a roster, but the entire cold-storage route lacks any measured delivery times.",
    "Nhóm phân tích đối chiếu tệp quét với danh sách điều phối, nhưng không đo được thời gian giao của bất kỳ đơn nào trên tuyến kho lạnh.",
    "The route has no within-route rate to reweight; obtain independent outcomes or report a range under stated assumptions.",
    "Tuyến chưa có tỷ lệ riêng để đưa vào phép tính có trọng số; hãy xác minh bằng nguồn khác hoặc báo một khoảng theo giả định đã nêu.",
  ),
  pair(
    "Two depots have nearly identical scan coverage. The audit has no recovered durations or information about why the durations were absent.",
    "Hai kho gần như có cùng tỷ lệ đơn có lượt quét. Nhóm kiểm tra chưa tìm lại được số đo và chưa biết vì sao số đo bị thiếu.",
    "Equal coverage by depot does not establish MCAR or rule out outcome-dependent missingness.",
    "Tỷ lệ có số đo bằng nhau theo kho không chứng minh MCAR và không loại trừ khả năng thiếu phụ thuộc vào kết quả giao.",
  ),
];

const final: readonly Pair[] = [
  pair(
    "A finance team needs a mean valid for all invoices. A recorded intake channel changes the chance of capturing settlement time, but time does not affect capture within channel.",
    "Nhóm tài chính cần thời gian thanh toán bình quân của mọi hóa đơn. Kênh tiếp nhận đã được ghi lại ảnh hưởng đến cơ hội có số đo, nhưng trong từng kênh, thời gian thực tế không ảnh hưởng đến cơ hội đó.",
    "Under MAR given intake channel and with support in each channel, average the within-channel means using full invoice counts.",
    "Nếu MAR đúng khi xét kênh và kênh nào cũng có số đo, hãy gộp các số bình quân theo tỷ trọng hóa đơn của từng kênh trong toàn bộ danh sách.",
  ),
  pair(
    "A repair portal closes unresolved tickets after 30 days and drops the eventual completion time. Tickets with the same priority and team still have different chances of capture depending on that time.",
    "Cổng bảo trì khóa các phiếu chưa xử lý xong sau 30 ngày và không ghi thời điểm hoàn tất sau đó. Ngay khi cùng độ ưu tiên và nhóm phụ trách, thời gian hoàn tất vẫn ảnh hưởng đến cơ hội có số đo.",
    "Treat the mechanism as MNAR for the duration given these fields. Collect follow-up evidence or test how estimates depend on assumptions about the longest repairs.",
    "Với các trường quan sát trên, coi cơ chế thiếu thời gian là MNAR. Thu thập thông tin theo dõi hoặc xem kết quả nhạy thế nào với giả định về các ca sửa lâu nhất.",
  ),
  pair(
    "Sensor values are deleted by a seeded lottery run before any value or site label is read. The goal is a simple mean of all readings.",
    "Số đo cảm biến bị xóa bằng phép chọn ngẫu nhiên có hạt giống, chạy trước khi đọc giá trị hoặc nhãn địa điểm. Mục tiêu là tính trung bình của toàn bộ số đo.",
    "MCAR allows a mean of the retained values to estimate the full mean in expectation, though using fewer values can reduce precision.",
    "Với MCAR, trung bình của các giá trị còn lại ước lượng đúng về kỳ vọng trung bình toàn bộ, nhưng ít số đo hơn có thể làm giảm độ chính xác.",
  ),
  pair(
    "A team can reproduce the same group coverage table under a channel-based archive error or under a length-dependent timeout. No external evidence distinguishes the two.",
    "Nhóm phân tích có thể tạo cùng một bảng tỷ lệ có số đo theo nhóm từ hai giả định: lỗi lưu trữ phụ thuộc kênh hoặc hệ thống hết thời gian chờ khi giao quá lâu. Chưa có nguồn độc lập để phân biệt hai giả định.",
    "Report that MAR and MNAR are both compatible with the observed table. Do not label the mechanism from coverage alone.",
    "Hãy báo rằng cả MAR và MNAR đều phù hợp với bảng quan sát. Không kết luận cơ chế chỉ dựa vào tỷ lệ có số đo.",
  ),
  pair(
    "A vendor asks whether its measured-only on-time rate represents all orders. You are allowed to commission one verification sample.",
    "Nhà cung cấp hỏi tỷ lệ đúng hẹn trong nhóm có số đo có đại diện cho mọi đơn không. Bạn chỉ có thể chọn một mẫu để xác minh.",
    "Draw from the full order roster and retain both scan states. Use independent records to recover outcomes, and keep unresolved cases separate.",
    "Lấy mẫu từ toàn bộ danh sách đơn và giữ cả nhóm có lẫn nhóm thiếu số đo. Dùng hồ sơ độc lập để xác minh; tách riêng trường hợp còn chưa rõ.",
  ),
];

export function missingnessQuestions(kind: "SECTION_REVIEW" | "FINAL") {
  const diagnostics = kind === "SECTION_REVIEW";
  const { questions } = analyticsPool(missingnessPool, {
    easy: [],
    medium: [],
    hard: [],
    match: diagnostics ? [] : final,
    diagnose: diagnostics ? review : [],
  });
  return questions.map(({ id, ...question }): BankQuestion => ({
    ...question,
    id: createHash("sha256")
      .update(`analytics-missingness-v1:${kind}:${id}`)
      .digest("hex")
      .slice(0, 32),
    poolKey: missingnessPool,
    prompt:
      "Match each independent observation with the conclusion or next step it supports.",
    promptVi:
      "Ghép từng quan sát độc lập với kết luận hoặc bước kiểm tra phù hợp.",
  }));
}
