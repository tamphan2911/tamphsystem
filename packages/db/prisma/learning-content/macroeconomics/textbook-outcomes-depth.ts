import {
  comparison,
  n,
  p,
  row,
  type ReadingDepth,
} from "./textbook-reading-depth-model";
import { panel } from "../lesson-figures/model";

export const macroOutcomeReadings: Readonly<Record<string, ReadingDepth>> = {
  "inflation-textbook-unemployment-mechanisms-v1": {
    sections: [
      [
        p(
          "Why different unemployment mechanisms can coexist",
          "Vì sao nhiều cơ chế thất nghiệp có thể cùng tồn tại?",
        ),
        p(
          "Frictional unemployment reflects time spent matching workers and vacancies. Structural unemployment reflects a persistent mismatch in skills, location, institutions or the composition of jobs, not simply a lack of information about vacancies. Cyclical unemployment is the part associated with economy-wide demand shortfalls relative to sustainable activity. These are analytical categories, not three status fields recorded directly in a survey. One worker's experience may involve several mechanisms.",
          "Thất nghiệp ma sát phản ánh thời gian cần để người lao động và vị trí tuyển dụng tìm được nhau. Thất nghiệp cơ cấu do kỹ năng, địa điểm, thể chế hay cơ cấu công việc không còn phù hợp lâu dài, không chỉ vì thiếu thông tin tuyển dụng. Thất nghiệp chu kỳ gắn với thiếu hụt cầu trên toàn nền kinh tế so với mức hoạt động bền vững. Đây là nhóm dùng để phân tích, không phải ba mục trạng thái được ghi trực tiếp trong khảo sát. Một người có thể gặp nhiều cơ chế cùng lúc.",
        ),
      ],
      [
        p("The sustainable benchmark is not zero", "Mốc bền vững không phải 0"),
        p(
          "At a sustainable level of activity, workers still change employers and some skills or locations do not match vacancies. The natural-rate benchmark typically includes frictional and structural components. It is not directly observed and can change as labor institutions, search technology, or demographics change. A high unemployment rate does not alone reveal how much of it is cyclical; compare output, vacancies, duration, and patterns across groups.",
          "Khi nền kinh tế hoạt động ở mức bền vững, người lao động vẫn đổi việc và một số kỹ năng hay địa điểm vẫn không khớp nhu cầu tuyển. Mốc thất nghiệp tự nhiên thường gồm phần ma sát và cơ cấu. Không quan sát trực tiếp được mốc này; nó có thể đổi theo thể chế, công nghệ tìm việc hay cơ cấu dân số. Một tỷ lệ thất nghiệp cao không cho biết phần chu kỳ là bao nhiêu; cần so sản lượng, tuyển dụng, thời gian thất nghiệp và khác biệt giữa các nhóm.",
        ),
      ],
      [
        p(
          "Use observations that could separate competing explanations",
          "Dùng dữ liệu có khả năng tách các cách giải thích",
        ),
        p(
          "Broad declines in vacancies, output and hours are consistent with weak demand. Persistent unfilled jobs alongside joblessness concentrated in a different skill or region suggest mismatch. A high rate of quick moves between jobs can indicate normal search friction. None of these observations proves a cause on its own; their timing and the combination matter. A useful policy diagnosis states which pattern would change the conclusion.",
          "Vị trí tuyển dụng, sản lượng và số giờ cùng giảm trên diện rộng phù hợp với cầu yếu. Vị trí khó tuyển kéo dài trong khi thất nghiệp tập trung ở nhóm kỹ năng hay địa bàn khác gợi ý không khớp cơ cấu. Nhiều người chuyển việc nhanh có thể phản ánh ma sát tìm việc thông thường. Riêng từng dấu hiệu không chứng minh nguyên nhân; cần xem trình tự và kết hợp dữ liệu. Chẩn đoán chính sách tốt phải nêu mẫu hình nào có thể làm đổi kết luận.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Evidence to compare across mechanisms",
        "Đối chiếu bằng chứng theo từng cơ chế",
      ),
      p("Mechanism", "Cơ chế"),
      [
        p("Common observation", "Dấu hiệu hay gặp"),
        p("Data worth checking", "Dữ liệu nên kiểm tra"),
      ],
      [
        row(
          p("Frictional", "Ma sát"),
          p("Brief search between jobs", "Tìm việc ngắn khi chuyển chỗ làm"),
          p(
            "Job-to-job flows and search duration",
            "Chuyển việc và thời gian tìm",
          ),
        ),
        row(
          p("Structural", "Cơ cấu"),
          p(
            "Open jobs and mismatched workers",
            "Còn vị trí tuyển nhưng người tìm không phù hợp",
          ),
          p(
            "Occupation, geography, qualification",
            "Nghề, địa bàn, điều kiện kỹ năng",
          ),
        ),
        row(
          p("Cyclical", "Chu kỳ"),
          p(
            "Broad weakening of hours and vacancies",
            "Giờ làm và tuyển dụng cùng giảm trên diện rộng",
          ),
          p(
            "Output, vacancies, and period of the shock",
            "Sản lượng, vị trí tuyển và thời điểm cú sốc",
          ),
        ),
      ],
      p(
        "These are indicators to investigate, not one-to-one labels for individuals.",
        "Đây là các dấu hiệu để kiểm tra, không phải nhãn gán một-một cho mỗi người.",
      ),
    ),
    worked: p(
      "Retail, construction and transport all reduce hours after spending weakens, and vacancies fall in the same months. That pattern fits a cyclical explanation. If some technical positions stay vacant after demand recovers while job seekers lack the required skills, a structural component is also plausible.",
      "Bán lẻ, xây dựng và vận tải cùng giảm giờ làm sau khi chi tiêu yếu đi, số vị trí tuyển cũng giảm cùng kỳ. Mẫu hình phù hợp với cơ chế chu kỳ. Nếu cầu hồi phục nhưng một số vị trí kỹ thuật vẫn khó tuyển và người tìm việc thiếu kỹ năng cần thiết, có thể còn một phần cơ cấu.",
    ),
    practice: [
      p(
        "What evidence could help distinguish a temporary search delay from persistent mismatch?",
        "Bằng chứng nào giúp phân biệt chậm tìm việc tạm thời với không phù hợp kéo dài?",
      ),
      p(
        "Compare search duration and flows into jobs, and see whether vacancies are suitable for the workers' skills and locations across periods.",
        "So thời gian tìm và số người chuyển sang có việc; xem các vị trí tuyển có phù hợp kỹ năng và địa bàn của người tìm qua nhiều kỳ không.",
      ),
    ],
  },
  "inflation-textbook-indexation-and-real-income-v1": {
    sections: [
      [
        p(
          "Purchasing power compares a nominal amount with prices",
          "Sức mua so khoản danh nghĩa với mức giá",
        ),
        p(
          "Nominal wages, benefits and debt payments are stated in money units. Real purchasing power asks how much of a reference basket that amount buys. With a price index scaled to 100 in the base period, real income in base purchasing power is nominal income divided by the index and multiplied by 100. For growth, divide the nominal growth factor by the price growth factor; nominal growth minus inflation is only an approximation.",
          "Lương, trợ cấp và khoản trả nợ danh nghĩa được ghi theo đơn vị tiền. Sức mua thực hỏi khoản đó mua được bao nhiêu phần của một giỏ tham chiếu. Nếu chỉ số giá ở kỳ gốc bằng 100, thu nhập thực theo sức mua kỳ gốc bằng thu nhập danh nghĩa chia chỉ số rồi nhân 100. Để tính tăng trưởng thực, chia hệ số tăng danh nghĩa cho hệ số tăng giá; lấy tăng danh nghĩa trừ lạm phát chỉ là xấp xỉ.",
        ),
      ],
      [
        p(
          "Indexation is a rule, not a guarantee about every household",
          "Chỉ số hóa là quy tắc, không bảo đảm cho từng hộ",
        ),
        p(
          "Indexation ties a payment or threshold to a specified index. A fully contemporaneous adjustment for that index keeps the real amount constant relative to the indexed basket. Annual updating with a lag allows purchasing power to fall between adjustments. A cap, floor or partial adjustment changes the result. A household spending more on rapidly rising items may still lose individual purchasing power even with full adjustment to the official basket.",
          "Chỉ số hóa gắn khoản trả hoặc ngưỡng với một chỉ số xác định. Điều chỉnh đủ và đúng thời điểm theo chỉ số đó giữ sức mua không đổi đối với giỏ dùng để tính. Cập nhật hằng năm có độ trễ khiến sức mua có thể giảm giữa hai lần cập nhật. Mức trần, mức sàn hay điều chỉnh một phần cũng làm đổi kết quả. Hộ chi nhiều cho nhóm hàng tăng giá nhanh vẫn có thể mất sức mua riêng dù đã điều chỉnh đủ theo giỏ chính thức.",
        ),
      ],
      [
        p(
          "Expected and unexpected inflation redistribute differently",
          "Lạm phát dự kiến và bất ngờ tác động phân phối khác nhau",
        ),
        p(
          "Contract parties can sometimes build anticipated inflation into nominal terms. Unexpected higher inflation reduces the real value of fixed nominal payments, potentially benefiting a fixed-rate borrower relative to the lender, other things equal. Floating-rate or indexed contracts may adjust. Whether a particular household gains depends on both sides of its balance sheet, the income adjustment rule, and the prices it actually pays.",
          "Các bên đôi khi đã tính lạm phát dự kiến vào điều khoản danh nghĩa. Lạm phát bất ngờ cao hơn làm giá trị thực của khoản trả danh nghĩa cố định giảm; nếu yếu tố khác giữ nguyên, người vay lãi cố định có thể được lợi tương đối so với bên cho vay. Khoản vay lãi thả nổi hay có chỉ số hóa có thể điều chỉnh. Một hộ được hay mất còn tùy cả tài sản và nợ, quy tắc điều chỉnh thu nhập và giá họ thực trả.",
        ),
      ],
    ],
    illustration: comparison(
      p(
        "Same inflation, different payment rules",
        "Cùng lạm phát, khác quy tắc trả tiền",
      ),
      p("Payment rule", "Quy tắc trả"),
      [
        p("Nominal payment", "Khoản danh nghĩa"),
        p("Real in base units", "Sức mua theo kỳ gốc"),
      ],
      [
        row(p("No adjustment", "Không điều chỉnh"), n("100"), n("≈92.59")),
        row(p("4% adjustment", "Điều chỉnh 4%"), n("104"), n("≈96.30")),
        row(p("8% adjustment", "Điều chỉnh 8%"), n("108"), n("100")),
      ],
      p(
        "The base payment is 100; the price index rises from 100 to 108.",
        "Khoản trả gốc là 100; chỉ số giá tăng từ 100 lên 108.",
      ),
    ),
    worked: p(
      "A benefit of 100 is adjusted by 4% while the relevant price index rises by 8%. In base purchasing power, the new payment is 104/1.08 ≈ 96.30. It increased in money but lost about 3.7% of its purchasing power.",
      "Trợ cấp 100 được tăng 4% trong khi chỉ số giá phù hợp tăng 8%. Theo sức mua kỳ gốc, khoản mới là 104/1,08 ≈ 96,30. Số tiền tăng nhưng sức mua giảm khoảng 3,7%.",
    ),
    practice: [
      p(
        "A benefit is fully adjusted to the national index. Does it keep the same purchasing power for a household whose own basket became more expensive than that index?",
        "Trợ cấp được tăng đủ theo chỉ số cả nước. Hộ có giỏ riêng tăng giá nhanh hơn chỉ số đó có giữ nguyên sức mua không?",
      ),
      p(
        "Not necessarily. The rule protects buying power against the national basket, not a household's different weights.",
        "Không nhất thiết. Quy tắc bảo vệ sức mua đối với giỏ cả nước, không phải giỏ có trọng số khác của hộ.",
      ),
    ],
  },
  "inflation-textbook-phillips-expectations-and-shocks-v1": {
    sections: [
      [
        p(
          "Interpret a short-run response conditional on fixed expectations",
          "Đọc phản ứng ngắn hạn khi giữ kỳ vọng cố định",
        ),
        p(
          "An expectations-augmented Phillips relation can write inflation as expected inflation minus a term for unemployment above its sustainable benchmark plus a supply shock. With expectations, the benchmark and the shock held fixed, higher unemployment is associated with lower inflation in the model. A demand change may move the economy along that curve. The vertical coordinate is an inflation rate, not the price level.",
          "Quan hệ Phillips có kỳ vọng có thể viết lạm phát bằng lạm phát kỳ vọng trừ phần phản ánh thất nghiệp vượt mức bền vững rồi cộng cú sốc cung. Giữ kỳ vọng, mức chuẩn và cú sốc cố định, thất nghiệp cao hơn đi với lạm phát thấp hơn trong mô hình. Cầu đổi có thể làm nền kinh tế di chuyển dọc đường. Trục đứng là tỷ lệ lạm phát, không phải mức giá.",
        ),
      ],
      [
        p(
          "A different inflation rate at the same unemployment is a shift",
          "Cùng thất nghiệp nhưng lạm phát khác là dịch chuyển",
        ),
        p(
          "An adverse input-cost shock can raise inflation at the same unemployment rate; a higher expected rate can do so through wage and price setting. Both can shift the plotted curve upward, but their timing and persistence differ. An improvement in supply conditions can shift it downward. Looking at two aggregate points cannot separate these channels by itself, especially when demand and expectations move together.",
          "Cú sốc chi phí đầu vào bất lợi có thể làm lạm phát cao hơn tại cùng tỷ lệ thất nghiệp; kỳ vọng tăng cũng có thể làm vậy qua định lương và giá. Cả hai làm đường dịch lên nhưng thời điểm và mức kéo dài có thể khác. Điều kiện cung tốt lên có thể làm đường dịch xuống. Chỉ nhìn hai điểm số liệu tổng hợp không tự tách được các kênh, nhất là khi cầu và kỳ vọng cùng biến động.",
        ),
      ],
      [
        p(
          "Why a short-run trade-off is not permanent",
          "Vì sao không có đánh đổi cố định mãi?",
        ),
        p(
          "If demand policy keeps unemployment below its sustainable benchmark, wage and price expectations may adapt, moving the short-run curve. An initially lower unemployment rate need not be maintainable at one permanently higher inflation rate. This model gives a conditional mechanism; it does not identify the benchmark precisely or tell how fast expectations adapt. The graph lets you change expected inflation while holding the slope and benchmark fixed.",
          "Nếu chính sách cầu giữ thất nghiệp dưới mốc bền vững, kỳ vọng lương và giá có thể điều chỉnh, làm đường ngắn hạn dịch. Tỷ lệ thất nghiệp giảm lúc đầu không nhất thiết duy trì được mãi bằng một mức lạm phát cao hơn cố định. Đây là cơ chế có điều kiện; mô hình không đo chính xác mốc bền vững hay tốc độ đổi kỳ vọng. Trong đồ thị có thể đổi kỳ vọng lạm phát trong khi giữ độ dốc và mốc không đổi.",
        ),
      ],
    ],
    illustration: {
      kind: "plots",
      title: p(
        "The Phillips curve moves when expected inflation rises",
        "Đường Phillips dịch khi kỳ vọng lạm phát tăng",
      ),
      panels: [
        panel(
          [
            p("Unemployment rate (%)", "Tỷ lệ thất nghiệp (%)"),
            p("Inflation rate (%)", "Tỷ lệ lạm phát (%)"),
          ],
          {
            lines: [
              {
                tone: 0,
                dashed: true,
                points: [
                  [2, 6],
                  [7, 1],
                ],
              },
              {
                tone: 1,
                points: [
                  [2, 8],
                  [7, 3],
                ],
              },
            ],
            points: [
              { tone: 0, at: [5, 3] },
              { tone: 1, at: [5, 5] },
            ],
          },
          {
            xDomain: [2, 7],
            yDomain: [0, 9],
            legend: [
              p("Expected inflation 3%", "Kỳ vọng lạm phát 3%"),
              p("Expected inflation 5%", "Kỳ vọng lạm phát 5%"),
            ],
          },
        ),
      ],
      caption: p(
        "At unemployment of 5%, observed inflation equals expected inflation in both examples because 5% is the benchmark and the cost shock is zero.",
        "Tại thất nghiệp 5%, lạm phát bằng kỳ vọng ở cả hai trường hợp vì 5% là mốc và cú sốc chi phí bằng 0.",
      ),
    },
    worked: p(
      "Suppose inflation equals expected inflation minus the difference between unemployment and 5%, with all rates in percentage points and no supply shock. At unemployment 5%, expected inflation rising from 3% to 5% raises predicted inflation by two points without a change in unemployment.",
      "Giả sử lạm phát bằng kỳ vọng trừ chênh lệch giữa thất nghiệp thực tế và 5%, với các tỷ lệ tính theo điểm phần trăm và không có cú sốc cung. Tại thất nghiệp 5%, kỳ vọng từ 3% lên 5% làm dự báo lạm phát tăng hai điểm mà thất nghiệp giữ nguyên.",
    ),
    practice: [
      p(
        "Could higher inflation and higher unemployment occur together without disproving the conditional downward slope?",
        "Lạm phát và thất nghiệp có thể cùng tăng mà không bác bỏ độ dốc âm có điều kiện không?",
      ),
      p(
        "Yes. A cost shock or expectations shift can lift the curve while unemployment rises. The downward slope was defined holding those influences fixed.",
        "Có. Cú sốc chi phí hoặc thay đổi kỳ vọng có thể đẩy cả đường lên khi thất nghiệp tăng. Độ dốc âm được xác định khi giữ các yếu tố đó không đổi.",
      ),
    ],
    excerpt: "macro-phillips",
    lab: "phillips",
  },
};
