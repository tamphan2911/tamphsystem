import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { panel } from "../lesson-figures/model";

export const macroIslmReadings: Readonly<Record<string, ReadingDepth>> = {
  "islm-textbook-interest-rates-and-investment-v1": {
    sections: [
      [
        p(
          "Investment and the real cost of financing",
          "Đầu tư và chi phí tài trợ thực",
        ),
        p(
          "Investment in this model is spending on new productive assets, structures or inventories, not buying an existing financial asset. Expected sales and productivity affect the benefits from new capital; interest affects the cost of paying now for benefits later. At a higher expected real interest rate, some projects no longer cover their opportunity cost. The simple investment schedule represents this change while holding expectations and financing conditions outside the rate fixed.",
          "Trong mô hình, đầu tư là chi cho tư liệu sản xuất mới, công trình hoặc tồn kho, không phải mua lại một tài sản tài chính có sẵn. Doanh số và năng suất kỳ vọng ảnh hưởng lợi ích của vốn mới; lãi suất ảnh hưởng chi phí bỏ tiền hôm nay để nhận lợi ích sau này. Lãi suất thực kỳ vọng cao hơn làm một số dự án không còn đủ bù chi phí cơ hội. Biểu đầu tư giản lược mô tả thay đổi đó khi kỳ vọng và các điều kiện tài trợ ngoài lãi suất giữ nguyên.",
        ),
      ],
      [
        p(
          "From the spending schedule to the IS curve",
          "Từ biểu chi tiêu đến đường IS",
        ),
        p(
          "At each interest rate, find the output for which planned expenditure equals production. A higher rate lowers planned investment at any given output under the standard assumption, so the expenditure schedule shifts down. The resulting equilibrium output is lower. Plot each interest rate against its equilibrium output to trace IS. This is a collection of goods-market equilibria, not one business's demand schedule and not a statement that the central bank fixes both coordinates.",
          "Tại mỗi mức lãi suất, tìm sản lượng làm chi tiêu dự kiến bằng sản xuất. Theo giả định chuẩn, lãi suất cao hơn làm đầu tư dự kiến giảm tại cùng sản lượng, nên đường chi tiêu dịch xuống. Sản lượng cân bằng vì thế thấp hơn. Nối mỗi mức lãi suất với sản lượng cân bằng tương ứng sẽ ra IS. Đây là tập hợp các cân bằng thị trường hàng hóa, không phải đường cầu của một doanh nghiệp hay kết luận ngân hàng trung ương ấn định được cả hai đại lượng.",
        ),
      ],
      [
        p(
          "Distinguish a movement along IS from a new IS",
          "Phân biệt di chuyển dọc IS và dịch chuyển IS",
        ),
        p(
          "Changing the interest rate at unchanged spending behavior moves along IS. Greater expected demand or government purchases increases spending at the same rate, shifting the curve right. If investment barely reacts to interest, a given rate change produces little movement in output. The diagram holds the price level fixed and gives no direct inflation prediction. In the interactive graph, vary the autonomous component and distinguish the resulting IS shift from a movement along the original line.",
          "Đổi lãi suất khi hành vi chi tiêu giữ nguyên tạo di chuyển dọc IS. Kỳ vọng cầu cao hơn hoặc chính phủ mua thêm làm chi tiêu tăng ngay tại lãi suất cũ, nên IS dịch phải. Nếu đầu tư ít nhạy lãi suất, đổi lãi suất có thể làm sản lượng đổi ít. Hình giữ mức giá cố định và không dự báo trực tiếp lạm phát. Trên đồ thị tương tác, đổi phần chi tự định và phân biệt IS dịch với di chuyển dọc đường cũ.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Build several points on one IS curve",
        "Dựng các điểm trên cùng một đường IS",
      ),
      p("Interest rate (percentage points)", "Lãi suất (điểm phần trăm)"),
      [
        p(
          "Autonomous spending after the rate effect",
          "Chi tự định sau tác động lãi suất",
        ),
        p(
          "Goods-market equilibrium output",
          "Sản lượng cân bằng thị trường hàng hóa",
        ),
      ],
      [
        row(n("2"), n("36"), n("90")),
        row(n("4"), n("32"), n("80")),
        row(n("6"), n("28"), n("70")),
      ],
      p(
        "Planned expenditure is 40 − 2r + 0.6Y. Each row solves this expenditure equal to Y.",
        "Chi tiêu dự kiến là 40 − 2r + 0,6Y. Mỗi dòng giải điều kiện chi tiêu đó bằng Y.",
      ),
    ),
    worked: p(
      "With planned expenditure 40 − 2r + 0.6Y, goods-market equilibrium gives Y = 100 − 5r. Raising r from 2 to 4 lowers equilibrium output from 90 to 80. Raising the autonomous term from 40 to 44 instead adds 10 to output at every given rate.",
      "Với chi tiêu dự kiến 40 − 2r + 0,6Y, cân bằng hàng hóa cho Y = 100 − 5r. Tăng r từ 2 lên 4 làm sản lượng cân bằng từ 90 xuống 80. Nếu thay vào đó tăng phần tự định từ 40 lên 44, sản lượng tại mỗi lãi suất cho trước tăng 10.",
    ),
    practice: [
      p(
        "At an unchanged interest rate, firms lower spending after a decline in expected future demand. How should this be drawn?",
        "Tại lãi suất không đổi, doanh nghiệp giảm đầu tư do dự báo cầu tương lai yếu. Nên biểu diễn ra sao?",
      ),
      p(
        "Shift IS left. Output consistent with planned spending is lower at the same rate. A rate movement along IS would hold that autonomous component fixed.",
        "Dịch IS sang trái. Sản lượng phù hợp với chi tiêu dự kiến thấp hơn ở lãi suất cũ. Di chuyển dọc IS do lãi suất sẽ giữ phần tự định đó không đổi.",
      ),
    ],
    excerpt: "macro-expenditure",
    lab: "goods-market-is",
  },
  "islm-textbook-model-assumptions-v1": {
    sections: [
      [
        p(
          "What each curve holds in equilibrium",
          "Mỗi đường thể hiện cân bằng nào?",
        ),
        p(
          "IS is the set of output and interest-rate pairs where planned real expenditure equals output. In the fixed-real-balances version, LM is the set where demand for real balances equals their supply. At higher income, more transactions can raise demand for balances. Holding real supply fixed, a higher rate reduces demand for holding money and restores balance. That is the reason LM slopes up under those assumptions; it is not true for every monetary operating rule.",
          "IS là tập hợp cặp sản lượng và lãi suất tại đó chi tiêu thực dự kiến bằng sản lượng. Trong phiên bản giữ cung tiền thực cố định, LM gồm các cặp tại đó cầu nắm giữ số dư thực bằng cung. Thu nhập cao làm nhiều giao dịch hơn nên có thể tăng cầu tiền. Khi cung thực giữ nguyên, lãi cao làm giảm nhu cầu giữ tiền và khôi phục cân bằng. Đó là lý do LM dốc lên dưới các giả định này, không phải quy luật của mọi cách điều hành tiền tệ.",
        ),
      ],
      [
        p(
          "Real money balances and the rate convention",
          "Số dư tiền thực và quy ước lãi suất",
        ),
        p(
          "Real balances are nominal balances divided by the price level, M/P. When P is fixed for the model comparison, an increase in M raises real supply. Money demand is commonly written in terms of the nominal opportunity cost of holding money, while investment responds to an expected real cost. A simple diagram with one interest rate implicitly fixes expected inflation or folds the conversion into its parameters. If expected inflation changes, do not move both relationships as though the rates were identical by definition.",
          "Số dư thực bằng số dư danh nghĩa chia mức giá, M/P. Khi giữ P cố định trong phép so mô hình, tăng M làm cung thực tăng. Cầu tiền thường dùng chi phí cơ hội danh nghĩa của việc giữ tiền, còn đầu tư phản ứng với chi phí thực kỳ vọng. Đồ thị đơn giản chỉ có một lãi suất ngầm giữ kỳ vọng lạm phát cố định hoặc đã đưa cách quy đổi vào tham số. Nếu kỳ vọng đổi, không được dịch hai quan hệ như thể hai lãi suất đồng nhất theo định nghĩa.",
        ),
      ],
      [
        p(
          "Choose a model suited to the question",
          "Chọn mô hình phù hợp câu hỏi",
        ),
        p(
          "A Keynesian cross can hold the rate as given and ask about quantity adjustment. IS–LM solves output and interest jointly under a monetary assumption, holding the price level fixed. AD–AS is needed when the question asks for a price-level response within that framework. A point on IS need not belong to LM; only their intersection satisfies both equations at once. Mark which variable is an input and which is an output of the selected model.",
          "Mô hình đường 45 độ có thể giữ lãi suất cho trước để hỏi điều chỉnh lượng. IS–LM giải đồng thời sản lượng và lãi suất dưới một giả định tiền tệ, giữ mức giá cố định. Nếu câu hỏi cần phản ứng mức giá trong khung này phải dùng AD–AS. Một điểm thuộc IS chưa chắc thuộc LM; chỉ giao điểm mới thỏa cả hai phương trình. Hãy ghi rõ biến nào đưa vào và biến nào do mô hình xác định.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Three models answer different short-run questions",
        "Ba mô hình trả lời các câu hỏi ngắn hạn khác nhau",
      ),
      p("Model", "Mô hình"),
      [
        p("Main outcomes in the diagram", "Kết quả chính trên đồ thị"),
        p("Important conditions", "Điều kiện quan trọng"),
      ],
      [
        row(
          p("Expenditure–output", "Chi tiêu–sản lượng"),
          p("Output", "Sản lượng"),
          p(
            "Prices and interest rate taken as given.",
            "Giá và lãi suất cho trước.",
          ),
        ),
        row(
          p("IS–LM", "IS–LM"),
          p("Output and interest rate", "Sản lượng và lãi suất"),
          p(
            "Prices fixed; specify the monetary rule.",
            "Giữ giá cố định và nêu quy tắc tiền tệ.",
          ),
        ),
        row(
          p("AD–AS", "AD–AS"),
          p("Output and price level", "Sản lượng và mức giá"),
          p(
            "Specify short-run supply and aggregate demand shifts.",
            "Nêu tổng cung ngắn hạn và yếu tố làm tổng cầu dịch.",
          ),
        ),
      ],
      p(
        "The price level is not an outcome of the fixed-price IS–LM comparison.",
        "Mức giá không phải kết quả của phép so IS–LM giữ giá cố định.",
      ),
    ),
    worked: p(
      "Let IS be Y = 100 − 5r, with r in percentage points, and LM be r = 0.1Y. At Y = 60 the IS rate is 8, whereas the LM rate is 6. Only Y ≈ 66.7 and r ≈ 6.7 satisfy both. The disagreement at Y = 60 shows why a point from one curve alone is insufficient.",
      "Cho IS là Y = 100 − 5r với r tính theo điểm phần trăm, và LM là r = 0,1Y. Tại Y = 60, lãi suất trên IS là 8, còn trên LM là 6. Chỉ Y ≈ 66,7 và r ≈ 6,7 cùng thỏa hai điều kiện. Chênh lệch tại Y = 60 cho thấy lấy một điểm của một đường chưa đủ.",
    ),
    practice: [
      p(
        "Using a fixed-price IS–LM comparison, a fiscal measure raises output and interest. Can you infer how much the price level rose?",
        "Trong phép so IS–LM giá cố định, tài khóa làm sản lượng và lãi suất tăng. Có suy ra mức giá tăng bao nhiêu không?",
      ),
      p(
        "No. Prices were specified, not solved. Use a framework with a supply relation and price adjustment for that question.",
        "Không. Giá được cho trước chứ không phải nghiệm. Cần mô hình có quan hệ cung và cơ chế điều chỉnh giá để trả lời.",
      ),
    ],
  },
  "islm-textbook-monetary-assumptions-and-crowding-v1": {
    sections: [
      [
        p(
          "Crowding out is relative to a counterfactual",
          "Lấn át được đo so với một phương án đối chiếu",
        ),
        p(
          "A rise in purchases shifts the goods-market equilibrium toward higher output at the old interest rate. With fixed real balances and an upward-sloping LM, higher income increases money demand and the rate rises. Higher borrowing costs then reduce rate-sensitive private spending relative to what would occur at the old rate. Crowding out does not mean output necessarily declines: it means part of the initial stimulus is offset under the stated monetary condition.",
          "Chi mua chính phủ tăng làm cân bằng hàng hóa nghiêng về sản lượng cao hơn tại lãi suất cũ. Nếu cung tiền thực cố định và LM dốc lên, thu nhập tăng làm cầu tiền tăng và lãi suất tăng. Chi phí vay cao hơn làm khoản chi tư nhân nhạy với lãi giảm so với phương án giữ lãi cũ. Lấn át không nhất thiết làm sản lượng giảm: một phần kích thích ban đầu bị bù trừ dưới điều kiện tiền tệ đã nêu.",
        ),
      ],
      [
        p(
          "An unchanged rate is a distinct policy assumption",
          "Giữ lãi suất là một giả định chính sách khác",
        ),
        p(
          "If the central bank holds the interest rate fixed and meets the resulting demand for balances, there is no interest-rate offset in the simple graph. More money supplied is then the adjustment consistent with the target, not a second independent assumption of fixed money. A rate rule that tightens in response to activity can offset more; a real central bank may also respond to forecasts of inflation not modeled in fixed-price IS–LM.",
          "Nếu ngân hàng trung ương giữ lãi suất và đáp ứng nhu cầu nắm giữ tiền phát sinh, trên hình giản lược không có phần bù trừ qua lãi suất. Cung thêm tiền khi đó là điều chỉnh để giữ mục tiêu, không phải một giả định độc lập rằng lượng tiền cố định. Quy tắc tăng lãi khi hoạt động nóng lên có thể bù trừ nhiều hơn; ngân hàng trung ương thật còn có thể phản ứng với dự báo lạm phát mà IS–LM giá cố định không mô tả.",
        ),
      ],
      [
        p(
          "What the comparison cannot establish",
          "Phép so chưa xác định được điều gì?",
        ),
        p(
          "Compare the same fiscal impulse from the same baseline under different monetary rules. A difference in observed output after two historical policies does not isolate this mechanism: costs, expectations and foreign demand may also have moved. Even a valid fixed-price comparison does not assess inflation or long-run welfare. Report the sign of the offset and the assumptions rather than presenting one multiplier as a universal constant.",
          "So cùng một kích thích tài khóa từ cùng mốc ban đầu dưới các quy tắc tiền tệ khác nhau. Chênh lệch sản lượng sau hai chính sách trong thực tế chưa tách được cơ chế này vì chi phí, kỳ vọng và cầu nước ngoài cũng có thể đổi. Phép so giá cố định dù phù hợp vẫn không đánh giá lạm phát hay phúc lợi dài hạn. Hãy báo chiều tác động bù và giả định, không coi một số nhân là hằng số chung.",
        ),
      ],
    ],
    illustration: {
      kind: "plots",
      title: p(
        "The same fiscal expansion under two monetary rules",
        "Cùng mở rộng tài khóa dưới hai quy tắc tiền tệ",
      ),
      panels: [
        panel(
          [
            p("Real output", "Sản lượng thực"),
            p("Interest rate (%)", "Lãi suất (%)"),
          ],
          {
            lines: [
              {
                tone: 0,
                dashed: true,
                points: [
                  [40, 12],
                  [100, 0],
                ],
              },
              {
                tone: 0,
                points: [
                  [40, 15],
                  [110, 1],
                ],
              },
              {
                tone: 1,
                points: [
                  [40, 4],
                  [110, 11],
                ],
              },
            ],
            points: [
              { tone: 2, at: [200 / 3, 20 / 3] },
              { tone: 2, at: [230 / 3, 23 / 3] },
            ],
          },
          {
            xDomain: [40, 110],
            yDomain: [0, 16],
            legend: [
              p("IS before and after", "IS trước và sau"),
              p("Fixed-balances LM", "LM giữ cung tiền thực"),
            ],
          },
          p("Fixed real balances", "Cung tiền thực cố định"),
        ),
        panel(
          [
            p("Real output", "Sản lượng thực"),
            p("Interest rate (%)", "Lãi suất (%)"),
          ],
          {
            lines: [
              {
                tone: 0,
                dashed: true,
                points: [
                  [40, 12],
                  [100, 0],
                ],
              },
              {
                tone: 0,
                points: [
                  [40, 15],
                  [110, 1],
                ],
              },
              {
                tone: 1,
                points: [
                  [40, 20 / 3],
                  [110, 20 / 3],
                ],
              },
            ],
            points: [
              { tone: 2, at: [200 / 3, 20 / 3] },
              { tone: 2, at: [245 / 3, 20 / 3] },
            ],
          },
          {
            xDomain: [40, 110],
            yDomain: [0, 16],
            legend: [
              p("IS before and after", "IS trước và sau"),
              p("Fixed policy rate", "Giữ lãi suất chính sách"),
            ],
          },
          p("Fixed interest rate", "Lãi suất cố định"),
        ),
      ],
      caption: p(
        "The output increase is about 10 with fixed balances versus 15 under the fixed-rate comparison. Both start at the same intersection.",
        "Sản lượng tăng khoảng 10 khi giữ cung tiền thực, so với 15 khi giữ lãi suất. Hai trường hợp xuất phát từ cùng giao điểm.",
      ),
    },
    worked: p(
      "Start with Y = 100 − 5r and r = 0.1Y. A fiscal change raises the IS intercept to 115. With fixed balances, output increases from about 66.7 to 76.7 and the rate rises by one percentage point. With the original rate fixed, output instead rises by 15 because the rate does not offset any spending.",
      "Ban đầu Y = 100 − 5r và r = 0,1Y. Tài khóa làm hệ số chặn IS lên 115. Khi cung tiền thực cố định, sản lượng tăng từ khoảng 66,7 lên 76,7 và lãi suất tăng một điểm phần trăm. Nếu giữ lãi suất ban đầu, sản lượng tăng 15 vì lãi suất không bù bớt phần chi tăng.",
    ),
    practice: [
      p(
        "If private investment did not respond to the interest rate over this range, would the same upward LM necessarily crowd out investment through rates?",
        "Nếu đầu tư tư nhân không phản ứng với lãi suất trong khoảng đang xét, LM dốc lên còn nhất thiết lấn át đầu tư qua lãi suất không?",
      ),
      p(
        "No. Rates could rise, but this specific offset requires spending to be rate-sensitive. Other channels would need separate modeling.",
        "Không. Lãi suất vẫn có thể tăng nhưng cơ chế bù này cần đầu tư nhạy lãi suất. Kênh khác phải được mô hình hóa riêng.",
      ),
    ],
  },
};
