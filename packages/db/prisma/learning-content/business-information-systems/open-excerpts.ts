import { p } from "../textbook-path/model";

export const bisOpenBookSource =
  "https://resources.saylor.org/wwwresources/archived/site/wp-content/uploads/2014/02/Information-Systems-for-Business-and-Beyond.pdf";

export const bisExcerpts = {
  processes: {
    label: p("Bourgeois, Ch. 8: What is a business process? (p. 85)", "Bourgeois, chương 8: Quy trình nghiệp vụ là gì? (tr. 85)"),
    pdf: "/course-materials/further-reading/bis-bourgeois-processes.pdf",
    source: bisOpenBookSource + "#page=89",
  },
  keys: {
    label: p("Bourgeois, Ch. 4: Relational tables and keys (pp. 41–42)", "Bourgeois, chương 4: Bảng quan hệ và khóa (tr. 41–42)"),
    pdf: "/course-materials/further-reading/bis-bourgeois-keys.pdf",
    source: bisOpenBookSource + "#page=45",
  },
  deployment: {
    label: p("Bourgeois, Ch. 10: Implementation methods (pp. 116–117)", "Bourgeois, chương 10: Phương án chuyển hệ thống (tr. 116–117)"),
    pdf: "/course-materials/further-reading/bis-bourgeois-deployment.pdf",
    source: bisOpenBookSource + "#page=120",
  },
} as const;

export const bisExcerptForSection = {
  organization: ["processes", p(
    "Identify the trigger and business outcome before choosing the measure in the workshop.",
    "Xác định sự kiện bắt đầu và kết quả nghiệp vụ trước khi chọn chỉ tiêu trong bài thực hành.",
  )],
  enterprise: ["keys", p(
    "Use the student and club tables to see why a stable identifier matters. Then apply the same distinction to the supplier records.",
    "Dùng bảng sinh viên và câu lạc bộ để thấy vì sao cần mã ổn định. Sau đó vận dụng vào hồ sơ nhà cung cấp.",
  )],
  integration: ["deployment", p(
    "Compare direct, pilot, parallel and phased implementation. Use the differences to justify what must be checked before the ERP cutover.",
    "So sánh chuyển ngay, thử ở một nhóm, chạy song song và chuyển theo giai đoạn. Dùng các khác biệt đó để giải thích cần kiểm tra gì trước khi chuyển ERP.",
  )],
} as const;
