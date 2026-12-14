import { p } from "../textbook-path/model";
import {
  marketPdf,
  marketReadings,
  securitiesLaw2026,
  vietnamMarketSources,
} from "./reference";

export type Pair = ReturnType<typeof p>;
type Source = readonly [label: Pair, url: string];
export type MarketAddition = { after: Pair; practice?: readonly [Pair, Pair] };

export const oecdReading = (key: keyof typeof marketReadings): Source => {
  const { label, pages } = marketReadings[key];
  return [
    p(
      `OECD 2026, pp. ${pages.join("–")}: ${label[0]} (English PDF)`,
      `OECD 2026, tr. ${pages.join("–")}: ${label[1]} (PDF tiếng Anh)`,
    ),
    marketPdf(key),
  ];
};

export const lawReading = (en: string, vi: string): Source => [
  p(
    "Securities Law, 102/VBHN-VPQH (22 April 2026), " + en,
    "Luật Chứng khoán, 102/VBHN-VPQH (22/04/2026), " + vi,
  ),
  securitiesLaw2026,
];

export const sources = {
  venue: [
    p(
      "VNX, Decision 22: listed equity rules",
      "VNX, Quyết định 22: quy chế cổ phiếu niêm yết",
    ),
    vietnamMarketSources.trading,
  ],
  access: [
    p(
      "Decree 200/2026/NĐ-CP: private corporate bonds",
      "Nghị định 200/2026/NĐ-CP: trái phiếu doanh nghiệp riêng lẻ",
    ),
    vietnamMarketSources.privateBonds,
  ],
  accessGuide: [
    p(
      "Circular 138/2026/TT-BTC: implementing guidance",
      "Thông tư 138/2026/TT-BTC: hướng dẫn thực hiện",
    ),
    vietnamMarketSources.privateBondGuidance,
  ],
  acb: [
    p(
      "VSDC, ACB12501 interest notice (9 March 2026)",
      "VSDC, thông báo trả lãi ACB12501 (09/03/2026)",
    ),
    vietnamMarketSources.acb,
  ],
  postTrade: [
    p("VSDC, clearing and settlement", "VSDC, bù trừ và thanh toán"),
    vietnamMarketSources.vsdc,
  ],
  vnx: [
    p("VNX, market history", "VNX, lịch sử thị trường"),
    vietnamMarketSources.vnx,
  ],
  transfer: [
    p(
      "VNX, transfer announcement for HNX-listed shares",
      "VNX, thông báo chuyển cổ phiếu niêm yết HNX",
    ),
    vietnamMarketSources.equityTransfer,
  ],
  futures: [
    p(
      "HNX, index futures specifications",
      "HNX, đặc tả hợp đồng tương lai chỉ số",
    ),
    vietnamMarketSources.futures,
  ],
} as const satisfies Record<string, Source>;

export function lesson(input: {
  title: Pair;
  theory: Pair;
  table: readonly [headers: readonly Pair[], ...rows: readonly Pair[][]];
  example: Pair;
  task: Pair;
  answer: Pair;
  references?: readonly Source[];
}): MarketAddition {
  const [headers, ...data] = input.table;
  const body = (lang: 0 | 1) => {
    const row = (cells: readonly Pair[]) =>
      "| " + cells.map((cell) => cell[lang]).join(" | ") + " |";
    return [
      "## " + input.title[lang],
      input.theory[lang],
      [
        row(headers),
        "| " + headers.map(() => "---").join(" | ") + " |",
        ...data.map(row),
      ].join("\n"),
      lang ? "## Ví dụ có lời giải" : "## Worked example",
      input.example[lang],
      input.references
        ?.map(([label, url]) => `- ${label[lang]} · [Source](${url})`)
        .join("\n"),
    ]
      .filter(Boolean)
      .join("\n\n");
  };
  return { after: p(body(0), body(1)), practice: [input.task, input.answer] };
}

export function workshop(
  title: Pair,
  evidence: Pair,
  task: Pair,
  answer: Pair,
): MarketAddition {
  return {
    after: p(
      "## " + title[0] + "\n\n" + evidence[0],
      "## " + title[1] + "\n\n" + evidence[1],
    ),
    practice: [task, answer],
  };
}
