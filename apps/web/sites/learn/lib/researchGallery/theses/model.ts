import type { LocalText, ResearchField } from "../fields";
import { reviewedNovelty, type Novelty } from "./novelty";

export const thesisRoot = "/use-cases/fintech/theses";
export const thesisRootFor = (field: ResearchField) => `/use-cases/${field}/theses`;
export type Access = "download" | "account" | "assemble" | "restricted";
export const accessLabels: Record<Access, LocalText> = {
  download: ["Download / API", "Tải tệp / API"],
  account: ["Account or license", "Cần tài khoản hoặc giấy phép"],
  assemble: ["Public records to assemble", "Cần tổng hợp hồ sơ công khai"],
  restricted: ["Permission required", "Cần quyền truy cập"],
};
export type Source = { name: string; href: string; access: Access };
export type Paper = readonly [title: string, venue: string, doiOrPublisherUrl: string];
export type ThesisApproach = "unsupervised" | "prediction";
export type Topic = {
  id: number; slug: string; region: string; title: LocalText; question: LocalText;
  sources: readonly Source[]; sample: LocalText; method: string;
  design: LocalText; product: LocalText; paper: Paper; approach?: ThesisApproach;
  backgroundPaper?: Paper;
  evidence?: LocalText;
  novelty: Novelty;
};
export type Group = { slug: string; label: LocalText; topics: readonly Topic[] };

export function topic(id: number, slug: string, region: string, title: LocalText, question: LocalText, sources: readonly Source[], sample: LocalText, method: string, design: LocalText, product: LocalText, paper: Paper, approach?: ThesisApproach): Topic {
  return { id, slug, region, title, question, sources, sample, method, design, product, paper, approach, novelty: reviewedNovelty(id) };
}
export const paperHref = (paper: Paper) => paper[2].startsWith("https://") ? paper[2] : `https://doi.org/${paper[2]}`;
export const topicHref = (topic: Topic, field: ResearchField = "fintech") => `${thesisRootFor(field)}/${topic.slug}`;
const accessPriority: readonly Access[] = ["restricted", "account", "assemble", "download"];
export const topicAccess = (topic: Topic): Access => accessPriority.find((access) => topic.sources.some((source) => source.access === access)) ?? "restricted";
