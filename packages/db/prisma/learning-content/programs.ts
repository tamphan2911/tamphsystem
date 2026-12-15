import type { LearnProgram } from "@prisma/client";

export const programs = {
  FINANCE_BANKING: { slug: "finance-banking", en: "Finance & Banking", vi: "Tài chính - Ngân hàng", aliases: ["finance and banking", "finance banking", "tài chính ngân hàng", "tcnh"] },
  FINTECH: { slug: "fintech", en: "FinTech", vi: "Công nghệ tài chính", aliases: ["financial technology", "công nghệ tài chính"] },
  ECOMMERCE: { slug: "ecommerce", en: "E-commerce", vi: "Thương mại điện tử", aliases: ["e commerce", "electronic commerce", "digital commerce", "thương mại điện tử", "tmđt"] },
} as const satisfies Record<LearnProgram, { slug: string; en: string; vi: string; aliases: readonly string[] }>;

const [f, t, e] = ["FINANCE_BANKING", "FINTECH", "ECOMMERCE"] as const satisfies readonly LearnProgram[];
export const programOrder: readonly LearnProgram[] = [f, t, e];
const all = [f, t, e];

export const ecommerceIds = {
  foundations: "ecommerce-foundations",
  marketing: "ecommerce-digital-marketing",
  systems: "ecommerce-storefront-and-payments",
  operations: "ecommerce-operations-and-cross-border",
  analytics: "ecommerce-analytics-and-experimentation",
} as const;

const previousPrograms: Readonly<Record<string, readonly LearnProgram[]>> = {
  "basic-data-analysis": all,
  "bc783908-9b23-4c03-af46-46f6af2c7d4a": [t, e],
  "python-data-science": [t, e],
  "business-analysis": [t, e],
  "business-information-systems": all,
  "corporate-finance": all,
  "crowdfunding-and-crowd-markets": [f, t],
  "data-mining": all,
  "data-visualization": all,
  "derivatives-analysis": [f],
  "econometrics": all,
  "econometrics-2": [f, t],
  "financial-investment": [f, t],
  "financial-software-python": [f, t],
  "financial-software-r": [f, t],
  "fintech-entrepreneurship": [t, e],
  "introduction-to-python-in-finance": all,
  "large-scale-data-analytics": [t, e],
  "machine-learning": all,
  "macroeconomics-1": all,
  "macroeconomics-2": [f, t],
  "microeconomics": all,
  "principles-of-accounting": all,
  "professional-ethics-in-the-enterprise": all,
  "research-methods-finance-banking": [f, t],
  "securities-analysis": [f, t],
  "sql": all,
  "statistics": all,
  "taxation-in-vietnam": all,
  "vietnam-securities-markets": [f, t],
  "web-design-and-security": [t, e],
};

export const ecommercePreparationIds = ["business-information-systems", "statistics", "introduction-to-python-in-finance", "sql"] as const;
export const ecommerceProjectId = `${ecommerceIds.analytics}-project`;
const preparationIds = new Set<string>(ecommercePreparationIds);
export const retiredEcommerceDefaults = Object.entries(previousPrograms).filter(([id, tags]) => tags.includes(e) && !preparationIds.has(id));
export const initialPrograms: Readonly<Record<string, readonly LearnProgram[]>> = Object.fromEntries(
  Object.entries(previousPrograms).map(([id, tags]) => [id, preparationIds.has(id) ? tags : tags.filter((tag) => tag !== e)]),
);
