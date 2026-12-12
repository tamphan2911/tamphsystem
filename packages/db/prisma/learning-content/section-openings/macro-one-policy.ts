import { p, type Opening } from "./model";

export const macroOnePolicyOpenings: Record<string, Opening> = {
  money: {
    title: p(
      "Money, banking, and monetary transmission",
      "Tiền, ngân hàng và cơ chế truyền dẫn tiền tệ",
    ),
    objective: p(
      "Distinguish bank deposits from reserves and trace how a policy rate can affect spending.",
      "Phân biệt tiền gửi với dự trữ ngân hàng và giải thích lãi suất chính sách có thể tác động đến chi tiêu thế nào.",
    ),
    theory: [
      [
        p(
          "Money and bank balance sheets",
          "Tiền và bảng cân đối của ngân hàng",
        ),
        p(
          "Money serves as a means of payment, a unit of account, and a store of value. A deposit is an asset for its holder and a liability for the bank. Bank reserves are assets banks typically use to settle payments through the central bank. When a bank creates a loan and credits a deposit, it adds a loan asset and a deposit liability. It does not create net worth through this entry. A payment to another bank can then require settlement in reserves.",
          "Tiền dùng để thanh toán, làm đơn vị tính và giữ giá trị. Tiền gửi là tài sản của người gửi nhưng là nghĩa vụ nợ của ngân hàng. Dự trữ là tài sản ngân hàng thường dùng để quyết toán thanh toán qua ngân hàng trung ương. Khi cho vay và ghi có tiền gửi, ngân hàng ghi tăng tài sản cho vay và tăng nghĩa vụ tiền gửi. Riêng bút toán đó không làm tăng vốn chủ sở hữu. Nếu khách chuyển tiền sang ngân hàng khác, hai ngân hàng có thể phải quyết toán bằng dự trữ.",
        ),
      ],
      [
        p("From policy rates to demand", "Từ lãi suất chính sách đến tổng cầu"),
        p(
          "A change in the policy rate can influence bank rates, asset values, exchange rates and expectations. These changes can affect spending and, with delays, output and prices. The strength of the response depends on bank funding, risk, borrower balance sheets, and whether borrowers want credit. A textbook reserve multiplier under fixed assumptions is not a mechanical prediction for every banking system.",
          "Lãi suất chính sách thay đổi có thể ảnh hưởng tới lãi suất ngân hàng, giá tài sản, tỷ giá và kỳ vọng. Các thay đổi đó tác động đến chi tiêu, rồi sau một độ trễ có thể ảnh hưởng đến sản lượng và giá cả. Phản ứng mạnh hay yếu còn tùy nguồn vốn ngân hàng, rủi ro, khả năng tài chính của khách và nhu cầu vay. Số nhân tiền dưới các giả định cố định trong giáo trình không phải dự báo máy móc cho mọi hệ thống ngân hàng.",
        ),
      ],
    ],
    comparison: [
      [
        p("Deposit", "Tiền gửi"),
        p(
          "Bank liability; customer asset.",
          "Khoản nợ của ngân hàng; tài sản của khách.",
        ),
      ],
      [
        p("Reserve", "Dự trữ"),
        p(
          "Settlement asset for the bank.",
          "Tài sản quyết toán của ngân hàng.",
        ),
      ],
      [
        p("Policy rate", "Lãi suất chính sách"),
        p(
          "An instrument, not a guarantee of a specific lending response.",
          "Công cụ chính sách, không bảo đảm lượng cho vay sẽ đổi theo một mức cố định.",
        ),
      ],
    ],
    example: p(
      "A bank credits a loan of 100 to a customer's account. It records a loan asset of 100 and a deposit liability of 100. When the customer pays a supplier at another bank, the deposit moves to that bank and settlement can transfer reserves. Neither event is a direct increase of 100 in the originating bank's equity.",
      "Ngân hàng giải ngân 100 vào tài khoản khách. Ngân hàng ghi tăng tài sản cho vay 100 và nghĩa vụ tiền gửi 100. Khi khách trả nhà cung cấp ở ngân hàng khác, tiền gửi chuyển sang ngân hàng nhận và dự trữ có thể dịch chuyển để quyết toán. Không nghiệp vụ nào trực tiếp làm vốn chủ sở hữu ngân hàng cho vay tăng 100.",
    ),
    practice: [
      p(
        "If banks have more reserves but qualified borrowers do not want new loans, must credit rise by a fixed multiple?",
        "Nếu ngân hàng có thêm dự trữ nhưng khách đủ điều kiện không muốn vay thêm, tín dụng có bắt buộc tăng theo một bội số cố định không?",
      ),
      p(
        "No. Reserve availability does not remove credit demand, capital, risk or profitability constraints.",
        "Không. Có dự trữ không loại bỏ các ràng buộc về nhu cầu vay, vốn, rủi ro hay khả năng sinh lời.",
      ),
    ],
    readings: ["macro-money", "macro-banks", "macro-monetary"],
    readingFocus: p(
      "Read the functions of money, locate loans and deposits on opposite sides of the bank balance sheet, then trace the policy-rate channel.",
      "Đọc các chức năng của tiền, tìm khoản cho vay và tiền gửi ở hai phía bảng cân đối ngân hàng, rồi lần theo kênh lãi suất chính sách.",
    ),
    next: p(
      "Start with liquidity and monetary measures, trace deposits and settlement, then study transmission and policy limitations.",
      "Bắt đầu với thanh khoản và các thước đo tiền, theo dõi tiền gửi và quyết toán, sau đó học cơ chế truyền dẫn và giới hạn chính sách.",
    ),
  },
  islm: {
    title: p(
      "IS–LM: goods and money markets at fixed prices",
      "IS–LM: thị trường hàng hóa và tiền tệ khi giá cố định",
    ),
    objective: p(
      "Interpret a point on either curve and explain why the policy result depends on the monetary assumption.",
      "Đọc ý nghĩa của một điểm trên từng đường và giải thích vì sao kết quả chính sách phụ thuộc giả định tiền tệ.",
    ),
    theory: [
      [
        p(
          "Each curve has its own equilibrium condition",
          "Mỗi đường có điều kiện cân bằng riêng",
        ),
        p(
          "IS collects pairs of output and interest rates for which planned spending equals output. In the usual model a higher rate makes interest-sensitive spending lower, so lower equilibrium output is needed along a fixed IS. In the textbook fixed-real-balances version, LM gives pairs where money demand equals the supply of real money balances; higher income normally increases transaction demand and requires a higher interest rate. The intersection satisfies both conditions. In the simple fixed-price treatment, keep the interest-rate convention consistent when moving between the two markets.",
          "IS tập hợp các cặp sản lượng và lãi suất làm chi tiêu dự kiến bằng sản lượng. Trong mô hình thông thường, lãi suất cao hơn làm khoản chi nhạy với lãi suất giảm, nên sản lượng cân bằng thấp hơn dọc theo đường IS cũ. Trong phiên bản giữ cung tiền thực cố định, LM gồm các cặp làm cầu tiền bằng cung tiền thực; thu nhập cao hơn thường làm cầu tiền giao dịch tăng nên cần lãi suất cao hơn. Giao điểm đồng thời thỏa cả hai điều kiện. Khi giữ mức giá cố định, cần dùng nhất quán quy ước lãi suất khi chuyển giữa hai thị trường.",
        ),
      ],
      [
        p(
          "A policy rule changes the comparison",
          "Quy tắc chính sách làm đổi phép so sánh",
        ),
        p(
          "A rise in government purchases shifts IS at an unchanged rate. With an upward-sloping LM, a higher rate can offset some spending through lower private investment. If a central bank instead holds the rate fixed and accommodates money demand, that rate offset does not occur in the simple model. Neither result describes inflation directly because the price level is taken as given.",
          "Chi mua của chính phủ tăng làm dịch IS ngay cả khi lãi suất giữ nguyên. Nếu LM dốc lên, lãi suất tăng có thể làm đầu tư tư nhân giảm và bù bớt phần chi tăng. Nếu ngân hàng trung ương giữ lãi suất cố định và đáp ứng cầu tiền, kênh bù trừ qua lãi suất không xuất hiện trong mô hình đơn giản. Cả hai kết quả không trực tiếp cho biết lạm phát vì mức giá được xem là cho trước.",
        ),
      ],
    ],
    comparison: [
      [
        p("IS: goods market", "IS: thị trường hàng hóa"),
        p(
          "Planned spending equals output.",
          "Chi tiêu dự kiến bằng sản lượng.",
        ),
      ],
      [
        p("LM: monetary condition", "LM: điều kiện tiền tệ"),
        p(
          "Specify fixed real balances or a fixed-rate rule before comparing scenarios.",
          "Nêu rõ giữ cung tiền thực hay giữ lãi suất trước khi so kịch bản.",
        ),
      ],
      [
        p("Intersection", "Giao điểm"),
        p(
          "The model predicts output and the rate at a given price level.",
          "Mô hình dự báo sản lượng và lãi suất tại mức giá cho trước.",
        ),
      ],
    ],
    example: p(
      "Suppose IS is Y = 100 − 5r and LM is r = 0.1Y, with r in percentage points. The intersection gives Y ≈ 66.7 and r ≈ 6.7. If the IS intercept rises to 115, output rises to about 76.7. Holding the original rate fixed instead would raise output by the full 15 because the interest-rate offset is absent.",
      "Giả sử IS là Y = 100 − 5r và LM là r = 0,1Y, với r tính theo điểm phần trăm. Giao điểm cho Y ≈ 66,7 và r ≈ 6,7. Nếu hệ số chặn của phương trình IS tăng lên 115, sản lượng tăng lên khoảng 76,7. Nếu giữ nguyên lãi suất ban đầu thì sản lượng tăng đủ 15 vì không còn tác động bù trừ qua lãi suất.",
    ),
    practice: [
      p(
        "In the graph, increase the spending parameter. Which curve moves? Can you read a change in the price level from this graph?",
        "Trong đồ thị, tăng tham số chi tiêu. Đường nào dịch chuyển? Có đọc được mức giá thay đổi không?",
      ),
      p(
        "IS shifts while the monetary relation stays fixed. The graph has output and interest axes; it does not determine the price level.",
        "IS dịch còn quan hệ tiền tệ giữ nguyên. Hai trục là sản lượng và lãi suất; đồ thị không xác định mức giá.",
      ),
    ],
    readings: ["macro-expenditure", "macro-monetary"],
    readingFocus: p(
      "Review the spending equilibrium in Appendix B and the rate-to-spending mechanism in §§15.3–15.4. These excerpts supply prerequisites rather than the full IS–LM construction.",
      "Ôn cân bằng chi tiêu trong phụ lục B và kênh từ lãi suất đến chi tiêu ở các mục 15.3–15.4. Hai trích đoạn cung cấp kiến thức nền, không trình bày toàn bộ cách dựng IS–LM.",
    ),
    lab: "is-lm",
    next: p(
      "Use the two downloads to review the goods-market and monetary foundations. The later course readings assemble IS–LM and compare alternative monetary rules.",
      "Dùng hai bản tải để ôn nền tảng thị trường hàng hóa và tiền tệ. Các bài sau ghép IS–LM và so các quy tắc điều hành tiền tệ khác nhau.",
    ),
  },
  inflation: {
    title: p(
      "Inflation, labor markets, and the Phillips curve",
      "Lạm phát, thị trường lao động và đường Phillips",
    ),
    objective: p(
      "Distinguish price changes from inflation changes and explain why a Phillips curve can shift.",
      "Phân biệt thay đổi mức giá với thay đổi lạm phát và giải thích vì sao đường Phillips có thể dịch chuyển.",
    ),
    theory: [
      [
        p(
          "Separate purchasing power and the labor-market measures",
          "Tách sức mua khỏi các chỉ tiêu lao động",
        ),
        p(
          "Inflation is an increase in a broad price index. Disinflation is slower positive inflation; the price level can still rise. Deflation means the index falls. Real purchasing power compares nominal income with prices, so a wage increase need not raise real pay. Frictional unemployment involves search, structural unemployment reflects mismatch, and cyclical unemployment is tied to aggregate fluctuations. These mechanisms are distinct even when measured unemployment is the same.",
          "Lạm phát là sự tăng của chỉ số giá chung. Giảm tốc lạm phát nghĩa là giá vẫn tăng nhưng chậm hơn. Giảm phát nghĩa là chỉ số giá giảm. Sức mua thực so thu nhập danh nghĩa với giá, nên tăng lương chưa chắc làm lương thực tăng. Thất nghiệp ma sát gắn với thời gian tìm việc, thất nghiệp cơ cấu do không phù hợp giữa việc làm và người lao động, còn thất nghiệp chu kỳ gắn với biến động kinh tế. Cùng một tỷ lệ thất nghiệp vẫn có thể do các cơ chế khác nhau.",
        ),
      ],
      [
        p(
          "A short-run Phillips curve is conditional",
          "Đường Phillips ngắn hạn phụ thuộc giả định",
        ),
        p(
          "With expectations and supply conditions fixed, stronger demand can reduce cyclical unemployment and raise inflation in the short run. If expected inflation changes or input costs jump, the relationship can shift. A movement along a fixed curve and a shift are different diagnoses. A short-run trade-off does not imply that higher inflation can permanently hold unemployment below its sustainable rate.",
          "Khi giữ nguyên kỳ vọng và điều kiện cung, cầu mạnh hơn có thể làm thất nghiệp chu kỳ giảm và lạm phát tăng trong ngắn hạn. Nếu kỳ vọng lạm phát đổi hoặc chi phí đầu vào tăng đột ngột, cả đường có thể dịch chuyển. Di chuyển dọc đường cũ và dịch chuyển cả đường là hai cách giải thích khác nhau. Đánh đổi ngắn hạn không có nghĩa có thể duy trì thất nghiệp dưới mức bền vững mãi bằng cách chấp nhận lạm phát cao hơn.",
        ),
      ],
    ],
    comparison: [
      [
        p("Disinflation", "Giảm tốc lạm phát"),
        p("Prices rise more slowly.", "Giá vẫn tăng, nhưng chậm hơn."),
      ],
      [
        p("Deflation", "Giảm phát"),
        p("The broad price index falls.", "Chỉ số giá chung giảm."),
      ],
      [
        p("Phillips curve shift", "Đường Phillips dịch chuyển"),
        p(
          "Inflation differs at the same unemployment rate when expectations or supply change.",
          "Khi kỳ vọng hoặc cung đổi, cùng tỷ lệ thất nghiệp có thể đi kèm lạm phát khác.",
        ),
      ],
    ],
    example: p(
      "The index rises from 100 to 106, then from 106 to 109.18. Inflation falls from 6% to 3%, but the price level rises in both years. If pay rises 2% in the second year, its purchasing power falls because 1.02 divided by 1.03 is below one.",
      "Chỉ số giá từ 100 lên 106, rồi lên 109,18. Lạm phát giảm từ 6% còn 3%, nhưng mức giá tăng trong cả hai năm. Nếu lương năm thứ hai tăng 2%, sức mua giảm vì 1,02 chia 1,03 nhỏ hơn 1.",
    ),
    practice: [
      p(
        "An input shock raises inflation while unemployment also rises. Does that look like a movement along a fixed downward-sloping Phillips curve?",
        "Cú sốc giá đầu vào làm lạm phát tăng đồng thời thất nghiệp cũng tăng. Có giống di chuyển dọc một đường Phillips dốc xuống và giữ nguyên không?",
      ),
      p(
        "No. A fixed curve would associate higher unemployment with lower inflation. An adverse cost shock can shift the curve; other changes still need to be checked.",
        "Không. Trên đường cố định, thất nghiệp cao hơn đi với lạm phát thấp hơn. Cú sốc chi phí bất lợi có thể làm đường dịch; vẫn cần kiểm tra những yếu tố khác.",
      ),
    ],
    readings: ["macro-jobs", "macro-prices", "macro-phillips"],
    readingFocus: p(
      "Review the unemployment denominator and inflation calculation, then find the short-run trade-off and its limitations in §12.3.",
      "Ôn mẫu số của tỷ lệ thất nghiệp và cách tính lạm phát, rồi tìm đánh đổi ngắn hạn và giới hạn của nó ở mục 12.3.",
    ),
    next: p(
      "Start with unemployment types and purchasing power, then compare movements and shifts in the Phillips curve before applying a policy response.",
      "Học các loại thất nghiệp và sức mua trước, rồi phân biệt di chuyển và dịch chuyển đường Phillips trước khi phân tích phản ứng chính sách.",
    ),
  },
  open: {
    title: p(
      "The open economy: trade, exchange rates, and policy",
      "Nền kinh tế mở: thương mại, tỷ giá và chính sách",
    ),
    objective: p(
      "State the exchange-rate quote before predicting a price or debt effect, and distinguish trade from financial flows.",
      "Nêu quy ước yết tỷ giá trước khi phân tích giá hoặc nợ, đồng thời phân biệt thương mại với dòng vốn.",
    ),
    theory: [
      [
        p(
          "Separate trade, income, and financial flows",
          "Phân biệt thương mại, thu nhập và dòng vốn",
        ),
        p(
          "The trade balance records exports minus imports. The current account also includes net primary income and transfers, so the two balances are not identical. The saving–investment identity in its simplified form connects net exports to national saving minus investment. It is an accounting relationship, not proof that changing one item causes a particular adjustment. Comparative advantage concerns relative opportunity cost, not absolute productivity.",
          "Cán cân thương mại lấy xuất khẩu trừ nhập khẩu. Tài khoản vãng lai còn gồm thu nhập sơ cấp ròng và chuyển giao, nên hai cán cân không đồng nhất. Trong dạng đơn giản, đồng nhất thức tiết kiệm–đầu tư nối xuất khẩu ròng với tiết kiệm quốc gia trừ đầu tư. Đó là quan hệ kế toán, không chứng minh thay đổi một mục sẽ gây ra một điều chỉnh cụ thể. Lợi thế so sánh dựa vào chi phí cơ hội tương đối, không dựa vào năng suất tuyệt đối.",
        ),
      ],
      [
        p(
          "State a currency convention before interpreting the move",
          "Nêu quy ước yết giá trước khi đọc biến động tỷ giá",
        ),
        p(
          "If the quote is domestic currency per unit of foreign currency, a rise makes foreign currency more expensive and signals domestic depreciation. Import prices and the domestic-currency burden of unhedged foreign debt may rise. Export volumes depend on foreign demand, price pass-through, and how quickly quantities adjust. A floating rate can move with market conditions; a peg requires a commitment and can constrain monetary policy, particularly with mobile capital.",
          "Nếu tỷ giá yết theo số đơn vị nội tệ đổi một đơn vị ngoại tệ, tỷ giá tăng nghĩa là ngoại tệ đắt hơn và nội tệ mất giá. Giá nhập khẩu và số nội tệ cần để trả nợ ngoại tệ không phòng ngừa có thể tăng. Lượng xuất khẩu còn tùy cầu nước ngoài, mức truyền dẫn vào giá và tốc độ điều chỉnh lượng. Tỷ giá thả nổi có thể đổi theo thị trường; neo tỷ giá cần cam kết và có thể hạn chế chính sách tiền tệ, nhất là khi vốn di chuyển dễ dàng.",
        ),
      ],
    ],
    comparison: [
      [
        p("Domestic per foreign rises", "Nội tệ trên một ngoại tệ tăng"),
        p(
          "Domestic currency depreciates under that quote.",
          "Nội tệ mất giá theo quy ước này.",
        ),
      ],
      [
        p("Foreign-currency debt", "Nợ bằng ngoại tệ"),
        p(
          "Translate the same foreign principal at the new rate.",
          "Quy đổi cùng số dư gốc ngoại tệ theo tỷ giá mới.",
        ),
      ],
      [
        p("Trade volumes", "Lượng xuất nhập khẩu"),
        p(
          "Need elasticities and adjustment time, not just the sign of the rate move.",
          "Cần biết độ co giãn và thời gian điều chỉnh, không chỉ chiều tỷ giá.",
        ),
      ],
    ],
    example: p(
      "If the quote rises from 24,000 to 25,000 VND per USD, a USD 1,000 balance costs 25 million instead of 24 million VND to repay, ignoring fees and hedges. The change does not establish that exports rise immediately or that the trade balance improves.",
      "Nếu tỷ giá từ 24.000 lên 25.000 đồng/USD, dư nợ 1.000 USD cần 25 triệu thay vì 24 triệu đồng để trả, chưa tính phí và phòng ngừa rủi ro. Điều này chưa cho thấy xuất khẩu sẽ tăng ngay hay cán cân thương mại sẽ cải thiện.",
    ),
    practice: [
      p(
        "If the same currency pair is quoted as USD per VND instead, which way does that quote move when VND depreciates?",
        "Nếu cùng cặp tiền được yết bằng USD trên một đồng Việt Nam, con số này đổi theo chiều nào khi đồng Việt Nam mất giá?",
      ),
      p(
        "It falls. A unit of VND buys fewer USD; the reciprocal quote moves in the opposite direction.",
        "Con số giảm. Một đồng Việt Nam đổi được ít USD hơn; tỷ giá nghịch đảo đổi theo chiều ngược lại.",
      ),
    ],
    readings: ["macro-trade", "macro-saving", "macro-rates"],
    readingFocus: p(
      "Compare opportunity costs, read the saving–investment comparison, and write the currency units from the rate excerpt before interpreting any movement.",
      "So chi phí cơ hội, đọc quan hệ tiết kiệm–đầu tư và viết rõ đơn vị tiền trong trích đoạn tỷ giá trước khi diễn giải biến động.",
    ),
    next: p(
      "Read trade and current-account measures, state the currency quote, then compare floating and pegged regimes before applying the models.",
      "Đọc thước đo thương mại và tài khoản vãng lai, xác định quy ước tỷ giá, rồi so chế độ thả nổi và neo trước khi vận dụng.",
    ),
  },
};
