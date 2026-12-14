import {
  customsTopics,
  exciseTopics,
  vatTopics,
} from "./border-consumption-depth";
import { taxCurriculum, taxModuleId, taxUnits } from "./curriculum";
import { customsLabTopics } from "./customs-lab";
import { customsReliefTopics } from "./customs-lab-relief";
import { exciseLabTopics } from "./excise-lab";
import { exciseReliefTopics } from "./excise-lab-relief";
import { foundationTopics } from "./foundation-depth";
import { citTopics, pitTopics } from "./income-depth";
import {
  opening,
  theoryLesson,
  workshop,
  type Topic,
  type Unit,
} from "./lesson";
import { otherTaxUnit, propertyTopic } from "./other-tax-depth";
import { p } from "./sources";
import { vatLabTopics } from "./vat-lab";
import { vatRefundTopics } from "./vat-lab-refunds";
import { citLabTopics } from "./cit-lab";
import { citApplicationTopics } from "./cit-lab-application";
import { pitLabTopics } from "./pit-lab";
import { pitApplicationTopics } from "./pit-lab-application";
import { calculationWorkshops } from "./calculation-workshops";

const additions: Record<string, readonly Topic[]> = {
  foundations: foundationTopics,
  customs: customsTopics,
  excise: exciseTopics,
  vat: vatTopics,
  cit: citTopics,
  pit: pitTopics,
};

export const hasTaxDepth = (unit: Unit) => Boolean(additions[unit.key]);

const clinics = {
  customs: {
    topics: [...customsLabTopics, ...customsReliefTopics],
    guidance: p(
      "Work through the six clinic sessions in order: identify the contract's delivery point, reconstruct value, justify origin, track exempt stock, choose a recovery route, then reconcile a shipment in the capstone. Download the notes below for the same cases in one file. The clinic is part of the recommended sequence and does not change completion requirements.",
      "Học sáu buổi thực hành theo thứ tự: xác định điểm giao theo hợp đồng, lập bảng trị giá, chứng minh xuất xứ, theo dõi hàng miễn thuế, chọn cách xử lý thuế đã nộp, rồi đối chiếu một lô hàng trong bài tổng hợp. Tải tài liệu bên dưới để đọc toàn bộ tình huống trong một tệp. Đây là trình tự học đề xuất, không thay đổi điều kiện hoàn thành khóa.",
    ),
  },
  excise: {
    topics: [...exciseLabTopics, ...exciseReliefTopics],
    guidance: p(
      "Work through the six excise clinic sessions in order: classify goods and services and check the dated rate, reverse a domestic price, build the import and resale assessments, then distinguish input deductions from refunds. The capstone reconciles two product lines and keeps output VAT separate. Download the notes below for the same cases in one file. These sessions do not change the course completion requirements.",
      "Học sáu buổi thực hành TTĐB theo thứ tự: phân loại hàng hóa, dịch vụ và tra mức có hiệu lực; tách thuế khỏi giá nội địa; tính thuế ở khâu nhập và bán lại; rồi phân biệt khấu trừ nguyên liệu với hoàn thuế. Bài tổng hợp đối chiếu hai dòng sản phẩm và tính riêng GTGT đầu ra. Tải tài liệu bên dưới để đọc cả sáu tình huống trong một tệp. Các buổi này không thay đổi điều kiện hoàn thành khóa.",
    ),
  },
  vat: {
    topics: [...vatLabTopics, ...vatRefundTopics],
    guidance: p(
      "Work through six sessions in order: classify the sale, trace the e-invoice, validate input VAT, test export refunds, compare the investment and 5% routes, then close a mixed return. Use the original notes below for the cases and legal references, all dated to the rules in effect for the transaction. These sessions do not change completion requirements.",
      "Học sáu buổi theo thứ tự: phân loại giao dịch bán ra, đối chiếu hóa đơn điện tử, kiểm tra thuế đầu vào, tính số hoàn xuất khẩu, phân biệt diện đầu tư với diện 5%, rồi khóa sổ tờ khai có nhiều loại doanh thu. Tải tài liệu bên dưới để xem toàn bộ tình huống và tra điều khoản áp dụng theo ngày giao dịch. Các buổi này không thay đổi điều kiện hoàn thành khóa.",
    ),
  },
  cit: {
    topics: [...citLabTopics, ...citApplicationTopics],
    guidance: p(
      "Use the six advanced lessons to build the tax-income bridge, test expenses, compare the rate and revenue tests, trace both incentive timelines, close the loss register and calculate the final settlement. The original notes below collect the worked cases and legal references. These lessons do not change completion requirements.",
      "Sáu buổi chuyên sâu hướng dẫn lập bảng điều chỉnh lợi nhuận, kiểm tra chi phí được trừ, phân biệt các ngưỡng doanh thu, xác định hai thời hạn ưu đãi, theo dõi chuyển lỗ và tính số còn nộp khi quyết toán. Tài liệu bên dưới tổng hợp tình huống và điều khoản đối chiếu. Các buổi này không thay đổi điều kiện hoàn thành khóa.",
    ),
  },
  pit: {
    topics: [...pitLabTopics, ...pitApplicationTopics],
    guidance: p(
      "Work through residence and income scope, the wage deduction ledger, withholding and filing, investment and transfer taxes, and business and rental income. Finish with the multi-source settlement. The notes below collect the worked cases and the legal provisions that govern them. These lessons do not change course completion requirements.",
      "Học lần lượt về cư trú và phạm vi thu nhập, giảm trừ trên lương, khấu trừ và quyết toán, thuế đầu tư và chuyển nhượng, rồi thuế kinh doanh và cho thuê. Kết thúc bằng bài đối chiếu nhiều nguồn thu. Tài liệu bên dưới tổng hợp tình huống và điều khoản áp dụng. Các buổi này không thay đổi điều kiện hoàn thành khóa.",
    ),
  },
};
type ClinicKey = keyof typeof clinics;
const currentClinics: readonly ClinicKey[] = [
  "customs",
  "excise",
  "vat",
  "cit",
  "pit",
];
const clinicFor = (unit: Unit, enabled: readonly ClinicKey[]) =>
  enabled.find((key) => key === unit.key);

export const exciseCitation = (content: string) =>
  content
    .replaceAll("Article 4 of Decree 360", "Article 5 of Decree 360")
    .replaceAll(
      "Điều 4 Nghị định 360. Xác định giá",
      "Điều 5 Nghị định 360. Xác định giá",
    )
    .replaceAll("Art. 4(1)(d) and Art. 8", "Art. 5(1)(d) and Art. 8")
    .replaceAll("điểm d khoản 1 Điều 4 và", "điểm d khoản 1 Điều 5 và");

export function taxRoadmap(
  unit: Unit,
  enabled = currentClinics,
  withCalculations = true,
): Unit {
  const key = clinicFor(unit, enabled);
  if (!key) return unit;
  const calculation =
    withCalculations && calculationWorkshops[key]
      ? p(
          "\n\nThe calculation workshop adds two worked examples and three practice problems with separate solutions.",
          "\n\nBuổi luyện tính có hai ví dụ đã giải và ba bài tự luyện; mỗi bài có phần lời giải riêng để đối chiếu.",
        )
      : p("", "");
  return {
    ...unit,
    map: p(
      unit.map[0] + "\n\n" + clinics[key].guidance[0] + calculation[0],
      unit.map[1] + "\n\n" + clinics[key].guidance[1] + calculation[1],
    ),
  };
}

export function taxTopicSequence(
  unit: Unit,
  enabled = currentClinics,
  withCalculations = true,
): readonly Topic[] {
  const extra = additions[unit.key];
  if (!extra)
    return unit === otherTaxUnit
      ? [...unit.topics, propertyTopic]
      : unit.topics;
  if (unit.key === "foundations") return [...extra, ...unit.topics];
  // Introduce scope first; put the second deep dive after the existing calculations.
  const key = clinicFor(unit, enabled);
  const calculation =
    key && withCalculations ? calculationWorkshops[key] : undefined;
  return [
    extra[0]!,
    ...unit.topics,
    ...extra.slice(1),
    ...(key ? clinics[key].topics : []),
    ...(calculation ? [calculation] : []),
  ];
}

const lesson = (unit: Unit, topic: Topic) => ({
  id: `${taxModuleId(unit.key)}-${topic.key}`,
  type: "LESSON_EXPLORATION" as const,
  title: topic.title[0],
  titleVi: topic.title[1],
  content: theoryLesson(unit, topic, 0),
  contentVi: theoryLesson(unit, topic, 1),
  estimatedMinutes: unit.key === "foundations" ? 20 : 25,
});

const expand = (enabled: readonly ClinicKey[], withCalculations = false) =>
  taxCurriculum.map((module, index) => {
    const unit = taxUnits[index]!;
    if (!hasTaxDepth(unit)) return module;
    const [intro, ...existing] = module.sessions;
    const practice = existing.pop()!;
    const topics = taxTopicSequence(unit, enabled, withCalculations);
    const roadmap = taxRoadmap(unit, enabled, withCalculations);
    const corrected =
      enabled.includes("excise") && unit.key === "excise"
        ? (session: typeof intro) =>
            session && {
              ...session,
              content: exciseCitation(session.content),
              contentVi: exciseCitation(session.contentVi),
            }
        : (session: typeof intro) => session;
    return {
      ...module,
      sessions: [
        {
          ...intro!,
          content: opening(roadmap, 0, true, false, topics),
          contentVi: opening(roadmap, 1, true, false, topics),
        },
        ...topics.map(
          (topic) =>
            corrected(
              existing.find(({ id }) => id === `${module.id}-${topic.key}`),
            ) ?? lesson(unit, topic),
        ),
        corrected(practice)!,
      ],
    };
  });
export const expandedTaxCurriculum = expand(currentClinics, true);
export const pitClinicCurriculum = expand(currentClinics);
export const citClinicCurriculum = expand(["customs", "excise", "vat", "cit"]);
export const vatClinicCurriculum = expand(["customs", "excise", "vat"]);
export const exciseClinicCurriculum = expand(["customs", "excise"]);
export const customsClinicCurriculum = expand(["customs"]);
export const previousDepthCurriculum = expand([]);

const otherUnitTopics = taxTopicSequence(otherTaxUnit);
export const otherTaxModule = {
  id: taxModuleId(otherTaxUnit.key),
  title: otherTaxUnit.title[0],
  titleVi: otherTaxUnit.title[1],
  sessions: [
    {
      id: `${taxModuleId(otherTaxUnit.key)}-overview`,
      type: "LESSON_EXPLORATION" as const,
      title: "Section roadmap: Environmental, resource and land-use taxes",
      titleVi: "Mở đầu phần thuế bảo vệ môi trường, tài nguyên và sử dụng đất",
      content: opening(otherTaxUnit, 0, true, true, otherUnitTopics),
      contentVi: opening(otherTaxUnit, 1, true, true, otherUnitTopics),
      estimatedMinutes: 10,
    },
    ...otherUnitTopics.map((topic) => lesson(otherTaxUnit, topic)),
    {
      id: `${taxModuleId(otherTaxUnit.key)}-practice`,
      type: "LESSON_EXPLORATION" as const,
      title: "Practice: Three separate tax events",
      titleVi: "Thực hành: Ba sự kiện chịu thuế khác nhau",
      content: workshop(otherTaxUnit, 0),
      contentVi: workshop(otherTaxUnit, 1),
      estimatedMinutes: 15,
    },
  ],
};
