import { comparison as table, n, p, row } from "./textbook-reading-depth-model";
import { panel } from "../lesson-figures/model";
import type { Extension } from "./inherited-depth-extensions";

export const macroAppliedDepth: Readonly<Record<string, Extension>> = {
  "measurement-prices": {
    title: p(
      "Select a price index by the population and products it covers",
      "Chọn chỉ số theo đối tượng và sản phẩm được đo",
    ),
    theory: p(
      "CPI reprices consumption purchased by the reference households. The GDP deflator relates nominal GDP to real domestic output on the same accounting basis. Imported final consumption may enter CPI, while domestic exports and investment goods contribute to the deflator. The two rates can differ even with perfect measurement because they answer different questions. To convert a nominal value intended to measure consumer purchasing power, do not substitute the GDP deflator without explaining that change of scope.",
      "CPI tính lại chi phí hàng tiêu dùng của các hộ tham chiếu. Chỉ số giảm phát GDP đối chiếu giá trị danh nghĩa với sản lượng thực trong nước theo cùng cơ sở kế toán. Hàng tiêu dùng nhập khẩu có thể vào CPI, còn hàng xuất khẩu và hàng đầu tư sản xuất trong nước góp vào chỉ số giảm phát. Hai tỷ lệ có thể khác dù đo lường hoàn hảo vì trả lời hai câu hỏi khác nhau. Khi quy đổi khoản tiền cần đo sức mua tiêu dùng, không tự thay CPI bằng chỉ số giảm phát nếu chưa giải thích phạm vi đã đổi.",
    ),
    contrast: p(
      "First compare which goods qualify; then calculate the growth rate from two observations of the same index. Reselecting a different basket to answer another question is legitimate, but blending the two series is not.",
      "Trước hết so nhóm hàng nào được tính, sau đó mới tính tốc độ từ hai quan sát của cùng một chỉ số. Đổi giỏ để trả lời câu hỏi khác có thể hợp lý, nhưng trộn hai chuỗi thì không.",
    ),
    figure: table(
      p("Which prices go into each measure?", "Giá nào đi vào từng thước đo?"),
      p("Price change", "Thay đổi giá"),
      [
        p("Consumer-price index", "Chỉ số giá tiêu dùng"),
        p("GDP deflator", "Chỉ số giảm phát GDP"),
      ],
      [
        row(
          p("Imported food bought by households", "Thực phẩm nhập khẩu hộ mua"),
          p("Directly if included", "Trực tiếp nếu thuộc giỏ"),
          p("Not directly", "Không trực tiếp"),
        ),
        row(
          p(
            "New locally produced machinery sold to firms",
            "Máy mới trong nước bán cho doanh nghiệp",
          ),
          p("Not household consumption", "Không phải tiêu dùng hộ"),
          p("Domestic investment output", "Sản phẩm đầu tư trong nước"),
        ),
        row(
          p("Domestically made exports", "Hàng xuất khẩu sản xuất trong nước"),
          p(
            "Only prices of household purchases enter",
            "Chỉ tính giá hàng hộ mua",
          ),
          p(
            "Included as domestic final production",
            "Tính là sản phẩm cuối cùng trong nước",
          ),
        ),
      ],
      p(
        "Assume each change is isolated and classification follows the transaction described.",
        "Giả định từng thay đổi xảy ra riêng và phân loại theo giao dịch đã nêu.",
      ),
    ),
    practice: [
      p(
        "If an index rises from 110 to 115.5, what is inflation over that interval?",
        "Nếu chỉ số từ 110 lên 115,5, lạm phát trong khoảng đó bằng bao nhiêu?",
      ),
      p(
        "It is 5.5/110 = 5%. The increase in index points is 5.5, not the inflation percentage.",
        "Lạm phát là 5,5/110 = 5%. Chỉ số tăng 5,5 điểm, không phải tăng 5,5%.",
      ),
    ],
    theoryMarker: p("## Original lesson notes", "## Nội dung gốc của buổi học"),
  },
  "expenditure-inventories": {
    title: p(
      "Separate desired inventory from the inventory surprise",
      "Tách tồn kho dự kiến khỏi phần thay đổi ngoài kế hoạch",
    ),
    theory: p(
      "A business may purposely build stock for seasonal sales. That planned inventory investment is part of planned expenditure. If actual sales are lower than the firm expected, inventories can rise by more than desired. The unexpected change is the adjustment signal; it does not disappear merely because recorded GDP and expenditure balance. Unexpected inventory movements are one source of information, alongside orders, sales and capacity constraints.",
      "Doanh nghiệp có thể chủ động tích hàng cho mùa bán cao điểm. Đầu tư tồn kho có kế hoạch thuộc chi tiêu dự kiến. Nếu doanh số thực thấp hơn dự kiến, kho có thể tăng quá mục tiêu. Phần thay đổi ngoài ý muốn mới là tín hiệu điều chỉnh; nó không biến mất chỉ vì GDP và chi tiêu ghi sổ bằng nhau. Biến động kho ngoài kế hoạch là một nguồn thông tin bên cạnh đơn hàng, doanh số và giới hạn công suất.",
    ),
    contrast: p(
      "When checking a report, compare actual sales against a relevant plan and actual stock against its target. Unexpected shortages or unwanted accumulation can both occur even if measured stock is still positive.",
      "Khi đọc báo cáo, hãy so doanh số thực với kế hoạch phù hợp và lượng tồn thực với tồn mục tiêu. Thiếu bất ngờ hay tích kho ngoài ý muốn đều có thể xảy ra dù số tồn đo được vẫn dương.",
    ),
    figure: table(
      p(
        "Same production, different inventory surprises",
        "Cùng sản lượng, khác bất ngờ về tồn kho",
      ),
      p("Case", "Trường hợp"),
      [
        p("Production", "Sản xuất"),
        p("Actual sales", "Bán thực tế"),
        p("Inventory surprise", "Tồn kho ngoài kế hoạch"),
      ],
      [
        row(
          p("Sales fall short", "Bán thấp hơn kế hoạch"),
          n("100"),
          n("88"),
          n("+8"),
        ),
        row(
          p("Sales meet plan", "Bán đúng kế hoạch"),
          n("100"),
          n("96"),
          n("0"),
        ),
        row(
          p("Sales exceed plan", "Bán vượt kế hoạch"),
          n("100"),
          n("99"),
          n("−3"),
        ),
      ],
      p(
        "The firm planned to add 4 to inventory in each case. Unexpected change equals production minus actual sales minus planned accumulation.",
        "Doanh nghiệp dự kiến tăng kho 4 ở cả ba trường hợp. Phần ngoài kế hoạch bằng sản xuất trừ bán thực tế và trừ phần tích kho dự kiến.",
      ),
    ),
    practice: [
      p(
        "Production is 100 and firms planned to add 4 to stock. They sell 98. Do inventories fall in absolute terms? What is the surprise?",
        "Sản xuất 100 và dự kiến tăng tồn 4. Doanh nghiệp bán 98. Kho có giảm tuyệt đối không? Bất ngờ là bao nhiêu?",
      ),
      p(
        "Actual stocks rise by 2, but rise by 2 less than planned, giving a −2 inventory surprise. The absolute change and the surprise have different signs.",
        "Kho thực tế tăng 2 nhưng thấp hơn kế hoạch 2, nên phần ngoài kế hoạch là −2. Mức đổi tuyệt đối và phần ngoài kế hoạch có dấu khác nhau.",
      ),
    ],
  },
  "fiscal-target": {
    title: p(
      "Treat the output target as a conditional calculation",
      "Xem mục tiêu sản lượng là phép tính có điều kiện",
    ),
    theory: p(
      "In a fixed-price model with E = A + bY, equilibrium output is A/(1 − b). For a target output increase, reverse the formula to find the autonomous change required at the assumed slope. The result describes the instrument under a stable baseline. A change in purchases enters A directly; a transfer enters A only through the part recipients spend domestically. The same stated target may require different budget amounts.",
      "Trong mô hình giá cố định với E = A + bY, sản lượng cân bằng bằng A/(1 − b). Nếu biết sản lượng cần tăng, đảo công thức để tìm thay đổi chi tự định cần thiết tại độ dốc giả định. Kết quả mô tả công cụ dưới mốc ổn định. Chi mua đi thẳng vào A; chuyển giao chỉ vào A qua phần người nhận chi cho sản phẩm trong nước. Cùng mục tiêu có thể cần số tiền ngân sách khác nhau.",
    ),
    contrast: p(
      "The estimate depends on output capacity, the instrument, and whether prices, imports and interest rates adjust. A large calculated change can move the economy beyond the range that justified a constant slope. Report a sensitivity range and avoid presenting one classroom number as a recommendation.",
      "Ước lượng phụ thuộc công suất, công cụ và việc giá, nhập khẩu, lãi suất có điều chỉnh không. Khoản chi lớn tính ra có thể đưa nền kinh tế vượt phạm vi đủ cơ sở giả định độ dốc không đổi. Nên báo độ nhạy theo vài giả định và không dùng một con số minh họa làm khuyến nghị.",
    ),
    figure: table(
      p(
        "One output target under two assumptions",
        "Một mục tiêu sản lượng dưới hai giả định",
      ),
      p("Domestic spending slope", "Độ dốc chi tiêu trong nước"),
      [
        p("Multiplier", "Số nhân"),
        p(
          "Autonomous spending needed for +60 output",
          "Chi tự định cần để sản lượng tăng 60",
        ),
      ],
      [row(n("0.4"), n("≈1.67"), n("36")), row(n("0.6"), n("2.50"), n("24"))],
      p(
        "Both comparisons assume fixed prices, unchanged slopes, and capacity to raise output.",
        "Cả hai phép so giả định giá cố định, độ dốc không đổi và đủ công suất tăng sản lượng.",
      ),
    ),
    practice: [
      p(
        "If a transfer generates only 0.6 of each unit in first-round domestic spending, what transfer would produce the 24-unit autonomous increase?",
        "Nếu chuyển giao mỗi đơn vị chỉ tạo 0,6 chi tiêu trong nước ở vòng đầu, cần chuyển bao nhiêu để chi tự định tăng 24?",
      ),
      p(
        "40, because 0.6 × 40 = 24. This holds the assumed first-round behavior and multiplier fixed.",
        "40, vì 0,6 × 40 = 24. Kết quả giữ nguyên hành vi vòng đầu và số nhân giả định.",
      ),
    ],
  },
  "islm-joint": {
    title: p(
      "Verify an equilibrium against both equations",
      "Kiểm tra nghiệm cân bằng bằng cả hai phương trình",
    ),
    theory: p(
      "Each curve specifies a set of ordered pairs. A pair could make planned spending equal output but still leave excess money demand; another could clear the money market with unwanted inventories. Solve simultaneously and substitute back into both equations. Compare equilibria only after holding baseline assumptions constant. If one specification fixes the policy rate while another fixes real balances, the equations and the interpretation differ.",
      "Mỗi đường xác định một tập cặp có thứ tự. Một cặp có thể làm chi tiêu dự kiến bằng sản lượng nhưng cầu tiền vẫn vượt cung; cặp khác có thể cân bằng tiền tệ trong khi tồn kho tăng ngoài ý muốn. Hãy giải đồng thời và thay lại cả hai phương trình. Khi so các cân bằng, giữ giả định mốc nhất quán. Nếu một dạng giữ lãi suất còn dạng kia giữ số dư tiền thực, phương trình và cách diễn giải không giống nhau.",
    ),
    contrast: p(
      "Distinguish gaps at a proposed point from changes after a curve moves. Mark the axes in the stated units and read price as an assumption, not as a coordinate or a prediction.",
      "Tách sai lệch tại một điểm đề xuất khỏi thay đổi sau khi một đường dịch. Ghi đúng đơn vị trục và đọc mức giá như giả định, không phải tọa độ hay kết quả dự báo.",
    ),
    figure: {
      kind: "plots",
      title: p(
        "One point satisfies both markets",
        "Một điểm thỏa cả hai thị trường",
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
                points: [
                  [20, 12],
                  [140, 0],
                ],
              },
              {
                tone: 1,
                points: [
                  [20, 2],
                  [140, 8],
                ],
              },
            ],
            points: [{ tone: 2, at: [260 / 3, 16 / 3] }],
          },
          {
            xDomain: [20, 140],
            yDomain: [0, 12],
            legend: [
              p("IS: r = 14 − 0.1Y", "IS: r = 14 − 0,1Y"),
              p("LM: r = 1 + 0.05Y", "LM: r = 1 + 0,05Y"),
            ],
          },
        ),
      ],
      caption: p(
        "The intersection solves both equations: Y ≈ 86.7 and r ≈ 5.33%.",
        "Giao điểm giải đồng thời hai phương trình: Y ≈ 86,7 và r ≈ 5,33%.",
      ),
    },
    practice: [
      p(
        "At Y = 100, IS gives r = 4 and LM gives r = 6. Can the pair (100, 4) be a joint equilibrium?",
        "Tại Y = 100, IS cho r = 4 và LM cho r = 6. Cặp (100; 4) có là cân bằng đồng thời không?",
      ),
      p(
        "No. It satisfies IS but does not satisfy the LM equation at that output.",
        "Không. Cặp đó thỏa IS nhưng không thỏa phương trình LM tại sản lượng ấy.",
      ),
    ],
  },
};
