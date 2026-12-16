import { bi, type LocalText } from "../fields";
import { rankedPapers } from "../rankedPapersData";
import { financeData } from "./finance-sources";
import { data } from "./sources";
import type { Novelty } from "./novelty";
import { topic, type Group, type Paper, type Source } from "./model";

const ranked = Object.values(rankedPapers).flatMap((groups) => groups.flatMap(({ papers }) => papers));
export function citation(doi: string): Paper {
  const paper = ranked.find((item) => item.doi.toLowerCase() === doi.toLowerCase());
  if (!paper) throw new Error(`Unverified ranked thesis anchor: ${doi}`);
  return [paper.title, `${paper.journal} · ${paper.year} · ABDC 2025 ${paper.rank}`, paper.doi];
}

export const journals = {
  bank: citation("10.1093/rfs/hhn104"),
  provision: citation("10.1016/s1042-9573(03)00016-0"),
  margin: citation("10.2307/2330377"),
  efficiency: citation("10.1016/j.ribaf.2015.09.006"),
  funding: citation("10.1016/j.frl.2026.110668"),
  capital: citation("10.1016/j.jcorpfin.2019.101518"),
  lending: citation("10.1093/rfs/hhz099"),
  supervision: citation("10.1111/jofi.12057"),
  disclosure: citation("10.1016/j.jacceco.2017.08.001"),
  spreads: citation("10.1016/j.jfineco.2004.07.002"),
  debt: citation("10.1111/j.1540-6261.1995.tb04797.x"),
  wallet: citation("10.1016/s0304-405x(99)00003-3"),
  financing: citation("10.1016/j.ribaf.2016.12.001"),
  tradeCredit: citation("10.1016/j.jfineco.2005.11.002"),
  dividends: citation("10.1016/j.jfineco.2005.07.005"),
  distress: citation("10.1111/j.1540-6261.2008.01416.x"),
  tax: citation("10.1016/j.jcorpfin.2021.102050"),
  acquisition: citation("10.1016/j.jfineco.2016.12.001"),
  greenBond: citation("10.1016/j.jfineco.2021.01.010"),
  ipo: citation("10.1016/0304-405x(86)90054-1"),
  yield: citation("10.1016/j.jeconom.2008.08.017"),
  vol: citation("10.1016/j.irfa.2016.02.006"),
  anomalies: citation("10.1016/j.pacfin.2023.102176"),
  herding: citation("10.1016/j.jbef.2017.02.003"),
  surveillance: citation("10.1016/j.pacfin.2021.101567"),
  futures: citation("10.1002/fut.20514"),
  fx: citation("10.1016/j.jinteco.2005.01.002"),
  monetary: citation("10.1257/aer.90.3.407"),
  worldRisk: citation("10.1016/j.ribaf.2026.103626"),
  crypto: citation("10.1093/rfs/hhaa113"),
  stable: citation("10.1016/j.jimonfin.2022.102777"),
  arbitrage: citation("10.1016/j.jfineco.2019.07.001"),
  pools: citation("10.1111/jofi.13405"),
  bitcoin: citation("10.1016/j.jmoneco.2019.07.002"),
  tokens: citation("10.1093/rfs/hhz131"),
  robo: citation("10.1093/rfs/hhz014"),
  attention: citation("10.1111/jofi.13183"),
  readability: ["Measuring Readability in Financial Disclosures", "The Journal of Finance · 2014 · ABDC 2025 A*", "10.1111/jofi.12162"] as Paper,
  tether: ["Is Bitcoin Really Untethered?", "The Journal of Finance · 2020 · ABDC 2025 A*", "10.1111/jofi.12903"] as Paper,
  depositChannel: ["The Deposits Channel of Monetary Policy", "The Quarterly Journal of Economics · 2017 · ABDC 2025 A*", "10.1093/qje/qjx019"] as Paper,
  priceDiscovery: ["High-Frequency Trading and Price Discovery", "The Review of Financial Studies · 2014 · ABDC 2025 A*", "10.1093/rfs/hhu032"] as Paper,
  lazyPrices: ["Lazy Prices", "The Journal of Finance · 2020 · ABDC 2025 A*", "10.1111/jofi.12885"] as Paper,
  publicDebt: ["Public Debt and Low Interest Rates", "American Economic Review · 2019 · ABDC 2025 A*", "10.1257/aer.109.4.1197"] as Paper,
  flows: ["Capital flow waves: Surges, stops, flight, and retrenchment", "Journal of International Economics · 2012 · ABDC 2025 A*", "10.1016/j.jinteco.2012.03.006"] as Paper,
  fxCommodity: ["Can Exchange Rates Forecast Commodity Prices?", "The Quarterly Journal of Economics · 2010 · ABDC 2025 A*", "10.1162/qjec.2010.125.3.1145"] as Paper,
};

const s = (name: string, href: string, access: Source["access"] = "download"): Source => ({ name, href, access });
const wdi = (name: string, code: string): Source => s(`World Bank · ${name} (${code})`, `https://api.worldbank.org/v2/country/VNM/indicator/${code}?format=json&per_page=100`);
const banks = [data.bankPanel, data.vcb, data.acb];
const hose = s("HOSE · Exchange and issuer disclosures", "https://www.hsx.vn/", "assemble");
const firms = [financeData.listing, hose, financeData.hpg, data.fpt];
const nsdp = s("Vietnam NSDP · Download tables in SDMX", "https://nsdp.nso.gov.vn/index.htm");
const adb = s("ADB AsianBondsOnline · Vietnam", "https://asianbondsonline.adb.org/vietnam/", "assemble");
const bonds = s("VBMA · Vietnam Bond Market Report (example historical PDF)", "https://vbma.org.vn/storage/reports/March2025/VBMA_BOND%20MARKET%20REPORT%202024.pdf", "assemble");
const rights = s("VSDC · Rights and corporate-action notices (example)", "https://www.vsd.vn/vi/ad/198679", "assemble");
const fx = s("FiinGroup · Daily SBV central exchange rates (subscription or library access)", "https://datafeed.fiingroup.vn/api-datafeed-en/api-macroeconomics/exchange-rates/sbv-central-exchange-rates", "account");
const hnxHistory = s("HNX · Historical exchange-data service and coverage", "https://cbinfo.hnx.vn/vi-vn/dich-vu-cctt/huong-dan-yeu-cau-ky-thuat-sgtc.html", "account");
const gso = data.nso;
const ppi = s("Vietnam NSDP · Producer Price Index", "https://nsdp.nso.gov.vn/index.htm");
const climate = s("Copernicus · ERA5 monthly single-level data", "https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels-monthly-means", "account");
const mas = s("MAS via Frankfurter · VND per USD", "https://api.frankfurter.dev/v2/rates?base=USD&quotes=VND&providers=MAS&from=2014-01-01&to=2025-12-31");
export const feeds = {
  marketCurrency: [hose, hnxHistory, mas], currencyHistory: [mas], historicalOilFx: [mas, financeData.brent],
  bilateralClaims: [s("BIS · Cross-border claims on Vietnam", "https://stats.bis.org/api/v1/data/WS_LBS_D_PUB/Q.S.C.A.TO1.A.5J.A..A.VN.N?format=csv&startPeriod=2022-Q4"), s("BIS · Locational banking statistics", "https://data.bis.org/topics/LBS")],
  historicalInsurance: [s("World Bank · Global Financial Development Database", "https://thedocs.worldbank.org/en/doc/5882f2b2117b882d58a78f9c64ea3613-0050062022/original/20220909-global-financial-development-database.xlsx")],
  externalDebt: [wdi("Debt service", "DT.TDS.DECT.EX.ZS"), wdi("Short-term external debt", "DT.DOD.DSTC.ZS")],
  reserveCover: [wdi("Reserves in USD", "FI.RES.TOTL.CD"), wdi("Reserves in months of imports", "FI.RES.TOTL.MO")],
  banks, firms, quotes: [hnxHistory, hose, rights], ownership: [financeData.listing, rights],
  bankMacro: [...banks, nsdp], bankText: banks, document: firms, actions: [rights, financeData.listing],
  pricedFiles: [financeData.listing, hose, hnxHistory], auctions: [data.hnxAuctions, adb], bonds: [adb, bonds],
  corpBond: [s("HNX · Corporate bond disclosure portal", "https://cbonds.hnx.vn/", "assemble")],
  fut: [hnxHistory],
  macro: [nsdp], fx: [fx], fxGlobal: [fx, financeData.broadUsd], fxOil: [fx, financeData.brent], fxLocal: [data.fx, ppi],
  localToGlobal: [hnxHistory, hose, financeData.spx, data.vix], quotesFx: [hnxHistory, hose, fx], macroFed: [nsdp, financeData.dgs2],
  creditMacro: [wdi("Credit to private sector", "FS.AST.PRVT.GD.ZS"), wdi("Real GDP growth", "NY.GDP.MKTP.KD.ZG")],
  creditFdi: [wdi("Credit to private sector", "FS.AST.PRVT.GD.ZS"), wdi("Net FDI inflows (% of GDP)", "BX.KLT.DINV.WD.GD.ZS")],
  bop: [nsdp, financeData.bop], positions: [financeData.bop, financeData.iip], debt: [nsdp, financeData.ids], soundness: [financeData.fsi],
  debtVintages: [s("Vietnam NSDP · Dated government debt and GDP releases", "https://nsdp.nso.gov.vn/index.htm", "assemble")],
  financeAccess: [s("IMF · Financial Access Survey (provider-reported administrative aggregates)", "https://data.imf.org/en/Datasets/FAS")],
  insurance: [s("Insurance Association of Vietnam · Published market statistics", "https://iav.vn/", "assemble"), nsdp],
  crypto: [data.binance, data.kraken], cryptoFx: [data.binance, fx], cryptoCash: [data.kraken, fx],
  cryptoChain: [data.bitcoin, data.binance], defi: [data.llama, data.binance],
  trade: [data.comtrade], tradeClimate: [data.comtrade, climate], tradeFx: [data.comtrade, data.fx],
  production: [gso, nsdp], logistics: [s("Vietnam Maritime Administration · Port statistics", "https://www.vinamarine.gov.vn/", "assemble")],
  night: [data.vnl, data.boundaries, gso], labor: [gso, s("ILOSTAT · Bulk download, harmonized labour series", "https://ilostat.ilo.org/data/bulk/")],
  climate: [gso, climate], education: [gso, wdi("Secondary school enrolment", "SE.SEC.ENRR")],
  cpiDetails: [s("Vietnam NSO · CPI group tables and weight publications", "https://www.nso.gov.vn/en/statistical-data/", "assemble"), nsdp],
  importPrices: [data.comtrade, ppi],
  partner: [s("Example contact only · Vietcombank investor relations (no borrower data published here)", "https://www.vietcombank.com.vn/en/Nha-dau-tu", "restricted")],
} satisfies Record<string, readonly Source[]>;

type Row = readonly [
  slug: string, title: LocalText, sample: LocalText, method: string, design: LocalText, product: LocalText,
  data: keyof typeof feeds, paper: Paper, evidence: LocalText, region?: "VN" | "VN + Global" | "Global", question?: LocalText, novelty?: Novelty,
];

export function expansionGroup(start: number, slug: string, label: LocalText, rows: readonly Row[]): Group {
  return { slug, label, topics: rows.map(([key, title, sample, method, design, product, data, paper, evidence, region = "VN", question, novelty], i) => ({
    ...topic(start + i, key, region, title, question ?? (title[0].endsWith("?") ? title : bi(
      `How reliably can the proposed model ${title[0][0]?.toLowerCase()}${title[0].slice(1)} relative to the stated benchmark?`,
      `So với phương án đối chứng, mô hình đề xuất thực hiện được mục tiêu “${title[1]}” đến mức nào?`,
    )), feeds[data], sample, method, design, product, paper),
    ...(novelty && { novelty }),
    evidence,
  })) };
}
