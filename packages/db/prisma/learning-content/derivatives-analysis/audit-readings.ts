import { p } from "../textbook-path/model";

const lorig = "https://github.com/mattlorig/intro-financial-derivatives/releases/tag/v3.58";
const openstax = "https://www.loc.gov/item/2021387744/";
const reading = (key: string, en: string, vi: string, source = lorig) => ({
  href: `/course-materials/further-reading/derivatives-open-${key}.pdf`,
  label: p(en, vi),
  source,
});

export const derivativeAuditReadings = {
  "contract-mechanics": reading("contract-mechanics", "Lorig, pp. 21–23 and 29–31: forward obligations, futures and margin", "Lorig, tr. 21–23 và 29–31: nghĩa vụ kỳ hạn, hợp đồng tương lai và ký quỹ"),
  "hedge-sizing": reading("hedge-sizing", "Lorig, pp. 22 and 29–30: hedge direction and daily settlement", "Lorig, tr. 22 và 29–30: chiều phòng hộ và thanh toán hằng ngày"),
  "forward-pricing": reading("forward-pricing", "Lorig, pp. 24 and 26–29: compounding, replication and the existing forward", "Lorig, tr. 24 và 26–29: ghép lãi, danh mục tái tạo và hợp đồng kỳ hạn đang mở"),
  swaps: reading("swaps", "Dahlquist and Knight, pp. 616–617: fixed and floating swap cash (historical LIBOR example)", "Dahlquist và Knight, tr. 616–617: dòng tiền cố định và thả nổi (ví dụ LIBOR trong quá khứ)", openstax),
  "option-rights": reading("option-rights", "Lorig, pp. 23–24 and 31–36: payoffs, price bounds, parity and exercise", "Lorig, tr. 23–24 và 31–36: dòng tiền đáo hạn, cận giá, ngang giá và thực hiện quyền"),
  binomial: reading("binomial", "Lorig, pp. 43–58: replication, pricing weights and early exercise", "Lorig, tr. 43–58: danh mục tái tạo, trọng số định giá và thực hiện quyền sớm"),
  "continuous-valuation": reading("continuous-valuation", "Lorig, pp. 101–109 and 115–121: Black–Scholes, implied volatility and Greeks", "Lorig, tr. 101–109 và 115–121: Black–Scholes, biến động hàm ý và các độ nhạy"),
  "hedge-controls": reading("hedge-controls", "Lorig, pp. 115–121: Greek exposure and rebalancing", "Lorig, tr. 115–121: độ nhạy của vị thế và tái cân bằng"),
};
