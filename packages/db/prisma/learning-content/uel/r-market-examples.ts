import { marketClose, rHoseClose as market } from "../market-snapshots";
import { rExample } from "./r-foundations-format";
import {
  p,
  panel,
  value as label,
  type ReadingFigure,
} from "../lesson-figures/model";

type Lang = 0 | 1;
export const marketLessonKinds = [
  "index",
  "missing",
  "returns",
  "log",
  "gap",
  "compare",
  "chart",
] as const;
type Kind = (typeof marketLessonKinds)[number];
export const marketFile = "/course-materials/practice/r-finance/hose-close.csv";
const exampleRows = market.rows.slice(-4);

export function rMarketFigure(): ReadingFigure {
  const lines = market.tickers.map((_, tone) => ({
    tone,
    dashed: tone === 1,
    points: exampleRows.map(
      (row, index) =>
        [
          index + 1,
          (100 * Number(marketClose(Number(row[tone + 1])))) /
            Number(marketClose(Number(exampleRows[0]![tone + 1]))),
        ] as const,
    ),
  }));
  return {
    kind: "plots",
    title: p(
      "Three HOSE stocks, rebased to 100",
      "So sánh ba mã HOSE sau khi quy về mốc 100",
    ),
    caption: p(
      "Each line starts from its own first close. The vertical difference at any later session compares cumulative price moves; prices are rounded, unadjusted, and exclude dividends.",
      "Mỗi đường lấy giá đóng cửa phiên đầu của chính mã đó làm mốc. Chênh lệch giữa các đường cho thấy mức biến động giá lũy kế. Số liệu đã làm tròn, chưa điều chỉnh và không tính cổ tức.",
    ),
    target: { id: "financial-software-r-r-charts-paths-worked" },
    panels: [
      panel(
        [
          p("Trading session", "Phiên giao dịch"),
          p("First close = 100", "Giá phiên đầu = 100"),
        ],
        {
          lines,
          points: lines.flatMap(({ tone, points }) =>
            points.map((at) => ({ at, tone })),
          ),
        },
        {
          legend: market.tickers.map(label),
          xTicks: exampleRows.map(([date], i) => [i + 1, label(date.slice(5))]),
        },
      ),
    ],
  };
}

function markdownTable(header: string[], rows: string[][]) {
  return [header, header.map((_, i) => (i ? "---:" : "---")), ...rows]
    .map((r) => `| ${r.join(" | ")} |`)
    .join("\n");
}

export function rMarketExample(kind: string, lang: Lang) {
  if (!marketLessonKinds.includes(kind as Kind)) return undefined;
  const vi = lang === 1;
  const rows = exampleRows;
  const codes = kind === "chart" ? market.tickers : market.tickers.slice(0, 2);
  const mask =
    kind === "missing" ||
    kind === "returns" ||
    kind === "gap" ||
    kind === "compare";
  const prices = rows.map(([date, ...values], row) => [
    date,
    ...values
      .slice(0, codes.length)
      .map((v, col) =>
        mask && row === 2 && col === 1 ? "NA" : marketClose(v),
      ),
  ]);
  const r = prices.map((p) => p.slice(1).join(", ")).join(",\n  ");
  const vector = prices.map(([date]) => JSON.stringify(date)).join(", ");
  const setup = `px <- matrix(c(\n  ${r}\n), nrow = 4, byrow = TRUE,\n  dimnames = list(c(${vector}), c(${codes.map((c) => JSON.stringify(c)).join(", ")})))`;
  const value = (r: number, c = 1) => Number(prices[r]![c]);
  const pct = (p0: number, p1: number) => (p1 / p0 - 1) * 100;
  const number = (n: number) => n.toFixed(4);
  const localized = (s: string) => (vi ? s.replace(".", ",") : s);
  const simple = pct(value(0), value(1));
  const log = 100 * Math.log(value(1) / value(0));
  const end = codes.map((_, col) =>
    number(pct(value(0, col + 1), value(3, col + 1))),
  );
  const date = prices[1]![0]!;
  const [task, code, output, interpretation] = (
    {
      index: [
        vi
          ? "Tìm giá đóng cửa FPT ở dòng thứ hai. Sau đó chọn cả cột FPT nhưng vẫn giữ dạng ma trận."
          : "Look up the FPT close on row two. Then select the full FPT column without dropping the matrix dimensions.",
        `cat(sprintf("%.1f\\n", px["${date}", "FPT"]))\ncat(dim(px[, "FPT", drop = FALSE]), "\\n")`,
        `${prices[1]![2]}\n4 1`,
        vi
          ? "Dòng đầu in giá theo nghìn đồng/cổ phiếu. Dòng sau cho biết kết quả còn 4 dòng và 1 cột."
          : "The first line prints a price in thousand VND per share. The next line confirms the selection still has four rows and one column.",
      ],
      missing: [
        vi
          ? "Đếm ô thiếu theo mã. Sau đó đếm theo phiên để biết ngày nào cần đối soát lại nguồn."
          : "Count missing observations by ticker, then by session to see which date needs reconciliation.",
        'cat(colSums(is.na(px)), "\\n")\ncat(rowSums(is.na(px)), "\\n")',
        "0 1\n0 0 1 0",
        vi
          ? "FPT thiếu một ô do tình huống giả định. Đếm theo cột trả lời mã nào thiếu; đếm theo dòng trả lời phiên nào thiếu."
          : "Only the deliberately masked FPT cell is missing. Column counts identify the affected ticker; row counts identify the date.",
      ],
      returns: [
        vi
          ? "Ghép mỗi dòng với phiên liền trước, trong cùng một cột. Kiểm tra xem ô FPT bị thiếu làm mất mấy lợi suất một phiên."
          : "Pair each row with the previous session in the same column. Check how many daily FPT returns are lost because one close is missing.",
        'daily <- 100 * (px[-1, , drop = FALSE] / px[-nrow(px), , drop = FALSE] - 1)\ncat(sprintf("%.4f", daily[, "FPT"]), "\\n")',
        `${number(pct(value(0, 2), value(1, 2)))} NA NA`,
        vi
          ? "Chỉ cặp phiên đầu có đủ hai giá FPT. Ô thiếu nằm giữa hai khoảng nên cả hai lợi suất sau đều không tính được."
          : "Only the first date pair has both FPT closes. The missing middle price prevents computing either neighboring daily return.",
      ],
      log: [
        vi
          ? "Từ hai phiên đầu của VNM, tính lợi suất đơn và lợi suất log. Cả hai được biểu diễn theo phần trăm."
          : "Use the first two VNM closes to calculate the simple return and log return, both expressed as percentages.",
        'p <- px[, "VNM"]\nlog_move <- diff(log(p))\ncat(sprintf("%.4f %.4f\\n", 100 * (p[2] / p[1] - 1), 100 * log_move[1]))\ncat(sprintf("%.4f %.4f\\n", 100 * expm1(sum(log_move)), 100 * (tail(p, 1) / p[1] - 1)))',
        `${number(simple)} ${number(log)}\n${end[0]} ${end[0]}`,
        vi
          ? `Phiên đầu tiên có lợi suất đơn ${localized(number(simple))}% và lợi suất log ${localized(number(log))}%. Ở dòng hai, cộng lợi suất log rồi dùng \`expm1()\` cho đúng lợi suất cả kỳ tính trực tiếp từ hai đầu mút.`
          : `The first interval has a simple return of ${number(simple)}% and a log return of ${number(log)}%. On the second line, adding the log returns and converting with \`expm1()\` gives the same whole-window return as the endpoints.`,
      ],
      gap: [
        vi
          ? "Chọn hai giá FPT đã biết nằm ngay trước và sau ô thiếu. Tính lợi suất giữa hai mốc và đếm số khoảng phiên."
          : "Use the closest known FPT prices on either side of the gap. Calculate the endpoint return and count the trading intervals.",
        'start <- 2\nend <- 4\ncat(sprintf("%.4f %d\\n", 100 * (px[end, "FPT"] / px[start, "FPT"] - 1), end - start))',
        `${number(pct(value(1, 2), value(3, 2)))} 2`,
        vi
          ? "Hai mốc cách nhau hai khoảng phiên. Kết quả phần trăm là của cả khoảng; không có căn cứ để chia thành hai lợi suất một phiên."
          : "The endpoints are two trading intervals apart. The percentage applies to the whole span; there is not enough information to assign returns to each session.",
      ],
      compare: [
        vi
          ? "Tách hai việc: tính lợi suất cả khoảng từ hai đầu mút, rồi kiểm tra số lợi suất một phiên quan sát được."
          : "Separate two decisions: compute the full-window endpoint return, then count the available one-session returns.",
        'daily <- px[-1, , drop = FALSE] / px[-nrow(px), , drop = FALSE] - 1\ncat(sprintf("%.4f", 100 * (px[nrow(px), ] / px[1, ] - 1)), "\\n")\ncat(colSums(!is.na(daily)), "\\n")',
        `${end.join(" ")}\n3 1`,
        vi
          ? "Cả hai mã có giá ở mốc đầu và cuối. Chỉ VNM có đủ đường lợi suất từng phiên; không dùng chuỗi FPT bị khuyết để so rủi ro từng phiên."
          : "Both stocks have the two endpoints, but only VNM has a complete daily path. Do not compare daily risk on mismatched samples.",
      ],
      chart: [
        vi
          ? "Đổi mỗi mã về mốc 100 ở phiên đầu. So sánh mức thay đổi tương đối, không so trực tiếp giá VIC với giá VNM."
          : "Index each stock to 100 on the first session so you compare relative moves rather than VIC's higher price level.",
        'indexed <- 100 * sweep(px, 2, px[1, ], "/")\ncat(sprintf("%.4f", indexed[nrow(indexed), ]), "\\n")\nmatplot(as.Date(rownames(px)), indexed, type = "o", pch = 1:3,\n        xlab = "Trading session", ylab = "First close = 100")\nlegend("topleft", colnames(px), col = 1:3, lty = 1:3, pch = 1:3, bty = "n")',
        end.map((n) => number(100 + Number(n))).join(" "),
        vi
          ? "Cửa sổ hình hiển thị ba đường có chung mốc 100. Console in mức chỉ số cuối kỳ theo thứ tự VNM, FPT, VIC; chỉ số 102 nghĩa là tăng 2% so với phiên đầu."
          : "The plot window shows all three series beginning at 100. The console prints the ending indexes in VNM, FPT, VIC order; 102 means a 2% increase from the first session.",
      ],
    } satisfies Record<Kind, string[]>
  )[kind as Kind];
  return [
    vi
      ? "## Đối chiếu với giá đóng cửa trên HOSE"
      : "## Apply the method to HOSE closing prices",
    vi
      ? "Bảng dùng giá đóng cửa thực tế, chưa điều chỉnh, làm tròn đến một chữ số thập phân (nghìn đồng/cổ phiếu). Ví dụ tính trên số đã làm tròn và không tính cổ tức hay phí."
      : "These are observed, unadjusted closing prices rounded to one decimal (thousand VND per share). The worked calculation uses those rounded inputs and excludes dividends and fees.",
    markdownTable(
      [vi ? "Phiên" : "Session", ...codes],
      prices.map(([d, ...p]) => [d!, ...p.map(localized)]),
    ),
    mask
      ? vi
        ? "**Tình huống giả định:** bỏ giá FPT ở dòng thứ ba để luyện xử lý dữ liệu thiếu. Tệp tải xuống vẫn có giá gốc đã làm tròn."
        : "**Missing-feed exercise:** the third FPT close is deliberately masked. The download contains the complete rounded quotes."
      : "",
    task,
    rExample(`${setup}\n\n${code}`, output),
    interpretation,
    `[${vi ? "Tải bảng giá CSV" : "Download closing prices (CSV)"}](${marketFile}) · ${codes.map((c) => `[Source](${market.sources[c]}) (${c})`).join(" · ")}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
