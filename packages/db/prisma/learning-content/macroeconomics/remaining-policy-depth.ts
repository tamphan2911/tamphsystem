import { studio as lesson } from "./studio-depth";
import { n, p as t } from "./textbook-reading-depth-model";

export const macroRemainingPolicyDepth = {
  "inflation-unemployment-types": lesson(
    t(
      "Distinguish measured status from a mechanism",
      "Tách trạng thái đo được khỏi cơ chế thất nghiệp",
    ),
    t(
      "A labor survey can count the unemployed under common search and availability rules, but does not directly identify why each is unemployed. Friction is the time needed to match; structural mismatch persists when vacancies and workers do not match by skills or location; a cyclical shortfall reduces hiring across many markets. The same person may face both search time and a lack of vacancies.",
      "Khảo sát có thể đếm người thất nghiệp theo cùng tiêu chí tìm và sẵn sàng làm, nhưng không trực tiếp biết từng người thất nghiệp vì sao. Ma sát là thời gian ghép việc; cơ cấu là không khớp kéo dài về kỹ năng hay địa bàn; chu kỳ là thiếu cầu làm tuyển dụng giảm ở nhiều thị trường. Một người vừa có thể mất thời gian tìm vừa gặp ít vị trí tuyển.",
    ),
    t(
      "Policy evidence should fit the proposed mechanism. Compare unemployment duration, vacancy composition and the breadth of the demand slowdown.",
      "Bằng chứng chính sách cần phù hợp cơ chế đang xét. Hãy so thời gian thất nghiệp, cơ cấu tuyển dụng và mức lan rộng của cầu yếu.",
    ),
    [
      [
        t("Vacancies fall broadly", "Vị trí tuyển giảm trên diện rộng"),
        t("Weak demand", "Cầu yếu"),
        t("Supports a cyclical explanation", "Ủng hộ cơ chế chu kỳ"),
      ],
      [
        t(
          "Vacancies persist but require different skills",
          "Còn nhu cầu tuyển nhưng cần kỹ năng khác",
        ),
        t("Mismatch across occupations", "Không khớp giữa các nghề"),
        t("Supports a structural explanation", "Ủng hộ cơ chế cơ cấu"),
      ],
    ],
    t(
      "Each pattern is evidence to investigate, not a complete diagnosis.",
      "Mỗi mẫu hình là bằng chứng cần xem thêm, không phải chẩn đoán đầy đủ.",
    ),
    [
      t(
        "Can high vacancies rule out all unemployment?",
        "Nhiều vị trí tuyển có loại được mọi thất nghiệp không?",
      ),
      t(
        "No. Search takes time, and openings may not match people looking for jobs.",
        "Không. Tìm việc mất thời gian và vị trí trống có thể không phù hợp người đang tìm.",
      ),
    ],
  ),
  "inflation-inflation-types": lesson(
    t(
      "Separate one price, the price level, and the inflation rate",
      "Phân biệt một giá, mức giá và tỷ lệ lạm phát",
    ),
    t(
      "A relative price compares one item with other items. The price level aggregates prices through an index. Inflation is the percentage change of that index. One item's price increase can lift the index according to its weight, but a one-time change does not automatically sustain inflation. Persistent increases can involve demand, repeated cost shocks, wages or expectations, which require different evidence.",
      "Giá tương đối so một mặt hàng với hàng khác. Mức giá tổng hợp các giá qua chỉ số. Lạm phát là phần trăm thay đổi của chỉ số đó. Giá một hàng tăng có thể nâng chỉ số theo trọng số, nhưng cú tăng một lần không tự duy trì lạm phát. Mức tăng kéo dài có thể do cầu, cú sốc chi phí lặp lại, lương hoặc kỳ vọng; mỗi cơ chế cần bằng chứng khác.",
    ),
    t(
      "Read the index first. Disinflation is falling positive inflation, whereas deflation is a decline in the broad price level.",
      "Đọc chuỗi chỉ số trước. Giảm tốc lạm phát là tỷ lệ tăng giá dương thấp dần, còn giảm phát là mức giá chung đi xuống.",
    ),
    [
      [
        t("One item rises", "Một mặt hàng tăng giá"),
        t(
          "Compare with other prices and basket weights",
          "So với giá khác và trọng số giỏ",
        ),
        t(
          "Relative price change; possible index effect",
          "Đổi giá tương đối; có thể tác động chỉ số",
        ),
      ],
      [
        t(
          "Index grows from 100 to 105 to 107.1",
          "Chỉ số từ 100 lên 105 rồi 107,1",
        ),
        t("Growth slows from 5% to 2%", "Tăng chậm từ 5% còn 2%"),
        t(
          "Disinflation, not falling prices",
          "Giảm tốc lạm phát, không phải giá giảm",
        ),
      ],
    ],
    t(
      "Use the same interval and index to compare rates.",
      "Dùng cùng kỳ và chỉ số khi so các tỷ lệ.",
    ),
    [
      t(
        "If the index jumps once then stays constant, does inflation stay elevated indefinitely?",
        "Nếu chỉ số nhảy một lần rồi đứng yên, lạm phát có kéo dài mãi không?",
      ),
      t(
        "No. It is positive in comparisons spanning the jump, and zero once both comparison dates are after it.",
        "Không. Tỷ lệ dương khi kỳ so sánh bao gồm cú nhảy, rồi bằng 0 lúc cả hai mốc đều sau cú nhảy.",
      ),
    ],
  ),
  "inflation-redistribution": lesson(
    t(
      "Trace purchasing power on both sides of a contract",
      "Theo dõi sức mua ở cả hai phía hợp đồng",
    ),
    t(
      "A nominal payment promises currency units; its real value depends on prices at receipt. Expected inflation may be incorporated in the interest rate or adjustment terms. If inflation is higher than anticipated, the real value of a fixed nominal repayment falls. The borrower may benefit relative to the lender, all else fixed. A household may hold deposits and owe debts, so its net exposure is not determined by one position alone.",
      "Khoản trả danh nghĩa cam kết đơn vị tiền; giá trị thực phụ thuộc giá lúc nhận. Lạm phát dự kiến có thể đã tính vào lãi suất hay điều khoản điều chỉnh. Nếu giá tăng cao hơn dự kiến, giá trị thực của khoản trả cố định giảm. Người vay có thể lợi tương đối so với người cho vay nếu yếu tố khác giữ nguyên. Hộ có thể vừa có tiền gửi vừa mắc nợ, nên chỉ một vị thế chưa xác định được tác động ròng.",
    ),
    t(
      "Compare real returns using the relevant price index and the same horizon as the nominal payment. Fixed, floating and indexed contracts do not respond in the same way.",
      "So lợi tức thực theo chỉ số giá phù hợp và cùng kỳ hạn với khoản danh nghĩa. Hợp đồng cố định, thả nổi và chỉ số hóa không phản ứng giống nhau.",
    ),
    [
      [
        t("Fixed repayment", "Khoản trả cố định"),
        t("Unexpected inflation rises", "Lạm phát bất ngờ tăng"),
        t(
          "Lender receives less in purchasing power",
          "Bên cho vay nhận ít sức mua hơn",
        ),
      ],
      [
        t("Indexed payment", "Khoản trả chỉ số hóa"),
        t(
          "Contract adjusts with a specified index",
          "Hợp đồng đổi theo chỉ số đã nêu",
        ),
        t(
          "Some or all measured purchasing power is preserved",
          "Giữ được một phần hoặc toàn bộ sức mua đo theo chỉ số",
        ),
      ],
    ],
    t(
      "Other assets, debts, and wages may change the household result.",
      "Tài sản, nợ và lương khác có thể làm tác động lên hộ đổi.",
    ),
    [
      t(
        "A fixed nominal salary rises 3% while consumer prices rise 5%. Does purchasing power grow?",
        "Lương danh nghĩa tăng 3% còn giá tiêu dùng tăng 5%. Sức mua có tăng không?",
      ),
      t(
        "No. The real change is 1.03/1.05 − 1 ≈ −1.9%.",
        "Không. Thay đổi thực là 1,03/1,05 − 1 ≈ −1,9%.",
      ),
    ],
  ),
  "inflation-expectations": lesson(
    t(
      "Explain a shift before attributing it to expectations",
      "Giải thích dịch chuyển trước khi quy cho kỳ vọng",
    ),
    t(
      "In an expectations-augmented Phillips comparison, the predicted inflation rate depends on expected inflation, the unemployment gap and a supply shock. Holding expectations and the shock fixed, a larger positive unemployment gap lowers predicted inflation. If both expected inflation and current costs change, they can generate an upward shift at the same unemployment; the two explanations cannot be separated using only that observation.",
      "Trong phép so Phillips có kỳ vọng, lạm phát dự báo phụ thuộc kỳ vọng, khoảng cách thất nghiệp và cú sốc cung. Giữ kỳ vọng và cú sốc không đổi, khoảng cách thất nghiệp dương lớn hơn làm dự báo lạm phát thấp xuống. Nếu cả kỳ vọng lẫn chi phí hiện tại đổi, hình có thể dịch lên tại cùng tỷ lệ thất nghiệp; chỉ quan sát đó không tách được hai nguyên nhân.",
    ),
    t(
      "To diagnose persistence, check wage settlements or survey expectations alongside input costs. Do not treat the vertical axis as a level of prices.",
      "Muốn chẩn đoán lạm phát kéo dài, hãy xem thỏa thuận lương hoặc khảo sát kỳ vọng cùng chi phí đầu vào. Đừng đọc trục đứng như mức giá.",
    ),
    [
      [
        t("Expectations shift", "Kỳ vọng đổi"),
        t(
          "Same unemployment and input costs",
          "Cùng thất nghiệp và chi phí đầu vào",
        ),
        t(
          "Different wage and price setting",
          "Định lương và định giá thay đổi",
        ),
      ],
      [
        t("Supply shock", "Cú sốc cung"),
        t("Same expectations and unemployment", "Cùng kỳ vọng và thất nghiệp"),
        t(
          "Current costs can raise inflation",
          "Chi phí hiện tại có thể đẩy lạm phát lên",
        ),
      ],
    ],
    t(
      "The model isolates each channel; data may contain both.",
      "Mô hình tách riêng từng kênh; dữ liệu có thể có cả hai.",
    ),
    [
      t(
        "Expected inflation rises by two points with the other terms fixed. What would the simple additive model predict?",
        "Kỳ vọng tăng hai điểm, các thành phần khác giữ nguyên. Mô hình cộng đơn giản dự đoán gì?",
      ),
      t(
        "Predicted inflation rises by two points at the same unemployment rate.",
        "Lạm phát dự báo tăng hai điểm tại cùng tỷ lệ thất nghiệp.",
      ),
    ],
  ),
  "islm-is": lesson(
    t(
      "Construct IS rather than assuming its slope",
      "Dựng đường IS thay vì mặc định độ dốc",
    ),
    t(
      "For each interest rate, solve the goods-market equilibrium. A higher expected real rate normally reduces investment and other rate-sensitive purchases; at the same income this lowers planned expenditure. If firms can adjust output at fixed prices, that produces a lower equilibrium output. The slope of IS therefore reflects both interest sensitivity and the economy's spending feedback.",
      "Ở mỗi mức lãi suất, giải cân bằng thị trường hàng hóa. Lãi suất thực kỳ vọng cao hơn thường làm đầu tư và các khoản mua nhạy lãi giảm; tại cùng thu nhập, chi tiêu dự kiến thấp hơn. Nếu doanh nghiệp đổi được sản lượng với giá cố định, sản lượng cân bằng giảm. Độ dốc IS vì vậy phụ thuộc cả mức nhạy với lãi suất và phản hồi chi tiêu của nền kinh tế.",
    ),
    t(
      "Holding a fixed amount of demand, a rate change moves along the curve. Changing autonomous spending or the behavior relating income to demand creates a different relationship.",
      "Khi phần cầu tự định giữ nguyên, lãi suất đổi làm dịch dọc đường. Đổi chi tiêu tự định hay hành vi nối thu nhập với cầu sẽ tạo quan hệ mới.",
    ),
    [
      [
        t("Increase in r", "r tăng"),
        t(
          "Spending schedule parameters fixed",
          "Giữ tham số của biểu chi tiêu",
        ),
        t("Move to lower Y along IS", "Di chuyển tới Y thấp hơn dọc IS"),
      ],
      [
        t("Higher government purchases", "Mua công tăng"),
        t("Compare at the same rate", "So tại cùng lãi suất"),
        t("Higher Y on a shifted IS", "Y cao hơn trên IS mới"),
      ],
    ],
    t(
      "The goods market alone does not select an interest rate.",
      "Riêng thị trường hàng hóa không xác định được lãi suất.",
    ),
    [
      t(
        "If investment becomes less sensitive to r, should every rate change still have the old effect on output?",
        "Nếu đầu tư kém nhạy với r hơn, lãi suất đổi có còn giữ tác động cũ lên sản lượng không?",
      ),
      t(
        "No. Holding other parameters fixed, the same rate change produces a smaller output change.",
        "Không. Giữ các tham số khác, cùng mức đổi lãi suất làm sản lượng đổi ít hơn.",
      ),
    ],
  ),
  "islm-lm": lesson(
    t(
      "Hold the correct monetary variable fixed",
      "Giữ đúng biến tiền tệ mà mô hình giả định",
    ),
    t(
      "With fixed real balances M/P, higher real income raises transaction demand for money. At the original rate this creates excess demand, so a higher rate balances the money market in a simple LM model. When the central bank holds the rate fixed, it instead accommodates the additional demand for balances. Present these as alternative closures, not two conditions assumed to hold at once.",
      "Khi giữ số dư thực M/P, thu nhập thực cao làm cầu tiền giao dịch tăng. Tại lãi suất cũ, cầu vượt cung nên trong LM đơn giản lãi suất phải cao hơn để cân bằng. Nếu ngân hàng trung ương giữ lãi suất, nó phải đáp ứng thêm cầu số dư. Đây là hai cách xác định mô hình, không phải hai điều kiện đồng thời mặc định đúng.",
    ),
    t(
      "The real-balance comparison divides by P; a nominal money increase and a price increase can offset. The fixed-price IS–LM exercise holds P as given.",
      "Phép so số dư thực phải chia cho P; tăng cung tiền danh nghĩa và tăng giá có thể bù nhau. Bài IS–LM giá cố định cho P trước.",
    ),
    [
      [
        t("Fixed M/P", "Giữ M/P"),
        t("Income increases", "Thu nhập tăng"),
        t(
          "Equilibrium rate rises under usual money demand",
          "Lãi cân bằng tăng theo cầu tiền thông thường",
        ),
      ],
      [
        t("Fixed policy rate", "Giữ lãi suất chính sách"),
        t("Income increases", "Thu nhập tăng"),
        t(
          "Balances accommodate higher demand",
          "Cung tiền thực đáp ứng cầu tăng",
        ),
      ],
    ],
    t(
      "Use the monetary rule specified in the problem.",
      "Dùng đúng quy tắc tiền tệ của đề.",
    ),
    [
      t(
        "Can a fixed-balance LM shift when nominal money rises and prices are fixed?",
        "LM giữ cung tiền thực có dịch khi tiền danh nghĩa tăng và giá cố định không?",
      ),
      t(
        "Yes. The new real supply is higher; at a given income, the rate needed for money-market clearing is lower under the standard assumptions.",
        "Có. Cung thực mới cao hơn; tại cùng thu nhập, lãi cần để cân bằng tiền tệ thấp hơn theo giả định chuẩn.",
      ),
    ],
  ),
  "islm-crowding": lesson(
    t(
      "Compare the offset with the same fiscal impulse",
      "So tác động bù với cùng cú hích tài khóa",
    ),
    t(
      "Crowding out through interest means rate-sensitive private spending is lower than in a counterfactual keeping the interest rate at its starting value. It need not mean all private spending falls or that output contracts. An upward-sloping LM allows fiscal expansion to raise the rate along with output; a fixed rate removes this offset in the simple framework.",
      "Lấn át qua lãi suất nghĩa là khoản chi tư nhân nhạy với lãi thấp hơn so với phương án giữ lãi ban đầu. Không nhất thiết mọi chi tư nhân giảm hay sản lượng co lại. LM dốc lên cho phép tài khóa mở rộng làm lãi và lượng cùng tăng; giữ lãi cố định loại phần bù này trong khung đơn giản.",
    ),
    t(
      "Compare the same amount of higher autonomous spending at the same baseline. State how much output changes and how much rate-sensitive expenditure is offset as distinct results.",
      "So cùng mức tăng chi tự định từ cùng mốc. Báo riêng sản lượng đổi bao nhiêu và phần chi nhạy lãi bị bù bao nhiêu.",
    ),
    [
      [
        t("Fixed balances", "Giữ cung tiền thực"),
        t(
          "Rate rises after fiscal expansion",
          "Lãi tăng sau khi tài khóa mở rộng",
        ),
        t("Some private spending is offset", "Một phần chi tư nhân bị bù"),
      ],
      [
        t("Fixed rate", "Giữ lãi suất"),
        t("Real balances accommodate demand", "Số dư thực đáp ứng cầu"),
        t(
          "No interest-rate offset in the model",
          "Không bù qua lãi suất trong mô hình",
        ),
      ],
    ],
    t(
      "This is not a comparison of inflation, since prices are fixed.",
      "Đây không phải phép so lạm phát vì giá đã giữ cố định.",
    ),
    [
      t(
        "Can output rise and crowding out still occur?",
        "Sản lượng có thể tăng trong khi vẫn có lấn át không?",
      ),
      t(
        "Yes. Output can rise less than it would at the unchanged rate.",
        "Có. Sản lượng có thể tăng ít hơn nếu so với trường hợp giữ lãi suất.",
      ),
    ],
  ),
};
