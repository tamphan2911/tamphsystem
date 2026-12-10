import { evidenceLessons } from "./profession-evidence";
import { professionFoundations } from "./profession-foundations";
import { stakeholderLessons } from "./profession-stakeholders";
import { professionDecisions } from "./profession-decisions";
import { professionBenefits } from "./profession-benefits";
import { baIntroduction, t } from "./model";

export const businessProfession = {
  key: "profession",
  title: t(
    "Needs, stakeholders and decisions",
    "Nhu cầu, các bên liên quan và quyết định",
  ),
  lessons: [
    baIntroduction(
      t(
        "What problem should River Campus solve?",
        "Cơ sở River nên giải quyết vấn đề nào?",
      ),
      [
        t(
          "Define business analysis; separate the analyst's role from decision authority.",
          "Hiểu phân tích nghiệp vụ và phân biệt vai trò người phân tích với quyền quyết định.",
        ),
        t(
          "Distinguish needs, requirements, and designs; classify requirement types.",
          "Phân biệt nhu cầu, yêu cầu và thiết kế; nhận diện các loại yêu cầu.",
        ),
        t(
          "Find who is affected, compare accounts, and record who is accountable.",
          "Tìm người chịu ảnh hưởng, đối chiếu lời kể và ghi ai chịu trách nhiệm cuối.",
        ),
        t(
          "Separate observations from assumptions; specify a baseline and a guardrail.",
          "Tách quan sát khỏi giả định; chọn mức ban đầu và chỉ số bảo vệ.",
        ),
        t(
          "Reconcile synthetic receipt data, then write a decision brief.",
          "Đối chiếu dữ liệu tiếp nhận giả định rồi viết đề xuất để xin quyết định.",
        ),
      ],
      t(
        "River Campus receives reimbursement claims at a counter and by email. Staff disagree about why claimants keep asking for status. A software proposal arrives before anyone has checked the handoff. All names and data in the course are fictional.",
        "Cơ sở River nhận hồ sơ hoàn tiền tại quầy và qua email. Nhân viên có ý kiến khác nhau về lý do người nộp liên tục hỏi trạng thái. Có đề xuất mua phần mềm khi chưa ai kiểm tra kỹ bước bàn giao. Tên gọi và dữ liệu trong khóa đều giả định.",
      ),
      t(
        "Write a need without prescribing the design, identify who can decide and who has firsthand evidence, and use the pilot data to defend or revise your recommendation. A spreadsheet is enough; no coding is required.",
        "Viết nhu cầu mà chưa chỉ định cách làm, xác định ai có quyền quyết và ai có bằng chứng trực tiếp, rồi dùng số liệu thử nghiệm để bảo vệ hoặc sửa đề xuất. Chỉ cần bảng tính, không cần lập trình.",
      ),
    ),
    ...professionFoundations,
    ...stakeholderLessons,
    ...professionDecisions.slice(0, 1),
    ...evidenceLessons,
    ...professionDecisions.slice(1),
    ...professionBenefits,
  ],
} as const;
