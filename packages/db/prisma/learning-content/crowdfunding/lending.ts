import { readingLendingCash } from "./lending-cash";
import { readingLendingConcentration } from "./lending-concentration";
import { readingLendingEquity } from "./lending-equity";
import { readingLendingLiquidity } from "./lending-liquidity";
import { readingLendingParticipants } from "./lending-participants";
import { readingLendingPricing } from "./lending-pricing";
import { readingLendingServicing } from "./lending-servicing";
import { readingLendingWorkshop } from "./lending-workshop";
import { crowdIntroduction, t } from "./model";

export const crowdLending = {
  key: "lending-and-investment",
  title: t(
    "Lending, ownership and the risks behind quoted returns",
    "Cho vay, sở hữu và rủi ro sau mức sinh lời công bố",
  ),
  lessons: [
    crowdIntroduction({
      title: t(
        "What will a workshop's lender actually receive?",
        "Bên cho xưởng vay thực sự nhận được gì?",
      ),
      topics: [
        t(
          "Trace fees and cash flows on both sides of a loan",
          "Theo dõi phí và dòng tiền ở cả hai bên khoản vay",
        ),
        t(
          "Identify the source of capital and the bearer of losses",
          "Xác định nguồn vốn và bên chịu lỗ",
        ),
        t(
          "Trace a repayment across partners and compare repayment calendars",
          "Đối chiếu một khoản trả qua các đối tác và so các lịch trả nợ",
        ),
        t(
          "Compare the quoted return with expected credit outcomes",
          "So tỷ suất công bố với kết quả tín dụng kỳ vọng",
        ),
        t(
          "Check payment timing and exposure to shared shocks",
          "Kiểm tra thời điểm thu tiền và rủi ro do cùng chịu cú sốc",
        ),
        t(
          "Compare ownership dilution with contractual repayment",
          "So pha loãng sở hữu với cam kết trả nợ theo hợp đồng",
        ),
        t(
          "Stress-test a loan portfolio in a spreadsheet",
          "Thử tình huống căng thẳng cho danh mục vay trên bảng tính",
        ),
      ],
      context: t(
        "Foundry's workshops are comparing loans with an ownership offer. The contract, who holds the risk, and when cash actually moves matter more than a rate displayed on the platform.",
        "Các xưởng trên Foundry đang so phương án vay với chào bán cổ phần. Điều khoản, bên chịu rủi ro và lúc tiền thực sự về quan trọng hơn mức lãi hiển thị trên trang.",
      ),
      outcome: t(
        "Reconcile the receipts and fees, distinguish expected outcomes from stress tests, and explain what still needs to be verified. All offers and inputs are fictional; no account or real money is required.",
        "Đối chiếu tiền thu và phí, tách kết quả kỳ vọng khỏi tình huống căng thẳng, và nêu điều còn cần xác minh. Mọi đề nghị và số liệu đều giả định; không cần tài khoản hay tiền thật.",
      ),
    }),
    readingLendingCash,
    readingLendingParticipants,
    readingLendingServicing,
    readingLendingAmortization,
    readingLendingPricing,
    readingLendingLiquidity,
    readingLendingConcentration,
    readingLendingEquity,
    readingLendingWorkshop,
  ],
} as const;
import { readingLendingAmortization } from "./lending-amortization";
