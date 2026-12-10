import {
  catalogLessons,
  catalogPractice,
  catalogSources,
  catalogWorkshop,
} from "./catalog-data";
import { cssFoundations, cssSources } from "./css-foundations";
import { cssLayout } from "./css-layout";
import { cssPractice, cssWorkshop } from "./css-workshop";
import {
  defensiveLessons,
  defensePractice,
  defenseSources,
  restoreWorkshop,
} from "./defensive-lessons";
import { designFoundations } from "./design-foundations";
import { designArchitecture, designSources } from "./design-architecture";
import { designRelease } from "./design-release";
import { designPractice, designWorkshop } from "./design-workshop";
import {
  asyncPractice,
  asyncSources,
  asyncWorkshop,
  domFoundations,
} from "./dom-async";
import { xmlLessons, xmlSources, xmlWorkshop } from "./dom-xml";
import { htmlFoundations } from "./html-foundations";
import { htmlContent, htmlSources } from "./html-content";
import { htmlControls, htmlPractice, htmlWorkshop } from "./html-workshop";
import { internetBoundaries } from "./internet-boundaries";
import { internetFoundations } from "./internet-foundations";
import { internetHttp } from "./internet-http";
import { internetPractice, localDirectoryLab } from "./internet-lab";
import { internetResources } from "./internet-resources";
import {
  javascriptPractice,
  jsBrowserLessons,
  jsBrowserWorkshop,
} from "./js-browser";
import {
  jsFoundations,
  jsLogicPractice,
  jsLogicWorkshop,
  jsSources,
} from "./js-foundations";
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
  introduction: {
    key: "html-introduction",
    title: "Section introduction: Semantic HTML",
    titleVi: "Giới thiệu chương: HTML ngữ nghĩa",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Follow [Learning Web Design, Chapters 4–10](${htmlSources.book}) from document structure to text, navigation, images, tables, forms, and embedded documents. Use the linked open references in each lesson. In the local workshop, check the directory with a keyboard before changing its table and adding a field to its form. The form uses fictional values and does not store a booking.`,
    contentVi: `Đọc theo trình tự [Learning Web Design, chương 4–10](${htmlSources.book}) (tiếng Anh), từ cấu trúc tài liệu đến văn bản, điều hướng, hình ảnh, bảng, biểu mẫu và tài liệu nhúng. Mỗi bài có liên kết đọc thêm miễn phí. Trong bài thực hành cục bộ, dùng bàn phím kiểm tra danh mục trước khi thêm một hàng vào bảng và một ô vào biểu mẫu. Biểu mẫu chỉ dùng dữ liệu giả định, không lưu lịch hẹn.`,
  },
  lessons: [...htmlFoundations, ...htmlContent, ...htmlControls, htmlWorkshop],
  practice: htmlPractice,
};

export const cssSection = {
  key: "css",
  title: p("CSS and responsive layout", "CSS và bố cục đáp ứng"),
  introduction: {
    key: "css-introduction",
    title: "Section introduction: CSS and responsive layout",
    titleVi: "Giới thiệu chương: CSS và bố cục đáp ứng",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Follow [Learning Web Design, Chapters 11–21](${cssSources.book}): rules, readable text, the box model, flow, Flexbox, Grid, responsive design, and optional motion and utilities. Reuse the local HTML directory without changing its core structure. Test the layout at the exact media-query boundary and verify that keyboard use still works.`,
    contentVi: `Đọc theo trình tự [Learning Web Design, chương 11–21](${cssSources.book}) (tiếng Anh): quy tắc CSS, chữ dễ đọc, mô hình hộp, luồng bố cục, Flexbox, Grid, thiết kế đáp ứng, chuyển động tùy chọn và lớp tiện ích. Dùng lại danh mục HTML cục bộ và giữ nguyên cấu trúc chính. Thử ngay tại ngưỡng media query và kiểm bàn phím vẫn dùng được.`,
  },
  lessons: [...cssFoundations, ...cssLayout, cssWorkshop],
  practice: cssPractice,
};

export const javascriptSection = {
  key: "javascript",
  title: p(
    "JavaScript logic and browser behavior",
    "Logic JavaScript và hành vi trên trình duyệt",
  ),
  introduction: {
    key: "javascript-introduction",
    title: "Section introduction: JavaScript",
    titleVi: "Giới thiệu chương: JavaScript",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Follow [Learning Web Design, Chapters 22–25](${jsSources.book}). Run and edit the directory's opening-hours rule in Node.js first. Then connect the same rule to the local form with a browser module, check the original HTML fallback, and compare a direct legacy handler with its native equivalent.`,
    contentVi: `Học theo [Learning Web Design, chương 22–25](${jsSources.book}) (tiếng Anh). Trước hết, chạy và sửa quy tắc giờ mở cửa bằng Node.js. Sau đó nối cùng quy tắc vào biểu mẫu cục bộ bằng mô-đun trình duyệt, kiểm đường dùng HTML gốc rồi đối chiếu bộ xử lý cũ với cách làm chuẩn.`,
  },
  lessons: [
    ...jsFoundations,
    jsLogicWorkshop,
    ...jsBrowserLessons,
    jsBrowserWorkshop,
  ],
  logicPractice: jsLogicPractice,
  practice: javascriptPractice,
};

export const domAsyncSection = {
  key: "dom-async",
  title: p("DOM and asynchronous requests", "DOM và yêu cầu bất đồng bộ"),
  introduction: {
    key: "dom-async-introduction",
    title: "Section introduction: DOM and asynchronous requests",
    titleVi: "Giới thiệu chương: DOM và yêu cầu bất đồng bộ",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Extend the directory with a notice list. Use [Learning Web Design](${xmlSources.book}), Chapter 24 for DOM elements and the SVG/XML chapter for document structure. The [MDN Fetch guide](${asyncSources.fetch}) covers asynchronous responses. Compare original JSON and XML fixtures and distinguish success, empty and error without a remote service.`,
    contentVi: `Thêm danh sách thông báo vào danh mục. Dùng [Learning Web Design](${xmlSources.book}) (tiếng Anh), chương 24 để học phần tử DOM và chương SVG/XML để học cấu trúc tài liệu. [Hướng dẫn Fetch của MDN](${asyncSources.fetch}) (tiếng Anh) giải thích phản hồi bất đồng bộ. So sánh tệp JSON và XML gốc, phân biệt thành công, rỗng và lỗi mà không dùng dịch vụ từ xa.`,
  },
  lessons: [...domFoundations, asyncWorkshop, ...xmlLessons, xmlWorkshop],
  practice: asyncPractice,
};

export const jsonMigrationSection = {
  key: "json-migration",
  title: p(
    "JSON contracts and legacy migration",
    "Cấu trúc JSON và chuyển đổi mã cũ",
  ),
  introduction: {
    key: "json-migration-introduction",
    title: "Section introduction: JSON contracts and legacy migration",
    titleVi: "Giới thiệu chương: cấu trúc JSON và chuyển đổi mã cũ",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Use the [JSON specification](${catalogSources.json}) alongside the textbook's JavaScript frameworks chapter. Read the historic AngularJS example, define the behavior worth retaining, and test a versioned replacement in Node.js. No legacy runtime is required.`,
    contentVi: `Dùng [chuẩn JSON](${catalogSources.json}) (tiếng Anh) cùng chương framework JavaScript của giáo trình. Đọc ví dụ AngularJS cũ, xác định hành vi cần giữ và kiểm cách thay thế hỗ trợ hai phiên bản bằng Node.js. Không cần cài môi trường cũ.`,
  },
  lessons: [...catalogLessons, catalogWorkshop],
  practice: catalogPractice,
};

export const defenseSection = {
  key: "defense",
  title: p(
    "Site administration and defensive security",
    "Quản trị trang và bảo mật phòng thủ",
  ),
  introduction: {
    key: "defense-introduction",
    title: "Section introduction: Site administration and defensive security",
    titleVi: "Giới thiệu chương: quản trị trang và bảo mật phòng thủ",
    type: "LESSON_INTRODUCTION" as const,
    estimatedMinutes: 5,
    content: `Build on the same fictional directory. Use [OWASP's authorization guidance](${defenseSources.access}) and the [NIST incident-response profile](${defenseSources.recovery}) to review roles, output contexts, updates, audit evidence and recovery. Run a local checker against a separate practice copy before writing a release handoff. No remote host or real account is needed.`,
    contentVi: `Tiếp tục với danh mục giả lập. Dùng [hướng dẫn phân quyền của OWASP](${defenseSources.access}) và [tài liệu ứng phó của NIST](${defenseSources.recovery}) (tiếng Anh) để rà vai trò, ngữ cảnh đầu ra, cập nhật, nhật ký và phục hồi. Chạy công cụ trên bản thực hành riêng rồi viết bàn giao phát hành. Không cần máy chủ từ xa hay tài khoản thật.`,
  },
  lessons: [...defensiveLessons, restoreWorkshop],
  practice: defensePractice,
};
