import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";

export const macroExternalReadings: Readonly<Record<string, ReadingDepth>> = {
  "open-textbook-current-account-vs-trade-v1": {
    sections: [
      [
        p(
          "Trade is one part of the current account",
          "Thương mại là một phần của tài khoản vãng lai",
        ),
        p(
          "Net exports equal exports of goods and services minus imports of goods and services. The current account also includes net primary income such as cross-border earnings or returns on investments, and net secondary income such as current transfers. An export enters trade; a dividend received from abroad enters primary income. State whether a source's headline trade balance covers goods only or goods and services before comparing it with the current account.",
          "Xuất khẩu ròng bằng xuất khẩu hàng hóa và dịch vụ trừ nhập khẩu hàng hóa và dịch vụ. Tài khoản vãng lai còn gồm thu nhập sơ cấp ròng như thu nhập lao động và lợi tức đầu tư qua biên giới, cùng thu nhập thứ cấp ròng như chuyển giao vãng lai. Xuất hàng thuộc thương mại; nhận cổ tức nước ngoài thuộc thu nhập sơ cấp. Khi so với tài khoản vãng lai, hãy xem số liệu cán cân thương mại chỉ tính hàng hóa hay tính cả dịch vụ.",
        ),
      ],
      [
        p(
          "How saving and investment enter the accounts",
          "Tiết kiệm và đầu tư đi vào tài khoản bằng cách nào?",
        ),
        p(
          "In the simple output accounting identity, Y = C + I + G + NX, subtract domestic absorption to get net exports. If national saving is defined using gross national disposable income including net current income flows, saving minus investment corresponds to the current account under consistent conventions. An identity reconciles amounts measured after decisions. It does not show whether saving, investment, exchange rates or another variable caused the observed change.",
          "Trong đồng nhất thức sản lượng giản lược Y = C + I + G + NX, lấy sản lượng trừ chi tiêu trong nước sẽ ra xuất khẩu ròng. Nếu xác định tiết kiệm quốc gia từ thu nhập quốc gia khả dụng gồm các dòng thu nhập vãng lai ròng, tiết kiệm trừ đầu tư tương ứng tài khoản vãng lai khi dùng quy ước nhất quán. Đồng nhất thức đối chiếu các khoản sau khi quyết định đã diễn ra, không chỉ ra tiết kiệm, đầu tư, tỷ giá hay biến nào gây ra thay đổi quan sát được.",
        ),
      ],
      [
        p(
          "A balance sign is not a welfare conclusion",
          "Dấu cán cân không phải kết luận về phúc lợi",
        ),
        p(
          "A deficit can reflect investment financed by foreign saving, a temporary income decline, or unsustainable financing. A surplus can reflect strong net exports, income receipts, or weak domestic demand. The sign does not by itself reveal risk or benefit. Examine the components, what financing is used, maturities, currency exposure and whether the spending finances productive activity before judging sustainability.",
          "Thâm hụt có thể do đầu tư được tài trợ từ tiết kiệm nước ngoài, thu nhập giảm tạm thời hoặc cách tài trợ không bền vững. Thặng dư có thể do xuất khẩu ròng mạnh, nhận thu nhập nhiều hoặc cầu trong nước yếu. Chỉ dấu âm dương không cho biết rủi ro hay lợi ích. Trước khi đánh giá bền vững, hãy xem các thành phần, nguồn tài trợ, kỳ hạn, đồng tiền và khoản chi có tài trợ hoạt động tạo năng suất không.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Reconcile net exports and the current account",
        "Đối chiếu xuất khẩu ròng với tài khoản vãng lai",
      ),
      p("Item", "Khoản"),
      [p("Net contribution", "Đóng góp ròng"), p("Included in", "Thuộc")],
      [
        row(
          p("Exports less imports", "Xuất trừ nhập"),
          n("−8"),
          p("Trade and current account", "Thương mại và vãng lai"),
        ),
        row(
          p("Net primary income", "Thu nhập sơ cấp ròng"),
          n("+3"),
          p("Current account only", "Chỉ vãng lai"),
        ),
        row(
          p("Net current transfers", "Chuyển giao vãng lai ròng"),
          n("+7"),
          p("Current account only", "Chỉ vãng lai"),
        ),
        row(
          p("Current-account balance", "Cán cân vãng lai"),
          n("+2"),
          p("Sum of the three rows", "Tổng ba dòng trên"),
        ),
      ],
      p(
        "A trade deficit is compatible with a current-account surplus.",
        "Thâm hụt thương mại vẫn có thể đi cùng thặng dư vãng lai.",
      ),
    ),
    worked: p(
      "Assume exports are 92 and imports 100. Add net primary income of 3 and net current transfers of 7. The trade balance is −8 while the current account is +2. The difference is not an error; the concepts cover different transactions.",
      "Giả sử xuất khẩu 92 và nhập khẩu 100. Cộng thêm thu nhập sơ cấp ròng 3 và chuyển giao vãng lai ròng 7. Cán cân thương mại là −8 còn tài khoản vãng lai +2. Chênh lệch không phải lỗi; hai khái niệm bao gồm các giao dịch khác nhau.",
    ),
    practice: [
      p(
        "Net exports stay fixed while foreign investment income paid to domestic residents rises. Which balance changes directly?",
        "Xuất khẩu ròng không đổi còn lợi tức đầu tư từ nước ngoài trả người cư trú tăng. Cán cân nào đổi trực tiếp?",
      ),
      p(
        "The current account rises through net primary income, holding other entries fixed. Trade is unchanged.",
        "Tài khoản vãng lai tăng qua thu nhập sơ cấp ròng, nếu các khoản khác giữ nguyên. Thương mại không đổi.",
      ),
    ],
    excerpt: "macro-saving",
  },
  "open-textbook-exchange-rate-price-and-balance-sheet-channels-v1": {
    sections: [
      [
        p(
          "Declare the quote and the price levels",
          "Nêu quy ước yết tỷ giá và hai mức giá",
        ),
        p(
          "Let E be domestic currency per unit of foreign currency. An increase in E is a nominal domestic depreciation. The real exchange rate under this convention can be written E × P* / P, where P* is the foreign price level and P is domestic. An increase makes the foreign basket cost more relative to the domestic basket. Nominal depreciation and real depreciation can differ if prices at home and abroad adjust by different amounts.",
          "Gọi E là số đơn vị nội tệ trên một đơn vị ngoại tệ. E tăng là nội tệ mất giá danh nghĩa. Theo quy ước này, tỷ giá thực có thể viết E × P* / P, với P* là mức giá nước ngoài và P là mức giá trong nước. Tỷ số tăng nghĩa là giỏ nước ngoài đắt hơn tương đối so với giỏ trong nước. Mất giá danh nghĩa và thực có thể khác nhau nếu giá hai nơi điều chỉnh không giống nhau.",
        ),
      ],
      [
        p(
          "Price pass-through is not a quantity response",
          "Truyền dẫn vào giá khác với phản ứng về lượng",
        ),
        p(
          "A foreign-currency import price translates into more domestic currency after depreciation, if the foreign price and contract are fixed. Retail prices may adjust less or later because firms hedge, absorb margins or price in local currency. The trade balance depends on prices and quantities on both sides. Existing contracts can keep quantities fixed initially, so the value of imports can rise before buyers substitute. Do not infer an immediate improvement in the trade balance from the direction of the rate alone.",
          "Giá nhập bằng ngoại tệ quy ra nhiều nội tệ hơn sau mất giá nếu giá ngoại tệ và hợp đồng giữ nguyên. Giá bán lẻ có thể tăng ít hoặc chậm hơn vì doanh nghiệp phòng ngừa rủi ro, giảm biên lợi nhuận hoặc định giá bằng nội tệ. Cán cân thương mại phụ thuộc giá và lượng ở cả hai chiều. Hợp đồng cũ có thể giữ lượng cố định lúc đầu, khiến giá trị nhập khẩu tăng trước khi người mua kịp thay thế. Chỉ chiều tỷ giá chưa cho biết cán cân cải thiện ngay.",
        ),
      ],
      [
        p(
          "Translate both sides of a foreign-currency exposure",
          "Quy đổi cả hai phía của trạng thái ngoại tệ",
        ),
        p(
          "A firm with unhedged foreign debt owes more domestic currency per unit of debt after depreciation. Foreign-currency cash receipts or hedges can offset part of that exposure. An exporter is not automatically unexposed: imported inputs and foreign-currency debt may rise in domestic value too. Compare net payable or receivable positions for the same date and currencies before claiming who benefits.",
          "Doanh nghiệp có nợ ngoại tệ không phòng ngừa phải dùng nhiều nội tệ hơn để trả mỗi đơn vị nợ khi nội tệ mất giá. Khoản thu ngoại tệ hoặc hợp đồng phòng ngừa có thể bù một phần. Doanh nghiệp xuất khẩu không tự động tránh được rủi ro: đầu vào nhập và nợ ngoại tệ cũng có thể tăng khi quy đổi. Trước khi kết luận ai có lợi, hãy so trạng thái phải trả hoặc phải thu ròng ở cùng thời điểm và đồng tiền.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Three channels after nominal depreciation",
        "Ba kênh sau khi nội tệ mất giá danh nghĩa",
      ),
      p("Channel", "Kênh"),
      [
        p("At the first comparison", "Khi so bước đầu"),
        p("What could alter it", "Yếu tố có thể làm kết quả khác"),
      ],
      [
        row(
          p("Import invoice", "Hóa đơn nhập"),
          p(
            "Costs more domestic currency at the same foreign price.",
            "Tốn nhiều nội tệ hơn với cùng giá ngoại tệ.",
          ),
          p(
            "Currency of invoice, price changes and hedges.",
            "Đồng tiền hóa đơn, thay đổi giá và phòng ngừa.",
          ),
        ),
        row(
          p("Trade volumes", "Lượng xuất nhập"),
          p("May not react immediately.", "Có thể chưa phản ứng ngay."),
          p(
            "Demand elasticities and contract timing.",
            "Độ co giãn cầu và thời hạn hợp đồng.",
          ),
        ),
        row(
          p("Foreign debt", "Nợ ngoại tệ"),
          p(
            "Domestic value rises unless offset.",
            "Giá trị nội tệ tăng nếu không có phần bù.",
          ),
          p(
            "Foreign receipts, assets and hedge terms.",
            "Khoản thu, tài sản ngoại tệ và điều khoản phòng ngừa.",
          ),
        ),
      ],
      p(
        "State the currency quote before using these directions.",
        "Nêu cách yết tỷ giá trước khi áp dụng các chiều tác động.",
      ),
    ),
    worked: p(
      "The quote changes from 24,000 to 25,000 VND per USD. A USD 1,000 invoice rises from 24 to 25 million VND. A USD 400 receivable rises from 9.6 to 10 million VND, so the net USD 600 payable rises from 14.4 to 15 million VND. The net exposure differs from the gross invoice change.",
      "Tỷ giá từ 24.000 lên 25.000 đồng/USD. Hóa đơn 1.000 USD từ 24 lên 25 triệu đồng. Khoản phải thu 400 USD từ 9,6 lên 10 triệu đồng, nên khoản phải trả ròng 600 USD từ 14,4 lên 15 triệu đồng. Mức tác động ròng khác mức tăng của hóa đơn gộp.",
    ),
    practice: [
      p(
        "If the quote E rises by 5% but domestic prices also rise by 5% and foreign prices stay fixed, what happens to E × P* / P?",
        "Nếu E và mức giá trong nước đều tăng 5% còn giá nước ngoài không đổi, E × P* / P thay đổi thế nào?",
      ),
      p(
        "It stays unchanged because the nominal rate and the domestic price denominator rise by the same factor. The nominal depreciation does not produce a real depreciation in this example.",
        "Tỷ số giữ nguyên vì tỷ giá danh nghĩa và mẫu số mức giá trong nước cùng nhân một hệ số. Mất giá danh nghĩa trong ví dụ không làm mất giá thực.",
      ),
    ],
  },
  "open-textbook-exchange-rate-regime-tradeoffs-v1": {
    sections: [
      [
        p(
          "Define what the central bank commits to",
          "Xác định ngân hàng trung ương cam kết điều gì",
        ),
        p(
          "In a float, exchange rates can adjust in markets, although authorities can still intervene. A peg commits to a parity or band against a currency or basket and normally requires actions to keep the market rate within it. Managed arrangements fall between these cases. Stabilizing a rate can reduce some uncertainty for transactions, but a nominal peg does not hold real competitiveness constant if domestic and foreign price levels move differently.",
          "Khi thả nổi, tỷ giá có thể điều chỉnh qua thị trường dù cơ quan điều hành vẫn có thể can thiệp. Neo tỷ giá cam kết mức ngang giá hoặc biên độ với đồng tiền hay rổ tiền và thường cần hành động để giữ tỷ giá trong phạm vi đó. Chế độ có quản lý nằm giữa hai trường hợp. Ổn định tỷ giá giảm một phần bất định giao dịch, nhưng neo danh nghĩa không giữ sức cạnh tranh thực nếu mức giá hai bên đổi khác nhau.",
        ),
      ],
      [
        p(
          "Why defending a peg can use reserves or constrain rates",
          "Vì sao giữ neo có thể tốn dự trữ hoặc hạn chế lãi suất",
        ),
        p(
          "Under an increase in demand for foreign currency, a central bank resisting domestic depreciation can sell foreign reserves and buy domestic currency at the defended rate. It may also raise rates or change rules. With high capital mobility, a sustained independent rate path under a credible peg can induce flows that pressure the parity. A float can absorb some pressure through the rate, but depreciation may affect import prices and foreign-currency debt.",
          "Khi cầu ngoại tệ tăng, để chống nội tệ mất giá, ngân hàng trung ương có thể bán dự trữ ngoại tệ và mua nội tệ ở mức đang bảo vệ. Cũng có thể tăng lãi suất hoặc đổi quy định. Khi vốn di chuyển mạnh, duy trì lãi suất lệch lâu dưới mức neo đáng tin có thể tạo dòng vốn gây sức ép lên tỷ giá cam kết. Thả nổi có thể hấp thụ một phần sức ép qua tỷ giá, nhưng mất giá ảnh hưởng giá nhập và nợ ngoại tệ.",
        ),
      ],
      [
        p(
          "Identify the shock and the cost of adjustment",
          "Xác định cú sốc và chi phí điều chỉnh",
        ),
        p(
          "Compare regimes under the same shock, starting reserves, risk and exposure. Look at intervention amounts, interest changes, price movements, and which firms hold foreign liabilities. Do not infer a regime from one unchanged observation or conclude a float means no intervention. The appropriate comparison concerns which variable absorbs the shock, who bears the cost, and how long the arrangement can be sustained.",
          "So các chế độ dưới cùng cú sốc, dự trữ ban đầu, rủi ro và trạng thái ngoại tệ. Xem khối lượng can thiệp, thay đổi lãi suất, biến động giá và doanh nghiệp nào có nợ ngoại tệ. Không suy ra chế độ chỉ vì một lần tỷ giá không đổi, cũng không mặc định thả nổi là không can thiệp. Cần so đại lượng nào hấp thụ cú sốc, ai chịu chi phí và chế độ duy trì được bao lâu.",
        ),
      ],
    ],
    illustration: comparison(
      p("A rise in demand for foreign currency", "Khi cầu ngoại tệ tăng"),
      p("Regime", "Chế độ"),
      [
        p(
          "Immediate adjustment in the benchmark",
          "Điều chỉnh ban đầu trong mô hình chuẩn",
        ),
        p("Possible cost", "Chi phí có thể có"),
      ],
      [
        row(
          p("Float without intervention", "Thả nổi không can thiệp"),
          p(
            "Domestic currency depreciates in the simple market comparison.",
            "Nội tệ mất giá trong phép so thị trường đơn giản.",
          ),
          p(
            "Higher import and foreign-debt costs.",
            "Giá nhập và gánh nợ ngoại tệ cao hơn.",
          ),
        ),
        row(
          p("Defended peg", "Bảo vệ neo"),
          p(
            "Authority supplies foreign currency at the parity.",
            "Cơ quan điều hành cung ngoại tệ tại tỷ giá cam kết.",
          ),
          p(
            "Reserve loss or pressure to raise rates.",
            "Giảm dự trữ hoặc chịu sức ép tăng lãi suất.",
          ),
        ),
      ],
      p(
        "The table compares idealized first responses, not every possible policy mix.",
        "Bảng so phản ứng ban đầu giản lược, không mô tả mọi phối hợp chính sách.",
      ),
    ),
    worked: p(
      "At the existing peg, the market wants foreign currency worth 30 more than private sellers supply. In a simplified defense, the central bank supplies the missing 30 from reserves. Under a float without intervention, an adjusted exchange rate rather than the same reserve sale would clear the market in the simple model.",
      "Tại mức neo hiện hành, nhu cầu ngoại tệ lớn hơn lượng tư nhân chào bán 30. Theo cách bảo vệ giản lược, ngân hàng trung ương bán phần thiếu 30 từ dự trữ. Nếu thả nổi không can thiệp, tỷ giá điều chỉnh để cân bằng thị trường trong mô hình đơn giản, thay vì vẫn bán dự trữ như trên.",
    ),
    practice: [
      p(
        "Does a fixed nominal rate guarantee a fixed real exchange rate if domestic inflation exceeds foreign inflation?",
        "Tỷ giá danh nghĩa cố định có bảo đảm tỷ giá thực cố định khi lạm phát trong nước cao hơn nước ngoài không?",
      ),
      p(
        "No. Under the domestic-per-foreign quote, E stays fixed but the ratio P*/P falls as domestic prices rise relatively faster, changing the real rate.",
        "Không. Theo cách yết nội tệ trên ngoại tệ, E cố định nhưng P*/P giảm khi giá trong nước tăng nhanh hơn, nên tỷ giá thực đổi.",
      ),
    ],
  },
};
