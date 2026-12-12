import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { panel } from "../lesson-figures/model";

export const macroSpendingReadings: Readonly<Record<string, ReadingDepth>> = {
  "expenditure-textbook-slope-and-intercept-of-spending-v1": {
    sections: [
      [
        p(
          "Start with the household budget",
          "Bắt đầu từ ngân sách của hộ gia đình",
        ),
        p(
          "Disposable income is the income households can use after net taxes in the simplified model. Write C = a + cYd, where a is autonomous consumption and c is the marginal propensity to consume, or spending out of an additional unit of disposable income. The intercept is the predicted level at zero disposable income, not the amount financed by current income. Savings or borrowing could finance positive spending there. The straight line is an approximation over a specified income range.",
          "Trong mô hình giản lược, thu nhập khả dụng là thu nhập hộ có thể sử dụng sau thuế ròng. Viết C = a + cYd, trong đó a là tiêu dùng tự định và c là khuynh hướng tiêu dùng cận biên, tức phần chi từ một đơn vị thu nhập khả dụng tăng thêm. Tung độ gốc là mức tiêu dùng dự đoán khi thu nhập khả dụng bằng 0, không phải khoản chi do thu nhập hiện tại tài trợ. Hộ có thể dùng tiết kiệm hay đi vay để chi. Đường thẳng là xấp xỉ trên một khoảng thu nhập cụ thể.",
        ),
      ],
      [
        p(
          "Marginal propensity is not average propensity",
          "Khuynh hướng cận biên không phải khuynh hướng bình quân",
        ),
        p(
          "The marginal propensity compares changes, ΔC/ΔYd. The average propensity is the share of current income spent, C/Yd. If a is positive and income is positive, the average is c + a/Yd and can exceed the marginal propensity; it may even exceed one at low income. Saving out of disposable income is the portion not consumed. In the simple household model, an additional unit is consumed or saved, so the marginal consumption and saving shares sum to one.",
          "Khuynh hướng cận biên so phần thay đổi ΔC/ΔYd. Khuynh hướng bình quân là tỷ lệ chi trong thu nhập hiện tại C/Yd. Khi a và thu nhập đều dương, tỷ lệ bình quân bằng c + a/Yd nên có thể cao hơn tỷ lệ cận biên; với thu nhập thấp còn có thể vượt 1. Tiết kiệm là phần thu nhập khả dụng không tiêu dùng. Trong mô hình hộ đơn giản, một đơn vị thu nhập tăng thêm dùng để tiêu hoặc để dành, nên hai tỷ lệ cận biên cộng bằng 1.",
        ),
      ],
      [
        p(
          "The slope changes when the horizontal variable changes",
          "Độ dốc đổi khi biến trên trục ngang đổi",
        ),
        p(
          "The household consumption line may use disposable income on the horizontal axis. The aggregate expenditure line uses total output Y. If households receive only 80% of a small increase in total income after proportional taxes, their extra consumption is c × 0.8 times that increase. Additional imports can reduce spending on domestic output further. An income change moves along the schedule; a change in a, taxes or spending behavior can shift or rotate the schedule.",
          "Đường tiêu dùng của hộ có thể dùng thu nhập khả dụng trên trục ngang. Đường tổng chi tiêu lại dùng sản lượng Y. Nếu sau thuế tỷ lệ, hộ chỉ giữ 80% phần thu nhập tổng tăng nhỏ, tiêu dùng tăng bằng c × 0,8 lần phần tăng đó. Nhập khẩu tăng có thể làm chi vào sản phẩm trong nước giảm thêm. Thu nhập đổi làm di chuyển dọc đường; a, thuế hoặc hành vi chi tiêu đổi có thể làm đường dịch hoặc xoay.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Consumption schedules: hold the right income measure fixed",
        "Biểu tiêu dùng: giữ đúng thước đo thu nhập",
      ),
      p("Disposable income", "Thu nhập khả dụng"),
      [
        p("Consumption C = 20 + 0.6Yd", "Tiêu dùng C = 20 + 0,6Yd"),
        p("Saving Yd − C", "Tiết kiệm Yd − C"),
      ],
      [
        row(n("0"), n("20"), n("−20")),
        row(n("50"), n("50"), n("0")),
        row(n("100"), n("80"), n("20")),
      ],
      p(
        "The extra 50 raises consumption by 30 at either interval, even though the average shares at 50 and 100 differ.",
        "Tăng 50 làm tiêu dùng tăng 30 ở cả hai khoảng, dù tỷ lệ bình quân tại 50 và 100 khác nhau.",
      ),
    ),
    worked: p(
      "At disposable income of 100, consumption is 80, so the average share is 0.8. Comparing 50 with 100 gives a marginal share of (80 − 50)/(100 − 50) = 0.6. If total income rises by 50 but households retain 40 after tax, consumption rises by 24, not 30.",
      "Tại thu nhập khả dụng 100, tiêu dùng là 80 nên tỷ lệ bình quân bằng 0,8. So từ 50 lên 100 cho tỷ lệ cận biên (80 − 50)/(100 − 50) = 0,6. Nếu tổng thu nhập tăng 50 nhưng hộ chỉ giữ 40 sau thuế, tiêu dùng tăng 24 chứ không phải 30.",
    ),
    practice: [
      p(
        "With the same slope of 0.6, confidence raises autonomous consumption from 20 to 25. Does this move the household along its old consumption line?",
        "Bỏ qua thay đổi độ dốc và giữ 0,6, niềm tin làm tiêu dùng tự định từ 20 lên 25. Hộ có chỉ di chuyển dọc đường tiêu dùng cũ không?",
      ),
      p(
        "No. Consumption is 5 higher at every given disposable income, a parallel upward shift of the line.",
        "Không. Ở mỗi mức thu nhập khả dụng, tiêu dùng đều cao hơn 5, nên đường dịch song song lên trên.",
      ),
    ],
    excerpt: "macro-expenditure",
  },
  "expenditure-textbook-planned-vs-recorded-v1": {
    sections: [
      [
        p(
          "The accounts record production even when firms do not sell it",
          "Kế toán ghi sản lượng ngay cả khi doanh nghiệp chưa bán được",
        ),
        p(
          "Actual expenditure and output are equal as an accounting identity. A newly produced unit left in inventory is counted as inventory investment. Planned expenditure, in contrast, adds intended household, firm, government and foreign purchases of domestic output. Firms can plan some inventory investment. The part that matters for short-run adjustment is the unexpected difference between recorded and planned inventory change, not any inventory increase whatsoever.",
          "Chi tiêu thực tế bằng sản lượng theo đồng nhất thức kế toán. Đơn vị hàng vừa làm nhưng còn trong kho được tính vào đầu tư tồn kho. Chi tiêu dự kiến lại cộng phần dự định mua sản phẩm trong nước của hộ, doanh nghiệp, chính phủ và nước ngoài. Doanh nghiệp có thể chủ động dự kiến tăng tồn kho. Thay đổi gây điều chỉnh ngắn hạn là phần tồn kho thực tế lệch khỏi kế hoạch, không phải mọi trường hợp kho tăng.",
        ),
      ],
      [
        p(
          "The 45-degree line is a comparison, not a spending schedule",
          "Đường 45 độ là mốc so, không phải biểu chi tiêu",
        ),
        p(
          "Plot output on the horizontal axis and planned spending on the vertical axis using the same units. The 45-degree line denotes points where the vertical value equals output. The planned spending line comes from behavior and policy assumptions. Where it lies below the 45-degree line, output exceeds plans and firms tend to accumulate unwanted stock; above it, stock tends to run down faster than planned. The equilibrium is their intersection, where no unexpected inventory change remains.",
          "Đặt sản lượng trên trục ngang, chi tiêu dự kiến trên trục đứng và cùng đơn vị. Đường 45 độ gồm các điểm có giá trị trục đứng bằng sản lượng. Đường chi tiêu dự kiến được dựng từ hành vi và giả định chính sách. Khi nằm dưới đường 45 độ, sản lượng vượt dự định mua nên kho thường tăng ngoài ý muốn; khi nằm trên, kho thường giảm nhanh hơn dự kiến. Cân bằng là giao điểm không còn thay đổi tồn kho ngoài kế hoạch.",
        ),
      ],
      [
        p(
          "The model predicts a direction under fixed conditions",
          "Mô hình dự đoán hướng điều chỉnh dưới điều kiện cố định",
        ),
        p(
          "If the spending slope is between zero and one and firms adjust production in response to unmet sales or unintended inventories, the simple model points back toward the intersection. It does not say how quickly adjustment occurs or whether prices also move. At capacity, increased demand may affect prices more than output; lack of stock can instead ration sales. Use the model for a short-run quantity-adjustment comparison, not as a mechanical forecast for the whole economy.",
          "Nếu độ dốc chi tiêu nằm giữa 0 và 1 và doanh nghiệp điều chỉnh sản xuất khi không bán hết hoặc thiếu hàng, mô hình đơn giản cho hướng trở về giao điểm. Mô hình không cho biết điều chỉnh nhanh đến đâu hay giá có đổi không. Khi hết công suất, cầu tăng có thể đẩy giá hơn là tăng lượng; nếu thiếu hàng, giao dịch còn có thể bị giới hạn. Hãy dùng mô hình để so điều chỉnh lượng trong ngắn hạn, không coi là dự báo máy móc cho cả nền kinh tế.",
        ),
      ],
    ],
    illustration: {
      kind: "plots",
      title: p(
        "The expenditure–output intersection",
        "Giao điểm của chi tiêu và sản lượng",
      ),
      panels: [
        panel(
          [
            p("Actual output", "Sản lượng thực hiện"),
            p("Planned spending or output", "Chi tiêu dự kiến hoặc sản lượng"),
          ],
          {
            lines: [
              {
                points: [
                  [0, 0],
                  [100, 100],
                ],
                tone: 0,
                dashed: true,
              },
              {
                points: [
                  [0, 20],
                  [100, 80],
                ],
                tone: 1,
              },
            ],
            points: [
              { at: [50, 50], tone: 1 },
              { at: [75, 65], tone: 1 },
              { at: [75, 75], tone: 0 },
            ],
          },
          {
            xDomain: [0, 100],
            yDomain: [0, 100],
            legend: [
              p("45-degree reference", "Đường tham chiếu 45 độ"),
              p("Planned expenditure", "Chi tiêu dự kiến"),
            ],
          },
        ),
      ],
      caption: p(
        "Y = 50 is equilibrium. At Y = 75 the plotted gap is output 75 minus planned expenditure 65.",
        "Y = 50 là cân bằng. Tại Y = 75, độ chênh trên hình là sản lượng 75 trừ chi tiêu dự kiến 65.",
      ),
    },
    worked: p(
      "Suppose planned spending is 20 + 0.6Y. At output of 75, buyers plan to spend 65; unwanted inventories increase by 10. Actual expenditure still equals 75 because the accounts include that stock change. At Y = 50, planned spending and output are equal.",
      "Giả sử chi tiêu dự kiến là 20 + 0,6Y. Khi sản lượng bằng 75, dự định chi là 65 nên tồn kho ngoài ý muốn tăng 10. Chi tiêu thực tế vẫn bằng 75 vì kế toán có tính phần tăng kho đó. Tại Y = 50, chi tiêu dự kiến bằng sản lượng.",
    ),
    practice: [
      p(
        "With the same schedule, what signal do firms see at output 25?",
        "Với cùng biểu, doanh nghiệp nhận tín hiệu gì khi sản lượng bằng 25?",
      ),
      p(
        "Plans equal 35, ten above production. Stock runs down by 10 more than planned if demand can be met, providing a reason to raise output.",
        "Dự định chi bằng 35, cao hơn sản lượng 10. Nếu còn hàng để đáp ứng cầu, tồn kho giảm ngoài kế hoạch 10 và tạo lý do tăng sản xuất.",
      ),
    ],
    excerpt: "macro-expenditure",
  },
  "expenditure-textbook-spending-rounds-and-thrift-v1": {
    sections: [
      [
        p(
          "Why successive spending rounds shrink",
          "Vì sao các vòng chi tiêu nhỏ dần?",
        ),
        p(
          "At fixed prices with spare capacity, new purchases of domestic output become income. If recipients spend fraction b on domestic output, the next round is b times the previous one. For zero to less than one, the increments shrink. Their sum is the initial spending change times 1/(1 − b). Here b is the marginal domestic spending response to output, not automatically a household's propensity out of disposable income: taxes and imported purchases can reduce it.",
          "Khi giá cố định và còn công suất, mua thêm sản phẩm trong nước tạo thu nhập. Nếu người nhận dùng tỷ lệ b để mua sản phẩm trong nước, vòng kế tiếp bằng b lần vòng trước. Khi b từ 0 đến dưới 1, phần tăng từng vòng nhỏ dần. Tổng bằng khoản chi ban đầu nhân 1/(1 − b). Ở đây b là phản ứng chi vào sản phẩm trong nước khi sản lượng tăng, không tự động bằng khuynh hướng tiêu dùng từ thu nhập khả dụng: thuế và mua hàng nhập có thể làm nó nhỏ đi.",
        ),
      ],
      [
        p(
          "Why planned thrift can lower income first",
          "Vì sao muốn tiết kiệm nhiều hơn có thể làm thu nhập giảm trước?",
        ),
        p(
          "One household can normally save more by consuming less at a given income. If many households cut spending simultaneously, firms face weaker sales and reduce production in the fixed-price model. The resulting income decline can offset their intention to save more. In the simple closed economy with no government and fixed planned investment, equilibrium saving equals planned investment, so the total saving outcome is unchanged despite a higher desired saving at each initial income. This is a conditional comparison, not an argument that saving is always harmful.",
          "Một hộ thường có thể tiết kiệm thêm bằng cách chi ít đi khi thu nhập giữ nguyên. Nếu nhiều hộ cùng cắt chi, doanh nghiệp bán chậm và giảm sản lượng trong mô hình giá cố định. Thu nhập giảm có thể bù lại ý định tiết kiệm thêm. Trong nền kinh tế đóng giản lược không chính phủ, với đầu tư dự kiến cố định, tiết kiệm cân bằng bằng đầu tư dự kiến; vì vậy tổng tiết kiệm thực hiện không đổi dù tại mỗi mức thu nhập ban đầu người dân muốn tiết kiệm nhiều hơn. Đây là phép so có điều kiện, không phải kết luận tiết kiệm luôn có hại.",
        ),
      ],
      [
        p(
          "What would change this prediction?",
          "Điều gì có thể làm dự đoán đổi?",
        ),
        p(
          "If interest rates fall and investment responds, if another sector increases demand, or if the economy is already at capacity, the outcome can differ. The fixed-price multiplier also assumes the slope does not change as output adjusts, and it does not predict the number of weeks each round takes. Ask whether the question concerns a private budget, a short-run macroeconomic adjustment, or long-run financing of investment. The mechanism is different in each case.",
          "Nếu lãi suất giảm làm đầu tư phản ứng, khu vực khác tăng cầu hoặc nền kinh tế đã hết công suất, kết quả có thể khác. Số nhân giá cố định cũng giả định độ dốc không đổi khi sản lượng điều chỉnh và không dự báo mỗi vòng mất mấy tuần. Hãy xem câu hỏi là ngân sách của một hộ, điều chỉnh vĩ mô ngắn hạn, hay tài trợ đầu tư dài hạn. Ba câu hỏi có cơ chế khác nhau.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Successive rounds of domestic spending",
        "Các vòng chi tiêu trong nước nối tiếp",
      ),
      p("Round", "Vòng"),
      [
        p("Additional spending", "Chi tiêu tăng thêm"),
        p("Cumulative addition", "Mức tăng cộng dồn"),
      ],
      [
        row(p("Initial", "Ban đầu"), n("20"), n("20")),
        row(n("1"), n("10"), n("30")),
        row(n("2"), n("5"), n("35")),
        row(n("3"), n("2.5"), n("37.5")),
        row(p("Limit", "Giới hạn"), n("0"), n("40")),
      ],
      p(
        "Each new round is half the previous one. The limit is a model result, not a calendar forecast.",
        "Mỗi vòng mới bằng một nửa vòng trước. Giới hạn là kết quả mô hình, không phải dự báo theo lịch.",
      ),
    ),
    worked: p(
      "If b = 0.5, an additional 20 of autonomous spending generates 10, then 5, then 2.5, and so on. The total is 40. A reduction of 20 under the same linear assumptions would change equilibrium output by −40. The table gives a way to check the sign and size before using the formula.",
      "Nếu b = 0,5, chi tiêu tự định tăng 20 kéo theo 10, rồi 5, rồi 2,5 và tiếp tục. Tổng là 40. Nếu chi giảm 20 dưới cùng giả định tuyến tính, sản lượng cân bằng đổi −40. Bảng giúp kiểm dấu và độ lớn trước khi dùng công thức.",
    ),
    practice: [
      p(
        "With the same initial injection, taxes and imports reduce b from 0.5 to 0.25. Does total output rise more or less than 40?",
        "Với cùng khoản chi ban đầu, thuế và nhập khẩu làm b từ 0,5 xuống 0,25. Sản lượng tăng nhiều hay ít hơn 40?",
      ),
      p(
        "Less: 20/(1 − 0.25) ≈ 26.67. The initial round is still 20; the later domestic rounds shrink faster.",
        "Ít hơn: 20/(1 − 0,25) ≈ 26,67. Vòng ban đầu vẫn 20; các vòng chi vào sản phẩm trong nước sau đó nhỏ đi nhanh hơn.",
      ),
    ],
    excerpt: "macro-expenditure",
  },
};
