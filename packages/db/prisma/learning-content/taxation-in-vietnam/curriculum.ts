import { administration, reconciliation } from "./compliance";
import { excise, vat } from "./consumption";
import { cit, pit } from "./income";
import { opening, theoryLesson, workshop, type Unit } from "./lesson";
import { p, taxCourseId } from "./sources";
import { customs, foundations } from "./trade";
import { vatDepth } from "./vat-depth";
import { customsExam } from "./exam-customs";
import { foundationsExam, pitExam } from "./exam-household";
import {
  administrationExam,
  citExam,
  exciseExam,
  reconciliationExam,
} from "./exam-business";

const previousUnits = [
  foundations,
  customs,
  excise,
  vatDepth,
  cit,
  pit,
  administration,
  reconciliation,
];
export const taxUnits = [
  foundationsExam,
  customsExam,
  exciseExam,
  vatDepth,
  citExam,
  pitExam,
  administrationExam,
  reconciliationExam,
];
export const taxModuleId = (key: string) => `${taxCourseId}-${key}`;
export const taxTitle = p("Taxation in Vietnam", "Thuế tại Việt Nam");
export const taxDescription = p(
  "Build a working understanding of Vietnam's tax system: customs duties, special consumption tax, VAT, corporate and personal income taxes, and tax administration. Use dated cases to check taxable bases, rates, invoices and settlement. Giáo trình Thuế 1 (2023) is the main textbook; bilingual course notes are available for every section.\n\nThe course separates stable concepts from statutory changes. The final workshop reconciles four schedules for a fictional Vietnamese company. Examples reflect the stated periods and assumptions and are not filing advice.",
  "Nắm cách vận hành của hệ thống thuế Việt Nam: thuế xuất nhập khẩu, thuế tiêu thụ đặc biệt, thuế GTGT, thuế TNDN, thuế TNCN và quản lý thuế. Qua tình huống có ngày cụ thể, bạn xác định căn cứ, thuế suất, hóa đơn và số quyết toán. Giáo trình chính là Giáo trình Thuế 1 (2023); mỗi phần có tài liệu do khóa học biên soạn bằng tiếng Việt và tiếng Anh.\n\nKhóa học phân biệt nguyên lý thuế với các thay đổi pháp lý. Bài thực hành cuối đối chiếu bốn bảng thuế của một doanh nghiệp giả định. Ví dụ chỉ áp dụng cho kỳ và giả định đã nêu, không thay cho tư vấn kê khai.",
);

const buildUnit = (unit: Unit) => ({
  id: taxModuleId(unit.key),
  title: unit.title[0],
  titleVi: unit.title[1],
  sessions: [
    {
      id: `${taxModuleId(unit.key)}-overview`,
      type: "LESSON_INTRODUCTION" as const,
      title: "Section roadmap: " + unit.title[0],
      titleVi: "Mở đầu: " + unit.title[1],
      content: opening(unit, 0),
      contentVi: opening(unit, 1),
      estimatedMinutes: 10,
    },
    ...unit.topics.map((item) => ({
      id: `${taxModuleId(unit.key)}-${item.key}`,
      type: "LESSON_TEXT" as const,
      title: item.title[0],
      titleVi: item.title[1],
      content: theoryLesson(unit, item, 0),
      contentVi: theoryLesson(unit, item, 1),
      estimatedMinutes:
        unit === vatDepth || unit === customsExam
          ? 40
          : unit === pitExam ||
              unit === citExam ||
              unit === exciseExam ||
              unit === foundationsExam
            ? 32
            : 23,
    })),
    {
      id: `${taxModuleId(unit.key)}-practice`,
      type: "LESSON_WORKSHOP" as const,
      title: "Practice: " + unit.title[0],
      titleVi: "Thực hành: " + unit.title[1],
      content: workshop(unit, 0),
      contentVi: workshop(unit, 1),
      estimatedMinutes:
        unit === reconciliationExam
          ? 45
          : unit === vatDepth || unit === customsExam || unit === pitExam
            ? 32
            : 27,
    },
  ],
});

export const taxCurriculum = taxUnits.map(buildUnit);
export const legacyVatSessions = buildUnit(vat).sessions;
export const previousTaxCurriculum = previousUnits.map(buildUnit);
