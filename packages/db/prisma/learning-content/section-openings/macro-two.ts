import { note, source, term as t, core } from "./notes";

const reference = (unit: string) =>
  source(`CORE Econ, The Economy 2.0: Macroeconomics, ${unit}`, core);
export const macroTwoOpenings = {
  labor: note(
    t("Wages, markups, and employment", "Tiền lương, mức cộng giá và việc làm"),
    t(
      "Explain how wage setting and price setting jointly determine the real wage and employment.",
      "Giải thích cách định lương và định giá cùng xác định lương thực và việc làm.",
    ),
    [
      t(
        "Why the wage-setting curve slopes upward",
        "Vì sao đường định lương dốc lên?",
      ),
      t(
        "The wage-setting curve shows the real wage needed to recruit, retain and motivate workers at each level of employment. Low unemployment can make another job easier to find, so losing the current job is less costly. Firms may then have to offer a higher wage to elicit the same effort. Benefits, bargaining and working conditions can shift the relationship rather than move the economy along it.",
        "Đường định lương cho biết lương thực cần trả để tuyển, giữ và khuyến khích người lao động tại từng mức việc làm. Khi thất nghiệp thấp, tìm việc khác có thể dễ hơn nên mất việc hiện tại ít tốn kém hơn. Doanh nghiệp khi đó có thể phải trả lương cao hơn để duy trì cùng mức nỗ lực. Trợ cấp, thương lượng và điều kiện làm việc có thể làm cả đường dịch chuyển.",
      ),
    ],
    [
      t(
        "How price setting constrains real wages",
        "Định giá giới hạn lương thực thế nào?",
      ),
      t(
        "Holding productivity and the markup fixed, price setting implies a real wage compatible with the firm's costs and price. If output per worker is λ and price is (1 + μ) times unit labor cost, the price-setting real wage is λ/(1 + μ). The intersection with wage setting can leave some workers unemployed; equilibrium means the model's two conditions are consistent, not that everyone has work.",
        "Khi năng suất và tỷ lệ cộng trên chi phí không đổi, cách định giá hàm ý một mức lương thực phù hợp với chi phí và giá bán. Nếu sản lượng mỗi người là λ và giá bằng (1 + μ) lần chi phí lao động trên một đơn vị sản phẩm, lương thực theo đường định giá là λ/(1 + μ). Ở giao điểm với đường định lương vẫn có thể có người thất nghiệp. Cân bằng có nghĩa hai điều kiện của mô hình cùng thỏa, không có nghĩa ai cũng có việc.",
      ),
    ],
    [
      [
        t("Wage setting", "Định lương"),
        t(
          "Real wage needed to support effort at each employment level.",
          "Lương thực cần để duy trì nỗ lực tại mỗi mức việc làm.",
        ),
      ],
      [
        t("Price setting", "Định giá"),
        t(
          "Real wage consistent with productivity and the markup.",
          "Lương thực phù hợp với năng suất và tỷ lệ cộng giá.",
        ),
      ],
    ],
    t(
      "With productivity 120 and markup 20% over cost, price setting implies a real wage of 100. At a 50% markup it implies 80. If wage setting stays fixed and slopes upward, the lower price-setting line gives lower employment in this model.",
      "Nếu năng suất là 120 và giá cao hơn chi phí 20%, lương thực theo đường định giá là 100. Nếu cộng trên chi phí 50%, lương thực là 80. Khi đường định lương giữ nguyên và dốc lên, đường định giá thấp hơn cho mức việc làm thấp hơn trong mô hình này.",
    ),
    [
      t(
        "Can an equilibrium include people who would accept a job at the going wage?",
        "Ở cân bằng có thể vẫn có người sẵn sàng làm việc theo lương hiện hành không?",
      ),
      t(
        "Yes. The wage serves an incentive role and need not clear labor supply. Do not infer full employment from the intersection.",
        "Có. Lương còn tạo động lực làm việc nên không nhất thiết làm cung lao động bằng cầu. Không suy ra toàn dụng lao động chỉ từ giao điểm.",
      ),
    ],
    t(
      "Review employment and participation, then connect the wage-setting curve to the markup convention and the equilibrium.",
      "Ôn việc làm và tham gia lao động, rồi nối đường định lương với quy ước cộng giá và điểm cân bằng.",
    ),
    { ...reference("Units 1–2"), lab: "macro-two-wage-price" },
  ),
  demand: note(
    t(
      "Household consumption, investment, and aggregate demand",
      "Tiêu dùng hộ gia đình, đầu tư và tổng cầu",
    ),
    t(
      "Distinguish the response to current income from a change in expected lifetime resources.",
      "Phân biệt phản ứng với thu nhập hiện tại và với thay đổi nguồn lực kỳ vọng trong suốt thời gian sống.",
    ),
    [
      t(
        "A household plans across periods",
        "Hộ gia đình phân bổ chi tiêu qua các kỳ",
      ),
      t(
        "A two-period budget compares spending today with discounted future resources. Consumption smoothing means avoiding large changes in spending when income fluctuates temporarily, if borrowing or saving is possible. A permanent income revision changes lifetime resources more than a one-off payment. Liquidity constraints can make current cash matter even when future income is expected to recover.",
        "Ngân sách hai kỳ so chi tiêu hôm nay với nguồn lực tương lai đã chiết khấu. Làm phẳng tiêu dùng nghĩa là tránh thay đổi chi tiêu quá mạnh khi thu nhập chỉ biến động tạm thời, nếu có thể vay hoặc tiết kiệm. Điều chỉnh thu nhập lâu dài làm nguồn lực trong cả hai kỳ đổi nhiều hơn khoản nhận một lần. Khi khó vay, tiền mặt hiện tại vẫn quan trọng dù dự kiến thu nhập tương lai hồi phục.",
      ),
    ],
    [
      t("Investment and income feedback", "Đầu tư và phản hồi qua thu nhập"),
      t(
        "Firms compare expected future returns from capital with the cost of funding and acquiring it. Weak expected sales or high borrowing costs can reduce intended investment. At fixed prices, a fall in spending reduces income, causing some households to cut spending again. The size of the feedback depends on who loses income, the spending response, and leakages into imports, taxes and saving.",
        "Doanh nghiệp so lợi ích kỳ vọng của vốn với chi phí mua và tài trợ vốn. Doanh số kỳ vọng thấp hoặc vay đắt có thể làm đầu tư dự kiến giảm. Khi giá cố định, chi tiêu giảm làm thu nhập giảm, khiến một số hộ tiếp tục giảm chi. Vòng phản hồi lớn hay nhỏ tùy ai mất thu nhập, họ cắt chi bao nhiêu và mức rò rỉ qua nhập khẩu, thuế, tiết kiệm.",
      ),
    ],
    [
      [
        t("Temporary windfall", "Khoản thu một lần"),
        t(
          "Adds resources once; constrained households may spend more immediately.",
          "Tăng nguồn lực một lần; hộ khó vay có thể chi ngay nhiều hơn.",
        ),
      ],
      [
        t("Permanent change", "Thay đổi lâu dài"),
        t(
          "Revises resources across multiple periods.",
          "Làm nguồn lực của nhiều kỳ thay đổi.",
        ),
      ],
    ],
    t(
      "Two households receive 10 today. One has savings and spends only 4 now; the other has overdue purchases and spends 9 now. The same transfer changes immediate demand differently. Nothing in this example establishes either household's permanent income.",
      "Hai hộ cùng nhận 10 hôm nay. Hộ có tiết kiệm chỉ chi ngay 4; hộ còn nhu cầu mua gấp chi ngay 9. Cùng một khoản chuyển giao có tác động tức thời khác nhau. Ví dụ không xác định thu nhập lâu dài của hai hộ.",
    ),
    [
      t(
        "A one-time payment turns out to be permanent. With credit available and unchanged prices, why might the consumption revision be larger?",
        "Một khoản tưởng nhận một lần hóa ra được nhận thường xuyên. Nếu có thể vay và giá giữ nguyên, vì sao tiêu dùng có thể tăng mạnh hơn?",
      ),
      t(
        "The change now adds to future resources too, so the household can support more spending across periods.",
        "Khoản nhận còn làm nguồn lực tương lai tăng, nên hộ có thể duy trì chi tiêu cao hơn qua nhiều kỳ.",
      ),
    ],
    t(
      "Start with the multiplier, then build the two-period budget and add the investment decision before studying aggregate shocks.",
      "Bắt đầu với số nhân, rồi dựng ngân sách hai kỳ và bổ sung quyết định đầu tư trước khi xét cú sốc tổng cầu.",
    ),
    reference("Unit 3"),
  ),
  inflation: note(
    t(
      "Inflation dynamics: slack, expectations, and shocks",
      "Động lực lạm phát: chênh lệch sản lượng, kỳ vọng và cú sốc",
    ),
    t(
      "Identify distinct channels for inflation surprises and explain what monetary policy can and cannot offset quickly.",
      "Xác định các kênh làm lạm phát khác dự kiến và giải thích chính sách tiền tệ có thể xử lý nhanh phần nào.",
    ),
    [
      t("Separate the three sources of pressure", "Tách ba nguồn áp lực"),
      t(
        "An expectations-augmented Phillips curve can express inflation as expected inflation plus a term for activity relative to capacity plus a cost shock. A positive output gap puts demand pressure on prices in this model. An adverse cost shock can raise inflation with no initial change in the gap. Expectations influence wage and price setting, so inflation can persist after a temporary shock if expectations or contracts adjust.",
        "Đường Phillips có kỳ vọng có thể biểu diễn lạm phát bằng lạm phát kỳ vọng cộng ảnh hưởng của hoạt động so với công suất và phần cú sốc chi phí. Chênh lệch sản lượng dương tạo áp lực tăng giá qua cầu trong mô hình. Cú sốc chi phí bất lợi có thể làm lạm phát tăng dù chênh lệch chưa đổi. Kỳ vọng ảnh hưởng đến cách đặt lương và giá, nên lạm phát có thể kéo dài sau cú sốc tạm thời nếu kỳ vọng hoặc hợp đồng điều chỉnh.",
      ),
    ],
    [
      t(
        "Monetary response is a timing problem",
        "Phản ứng tiền tệ phụ thuộc thời điểm",
      ),
      t(
        "A higher real interest rate can curb spending with a lag. It does not restore lost productive capacity or directly undo a cost shock. With demand pressure, reducing the gap can bring inflation closer to the target. After a supply shock, reducing inflation quickly may require a larger activity loss. Separate the target from the forecast and state what evidence would change the diagnosis.",
        "Lãi suất thực cao hơn có thể làm chi tiêu giảm sau một độ trễ. Nó không khôi phục công suất bị mất hay trực tiếp xóa cú sốc chi phí. Nếu áp lực đến từ cầu, thu hẹp chênh lệch sản lượng có thể đưa lạm phát gần mục tiêu. Sau cú sốc cung, giảm lạm phát nhanh có thể phải đánh đổi bằng mức giảm hoạt động lớn hơn. Cần phân biệt mục tiêu với dự báo và nêu bằng chứng nào có thể làm đổi chẩn đoán.",
      ),
    ],
    [
      [
        t("Output gap", "Chênh lệch sản lượng"),
        t(
          "Pressure from activity above or below sustainable output.",
          "Áp lực do hoạt động cao hoặc thấp hơn sản lượng bền vững.",
        ),
      ],
      [
        t("Cost shock", "Cú sốc chi phí"),
        t(
          "Inflation can move even at an unchanged gap.",
          "Lạm phát có thể đổi dù chênh lệch sản lượng giữ nguyên.",
        ),
      ],
      [
        t("Expectations", "Kỳ vọng"),
        t(
          "Can transmit a shock into future wage and price decisions.",
          "Có thể đưa ảnh hưởng của cú sốc vào quyết định lương và giá sau này.",
        ),
      ],
    ],
    t(
      "With expected inflation of 3%, no demand pressure and a one-point cost shock, the model predicts 4%. If the shock disappears but expectations rise to 3.5%, inflation returns only to 3.5% with the other term unchanged.",
      "Kỳ vọng lạm phát 3%, không có áp lực cầu và cú sốc chi phí thêm 1 điểm phần trăm cho lạm phát 4%. Nếu cú sốc hết nhưng kỳ vọng tăng lên 3,5%, lạm phát chỉ về 3,5% nếu thành phần còn lại không đổi.",
    ),
    [
      t(
        "Can the same 4% inflation justify the same policy response in two economies?",
        "Cùng lạm phát 4%, hai nền kinh tế có nhất thiết nên phản ứng giống nhau không?",
      ),
      t(
        "Not without knowing the output gap, supply shock, expectations, and timing. Different mechanisms can generate the same number.",
        "Chưa thể kết luận nếu chưa biết chênh lệch sản lượng, cú sốc cung, kỳ vọng và thời điểm. Các cơ chế khác nhau có thể cho cùng tỷ lệ.",
      ),
    ],
    t(
      "Trace wage and price claims, distinguish the inflation terms, and compare policy responses after identifying the shock.",
      "Theo dõi yêu cầu về lương và giá, tách các thành phần lạm phát, rồi so phản ứng chính sách sau khi xác định cú sốc.",
    ),
    reference("Units 4–5"),
  ),
  fiscal: note(
    t(
      "Fiscal policy, debt dynamics, and timing",
      "Chính sách tài khóa, động lực nợ và thời điểm tác động",
    ),
    t(
      "Separate fiscal design and implementation lags from the arithmetic of debt relative to GDP.",
      "Phân biệt thiết kế và độ trễ thực hiện chính sách với phép tính nợ so với GDP.",
    ),
    [
      t(
        "An impulse does not arrive all at once",
        "Tác động tài khóa không đến cùng lúc",
      ),
      t(
        "Fiscal policy changes purchases, taxes and transfers. Automatic stabilizers act under existing rules while discretionary measures require recognition, authorization and implementation. A measure designed during a slump may only raise demand after recovery. The multiplier depends on spare capacity, openness, recipient behavior and monetary policy, so its size must not be assumed constant across dates.",
        "Tài khóa tác động qua chi mua, thuế và chuyển giao. Ổn định tự động vận hành theo quy định sẵn có; biện pháp chủ động cần thời gian nhận diện, phê duyệt và triển khai. Một biện pháp thiết kế lúc suy thoái có thể chỉ làm cầu tăng sau khi kinh tế hồi phục. Số nhân phụ thuộc công suất dư, độ mở, hành vi người nhận và chính sách tiền tệ nên không được mặc định cố định qua các thời kỳ.",
      ),
    ],
    [
      t(
        "Why the debt ratio can move without a new program",
        "Vì sao tỷ lệ nợ có thể đổi dù không có chương trình mới?",
      ),
      t(
        "The primary balance excludes interest. The debt ratio depends on inherited debt, nominal interest, nominal GDP growth and the primary balance, apart from other adjustments. When interest exceeds growth, existing debt puts upward pressure on the ratio. Faster nominal growth enlarges the denominator; debt in currency units can rise while the ratio falls. State whether a balance is a surplus or deficit before assigning a sign.",
        "Cán cân sơ cấp không tính chi lãi vay. Ngoài các điều chỉnh khác, tỷ lệ nợ phụ thuộc nợ có từ trước, lãi suất danh nghĩa, tăng trưởng GDP danh nghĩa và cán cân sơ cấp. Khi lãi suất cao hơn tăng trưởng, nợ cũ gây sức ép làm tỷ lệ nợ tăng. GDP danh nghĩa tăng làm mẫu số lớn hơn; số nợ tính bằng tiền có thể tăng dù tỷ lệ giảm. Hãy nêu rõ cán cân thặng dư hay thâm hụt trước khi gán dấu.",
      ),
    ],
    [
      [
        t("Primary balance", "Cán cân sơ cấp"),
        t("Excludes interest on past debt.", "Không tính lãi trên nợ đã có."),
      ],
      [
        t("Debt ratio", "Tỷ lệ nợ"),
        t(
          "Compares a stock with GDP and depends on denominator growth.",
          "So số dư nợ với GDP và phụ thuộc tăng trưởng của mẫu số.",
        ),
      ],
    ],
    t(
      "Debt begins at 60 and GDP at 100. With zero primary balance and 5% interest, debt becomes 63. If nominal GDP grows to 110, the ratio falls from 60% to about 57.3%, despite higher debt.",
      "Nợ ban đầu là 60 và GDP là 100. Nếu cán cân sơ cấp bằng 0 và lãi suất 5%, nợ tăng lên 63. Nếu GDP danh nghĩa lên 110, tỷ lệ nợ giảm từ 60% còn khoảng 57,3% dù số nợ tăng.",
    ),
    [
      t(
        "A stimulus announced in a slump starts paying after capacity has tightened. Is the original multiplier estimate automatically valid?",
        "Kích thích công bố lúc suy thoái nhưng chỉ giải ngân khi công suất đã căng. Ước lượng số nhân ban đầu có còn tự động đúng không?",
      ),
      t(
        "No. Compare the capacity and policy conditions at the time spending occurs, not only at announcement.",
        "Không. Cần so công suất và điều kiện chính sách vào lúc thực chi, không chỉ vào ngày công bố.",
      ),
    ],
    t(
      "Review fiscal instruments, then apply stabilization lags and debt accounting before the policy memo.",
      "Ôn công cụ tài khóa, rồi áp dụng độ trễ ổn định và kế toán nợ trước khi viết bản đề xuất chính sách.",
    ),
    reference("Unit 5"),
  ),
};
