import {
  chapterExercises as exercises,
  openStax,
  p,
  type TextbookSection,
} from "./model";

export const macroOutcomes: readonly TextbookSection[] = [
  {
    moduleId: "macroeconomics-1-inflation",
    introKey: "policy-introduction-v1",
    coreKeys: [
      "unemployment-types",
      "inflation-types",
      "redistribution",
      "expectations",
    ],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 8 (unemployment), Ch. 9 (inflation) and Ch. 12 (the Phillips curve).",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 8 (thất nghiệp), chương 9 (lạm phát) và chương 12 (đường Phillips).",
    ),
    map: p(
      "Read in order: unemployment over the cycle and over longer periods; inflation, disinflation and deflation; purchasing power and indexation; the Phillips curve, expectations and supply shocks.",
      "Đọc lần lượt: thất nghiệp theo chu kỳ và trong dài hạn; lạm phát, lạm phát chậm lại và giảm phát; sức mua và điều chỉnh theo chỉ số giá; đường Phillips, kỳ vọng và cú sốc cung.",
    ),
    concepts: [
      {
        key: "indexation-and-real-income",
        after: "redistribution",
        title: p(
          "Purchasing power, real income, and indexation",
          "Sức mua, thu nhập thực và điều chỉnh theo chỉ số giá",
        ),
        passage: openStax(
          "macro",
          "9-5-indexing-and-its-limitations",
          "OpenStax §9.5",
        ),
        focus: p(
          "Distinguish what indexation protects from what a published price index does not capture.",
          "Phân biệt phần được bảo vệ nhờ điều chỉnh theo chỉ số với những chi phí mà chỉ số công bố không phản ánh.",
        ),
        theory: [
          [
            p(
              "Nominal income and purchasing power",
              "Thu nhập danh nghĩa và sức mua",
            ),
            p(
              "Nominal income is expressed in current currency units. Real income expresses the purchasing power of that income by comparing it with a price index. If nominal income grows by g and the relevant price level grows by π over the same period, the ratio of new to old real income is (1 + g)/(1 + π), with rates written as decimals.",
              "Thu nhập danh nghĩa là số tiền nhận được theo giá hiện hành. Thu nhập thực phản ánh sức mua của số tiền đó khi đối chiếu với chỉ số giá. Nếu thu nhập danh nghĩa tăng g và mức giá tương ứng tăng π trong cùng kỳ, tỷ số thu nhập thực mới trên cũ là (1 + g)/(1 + π), với các tỷ lệ viết dưới dạng số thập phân.",
            ),
          ],
          [
            p(
              "How indexation works",
              "Điều chỉnh theo chỉ số diễn ra thế nào?",
            ),
            p(
              "An indexed payment changes according to a specified index and adjustment schedule. If it exactly matches a relevant price index without delay, it preserves purchasing power relative to that index. With a fixed nominal payment, higher-than-expected inflation instead reduces the purchasing power of what the recipient is paid.",
              "Khoản thanh toán được điều chỉnh theo chỉ số sẽ thay đổi theo chỉ số và thời điểm đã thỏa thuận. Nếu khoản tiền thay đổi đúng bằng chỉ số giá phù hợp và không có độ trễ, sức mua tính theo chỉ số đó được giữ nguyên. Ngược lại, với khoản thanh toán cố định bằng tiền, lạm phát cao hơn dự kiến làm sức mua của số tiền người nhận thực lĩnh giảm.",
            ),
          ],
          [
            p("What remains unprotected?", "Phần nào vẫn chưa được bảo vệ?"),
            p(
              "Different households buy different baskets. A broad index may miss a household's most important expenses. Delays, caps and partial adjustments can also leave losses. Before claiming protection, identify the reference index, period, and timing of the adjustment.",
              "Mỗi hộ mua một giỏ hàng khác nhau. Chỉ số chung có thể không phản ánh đúng những khoản chi quan trọng nhất của một hộ. Điều chỉnh chậm, có trần hoặc chỉ bù một phần vẫn có thể làm sức mua giảm. Trước khi kết luận đã bảo vệ được sức mua, hãy xem chỉ số tham chiếu, kỳ đo và thời điểm điều chỉnh.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Prices rose 6% last year and 2% this year. Is this deflation?",
          "Giá tăng 6% năm trước và 2% năm nay. Đây có phải giảm phát không?",
        ),
        p(
          "No. Inflation slowed, but the price level still increased. Deflation would require a falling price level.",
          "Không. Lạm phát chậm lại nhưng mức giá vẫn tăng. Giảm phát đòi hỏi mức giá chung giảm.",
        ),
      ],
      [
        p(
          "Does a fixed nominal payment preserve purchasing power when prices rise?",
          "Khoản tiền cố định có giữ được sức mua khi giá tăng không?",
        ),
        p(
          "No. The same nominal amount buys less. Full and timely indexation to a relevant price index could preserve purchasing power relative to that index.",
          "Không. Cùng số tiền mua được ít hơn. Điều chỉnh đầy đủ, đúng thời điểm theo một chỉ số giá phù hợp có thể giữ sức mua theo chỉ số đó.",
        ),
      ],
      [
        p(
          "What evidence distinguishes lower hiring in a downturn from a persistent mismatch of skills?",
          "Bằng chứng nào giúp phân biệt giảm tuyển dụng do suy giảm kinh tế với tình trạng kỹ năng không phù hợp kéo dài?",
        ),
        p(
          "Examine overall job vacancies and spending over the cycle, and compare the skills and locations employers need with those of job seekers. The unemployment rate alone cannot distinguish the mechanisms.",
          "Xem số việc tuyển và chi tiêu chung qua chu kỳ, rồi đối chiếu kỹ năng và địa điểm nhà tuyển dụng cần với người tìm việc. Chỉ nhìn tỷ lệ thất nghiệp không phân biệt được hai cơ chế.",
        ),
      ],
      [
        p(
          "Can inflation rise at the same output gap in the short-run Phillips model?",
          "Trong mô hình Phillips ngắn hạn, lạm phát có thể tăng khi chênh lệch sản lượng không đổi không?",
        ),
        p(
          "Yes. Higher expected inflation or an adverse cost shock can shift the relationship. A change in the gap is not needed for those mechanisms.",
          "Có. Lạm phát kỳ vọng tăng hoặc cú sốc chi phí bất lợi có thể làm đường dịch chuyển. Chênh lệch sản lượng không nhất thiết phải đổi.",
        ),
      ],
    ],
    reviewLinks: exercises("macro", 8, 9, 12),
  },
  {
    moduleId: "macroeconomics-1-open",
    introKey: "policy-introduction-v1",
    coreKeys: ["trade", "balance-of-payments", "exchange-rates", "regimes"],
    bookRange: p(
      "OpenStax, *Principles of Macroeconomics 3e*, Ch. 19 for comparative advantage, Ch. 10 for trade and capital flows, and Ch. 16 for exchange rates.",
      "OpenStax, *Principles of Macroeconomics 3e*, chương 19 về lợi thế so sánh, chương 10 về thương mại và dòng vốn, chương 16 về tỷ giá.",
    ),
    map: p(
      "Read in order: comparative advantage; trade and the current account; nominal and real exchange rates; adjustment and fixed or floating exchange rates.",
      "Đọc lần lượt: lợi thế so sánh; thương mại và tài khoản vãng lai; tỷ giá danh nghĩa và tỷ giá thực; điều chỉnh tỷ giá và các cơ chế cố định hoặc thả nổi.",
    ),
    concepts: [
      {
        key: "current-account-vs-trade",
        after: "balance-of-payments",
        title: p(
          "Trade balance, current account, and their interpretation",
          "Cán cân thương mại, tài khoản vãng lai và cách diễn giải",
        ),
        passage: openStax(
          "macro",
          "10-1-measuring-trade-balances",
          "OpenStax §10.1",
        ),
        focus: p(
          "Locate the trade and current-account components, and check which transactions appear outside exports and imports.",
          "Xác định các thành phần của cán cân thương mại và tài khoản vãng lai; xem nghiệp vụ nào không thuộc xuất nhập khẩu.",
        ),
        theory: [
          [
            p("What is counted?", "Tính những khoản nào?"),
            p(
              "The balance on goods and services equals exports minus imports of goods and services. The current account adds net primary income, such as receipts on overseas investments, and net secondary income, such as transfers received less transfers paid. A country can import more goods and services than it exports and still have a current-account surplus if its net income receipts are large enough.",
              "Cán cân hàng hóa và dịch vụ bằng xuất khẩu trừ nhập khẩu hàng hóa và dịch vụ. Tài khoản vãng lai cộng thêm thu nhập sơ cấp ròng, chẳng hạn thu nhập nhận từ đầu tư ở nước ngoài, và thu nhập thứ cấp ròng, chẳng hạn chuyển giao nhận được trừ chuyển giao gửi đi. Một nước có thể nhập hàng hóa và dịch vụ nhiều hơn xuất mà vẫn thặng dư vãng lai nếu thu nhập ròng đủ lớn.",
            ),
          ],
          [
            p("Saving and investment", "Tiết kiệm và đầu tư"),
            p(
              "Under the standard national-income accounting conventions, the current account corresponds to national saving less domestic investment. When domestic investment exceeds national saving, the difference is financed in net terms from abroad. That is an accounting relationship, not evidence of why saving or investment changed.",
              "Theo cách hạch toán thu nhập quốc dân thông thường, cán cân vãng lai tương ứng với tiết kiệm quốc gia trừ đầu tư trong nước. Nếu đầu tư trong nước lớn hơn tiết kiệm quốc gia, phần chênh lệch được tài trợ ròng từ nước ngoài. Đây là quan hệ kế toán, không phải bằng chứng về nguyên nhân tiết kiệm hay đầu tư thay đổi.",
            ),
          ],
          [
            p(
              "What the sign does not tell us",
              "Không thể suy gì chỉ từ dấu của cán cân?",
            ),
            p(
              "A deficit does not by itself prove poor competitiveness or unsustainable borrowing. Examine whether it reflects investment growth, weaker saving, or changes in net income, and what liabilities and repayment risks accompany the financing.",
              "Thâm hụt không tự nó chứng minh năng lực cạnh tranh kém hay nợ không bền vững. Cần xem đầu tư tăng, tiết kiệm giảm hay thu nhập ròng thay đổi, đồng thời xem nguồn tài trợ tạo ra nghĩa vụ và rủi ro trả nợ nào.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Can a country with higher productivity in both goods still benefit from specialization?",
          "Một nước có năng suất cao hơn ở cả hai mặt hàng vẫn có thể hưởng lợi từ chuyên môn hóa không?",
        ),
        p(
          "Yes. Comparative advantage depends on relative opportunity cost. A country specializes where its forgone output of the other good is relatively lower, not simply where it is faster.",
          "Có. Lợi thế so sánh dựa vào chi phí cơ hội tương đối. Nước đó chuyên môn hóa ở mặt hàng mà để sản xuất thêm, họ phải từ bỏ tương đối ít hàng kia hơn.",
        ),
      ],
      [
        p(
          "With a rate quoted as VND per USD, what does an increase in the quote mean?",
          "Khi tỷ giá được yết bằng VND trên một USD, tỷ giá tăng có nghĩa gì?",
        ),
        p(
          "One dollar costs more VND. The VND has depreciated against the dollar under this quotation convention.",
          "Một USD đổi được nhiều VND hơn. Theo cách yết này, VND mất giá so với USD.",
        ),
      ],
      [
        p(
          "Net exports are −5, net primary income is +9 and net transfers are −1. Find the current-account balance.",
          "Xuất khẩu ròng bằng −5, thu nhập sơ cấp ròng +9 và chuyển giao ròng −1, cùng đơn vị. Tính cán cân vãng lai.",
        ),
        p(
          "It is −5 + 9 − 1 = +3, a surplus. The trade balance and current account have different signs.",
          "Cán cân vãng lai bằng −5 + 9 − 1 = +3, tức thặng dư. Cán cân thương mại và cán cân vãng lai khác dấu.",
        ),
      ],
    ],
    reviewLinks: exercises("macro", 10, 16, 19),
  },
];
