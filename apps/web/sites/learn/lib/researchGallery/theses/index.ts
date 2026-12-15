import { businessApps } from "./business-apps";
import { credit } from "./credit";
import { digitalAssets } from "./digital-assets";
import { markets } from "./markets";
import { payments } from "./payments";
import { reporting } from "./reporting";
import { vietnam } from "./vietnam";

export const thesisGroups = [credit, payments, reporting, markets, digitalAssets, businessApps, vietnam];
export { paperHref, thesisRoot, topicHref } from "./model";
export const getThesis = (slug: string) => thesisGroups.flatMap((group) => group.topics).find((topic) => topic.slug === slug);

export const regions: Record<string, readonly [string, string]> = {
  VN: ["Vietnam", "Việt Nam"], "VN + Global": ["Vietnam + international", "Việt Nam và quốc tế"],
  TW: ["Taiwan", "Đài Loan"], US: ["United States", "Hoa Kỳ"], UK: ["United Kingdom", "Vương quốc Anh"],
  IN: ["India", "Ấn Độ"], BR: ["Brazil", "Brazil"], EU: ["European Union", "Liên minh châu Âu"],
  PL: ["Poland", "Ba Lan"], PT: ["Portugal", "Bồ Đào Nha"], Global: ["International", "Quốc tế"],
};

const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");

export function filterTheses(query: string, group?: string, vietnamOnly = false) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return thesisGroups.filter((item) => !group || group === item.slug).map((item) => ({ ...item, topics: item.topics.filter((topic) => {
    if (vietnamOnly && !topic.region.startsWith("VN")) return false;
    const content = normalize([topic.id, ...(regions[topic.region] ?? []), ...topic.title, ...topic.question, ...item.label, topic.method, ...topic.paper, ...topic.sources.map(({ name }) => name)].join(" "));
    return words.every((term) => content.includes(term));
  }) })).filter((item) => item.topics.length);
}
