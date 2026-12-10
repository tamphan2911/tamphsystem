import { designFoundations } from "./design-foundations";
import { designArchitecture, designSources } from "./design-architecture";
import { designRelease } from "./design-release";
import { designPractice, designWorkshop } from "./design-workshop";
import { htmlFoundations } from "./html-foundations";
import { internetBoundaries } from "./internet-boundaries";
import { internetFoundations } from "./internet-foundations";
import { internetHttp } from "./internet-http";
import { internetPractice, localDirectoryLab } from "./internet-lab";
import { internetResources } from "./internet-resources";
import { p, webSources } from "./model";

export const internetSection = {
  key: "internet",
  title: p("Internet and the Web", "Internet và Web"),
  introduction: {
    key: "internet-introduction",
    title: "Section introduction: Internet and the Web",
    titleVi: "Giới thiệu chương: Internet và Web",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Follow the sequence in [Learning Web Design, Chapter 2](${webSources.bookWeb}): Internet versus Web, browsers and servers, addresses, requests, and the resources that make up a page. [Open companion reading](${webSources.web}).\n\nYou will trace a fictional campus directory and check a missing page on your own device. Use a text editor, a desktop browser, and Python 3 as a local server. You do not need to write Python or create a cloud account. Finish with the untimed chapter questions.`,
    contentVi: `Học theo trình tự [Learning Web Design, chương 2](${webSources.bookWeb}) (tiếng Anh): Internet và Web, trình duyệt và máy chủ, địa chỉ, yêu cầu, và các tài nguyên tạo nên trang. [Tài liệu đọc miễn phí](${webSources.web}) (tiếng Anh).\n\nBạn sẽ theo dõi yêu cầu của danh mục dịch vụ giả lập và kiểm tra một trang bị thiếu ngay trên máy mình. Cần trình soạn thảo, trình duyệt máy tính và Python 3 để chạy máy chủ cục bộ. Không phải viết Python hay tạo tài khoản đám mây. Kết thúc bằng bộ câu hỏi cuối chương không tính giờ.`,
  },
  lessons: [
    internetFoundations[0]!,
    internetFoundations[1]!,
    internetFoundations[2]!,
    ...internetHttp,
    ...internetBoundaries,
    ...internetResources,
    localDirectoryLab,
  ],
  practice: internetPractice,
};
export const designSection = {
  key: "design",
  title: p(
    "Requirements, architecture and deployment",
    "Yêu cầu, kiến trúc và triển khai",
  ),
  introduction: {
    key: "design-introduction",
    title: "Section introduction: Requirements and release",
    titleVi: "Giới thiệu chương: Yêu cầu và phát hành",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Use [Learning Web Design, Chapter 3](${designSources.book}) and the [open planning guide](${designSources.planning}). Define the visitor's task, decide what content can be public, and write a check someone else can repeat. Then separate the browser, service and data responsibilities before testing a local release and restore.\n\nUse the campus directory from the previous chapter or download its original files in the workshop. No hosting account, published service, real identity or personal data is needed.`,
    contentVi: `Dùng [Learning Web Design, chương 3](${designSources.book}) và [hướng dẫn lập kế hoạch miễn phí](${designSources.planning}) (tiếng Anh). Xác định việc người truy cập cần làm, chọn nội dung công khai và viết phép kiểm để người khác lặp lại được. Sau đó phân công việc cho trình duyệt, dịch vụ và kho dữ liệu trước khi thử phát hành và khôi phục cục bộ.\n\nDùng danh mục dịch vụ ở chương trước hoặc tải mã ban đầu tại bài thực hành. Không cần tài khoản hosting, trang đã đưa lên mạng, danh tính thật hay dữ liệu cá nhân.`,
  },
  lessons: [
    designFoundations[0]!,
    designArchitecture[0]!,
    ...designArchitecture.slice(1, 3),
    designFoundations[1]!,
    designArchitecture[3]!,
    designFoundations[2]!,
    ...designRelease,
    designWorkshop,
  ],
  practice: designPractice,
};

export const htmlSection = {
  key: "html",
  title: p("Semantic HTML", "HTML ngữ nghĩa"),
  lessons: htmlFoundations,
};
