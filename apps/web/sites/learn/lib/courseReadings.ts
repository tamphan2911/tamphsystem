import { baTextbook } from "@repo/db/prisma/learning-content/business-analysis/model";
import { baAudit, baAuditDownload, type BAAuditUnit } from "@repo/db/prisma/learning-content/business-analysis/manual-audit";
import {
  bisCourseId,
  bisOpen,
  bisTextbook,
} from "@repo/db/prisma/learning-content/business-information-systems/model";
import { bisExcerpts } from "@repo/db/prisma/learning-content/business-information-systems/open-excerpts";
import { crowdTextbook } from "@repo/db/prisma/learning-content/crowdfunding/textbook";
import { crowdAuditReadings } from "@repo/db/prisma/learning-content/crowdfunding/audit-practice";
import { masterclassBook, scienceDownloads, scienceOnline, scienceTextbookFor } from "@repo/db/prisma/learning-content/data-science-audit-readings";
import { ethicsBook, ethicsId, ethicsReadHref, refs as ethicsRefs } from "@repo/db/prisma/learning-content/professional-ethics/model";
import { ethicsSections } from "@repo/db/prisma/learning-content/professional-ethics/curriculum";
import { commerceFoundations } from "@repo/db/prisma/learning-content/ecommerce/foundations";
import { commerceMarketing } from "@repo/db/prisma/learning-content/ecommerce/marketing";
import { commerceSystems } from "@repo/db/prisma/learning-content/ecommerce/storefront";
import { commerceOperations } from "@repo/db/prisma/learning-content/ecommerce/operations";
import { commerceAnalytics } from "@repo/db/prisma/learning-content/ecommerce/analytics";
import { commercePdf } from "@repo/db/prisma/learning-content/ecommerce/model";
import { corporateFinanceBook, corporateFinanceId, financeBudgetReadings, financeFoundationsReadings, financeLiquidityReadings, financeRiskReadings, financeStructureReadings, financeTimeValueReadings, financeValuationReadings } from "@repo/db/prisma/learning-content/corporate-finance/textbook";
import { corporateAuditUnits, corporateExcerpt } from "@repo/db/prisma/learning-content/corporate-finance/audit-readings";
import { financialInvestmentId } from "@repo/db/prisma/learning-content/financial-investment/textbook";
import { offlineInvestmentBook, offlineInvestmentReading, offlineInvestmentUnits } from "@repo/db/prisma/learning-content/financial-investment/offline-reading";
import { dataVisualizationId, visualBook } from "@repo/db/prisma/learning-content/data-visualization/model";
import { visualizationAuditUnits, visualizationExcerpt } from "@repo/db/prisma/learning-content/data-visualization/audit-readings";
import { derivativeBinomialId, derivativeBinomialReadings, derivativeBsmId, derivativeBsmReadings, derivativeControlsId, derivativeControlsReadings, derivativeForwardId, derivativeForwardReadings, derivativeHedgingId, derivativeHedgingReadings, derivativeMechanicsReadings, derivativeOptionsId, derivativeOptionsReadings, derivativeSwapsId, derivativeSwapsReadings, derivativesAnalysisId, derivativesBook } from "@repo/db/prisma/learning-content/derivatives-analysis/textbook";
import { derivativeAuditReadings } from "@repo/db/prisma/learning-content/derivatives-analysis/audit-readings";
import { securitiesAuditReadings } from "@repo/db/prisma/learning-content/securities-analysis/audit-readings";
import { marketPdf, marketReadings, oecdVietnamBook, vietnamMarketCourseId, vietnamMarketSources } from "@repo/db/prisma/learning-content/vietnam-securities-markets/reference";
import {
  econometricsCompanion,
  econometricsTextbook,
} from "@repo/db/prisma/learning-content/econometrics/textbook";
import { econometricsAuditExcerpt, econometricsAuditUnits } from "@repo/db/prisma/learning-content/econometrics/audit-readings";
import { advancedEconometricsBook, econometricsTwoId, potentialOutcomesChapter } from "@repo/db/prisma/learning-content/econometrics-2/model";
import { mixtapeExcerpt, mixtapeExcerptUnits, staggeredGuide } from "@repo/db/prisma/learning-content/econometrics-2/audit-readings";
import { graphsChapter } from "@repo/db/prisma/learning-content/econometrics-2/graphs-data";
import { overlapChapter } from "@repo/db/prisma/learning-content/econometrics-2/overlap-data";
import { discontinuityChapter } from "@repo/db/prisma/learning-content/econometrics-2/discontinuity-data";
import { instrumentsChapter } from "@repo/db/prisma/learning-content/econometrics-2/instruments-data";
import { panelChapter } from "@repo/db/prisma/learning-content/econometrics-2/panel-data";
import { didChapter } from "@repo/db/prisma/learning-content/econometrics-2/did-data";
import { staggeredChapter } from "@repo/db/prisma/learning-content/econometrics-2/staggered-data";
import { syntheticChapter } from "@repo/db/prisma/learning-content/econometrics-2/synthetic-data";
import { timeSeriesReadings } from "@repo/db/prisma/learning-content/econometrics-2/time-series-data";
import {
  fintechExitReading,
  fintechTextbook,
  sources as fintechSources,
} from "@repo/db/prisma/learning-content/fintech-entrepreneurship/model";
import { fintechExcerpt, fintechExcerptUnits, sandboxText } from "@repo/db/prisma/learning-content/fintech-entrepreneurship/audit-readings";
import { core } from "@repo/db/prisma/learning-content/macroeconomics-2/model";
import { macroTwoAuditUnits, macroTwoExcerpt } from "@repo/db/prisma/learning-content/macroeconomics-2/audit-readings";
import { macroTextbook } from "@repo/db/prisma/learning-content/macroeconomics/policy-briefs";
import { microeconomicsTextbook } from "@repo/db/prisma/learning-content/microeconomics/campus-cases";
import { accountingAdjustmentReadings, accountingCapitalReadings, accountingCashFlowReadings, accountingCashReadings, accountingClosingReadings, accountingFoundationsReadings, accountingId, accountingInventoryReadings, accountingTextbook, accountingTransactionReadings } from "@repo/db/prisma/learning-content/principles-of-accounting/textbook";
import { accountingAuditUnits, accountingExcerpt } from "@repo/db/prisma/learning-content/principles-of-accounting/audit-readings";
import {
  beginnerPythonTextbook,
  ledgerCases,
  py4eRoot,
} from "@repo/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import introPythonExcerpts from "@repo/db/prisma/learning-content/python-finance-lessons/textbook-excerpts.json";
import { tkinterAuditPdf } from "@repo/db/prisma/learning-content/python-finance-lessons/intro-audit-reading";
import manifest from "@repo/db/prisma/learning-content/reading-materials.json";
import { readingRoot } from "@repo/db/prisma/learning-content/reading-guides";
import {
  securitiesAnalysisId,
  securitiesBook,
  securityBondPricingId,
  securityBondPricingReadings,
  securityBondRiskId,
  securityBondRiskReadings,
  securityCashFlowReadings,
  securityCashFlowsId,
  securityClaimsReadings,
  securityComparativeReadings,
  securityComparativesId,
  securityDividendsId,
  securityDividendsReadings,
  securityIssuerId,
  securityIssuerReadings,
  securityValuationId,
  securityValuationReadings,
} from "@repo/db/prisma/learning-content/securities-analysis/textbook";
import { pgDocs, sqlBook } from "@repo/db/prisma/learning-content/sql/model";
import { sqlSectionWorkshops, sqlWorkshopPdf, type SqlSectionWorkshop } from "@repo/db/prisma/learning-content/sql/section-workshops";
import { sqlAuditExcerpt, sqlAuditUnits } from "@repo/db/prisma/learning-content/sql/audit-readings";
import { sectionOpenings } from "@repo/db/prisma/learning-content/section-openings";
import { originalCourseNotes } from "./courseStudyNotes";
import { researchExcerptPdf, researchExcerpts, researchMethodsId, researchTextbook, type ResearchExcerpt } from "@repo/db/prisma/learning-content/research-methods/textbook";
import {
  openIntroStatistics,
  statisticsBookPage,
  statisticsCourseId,
} from "@repo/db/prisma/learning-content/statistics/model";
import { miningReadings } from "@repo/db/prisma/learning-content/uel/data-mining-readings";
import { miningAuditExcerpt, miningAuditUnits } from "@repo/db/prisma/learning-content/mining-depth/manual-readings";
import { dataMiningTextbook } from "@repo/db/prisma/learning-content/uel/data-mining-workshops";
import { dataAudit, dataAuditPdf, type DataAuditUnit } from "@repo/db/prisma/learning-content/uel/basic-data-manual-audit";
import { machineLearningTextbook } from "@repo/db/prisma/learning-content/uel/machine-learning-remaster-types";
import { mlAuditPdf, mlAuditReadings, type MlAuditUnit } from "@repo/db/prisma/learning-content/uel/ml-audit-readings";
import { mlTeachingFirst } from "@repo/db/prisma/learning-content/uel/ml-teaching-first";
import { mlTeachingSecond } from "@repo/db/prisma/learning-content/uel/ml-teaching-second";
import { webCourseId, webTextbook } from "@repo/db/prisma/learning-content/web-design-and-security/model";
import { webAuditReadings } from "@repo/db/prisma/learning-content/web-design-and-security/audit-readings";
import { webOpeningDepth, webOpeningPdf, type WebOpeningKey } from "@repo/db/prisma/learning-content/web-design-and-security/opening-depth";
import { bigDataCourseId, bigDataOpeningPdf, bigDataOpenings, type BigDataOpeningKey } from "@repo/db/prisma/learning-content/large-scale-data-analytics/opening-depth";
import { bigDataAuditReadings } from "@repo/db/prisma/learning-content/large-scale-data-analytics/audit-readings";
import { taxBook, taxCourseId, taxReadingGroups } from "@repo/db/prisma/learning-content/taxation-in-vietnam/sources";
import {
  pythonFinanceCourseId,
  pythonFinanceExcerpts,
  pythonFinanceReadings,
  pythonFinanceReadingBook,
} from "../../../../../packages/db/prisma/learning-content/uel/python-finance-readings";
import {
  rFinanceManualBook,
  rFinanceManualReadings,
} from "@repo/db/prisma/learning-content/uel/r-finance-readings";
import {
  rFinanceCourseId,
  rFinanceTextbook,
} from "@repo/db/prisma/learning-content/uel/r-finance-remaster";
import {
  rVisualizationModuleId,
  rVisualizationReadingBook,
  rVisualizationReadings,
} from "@repo/db/prisma/learning-content/uel/r-visualization-section";

type Bilingual = readonly [string, string];
const pair = (en: string, vi: string): Bilingual => [en, vi];

export type CourseReadingGroup = {
  id: string;
  title: Bilingual;
  detail?: string;
  items: readonly {
    label: Bilingual;
    pdf?: string | Bilingual;
    source?: string;
  }[];
};

export type CourseReadings = {
  book?: {
    author: string;
    title: string;
    url: string;
    edition?: Bilingual;
    accessNote?: Bilingual;
    listingLabel?: Bilingual;
    directPdf?: true;
    optionalPublisherAccess?: true;
  };
  groups: readonly CourseReadingGroup[];
};

const excerpts = pair("Textbook excerpts", "Trích đoạn giáo trình");
const sections = pair("Selected readings", "Các phần đọc chọn lọc");
const machineLearningUnits = { ...mlTeachingFirst, ...mlTeachingSecond };
const introPythonExcerptSources = new Set(
  introPythonExcerpts.excerpts.map(({ online }) => online),
);
const economicsLabels = {
  "micro-choices":
    "2.1–2.2: Đường ngân sách và đường giới hạn khả năng sản xuất",
  "micro-market": "3.1–3.2: Cân bằng thị trường và dịch chuyển cung, cầu",
  "micro-elasticity": "5.1: Độ co giãn theo giá",
  "micro-consumer": "Phụ lục B: Đường bàng quan và lựa chọn tối ưu",
  "micro-production": "7.2 và 7.4: Sản xuất trong ngắn hạn và dài hạn",
  "micro-costs": "7.3: Chi phí trong ngắn hạn",
  "micro-competition": "8.2: Quyết định sản lượng và ngừng sản xuất",
  "micro-monopoly": "9.2: Giá và sản lượng của doanh nghiệp độc quyền",
  "micro-oligopoly": "10.2: Độc quyền nhóm và lựa chọn chiến lược",
  "micro-labor": "14.1: Thị trường lao động và cầu dẫn xuất",
  "micro-externalities": "12.1: Chi phí tư nhân và chi phí xã hội của ô nhiễm",
  "macro-ad-as": "11.2–11.4: Tổng cầu, tổng cung và các yếu tố làm dịch chuyển",
  "macro-output": "6.1–6.2: Đo sản lượng và loại trừ ảnh hưởng của giá",
  "macro-jobs": "8.1: Đo lường thất nghiệp",
  "macro-prices": "9.1–9.2: Đo lạm phát và chi phí sinh hoạt",
  "macro-expenditure": "Phụ lục B: Cân bằng chi tiêu và số nhân",
  "macro-fiscal":
    "17.3–17.5: Thâm hụt, chính sách tài khóa và cơ chế tự ổn định",
  "macro-money": "14.1–14.2: Tiền tệ và các chức năng của tiền",
  "macro-banks": "14.3–14.4: Bảng cân đối ngân hàng và quá trình tạo tiền",
  "macro-monetary": "15.3–15.4: Công cụ và tác động của chính sách tiền tệ",
  "macro-phillips": "12.3: Đường Phillips",
  "macro-rates": "16.1–16.2: Tỷ giá và thị trường ngoại hối",
  "macro-trade": "20.1: Lợi thế so sánh và lợi ích từ thương mại",
  "macro-saving": "10.3–10.4: Dòng vốn và đẳng thức tiết kiệm – đầu tư",
} satisfies Record<
  Extract<keyof typeof manifest.files, `micro-${string}` | `macro-${string}`>,
  string
>;

function economicsGroup(family: "micro" | "macro"): CourseReadingGroup {
  return {
    id: "textbook-excerpts",
    title: excerpts,
    detail: "OpenStax · CC BY 4.0",
    items: (Object.keys(economicsLabels) as (keyof typeof economicsLabels)[])
      .filter((file) => file.startsWith(family + "-"))
      .map((file) => ({
        label: pair(String(manifest.files[file][1]), economicsLabels[file]),
        pdf: `${readingRoot}/${file}.pdf`,
        source: manifest.sources[family].page,
      })),
  };
}

const online = (label: Bilingual, source: string) => ({ label, source });
const download = ({
  href,
  ...reading
}: {
  href: string;
  label: Bilingual;
  source: string;
}) => ({ ...reading, pdf: href });
const onlineGroup = (
  items: CourseReadingGroup["items"],
): CourseReadingGroup => ({ id: "selected-readings", title: sections, items });
const scienceReadings: CourseReadings = {
  book: {
    author: "Jake VanderPlas",
    title: "Python Data Science Handbook",
    edition: pair("First edition · author’s online text", "Ấn bản thứ nhất · bản trực tuyến của tác giả"),
    url: masterclassBook,
  },
  groups: [
    {
      id: "masterclass-companion-excerpts",
      title: pair("Companion excerpts and references (PDF)", "Trích đoạn giáo trình bổ trợ và tài liệu kỹ thuật (PDF)"),
      detail: "Severance · North · NumPy · pandas · Matplotlib",
      items: Object.values(scienceDownloads).map(download),
    },
    onlineGroup(Object.values(scienceOnline).map(([path, label]) => online(label, scienceTextbookFor(path)))),
  ],
};
const sparkChapter =
  "https://livebook.manning.com/book/spark-in-action-with-examples-in-java/chapter-";
const crowdChapter =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_";
const statsChapter =
  "https://openstax.org/books/introductory-statistics-2e/pages/";

const catalog: Record<string, CourseReadings> = {
  ...Object.fromEntries([commerceFoundations, commerceMarketing, commerceSystems, commerceOperations, commerceAnalytics].map((course) => [
    course.id, { book: course.textbook, groups: [{ id: `${course.id}-excerpts`, title: excerpts, items: course.units.map(({ key, reading }) => ({ label: reading[0], pdf: commercePdf(key), source: reading[1] })) }] },
  ])),
  [ethicsId]: {
    book: ethicsBook,
    groups: [{ id: "ethics-textbook-excerpts", title: excerpts, detail: "Byars & Stanberry · OpenStax 2018 · CC BY 4.0", items: ethicsSections.map(({ key, reading }) => ({ label: reading.label, pdf: ethicsReadHref(key), source: reading.source })) },
      onlineGroup([
        online(pair("VNBA: Banking professional standards (2019, Vietnamese)", "Hiệp hội Ngân hàng Việt Nam: Bộ chuẩn mực nghề nghiệp (2019)"), ethicsRefs.vnba),
        online(pair("CFA Institute: Code and current handbook (English)", "CFA Institute: Quy tắc và sổ tay hiện hành (tiếng Anh)"), ethicsRefs.cfa),
        online(pair("World Bank: Consumer Risks in Fintech, e-money overview (English)", "Ngân hàng Thế giới: Consumer Risks in Fintech, tổng quan tiền điện tử (tiếng Anh)"), ethicsRefs.wb + "#page=140"),
      ]),
    ],
  },
  [taxCourseId]: { book: taxBook, groups: taxReadingGroups },
  [vietnamMarketCourseId]: {
    book: oecdVietnamBook,
    groups: [{
      id: "vietnam-market-excerpts", title: excerpts,
      items: (Object.keys(marketReadings) as (keyof typeof marketReadings)[]).map((key) => ({
        label: marketReadings[key].label, pdf: marketPdf(key), source: vietnamMarketSources.oecd,
      })),
    }],
  },
  [rFinanceCourseId]: {
    book: rFinanceTextbook,
    groups: [
      {
        id: "textbook-excerpts",
        title: excerpts,
        detail: rVisualizationReadingBook.title,
        items: rVisualizationReadings.map((reading) => ({
          ...download(reading),
          label: pair(
            `${reading.recipe} ${reading.label[0]}`,
            `${reading.recipe} ${reading.label[1]}`,
          ),
        })),
      },
      {
        id: "r-manual-excerpts",
        title: pair("R manual excerpts", "Trích đoạn tài liệu hướng dẫn R"),
        detail: rFinanceManualBook.title,
        items: rFinanceManualReadings.map(download),
      },
    ],
  },
  [pythonFinanceCourseId]: {
    book: {
      ...pythonFinanceReadingBook,
      edition: pythonFinanceReadingBook.details,
    },
    groups: [
      {
        id: "python-docs-excerpts",
        title: pair("Documentation excerpts", "Trích đoạn tài liệu hướng dẫn"),
        items: pythonFinanceExcerpts.map(download),
      },
      {
        id: "practice-guides",
        title: pair(
          "Learning Hub practice guides",
          "Hướng dẫn thực hành của Learning Hub",
        ),
        items: pythonFinanceReadings.map(download),
      },
    ],
  },
  "introduction-to-python-in-finance": {
    book: beginnerPythonTextbook,
    groups: [
      {
        id: "textbook-excerpts",
        title: excerpts,
        detail: `${introPythonExcerpts.source.author} · ${introPythonExcerpts.source.license}`,
        items: introPythonExcerpts.excerpts.map(
          ({ slug, label, online: source }) => ({
            label: pair(label[0]!, label[1]!),
            pdf: `${readingRoot}/${slug}.pdf`,
            source,
          }),
        ),
      },
      onlineGroup([
        ...Object.values(ledgerCases)
          .map(({ reading: [label, path] }) =>
            online(label, new URL(path, py4eRoot).href),
          )
          .filter(({ source }) => !introPythonExcerptSources.has(source)),
      ]),
      {
        id: "intro-python-tkinter-reference",
        title: pair("Python standard library", "Thư viện chuẩn Python"),
        items: [{
          label: pair("Tkinter: widgets and the event loop", "Tkinter: Thành phần giao diện và vòng lặp sự kiện"),
          pdf: tkinterAuditPdf,
          source: "https://docs.python.org/3.12/library/tkinter.html#a-hello-world-program",
        }],
      },
    ],
  },
  "machine-learning": {
    book: machineLearningTextbook,
    groups: [
      {
        id: "ml-sklearn-reference",
        title: pair("Offline scikit-learn reference", "Tài liệu scikit-learn tải về"),
        detail: "scikit-learn 1.7.2 User Guide (BSD 3-Clause).",
        items: (Object.keys(mlAuditReadings) as MlAuditUnit[]).map((unit) => ({
          label: mlAuditReadings[unit][0],
          pdf: mlAuditPdf(unit),
        })),
      },
      {
        id: "practice-worksheets",
        title: pair("Practice worksheets", "Phiếu thực hành"),
        items: Object.entries(machineLearningUnits).map(([key, unit]) => ({
          label: unit.worksheet.title,
          pdf: pair(
            `${readingRoot}/machine-learning-${key}-en.pdf`,
            `${readingRoot}/machine-learning-${key}-vi.pdf`,
          ),
        })),
      },
    ],
  },
  "data-mining": {
    book: { ...dataMiningTextbook, optionalPublisherAccess: true },
    groups: [
      onlineGroup(
        Object.values(miningReadings).flatMap((reading) =>
          reading ? [online(pair(reading[0], reading[0]), reading[1])] : [],
        ),
      ),
    ],
  },
  microeconomics: {
    book: microeconomicsTextbook,
    groups: [economicsGroup("micro")],
  },
  "macroeconomics-1": {
    book: macroTextbook,
    groups: [economicsGroup("macro")],
  },
  [derivativesAnalysisId]: {
    book: derivativesBook,
    groups: [{
      id: "derivative-open-excerpts",
      title: pair("Downloadable companion excerpts", "Tải các phần trích bổ trợ"),
      items: Object.values(derivativeAuditReadings).map(download),
    }, {
      id: "derivative-mechanics-readings",
      title: pair("Contract mechanics, clearing and settlement", "Điều khoản hợp đồng, bù trừ và thanh toán"),
      items: [
        online(pair("MIT OpenCourseWare: Forward and futures obligations", "MIT OpenCourseWare: Nghĩa vụ trong kỳ hạn và tương lai"), derivativeMechanicsReadings.obligations[1]),
        online(pair("CFTC: Exchange-standardized contract terms", "CFTC: Điều khoản do sở giao dịch chuẩn hóa"), derivativeMechanicsReadings.terms[1]),
        online(pair("Bank of England: Central clearing, netting and collateral", "Ngân hàng Trung ương Anh: Bù trừ tập trung, bù trừ ròng và bảo đảm"), derivativeMechanicsReadings.clearing[1]),
        online(pair("UK HMRC: Daily settlement and margin", "HMRC Anh: Thanh toán và ký quỹ hằng ngày"), derivativeMechanicsReadings.daily[1]),
        online(pair("CFTC Glossary: Delivery and final settlement", "Từ điển CFTC: Giao tài sản và thanh toán cuối kỳ"), derivativeMechanicsReadings.delivery[1]),
      ],
    }, {
      id: "derivative-hedging-readings",
      title: pair("Futures hedge sizing and basis risk", "Quy mô phòng hộ bằng hợp đồng tương lai và rủi ro chênh lệch cơ sở"),
      items: [
        online(pair("Iowa State Extension: Sale and purchase hedges", "Iowa State Extension: Phòng hộ khoản bán và khoản mua"), derivativeHedgingReadings.direction[1]),
        online(pair("Iowa State Extension: Basis and effective sale price", "Iowa State Extension: Chênh lệch cơ sở và giá thực nhận"), derivativeHedgingReadings.basis[1]),
        online(pair("MIT OpenCourseWare: Minimum-variance cross hedging", "MIT OpenCourseWare: Phòng hộ chéo theo phương sai tối thiểu"), derivativeHedgingReadings.ratio[1]),
        online(pair("Bank of England: Margin and liquidity under stress", "Ngân hàng Trung ương Anh: Ký quỹ và thanh khoản khi căng thẳng"), derivativeHedgingReadings.funding[1]),
        online(pair("Iowa State Extension: Rolling and calendar spreads", "Iowa State Extension: Chuyển kỳ hạn và chênh lệch giá giữa các tháng"), derivativeHedgingReadings.roll[1]),
      ],
    }, {
      id: "derivative-forward-readings",
      title: pair("Discounting and forward valuation", "Chiết khấu và định giá hợp đồng kỳ hạn"),
      items: [
        online(pair("OpenStax: Stated versus effective rates", "OpenStax: Lãi suất danh nghĩa và hiệu dụng"), derivativeForwardReadings.discount[1]),
        online(pair("MIT OpenCourseWare: Spot and futures parity", "MIT OpenCourseWare: Quan hệ giá giao ngay và tương lai"), derivativeForwardReadings.replicate[1]),
        online(pair("CNMV: Carry costs and dividends", "CNMV: Chi phí nắm giữ và cổ tức"), derivativeForwardReadings.income[1]),
        online(pair("OpenStax: Present value of a future payment", "OpenStax: Giá trị hiện tại của một khoản thanh toán"), derivativeForwardReadings.value[1]),
        online(pair("BIS: Covered interest parity and funding frictions", "BIS: Ngang giá lãi suất có phòng hộ và trở ngại về vốn"), derivativeForwardReadings.currency[1]),
      ],
    }, {
      id: "derivative-swaps-readings",
      title: pair("Interest-rate and cross-currency swaps", "Hoán đổi lãi suất và hoán đổi giữa hai đồng tiền"),
      items: [
        online(pair("Bank of England: Swap cash flows and notional", "Ngân hàng Trung ương Anh: Dòng tiền hoán đổi và số danh nghĩa"), derivativeSwapsReadings.mechanics[1]),
        online(pair("ARRC: Observing and compounding overnight rates", "ARRC: Quan sát và ghép lãi qua đêm"), derivativeSwapsReadings.fixing[1]),
        online(pair("BIS: Interest-rate swap valuation, a historical illustration", "BIS: Ví dụ lịch sử về định giá hoán đổi lãi suất"), derivativeSwapsReadings.projection[1]),
        online(pair("OpenStax: Present value of fixed payments", "OpenStax: Hiện giá các khoản trả cố định"), derivativeSwapsReadings.par[1]),
        online(pair("BIS: Currency swaps, FX swaps and forwards", "BIS: Hoán đổi tiền tệ, hoán đổi ngoại hối và kỳ hạn"), derivativeSwapsReadings.currencies[1]),
        online(pair("BIS: Cross-currency basis and funding", "BIS: Chênh lệch giữa hai đồng tiền và nguồn vốn"), derivativeSwapsReadings.residual[1]),
      ],
    }, {
      id: "derivative-option-readings",
      title: pair("Option rights, payoffs and no-arbitrage", "Quyền chọn, dòng tiền đáo hạn và định giá không chênh lệch giá"),
      items: [
        online(pair("OIC: Option terms and roles", "OIC: Điều khoản và vai trò của hai bên"), derivativeOptionsReadings.terms[1]),
        online(pair("OIC: Option premiums and moneyness", "OIC: Phí quyền và trạng thái thực hiện"), derivativeOptionsReadings.payoff[1]),
        online(pair("OIC: Exercise and assignment", "OIC: Thực hiện quyền và phân bổ nghĩa vụ"), derivativeOptionsReadings.exercise[1]),
        online(pair("Duke University: Option price bounds", "Đại học Duke: Cận giá quyền chọn"), derivativeOptionsReadings.bounds[1]),
        online(pair("OIC: Put-call parity and trading assumptions", "OIC: Ngang giá quyền mua, quyền bán và giả định giao dịch"), derivativeOptionsReadings.parity[1]),
        online(pair("OIC: Protective put, covered call and collar", "OIC: Quyền bán bảo vệ, bán quyền mua có bảo đảm và collar"), derivativeOptionsReadings.positions[1]),
      ],
    }, {
      id: "derivative-binomial-readings",
      title: pair("Binomial valuation and dynamic replication", "Định giá cây nhị phân và điều chỉnh danh mục tái tạo"),
      items: [
        online(pair("MIT OpenCourseWare: One-step replication", "MIT OpenCourseWare: Tái tạo một bước"), derivativeBinomialReadings.replicate[1]),
        online(pair("MIT OpenCourseWare: Risk-neutral weights", "MIT OpenCourseWare: Trọng số trung lập rủi ro"), derivativeBinomialReadings.weights[1]),
        online(pair("NYU Stern: Replication and backward valuation", "NYU Stern: Tái tạo và tính lùi trên cây"), derivativeBinomialReadings.rollback[1]),
        online(pair("MIT OpenCourseWare: The American exercise decision", "MIT OpenCourseWare: Quyết định thực hiện quyền kiểu Mỹ"), derivativeBinomialReadings.exercise[1]),
        online(pair("NYU Courant: Hedge ratios and stock holdings", "NYU Courant: Tỷ lệ phòng hộ và lượng cổ phiếu"), derivativeBinomialReadings.hedge[1]),
        online(pair("CRAN: Compare binomial tree options and step counts", "CRAN: So các quyền chọn trên cây và số bước"), derivativeBinomialReadings.grid[1]),
      ],
    }, {
      id: "derivative-bsm-readings",
      title: pair("Black–Scholes–Merton, Greeks and implied volatility", "Black–Scholes–Merton, độ nhạy và biến động hàm ý"),
      items: [
        online(pair("MIT OpenCourseWare: Continuous hedge and valuation", "MIT OpenCourseWare: Phòng hộ liên tục và định giá"), derivativeBsmReadings.rationale[1]),
        online(pair("MIT OpenCourseWare: European option pricing formula", "MIT OpenCourseWare: Công thức định giá châu Âu"), derivativeBsmReadings.formula[1]),
        online(pair("OIC: Gamma and changes in delta", "OIC: Gamma và mức đổi delta"), derivativeBsmReadings.gamma[1]),
        online(pair("OIC: Vega and theta units", "OIC: Đơn vị của vega và theta"), derivativeBsmReadings.units[1]),
        online(pair("OIC: Implied volatility and the smile", "OIC: Biến động hàm ý theo giá thực hiện"), derivativeBsmReadings.implied[1]),
        online(pair("OIC: Greeks as local estimates", "OIC: Độ nhạy dùng để ước lượng cục bộ"), derivativeBsmReadings.limitations[1]),
      ],
    }, {
      id: "derivative-controls-readings",
      title: pair("Hedge performance, funding and decision controls", "Hiệu quả phòng hộ, nguồn tiền và kiểm soát quyết định"),
      items: [
        online(pair("Iowa State: Defining a crop hedge", "Iowa State: Mục tiêu phòng hộ nông sản"), derivativeControlsReadings.mandate[1]),
        online(pair("Iowa State: Basis and net sale receipts", "Iowa State: Chênh lệch cơ sở và tiền bán ròng"), derivativeControlsReadings.attribution[1]),
        online(pair("OIC: Gamma and changes in the delta hedge", "OIC: Gamma và thay đổi phòng hộ delta"), derivativeControlsReadings.rebalance[1]),
        online(pair("BIS: Commodity margins in stress", "BIS: Ký quỹ hàng hóa khi thị trường căng thẳng"), derivativeControlsReadings.funding[1]),
        online(pair("Bank of England: Stress testing margin and liquidity", "Ngân hàng Trung ương Anh: Thử sức chịu đựng về ký quỹ và thanh khoản"), derivativeControlsReadings.stress[1]),
        online(pair("BIS: Liquidity governance and readiness", "BIS: Quản trị và chuẩn bị nguồn thanh khoản"), derivativeControlsReadings.controls[1]),
      ],
    }],
  },
  [securitiesAnalysisId]: {
    book: securitiesBook,
    groups: [{
      id: "securities-open-excerpts",
      title: pair("Downloadable companion excerpts", "Tải các phần trích bổ trợ"),
      items: Object.values(securitiesAuditReadings).map(download),
    }, onlineGroup([
      online(pair("Pinto 1.3.1: Common stock", "Pinto 1.3.1: Cổ phiếu phổ thông"), securityClaimsReadings.equity[1]),
      online(pair("Pinto 1.3.2: Preferred stock", "Pinto 1.3.2: Cổ phiếu ưu đãi"), securityClaimsReadings.preferred[1]),
      online(pair("Pinto Chapter 1, §§4–5: Private and cross-border equity", "Pinto chương 1, mục 4–5: Cổ phần không niêm yết và đầu tư qua biên giới"), securityClaimsReadings.access[1]),
      online(pair("OpenStax §10.1: Characteristics of bonds", "OpenStax mục 10.1: Đặc điểm của trái phiếu"), securityClaimsReadings.debt[1]),
      online(pair("Investor.gov: Market and limit orders", "Investor.gov: Lệnh thị trường và lệnh giới hạn"), securityClaimsReadings.execution[1]),
      online(pair("SEC: How to read a 10-K or 10-Q", "SEC: Cách đọc hồ sơ 10-K và 10-Q"), securityClaimsReadings.filings[1]),
      online(pair("Pinto Chapter 1: Practice problems", "Pinto chương 1: Bài tập cuối chương"), securityClaimsReadings.problems[1]),
    ]), {
      id: "issuer-analysis-readings",
      title: pair("Issuer and industry analysis", "Phân tích doanh nghiệp và ngành"),
      items: [
        online(pair("CFA Institute: Industry and competitive analysis", "CFA Institute: Phân tích ngành và sức ép cạnh tranh"), securityIssuerReadings.industry[1]),
        online(pair("CFA Institute: Business and revenue drivers", "CFA Institute: Mô hình kinh doanh và yếu tố chi phối doanh thu"), securityIssuerReadings.business[1]),
        online(pair("OpenStax §5.5: Statement of cash flows", "OpenStax mục 5.5: Báo cáo lưu chuyển tiền tệ"), securityIssuerReadings.financials[1]),
        online(pair("CFA Institute: Financial analysis techniques", "CFA Institute: Phương pháp phân tích tài chính"), securityIssuerReadings.ratios[1]),
        online(pair("OpenStax §6.1: Ratio comparisons and limits", "OpenStax mục 6.1: So sánh tỷ số và giới hạn"), securityIssuerReadings.methods[1]),
        online(pair("OpenStax Chapter 6: Review questions", "OpenStax chương 6: Câu hỏi ôn tập"), securityIssuerReadings.practice[1]),
        online(pair("Costco 2024: Filing date and index", "Costco 2024: Ngày nộp và mục lục hồ sơ"), securityIssuerReadings.index[1]),
        online(pair("Costco 2024: Management discussion", "Costco 2024: Giải trình của ban điều hành"), securityIssuerReadings.discussion[1]),
        online(pair("Costco 2024: Income statements", "Costco 2024: Báo cáo kết quả kinh doanh"), securityIssuerReadings.income[1]),
        online(pair("Costco 2024: Cash-flow statements", "Costco 2024: Báo cáo lưu chuyển tiền tệ"), securityIssuerReadings.cash[1]),
        online(pair("Costco 2024: Accounting policies", "Costco 2024: Chính sách kế toán"), securityIssuerReadings.notes[1]),
        online(pair("Costco: September earnings release", "Costco: Thông cáo kết quả tháng 9"), securityIssuerReadings.release[1]),
      ],
    }, {
      id: "valuation-foundations-readings",
      title: pair("Value, return and model choice", "Giá trị, tỷ suất sinh lời và cách chọn mô hình"),
      items: [
        online(pair("CFA Institute: Equity valuation concepts", "CFA Institute: Khái niệm định giá vốn cổ phần"), securityValuationReadings.foundations[1]),
        online(pair("CFA Institute: Valuation applications and process", "CFA Institute: Ứng dụng và quy trình định giá"), securityValuationReadings.process[1]),
        online(pair("OpenStax §15.1: Individual asset returns", "OpenStax mục 15.1: Tỷ suất sinh lời của một tài sản"), securityValuationReadings.holding[1]),
        online(pair("OpenStax §15.3: The CAPM benchmark", "OpenStax mục 15.3: Tỷ suất yêu cầu theo CAPM"), securityValuationReadings.required[1]),
        online(pair("OpenStax §18.5: Growth and cash forecasting", "OpenStax mục 18.5: Tăng trưởng và dự báo dòng tiền"), securityValuationReadings.forecast[1]),
        online(pair("OpenStax Chapter 15: Review questions", "OpenStax chương 15: Câu hỏi ôn tập"), securityValuationReadings.practice[1]),
        online(pair("OpenStax Chapter 15: Problems", "OpenStax chương 15: Bài tập"), securityValuationReadings.problems[1]),
      ],
    }, {
      id: "dividend-valuation-readings",
      title: pair("Dividends and equity valuation", "Cổ tức và định giá cổ phiếu"),
      items: [
        online(pair("CFA Institute: Dividends and share repurchases", "CFA Institute: Cổ tức và mua lại cổ phiếu"), securityDividendsReadings.payout[1]),
        online(pair("OpenStax §11.2: Dividend discount models", "OpenStax mục 11.2: Mô hình chiết khấu cổ tức"), securityDividendsReadings.gordon[1]),
        online(pair("CFA Institute: Discounted dividend valuation", "CFA Institute: Định giá bằng chiết khấu cổ tức"), securityDividendsReadings.stages[1]),
        online(pair("OpenStax Chapter 11: Problems", "OpenStax chương 11: Bài tập"), securityDividendsReadings.practice[1]),
      ],
    }, {
      id: "cash-flow-valuation-readings",
      title: pair("Free cash flow and terminal value", "Dòng tiền tự do và giá trị cuối kỳ"),
      items: [
        online(pair("OpenStax §5.6: Free cash flow to the firm", "OpenStax mục 5.6: Dòng tiền tự do của doanh nghiệp"), securityCashFlowReadings.cash[1]),
        online(pair("CFA Institute: Firm and equity cash flows", "CFA Institute: Dòng tiền của doanh nghiệp và của cổ đông"), securityCashFlowReadings.equity[1]),
        online(pair("OpenStax §17.3: Weighted average cost of capital", "OpenStax mục 17.3: Chi phí vốn bình quân gia quyền"), securityCashFlowReadings.wacc[1]),
        online(pair("Damodaran: Growth and reinvestment in terminal value", "Damodaran: Tăng trưởng và tái đầu tư khi tính giá trị cuối kỳ"), securityCashFlowReadings.terminal[1]),
        online(pair("OpenStax Chapter 17: Problems", "OpenStax chương 17: Bài tập"), securityCashFlowReadings.practice[1]),
      ],
    }, {
      id: "comparative-valuation-readings",
      title: pair("Multiples and residual income", "Hệ số định giá và thu nhập thặng dư"),
      items: [
        online(pair("OpenStax §11.1: Price ratios", "OpenStax mục 11.1: Các hệ số giá"), securityComparativeReadings.ratios[1]),
        online(pair("CFA Institute: Market-based multiples", "CFA Institute: Hệ số định giá theo thị trường"), securityComparativeReadings.multiples[1]),
        online(pair("CFA Institute: Residual income", "CFA Institute: Thu nhập thặng dư"), securityComparativeReadings.residual[1]),
        online(pair("CFA Institute: Private company valuation", "CFA Institute: Định giá công ty tư nhân"), securityComparativeReadings.private[1]),
        online(pair("OpenStax Chapter 11: Review questions", "OpenStax chương 11: Câu hỏi ôn tập"), securityComparativeReadings.practice[1]),
      ],
    }, {
      id: "bond-pricing-readings",
      title: pair("Bond pricing and yield curves", "Định giá trái phiếu và đường cong lợi suất"),
      items: [
        online(pair("Wiley preview: Bond features", "Bản đọc thử Wiley: Điều khoản trái phiếu"), securityBondPricingReadings.structure[1]),
        online(pair("OpenStax §10.2: Bond valuation", "OpenStax mục 10.2: Định giá trái phiếu"), securityBondPricingReadings.price[1]),
        online(pair("CFA Institute: Bond prices and accrued interest", "CFA Institute: Giá trái phiếu và lãi dồn tích"), securityBondPricingReadings.quotes[1]),
        online(pair("CFA Institute: Yield and spread measures", "CFA Institute: Lợi suất và chênh lệch lợi suất"), securityBondPricingReadings.yield[1]),
        online(pair("CFA Institute: Spot, par and forward curves", "CFA Institute: Đường cong giao ngay, ngang mệnh giá và kỳ hạn"), securityBondPricingReadings.curve[1]),
        online(pair("OpenStax Chapter 10: Bond problems", "OpenStax chương 10: Bài tập trái phiếu"), securityBondPricingReadings.practice[1]),
      ],
    }, {
      id: "bond-risk-readings",
      title: pair("Duration, convexity and credit", "Duration, độ lồi và rủi ro tín dụng"),
      items: [
        online(pair("CFA Institute: Bond duration and PVBP", "CFA Institute: Duration và PVBP"), securityBondRiskReadings.duration[1]),
        online(pair("CFA Institute: Bond convexity", "CFA Institute: Độ lồi trái phiếu"), securityBondRiskReadings.convexity[1]),
        online(pair("CFA Institute: Curve-based risk measures", "CFA Institute: Rủi ro theo đường cong"), securityBondRiskReadings.curve[1]),
        online(pair("CFA Institute: Default and loss severity", "CFA Institute: Vỡ nợ và mức tổn thất"), securityBondRiskReadings.credit[1]),
        online(pair("CFA Institute: Corporate credit analysis", "CFA Institute: Phân tích tín dụng doanh nghiệp"), securityBondRiskReadings.issuer[1]),
        online(pair("OpenStax Chapter 6: Interest-coverage practice", "OpenStax chương 6: Bài tính hệ số trả lãi"), securityBondRiskReadings.practice[1]),
      ],
    }],
  },
  [corporateFinanceId]: {
    book: corporateFinanceBook,
    groups: [onlineGroup([
      online(pair("1.2: The financial manager's role", "1.2: Vai trò của người quản lý tài chính"), financeFoundationsReadings.decisions[1]),
      online(pair("5.5: The statement of cash flows", "5.5: Báo cáo lưu chuyển tiền tệ"), financeFoundationsReadings.cashStatement[1]),
      online(pair("19.1: Working capital", "19.1: Vốn lưu động"), financeFoundationsReadings.workingCapital[1]),
      online(pair("5.6: Operating cash and free cash to the firm", "5.6: Dòng tiền kinh doanh và dòng tiền tự do"), financeFoundationsReadings.firmCash[1]),
      online(pair("Chapter 5: Cash-flow summary", "Chương 5: Tóm tắt về dòng tiền"), financeFoundationsReadings.practice[1]),
      online(pair("7.2: Compounding and discounting", "7.2: Ghép lãi và chiết khấu"), financeTimeValueReadings.single[1]),
      online(pair("7.3: Set up a dated comparison", "7.3: Lập trục thời gian để so sánh"), financeTimeValueReadings.timeline[1]),
      online(pair("8.2: Annuity timing", "8.2: Thời điểm trả niên kim"), financeTimeValueReadings.annuity[1]),
      online(pair("8.1: Level and growing perpetuities", "8.1: Dòng tiền vĩnh viễn đều và tăng đều"), financeTimeValueReadings.perpetuity[1]),
      online(pair("8.4: Nominal and effective rates", "8.4: Lãi suất danh nghĩa và hiệu dụng"), financeTimeValueReadings.rates[1]),
      online(pair("8.3: Loan amortization", "8.3: Lịch trả nợ gốc và lãi"), financeTimeValueReadings.loan[1]),
      online(pair("Chapter 8: Practice problems", "Chương 8: Bài tập"), financeTimeValueReadings.practice[1]),
      online(pair("16.2: Net present value", "16.2: Giá trị hiện tại ròng"), financeBudgetReadings.npv[1]),
      online(pair("16.1: The payback period", "16.1: Thời gian hoàn vốn"), financeBudgetReadings.payback[1]),
      online(pair("16.3: Internal rate of return", "16.3: Tỷ suất hoàn vốn nội bộ"), financeBudgetReadings.irr[1]),
      online(pair("16.5: Choosing between projects", "16.5: Lựa chọn giữa các dự án"), financeBudgetReadings.choices[1]),
      online(pair("Damodaran: Incremental cash flows", "Damodaran: Dòng tiền tăng thêm"), financeBudgetReadings.incremental[1]),
      online(pair("Chapter 16: Practice problems", "Chương 16: Bài tập"), financeBudgetReadings.practice[1]),
      online(pair("18.5: Scenario and sensitivity analysis", "18.5: Phân tích kịch bản và độ nhạy"), financeRiskReadings.scenarios[1]),
      online(pair("Damodaran: NPV break-even", "Damodaran: Ngưỡng NPV bằng 0"), financeRiskReadings.breakEven[1]),
      online(pair("Managerial Accounting 3.5: Operating leverage", "Kế toán quản trị 3.5: Đòn bẩy hoạt động"), financeRiskReadings.leverage[1]),
      online(pair("15.1: Individual asset returns", "15.1: Tỷ suất sinh lời của một tài sản"), financeRiskReadings.returns[1]),
      online(pair("13.5: Probability-weighted outcomes", "13.5: Tính kỳ vọng theo xác suất"), financeRiskReadings.probability[1]),
      online(pair("15.2: Portfolio risk and diversification", "15.2: Rủi ro danh mục và đa dạng hóa"), financeRiskReadings.portfolio[1]),
      online(pair("15.3: Beta and CAPM", "15.3: Beta và CAPM"), financeRiskReadings.capm[1]),
      online(pair("Chapter 15: Practice problems", "Chương 15: Bài tập"), financeRiskReadings.practice[1]),
      online(pair("10.2: Bond price and yield", "10.2: Giá và lợi suất trái phiếu"), financeValuationReadings.debt[1]),
      online(pair("17.2: Costs of debt and equity", "17.2: Chi phí nợ và vốn chủ sở hữu"), financeValuationReadings.costs[1]),
      online(pair("11.2: Dividend discount models", "11.2: Mô hình chiết khấu cổ tức"), financeValuationReadings.dividends[1]),
      online(pair("17.3: Weighted average cost of capital", "17.3: Chi phí sử dụng vốn bình quân gia quyền"), financeValuationReadings.wacc[1]),
      online(pair("Damodaran: Project hurdle rates", "Damodaran: Tỷ suất yêu cầu của dự án"), financeValuationReadings.hurdle[1]),
      online(pair("Damodaran: Firm and equity valuation", "Damodaran: Định giá doanh nghiệp và vốn chủ sở hữu"), financeValuationReadings.bridge[1]),
      online(pair("Damodaran: Terminal value", "Damodaran: Giá trị cuối kỳ"), financeValuationReadings.terminal[1]),
      online(pair("Chapter 17: Practice problems", "Chương 17: Bài tập"), financeValuationReadings.practice[1]),
      online(pair("17.6: Alternative funding sources", "17.6: Các nguồn vốn thay thế"), financeStructureReadings.raising[1]),
      online(pair("Financial Accounting 14.1: Issuing shares", "Kế toán tài chính 14.1: Phát hành cổ phiếu"), financeStructureReadings.rights[1]),
      online(pair("17.4: Capital structure and leverage", "17.4: Cơ cấu vốn và đòn bẩy"), financeStructureReadings.leverage[1]),
      online(pair("17.5: Tax shields and financial distress", "17.5: Lợi ích thuế và kiệt quệ tài chính"), financeStructureReadings.distress[1]),
      online(pair("Financial Accounting 14.3: Cash dividends", "Kế toán tài chính 14.3: Cổ tức bằng tiền"), financeStructureReadings.dividend[1]),
      online(pair("Damodaran: Dividends and buybacks", "Damodaran: Cổ tức và mua lại cổ phiếu"), financeStructureReadings.repurchase[1]),
      online(pair("Damodaran: Residual payout", "Damodaran: Chi trả phần tiền còn lại"), financeStructureReadings.practice[1]),
      online(pair("18.4: Linked financial forecasts", "18.4: Liên kết các báo cáo dự báo"), financeLiquidityReadings.forecast[1]),
      online(pair("19.6: Cash budget", "19.6: Ngân sách tiền"), financeLiquidityReadings.budget[1]),
      online(pair("19.2: Trade credit", "19.2: Tín dụng nhà cung cấp"), financeLiquidityReadings.credit[1]),
      online(pair("19.4: Receivables management", "19.4: Quản lý khoản phải thu"), financeLiquidityReadings.receivables[1]),
      online(pair("19.5: Inventory management", "19.5: Quản lý tồn kho"), financeLiquidityReadings.inventory[1]),
      online(pair("19.3: Cash management", "19.3: Quản lý tiền"), financeLiquidityReadings.financing[1]),
      online(pair("Chapter 19: Review questions", "Chương 19: Câu hỏi ôn tập"), financeLiquidityReadings.practice[1]),
    ])],
  },
  [accountingId]: {
    book: accountingTextbook,
    // The original English excerpts are separate from localized course notes.
    groups: [onlineGroup([
      online(pair("1.1: Financial and managerial accounting", "1.1: Kế toán tài chính và kế toán quản trị"), accountingFoundationsReadings.purpose[1]),
      online(pair("1.4: Who uses accounting information?", "1.4: Ai dùng thông tin kế toán?"), accountingFoundationsReadings.roles[1]),
      online(pair("2.1: The four financial statements", "2.1: Bốn báo cáo tài chính"), accountingFoundationsReadings.statements[1]),
      online(pair("2.2: Financial statement elements", "2.2: Các khoản mục trên báo cáo tài chính"), accountingFoundationsReadings.elements[1]),
      online(pair("2.3: Preparing linked financial statements", "2.3: Lập và đối chiếu báo cáo tài chính"), accountingFoundationsReadings.preparation[1]),
      online(pair("Chapter 2: Exercise Set A", "Chương 2: Bộ bài tập A"), accountingFoundationsReadings.practice[1]),
      online(pair("3.2: Account types and normal balances", "3.2: Loại tài khoản và bên có số dư thông thường"), accountingTransactionReadings.equation[1]),
      online(pair("3.3: Early steps in the accounting cycle", "3.3: Các bước đầu của chu trình kế toán"), accountingTransactionReadings.cycle[1]),
      online(pair("3.4: Analyzing transactions", "3.4: Phân tích nghiệp vụ"), accountingTransactionReadings.analysis[1]),
      online(pair("3.5: Journal entries and ledger posting", "3.5: Định khoản và chuyển sổ cái"), accountingTransactionReadings.journal[1]),
      online(pair("3.6: Preparing a trial balance", "3.6: Lập bảng cân đối thử"), accountingTransactionReadings.trial[1]),
      online(pair("Chapter 3: Exercise Set A", "Chương 3: Bộ bài tập A"), accountingTransactionReadings.practice[1]),
      online(pair("4.1: Which period should recognize the activity?", "4.1: Xác định đúng kỳ ghi nhận"), accountingAdjustmentReadings.cutOff[1]),
      online(pair("4.2: Accruals and deferrals", "4.2: Khoản dồn tích và khoản trả trước"), accountingAdjustmentReadings.types[1]),
      online(pair("4.3: Recording adjustments and depreciation", "4.3: Ghi bút toán điều chỉnh và khấu hao"), accountingAdjustmentReadings.posting[1]),
      online(pair("4.4: Preparing the adjusted trial balance", "4.4: Lập bảng cân đối thử sau điều chỉnh"), accountingAdjustmentReadings.balance[1]),
      online(pair("Chapter 4: Exercise Set A", "Chương 4: Bộ bài tập A"), accountingAdjustmentReadings.practice[1]),
      online(pair("5.1: Closing temporary accounts", "5.1: Kết chuyển các tài khoản tạm thời"), accountingClosingReadings.entries[1]),
      online(pair("5.2: Checking the post-closing trial balance", "5.2: Kiểm tra bảng cân đối thử sau khóa sổ"), accountingClosingReadings.trial[1]),
      online(pair("5.4: The accounting cycle from start to finish", "5.4: Toàn bộ chu trình kế toán"), accountingClosingReadings.cycle[1]),
      online(pair("Chapter 5: Exercise Set A", "Chương 5: Bộ bài tập A"), accountingClosingReadings.practice[1]),
      online(pair("6.1: Merchandising and gross profit", "6.1: Hoạt động thương mại và lợi nhuận gộp"), accountingInventoryReadings.commerce[1]),
      online(pair("6.2: Perpetual and periodic inventory", "6.2: Kê khai thường xuyên và kiểm kê định kỳ"), accountingInventoryReadings.systems[1]),
      online(pair("6.3: Recording merchandise purchases", "6.3: Ghi sổ mua hàng hóa"), accountingInventoryReadings.purchases[1]),
      online(pair("6.4: Recording sales and returns", "6.4: Ghi sổ bán hàng và hàng trả lại"), accountingInventoryReadings.sales[1]),
      online(pair("10.1: Cost-flow assumptions", "10.1: Giả định tính giá xuất kho"), accountingInventoryReadings.assumptions[1]),
      online(pair("10.2: Periodic inventory costing", "10.2: Tính giá theo kiểm kê định kỳ"), accountingInventoryReadings.periodic[1]),
      online(pair("10.3: Perpetual inventory costing", "10.3: Tính giá theo kê khai thường xuyên"), accountingInventoryReadings.perpetual[1]),
      online(pair("Chapter 10: Exercise Set A", "Chương 10: Bộ bài tập A"), accountingInventoryReadings.practice[1]),
      online(pair("8.2: What internal controls do", "8.2: Mục đích của kiểm soát nội bộ"), accountingCashReadings.controls[1]),
      online(pair("8.3: Separating duties and checking evidence", "8.3: Phân công nhiệm vụ và kiểm tra chứng từ"), accountingCashReadings.roles[1]),
      online(pair("8.6: Bank reconciliation and posting", "8.6: Đối chiếu ngân hàng và ghi sổ"), accountingCashReadings.reconciliation[1]),
      online(pair("9.2: Aging, allowance and write-offs", "9.2: Tuổi nợ, dự phòng và xóa sổ"), accountingCashReadings.allowance[1]),
      online(pair("Chapter 8: Exercise Set A", "Chương 8: Bộ bài tập A"), accountingCashReadings.bankPractice[1]),
      online(pair("Chapter 9: Exercise Set A", "Chương 9: Bộ bài tập A"), accountingCashReadings.allowancePractice[1]),
      online(pair("11.2: Capitalized costs and expenses", "11.2: Nguyên giá và chi phí trong kỳ"), accountingCapitalReadings.cost[1]),
      online(pair("11.3: Depreciation and partial periods", "11.3: Khấu hao và thời gian sử dụng không trọn kỳ"), accountingCapitalReadings.depreciation[1]),
      online(pair("12.1: What makes a liability current?", "12.1: Xác định nợ ngắn hạn"), accountingCapitalReadings.liability[1]),
      online(pair("12.4: Accruing and paying note interest", "12.4: Ghi nhận và trả lãi vay"), accountingCapitalReadings.interest[1]),
      online(pair("13.4: Loan and bond payment schedules", "13.4: Lịch trả của khoản vay và trái phiếu"), accountingCapitalReadings.longDebt[1]),
      online(pair("14.2: Share issuance examples", "14.2: Ví dụ phát hành cổ phần"), accountingCapitalReadings.shares[1]),
      online(pair("14.3: Cash dividend examples", "14.3: Ví dụ cổ tức tiền mặt"), accountingCapitalReadings.dividends[1]),
      online(pair("Chapter 11: Exercise Set A", "Chương 11: Bộ bài tập A"), accountingCapitalReadings.assetPractice[1]),
      online(pair("Chapter 14: Exercise Set A", "Chương 14: Bộ bài tập A"), accountingCapitalReadings.equityPractice[1]),
      online(pair("16.1: What the cash-flow statement explains", "16.1: Mục đích của báo cáo lưu chuyển tiền tệ"), accountingCashFlowReadings.purpose[1]),
      online(pair("16.2: Operating, investing and financing", "16.2: Dòng tiền kinh doanh, đầu tư và tài chính"), accountingCashFlowReadings.categories[1]),
      online(pair("16.3: Indirect operating cash flow", "16.3: Dòng tiền kinh doanh theo phương pháp gián tiếp"), accountingCashFlowReadings.indirect[1]),
      online(pair("16.6: Direct operating cash flow", "16.6: Dòng tiền kinh doanh theo phương pháp trực tiếp"), accountingCashFlowReadings.direct[1]),
      online(pair("Appendix A: Financial statement analysis", "Phụ lục A: Phân tích báo cáo tài chính"), accountingCashFlowReadings.ratios[1]),
      online(pair("Chapter 16: Exercise Set A", "Chương 16: Bộ bài tập A"), accountingCashFlowReadings.practice[1]),
    ])],
  },
  [econometricsTwoId]: {
    book: advancedEconometricsBook,
    groups: [onlineGroup([
      online(pair("Chapter 1: Design-based motivation", "Chương 1: Vì sao thiết kế nghiên cứu quan trọng"), advancedEconometricsBook.url + "01-introduction"),
      online(pair("Chapter 3: Potential outcomes", "Chương 3: Kết quả tiềm năng"), potentialOutcomesChapter + "#potential-outcomes"),
      online(pair("Chapter 3: Randomization", "Chương 3: Phân bổ ngẫu nhiên"), potentialOutcomesChapter + "#randomization"),
      online(pair("Chapter 3: Exact randomization inference", "Chương 3: Suy luận chính xác theo phân bổ"), potentialOutcomesChapter + "#randomization-inference"),
      online(pair("Chapter 4: DAG notation", "Chương 4: Ký hiệu đồ thị nhân quả"), graphsChapter + "#introduction-to-dag-notation"),
      online(pair("Chapter 4: Backdoor adjustment", "Chương 4: Điều chỉnh qua đường cửa sau"), graphsChapter + "#backdoor-criterion"),
      online(pair("Chapter 4: Collider bias", "Chương 4: Sai lệch do biến hội tụ"), graphsChapter + "#collider-bias"),
      online(pair("Chapter 5: Identification and support", "Chương 5: Nhận diện và vùng chồng lấp"), overlapChapter + "#identification-assumptions"),
      online(pair("Chapter 5: Exact matching", "Chương 5: Ghép chính xác"), overlapChapter + "#exact-matching"),
      online(pair("Chapter 5: Inverse probability weighting", "Chương 5: Trọng số xác suất nghịch đảo"), overlapChapter + "#estimation-with-inverse-probability-weighting"),
      online(pair("Chapter 5: Regression adjustment", "Chương 5: Điều chỉnh bằng hồi quy"), overlapChapter + "#regression-adjustment"),
      online(pair("Chapter 6: Continuity at the cutoff", "Chương 6: Tính liên tục tại ngưỡng"), discontinuityChapter + "#smoothness-assumption"),
      online(pair("Chapter 6: Estimation and inference", "Chương 6: Ước lượng và suy luận"), discontinuityChapter + "#estimation"),
      online(pair("Chapter 6: Diagnostic checks", "Chương 6: Kiểm tra chẩn đoán"), discontinuityChapter + "#challenges-to-identification"),
      online(pair("Chapter 7: The Wald estimator", "Chương 7: Ước lượng Wald"), instrumentsChapter + "#iv-and-the-wald-estimator"),
      online(pair("Chapter 7: Two-stage least squares", "Chương 7: Bình phương tối thiểu hai giai đoạn"), instrumentsChapter + "#two-stage-least-squares"),
      online(pair("Chapter 7: Weak instruments and local effects", "Chương 7: Công cụ yếu và tác động cục bộ"), instrumentsChapter + "#weak-instruments"),
      online(pair("Chapter 7: Fuzzy discontinuity", "Chương 7: Hồi quy gián đoạn ngưỡng mềm"), instrumentsChapter + "#fuzzy-rdd"),
      online(pair("Chapter 8: Panel data structure", "Chương 8: Cấu trúc dữ liệu bảng"), panelChapter + "#matrix-notation"),
      online(pair("Chapter 8: Fixed effects", "Chương 8: Hiệu ứng cố định"), panelChapter + "#fixed-effects-regression"),
      online(pair("Chapter 8: Limits of fixed effects", "Chương 8: Giới hạn của hiệu ứng cố định"), panelChapter + "#do-not-use-fixed-effects-for-these-things"),
      online(pair("Chapter 9: Four means and the DiD contrast", "Chương 9: Bốn trung bình và phép tính sai biệt kép"), didChapter + "#four-averages-and-three-subtractions"),
      online(pair("Chapter 9: Parallel trends and anticipation", "Chương 9: Xu hướng song song và phản ứng sớm"), didChapter + "#potential-outcomes-and-identification"),
      online(pair("Chapter 9: Falsification and inference", "Chương 9: Kiểm tra giả dược và suy luận"), didChapter + "#the-importance-of-falsifications-in-diff-in-diff"),
      online(pair("Chapter 10: Timing and TWFE comparisons", "Chương 10: Thời điểm và các phép so trong hồi quy hai chiều"), staggeredChapter + "#bacons-twfe-decomposition"),
      online(pair("Chapter 10: Cohort-time effects and aggregation", "Chương 10: Tác động theo nhóm–kỳ và cách gộp"), staggeredChapter + "#aggregating-building-blocks-with-callaway-and-santanna-cs"),
      online(pair("Chapter 10: Event-study sensitivity", "Chương 10: Độ nhạy của nghiên cứu sự kiện"), staggeredChapter + "#checking-for-robustness-in-the-event-study"),
      online(pair("Chapter 11: Classical synthetic control", "Chương 11: Đối chứng tổng hợp cổ điển"), syntheticChapter + "#formalization"),
      online(pair("Chapter 11: Placebo comparisons", "Chương 11: Phép so giả dược"), syntheticChapter + "#inference-with-synthetic-control"),
      online(pair("Chapter 11: Imperfect fit and augmentation", "Chương 11: Độ khớp chưa tốt và đối chứng tăng cường"), syntheticChapter + "#addressing-imperfect-pretreatment-fit-in-synthetic-control"),
      online(pair("Time-series companion: Stochastic trends", "Đọc thêm về chuỗi thời gian: Xu hướng ngẫu nhiên"), timeSeriesReadings.trends),
      online(pair("Time-series companion: Structural breaks", "Đọc thêm về chuỗi thời gian: Điểm gãy cấu trúc"), timeSeriesReadings.breaks),
      online(pair("Time-series companion: Rolling forecast origins", "Đọc thêm về chuỗi thời gian: Mốc dự báo cuốn chiếu"), timeSeriesReadings.rolling),
      online(pair("Time-series companion: Distributed lags", "Đọc thêm về chuỗi thời gian: Độ trễ phân phối"), timeSeriesReadings.dynamic),
      online(pair("Time-series companion: HAC standard errors", "Đọc thêm về chuỗi thời gian: Sai số chuẩn HAC"), timeSeriesReadings.hac),
    ])],
  },
  econometrics: {
    book: { ...econometricsTextbook, optionalPublisherAccess: true },
    groups: [
      onlineGroup([
        online(
          pair(
            "Hanck et al., Ch. 4: Simple regression",
            "Hanck và cộng sự, chương 4: Hồi quy đơn",
          ),
          `${econometricsCompanion}4-lrwor.html`,
        ),
        online(
          pair(
            "Hanck et al., Ch. 10: Panel data",
            "Hanck và cộng sự, chương 10: Dữ liệu bảng",
          ),
          `${econometricsCompanion}10-rwpd.html`,
        ),
        online(
          pair(
            "Hanck et al., Ch. 11: Binary outcomes",
            "Hanck và cộng sự, chương 11: Kết quả nhị phân",
          ),
          `${econometricsCompanion}11-rwabdv.html`,
        ),
      ]),
    ],
  },
  "macroeconomics-2": {
    book: {
      author: "CORE Econ",
      title: "The Economy 2.0: Macroeconomics",
      url: `${core}0-3-contents.html`,
    },
    groups: [
      onlineGroup([
        online(
          pair("Consumption over time", "Tiêu dùng theo thời gian"),
          `${core}03-aggregate-demand-09-smooth-consumption.html`,
        ),
        online(
          pair(
            "The multiplier and fiscal policy",
            "Số nhân và chính sách tài khóa",
          ),
          `${core}05-macroeconomic-policy-07-multiplier-and-fiscal-policy.html`,
        ),
        online(
          pair(
            "Money creation in a modern economy",
            "Quá trình tạo tiền trong nền kinh tế hiện đại",
          ),
          `${core}06-financial-sector-08-money-creation-in-modern-economy.html`,
        ),
        online(
          pair(
            "Capital accumulation and growth",
            "Tích lũy vốn và tăng trưởng",
          ),
          `${core}09-uneven-development-04-capital-accumulation-growth-rate.html`,
        ),
      ]),
    ],
  },
  "large-scale-data-analytics": {
    book: {
      author: "Jean-Georges Perrin",
      title: "Spark in Action",
      edition: pair("Second edition, 2020", "Ấn bản thứ hai, 2020"),
      url: "https://www.manning.com/books/spark-in-action-second-edition",
      optionalPublisherAccess: true,
    },
    groups: [
      {
        id: "big-data-spark-reference-excerpts",
        title: pair("Downloadable Spark 3.5.10 references", "Tài liệu Spark 3.5.10 tải về"),
        items: Object.values(bigDataAuditReadings).map(download),
      },
      onlineGroup([
        online(
          pair(
            "Chapter 3: Spark DataFrames and schemas",
            "Chương 3: DataFrame và cấu trúc dữ liệu trong Spark",
          ),
          sparkChapter + "3",
        ),
        online(
          pair("Spark SQL: Joining tables", "Spark SQL: Nối bảng"),
          "https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-join.html",
        ),
        online(
          pair("Spark SQL: Window functions", "Spark SQL: Hàm cửa sổ"),
          "https://spark.apache.org/docs/3.5.10/sql-ref-syntax-qry-select-window.html",
        ),
      ]),
    ],
  },
  "crowdfunding-and-crowd-markets": {
    book: crowdTextbook,
    groups: [
      {
        id: "crowdfunding-textbook-excerpts",
        title: pair("Selected textbook PDFs", "Các phần trích giáo trình (PDF)"),
        items: Object.values(crowdAuditReadings).map(download),
      },
      onlineGroup([
        online(
          pair(
            "Chapter 2: Crowdfunding models and choices",
            "Chương 2: Các mô hình và cách chọn hình thức gọi vốn",
          ),
          crowdChapter + "2",
        ),
        online(
          pair(
            "Chapter 4: Lending crowdfunding",
            "Chương 4: Gọi vốn cộng đồng dưới hình thức cho vay",
          ),
          crowdChapter + "4",
        ),
        online(
          pair(
            "Chapter 5: Equity crowdfunding",
            "Chương 5: Gọi vốn cộng đồng để đổi lấy cổ phần",
          ),
          crowdChapter + "5",
        ),
        online(
          pair(
            "Chapter 6: Reward-based crowdfunding",
            "Chương 6: Gọi vốn cộng đồng có phần thưởng",
          ),
          crowdChapter + "6",
        ),
      ]),
    ],
  },
  "business-analysis": {
    book: { ...baTextbook, optionalPublisherAccess: true },
    groups: [
      {
        id: "ba-open-textbook-excerpts",
        title: pair("Companion textbook excerpts", "Trích đoạn giáo trình bổ sung"),
        detail: "David T. Bourgeois, Information Systems for Business and Beyond (Saylor, 2014; CC BY 3.0).",
        items: (Object.keys(baAudit) as BAAuditUnit[]).map((unit) => ({
          label: baAudit[unit].reading,
          pdf: baAuditDownload(unit),
        })),
      },
      onlineGroup([
        online(
          pair(
            "IIBA: The Business Analysis Standard",
            "IIBA: Chuẩn phân tích nghiệp vụ",
          ),
          "https://www.iiba.org/globalassets/business-analysis-resources/the-business-analysis-standard/files/the-business-analysis-standard.pdf",
        ),
      ]),
    ],
  },
  [bisCourseId]: {
    book: bisTextbook,
    groups: [
      {
        id: "bis-open-textbook-excerpts",
        title: pair("Open companion textbook excerpts", "Trích đoạn giáo trình bổ sung mở"),
        detail: "David T. Bourgeois, Information Systems for Business and Beyond (Saylor, 2014; CC BY 3.0).",
        items: Object.values(bisExcerpts),
      },
      onlineGroup([
        online(
          pair("SAP Learning: Business process integration", "SAP Learning: Tích hợp quy trình nghiệp vụ"),
          bisOpen.processes[1],
        ),
        online(pair("SAP Learning: Procurement", "SAP Learning: Mua hàng"), bisOpen.procurement[1]),
        online(
          pair("SAP Learning: Customer billing", "SAP Learning: Lập hóa đơn khách hàng"),
          bisOpen.billing[1],
        ),
        online(
          pair("SAP Learning: Material requirements planning", "SAP Learning: Hoạch định nhu cầu vật tư"),
          bisOpen.planning[1],
        ),
      ]),
    ],
  },
  sql: {
    book: {
      author: "Anthony DeBarros",
      title: "Practical SQL",
      url: sqlBook.page,
      edition: pair("2nd edition (2022)", "Ấn bản thứ hai (2022)"),
    },
    groups: [
      onlineGroup([
        online(
          pair(
            "Chapter 3: Beginning Data Exploration with SELECT (publisher sample)",
            "Chương 3: Khám phá dữ liệu bằng SELECT (bản đọc thử của nhà xuất bản)",
          ),
          sqlBook.chapter3,
        ),
        online(
          pair("PostgreSQL 16: Querying a table", "PostgreSQL 16: Truy vấn một bảng"),
          pgDocs("tutorial-select"),
        ),
        online(
          pair("PostgreSQL 16: Numeric types", "PostgreSQL 16: Các kiểu số"),
          pgDocs("datatype-numeric"),
        ),
        online(
          pair("PostgreSQL 16: CSV import with COPY", "PostgreSQL 16: Nhập CSV bằng COPY"),
          pgDocs("sql-copy"),
        ),
        online(
          pair("PostgreSQL 16: Joining tables", "PostgreSQL 16: Nối bảng"),
          pgDocs("tutorial-join"),
        ),
        online(
          pair("PostgreSQL 16: Table constraints", "PostgreSQL 16: Ràng buộc của bảng"),
          pgDocs("ddl-constraints"),
        ),
        online(
          pair(
            "PostgreSQL 16: Grouping, aggregates and group filters",
            "PostgreSQL 16: Gộp nhóm, hàm tổng hợp và lọc nhóm",
          ),
          pgDocs("tutorial-agg"),
        ),
        online(
          pair(
            "PostgreSQL 16: Date and time types",
            "PostgreSQL 16: Kiểu dữ liệu ngày và thời gian",
          ),
          pgDocs("datatype-datetime"),
        ),
        online(
          pair(
            "PostgreSQL 16: Window functions",
            "PostgreSQL 16: Hàm cửa sổ",
          ),
          pgDocs("tutorial-window"),
        ),
        online(
          pair("PostgreSQL 16: Using EXPLAIN", "PostgreSQL 16: Đọc kế hoạch với EXPLAIN"),
          pgDocs("using-explain"),
        ),
      ]),
    ],
  },
  [dataVisualizationId]: {
    book: visualBook,
    groups: [onlineGroup([
      online(pair("Chapter 2: Visual encodings", "Chương 2: Cách biểu diễn dữ liệu"), visualBook.url + "aesthetic-mapping.html"),
      online(pair("Chapter 3: Coordinate systems and axes", "Chương 3: Hệ tọa độ và trục"), visualBook.url + "coordinate-systems-axes.html"),
      online(pair("Chapter 4: Color scales", "Chương 4: Thang màu"), visualBook.url + "color-basics.html"),
      online(pair("Chapter 6: Visualizing amounts", "Chương 6: Biểu diễn số lượng"), visualBook.url + "visualizing-amounts.html"),
      online(pair("Chapter 10: Visualizing proportions", "Chương 10: Biểu diễn tỷ trọng"), visualBook.url + "visualizing-proportions.html"),
      online(pair("Chapter 11: Nested proportions", "Chương 11: Tỷ trọng trong nhóm lồng nhau"), visualBook.url + "nested-proportions.html"),
      online(pair("Chapter 7: Histograms and density plots", "Chương 7: Histogram và đồ thị mật độ"), visualBook.url + "histograms-density-plots.html"),
      online(pair("Chapter 8: ECDF and Q–Q plots", "Chương 8: ECDF và đồ thị Q–Q"), visualBook.url + "ecdf-qq.html"),
      online(pair("Chapter 9: Compare distributions", "Chương 9: So sánh nhiều phân bố"), visualBook.url + "boxplots-violins.html"),
      online(pair("Chapter 12: Scatterplots and association", "Chương 12: Biểu đồ phân tán và mối liên hệ"), visualBook.url + "visualizing-associations.html"),
      online(pair("Chapter 16: Visualizing uncertainty", "Chương 16: Trực quan hóa độ bất định"), visualBook.url + "visualizing-uncertainty.html"),
      online(pair("Chapter 13: Time series", "Chương 13: Chuỗi thời gian"), visualBook.url + "time-series.html"),
      online(pair("Chapter 14: Trends and smoothing", "Chương 14: Xu hướng và làm trơn"), visualBook.url + "visualizing-trends.html"),
      online(pair("Chapter 21: Small multiples", "Chương 21: Biểu đồ nhiều ô"), visualBook.url + "multi-panel-figures.html"),
      online(pair("Chapter 18: Overlapping points", "Chương 18: Điểm chồng lấp"), visualBook.url + "overlapping-points.html"),
      online(pair("Chapter 19: Color pitfalls", "Chương 19: Lỗi thường gặp khi dùng màu"), visualBook.url + "color-pitfalls.html"),
      online(pair("Chapter 20: Redundant coding", "Chương 20: Biểu diễn bổ sung"), visualBook.url + "redundant-coding.html"),
      online(pair("Chapter 22: Titles, captions, and tables", "Chương 22: Tiêu đề, chú thích và bảng"), visualBook.url + "figure-titles-captions.html"),
      online(pair("Chapter 23: Context", "Chương 23: Ngữ cảnh của hình"), visualBook.url + "balance-data-context.html"),
      online(pair("Chapter 28: Reproducible figures", "Chương 28: Tái tạo biểu đồ"), visualBook.url + "choosing-visualization-software.html"),
      online(pair("Chapter 29: Communicating a finding", "Chương 29: Trình bày phát hiện"), visualBook.url + "telling-a-story.html"),
    ])],
  },
  [statisticsCourseId]: {
    book: openIntroStatistics,
    groups: [
      onlineGroup([
        online(pair("Chapter 1: Study design", "Chương 1: Thiết kế nghiên cứu"), statisticsBookPage(9)),
        online(pair("Chapter 2: Summarizing data", "Chương 2: Tóm tắt dữ liệu"), statisticsBookPage(43)),
        online(pair("Chapter 3: Probability", "Chương 3: Xác suất"), statisticsBookPage(89)),
        online(pair("Chapter 4: Distributions", "Chương 4: Các phân phối xác suất"), statisticsBookPage(147)),
        online(pair("Chapter 5: Foundations for inference", "Chương 5: Nền tảng suy luận thống kê"), statisticsBookPage(188)),
        online(pair("Chapter 6: Categorical inference", "Chương 6: Suy luận với dữ liệu phân loại"), statisticsBookPage(231)),
        online(pair("Chapter 7: Numerical inference", "Chương 7: Suy luận với dữ liệu định lượng"), statisticsBookPage(280)),
        online(pair("Chapter 8: Simple linear regression", "Chương 8: Hồi quy tuyến tính đơn"), statisticsBookPage(340)),
      ]),
    ],
  },
  "fintech-entrepreneurship": {
    book: { ...fintechTextbook, optionalPublisherAccess: true },
    groups: [
      {
        id: "fintech-textbook-sample",
        title: pair("Textbook sample", "Bản đọc mẫu của giáo trình"),
        items: [online(
          pair("Running Lean, 3e: Introduction (English PDF)", "Running Lean, ấn bản 3: Phần giới thiệu (PDF tiếng Anh)"),
          fintechSources.introductionPdf,
        )],
      },
      onlineGroup([
        online(
          pair("Running Lean: existing alternatives", "Running Lean: cách làm hiện tại của khách"),
          fintechSources.alternatives,
        ),
        online(
          pair("Running Lean: feasibility", "Running Lean: tính khả thi"),
          fintechSources.feasibility,
        ),
        online(
          pair("Running Lean: validation cycles", "Running Lean: các chu kỳ kiểm chứng"),
          fintechSources.validation,
        ),
        online(
          pair("Basel CRI10: bank credit-risk benchmark", "Basel CRI10: tài liệu tham khảo về rủi ro tín dụng ngân hàng"),
          fintechSources.credit,
        ),
        online(
          pair("Basel Principle 9: Exit plans and testing", "Basel, Nguyên tắc 9: Lập và thử kế hoạch rời đối tác"),
          fintechExitReading,
        ),
        online(
          pair("OpenStax: Lean startup (open access)", "OpenStax: Khởi nghiệp tinh gọn (đọc miễn phí)"),
          "https://openstax.org/books/entrepreneurship/pages/10-1-launching-the-imperfect-business-lean-startup",
        ),
      ]),
    ],
  },
  "web-design-and-security": {
    book: { ...webTextbook, optionalPublisherAccess: true },
    groups: [
      {
        id: "web-mdn-reference-excerpts",
        title: pair("Downloadable MDN companion readings", "Tài liệu bổ trợ MDN tải về"),
        items: Object.values(webAuditReadings).map(download),
      },
      onlineGroup([
        online(
          pair(
            "Learning Web Design: chapter map",
            "Learning Web Design: mục lục theo chương",
          ),
          "https://learningwebdesign.com/toc.html",
        ),
        online(
          pair(
            "MDN: open web development curriculum",
            "MDN: tài liệu phát triển web miễn phí",
          ),
          "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core",
        ),
      ]),
    ],
  },
  "basic-data-analysis": {
    book: {
      author: "Barbara Illowsky and Susan Dean",
      title: "Introductory Statistics 2e",
      url: "https://openstax.org/details/books/introductory-statistics-2e",
      edition: pair(
        "Primary textbook · OpenStax",
        "Giáo trình chính · OpenStax",
      ),
    },
    groups: [
      {
        id: "basic-data-selected-excerpts",
        title: pair("Assigned textbook excerpts", "Trích đoạn giáo trình được giao"),
        detail: "Illowsky and Dean (2023, CC BY 4.0) and Matthew A. North (2012, CC BY 3.0).",
        items: (Object.keys(dataAudit) as DataAuditUnit[]).map((unit) => ({
          label: dataAudit[unit].title,
          pdf: dataAuditPdf(unit),
        })),
      },
      onlineGroup([
        online(
          pair(
            "OpenStax §3.2: Independence and mutual exclusion",
            "OpenStax §3.2: Biến cố độc lập và xung khắc",
          ),
          statsChapter + "3-2-independent-and-mutually-exclusive-events",
        ),
        online(
          pair("OpenStax: Confidence intervals", "OpenStax: Khoảng tin cậy"),
          statsChapter +
            "8-1-a-single-population-mean-using-the-normal-distribution",
        ),
        online(
          pair(
            "OpenStax: Linear regression and correlation",
            "OpenStax: Hồi quy tuyến tính và tương quan",
          ),
          statsChapter + "12-3-the-regression-equation",
        ),
        online(
          pair(
            "Witten et al.: models and Weka (supplement)",
            "Witten và cộng sự: mô hình và Weka (bổ trợ)",
          ),
          "https://ml.cms.waikato.ac.nz/weka/book.html",
        ),
      ]),
    ],
  },
  [researchMethodsId]: {
    book: researchTextbook,
    groups: [
      {
        id: "textbook-excerpts",
        title: excerpts,
        detail: "CC BY-NC-SA 3.0",
        items: (Object.keys(researchExcerpts) as ResearchExcerpt[]).map((key) => {
          const { chapter, label } = researchExcerpts[key];
          return {
            label: pair(`Chapter ${chapter}: ${label[0]} (English PDF)`, `Chương ${chapter}: ${label[1]} (PDF tiếng Anh)`),
            pdf: researchExcerptPdf(key),
            source: researchTextbook.url,
          };
        }),
      },
      {
        id: "research-articles",
        title: pair("Research articles", "Bài báo nghiên cứu"),
        detail: "CC BY 4.0",
        items: [
          {
            label: pair(
              "PRISMA 2020: Reporting search and screening decisions",
              "PRISMA 2020: Báo cáo cách tìm và sàng lọc tài liệu",
            ),
            pdf: `${readingRoot}/research-prisma-2020.pdf`,
            source: manifest.sources.prisma.page,
          },
          {
            label: pair(
              "Household financial inclusion in Vietnam",
              "Khả năng tiếp cận tài chính của hộ gia đình tại Việt Nam",
            ),
            pdf: `${readingRoot}/research-financial-inclusion-vietnam.pdf`,
            source: manifest.sources["financial-inclusion"].page,
          },
        ],
      },
    ],
  },
};

export function courseReadingsWithNotes(
  courseId: string,
  moduleIds: readonly string[],
  courseTitle?: string,
): CourseReadings {
  const entry = courseReadings(courseId, moduleIds, courseTitle);
  const notes = originalCourseNotes(courseId, moduleIds);
  const groups = [...entry.groups];
  if (notes.length)
    groups.unshift({
      id: "section-opening-notes",
      title: pair("Original section study notes", "Tài liệu nhập đề do khóa học biên soạn"),
      items: notes,
    });
  if (courseId === statisticsCourseId) {
    const items = Object.entries(sectionOpenings[courseId] ?? {})
      .filter(([key]) => moduleIds.includes(courseId + "-" + key))
      .flatMap(([, plan]) => (plan.readings ?? []).flatMap((reading) =>
        typeof reading === "string" ? [] : [{ label: reading.label, pdf: reading.path, source: openIntroStatistics.url }],
      ));
    if (items.length)
      groups.unshift({ id: "statistics-textbook-excerpts", title: excerpts, items });
  }
  if (courseId === "fintech-entrepreneurship") {
    const items = fintechExcerptUnits.filter((unit) => moduleIds.includes(courseId + "-" + unit)).map(fintechExcerpt);
    if (items.length) groups.unshift({ id: "fintech-open-textbook-excerpts", title: excerpts, detail: "OpenStax · CC BY 4.0", items });
    if (moduleIds.includes(courseId + "-competition")) groups.unshift({
      id: "fintech-vietnam-sandbox",
      title: pair("Vietnam banking sandbox: official text", "Cơ chế thử nghiệm ngân hàng tại Việt Nam: văn bản chính thức"),
      items: [online(pair("Consolidated text 119/VBHN-NHNN (Vietnamese PDF)", "Văn bản hợp nhất 119/VBHN-NHNN (PDF tiếng Việt)"), sandboxText)],
    });
  }
  if (courseId === dataVisualizationId) {
    const items = visualizationAuditUnits.filter((unit) => moduleIds.includes(courseId + "-" + unit)).map(visualizationExcerpt);
    if (items.length) groups.unshift({ id: "data-visualization-textbook-excerpts", title: excerpts, detail: "Yi Chen and Long Huang · CC BY 4.0", items });
  }
  if (courseId === "econometrics") {
    const items = econometricsAuditUnits.filter((unit) => moduleIds.includes(courseId + "-" + unit)).map(econometricsAuditExcerpt);
    if (items.length) groups.unshift({ id: "econometrics-i-textbook-excerpts", title: excerpts, detail: "Hanck et al. · CC BY-NC-SA 4.0", items });
  }
  if (courseId === econometricsTwoId) {
    const items = mixtapeExcerptUnits.filter((unit) => moduleIds.includes(courseId + "-" + unit)).map(mixtapeExcerpt);
    if (items.length) groups.unshift({ id: "econometrics-ii-textbook-excerpts", title: excerpts, detail: "Scott Cunningham, v1.7 (2018) · Apache-2.0", items });
    if (moduleIds.includes(courseId + "-staggered-adoption")) groups.unshift({ id: "econometrics-ii-staggered-guide", title: pair("Staggered adoption reference", "Tài liệu về triển khai theo đợt"), items: [online(pair("Callaway and Sant’Anna: group-time treatment effects", "Callaway và Sant’Anna: tác động theo nhóm–kỳ"), staggeredGuide)] });
    if (moduleIds.includes(courseId + "-applied-time-series")) groups.unshift({ id: "econometrics-ii-time-textbook-excerpt", title: excerpts, detail: "Hanck et al. · CC BY-NC-SA 4.0", items: [econometricsAuditExcerpt("time")] });
  }
  if (courseId === "macroeconomics-2") {
    const items = macroTwoAuditUnits.filter((unit) => moduleIds.includes(courseId + "-" + unit)).map(macroTwoExcerpt);
    if (items.length) groups.unshift({ id: "macroeconomics-ii-textbook-excerpts", title: excerpts, detail: "OpenStax 2e · CC BY 4.0", items });
  }
  if (courseId === "data-mining") {
    const items = miningAuditUnits.filter((unit) => moduleIds.includes("data-mining-" + unit))
      .map((unit) => {
        const { label, pdf, source } = miningAuditExcerpt(unit);
        return { label, pdf, source };
      });
    if (items.length) groups.unshift({
      id: "data-mining-textbook-excerpts",
      title: pair("Open companion textbook excerpts", "Trích đoạn giáo trình bổ sung mở"),
      detail: "Matthew A. North · CC BY 3.0",
      items,
    });
  }
  if (courseId === accountingId) {
    const items = accountingAuditUnits.filter((unit) => moduleIds.includes(accountingId + "-" + unit)).map(accountingExcerpt);
    if (items.length) groups.unshift({
      id: "accounting-textbook-excerpts",
      title: excerpts,
      detail: "OpenStax · CC BY-NC-SA 4.0",
      items,
    });
  }
  if (courseId === corporateFinanceId) {
    const items = corporateAuditUnits
      .filter((unit) => moduleIds.includes(corporateFinanceId + "-" + unit))
      .map((unit) => { const { label, pdf, source } = corporateExcerpt(unit); return { label, pdf, source }; });
    if (items.length) groups.unshift({
      id: "corporate-finance-textbook-excerpts",
      title: pair("Open companion textbook excerpts", "Trích đoạn giáo trình bổ sung mở"),
      detail: "Dahlquist & Knight · OpenStax 2022 · CC BY 4.0",
      items,
    });
  }
  if (courseId === "sql") {
    const excerpts = sqlAuditUnits.filter((unit) => moduleIds.includes("sql-" + unit)).map(sqlAuditExcerpt);
    if (excerpts.length) groups.unshift({
      id: "sql-postgresql-reference",
      title: pair("PostgreSQL reference excerpts", "Trích đoạn tài liệu PostgreSQL"),
      detail: "PostgreSQL 16.16",
      items: excerpts,
    });
    const items = (Object.keys(sqlSectionWorkshops) as SqlSectionWorkshop[])
      .filter((unit) => moduleIds.includes("sql-" + unit))
      .map((unit) => ({
        label: sqlSectionWorkshops[unit].title,
        pdf: pair(sqlWorkshopPdf(unit, 0), sqlWorkshopPdf(unit, 1)),
      }));
    if (items.length) groups.unshift({
      id: "sql-original-study-notes",
      title: pair("Original SQL study notes", "Tài liệu SQL do khóa học biên soạn"),
      items,
    });
  }
  if (courseId === webCourseId) {
    const items = (Object.keys(webOpeningDepth) as WebOpeningKey[])
      .filter((unit) => moduleIds.includes(webCourseId + "-" + unit))
      .map((unit) => ({
        label: webOpeningDepth[unit].title,
        pdf: pair(webOpeningPdf(unit, 0), webOpeningPdf(unit, 1)),
      }));
    if (items.length) groups.unshift({
      id: "web-original-study-notes",
      title: pair("Original web study notes", "Tài liệu Web do khóa học biên soạn"),
      items,
    });
  }
  if (courseId === bigDataCourseId) {
    const items = (Object.keys(bigDataOpenings) as BigDataOpeningKey[])
      .filter((unit) => moduleIds.includes(bigDataCourseId + "-" + unit))
      .map((unit) => ({
        label: bigDataOpenings[unit].title,
        pdf: pair(bigDataOpeningPdf(unit, 0), bigDataOpeningPdf(unit, 1)),
      }));
    if (items.length) groups.unshift({
      id: "big-data-original-study-notes",
      title: pair("Original Big Data study notes", "Tài liệu Big Data do khóa học biên soạn"),
      items,
    });
  }
  return { ...entry, groups };
}

export function courseReadings(
  courseId: string,
  moduleIds: readonly string[] = [],
  courseTitle?: string,
): CourseReadings {
  if (courseId === financialInvestmentId)
    return {
      book: offlineInvestmentBook,
      groups: offlineInvestmentUnits.filter(({ id }) => moduleIds.includes(id)).map(({ id, title, read }) => ({
        id, title, detail: "CC BY-NC-ND 4.0",
        items: read.map((key) => download(offlineInvestmentReading(key))),
      })),
    };
  if (!Object.hasOwn(catalog, courseId))
    return courseTitle === "Python for Data Science Masterclass" ? scienceReadings : { groups: [] };
  const entry = catalog[courseId]!;
  if (courseId === derivativesAnalysisId)
    return {
      ...entry,
      groups: entry.groups.filter(({ id }) =>
        (id !== "derivative-hedging-readings" || moduleIds.includes(derivativeHedgingId)) &&
        (id !== "derivative-forward-readings" || moduleIds.includes(derivativeForwardId)) &&
        (id !== "derivative-swaps-readings" || moduleIds.includes(derivativeSwapsId)) &&
        (id !== "derivative-option-readings" || moduleIds.includes(derivativeOptionsId)) &&
        (id !== "derivative-binomial-readings" || moduleIds.includes(derivativeBinomialId)) &&
        (id !== "derivative-bsm-readings" || moduleIds.includes(derivativeBsmId)) &&
        (id !== "derivative-controls-readings" || moduleIds.includes(derivativeControlsId)),
      ),
    };
  if (courseId === securitiesAnalysisId)
    return {
      ...entry,
      groups: entry.groups.filter(({ id }) =>
        (id !== "issuer-analysis-readings" || moduleIds.includes(securityIssuerId)) &&
        (id !== "valuation-foundations-readings" || moduleIds.includes(securityValuationId)) &&
        (id !== "dividend-valuation-readings" || moduleIds.includes(securityDividendsId)) &&
        (id !== "cash-flow-valuation-readings" || moduleIds.includes(securityCashFlowsId)) &&
        (id !== "comparative-valuation-readings" || moduleIds.includes(securityComparativesId)) &&
        (id !== "bond-pricing-readings" || moduleIds.includes(securityBondPricingId)) &&
        (id !== "bond-risk-readings" || moduleIds.includes(securityBondRiskId)),
      ),
    };
  if (
    courseId === rFinanceCourseId &&
    !moduleIds.includes(rVisualizationModuleId)
  )
    return {
      ...entry,
      groups: entry.groups.filter(({ id }) => id !== "textbook-excerpts"),
    };
  if (courseId === pythonFinanceCourseId) {
    const guides = pythonFinanceReadings
      .filter(({ moduleId }) => moduleIds.includes(moduleId))
      .map(download);
    return {
      ...entry,
      groups: entry.groups
        .map((group) =>
          group.id === "practice-guides" ? { ...group, items: guides } : group,
        )
        .filter(({ items }) => items.length),
    };
  }
  return entry;
}
