import {
  customsTopics,
  exciseTopics,
  vatTopics,
} from "./border-consumption-depth";
import { taxCurriculum, taxModuleId, taxUnits } from "./curriculum";
import { customsLabTopics } from "./customs-lab";
import { customsReliefTopics } from "./customs-lab-relief";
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

const additions: Record<string, readonly Topic[]> = {
  foundations: foundationTopics,
  customs: customsTopics,
  excise: exciseTopics,
  vat: vatTopics,
  cit: citTopics,
  pit: pitTopics,
};

export const hasTaxDepth = (unit: Unit) => Boolean(additions[unit.key]);

export function taxRoadmap(unit: Unit, customsClinic = true): Unit {
  if (unit.key !== "customs" || !customsClinic) return unit;
  return {
    ...unit,
    map: p(
      unit.map[0] +
        "\n\n" +
        "Work through the six clinic sessions in order: identify the contract's delivery point, reconstruct value, justify origin, track exempt stock, choose a recovery route, then reconcile a shipment in the capstone. Download the notes below for the same cases in one file. The clinic is part of the recommended sequence and does not change completion requirements.",
      unit.map[1] +
        "\n\n" +
        "Học sáu buổi thực hành theo thứ tự: xác định điểm giao theo hợp đồng, lập bảng trị giá, chứng minh xuất xứ, theo dõi hàng miễn thuế, chọn cách xử lý thuế đã nộp, rồi đối chiếu một lô hàng trong bài tổng hợp. Tải tài liệu bên dưới để đọc toàn bộ tình huống trong một tệp. Đây là trình tự học đề xuất, không thay đổi điều kiện hoàn thành khóa.",
    ),
  };
}

export function taxTopicSequence(
  unit: Unit,
  customsClinic = true,
): readonly Topic[] {
  const extra = additions[unit.key];
  if (!extra)
    return unit === otherTaxUnit
      ? [...unit.topics, propertyTopic]
      : unit.topics;
  if (unit.key === "foundations") return [...extra, ...unit.topics];
  // Introduce scope first; put the second deep dive after the existing calculations.
  return [
    extra[0]!,
    ...unit.topics,
    ...extra.slice(1),
    ...(unit.key === "customs" && customsClinic
      ? [...customsLabTopics, ...customsReliefTopics]
      : []),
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

const expand = (customsClinic: boolean) =>
  taxCurriculum.map((module, index) => {
    const unit = taxUnits[index]!;
    if (!hasTaxDepth(unit)) return module;
    const [intro, ...existing] = module.sessions;
    const practice = existing.pop()!;
    const topics = taxTopicSequence(unit, customsClinic);
    const roadmap = taxRoadmap(unit, customsClinic);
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
            existing.find(({ id }) => id === `${module.id}-${topic.key}`) ??
            lesson(unit, topic),
        ),
        practice,
      ],
    };
  });
export const expandedTaxCurriculum = expand(true);
export const previousDepthCurriculum = expand(false);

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
