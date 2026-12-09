export const vn30Specifications = "https://vsdc.vn/vi/thong-tin-san-pham";
export const futuresGuide =
  "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm";

const oldHnx =
  "https://www.vpdt.hnx.vn/vi-vn/huong-dan/chi-tiet-thu-tuc-36-65.html";
const oldCme =
  "https://www.cmegroup.com/education/courses/introduction-to-futures/";
const oldBasics = oldCme + "definition-of-a-futures-contract";
const oldSettlement = oldCme + "mark-to-market";

export function replaceDerivativeReferences(markdown: string) {
  return markdown
    .replaceAll(
      `[HNX: VN30 futures contract specifications](${oldHnx})`,
      `[VSDC: VN30 futures contract specifications](${vn30Specifications})`,
    )
    .replaceAll(
      `[HNX: mẫu hợp đồng tương lai chỉ số VN30](${oldHnx})`,
      `[VSDC: mẫu hợp đồng tương lai chỉ số VN30](${vn30Specifications})`,
    )
    .replaceAll(
      `[CME: what a futures contract is](${oldBasics}) · [CME: daily settlement](${oldSettlement})`,
      `[CFTC: futures and daily settlement](${futuresGuide})`,
    )
    .replaceAll(
      `[CME: hợp đồng tương lai là gì](${oldBasics}) (tiếng Anh) · [CME: thanh toán hằng ngày theo giá thị trường](${oldSettlement}) (tiếng Anh)`,
      `[CFTC: hợp đồng tương lai và thanh toán hằng ngày](${futuresGuide}) (tiếng Anh)`,
    )
    .replaceAll(
      `CME Group: Daily mark-to-market (English). [Source](${oldSettlement})`,
      `CFTC: Futures and daily settlement (English). [Source](${futuresGuide})`,
    )
    .replaceAll(
      `CME Group: Daily mark-to-market (tiếng Anh). [Source](${oldSettlement})`,
      `CFTC: Hợp đồng tương lai và thanh toán hằng ngày (tiếng Anh). [Source](${futuresGuide})`,
    )
    .replaceAll(`](${oldHnx})`, `](${vn30Specifications})`)
    .replaceAll(`](${oldBasics})`, `](${futuresGuide})`)
    .replaceAll(`](${oldSettlement})`, `](${futuresGuide})`);
}

export function refineDerivativeEquations(markdown: string) {
  return markdown
    .replaceAll(
      "cash P&L equals signed contracts × multiplier × (new settlement minus old settlement)",
      () => String.raw`cash profit or loss is $$\mathrm{P\&L}=nm(F_{\rm new}-F_{\rm old})$$, where $$n$$ is the signed number of contracts, $$m$$ is the cash value of one price point per contract, and $$F_{\rm new}$$ and $$F_{\rm old}$$ are the two settlement prices`,
    )
    .replaceAll(
      "lãi lỗ tiền bằng số hợp đồng có dấu × hệ số nhân × (giá thanh toán mới trừ cũ)",
      () => String.raw`lãi lỗ bằng tiền là $$\mathrm{P\&L}=nm(F_{\rm new}-F_{\rm old})$$. Trong đó, $$n$$ là số hợp đồng có dấu, $$m$$ là số tiền ứng với một điểm giá của mỗi hợp đồng, còn $$F_{\rm new}$$ và $$F_{\rm old}$$ lần lượt là giá thanh toán mới và cũ`,
    )
    .replaceAll(
      "độ lệch chuẩn mẫu của dòng tiền chiết khấu chia √số mẫu",
      () => String.raw`$$\frac{s}{\sqrt{N}}$$, trong đó $$s$$ là độ lệch chuẩn mẫu của các dòng tiền đã chiết khấu và $$N$$ là số lượt mô phỏng`,
    )
    .replaceAll(
      "$$\\frac{\\text{sample SD of discounted payoffs}}{\\sqrt{\\text{paths}}}$$",
      () => String.raw`$$\frac{s}{\sqrt{N}}$$, where $$s$$ is the sample standard deviation of discounted payoffs and $$N$$ is the number of simulated paths`,
    )
    .replaceAll(
      "sample SD of discounted payoffs divided by √paths",
      () => String.raw`$$\frac{s}{\sqrt{N}}$$, where $$s$$ is the sample standard deviation of discounted payoffs and $$N$$ is the number of simulated paths`,
    );
}
