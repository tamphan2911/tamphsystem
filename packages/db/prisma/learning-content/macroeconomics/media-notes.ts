import type { LocalText } from "../microeconomics/types";

type MediaNotes = {
  theory: LocalText;
  reading: readonly [title: string, url: string, focus: LocalText];
  explanation: LocalText;
};

const book = "https://openstax.org/books/principles-macroeconomics-3e/pages/";

export const macroMediaNotes = {
  L42W602ok04: {
    theory: [
      "Nominal GDP values final goods and services produced this year at this year's prices. Real GDP asks how much output changed after removing the effect of changing prices. In a fixed-base calculation, use each year's quantities but the same base-year prices throughout. The two measures are equal in the base year by construction. For a growth rate, compare real GDP with real GDP; do not compare the new nominal figure with an old real figure. When reading national accounts, check whether the series uses fixed-base prices or chain weights. Neither measure alone tells you how output is distributed or how much there is per person.",
      "GDP danh nghĩa tính giá trị hàng hóa và dịch vụ cuối cùng được sản xuất trong năm theo giá của chính năm đó. GDP thực cho biết sản lượng thay đổi thế nào sau khi loại ảnh hưởng của biến động giá. Nếu dùng một năm gốc cố định, lấy lượng sản xuất của từng năm nhưng định giá tất cả theo cùng một bộ giá của năm gốc. Vì vậy, hai chỉ tiêu bằng nhau ở năm gốc. Muốn tính tốc độ tăng sản lượng, hãy so GDP thực giữa hai năm; đừng lấy GDP danh nghĩa năm nay so với GDP thực năm trước. Khi đọc số liệu công bố, kiểm tra cơ quan thống kê dùng giá cố định hay chỉ số chuỗi. Chỉ riêng GDP cũng không cho biết sản lượng phân bổ ra sao hoặc bình quân mỗi người là bao nhiêu.",
    ],
    reading: [
      "OpenStax, §6.2",
      book + "6-2-adjusting-nominal-values-to-real-values",
      [
        "Read the base-year and GDP deflator explanations, then compare the nominal and real columns in the conversion table.",
        "Đọc phần về năm gốc và chỉ số giảm phát GDP, rồi đối chiếu hai cột GDP danh nghĩa và GDP thực trong bảng quy đổi.",
      ],
    ],
    explanation: [
      "This year's output is unchanged. Higher current prices raise its current-price value, but neither the quantities nor the base-year prices used for real GDP changed.",
      "Lượng sản xuất năm nay không đổi. Giá hiện hành cao hơn làm giá trị theo giá hiện hành tăng. GDP thực không đổi vì cả lượng sản xuất lẫn bộ giá năm gốc dùng để tính đều giữ nguyên.",
    ],
  },
  aSY8XPGChAU: {
    theory: [
      "The Keynesian cross compares output, on the horizontal axis, with planned spending, on the vertical axis. The 45-degree line marks equal values, not households' spending behavior. At the intersection, planned purchases match production. If planned spending is lower than production, unwanted inventories rise and firms tend to cut output. A rise in autonomous spending shifts the spending line up at every output level. With fixed prices and an unchanged slope b between zero and one, the output response is the vertical shift divided by 1 − b. This is a model result; it does not assume the same response when prices, taxes or imports change.",
      "Đồ thị giao điểm Keynes đặt sản lượng trên trục ngang và chi tiêu dự kiến trên trục dọc. Đường 45 độ tập hợp các điểm có hai giá trị bằng nhau; nó không mô tả hành vi chi tiêu. Ở giao điểm, lượng mua dự kiến vừa bằng lượng sản xuất. Nếu chi tiêu dự kiến thấp hơn sản lượng, hàng tồn kho tăng ngoài dự kiến và doanh nghiệp có xu hướng giảm sản xuất. Một khoản chi tăng mà không phụ thuộc vào thu nhập làm đường chi tiêu dịch lên tại mọi mức sản lượng. Nếu giá không đổi và độ dốc b giữ nguyên trong khoảng từ 0 đến 1, mức tăng sản lượng bằng độ dịch theo chiều dọc chia cho 1 − b. Đây là kết quả của mô hình, không phải mức tăng mặc định khi giá, thuế hoặc nhập khẩu cũng đổi.",
    ],
    reading: [
      "OpenStax, Appendix B",
      book + "b-the-expenditure-output-model",
      [
        "Identify both axes and the 45-degree line before reading how the multiplier changes equilibrium output.",
        "Xác định hai trục và ý nghĩa đường 45 độ trước khi đọc phần số nhân và thay đổi của sản lượng cân bằng.",
      ],
    ],
    explanation: [
      "The 8-unit shift increases spending at each initial output level. The successive income and spending rounds give an output change of 8/(1 − 0.60) = 20. Multiplying 8 by 0.60 captures only one induced round.",
      "Đường chi tiêu dịch lên 8 đơn vị tại mỗi mức sản lượng ban đầu. Qua các vòng tăng thu nhập và chi tiêu, sản lượng cân bằng tăng 8/(1 − 0,60) = 20. Nhân 8 với 0,60 chỉ tính được một vòng chi phát sinh.",
    ],
  },
  "F7r7l1VG-Tw": {
    theory: [
      "In the textbook deposit chain, reserve balances are assets of banks, while customer deposits are liabilities. The model fixes the reserve share r and assumes banks lend the rest of increments and every payment is redeposited. Each new round is therefore 1 − r times the last; the geometric sum of added deposits includes the initial deposit. Cash withdrawals or additional reserve holdings shrink the chain. This benchmark is not a description of how an individual bank decides to lend: funding, capital and credit risk can all bind.",
      "Trong mô hình số nhân tiền gửi, dự trữ là tài sản của ngân hàng, còn tiền khách gửi là khoản ngân hàng phải trả. Mô hình giữ cố định tỷ lệ dự trữ r, giả sử ngân hàng cho vay hết phần còn lại của khoản tăng thêm, và tiền sau khi thanh toán lại được gửi vào hệ thống. Vì thế, khoản gửi ở vòng sau bằng 1 − r lần khoản ở vòng trước. Tổng của chuỗi đã bao gồm tiền gửi ban đầu. Nếu người nhận giữ tiền mặt hoặc ngân hàng giữ thêm dự trữ, chuỗi nhỏ đi. Không dùng mô hình này để dự đoán quyết định cho vay của từng ngân hàng: nguồn vốn, vốn tự có và rủi ro tín dụng đều có thể là ràng buộc.",
    ],
    reading: [
      "OpenStax, §14.4",
      book + "14-4-how-banks-create-money",
      [
        "Trace the simplified entries across the first two banks. Identify the assumption that makes the second deposit possible.",
        "Theo dõi các bút toán giản lược của hai ngân hàng đầu tiên. Xác định giả định nào tạo ra khoản tiền gửi ở vòng hai.",
      ],
    ],
    explanation: [
      "Each new loan must lead to another deposit for the full geometric chain to hold. When recipients keep some cash, the next bank receives less than the model assumes. The model does not guarantee that banks will find willing, creditworthy borrowers.",
      "Để chuỗi tiếp tục đúng như mô hình, mỗi khoản vay mới phải tạo ra một khoản gửi ở vòng sau. Nếu người nhận giữ lại tiền mặt, ngân hàng tiếp theo nhận ít tiền gửi hơn giả định. Mô hình cũng không bảo đảm luôn có người muốn vay và đủ điều kiện vay.",
    ],
  },
  pzQnc_0eZA8: {
    theory: [
      "IS describes pairs of output and interest rates that balance the goods market; LM describes pairs that balance money demand and the given real money supply. In the fixed-price model here, higher public purchases raise demand at each rate, shifting IS right. Along a fixed, upward-sloping LM, higher output raises transactions demand for money, and the equilibrium rate rises. Interest-sensitive spending falls relative to a fixed-rate comparison. If monetary policy changes the money supply or instead maintains a rate target, the fixed-LM comparison no longer answers the question.",
      "Đường IS tập hợp các cặp sản lượng và lãi suất tại đó thị trường hàng hóa cân bằng. Đường LM tập hợp các cặp tại đó cầu tiền bằng cung tiền thực đã cho. Trong mô hình giá cố định ở đây, khi chính phủ tăng mua hàng hóa và dịch vụ, cầu tăng ở mỗi mức lãi suất và IS dịch sang phải. Nếu LM dốc lên và không đổi, sản lượng cao hơn làm nhu cầu giữ tiền để giao dịch tăng, kéo lãi suất cân bằng lên. Vì vậy, các khoản chi nhạy với lãi suất thấp hơn so với trường hợp giữ nguyên lãi suất. Nếu chính sách tiền tệ điều chỉnh cung tiền hoặc giữ một lãi suất mục tiêu, cần xét lại giả định LM không đổi.",
    ],
    reading: [
      "MIT OpenCourseWare, 15.012, lecture 3",
      "https://ocw.mit.edu/courses/15-012-applied-macro-and-international-economics-spring-2011/34a6d1f233ff0174f9796a0c17f08390_MIT15_012S11_lec03.pdf#page=11",
      [
        "Read the fiscal expansion comparison at a fixed real money supply. Identify which curve shifts and which curve the equilibrium moves along.",
        "Đọc phần mở rộng tài khóa khi cung tiền thực không đổi. Xác định đường nào dịch chuyển và điểm cân bằng di chuyển dọc đường nào.",
      ],
    ],
    explanation: [
      "Purchases shift IS, not LM. With real money balances fixed, the new crossing lies farther up the same LM, so the higher interest rate reduces interest-sensitive spending relative to the fixed-rate case.",
      "Chi mua của chính phủ làm dịch IS, không phải LM. Khi cung tiền thực không đổi, giao điểm mới nằm cao hơn trên cùng đường LM. Lãi suất tăng làm giảm các khoản chi nhạy với lãi suất so với trường hợp giữ lãi suất cũ.",
    ],
  },
  H_LHFs_Htak: {
    theory: [
      "A short-run Phillips curve relates inflation to unemployment for given inflation expectations and supply conditions. With those conditions fixed, lower unemployment can coincide with higher inflation: the economy moves along the curve. At a fixed unemployment rate, higher expected inflation or a more severe cost shock can lift the whole curve. Historical changes in the relationship are therefore not a permanent policy menu. Also distinguish a fall in the inflation rate from a fall in the price level: prices can still be rising, just more slowly.",
      "Đường Phillips ngắn hạn mô tả quan hệ giữa lạm phát và thất nghiệp khi kỳ vọng lạm phát và điều kiện cung không đổi. Trong điều kiện đó, thất nghiệp giảm có thể đi kèm lạm phát cao hơn: điểm quan sát di chuyển dọc đường. Ở cùng một tỷ lệ thất nghiệp, kỳ vọng lạm phát tăng hoặc chi phí đầu vào tăng đột ngột có thể đẩy cả đường lên. Quan hệ từng ghi nhận trong quá khứ vì thế không phải là một đánh đổi cố định mà nhà điều hành có thể chọn mãi. Cũng cần phân biệt lạm phát giảm với mức giá giảm: giá vẫn có thể tăng, nhưng tăng chậm hơn.",
    ],
    reading: [
      "OpenStax, §12.3",
      book + "12-3-the-phillips-curve",
      [
        "Read why the observed unemployment–inflation relationship changes across periods. Separate the effect of expectations from a movement along a given curve.",
        "Đọc phần giải thích vì sao quan hệ giữa thất nghiệp và lạm phát thay đổi qua các giai đoạn. Phân biệt tác động của kỳ vọng với di chuyển dọc một đường cho trước.",
      ],
    ],
    explanation: [
      "The shock raises inflation at the same unemployment rate. A movement along the old curve would require a different unemployment rate with expectations and supply conditions held fixed.",
      "Cú sốc làm lạm phát cao hơn ngay tại tỷ lệ thất nghiệp cũ. Di chuyển dọc đường cũ đòi hỏi tỷ lệ thất nghiệp thay đổi, trong khi kỳ vọng và điều kiện cung vẫn giữ nguyên.",
    ],
  },
  q59tZKP0HME: {
    theory: [
      "The quantity equation writes nominal output in two ways: MV = PY. M is a specified stock of money; V is nominal GDP divided by that stock over the period; Y is real output; P is the corresponding price measure. V tells us how much nominal output is supported per unit of the measured stock, not how often every individual banknote changes hands. With those definitions the equation is an identity. To predict that a rise in M will raise P in the same proportion, you need the additional assumptions that V and Y stay fixed. If either changes, the equation still holds but that prediction need not.",
      "Phương trình số lượng viết GDP danh nghĩa theo hai cách: MV = PY. M là lượng tiền theo một thước đo cụ thể; V là GDP danh nghĩa trong kỳ chia cho lượng tiền đó; Y là sản lượng thực; P là mức giá tương ứng. V cho biết mỗi đơn vị của lượng tiền đo được tương ứng với bao nhiêu giá trị sản lượng danh nghĩa, chứ không phải đếm số lần từng tờ tiền đổi chủ. Với các định nghĩa trên, phương trình là một đồng nhất thức. Muốn dự đoán M tăng bao nhiêu thì P tăng cùng tỷ lệ, phải giả định V và Y không đổi. Nếu một trong hai thay đổi, đồng nhất thức vẫn đúng nhưng dự đoán đó có thể không đúng.",
    ],
    reading: [
      "OpenStax, §15.5",
      book + "15-5-pitfalls-for-monetary-policy",
      [
        "Read the section on velocity. Explain why setting a money growth rate does not by itself fix nominal GDP growth.",
        "Đọc phần về tốc độ lưu thông của tiền. Giải thích vì sao ấn định tốc độ tăng cung tiền chưa đủ để ấn định tốc độ tăng GDP danh nghĩa.",
      ],
    ],
    explanation: [
      "Multiplying a money stock by its velocity gives nominal spending in the model. Velocity falls to half its original value, exactly offsetting the doubling of M. With Y unchanged, the same PY implies the same P.",
      "Trong mô hình, lấy lượng tiền nhân với tốc độ lưu thông để ra chi tiêu danh nghĩa. V giảm còn một nửa, vừa đủ bù cho việc M tăng gấp đôi. Y không đổi nên khi PY giữ nguyên, P cũng giữ nguyên.",
    ],
  },
  GJjfCPGt7lg: {
    theory: [
      "The nominal exchange rate compares currencies. The bilateral real exchange rate compares basket prices after converting them into the same currency. Here e is domestic currency per unit of foreign currency. Multiply the foreign basket price by e to express it in domestic currency, then divide by the domestic basket price. An increase in the resulting q means the foreign basket has become more expensive relative to the domestic one: a real depreciation under this convention. Reversing the basket comparison gives 1/q, which moves the other way; writing the reciprocal currency quote alone without changing the conversion would be incorrect. A relative price change alone does not tell you how quickly trade volumes respond.",
      "Tỷ giá danh nghĩa so sánh giá của hai đồng tiền. Tỷ giá thực song phương so sánh giá hai giỏ hàng sau khi quy về cùng một đồng tiền. Ở đây, e là số đơn vị nội tệ đổi lấy một đơn vị ngoại tệ. Nhân giá giỏ hàng nước ngoài với e để quy về nội tệ, rồi chia cho giá giỏ hàng trong nước. Nếu q tăng, giỏ nước ngoài đắt lên tương đối so với giỏ trong nước: theo cách yết này, nội tệ mất giá thực. Đảo thứ tự so sánh hai giỏ thì được 1/q và chiều biến động cũng đảo. Không thể chỉ đảo cách yết e mà vẫn giữ nguyên phép quy đổi. Chênh lệch giá cho biết hướng thay đổi giá tương đối, không cho biết lượng xuất nhập khẩu sẽ điều chỉnh nhanh đến đâu.",
    ],
    reading: [
      "IMF, Real Exchange Rates",
      "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/real-exchange-rates",
      [
        "Follow the same-currency basket comparison. Distinguish a rate for one trading partner from a trade-weighted index.",
        "Theo dõi cách quy về cùng đồng tiền để so giá hai giỏ hàng. Phân biệt tỷ giá thực với một đối tác và chỉ số tổng hợp theo trọng số thương mại.",
      ],
    ],
    explanation: [
      "With e fixed, the foreign basket still costs the same in domestic currency. The domestic basket is cheaper, so the ratio of foreign to domestic basket prices rises. Under the stated convention, that is a real depreciation without a nominal depreciation.",
      "Khi e không đổi, giá giỏ nước ngoài quy về nội tệ vẫn giữ nguyên. Giỏ trong nước rẻ đi, nên tỷ số giá giỏ nước ngoài trên giá giỏ trong nước tăng. Theo quy ước đã nêu, nội tệ mất giá thực dù tỷ giá danh nghĩa không đổi.",
    ],
  },
} satisfies Record<string, MediaNotes>;
