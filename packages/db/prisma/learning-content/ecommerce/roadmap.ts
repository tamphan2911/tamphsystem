import { ecommerceIds } from "../programs";

type RoadmapCourse = { id: string; en: string; vi: string; new?: true };

export const ecommerceRoadmap = [
  {
    en: "Foundations", vi: "Kiến thức nền",
    goal: { en: "Explain how online transactions create value, who is accountable, and how channel choice changes costs and control.", vi: "Giải thích giao dịch trực tuyến tạo giá trị ra sao, ai chịu trách nhiệm và cách chọn kênh ảnh hưởng đến chi phí, quyền kiểm soát." },
    courses: [
      { id: ecommerceIds.foundations, en: "E-commerce Foundations", vi: "Nhập môn Thương mại điện tử", new: true },
      { id: "microeconomics", en: "Microeconomics", vi: "Kinh tế vi mô" },
      { id: "principles-of-accounting", en: "Principles of Accounting", vi: "Nguyên lý kế toán" },
      { id: "business-information-systems", en: "Business Information Systems", vi: "Hệ thống thông tin doanh nghiệp" },
    ] satisfies RoadmapCourse[],
  },
  {
    en: "Customer, storefront and fulfillment", vi: "Khách hàng, gian hàng và vận hành",
    goal: { en: "Plan customer acquisition and retention, reconcile checkout and settlement, and make a defensible inventory and cross-border fulfillment decision.", vi: "Lập kế hoạch thu hút và giữ khách, đối soát giao dịch từ đặt hàng đến nhận tiền, và chọn phương án tồn kho, giao nhận xuyên biên giới có căn cứ." },
    courses: [
      { id: ecommerceIds.marketing, en: "Digital Marketing and CRM", vi: "Tiếp thị số và quản trị quan hệ khách hàng", new: true },
      { id: ecommerceIds.systems, en: "Storefront Systems and Digital Payments", vi: "Hệ thống gian hàng và thanh toán số", new: true },
      { id: ecommerceIds.operations, en: "E-commerce Operations and Cross-Border Trade", vi: "Vận hành thương mại điện tử và kinh doanh xuyên biên giới", new: true },
      { id: "web-design-and-security", en: "Web Design and Defensive Security", vi: "Thiết kế web và bảo mật phòng thủ" },
      { id: "professional-ethics-in-the-enterprise", en: "Code of Professional Ethics in the Enterprise", vi: "Quy chuẩn đạo đức nghề nghiệp tại doanh nghiệp" },
      { id: "taxation-in-vietnam", en: "Taxation in Vietnam", vi: "Thuế tại Việt Nam" },
    ] satisfies RoadmapCourse[],
  },
  {
    en: "Measurement and applied project", vi: "Đo lường và dự án ứng dụng",
    goal: { en: "Build reliable funnel and cohort metrics, evaluate an experiment, and defend a launch or improvement plan using a reproducible notebook.", vi: "Xây dựng chỉ số phễu và nhóm khách có thể kiểm chứng, đánh giá thử nghiệm và bảo vệ đề xuất mở bán hoặc cải tiến bằng notebook chạy lại được." },
    courses: [
      { id: "statistics", en: "Statistics", vi: "Thống kê" },
      { id: "introduction-to-python-in-finance", en: "Introduction to Python", vi: "Nhập môn Python" },
      { id: "sql", en: "SQL", vi: "SQL" },
      { id: "data-visualization", en: "Data Visualization", vi: "Trực quan hóa dữ liệu" },
      { id: ecommerceIds.analytics, en: "Commerce Analytics and Experimentation", vi: "Phân tích dữ liệu và thử nghiệm trong thương mại điện tử", new: true },
    ] satisfies RoadmapCourse[],
  },
] as const;

export const curriculumReferences = [
  { en: "Vietnam · UEL", vi: "Việt Nam · UEL", url: "https://is.uel.edu.vn/thuong-mai-dien-tu3/chuong-trinh-dao-tao-thuong-mai-dien-tu-3", use: { en: "Business knowledge, applied IT, and data-led decision making.", vi: "Kết hợp kiến thức kinh doanh, công nghệ ứng dụng và quyết định dựa trên dữ liệu." } },
  { en: "Vietnam · National Economics University", vi: "Việt Nam · Đại học Kinh tế Quốc dân", url: "https://courses.neu.edu.vn/curriculum/thuong-mai-dien-tu-K677340122", use: { en: "A shared economics and business foundation before specialized commerce courses.", vi: "Học kinh tế và kinh doanh nền tảng trước các học phần chuyên ngành." } },
  { en: "Vietnam · Foreign Trade University", vi: "Việt Nam · Đại học Ngoại thương", url: "https://qtkd.ftu.edu.vn/2026/tin-tuc/chuong-trinh-dao-tao-thuong-mai-so-thong-minh-doi-moi-kinh-doanh-smart-digital-commerce-and-business-innovation-sbi/", use: { en: "Connect digital commerce strategy and tools to practical business projects.", vi: "Gắn chiến lược và công cụ thương mại số với dự án kinh doanh thực tế." } },
  { en: "Singapore · Singapore Polytechnic", vi: "Singapore · Singapore Polytechnic", url: "https://www.sp.edu.sg/courses/schools/sb/business-administration", use: { en: "Treat digital enterprise, marketing analytics and international trade as distinct skill areas.", vi: "Tách năng lực tổ chức kinh doanh số, phân tích tiếp thị và thương mại quốc tế." } },
  { en: "South Korea · Ajou University", vi: "Hàn Quốc · Đại học Ajou", url: "https://www.ajou.ac.kr/biz-e/programs/course02.do", use: { en: "Connect e-marketing to the information flows that support e-logistics.", vi: "Kết nối tiếp thị số với luồng thông tin phục vụ logistics điện tử." } },
  { en: "China · Zhejiang University of Finance and Economics", vi: "Trung Quốc · Đại học Tài chính và Kinh tế Chiết Giang", url: "https://ensie.zufe.edu.cn/Programs/Bachelor/Electronic_Commerce__Cross_border_E_commerce_.htm", use: { en: "Include cross-border operations as a dedicated applied course.", vi: "Dành học phần ứng dụng riêng cho vận hành xuyên biên giới." } },
  { en: "Australia · Deakin University", vi: "Úc · Đại học Deakin", url: "https://apps.deakin.edu.au/current-students-courses/course.php?course=M340&version=2&year=2026", use: { en: "Connect marketing analytics and decision analytics to a final applied business project.", vi: "Đưa phân tích tiếp thị và hỗ trợ ra quyết định vào dự án ứng dụng cuối lộ trình." } },
] as const;
