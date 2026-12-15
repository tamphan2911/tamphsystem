import type { Prisma } from "@prisma/client";
import { derivativeAuditChecks } from "../packages/db/prisma/learning-content/derivatives-analysis/audit-checks";
import { derivativeAuditReadings } from "../packages/db/prisma/learning-content/derivatives-analysis/audit-readings";
import { derivativesFinalScope, derivativesMidtermScope } from "../packages/db/prisma/learning-content/derivatives-analysis/exams";
import { derivativesAnalysisId as id } from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Locale = 0 | 1;
type Unit = keyof typeof derivativeAuditReadings;
type Pair = readonly [string, string];
const sectionTitles: Record<Unit, Pair> = {
  "contract-mechanics": ["Contract mechanics", "Điều khoản hợp đồng"],
  "hedge-sizing": ["Hedge sizing", "Quy mô phòng hộ"],
  "forward-pricing": ["Forward valuation", "Định giá kỳ hạn"],
  swaps: ["Swaps", "Hoán đổi"],
  "option-rights": ["Option rights and payoffs", "Quyền chọn và dòng tiền đáo hạn"],
  binomial: ["Binomial valuation", "Định giá cây nhị phân"],
  "continuous-valuation": ["Black–Scholes and Greeks", "Black–Scholes và các độ nhạy"],
  "hedge-controls": ["Hedge performance and controls", "Hiệu quả và kiểm soát phòng hộ"],
};
const studyId = (module: string) => `${module}-textbook-chapter-practice-v1`;
const sessionLink = (session: string) => `/courses/${id}/sessions/${session}`;
const unitKey = (module: string) => module.slice(id.length + 1) as Unit;
const oldVolumeReport = "https://www.gov.hnx.vn/vi-vn/m-phai-sinh/tin-tuc-hdtl-tpcp/TTCK%20phai%20sinh%20thang%2092026%20giao%20dich%20hop%20dong%20tuong%20lai%20VN30%20giam%20427%20VN100%20tang%2039%20lan%20so%20voi%20thang%20truoc-60023564-0.html";
const volumeReport = "https://www.gov.hnx.vn/vi-vn/trung-tam-truyen-thong/chi-tiet-tin-bc-60023563-0.html";
const vietnamSpec = `${id}-contract-mechanics-vietnam-contract-specification`;

const caseTables: Record<string, Pair> = {
  "contract-mechanics/daily-margin": [
    "| Event | Signed trading change (million VND) |\n| --- | --- |\n| Opening | Post 12 as initial collateral |\n| Today | −3 |\n| Tomorrow | −2 |",
    "| Mốc | Lãi lỗ có dấu (triệu đồng) |\n| --- | --- |\n| Mở vị thế | Nộp 12 triệu ký quỹ ban đầu |\n| Hôm nay | −3 |\n| Ngày mai | −2 |",
  ],
  "binomial/recombining-tree": [
    "| State at step 2 | Routes to that state | Payoff |\n| --- | --- | --- |\n| Upper | Up, up | 16 |\n| Middle | Up, down or down, up | 4 |\n| Lower | Down, down | 0 |",
    "| Trạng thái ở bước 2 | Đường đi đến nút | Khoản nhận |\n| --- | --- | --- |\n| Trên | Tăng, tăng | 16 |\n| Giữa | Tăng, giảm hoặc giảm, tăng | 4 |\n| Dưới | Giảm, giảm | 0 |",
  ],
  "hedge-controls/liquidity-ladder": [
    "| Time | Confirmed cash event (million VND) |\n| --- | --- |\n| Opening | 35 available |\n| 10:00 | −28 margin |\n| 11:00 | +16 receipt |",
    "| Giờ | Dòng tiền đã xác nhận (triệu đồng) |\n| --- | --- |\n| Đầu ngày | Có sẵn 35 |\n| 10:00 | −28 ký quỹ |\n| 11:00 | +16 tiền thu |",
  ],
};

const openingFocus: Record<Unit, Pair> = {
  "contract-mechanics": ["Compare Lorig's long-forward hedge with the futures margin example. In your notes, separate the signed trading change, cash posted as collateral, and final delivery. Then read the Vietnam specification and apply the exchange's own multiplier rather than the examples' assumptions.", "So sánh phòng hộ bằng vị thế mua kỳ hạn trong Lorig với ví dụ ký quỹ tương lai. Ghi riêng lãi lỗ có dấu, tiền nộp làm tài sản bảo đảm và giao nhận cuối kỳ. Sau đó đọc đặc tả Việt Nam và dùng hệ số chính thức của đúng sản phẩm."],
  "hedge-sizing": ["Use the extract to decide which direction offsets the exposure and when futures cash arrives. Then use the lesson's Hull locator and minimum-variance reference for sizing. Treat the variance target and the funded integer size as different outputs.", "Dùng phần trích để xác định chiều vị thế bù rủi ro và tiền của hợp đồng tương lai về khi nào. Sau đó tra mục trong Hull và tài liệu về phương sai tối thiểu để tính quy mô. Phân biệt số lượng theo phương sai tối thiểu với số hợp đồng nguyên đủ vốn."],
  "forward-pricing": ["In the extract, follow one replicating portfolio from trade date to delivery. Make a second ledger for an existing contract at a later date. A price agreed for a new trade and a present value measured today answer different questions.", "Theo dõi một danh mục tái tạo từ ngày giao dịch tới ngày giao trong phần trích. Lập bảng thứ hai cho hợp đồng đang mở ở một ngày sau đó. Giá thỏa thuận cho giao dịch mới và hiện giá tính hôm nay trả lời hai câu hỏi khác nhau."],
  swaps: ["In the historical example, mark the fixed and floating payments and the coupon netting. Use the course and ARRC link for the overnight-rate conventions; do not carry the historic LIBOR reference into the Vietnam scenario.", "Đánh dấu khoản trả cố định, khoản trả thả nổi và cách tính ròng trong ví dụ lịch sử. Dùng nội dung khóa học và nguồn ARRC khi tra quy ước lãi qua đêm; không đem LIBOR của ví dụ cũ sang tình huống Việt Nam."],
  "option-rights": ["Compare expiration cash, then subtract the premium to get profit under the stated convention. In the bounds and parity reading, check exercise style, strike and maturity before matching a call to a put.", "So khoản nhận khi đáo hạn trước, rồi trừ phí để tính lãi lỗ theo quy ước của bài. Khi đọc về cận và ngang giá, kiểm tra kiểu thực hiện, giá thực hiện và ngày đáo hạn trước khi ghép quyền mua với quyền bán."],
  binomial: ["Draw the two terminal states from the excerpt, match both by replication, and use a separate column for risk-neutral pricing. For an American option mark the nodes where immediate exercise wins; do not apply that shortcut to a European claim.", "Vẽ hai trạng thái cuối trong phần trích, tái tạo sao cho khớp cả hai, rồi dùng cột riêng để định giá trung lập rủi ro. Với quyền kiểu Mỹ, đánh dấu nút có lợi khi thực hiện ngay; không áp bước đó cho kiểu châu Âu."],
  "continuous-valuation": ["Read the pricing assumptions and the Greek definitions before calculating a model value. In annotations, distinguish the time unit, per-point volatility units and how an option side changes each sign. Reprice large shocks rather than relying on first order.", "Đọc giả định định giá và định nghĩa các độ nhạy trước khi tính giá mô hình. Ghi rõ đơn vị thời gian, biến động tính theo điểm phần trăm hay số thập phân, và dấu theo chiều vị thế. Với cú sốc lớn, định giá lại thay vì chỉ dùng xấp xỉ bậc nhất."],
  "hedge-controls": ["Use the excerpt to see why hedge holdings change; use the central-bank liquidity reading to see why a final gain cannot finance an earlier cash call. Keep exposure, realized cash, fees and verified funding as separate rows in the closing decision.", "Dùng phần trích để hiểu vì sao số lượng phòng hộ phải đổi; đọc nguồn ngân hàng trung ương để thấy vì sao lãi cuối kỳ không tài trợ được khoản phải nộp sớm. Trong quyết định cuối, ghi riêng rủi ro, tiền đã thu chi, phí và nguồn vốn đã xác nhận."],
};

function prep(scope: readonly string[], lang: Locale) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) =>
    `- [${sectionTitles[unitKey(module)][lang]}](${sessionLink(studyId(module))})`,
  )].join("\n\n");
}

export function derivativeAuditAdditions() {
  const pair = (f: (lang: Locale) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...Object.entries(derivativeAuditChecks).flatMap(([unit, cases]) =>
      Object.entries(cases).map(([key, check]) => {
        const table = caseTables[`${unit}/${key}`];
        const task = table ? [check[0].map((prompt, lang) => `${prompt}\n\n${table[lang]}`) as [string, string], check[1]] as const : check;
        return [`${id}-${unit}-textbook-${key}-v1`, pair((lang) => independentPractice(task, lang))] as const;
      }),
    ),
    ...Object.entries(derivativeAuditReadings).map(([key, reading]) => {
      const unit = key as Unit;
      return [`${id}-${unit}-introduction`, pair((lang) => [
        lang ? "## Tải phần trích và đọc trước khi làm bài" : "## Download and read before practice",
        `[${reading.label[lang]} (${lang ? "PDF tiếng Anh" : "English PDF"})](${reading.href})`, openingFocus[unit][lang],
        `[${lang ? "Tự kiểm tra theo chương (có lời giải)" : "Chapter self-checks with solutions"}](${sessionLink(studyId(`${id}-${unit}`))})`,
      ].join("\n\n"))] as const;
    }),
    ...derivativesFinalScope.map((module) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(derivativesMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(derivativesFinalScope, lang))] as const,
    [`${id}-capstone`, pair((lang) => [
      lang ? "## Bài luyện với bộ số liệu khác" : "## Rehearse on a different dataset",
      `[${lang ? "Tính giá thực nhận sau phòng hộ" : "Compute effective receipts after a hedge"}](${sessionLink(`${id}-hedge-sizing-effective-price-workshop`)})`,
      `[${lang ? "Lập báo cáo phòng hộ và kiểm tra nguồn vốn" : "Build a funded hedge decision memo"}](${sessionLink(`${id}-hedge-controls-funded-hedge-memo-practice`)})`,
    ].join("\n\n"))] as const,
    [vietnamSpec, pair((lang) => lang
      ? "[Đối chiếu đặc tả sản phẩm VN30 và VN100 tại VSDC](https://vsd.vn/thong-tin-san-pham). Kiểm tra đúng tên chỉ số trước khi dùng thông số."
      : "[Cross-check the VN30 and VN100 product specifications at VSDC](https://vsd.vn/thong-tin-san-pham). Select the named index before applying the contract terms.")] as const,
  ] as const);
}

export async function provisionDerivativesManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = derivativeAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const correct = (body: string) => row.id === vietnamSpec ? body.replaceAll(oldVolumeReport, volumeReport) : body;
    const content = applyQualityAddition(correct(row.content!), addition, 0);
    const contentVi = applyQualityAddition(correct(row.contentVi!), addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Derivatives lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
