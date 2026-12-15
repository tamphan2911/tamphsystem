import { p } from "../textbook-path/model";

export const researchMethodsId = "research-methods-finance-banking";
export const researchTextbook = {
  author: "Anol Bhattacherjee",
  title: "Social Science Research: Principles, Methods, and Practices",
  edition: p("2nd edition · 2012", "Ấn bản 2 · 2012"),
  url: "https://digitalcommons.usf.edu/oa_textbooks/3/",
  accessNote: p(
    "The USF library also lists a Vietnamese translation. The selected PDFs below use the English source edition.",
    "Thư viện USF có mục tải bản dịch tiếng Việt. Các trích đoạn bên dưới lấy từ ấn bản tiếng Anh.",
  ),
};

export const researchExcerpts = {
  process: {
    chapter: 3,
    pages: [17, 24],
    label: p("The research process", "Quy trình nghiên cứu"),
  },
  design: {
    chapter: 5,
    pages: [35, 42],
    label: p("Research design", "Thiết kế nghiên cứu"),
  },
  measurement: {
    chapter: 6,
    pages: [43, 54],
    label: p("Measurement of constructs", "Đo lường khái niệm nghiên cứu"),
  },
  sampling: { chapter: 8, pages: [65, 72], label: p("Sampling", "Chọn mẫu") },
  experimental: { chapter: 10, pages: [83, 92], label: p("Experimental research", "Nghiên cứu thực nghiệm") },
  descriptive: {
    chapter: 14,
    pages: [119, 128],
    label: p("Descriptive statistics", "Thống kê mô tả"),
  },
  ethics: { chapter: 16, pages: [137, 140], label: p("Research ethics and consent", "Đạo đức nghiên cứu và đồng thuận") },
} as const;

export type ResearchExcerpt = keyof typeof researchExcerpts;
export const researchExcerptPdf = (key: ResearchExcerpt) =>
  "/course-materials/further-reading/research-bhattacherjee-" + key + ".pdf";

export const researchBookMap = p(
  "Read Chapter 3 for question and design decisions, Chapter 5 for research design and validity, Chapters 6–8 for measurement and sampling, and Chapter 14 for describing the data. For the research-methods section, use Chapters 9–13 to compare survey, experimental, case, interpretive and qualitative approaches. Use Chapter 16 when planning consent or data access. Search, EndNote, journal verification and research writing are applied course units; the textbook is not the authority for current interfaces or journal rankings.",
  "Đọc chương 3 để hiểu cách chọn câu hỏi và thiết kế; chương 5 để xét thiết kế và độ giá trị; chương 6–8 để học đo lường và chọn mẫu; chương 14 để học cách mô tả dữ liệu. Khi học về phương pháp, dùng chương 9–13 để so sánh khảo sát, thực nghiệm, nghiên cứu tình huống, nghiên cứu diễn giải và phân tích định tính. Dùng chương 16 khi lập kế hoạch xin đồng thuận hay quyền truy cập dữ liệu. Tìm tài liệu, EndNote, xác minh tạp chí và viết báo cáo là các phần ứng dụng riêng; không dùng giáo trình để tra giao diện hoặc xếp hạng tạp chí hiện hành.",
);
