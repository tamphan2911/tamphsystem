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

export const financeThesisGroups = [listedFirms, marketSeries, countryFinance];
export const thesisGroups = [credit, payments, reporting, markets, digitalAssets, businessApps, vietnam, ...financeThesisGroups];
export const thesisCount = thesisGroups.reduce((sum, { topics }) => sum + topics.length, 0);
export const financeThesisCount = financeThesisGroups.reduce((sum, { topics }) => sum + topics.length, 0);
export { paperHref, thesisRoot, topicHref } from "./model";
export const getThesis = (slug: string) => thesisGroups.flatMap((group) => group.topics).find((topic) => topic.slug === slug);

export const regions: Record<string, readonly [string, string]> = {
  VN: ["Vietnam", "Việt Nam"], "VN + Global": ["Vietnam + international", "Việt Nam và quốc tế"],
  TW: ["Taiwan", "Đài Loan"], US: ["United States", "Hoa Kỳ"], UK: ["United Kingdom", "Vương quốc Anh"],
  IN: ["India", "Ấn Độ"], BR: ["Brazil", "Brazil"], EU: ["European Union", "Liên minh châu Âu"],
  PL: ["Poland", "Ba Lan"], PT: ["Portugal", "Bồ Đào Nha"], Global: ["International", "Quốc tế"],
};

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");

export function filterTheses(query: string, group?: string, vietnamOnly = false, options: { financeOnly?: boolean; unsupervisedOnly?: boolean } = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const groups = options.financeOnly ? financeThesisGroups : thesisGroups;
  return groups.filter((item) => !group || group === item.slug).map((item) => ({ ...item, topics: item.topics.filter((topic) => {
    if (vietnamOnly && !topic.region.startsWith("VN")) return false;
    if (options.unsupervisedOnly && topic.approach !== "unsupervised") return false;
    const content = normalize([topic.id, ...(regions[topic.region] ?? []), ...topic.title, ...topic.question, ...item.label, topic.method, ...topic.paper, ...topic.sources.map(({ name }) => name)].join(" "));
    return words.every((term) => content.includes(term));
  }) })).filter((item) => item.topics.length);
}
