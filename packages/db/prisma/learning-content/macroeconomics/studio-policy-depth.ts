import { studio } from "./studio-depth";
import { n, p } from "./textbook-reading-depth-model";

export const macroPolicyStudioDepth = {
  "money-study-studios-v1-macro-real-rate-reading": studio(
    p(
      "Compare the nominal repayment with expected purchasing power",
      "So khoản hoàn trả danh nghĩa với sức mua kỳ vọng",
    ),
    p(
      "A nominal rate compares money units across dates. An expected real rate compares how much of the reference basket can be bought then with how much can be bought today. The exact Fisher adjustment divides the gross nominal return by expected gross inflation over the same horizon. Historical inflation is not the same input as expected inflation. The realized real return, known after the fact, can differ from the expectation.",
      "Lãi suất danh nghĩa so đơn vị tiền giữa hai ngày. Lãi suất thực kỳ vọng so lượng giỏ hàng mua được lúc nhận tiền với lượng mua được hôm nay. Điều chỉnh Fisher chính xác lấy hệ số sinh lời danh nghĩa chia hệ số tăng giá kỳ vọng trong cùng thời hạn. Lạm phát đã qua không phải kỳ vọng lạm phát. Lợi tức thực thực hiện chỉ biết sau đó và có thể khác kỳ vọng.",
    ),
    p(
      "For small rates, subtraction is a useful approximation; the exact calculation matters when magnitudes rise.",
      "Khi các tỷ lệ nhỏ, phép trừ là xấp xỉ hữu ích; khi độ lớn cao, phép tính chính xác quan trọng hơn.",
    ),
    [
      [
        p("Nominal i, expected π", "Danh nghĩa i, kỳ vọng π"),
        n("i = 8%, π = 4%"),
        p("Expected real rate ≈ 3.85%", "Lãi thực kỳ vọng ≈ 3,85%"),
      ],
      [
        p(
          "Same nominal, higher expected inflation",
          "Danh nghĩa giữ nguyên, kỳ vọng tăng",
        ),
        n("i = 8%, π = 10%"),
        p("Expected real rate ≈ −1.82%", "Lãi thực kỳ vọng ≈ −1,82%"),
      ],
    ],
    p(
      "Change expectations while holding the quoted contract rate fixed.",
      "Đổi kỳ vọng và giữ lãi suất hợp đồng cố định.",
    ),
    [
      p(
        "If actual inflation later differs from expectations, which comparison changes?",
        "Nếu lạm phát thực tế về sau khác kỳ vọng, phép so nào đổi?",
      ),
      p(
        "The realized real rate differs; the prior expected real rate still describes the decision at the time.",
        "Lãi thực thực hiện khác; lãi thực kỳ vọng ban đầu vẫn mô tả quyết định tại thời điểm đó.",
      ),
    ],
  ),
  "money-study-studios-v1-macro-reserves-reading": studio(
    p(
      "A reserve buffer answers a liquidity question",
      "Vùng đệm dự trữ trả lời câu hỏi thanh khoản",
    ),
    p(
      "Reserves held at the central bank can meet interbank settlement needs. A buffer above a minimum is not the bank's equity or a prediction of new credit. When deposits leave for another bank, settlement can reduce reserves. Compute the buffer relative to the applicable benchmark and use the balance sheet to understand whether the constraint concerns immediate liquidity or capacity to absorb losses.",
      "Dự trữ tại ngân hàng trung ương có thể đáp ứng nhu cầu quyết toán liên ngân hàng. Phần đệm vượt mức tối thiểu không phải vốn chủ sở hữu và không dự báo lượng tín dụng mới. Khi tiền gửi chuyển sang ngân hàng khác, quyết toán có thể làm dự trữ giảm. Hãy tính phần đệm so với chuẩn thích hợp và dùng bảng cân đối để nhận ra ràng buộc về tiền trả ngay hay khả năng chịu lỗ.",
    ),
    p(
      "If the minimum is calculated as a ratio of deposits, check whether the deposit base changes after the payment.",
      "Nếu mức tối thiểu tính theo tỷ lệ trên tiền gửi, hãy kiểm tra cơ sở tiền gửi có đổi sau thanh toán không.",
    ),
    [
      [
        p("Reserves observed", "Dự trữ quan sát"),
        n("18"),
        p("Asset available for settlement", "Tài sản có thể dùng quyết toán"),
      ],
      [
        p("Minimum benchmark", "Mức tối thiểu"),
        n("12"),
        p("Specified requirement", "Yêu cầu đã nêu"),
      ],
      [
        p("Buffer", "Phần đệm"),
        n("6"),
        p("Observed reserves minus benchmark", "Dự trữ quan sát trừ mức chuẩn"),
      ],
    ],
    p(
      "The example is a balance comparison, not a lending formula.",
      "Ví dụ là phép so số dư, không phải công thức cho vay.",
    ),
    [
      p(
        "Can a bank with a positive reserve buffer still have weak equity?",
        "Có phần đệm dự trữ dương mà vốn chủ sở hữu vẫn yếu được không?",
      ),
      p(
        "Yes. Reserve liquidity and loss-absorbing equity are separate measures.",
        "Có. Thanh khoản dự trữ và vốn chịu lỗ là hai thước đo riêng.",
      ),
    ],
  ),
  "islm-study-studios-v1-macro-is-interest-reading": studio(
    p(
      "Separate the direct demand impulse from the rate offset",
      "Tách cú hích cầu trực tiếp khỏi phần bù do lãi suất",
    ),
    p(
      "A simple IS equation starts from spending equilibrium and treats investment as interest-sensitive. Holding the rate fixed, an increase in autonomous spending raises output. Holding autonomous spending fixed, a higher rate reduces equilibrium output. If both change, their combined effect follows from both terms. The imposed or solved rate must be identified before interpreting the change as monetary accommodation or crowding out.",
      "Phương trình IS đơn giản xuất phát từ cân bằng chi tiêu và giả định đầu tư nhạy với lãi suất. Giữ lãi cố định thì chi tự định tăng làm sản lượng tăng. Giữ chi tự định thì lãi cao làm sản lượng cân bằng giảm. Nếu cả hai đổi, tác động gộp dùng cả hai thành phần. Trước khi nói có điều tiết tiền tệ hay lấn át, phải biết lãi suất được đề cho hay do mô hình xác định.",
    ),
    p(
      "Use output units for Y and the rate units assumed by the slope. Changing from percentages to decimals changes the numerical slope.",
      "Dùng đơn vị sản lượng cho Y và đúng đơn vị lãi suất theo độ dốc. Chuyển tỷ lệ phần trăm sang số thập phân sẽ làm hệ số số học đổi.",
    ),
    [
      [
        p("Rate held fixed", "Giữ lãi suất"),
        p("Autonomous spending rises", "Chi tự định tăng"),
        p("IS shifts right", "IS dịch phải"),
      ],
      [
        p("Spending behavior fixed", "Giữ hành vi chi tiêu"),
        p("Interest rate rises", "Lãi suất tăng"),
        p("Move along the old IS", "Di chuyển dọc IS cũ"),
      ],
    ],
    p(
      "A rate effect does not shift the curve when other determinants stay fixed.",
      "Lãi suất đổi không làm dịch cả đường khi các yếu tố khác giữ nguyên.",
    ),
    [
      p(
        "If demand rises but the central bank also raises rates, can IS alone determine the new rate?",
        "Nếu cầu tăng và ngân hàng trung ương cũng nâng lãi, riêng IS có xác định được lãi suất mới không?",
      ),
      p(
        "No. The rate must be supplied by a rule or another market condition.",
        "Không. Phải có quy tắc lãi suất hoặc điều kiện thị trường khác.",
      ),
    ],
  ),
  "islm-study-studios-v1-macro-lm-balance-reading": studio(
    p(
      "Use the same purchasing-power units on both sides of the money market",
      "Dùng cùng đơn vị sức mua cho hai phía thị trường tiền",
    ),
    p(
      "Nominal balances are units of money. Real balances divide by the price level after making the index's normalization explicit. Money demand is normally larger at higher income and smaller at a higher opportunity cost of holding cash. At fixed real supply, income rising can push up the clearing rate; at a fixed rate target the supply of real balances may instead adjust.",
      "Số dư danh nghĩa tính bằng đơn vị tiền. Số dư thực lấy số danh nghĩa chia mức giá sau khi xác định thang chỉ số. Cầu tiền thường tăng khi thu nhập cao hơn và giảm khi chi phí cơ hội của việc giữ tiền tăng. Nếu cung thực giữ nguyên, thu nhập tăng có thể đẩy lãi suất cân bằng lên; nếu giữ mục tiêu lãi suất thì có thể điều chỉnh cung tiền thực.",
    ),
    p(
      "A change in price at unchanged nominal balances changes real balances. In a fixed-price IS–LM comparison, however, the price level is not solved at the intersection.",
      "Giá đổi khi cung danh nghĩa giữ nguyên sẽ làm số dư thực đổi. Nhưng trong phép so IS–LM giá cố định, mức giá không được giải từ giao điểm.",
    ),
    [
      [
        p("Original real balances", "Số dư thực ban đầu"),
        n("200 / 1.00"),
        n("200"),
      ],
      [
        p(
          "Same nominal balances, higher price",
          "Danh nghĩa giữ nguyên, mức giá cao hơn",
        ),
        n("200 / 1.25"),
        n("160"),
      ],
    ],
    p(
      "An index of 125 becomes 1.25 relative to a base of 100.",
      "Chỉ số 125 tương ứng 1,25 lần so với mốc 100.",
    ),
    [
      p(
        "Under fixed real balances, higher income raises transaction demand. What balances it in the standard LM model?",
        "Khi cung tiền thực cố định, thu nhập cao hơn làm cầu giao dịch tăng. Trong LM chuẩn, yếu tố nào cân bằng lại?",
      ),
      p(
        "A higher interest rate reduces liquidity demand and restores equilibrium.",
        "Lãi suất cao hơn làm cầu thanh khoản giảm, đưa thị trường về cân bằng.",
      ),
    ],
  ),
  "inflation-study-studios-v1-macro-disinflation-reading": studio(
    p(
      "Read the price index as a level before calculating inflation",
      "Đọc mức chỉ số giá trước khi tính lạm phát",
    ),
    p(
      "A price index records the cost of a measured set of goods relative to a base. Inflation measures the growth of the index from its previous value. If a positive increase shrinks, prices still rise; only a negative growth rate means the broad index falls. Compare equal time intervals and the same series before subtracting inflation rates in percentage points.",
      "Chỉ số giá ghi chi phí nhóm hàng được đo so với kỳ gốc. Lạm phát đo tốc độ tăng của chỉ số từ mức trước. Nếu mức tăng dương nhỏ lại, giá vẫn lên; chỉ tốc độ âm mới làm chỉ số chung giảm. Phải so cùng khoảng thời gian và chuỗi chỉ số trước khi tính chênh lệch lạm phát theo điểm phần trăm.",
    ),
    p(
      "Report the final index value and the final inflation rate separately. Neither is the change in the other.",
      "Báo riêng mức chỉ số cuối và tỷ lệ lạm phát cuối. Không đại lượng nào là mức thay đổi của đại lượng kia.",
    ),
    [
      [p("First period", "Kỳ đầu"), n("100 → 108"), n("+8%")],
      [p("Second period", "Kỳ hai"), n("108 → 112.32"), n("+4%")],
    ],
    p(
      "The rate falls by four points while the price level remains higher.",
      "Tỷ lệ giảm bốn điểm phần trăm nhưng mức giá vẫn tăng.",
    ),
    [
      p(
        "If inflation falls from 4% to 1%, did the broad price level fall?",
        "Lạm phát giảm từ 4% còn 1%, mức giá chung có giảm không?",
      ),
      p(
        "No. It rose 1% over the stated period.",
        "Không. Mức giá vẫn tăng 1% trong kỳ đã nêu.",
      ),
    ],
  ),
  "inflation-study-studios-v1-macro-phillips-shock-reading": studio(
    p(
      "Trace the separate terms of the Phillips relation",
      "Theo dõi riêng từng thành phần của quan hệ Phillips",
    ),
    p(
      "The basic expectations-augmented comparison separates expected inflation, an unemployment gap term, and a cost shock. Define the gap as actual unemployment minus its sustainable benchmark. A positive gap depresses the model's inflation relative to expectations when the slope coefficient is positive and shocks are unchanged. A positive cost shock raises predicted inflation at the same gap.",
      "Phép so Phillips có kỳ vọng tách lạm phát kỳ vọng, thành phần khoảng cách thất nghiệp và cú sốc chi phí. Khoảng cách bằng thất nghiệp thực tế trừ mốc bền vững. Khoảng cách dương làm lạm phát trong mô hình thấp hơn kỳ vọng khi hệ số độ dốc dương và cú sốc giữ nguyên. Cú sốc chi phí dương làm lạm phát dự báo tăng ở cùng mức khoảng cách.",
    ),
    p(
      "Use percentage points consistently. When multiple inputs change, first isolate each term rather than assigning the observed change to a single cause.",
      "Dùng điểm phần trăm nhất quán. Nếu nhiều đầu vào đổi, tách từng thành phần trước khi quy toàn bộ thay đổi cho một nguyên nhân.",
    ),
    [
      [
        p("Higher expected inflation", "Kỳ vọng lạm phát tăng"),
        p("Hold unemployment and costs fixed", "Giữ thất nghiệp và chi phí"),
        p("Upward shift", "Đường dịch lên"),
      ],
      [
        p("Higher unemployment", "Thất nghiệp tăng"),
        p("Hold expectations and costs fixed", "Giữ kỳ vọng và chi phí"),
        p(
          "Move down along the existing relation",
          "Di chuyển xuống dọc đường cũ",
        ),
      ],
    ],
    p(
      "A historical observation still needs a separate identification argument.",
      "Quan sát lịch sử vẫn cần lập luận riêng về nguyên nhân.",
    ),
    [
      p(
        "Can inflation rise even as unemployment rises?",
        "Lạm phát có thể cùng tăng với thất nghiệp không?",
      ),
      p(
        "Yes, if expectations or adverse costs shift the curve upward by more than movement along it lowers inflation.",
        "Có, nếu kỳ vọng hoặc chi phí bất lợi đẩy đường lên mạnh hơn phần lạm phát giảm do di chuyển dọc đường.",
      ),
    ],
  ),
  "open-study-studios-v1-macro-exchange-quote-reading": studio(
    p(
      "Use currency units to check the sign of valuation",
      "Dùng đơn vị tiền để kiểm dấu khi quy đổi",
    ),
    p(
      "Multiply a foreign-currency invoice by the number of domestic currency units per foreign unit. The foreign units cancel. If quoted in the reciprocal direction, divide instead. With a fixed foreign invoice and no hedge, a higher domestic-per-foreign quote raises domestic cost. The calculation is an immediate currency conversion, not an estimate of how trade quantities will adjust.",
      "Lấy giá trị hóa đơn ngoại tệ nhân số đơn vị nội tệ trên một ngoại tệ. Đơn vị ngoại tệ triệt tiêu. Nếu dùng cách yết nghịch đảo thì chia. Khi hóa đơn ngoại tệ cố định và không phòng ngừa, tỷ giá nội tệ trên ngoại tệ tăng làm chi phí nội tệ tăng. Đây là phép quy đổi tức thời, không phải ước lượng lượng thương mại sẽ điều chỉnh ra sao.",
    ),
    p(
      "An asset and a liability in the same foreign currency both rise in domestic valuation after depreciation; the net effect depends on the position.",
      "Tài sản và nợ cùng đồng ngoại tệ đều tăng giá trị nội tệ khi nội tệ mất giá; tác động ròng tùy trạng thái.",
    ),
    [
      [
        p("Original invoice cost", "Chi phí hóa đơn ban đầu"),
        n("20 × 24"),
        n("480"),
      ],
      [
        p("Cost after depreciation", "Chi phí sau mất giá"),
        n("20 × 26"),
        n("520"),
      ],
    ],
    p(
      "The conversion adds 40 domestic units and keeps the foreign invoice fixed.",
      "Quy đổi làm tăng 40 đơn vị nội tệ, giữ nguyên số ngoại tệ trên hóa đơn.",
    ),
    [
      p(
        "If the quote is written foreign units per domestic unit, which operation gives domestic cost?",
        "Nếu yết bằng số ngoại tệ trên một nội tệ, phép tính nào cho chi phí nội tệ?",
      ),
      p(
        "Divide the foreign invoice by that quote. The units then simplify to domestic currency.",
        "Chia hóa đơn ngoại tệ cho tỷ giá đó. Sau triệt tiêu đơn vị, kết quả là nội tệ.",
      ),
    ],
  ),
  "open-study-studios-v1-macro-saving-investment-reading": studio(
    p(
      "Reconcile the identity before interpreting economic behavior",
      "Đối chiếu đồng nhất thức trước khi giải thích hành vi",
    ),
    p(
      "In a simplified open economy, output minus domestic consumption and government purchases is national saving on the stated output basis. Subtract investment to obtain net exports. When using national disposable income and the full current account, net primary income and current transfers must be treated consistently. The identity does not locate the shock that changed any term.",
      "Trong nền kinh tế mở giản lược, sản lượng trừ tiêu dùng và chi mua chính phủ là tiết kiệm quốc gia trên cơ sở sản lượng đã nêu. Trừ đầu tư để ra xuất khẩu ròng. Nếu dùng thu nhập quốc gia khả dụng và tài khoản vãng lai đầy đủ, cần xử lý nhất quán thu nhập sơ cấp và chuyển giao vãng lai. Đồng nhất thức không xác định cú sốc đã làm một khoản thay đổi.",
    ),
    p(
      "A saving shortfall relative to investment can correspond to external finance. Whether this is risky depends on how funds are used and financing terms.",
      "Tiết kiệm thấp hơn đầu tư có thể đi cùng tài trợ từ bên ngoài. Có rủi ro hay không tùy cách sử dụng vốn và điều kiện tài trợ.",
    ),
    [
      [
        p("National saving above investment", "Tiết kiệm vượt đầu tư"),
        n("55 − 50"),
        p(
          "External balance +5 in the simplified identity",
          "Cán cân đối ngoại +5 theo dạng giản lược",
        ),
      ],
      [
        p("National saving below investment", "Tiết kiệm thấp hơn đầu tư"),
        n("45 − 50"),
        p("External balance −5", "Cán cân đối ngoại −5"),
      ],
    ],
    p(
      "Keep conventions and period the same when comparing components.",
      "Giữ quy ước và kỳ tính giống nhau khi so các thành phần.",
    ),
    [
      p(
        "If the external balance falls, must saving have fallen?",
        "Nếu cán cân đối ngoại giảm, tiết kiệm có chắc giảm không?",
      ),
      p(
        "No. Investment might have increased, or both terms could have moved.",
        "Không. Đầu tư có thể tăng, hoặc cả hai thành phần cùng thay đổi.",
      ),
    ],
  ),
};
