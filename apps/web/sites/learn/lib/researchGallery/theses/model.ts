import type { LocalText } from "../fields";

export const thesisRoot = "/use-cases/fintech/theses";
export type Access = "download" | "account" | "assemble";
export type Source = { name: string; href: string; access: Access };
export type Paper = readonly [title: string, venue: string, doiOrPublisherUrl: string];
export type ThesisApproach = "unsupervised" | "prediction";
export type Topic = {
  id: number; slug: string; region: string; title: LocalText; question: LocalText;
  sources: readonly Source[]; sample: LocalText; method: string;
  design: LocalText; product: LocalText; paper: Paper; approach?: ThesisApproach;
};
export type Group = { slug: string; label: LocalText; topics: readonly Topic[] };

export function topic(id: number, slug: string, region: string, title: LocalText, question: LocalText, sources: readonly Source[], sample: LocalText, method: string, design: LocalText, product: LocalText, paper: Paper, approach?: ThesisApproach): Topic {
  return { id, slug, region, title, question, sources, sample, method, design, product, paper, approach };
}
export const paperHref = (paper: Paper) => paper[2].startsWith("https://") ? paper[2] : `https://doi.org/${paper[2]}`;
export const topicHref = (topic: Topic) => `${thesisRoot}/${topic.slug}`;
