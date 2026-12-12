import { businessTopics } from "./business";
import { economicsTopics } from "./economics";
import { type ResearchField, researchFields } from "./fields";
import { financeTopics } from "./finance";
import { fintechTopics } from "./fintech";
import type { ResearchTopic, Topic } from "./model";

const withField = (
  field: ResearchField,
  topics: readonly Topic[],
): ResearchTopic[] => topics.map((topic) => ({ ...topic, field }));

export const researchTopics = [
  ...withField("finance-banking", financeTopics),
  ...withField("fintech", fintechTopics),
  ...withField("business", businessTopics),
  ...withField("economics", economicsTopics),
];

export const researchFieldHref = (field: ResearchField) =>
  `/use-cases/${field}`;
export const researchTopicHref = (
  topic: Pick<ResearchTopic, "field" | "slug">,
) => `${researchFieldHref(topic.field)}/${topic.slug}`;

export function getResearchTopic(field: ResearchField, slug: string) {
  return researchTopics.find(
    (topic) => topic.field === field && topic.slug === slug,
  );
}

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .trim();

export function searchResearchTopics(
  field: ResearchField | undefined,
  query: string,
) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return researchTopics.filter((topic) => {
    if (field && field !== topic.field) return false;
    if (!terms.length) return true;
    const text = normalize(
      [
        ...topic.title,
        ...topic.idea,
        ...topic.subfield,
        ...topic.question,
        ...researchFields[topic.field].title,
        ...topic.papers.flatMap((paper) => [
          paper.title,
          paper.authors,
          paper.journal,
        ]),
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  });
}
