import quotes from "./fpt-2025.json";

export const vietnamSecuritiesSources = {
  lawVi:
    "https://ssc.gov.vn/webcenter/portal/ssc/pages_r/l/chitit?dDocName=APPSSCGOVVN1620160384",
  lawEn:
    "https://ssc.gov.vn/cs/idcplg?IdcService=GET_FILE&allowInterrupt=1&dDocName=APPSSCGOVVN1620166572&dID=175281&filename=24_VBHN-VPQH_EN.pdf",
  fpt: "https://fpt.com/-/media/project/fpt-corporation/fpt/ir/information-disclosures/year-report/2025/march/20250314---fpt---bctc-hop-nhat-da-kiem-toan-nam-2024.pdf",
  agm: "https://fpt.com/vi/tin-tuc/fpt-dat-muc-tieu-tang-truong-20-phan-tram-doanh-thu-va-21-phan-tram-lntt-nam-2025",
  ssi: "https://ftp2.ssi.com.vn/Customers/GDDT/Analyst_Report/Company_Note/FPT_2024.11.30_SSIResearch.pdf",
  vietcap:
    "https://www.vietcap.com.vn/trung-tam-phan-tich/fpt-mua-20-2-dinh-gia-hap-dan-du-tang-truong-ngan-han-con-thach-thuc-cap-nhat",
  vietcapEn:
    "https://trading.vietcap.com.vn/iq/report-detail/en/fpt-buy-20-2-attractive-valuation-despite-short-term-growth-headwinds-update",
  gdp: "https://www.nso.gov.vn/bai-top/2025/01/bao-cao-tinh-hinh-kinh-te-xa-hoi-quy-iv-va-nam-2024/",
  prices: "https://cafef.vn/du-lieu/lich-su-giao-dich/hose/fpt-1.chn",
  exDate:
    "https://staticfile.hsx.vn/Uploads/UploadDocuments/2379533/20250606%20-%20FPT%20-%20TB%20ve%20ngay%20DKCC%20chi%20tra%20co%20tuc%20con%20lai%20nam%202024%20bang%20tien.pdf",
  hnx: "https://hnx.vn/vi-vn/m-tin-tuc-hnx/Government%20Bond%20market%20in%20January%202025%20VND15982%20billion%20mobilized%20via%20bidding%20daily%20secondary%20value%20hitting%20VND10417%20billion-60020462-0.html",
  acbCoupon: "https://vsdc.vn/vi/ad1/193041",
  acbRegistration: "https://vsdc.vn/en/ad/181753",
  vbma: "https://vbma.org.vn/storage/reports/April2025/31032025-04042025%20%20BAO%20CAO%20TUAN%20TTTP.pdf#page=9",
  technical:
    "https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/overview?filter=Overlay",
} as const;

export type SecurityBar = {
  day: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};
// CafeF's unadjusted trading prices in thousands of VND; matched volume excludes negotiated trades.
export const fptBars: readonly SecurityBar[] = quotes.map(
  ([day, open, high, low, close, volume]) => ({
    day: String(day),
    open: Number(open),
    high: Number(high),
    low: Number(low),
    close: Number(close),
    volume: Number(volume),
  }),
);
export const fptExDate = "2025-06-12";
export const fptValuation = {
  date: "2025-05-27",
  close: 119000,
  eps: 4944,
  dividend: 2000,
  revenueBillions: 62848.79,
  parentProfitBillions: 7856.77,
  operatingCashBillions: 11703.777188868,
  capitalSpendingBillions: 3275.312325702,
};

export function couponPrice(
  yieldRate: number,
  periods: number,
  coupon = 2.83,
  principal = 100,
) {
  return Array.from(
    { length: periods },
    (_, i) =>
      (coupon + (i + 1 === periods ? principal : 0)) /
      (1 + yieldRate) ** (i + 1),
  ).reduce((a, b) => a + b, 0);
}

const mean = (values: readonly number[]) =>
  values.reduce((sum, n) => sum + n, 0) / values.length;
function rolling(values: readonly number[], length: number, fn = mean) {
  return values.map((_, i) =>
    i < length - 1 ? null : fn(values.slice(i - length + 1, i + 1)),
  );
}
function smooth(values: readonly number[], length: number, alpha: number) {
  let previous = 0;
  return values.map((v, i) => {
    if (i < length - 1) return null;
    previous =
      i === length - 1
        ? mean(values.slice(0, length))
        : alpha * v + (1 - alpha) * previous;
    return previous;
  });
}
const ema = (values: readonly number[], n: number) =>
  smooth(values, n, 2 / (n + 1));

export function priceIndicators(rows: readonly SecurityBar[]) {
  const closes = rows.map(({ close }) => close);
  const sma20 = rolling(closes, 20);
  const deviations = rolling(closes, 20, (sample) => {
    const center = mean(sample);
    return Math.sqrt(mean(sample.map((price) => (price - center) ** 2)));
  });
  const deltas = closes.slice(1).map((price, i) => price - closes[i]!);
  const gains = smooth(
    deltas.map((delta) => Math.max(delta, 0)),
    14,
    1 / 14,
  );
  const losses = smooth(
    deltas.map((delta) => Math.max(-delta, 0)),
    14,
    1 / 14,
  );
  const rsi = rows.length
    ? [
        null,
        ...gains.map((gain, i) => {
          const loss = losses[i];
          if (gain == null || loss == null) return null;
          return loss === 0
            ? gain === 0
              ? 50
              : 100
            : 100 - 100 / (1 + gain / loss);
        }),
      ]
    : [];
  const fast = ema(closes, 12);
  const slow = ema(closes, 26);
  const macd = fast.map((v, i) =>
    v == null || slow[i] == null ? null : v - slow[i]!,
  );
  const signal = [
    ...Array<null>(Math.min(25, rows.length)).fill(null),
    ...ema(
      macd.filter((v): v is number => v !== null),
      9,
    ),
  ];
  const ranges = rows.map(({ high, low }, i) => {
    const last = closes[i - 1];
    return last == null
      ? high - low
      : Math.max(high - low, Math.abs(high - last), Math.abs(low - last));
  });
  return {
    sma20,
    ema20: ema(closes, 20),
    rsi,
    macd,
    signal,
    atr: smooth(ranges, 14, 1 / 14),
    upper: sma20.map((v, i) => (v == null ? null : v + 2 * deviations[i]!)),
    lower: sma20.map((v, i) => (v == null ? null : v - 2 * deviations[i]!)),
  };
}
