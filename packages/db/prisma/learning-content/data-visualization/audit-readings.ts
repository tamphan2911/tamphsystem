import { p } from "../textbook-path/model";
import { independentPractice } from "../reading-structure";
import { visualBook } from "./model";

const chapter = "https://doi.org/10.1007/978-981-97-8788-3_8";
const plan = {
  "encodings-and-scales": [
    "aesthetic-mapping.html", p("p. 242: Plot types and marked dimensions", "Tr. 242: Dạng biểu đồ và các chiều dữ liệu"),
    p("Start with what each point or bar represents. Then pick the channel and scale; finally test color and labeling at the size students will see.", "Xác định mỗi điểm hoặc cột đại diện cho gì. Tiếp theo chọn cách biểu diễn và thang đo; cuối cùng kiểm tra màu, nhãn ở kích thước thực tế."),
    p("A table has district names and an average response time in hours. Do you connect districts with a line?", "Bảng có tên quận và thời gian phản hồi trung bình tính bằng giờ. Có nên nối các quận bằng một đường không?"),
    p("No natural sequence is given. Compare positions on a common axis or use zero-based bars; the axis must say hours.", "Các quận không có trình tự tự nhiên đã nêu. Hãy so vị trí trên một trục chung hoặc dùng cột từ 0; ghi rõ đơn vị giờ."),
  ],
  "comparing-amounts-and-proportions": [
    "visualizing-proportions.html", p("pp. 262–264: Discrete charts and composition", "Tr. 262–264: Biểu đồ rời rạc và cơ cấu"),
    p("Define the denominator first. Compare volume and share on separate axes, then test whether differences in group size explain the aggregate.", "Xác định mẫu số trước. So lượng và tỷ trọng trên hai trục riêng, rồi kiểm tra chênh lệch quy mô nhóm có làm thay đổi số chung không."),
    p("One team closes 30 out of 40 tickets; another closes 45 out of 75. Can a single ranking answer both questions?", "Một nhóm xử lý xong 30 trên 40 yêu cầu, nhóm kia 45 trên 75. Một thứ hạng có trả lời được cả câu hỏi về lượng lẫn tỷ lệ không?"),
    p("No. The second team closes more tickets, but the first has the higher closure share, 75% vs 60%.", "Không. Nhóm thứ hai xử lý nhiều lượt hơn, nhưng nhóm thứ nhất có tỷ lệ cao hơn: 75% so với 60%."),
  ],
  distributions: [
    "histograms-density-plots.html", p("pp. 256–258: Histograms, box plots and violins", "Tr. 256–258: Histogram, biểu đồ hộp và violin"),
    p("Use a histogram for overall shape, the empirical cumulative distribution for a precise threshold, and a box or violin with observed points when comparing groups.", "Dùng histogram để đọc hình dạng chung, đường phân phối tích lũy thực nghiệm để đọc chính xác một ngưỡng, và dùng biểu đồ hộp hoặc violin kèm điểm gốc khi so nhóm."),
    p("A manager wants the exact share of recorded waits at most 12 minutes. Which display answers this most directly?", "Quản lý muốn biết chính xác tỷ lệ lượt có thời gian chờ không quá 12 phút. Hình nào trả lời trực tiếp nhất?"),
    p("Use the empirical cumulative distribution or an exact counts table; include values exactly equal to 12 and show how many waits are missing.", "Dùng đường phân phối tích lũy thực nghiệm hoặc bảng đếm; tính cả lượt đúng 12 phút và ghi số lượt chưa có dữ liệu."),
  ],
  relationships: [
    "visualizing-associations.html", p("p. 293: Inspecting plotted observations", "Tr. 293: Kiểm tra các quan sát trên biểu đồ"),
    p("Start from individual paired observations, compare groups on identical scales and then distinguish data spread from uncertainty about an estimate.", "Bắt đầu từ từng cặp quan sát, so các nhóm trên cùng thang đo, rồi phân biệt độ phân tán dữ liệu với mức bất định của ước lượng."),
    p("One dot in a scatterplot is labeled ‘branch average’. Is that evidence about the behavior of each customer?", "Một điểm trên đồ thị phân tán ghi ‘trung bình chi nhánh’. Điểm đó có phải bằng chứng về hành vi từng khách không?"),
    p("No. The unit is a branch; the dot summarizes customers there and hides within-branch variation.", "Không. Đơn vị quan sát là chi nhánh; điểm tóm tắt khách tại đó và không thể hiện độ phân tán trong chi nhánh."),
  ],
  "time-series": [
    "time-series.html", p("pp. 250–251: Panels, line styles and scales", "Tr. 250–251: Các ô nhỏ, kiểu nét và thang đo"),
    p("Fix the calendar and mark uncertain coverage first. Keep the raw series visible when smoothing and separate comparisons of levels from changes relative to a baseline.", "Lập lịch và đánh dấu kỳ chưa rõ độ bao phủ trước. Khi làm trơn, giữ chuỗi gốc; khi so sánh, tách mức tuyệt đối khỏi mức thay đổi so với kỳ gốc."),
    p("Two panels contain the same service metric, but one uses 0–20 and the other 0–100. What would you do before comparing slopes?", "Hai ô biểu diễn cùng chỉ tiêu nhưng một ô dùng thang 0–20, ô kia 0–100. Cần làm gì trước khi so độ dốc?"),
    p("Align the vertical domains and calendar, or explicitly show why different scales answer a different question. Line angles across the existing panels are not comparable.", "Đặt hai ô về cùng miền trục dọc và cùng lịch, hoặc giải thích rõ hai thang khác nhau phục vụ một câu hỏi khác. Không dùng góc nghiêng trên hai hình hiện tại để so tốc độ thay đổi."),
  ],
  readability: [
    "redundant-coding.html", p("pp. 279–281: Formatting and annotation", "Tr. 279–281: Định dạng và chú thích"),
    p("Check which points are obscured, repeat visual encodings where needed, then write a caption that states what the observations do and do not establish.", "Kiểm tra điểm nào bị che, dùng thêm kênh thị giác khi cần, rồi viết chú thích nêu rõ dữ liệu chứng minh được gì và chưa chứng minh được gì."),
    p("A map marks a threshold with color alone and omits values. Name a redundant encoding and one companion artifact.", "Bản đồ dùng mỗi màu để đánh dấu ngưỡng và không ghi giá trị. Nêu một kênh bổ sung và một tài liệu đi kèm."),
    p("Add patterns or labeled symbols and a table with exact values, units and a threshold definition. Confirm the same distinction in grayscale.", "Thêm họa tiết hoặc ký hiệu có nhãn, kèm bảng giá trị chính xác, đơn vị và định nghĩa ngưỡng. Kiểm tra bản đen trắng vẫn phân biệt được."),
  ],
} as const;

export const visualizationAuditUnits = Object.keys(plan) as (keyof typeof plan)[];
export function visualizationExcerpt(unit: keyof typeof plan) {
  return { label: plan[unit][1], pdf: `/course-materials/further-reading/dataviz-chen-huang-${unit}.pdf`, source: chapter };
}

export function visualizationStudy(unit: keyof typeof plan, lang: 0 | 1) {
  const [passage, , focus, task, answer] = plan[unit];
  const { pdf, label } = visualizationExcerpt(unit);
  return [
    lang ? "## Trình tự đọc và tự kiểm tra" : "## Reading sequence and self-check",
    `- [${lang ? "Giáo trình chính của Wilke" : "Wilke's primary textbook"}](${visualBook.url + passage})`,
    `- [${lang ? "Trích đoạn bổ sung (PDF tiếng Anh)" : "Companion excerpt (English PDF)"}: ${label[lang]}](${pdf})`,
    focus[lang], independentPractice([task, answer], lang),
  ].join("\n\n");
}
