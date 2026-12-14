import {
  customsTopics,
  exciseTopics,
  vatTopics,
} from "./border-consumption-depth";
import { taxCurriculum, taxModuleId, taxUnits } from "./curriculum";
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

const additions: Record<string, readonly Topic[]> = {
  foundations: foundationTopics,
  customs: customsTopics,
  excise: exciseTopics,
  vat: vatTopics,
  cit: citTopics,
  pit: pitTopics,
};

export const hasTaxDepth = (unit: Unit) => Boolean(additions[unit.key]);

export function taxTopicSequence(unit: Unit): readonly Topic[] {
  const extra = additions[unit.key];
  if (!extra)
    return unit === otherTaxUnit
      ? [...unit.topics, propertyTopic]
      : unit.topics;
  if (unit.key === "foundations") return [...extra, ...unit.topics];
  // Introduce scope first; put the second deep dive after the existing calculations.
  return [extra[0]!, ...unit.topics, ...extra.slice(1)];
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

export const expandedTaxCurriculum = taxCurriculum.map((module, index) => {
  const unit = taxUnits[index]!;
  if (!hasTaxDepth(unit)) return module;
  const [intro, ...existing] = module.sessions;
  const practice = existing.pop()!;
  const topics = taxTopicSequence(unit);
  return {
    ...module,
    sessions: [
      {
        ...intro!,
        content: opening(unit, 0, true, false, topics),
        contentVi: opening(unit, 1, true, false, topics),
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
