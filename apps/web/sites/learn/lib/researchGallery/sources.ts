import { bi } from "./fields";
import type { Access, DataSource } from "./model";

export const source = (
  title: string,
  href: string,
  access: Access,
  en: string,
  vi: string,
): DataSource => ({ title, href, access, use: bi(en, vi) });

export const enterprise = (en: string, vi: string) =>
  source(
    "World Bank Enterprise Survey: Viet Nam 2023",
    "https://microdata.worldbank.org/catalog/6477",
    "request",
    en,
    vi,
  );
export const enterpriseProfile = (en: string, vi: string) =>
  source(
    "World Bank Enterprise Survey: Viet Nam 2023 country profile",
    "https://www.enterprisesurveys.org/content/dam/enterprisesurveys/documents/country/Viet-Nam-2023.pdf",
    "public",
    en,
    vi,
  );
export const disclosures = (en: string, vi: string) =>
  source(
    "State Securities Commission: disclosure system",
    "https://ssc.gov.vn/webcenter/portal/ssc/pages_r/l/chitit?dDocName=APPSSCGOVVN1620147389",
    "public",
    en,
    vi,
  );
export const findex = (en: string, vi: string) =>
  source(
    "World Bank Global Findex 2025",
    "https://www.worldbank.org/en/publication/globalfindex/download-data",
    "public",
    en,
    vi,
  );
export const wdi = (en: string, vi: string) =>
  source(
    "World Development Indicators: Viet Nam",
    "https://data.worldbank.org/country/vn",
    "public",
    en,
    vi,
  );
