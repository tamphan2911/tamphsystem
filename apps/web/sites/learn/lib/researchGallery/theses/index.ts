import { vietnamGroups } from "./vietnam-studies";
import { commerceGroup,businessGroup,economicGroup } from "./regional-studies";
import { financeGroups } from "./finance-studies";
import { businessApps } from "./business-apps";
import { credit } from "./credit";
import { digitalAssets } from "./digital-assets";
import { markets } from "./markets";
import { payments } from "./payments";
import { reporting } from "./reporting";
import { vietnam } from "./vietnam";
import { listedFirms } from "./listed-firms";
import { marketSeries } from "./market-series";
import { countryFinance } from "./country-finance";
import { bi, type ResearchField } from "../fields";
import { accessLabels, topicAccess, type Access, type Group } from "./model";
import { fintechExpansion, majorExpansion } from "./expansion";
import { noveltyLevels, type NoveltyLevel } from "./novelty";
import { studyFrame } from "./fintech-scope";
import { primaryStudies } from "./primary-studies";

const legacyFintech = [credit, reporting, markets, digitalAssets, listedFirms, marketSeries, countryFinance];
const businessTrade: Group = { ...vietnam, label: bi("Trade and business planning", "Thương mại và kế hoạch kinh doanh"), topics: vietnam.topics.filter(({ id }) => [44, 45, 47, 50].includes(id)) };
const economicDevelopment: Group = { ...vietnam, slug: "economic-development", label: bi("Prices and development", "Giá cả và phát triển"), topics: vietnam.topics.filter(({ id }) => [46, 48, 49].includes(id)) };
const extend = (legacy: readonly Group[], extra: readonly Group[]): Group[] => [
  ...legacy.map((group) => ({ ...group, topics: [...group.topics, ...(extra.find(({ slug }) => slug === group.slug)?.topics ?? [])] })),
  ...extra.filter((group) => !legacy.some(({ slug }) => slug === group.slug)),
];

const withPrimaryStudies = (groups: readonly Group[]): Group[] => groups.map(group => ({
    ...group,
    topics: group.topics.map(topic => {
      const primary = primaryStudies[topic.id];
      if (!primary) return topic;
      const backgroundPaper = primary.paper[2] === topic.paper[2] ? undefined : topic.paper;
      return { ...topic, paper: primary.paper, backgroundPaper, evidence: primary.analysis };
    }),
  }));

export const thesisCatalogs: Record<ResearchField, Group[]> = {
  fintech: withPrimaryStudies(extend(legacyFintech, fintechExpansion)),
  "finance-banking": withPrimaryStudies([...majorExpansion["finance-banking"], ...financeGroups, ...vietnamGroups]),
  business: withPrimaryStudies([...extend([businessApps, payments, businessTrade], majorExpansion.business),commerceGroup,businessGroup]),
  economics: withPrimaryStudies([...extend([economicDevelopment], majorExpansion.economics),economicGroup]),
};
export const countTheses = (field: ResearchField) => thesisCatalogs[field].reduce((sum, { topics }) => sum + topics.length, 0);
export { paperHref, thesisRoot, thesisRootFor, topicHref } from "./model";
export function getThesis(slug: string, field: ResearchField = "fintech") {
  for (const group of thesisCatalogs[field]) {
    const topic = group.topics.find((topic) => topic.slug === slug);
    if (topic) return { topic, group };
  }
}
export function relocatedThesis(slug: string) {
  return (["business", "economics"] as const).find((field) => (getThesis(slug, field)?.topic.id ?? Infinity) <= 100);
}
export const relocatedThesisGroups = ["business-apps", "payments", "vietnam-business"] as const;

export const regions: Record<string, readonly [string, string]> = {
  VN: ["Vietnam", "Việt Nam"], "VN + Global": ["Vietnam + international", "Việt Nam và quốc tế"],
  TW: ["Taiwan", "Đài Loan"], US: ["United States", "Hoa Kỳ"], UK: ["United Kingdom", "Vương quốc Anh"],
  IN: ["India", "Ấn Độ"], BR: ["Brazil", "Brazil"], EU: ["European Union", "Liên minh châu Âu"],
  PL: ["Poland", "Ba Lan"], PT: ["Portugal", "Bồ Đào Nha"], Global: ["International", "Quốc tế"],
};

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
const marketPriority = (region: string) => region === "VN" ? 0 : region === "VN + Global" ? 1 : 2;

export function filterTheses(field: ResearchField, query: string, group?: string, access?: Access, novelty?: NoveltyLevel, catalogs = thesisCatalogs) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return catalogs[field].filter((item) => !group || group === item.slug).map((item) => ({ ...item, topics: item.topics.filter((topic) => {
    const availability = topicAccess(topic);
    if (access && availability !== access) return false;
    if (novelty && topic.novelty.level !== novelty) return false;
    const scope = catalogs===thesisCatalogs && field === "fintech" ? studyFrame(topic.id)?.label : undefined;
    const review = primaryStudies[topic.id] ? "Scopus CiteScore Q1 open access truy cập mở" : "";
    const content = normalize([topic.id, review, ...(scope ?? []), ...(regions[topic.region] ?? []), ...topic.title, ...topic.question, ...topic.sample, ...item.label, topic.method, ...topic.paper, ...accessLabels[availability], ...noveltyLevels[topic.novelty.level].label, ...topic.sources.map(({ name }) => name)].join(" "));
    return words.every((term) => content.includes(term));
  }).sort((a, b) => marketPriority(a.region) - marketPriority(b.region)
    || (field === "fintech" ? Number(!!primaryStudies[b.id]) - Number(!!primaryStudies[a.id]) : 0)) })).filter((item) => item.topics.length);
}
