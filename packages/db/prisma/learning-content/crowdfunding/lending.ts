import { readingLendingAmortization } from "./lending-amortization";
import { readingLendingCash } from "./lending-cash";
import { readingLendingConcentration } from "./lending-concentration";
import { readingLendingCoverage } from "./lending-coverage";
import { readingLendingEquity } from "./lending-equity";
import { readingLendingExposure } from "./lending-exposure";
import { readingFinancingOffers } from "./lending-financing-workshop";
import { readingLendingLiquidity } from "./lending-liquidity";
import { readingLendingObservation } from "./lending-observation";
import { readingLendingPacing } from "./lending-pacing";
import { readingLendingParticipants } from "./lending-participants";
import {
  readingDeferralTerms,
  readingEarlyPayoff,
  readingPartialInstallment,
} from "./lending-payment-events";
import {
  readingCappedGuarantee,
  readingCashAndRemainingValue,
  readingFollowOnRound,
  readingOverdueBalances,
} from "./lending-portfolio-decisions";
import { readingLendingPriority } from "./lending-priority";
import { readingLendingPricing } from "./lending-pricing";
import { readingLendingRecovery } from "./lending-recovery";
import { readingLendingServicing } from "./lending-servicing";
import { readingLendingUnderwriting } from "./lending-underwriting";
import { readingLendingValuation } from "./lending-valuation";
import { readingLendingWorkshop } from "./lending-workshop";
import { crowdIntroduction, t } from "./model";
import { lendingTheory } from "./theory";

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
          "Distinguish repayment claims, ownership rights and who bears risk",
          "Phân biệt quyền đòi nợ, quyền sở hữu và bên chịu rủi ro",
        ),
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
          "Compare effective borrowing cost and cash coverage by due date",
          "So chi phí vay thực tế và khả năng trả nợ theo từng hạn",
        ),
        t(
          "Estimate loss and compare recoveries with different dates and priorities",
          "Tính tổn thất và so các phương án thu hồi khác ngày, khác thứ tự ưu tiên",
        ),
        t(
          "Compare loan performance on a common horizon and check shared exposure",
          "So kết quả khoản vay trên cùng kỳ theo dõi và kiểm tra rủi ro chung",
        ),
        t(
          "Calculate dilution and distinguish new financing from resale",
          "Tính pha loãng và phân biệt vốn phát hành mới với tiền bán cổ phần cũ",
        ),
        t(
          "Stress-test an underwriting calendar and a loan portfolio",
          "Thử tình huống bất lợi cho lịch thẩm định và danh mục cho vay",
        ),
        t(
          "Compare funding offers against a cash floor and an ownership limit",
          "So các phương án huy động theo mức tiền dự phòng và tỷ lệ sở hữu cần giữ",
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
    lendingTheory,
    readingLendingCash,
    readingLendingParticipants,
    readingLendingServicing,
    readingLendingAmortization,
    readingPartialInstallment,
    readingEarlyPayoff,
    readingDeferralTerms,
    readingLendingPacing,
    readingLendingCoverage,
    readingLendingPricing,
    readingLendingExposure,
    readingLendingRecovery,
    readingLendingPriority,
    readingCappedGuarantee,
    readingLendingObservation,
    readingOverdueBalances,
    readingLendingLiquidity,
    readingLendingConcentration,
    readingLendingEquity,
    readingLendingValuation,
    readingFollowOnRound,
    readingCashAndRemainingValue,
    readingLendingUnderwriting,
    readingLendingWorkshop,
    readingFinancingOffers,
  ],
} as const;
