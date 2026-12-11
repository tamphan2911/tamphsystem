import {
  macroMatchingQuestions,
  type MacroReasoningAssessment,
  type ReasoningPair,
} from "./spending-fiscal-bank";

export const moneyIslmEvidence = {
  "macroeconomics-1-money": [
    [
      [
        "A customer moves existing deposits through a payment app. The app neither holds stored value nor extends credit.",
        "Khách dùng ứng dụng để chuyển tiền gửi có sẵn. Ứng dụng không giữ số dư riêng và không cấp tín dụng.",
      ],
      [
        "The app is a payment instrument; adding the transferred amount again would double count money.",
        "Ứng dụng là phương tiện thanh toán; cộng thêm số tiền đã chuyển sẽ tính trùng.",
      ],
    ],
    [
      [
        "A commercial bank reports an increase in its balance at the central bank, with currency and public deposits unchanged.",
        "Số dư của một ngân hàng thương mại tại ngân hàng trung ương tăng, còn tiền mặt và tiền gửi của công chúng giữ nguyên.",
      ],
      [
        "That balance is a reserve asset of the bank and is counted in the monetary base, not in household deposits.",
        "Đó là tài sản dự trữ của ngân hàng và được tính vào tiền cơ sở, không phải tiền gửi của hộ.",
      ],
    ],
    [
      [
        "A bank approves and credits a new loan to a customer's account. No one has spent the proceeds, and fees are ignored.",
        "Ngân hàng duyệt khoản vay mới và ghi có vào tài khoản khách. Tiền vay chưa được chi và bỏ qua phí.",
      ],
      [
        "The originating bank records a new asset and liability of equal size; no reserves move at that instant.",
        "Ngân hàng ghi tăng tài sản và nợ phải trả cùng một lượng; tại thời điểm đó, dự trữ chưa chuyển đi.",
      ],
    ],
    [
      [
        "A customer at Bank A pays a supplier at Bank B using existing deposits. The banks settle with reserves, without fees.",
        "Khách ở ngân hàng A dùng tiền gửi có sẵn để trả nhà cung cấp ở ngân hàng B. Hai ngân hàng thanh toán bằng dự trữ, không thu phí.",
      ],
      [
        "Reserves and deposits shift between banks, but the two system-wide totals are unchanged by this payment.",
        "Dự trữ và tiền gửi chuyển từ ngân hàng này sang ngân hàng kia, nhưng tổng của từng loại trong cả hệ thống không bị giao dịch này làm thay đổi.",
      ],
    ],
    [
      [
        "A customer pays down loan principal using a deposit at the lender, ignoring interest and fees.",
        "Khách dùng tiền gửi tại ngân hàng cho vay để trả bớt nợ gốc, bỏ qua lãi và phí.",
      ],
      [
        "The loan asset and the deposit liability shrink together.",
        "Tài sản là khoản cho vay và nợ phải trả là tiền gửi cùng giảm.",
      ],
    ],
    [
      [
        "A bank's assets exceed liabilities, but it cannot settle a payment today without raising funds.",
        "Tài sản của ngân hàng lớn hơn nợ phải trả, nhưng hôm nay ngân hàng không thể thanh toán nếu không huy động thêm tiền.",
      ],
      [
        "This identifies a liquidity problem, not by itself negative equity.",
        "Đây là vấn đề thanh khoản; riêng dữ kiện này chưa cho thấy vốn chủ sở hữu âm.",
      ],
    ],
    [
      [
        "The central bank supplies additional reserves. Banks still hold their loan portfolios and the public holds the same currency and deposits.",
        "Ngân hàng trung ương cung thêm dự trữ. Các ngân hàng không đổi danh mục cho vay, còn công chúng giữ nguyên tiền mặt và tiền gửi.",
      ],
      [
        "Reserves per unit of deposits rise. Applying an unchanged money-to-base multiplier would be inconsistent with the observation.",
        "Dự trữ trên mỗi đơn vị tiền gửi tăng. Dùng số nhân tiền trên tiền cơ sở không đổi sẽ trái với dữ kiện.",
      ],
    ],
    [
      [
        "The policy reference rate falls by one percentage point and the quoted spread for the same borrower rises by two.",
        "Lãi suất tham chiếu giảm một điểm phần trăm, còn phần chênh lệch áp dụng cho cùng người vay tăng hai điểm.",
      ],
      [
        "The quoted borrowing cost rises by one point despite the policy easing, all else equal.",
        "Nếu các điều kiện khác giữ nguyên, lãi vay chào cho khách tăng một điểm dù chính sách đã nới lỏng.",
      ],
    ],
  ],
  "macroeconomics-1-islm": [
    [
      [
        "Borrowing rates rise with taxes, confidence, and government purchases unchanged. Interest-sensitive investment falls.",
        "Lãi vay tăng trong khi thuế, niềm tin và chi mua của chính phủ không đổi. Đầu tư nhạy với lãi suất giảm.",
      ],
      [
        "The goods-market equilibrium moves up and left along the existing IS curve.",
        "Điểm cân bằng của thị trường hàng hóa di chuyển lên trên và sang trái dọc đường IS cũ.",
      ],
    ],
    [
      [
        "Firms cut autonomous investment at every interest rate. The price level and government purchases stay fixed.",
        "Doanh nghiệp giảm đầu tư tự định tại mọi mức lãi suất. Mức giá và chi mua của chính phủ giữ nguyên.",
      ],
      [
        "The goods-market schedule shifts toward lower output at each rate.",
        "Đường cân bằng thị trường hàng hóa dịch về phía sản lượng thấp hơn tại mỗi mức lãi suất.",
      ],
    ],
    [
      [
        "Real output rises, and the central bank keeps real balances fixed. The money-demand function is unchanged.",
        "Sản lượng thực tăng, ngân hàng trung ương giữ cung tiền thực, và hàm cầu tiền không đổi.",
      ],
      [
        "The rate must rise along the existing fixed-balances LM curve to offset the increase in transaction demand.",
        "Lãi suất phải tăng dọc đường LM cũ để bù phần cầu tiền giao dịch tăng thêm.",
      ],
    ],
    [
      [
        "The central bank increases real balances while output is held fixed for the comparison.",
        "Ngân hàng trung ương tăng cung tiền thực trong phép so sánh giữ nguyên sản lượng.",
      ],
      [
        "The clearing rate falls at that output, identifying a downward shift of the fixed-balances LM curve.",
        "Lãi suất cân bằng giảm tại mức sản lượng đó; đường LM trong mô hình cung tiền cố định dịch xuống.",
      ],
    ],
    [
      [
        "At one candidate pair, planned expenditure equals output, but real money demand exceeds the real balances supplied.",
        "Tại một cặp sản lượng và lãi suất, chi tiêu dự kiến bằng sản lượng nhưng cầu tiền thực vượt cung tiền thực.",
      ],
      [
        "That pair lies on IS but not on LM; it is not a joint equilibrium.",
        "Cặp này nằm trên IS nhưng không nằm trên LM, nên chưa phải cân bằng đồng thời.",
      ],
    ],
    [
      [
        "After a rise in government purchases, the central bank keeps the policy rate fixed. Higher output raises demand for transaction balances.",
        "Sau khi chi mua của chính phủ tăng, ngân hàng trung ương giữ lãi suất chính sách. Sản lượng cao hơn làm cầu tiền giao dịch tăng.",
      ],
      [
        "The fixed-rate model requires supplying additional real balances at that rate.",
        "Trong mô hình giữ lãi suất, cần cung thêm tiền thực tại đúng mức lãi suất đó.",
      ],
    ],
    [
      [
        "Investment is higher than last quarter but lower than in a comparable scenario with the same fiscal change and no rate increase.",
        "Đầu tư cao hơn quý trước nhưng thấp hơn tình huống đối chứng có cùng thay đổi tài khóa mà lãi suất không tăng.",
      ],
      [
        "The comparison is consistent with interest-rate crowding out even though investment rose over time.",
        "So sánh này phù hợp với hiệu ứng lấn át qua lãi suất, dù đầu tư đã tăng so với kỳ trước.",
      ],
    ],
    [
      [
        "An analyst solves two IS–LM equilibria under the same fixed price level and wants to report the policy's effect on inflation.",
        "Một người giải hai điểm cân bằng IS–LM tại cùng mức giá cố định và muốn báo cáo tác động của chính sách lên lạm phát.",
      ],
      [
        "The result does not identify a price response; a price-adjustment model is needed.",
        "Kết quả không cho biết giá phản ứng thế nào; cần mô hình cho phép giá điều chỉnh.",
      ],
    ],
  ],
} as const satisfies Record<string, readonly ReasoningPair[]>;

export type MoneyIslmPool = keyof typeof moneyIslmEvidence;

export function moneyIslmQuestions(
  sessionId: string,
  pool: MoneyIslmPool,
  scope: MacroReasoningAssessment,
) {
  return macroMatchingQuestions(
    sessionId,
    pool,
    scope,
    "money-islm-v1",
    moneyIslmEvidence[pool],
    [
      "Match each independent observation to the conclusion supported by the accounts or by the stated model assumption.",
      "Ghép từng quan sát độc lập với kết luận phù hợp với các khoản mục kế toán hoặc với giả định đã nêu của mô hình.",
    ],
  );
}
