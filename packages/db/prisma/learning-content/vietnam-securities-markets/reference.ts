import { p } from "../textbook-path/model";

export const vietnamMarketCourseId = "vietnam-securities-markets";
export const securitiesLaw2026 =
  "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-102-vbhn-vpqh-469444.htm";
export const securitiesAmendment =
  "https://xaydungchinhsach.chinhphu.vn/cong-bo-lenh-cua-chu-tich-nuoc-ve-10-luat-linh-vuc-kinh-te-tai-chinh-dau-tu-119261212055150687.htm";
export const oecdVietnamBook = {
  title: "OECD Capital Market Review of Viet Nam 2026",
  author: "OECD",
  edition: p("2026 · CC BY 4.0", "2026 · CC BY 4.0"),
  url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/11/oecd-capital-market-review-of-viet-nam-2026_f5c73ef6/7a3aeb01-en.pdf",
  directPdf: true as const,
};
export const vietnamMarketSources = {
  oecd: "https://doi.org/10.1787/7a3aeb01-en",
  vnx: "https://www.vnx.vn/vi/lich-su-phat-trien",
  hnx: "https://hnx.vn/en-gb/gioi-thieu-hnx-lspt.html",
  equityTransfer: "https://vnx.vn/vi/thong-tin-tu-sgdck/VNX_QLHD/10005701",
  launch: "https://hnx.vn/en-gb/chi-tiet-su-kien-60000956-0-hnx.html",
  law: securitiesLaw2026,
  decree:
    "https://ssc.gov.vn/webcenter/portal/ubck/pages_r/l/chitit?dDocName=APPSSCGOVVN1620162774",
  trading:
    "https://stream.vnx.vn/VNX/Article/20260318144258312VNX.Quy-che-niem-yet_QD22.pdf",
  circular:
    "https://ssc.gov.vn/cs/idcplg?IdcService=GET_FILE&dDocName=APPSSCGOVVN1620166058&dID=174540&filename=VBHN+so+08.pdf",
  privateBonds:
    "https://vanban.chinhphu.vn/?docid=218389&orggroupid=2&pageid=27160",
  privateBondGuidance:
    "https://vanban.chinhphu.vn/?docid=219649&orggroupid=4&pageid=27160",
  vsdc: "https://vsdc.vn/en/sd/XAz40d2Q-9j569TvBgLQaQ",
  futures:
    "https://knowledge.hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html",
  margin: "https://vsdc.vn/vi/mdsps",
  scale:
    "https://owa.hnx.vn/ftp/cims/2026/4_W3/000000016151382_EN_Annual_Report_2025.pdf#page=19",
  acb: "https://vsdc.vn/vi/ad1/193041",
};

export const marketReadings = {
  foundations: {
    pages: [13, 14],
    label: p("Why capital markets matter", "Vì sao cần thị trường vốn"),
  },
  exchanges: {
    pages: [33, 34],
    label: p(
      "Reforms and market infrastructure",
      "Cải cách và hạ tầng thị trường",
    ),
  },
  scale: {
    pages: [24, 27],
    label: p(
      "Viet Nam’s equity markets at end-2025",
      "Thị trường cổ phiếu Việt Nam cuối năm 2025",
    ),
  },
  issuance: {
    pages: [57, 59],
    label: p(
      "Public offering and listing",
      "Chào bán ra công chúng và niêm yết",
    ),
  },
  access: {
    pages: [89, 91],
    label: p(
      "Market access and investor registration",
      "Tiếp cận thị trường và đăng ký nhà đầu tư",
    ),
  },
  regulation: {
    pages: [44, 46],
    label: p(
      "Market trust and corporate governance",
      "Niềm tin thị trường và quản trị công ty",
    ),
  },
  products: {
    pages: [65, 67],
    label: p("Corporate bond markets", "Thị trường trái phiếu doanh nghiệp"),
  },
} as const;
export const marketPdf = (key: keyof typeof marketReadings) =>
  "/course-materials/further-reading/vietnam-market-oecd-" + key + ".pdf";
