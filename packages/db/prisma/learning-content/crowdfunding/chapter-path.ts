import {
  lessonRows,
  textbookMap,
  type Concept,
  type Passage,
  type ReviewItem,
  type TextbookSection,
} from "../textbook-path/model";
import { crowdCourseId, t } from "./model";

type Text = ReturnType<typeof t>;
type Topic = Omit<Concept, "after">;
type Unit = {
  key: string;
  title: Text;
  existingFoundation: string;
  map: Text;
  concepts: readonly Topic[];
  review: readonly ReviewItem[];
  followUp: Text;
};

export const chapter = (n: number, heading: string): Passage => [
  `Ch. ${n}: ${heading}`,
  `https://link.springer.com/chapter/10.1007/978-3-030-46309-0_${n}`,
];

export function topic(
  key: string,
  title: Text,
  passage: Passage,
  focus: Text,
  definition: Text,
  mechanism: Text,
  limits: Text,
): Topic {
  return {
    key,
    title,
    passage,
    focus,
    theory: [
      [t("Definition and scope", "Khái niệm và phạm vi"), definition],
      [t("How it works", "Cơ chế hoạt động"), mechanism],
      [t("Trade-offs and limits", "Đánh đổi và giới hạn"), limits],
    ],
  };
}

export function crowdChapter(unit: Unit) {
  const { key, concepts, review } = unit;
  const moduleId = `${crowdCourseId}-${key}`;
  const section: TextbookSection = {
    moduleId,
    introKey: "introduction",
    coreKeys: [unit.existingFoundation],
    bookRange: t(
      "Shneor, Zhao and Flåten (eds.), *Advances in Crowdfunding* (2020).",
      "Shneor, Zhao và Flåten (chủ biên), *Advances in Crowdfunding* (2020).",
    ),
    map: unit.map,
    concepts: concepts.map((data) => ({ ...data, after: "introduction" })),
    review,
    reviewLinks: [
      ...new Map(concepts.map(({ passage }) => [passage[1], passage])).values(),
    ],
    practiceSource: unit.followUp,
  };
  return {
    ...unit,
    moduleId,
    section,
    rows: lessonRows(section),
    introduction: {
      title: unit.title[0],
      titleVi: unit.title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
    },
  };
}
