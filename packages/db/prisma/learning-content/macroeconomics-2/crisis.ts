import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoCrisis = {
  key: "crisis",
  title: t(
    "Financial cycles and crisis response",
    "Chu kỳ tài chính và ứng phó khủng hoảng",
  ),
  lessons: [
    lesson({
      key: "collateral-and-haircut",
      title: t(
        "Separate a haircut from a fall in collateral value",
        "Phân biệt tăng tỷ lệ khấu trừ với giảm giá tài sản thế chấp",
      ),
      minutes: 23,
      concept: t(
        "A lender normally advances less than the market value of collateral. The difference protects it if selling the collateral after a default brings in less than expected. In a downturn, the asset may lose value, or the lender may raise the haircut even at an unchanged quoted value. Both reduce borrowing capacity, but only an asset loss reduces the borrower's equity directly when recognized.",
        "Bên cho vay thường ứng ít hơn giá thị trường của tài sản thế chấp. Khoảng đệm giúp họ nếu phải bán tài sản sau khi người vay vỡ nợ mà thu ít hơn dự kiến. Khi thị trường suy yếu, tài sản có thể mất giá, hoặc bên cho vay có thể tăng tỷ lệ khấu trừ dù giá niêm yết chưa đổi. Cả hai làm giảm khả năng vay, nhưng chỉ khoản giảm giá trị tài sản được ghi nhận mới trực tiếp làm giảm vốn chủ của người vay.",
      ),
      method: t(
        "Write the funding cap as L = (1 − h) × V, where V is the eligible collateral's current market value and h is the haircut in decimal form. At renewal the amount rolled is the smaller of L and the old balance due. Subtract that rollover and available cash from the debt due to find any funding shortfall. Do not subtract the haircut itself from assets; it sets lending terms rather than changing the book value.",
        "Viết trần vay L = (1 − h) × V, với V là giá thị trường hiện tại của tài sản đủ điều kiện thế chấp, h là tỷ lệ khấu trừ dạng thập phân. Khi đáo hạn, khoản vay được gia hạn bằng số nhỏ hơn giữa L và dư nợ đến hạn. Lấy số phải trả trừ phần gia hạn và tiền sẵn có để tính phần thiếu. Không trừ tỷ lệ khấu trừ trực tiếp vào tài sản: nó là điều kiện tài trợ, không phải mức ghi giảm giá trị sổ sách.",
      ),
      worked: t(
        "A dealer pledges securities worth 100 and needs to roll 80. At h = 20%, the cap is 80 and the lender renews the entire amount. At the same V with h = 35%, the cap falls to 65. If the dealer has only 5 cash, its remaining gap is 80 − 65 − 5 = 10. Equity has not yet fallen from the higher haircut alone.",
        "Một công ty chứng khoán thế chấp tài sản trị giá 100 và cần gia hạn khoản vay 80. Với h = 20%, trần vay là 80 nên bên cho vay gia hạn toàn bộ. Giữ V như cũ nhưng tăng h lên 35%, trần còn 65. Nếu công ty chỉ có 5 tiền sẵn, phần thiếu là 80 − 65 − 5 = 10. Chỉ riêng việc tăng tỷ lệ khấu trừ chưa làm vốn chủ giảm.",
      ),
      variationTitle: t(
        "Collateral is marked down as well",
        "Tài sản thế chấp cũng bị ghi giảm giá trị",
      ),
      variation: t(
        "If V then falls to 90 at the 35% haircut, the lending cap becomes 58.5 and the remaining gap becomes 16.5. If the dealer had carried those securities at 100 and marks them to 90, it also recognizes a separate loss of 10. Label the two channels separately before combining any later effects.",
        "Nếu V giảm tiếp còn 90 tại h = 35%, trần vay còn 58,5 và khoản thiếu tăng lên 16,5. Nếu công ty từng ghi tài sản ở 100 và hạ giá trị sổ sách còn 90, công ty còn phải ghi khoản lỗ riêng 10. Hãy ghi rõ hai kênh trước khi cộng các tác động về sau.",
      ),
      practice: [
        t(
          "A dealer has collateral of 120, a debt of 90 due, and cash of 6. At the same price, the haircut rises from 25% to 35%. Find the new borrowing cap and remaining shortage. Does the tightening change equity on impact?",
          "Công ty có tài sản thế chấp 120, khoản nợ đến hạn 90 và tiền sẵn 6. Giá giữ nguyên nhưng tỷ lệ khấu trừ tăng từ 25% lên 35%. Tính trần vay mới và phần thiếu còn lại. Điều kiện vay chặt hơn có làm vốn chủ giảm ngay không?",
        ),
        t(
          "The new cap is 78, so cash plus the rollover covers 84 and the shortage is 6. The haircut does not itself mark down assets. Selling securities cheaply to cover that shortage can cause a loss later.",
          "Trần mới là 78, nên tiền sẵn cộng khoản gia hạn trả được 84, còn thiếu 6. Tỷ lệ khấu trừ không tự làm giảm giá trị sổ sách của tài sản. Nhưng nếu phải bán rẻ chứng khoán để bù phần thiếu, công ty có thể lỗ về sau.",
        ),
      ],
      check: [
        t(
          "A haircut rises from 20% to 35% while eligible collateral stays at market value 100. What is the new cap?",
          "Tỷ lệ khấu trừ tăng từ 20% lên 35% trong khi giá thị trường của tài sản thế chấp vẫn 100. Trần vay mới là bao nhiêu?",
        ),
        2,
        t("100", "100"),
        t("80", "80"),
        t("65", "65"),
      ],
      reading: {
        path: "08-financial-environmental-crises-09-vulnerabilities-of-banks.html",
        label: "§8.9, leverage and interconnection",
        task: t(
          "Identify how a credit loss or short-term funding pressure can have consequences beyond one borrower.",
          "Tìm vì sao khoản lỗ tín dụng hoặc áp lực vay ngắn hạn có thể ảnh hưởng xa hơn một bên vay.",
        ),
      },
    }),
    lesson({
      key: "fire-sale-feedback",
      title: t(
        "A funding gap can turn into an asset loss",
        "Thiếu vốn thanh toán có thể dẫn đến lỗ tài sản",
      ),
      minutes: 27,
      concept: t(
        "If many borrowers need cash at once, they may sell assets at lower prices. Sales can then depress valuations for other holders and make pledged collateral support less borrowing. That is a positive feedback loop: the response to the first shock reinforces it. The sequence below separates the first funding gap, the realized sale loss, and potential losses at other holders.",
        "Nếu nhiều bên vay cần tiền cùng lúc, họ có thể phải bán tài sản ở giá thấp hơn. Những giao dịch đó có thể kéo giá trị tài sản của bên khác xuống và làm tài sản thế chấp chỉ vay được ít hơn. Đây là vòng phản hồi khuếch đại: phản ứng trước cú sốc đầu lại làm cú sốc nặng thêm. Ví dụ dưới đây tách phần thiếu tiền ban đầu, khoản lỗ khi bán và khoản lỗ có thể phát sinh ở bên khác.",
      ),
      method: t(
        "If each unit of book value sells for p cash, raising G cash requires selling G/p of book value. The realized loss is G/p − G. This exercise assumes enough unpledged securities to sell at the stated price. For a different bank that holds the same type of asset and marks to that market price, multiply the percentage price fall by its book exposure, then check equity. Do not count its valuation loss as cash paid.",
        "Nếu mỗi đơn vị giá trị sổ sách bán được p tiền mặt, muốn thu G phải bán lượng tài sản có giá trị sổ sách G/p. Lỗ khi bán bằng G/p − G. Bài giả sử có đủ tài sản chưa thế chấp để bán tại giá đó. Với ngân hàng khác đang giữ cùng loại tài sản và ghi nhận theo giá thị trường này, nhân tỷ lệ giảm giá với giá trị sổ sách đang nắm giữ, rồi kiểm tra vốn chủ. Không ghi khoản lỗ định giá của ngân hàng đó như tiền mặt đã chi.",
      ),
      worked: t(
        "The dealer needs 10 cash and can sell unpledged securities at 0.75 per unit of book value. It sells 13.33 of book value and loses 3.33, reducing equity from 8 to 4.67. A different bank has an asset of the same kind at book value 40. If it also marks that asset down 25%, it loses 10 of equity even without selling. This second step is conditional on the price being representative of the bank's own asset valuations.",
        "Công ty cần 10 tiền mặt và có thể bán tài sản chưa thế chấp ở giá 0,75 trên mỗi đơn vị giá trị sổ sách. Công ty bán lượng tài sản ghi sổ khoảng 13,33, lỗ 3,33, vốn chủ từ 8 còn 4,67. Ngân hàng khác giữ tài sản cùng loại với giá trị sổ sách 40. Nếu cũng ghi giảm 25%, ngân hàng mất 10 vốn chủ dù không bán. Bước thứ hai chỉ đúng nếu giá giao dịch đó đại diện cho giá trị tài sản ngân hàng nắm giữ.",
      ),
      variationTitle: t(
        "A larger discount can consume the equity buffer",
        "Chiết giá sâu hơn có thể xóa hết vốn chủ",
      ),
      variation: t(
        "At a sale price of 0.50, covering the same cash gap of 10 needs 20 of book value and realizes a loss of 10. The dealer now has equity of −2. A bank can face a funding problem first and become insolvent after a loss; diagnosing every case from the first shortage alone misses this possibility.",
        "Nếu mỗi đơn vị tài sản chỉ bán được 0,50, muốn bù phần thiếu 10 phải bán lượng ghi sổ 20 và chịu lỗ 10. Vốn chủ công ty còn −2. Đơn vị có thể ban đầu chỉ thiếu thanh khoản, nhưng sau khi lỗ thì tài sản không còn đủ bù nợ. Chỉ nhìn khoản thiếu ban đầu sẽ bỏ sót khả năng này.",
      ),
      practice: [
        t(
          "The dealer needs 12 cash and p = 0.8. Find assets sold and the sale loss. A second institution has exposure of 30 and 7 in equity. If that entire holding is marked down at the same 20% discount, does it still have positive equity?",
          "Công ty cần 12 tiền mặt và p = 0,8. Tính lượng tài sản ghi sổ đã bán và khoản lỗ. Tổ chức thứ hai giữ 30 tài sản loại đó và có 7 vốn chủ. Nếu toàn bộ khoản nắm giữ cũng bị ghi giảm 20%, vốn chủ còn dương không?",
        ),
        t(
          "The dealer sells 15 of book value and loses 3. The second institution loses 6, leaving equity of 1. The accounting links do not tell you how many other firms hold the asset or whether the discount lasts.",
          "Công ty bán lượng ghi sổ 15 và lỗ 3. Tổ chức thứ hai lỗ 6 nên vốn chủ còn 1. Các liên hệ kế toán chưa cho biết có bao nhiêu doanh nghiệp khác nắm tài sản đó hoặc giá thấp kéo dài bao lâu.",
        ),
      ],
      check: [
        t(
          "Why can a firm that never sold the securities still report an equity loss?",
          "Vì sao doanh nghiệp không bán chứng khoán vẫn có thể ghi giảm vốn chủ?",
        ),
        1,
        t(
          "An increase in the haircut mechanically removes its deposits.",
          "Tỷ lệ khấu trừ tăng tự động làm mất tiền gửi.",
        ),
        t(
          "A representative market price can make it mark down an existing asset.",
          "Giá thị trường đại diện có thể khiến doanh nghiệp ghi giảm giá trị tài sản đang giữ.",
        ),
        t(
          "A fall in a market price always removes the same amount of its cash.",
          "Giá thị trường giảm luôn làm mất ngay đúng lượng tiền mặt tương ứng.",
        ),
      ],
      reading: {
        path: "08-financial-environmental-crises-05-model-house-price-bubble.html",
        label: "§8.5, feedback in asset prices",
        task: t(
          "Distinguish a stabilizing price adjustment from a feedback mechanism that amplifies an initial price change.",
          "Phân biệt điều chỉnh giá giúp thị trường ổn định với vòng phản hồi làm biến động ban đầu mạnh hơn.",
        ),
      },
    }),
    lesson({
      key: "crisis-financing-and-capital",
      title: t(
        "Compare a liquidity backstop with a capital injection",
        "So hỗ trợ thanh khoản với góp thêm vốn chủ sở hữu",
      ),
      minutes: 25,
      concept: t(
        "A backstop can prevent forced sales when a firm cannot roll a sound position, but it does not compensate owners for losses that have already occurred. An equity injection helps both cash and capital if it is paid in cash. Compare the two instruments on the same balance sheet and specify what liabilities remain. Their accounting effects are distinct from the policy questions of eligibility, losses, and public safeguards.",
        "Nguồn cho vay dự phòng có thể ngăn bán tháo khi doanh nghiệp thiếu vốn gia hạn một vị thế còn tốt, nhưng không bù lỗ đã xảy ra cho chủ sở hữu. Góp vốn bằng tiền mặt làm tăng cả lượng tiền sẵn và vốn chủ. Hãy so hai công cụ trên cùng bảng cân đối và ghi rõ những khoản nợ nào vẫn còn. Tác động kế toán khác với các câu hỏi chính sách như ai đủ điều kiện, ai chịu lỗ và cần bảo vệ công quỹ ra sao.",
      ),
      method: t(
        "Start from the shortfall after private refinancing and cash. A backstop loan raises cash and liabilities by the same amount before payment; injected equity raises cash and equity by the same amount before payment. Paying off the maturing private debt then shrinks cash and that old liability. If both instruments cover the entire shortfall, neither requires a sale, but equity and the final funding mix differ.",
        "Bắt đầu với khoản thiếu sau khi tính gia hạn tư nhân và tiền sẵn. Khoản vay dự phòng làm tiền và nợ phải trả tăng cùng lượng trước khi thanh toán; vốn góp làm tiền và vốn chủ tăng cùng lượng. Trả khoản nợ tư nhân đến hạn làm giảm tiền và khoản nợ cũ. Nếu mỗi công cụ đều bù đủ khoản thiếu, không phải bán tài sản, nhưng vốn chủ và cơ cấu nguồn tài trợ cuối cùng khác nhau.",
      ),
      worked: t(
        "A firm with equity of 8 needs 10 after cash and private rollover. A new official loan of 10 meets the shortfall. No sale occurs, equity remains 8, and 10 of its post-payment liabilities is now official funding. A cash equity injection of 10 also closes the shortfall and avoids the sale, but leaves equity at 18 with no new official debt. Neither balance-sheet calculation establishes that public support is warranted.",
        "Doanh nghiệp có vốn chủ 8 và thiếu 10 sau khi dùng tiền sẵn và gia hạn tư nhân. Khoản vay chính thức mới 10 bù đủ. Không cần bán tài sản, vốn chủ giữ 8, và trong nợ còn lại có 10 vay chính thức. Góp 10 vốn bằng tiền mặt cũng bù đủ, không cần bán, nhưng vốn chủ lên 18 và không phát sinh nợ vay chính thức. Hai phép tính chưa kết luận được có đáng dùng nguồn lực công hay không.",
      ),
      variationTitle: t(
        "The loan is smaller than the shortage",
        "Khoản vay nhỏ hơn phần thiếu",
      ),
      variation: t(
        "If the loan is only 6, the firm must still raise 4 by selling unpledged assets. At 0.75 cash per unit of book value, that realizes a loss of 1.33. Equity ends at about 6.67, rather than 8. Test the sale-price assumption and whether the borrowing can actually be approved against eligible collateral.",
        "Nếu chỉ vay được 6, doanh nghiệp vẫn phải kiếm 4 bằng cách bán tài sản chưa thế chấp. Tại giá 0,75 trên một đơn vị sổ sách, khoản bán gây lỗ khoảng 1,33. Vốn chủ cuối cùng còn khoảng 6,67 thay vì 8. Hãy kiểm tra giả định giá bán và khoản vay có thực sự được duyệt với tài sản đủ điều kiện hay không.",
      ),
      practice: [
        t(
          "After recognizing losses, a firm has equity −3 and a funding gap of 7. Compare a fully funded loan of 7 with a cash equity contribution of 7. What important eligibility question is missing from this arithmetic?",
          "Sau khi ghi lỗ, doanh nghiệp có vốn chủ −3 và thiếu 7 tiền thanh toán. So khoản vay đủ 7 với góp 7 vốn bằng tiền mặt. Phép tính còn thiếu câu hỏi quan trọng nào về điều kiện hỗ trợ?",
        ),
        t(
          "Both supply 7 cash if they can be obtained. The loan leaves equity at −3; the contribution raises it to 4. In practice, determine whether a borrower with doubtful solvency is eligible for the proposed backstop and whether the required collateral exists. A committed contribution or a restructuring plan is also not automatic.",
          "Cả hai cung cấp 7 tiền mặt nếu thực hiện được. Khoản vay để lại vốn chủ −3; vốn góp nâng vốn chủ lên 4. Trong thực tế cần xác định doanh nghiệp có khả năng trả nợ đáng ngờ có đủ điều kiện vay dự phòng không và có tài sản thế chấp cần thiết không. Vốn góp cam kết hay kế hoạch tái cơ cấu cũng không tự có.",
        ),
      ],
      check: [
        t(
          "Which action increases equity on impact, holding asset valuations fixed?",
          "Giữ định giá tài sản không đổi, biện pháp nào làm vốn chủ tăng ngay?",
        ),
        0,
        t(
          "Shareholders contribute new cash equity.",
          "Cổ đông góp vốn mới bằng tiền mặt.",
        ),
        t(
          "A lender advances a new secured loan at par.",
          "Bên cho vay cấp khoản vay bảo đảm mới theo đúng số tiền vay.",
        ),
        t(
          "A private lender renews the same principal balance.",
          "Bên cho vay tư nhân gia hạn cùng dư nợ gốc.",
        ),
      ],
      reading: {
        path: "08-financial-environmental-crises-10-instability-of-financial-system.html",
        label: "§8.10, policy responses and safeguards",
        task: t(
          "Identify why reducing the systemic cost of a run and protecting owners from losses are different objectives.",
          "Nêu vì sao giảm tổn thất toàn hệ thống khi có làn sóng rút vốn khác với bảo vệ chủ sở hữu khỏi bị lỗ.",
        ),
      },
    }),
    lesson({
      key: "counterparty-crisis-brief",
      title: t(
        "Crisis brief: reconcile the dealer and its funding bank",
        "Bản phân tích khủng hoảng: đối chiếu công ty vay và ngân hàng tài trợ",
      ),
      minutes: 35,
      workshop: true,
      concept: t(
        "A dealer's short-term loan is a liability of the dealer and an asset of its funding bank. One firm may want to conserve its own liquidity while its decision makes another firm sell. Trace the two ledgers before treating a decision as beneficial for the system. The exercise deliberately assumes full payment of maturing private debt where funding or asset sales make it feasible.",
        "Khoản vay ngắn hạn là nợ của công ty chứng khoán và là tài sản của ngân hàng tài trợ. Một bên có thể muốn giữ thanh khoản của mình, nhưng quyết định đó buộc bên kia phải bán tài sản. Hãy theo dõi cả hai bảng trước khi kết luận quyết định có lợi cho toàn hệ thống. Bài giả sử khoản nợ tư nhân đến hạn được trả đủ nếu vay thêm hoặc bán tài sản đủ để thanh toán.",
      ),
      method: t(
        `[Download the crisis scenarios](${macroTwoPractice}/crisis-scenarios.csv). In every row compute the private roll, cash shortfall, sale proceeds required after support, and final equity. The dealer has a separate stock of unpledged securities sufficient for the stated sales. At the private funding bank, the original loan asset of 80 falls to the rolled amount, and settlement cash rises by the difference if the balance is paid in full. Do not insert the bank's receipt as new system wealth.`,
        `[Tải bảng kịch bản khủng hoảng](${macroTwoPractice}/crisis-scenarios.csv). Với mỗi dòng, tính khoản gia hạn tư nhân, số tiền còn thiếu, tiền cần thu từ bán tài sản sau hỗ trợ và vốn chủ cuối kỳ. Công ty có đủ chứng khoán chưa thế chấp cho các khoản bán trong bài. Tại ngân hàng tài trợ tư nhân, tài sản cho vay ban đầu 80 giảm còn số được gia hạn, còn tiền nhận khi quyết toán tăng đúng phần chênh nếu nợ được trả đủ. Không coi khoản ngân hàng nhận là tài sản ròng mới của cả hệ thống.`,
      ),
      worked: t(
        "In `haircut`, private lending rolls only 65 and A pays the remaining 15 using 5 cash and 10 in forced-sale proceeds. A loses 3.33 on the sale and ends with equity 4.67. The funding bank receives 15 in cash against a 15 decline in its loan asset, so its equity is unchanged by this settlement alone. If the bank holds separate assets affected by the sale price, it must assess those exposures independently.",
        "Trong `haircut`, ngân hàng chỉ gia hạn 65. Công ty A trả 15 còn lại bằng 5 tiền sẵn và 10 từ bán tài sản. A lỗ 3,33 khi bán và còn vốn chủ 4,67. Ngân hàng tài trợ nhận 15 tiền mặt đồng thời giảm 15 tài sản cho vay, nên riêng quyết toán này không làm vốn chủ ngân hàng đổi. Nếu ngân hàng còn giữ tài sản riêng bị ảnh hưởng bởi giá bán, phải đánh giá khoản đó riêng.",
      ),
      variationTitle: t(
        "When both asset values and lending terms deteriorate",
        "Khi cả giá tài sản và điều kiện vay cùng xấu đi",
      ),
      variation: t(
        "In `mark-down-and-haircut`, opening equity is already −2 after a recognized 10 loss, since the collateral falls from 100 to 90. Do not deduct the 10 a second time. Private refinancing is now 58.5. The 16.5 cash shortage requires selling 22 of book value, realizing another 5.5 loss. Final equity is −7.5; the full settlement assumption shifts the remaining private asset into cash without repairing dealer solvency.",
        "Trong `mark-down-and-haircut`, vốn chủ ban đầu đã là −2 sau khi ghi lỗ 10 vì giá tài sản thế chấp từ 100 xuống 90. Không trừ 10 lần nữa. Vay được gia hạn còn 58,5. Thiếu 16,5 tiền mặt nên phải bán lượng ghi sổ 22 và lỗ thêm 5,5. Vốn cuối cùng là −7,5. Giả định trả đủ cho phép ngân hàng chuyển một phần tài sản cho vay sang tiền, nhưng không khôi phục khả năng trang trải nợ của công ty.",
      ),
      practice: [
        t(
          "Compare `liquidity-backstop` with `cash-equity`. For each, report the amount of private debt roll, any forced sale, final equity and which party now supplies the missing funding. Name one balance you would verify before making this recommendation outside the model.",
          "So `liquidity-backstop` với `cash-equity`. Với mỗi phương án, nêu khoản vay tư nhân được gia hạn, tài sản buộc phải bán nếu có, vốn chủ cuối cùng và bên nào bù nguồn thiếu. Nêu một số dư cần xác minh trước khi đề xuất ngoài mô hình.",
        ),
        t(
          "Both roll 65 and avoid a forced sale. The official loan supplies 10, leaving equity at 8 and adding an official liability of 10. Cash equity supplies 10 from investors and leaves equity at 18 instead. The private bank is still repaid 15. Verify cash available on the settlement date, values of unencumbered assets, or whether losses are already in the equity figures.",
          "Cả hai cùng gia hạn 65 và không phải bán tài sản. Khoản vay chính thức bù 10, vốn chủ giữ 8 và nợ vay chính thức tăng 10. Vốn góp của nhà đầu tư cũng bù 10 nhưng nâng vốn chủ lên 18. Ngân hàng tư nhân vẫn được trả 15. Cần xác minh tiền sẵn đúng ngày thanh toán, giá trị tài sản chưa cầm cố hoặc số vốn chủ đã tính khoản lỗ hay chưa.",
        ),
      ],
      check: [
        t(
          "The private bank receives cash as the dealer repays part of a loan. What happens to the bank's equity from this entry alone?",
          "Ngân hàng tư nhân nhận tiền khi công ty trả bớt khoản vay. Chỉ bút toán này làm vốn chủ ngân hàng đổi thế nào?",
        ),
        1,
        t(
          "Equity rises by the full repayment, regardless of earlier valuation.",
          "Vốn chủ tăng toàn bộ khoản trả, không phụ thuộc định giá trước đó.",
        ),
        t(
          "Equity is unchanged if cash received equals the carrying value released.",
          "Vốn chủ không đổi nếu tiền nhận bằng giá trị sổ sách khoản cho vay giảm.",
        ),
        t(
          "Equity falls by the same amount as the loan balance.",
          "Vốn chủ giảm đúng bằng phần dư nợ giảm.",
        ),
      ],
      reading: {
        path: "08-financial-environmental-crises-07-borrowing-lending-aggregate-consumption.html",
        label: "§8.7, credit and spillovers",
        task: t(
          "Connect a tighter borrowing constraint to a possible reduction in spending; distinguish it from the settlement entries.",
          "Nối giới hạn vay chặt hơn với khả năng chi tiêu giảm; phân biệt kênh này với các bút toán quyết toán.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
