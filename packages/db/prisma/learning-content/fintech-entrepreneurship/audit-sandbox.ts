import { independentPractice } from "../reading-structure";
import { sandboxText } from "./audit-readings";
import { t } from "./model";

export function fintechSandboxStudy(lang: 0 | 1) {
  const source = t("Official State Bank consolidated text 119/VBHN-NHNN (Vietnamese PDF)", "Văn bản hợp nhất 119/VBHN-NHNN của Ngân hàng Nhà nước (PDF tiếng Việt)")[lang];
  const practice = independentPractice([
    t("Assume Sổ Quầy holds a participation certificate for a domestic test of credit scoring. Can the team use that certificate to add peer-to-peer loan matching or include a merchant abroad? Would a later completion certificate establish compliance with separate business conditions? Cite the provisions and propose one operational control.", "Giả sử Sổ Quầy được cấp giấy chứng nhận tham gia để thử giải pháp chấm điểm tín dụng trong nước. Nhóm có thể dùng giấy này để bổ sung tính năng kết nối cho vay ngang hàng hoặc đưa một cửa hàng ở nước ngoài vào đợt thử không? Nếu sau này được cấp giấy chứng nhận hoàn thành, giấy đó có chứng minh đã đáp ứng điều kiện kinh doanh riêng không? Dẫn điều khoản và đề xuất một biện pháp vận hành."),
    t("No. Article 1(2) lists credit scoring and P2P lending separately; Article 6(3) limits the test to what the participation certificate specifies, and Article 6(2) excludes cross-border testing. Articles 5(2) and 21(3) distinguish participation and completion certificates from proof of business eligibility. An operational control is to block out-of-scope features and onboarding by default, maintain a record of exceptions, and require a new scope decision rather than letting staff override it.", "Không. Khoản 2 Điều 1 liệt kê riêng chấm điểm tín dụng và cho vay ngang hàng. Khoản 3 Điều 6 giới hạn hoạt động thử nghiệm trong phạm vi ghi trên giấy chứng nhận tham gia; khoản 2 Điều 6 không cho thử nghiệm xuyên biên giới. Khoản 2 Điều 5 và khoản 3 Điều 21 phân biệt việc tham gia hoặc hoàn thành thử nghiệm với việc đáp ứng điều kiện đầu tư kinh doanh. Về vận hành, có thể mặc định khóa tính năng và chặn tiếp nhận khách ngoài phạm vi, ghi lại các ngoại lệ và yêu cầu quyết định điều chỉnh phạm vi thay vì để nhân viên tự mở khóa."),
  ], lang);
  return [
    t("## Vietnam's banking sandbox: classify the activity first", "## Cơ chế thử nghiệm trong lĩnh vực ngân hàng ở Việt Nam: xác định hoạt động trước")[lang],
    `[${source}](${sandboxText}). ` + t("Rule check: 15 December 2026. Decree 94/2025/NĐ-CP, as amended by Decree 382/2026/NĐ-CP effective 6 October 2026. This is a reading exercise, not legal advice or a statement that a particular business may launch.", "Đối chiếu ngày 15/12/2026. Nghị định 94/2025/NĐ-CP được sửa đổi, bổ sung bởi Nghị định 382/2026/NĐ-CP, có hiệu lực từ ngày 06/10/2026. Đây là bài tập đọc văn bản, không phải ý kiến pháp lý hay kết luận rằng một doanh nghiệp cụ thể được phép triển khai.")[lang],
    lang ? [
      "| Câu hỏi cần trả lời | Điều khoản và cách áp dụng |", "| --- | --- |",
      `| Giải pháp thuộc nhóm nào? | [Khoản 2 Điều 1](${sandboxText}#page=2) liệt kê chấm điểm tín dụng, chia sẻ dữ liệu qua API mở và cho vay ngang hàng. Một công cụ chỉ ghi sổ doanh thu không tự trở thành một trong ba giải pháp này. |`,
      `| Nếu được tham gia, thử ở đâu và thử nội dung gì? | [Khoản 2 và 3 Điều 6](${sandboxText}#page=3) giới hạn trong lãnh thổ Việt Nam và theo phạm vi ghi trong giấy chứng nhận. Phân loại đúng chỉ là bước đầu, không phải quyết định cho tham gia. |`,
      `| Giấy chứng nhận có thay cho điều kiện kinh doanh không? | [Khoản 2 Điều 5](${sandboxText}#page=3) và [khoản 3 Điều 21](${sandboxText}#page=22) yêu cầu phân biệt kết quả thử nghiệm với việc đáp ứng điều kiện đầu tư kinh doanh. |`,
    ].join("\n") : [
      "| Question | Provision and implication |", "| --- | --- |",
      `| Which activity is proposed? | [Article 1(2)](${sandboxText}#page=2) lists credit scoring, data sharing through open APIs, and peer-to-peer lending. Receipt recordkeeping by itself is not one of those three activities. |`,
      `| If admitted, what may be tested and where? | [Article 6(2) and (3)](${sandboxText}#page=3) restrict testing to Vietnam and to the scope on the certificate. Classifying an activity is not a decision to admit the provider. |`,
      `| Does a certificate establish business eligibility? | [Article 5(2)](${sandboxText}#page=3) and [Article 21(3)](${sandboxText}#page=22) distinguish sandbox participation and completion from compliance with separate investment and business conditions. |`,
    ].join("\n"),
    practice,
  ].join("\n\n");
}
