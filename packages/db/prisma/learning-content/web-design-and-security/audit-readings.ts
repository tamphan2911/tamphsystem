import { p } from "./model";

const mdn = "https://developer.mozilla.org/en-US/docs/";
const excerpt = (unit: string, path: string, en: string, vi: string) => ({
  href: `/course-materials/further-reading/web-mdn-reference-${unit}.pdf`,
  source: mdn + path,
  label: p(en, vi),
});

export const webAuditReadings = {
  internet: excerpt("internet", "Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work#domain_names", "MDN: Domain names and addresses", "MDN: Tên miền và địa chỉ"),
  design: excerpt("design", "Learn_web_development/Getting_started/Your_first_website/Publishing_your_website#what_are_the_options", "MDN: Publishing options", "MDN: Các cách công bố website"),
  html: excerpt("html", "Learn_web_development/Core/Structuring_content/Structuring_documents#html_for_structuring_content", "MDN: Semantic document structure", "MDN: Cấu trúc tài liệu HTML có ngữ nghĩa"),
  css: excerpt("css", "Learn_web_development/Core/CSS_layout/Responsive_Design#introducing_responsive_web_design", "MDN: Responsive web design", "MDN: Thiết kế web thích ứng"),
  javascript: excerpt("javascript", "Learn_web_development/Core/Scripting/Functions#function_arguments_and_parameters", "MDN: Function parameters and arguments", "MDN: Tham số và đối số của hàm"),
  "dom-async": excerpt("dom-async", "Web/API/Fetch_API/Using_Fetch#checking_response_status", "MDN: Check an HTTP response status", "MDN: Kiểm tra mã trạng thái phản hồi HTTP"),
  "json-migration": excerpt("json-migration", "Learn_web_development/Core/Scripting/JSON#json_syntax_restrictions", "MDN: JSON syntax and restrictions", "MDN: Cú pháp và giới hạn của JSON"),
  defense: excerpt("defense", "Web/HTTP/Guides/CSP#csp_overview", "MDN: Content Security Policy overview", "MDN: Tổng quan về chính sách bảo mật nội dung"),
};
