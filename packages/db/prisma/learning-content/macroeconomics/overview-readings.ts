import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  readingBody,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

type OverviewReading = {
  title: Bilingual;
  concept: Bilingual;
  method: Bilingual;
  limits: Bilingual;
  source: Bilingual;
  worked: Bilingual;
  variation: Bilingual;
  practice: ReadingPractice;
  explanation: Bilingual;
};

const book = "https://openstax.org/books/principles-macroeconomics-3e/pages/";

export const overviewReadings = {
  indicators: {
    title: [
      "Real GDP, inflation, and unemployment",
      "GDP thực, lạm phát và thất nghiệp",
    ],
    concept: [
      "Macroeconomics studies the economy as a whole. Three indicators answer different questions: how much the economy produces, how prices change, and how much of the labor force is looking for work. All three can change in the same period; none is a substitute for another.",
      "Kinh tế vĩ mô nghiên cứu nền kinh tế ở cấp độ tổng thể. Ba chỉ tiêu dưới đây trả lời ba câu hỏi khác nhau: nền kinh tế sản xuất được bao nhiêu, mặt bằng giá thay đổi thế nào và bao nhiêu người trong lực lượng lao động chưa tìm được việc. Cả ba có thể cùng thay đổi trong một kỳ, nhưng không thể dùng chỉ tiêu này để thay cho chỉ tiêu khác.",
    ],
    method: [
      "1. **Production: nominal and real GDP.** Gross domestic product (GDP) measures the value of final goods and services produced within an economy in a period. Nominal GDP values that production at the prices of the period. Real GDP removes the effect of changing prices. In the fixed-base approach used here, both periods' quantities are valued at the same set of base-year prices. The percentage change in real GDP measures output growth.\n\n2. **Prices: the price level and inflation.** A price index summarizes a set of prices. Its value is the price level on that index scale. Inflation is the percentage change in the index from the previous period, not the index value itself. Use the previous value as the denominator.\n\n3. **Jobs: employment and unemployment.** The labor force includes people who have jobs and people without jobs who are available and actively seeking work, using the simplified definition in this lesson. The unemployment rate is the number unemployed divided by the labor force, multiplied by 100. Employment can rise without reducing unemployment: first check whether the labor force grew enough to leave more people looking for work, and then compare the shares.",
      "1. **Sản lượng: GDP danh nghĩa và GDP thực.** Tổng sản phẩm trong nước (GDP) đo giá trị hàng hóa và dịch vụ cuối cùng được sản xuất trong phạm vi nền kinh tế trong một kỳ. GDP danh nghĩa tính theo giá của chính kỳ đó. GDP thực loại trừ ảnh hưởng của biến động giá. Với cách tính theo năm gốc dùng trong bài này, ta lấy sản lượng của từng kỳ nhân với cùng một bộ giá của năm gốc. Tốc độ tăng sản lượng được tính bằng phần trăm thay đổi của GDP thực.\n\n2. **Giá cả: mức giá chung và lạm phát.** Chỉ số giá tổng hợp giá của một nhóm hàng hóa và dịch vụ. Giá trị của chỉ số phản ánh mức giá chung theo thang đo đã chọn. Tỷ lệ lạm phát là phần trăm thay đổi của chỉ số so với kỳ trước, không phải giá trị của chỉ số. Khi tính, lấy giá trị kỳ trước làm mẫu số.\n\n3. **Việc làm: có việc và thất nghiệp.** Theo cách phân loại đơn giản dùng trong bài này, lực lượng lao động gồm người có việc và người chưa có việc, sẵn sàng làm việc và đang chủ động tìm việc. Tỷ lệ thất nghiệp bằng số người thất nghiệp chia cho lực lượng lao động, rồi nhân với 100. Số người có việc có thể tăng mà thất nghiệp không giảm: hãy xem lực lượng lao động có tăng đến mức còn nhiều người tìm việc hơn không, rồi so sánh tỷ lệ giữa hai kỳ.",
    ],
    limits: [
      "An increase in a price index does not mean each price rose. Likewise, changes in real GDP and unemployment can be compared, but those figures alone do not establish why unemployment changed. Use labor-force and employment counts to explain the arithmetic before making a claim about causes such as productivity or hiring.",
      "Chỉ số giá tăng không có nghĩa là mọi mặt hàng đều tăng giá. Ta có thể đối chiếu biến động của GDP thực và tỷ lệ thất nghiệp, nhưng hai chỉ tiêu đó không đủ để xác định nguyên nhân thất nghiệp thay đổi. Hãy dùng số người có việc và quy mô lực lượng lao động để giải thích chênh lệch trước khi xét thêm các nguyên nhân như năng suất hay nhu cầu tuyển dụng.",
    ],
    source: [
      `OpenStax, *Principles of Macroeconomics 3e*: compare current-price and constant-price measures in §6.2 ([Source](${book}6-2-adjusting-nominal-values-to-real-values)); check who belongs in the labor-force denominator in §8.1 ([Source](${book}8-1-how-economists-define-and-compute-unemployment-rate)); see how to calculate inflation from a price index in §9.1 ([Source](${book}9-1-tracking-inflation)).`,
      `OpenStax, *Principles of Macroeconomics 3e* (tiếng Anh): đối chiếu cách tính GDP theo giá hiện hành và giá cố định ở mục 6.2 ([Source](${book}6-2-adjusting-nominal-values-to-real-values)); xem những ai được tính vào lực lượng lao động ở mục 8.1 ([Source](${book}8-1-how-economists-define-and-compute-unemployment-rate)); đọc cách tính tỷ lệ lạm phát từ chỉ số giá ở mục 9.1 ([Source](${book}9-1-tracking-inflation)).`,
    ],
    worked: [
      "The table shows two years in the same hypothetical economy.\n\n| Indicator | Year A | Year B |\n| --- | ---: | ---: |\n| Real GDP (billion currency units at base-year prices) | 1,000 | 1,030 |\n| Price index | 100 | 107 |\n| Employed (thousand people) | 95 | 96 |\n| Unemployed (thousand people) | 5 | 6 |\n\n- **Output growth:** (1,030 − 1,000) ÷ 1,000 × 100 = **3%**.\n- **Inflation:** (107 − 100) ÷ 100 × 100 = **7%**.\n- **Unemployment:** 5 ÷ (95 + 5) = **5.00%** in A; 6 ÷ (96 + 6) ≈ **5.88%** in B. That is a rise of about 0.88 percentage points.\n\nThese results are compatible. There are 1,000 more people in work, but the labor force grew by 2,000. The other 1,000 show up in the difference between the two unemployment counts. That explains how the rate rose even as employment and real GDP increased. It does not show that rising prices caused unemployment.",
      "Bảng dưới đây mô tả hai năm của cùng một nền kinh tế giả định.\n\n| Chỉ tiêu | Năm A | Năm B |\n| --- | ---: | ---: |\n| GDP thực (tỷ đơn vị tiền tệ, theo giá năm gốc) | 1.000 | 1.030 |\n| Chỉ số giá | 100 | 107 |\n| Số người có việc (nghìn người) | 95 | 96 |\n| Số người thất nghiệp (nghìn người) | 5 | 6 |\n\n- **Tăng trưởng sản lượng:** (1.030 − 1.000) ÷ 1.000 × 100 = **3%**.\n- **Lạm phát:** (107 − 100) ÷ 100 × 100 = **7%**.\n- **Thất nghiệp:** 5 ÷ (95 + 5) = **5,00%** ở năm A; 6 ÷ (96 + 6) ≈ **5,88%** ở năm B. Tỷ lệ này tăng khoảng 0,88 điểm phần trăm.\n\nCác kết quả này không mâu thuẫn. Số người có việc tăng 1.000, nhưng lực lượng lao động tăng 2.000 người. Phần chênh lệch 1.000 người làm số người thất nghiệp tăng từ 5.000 lên 6.000. Vì vậy, tỷ lệ thất nghiệp vẫn có thể tăng dù số người có việc và GDP thực đều tăng. Các số liệu trên không cho thấy giá cả tăng là nguyên nhân làm thất nghiệp tăng.",
    ],
    variation: [
      "Keep year B's real GDP, price index, and labor force unchanged. If 98,000 people were employed instead of 96,000, unemployment would be 4,000 out of 102,000, or about 3.92%. Output growth and inflation would be unchanged, but the unemployment rate would now be lower than in year A.",
      "Giữ nguyên GDP thực, chỉ số giá và quy mô lực lượng lao động của năm B. Nếu có 98.000 người có việc thay vì 96.000, số người thất nghiệp còn 4.000 trên 102.000 người, tương đương khoảng 3,92%. Tăng trưởng và lạm phát không đổi, nhưng tỷ lệ thất nghiệp lúc này thấp hơn năm A.",
    ],
    practice: [
      [
        "In year C, real GDP is 1,040 billion at base-year prices, the price index is still 107, and 97,000 of the 104,000 people in the labor force have jobs. Compare C with the original year B (real GDP 1,030 billion, index 107, 6,000 unemployed out of 102,000). Report output growth, inflation, and year C's unemployment rate. Then explain how employment and the unemployment rate both changed.",
        "Năm C, GDP thực là 1.040 tỷ theo giá năm gốc, chỉ số giá vẫn là 107 và 97.000 trong số 104.000 người thuộc lực lượng lao động có việc. So sánh với năm B trong bảng ban đầu: GDP thực 1.030 tỷ, chỉ số giá 107, có 6.000 người thất nghiệp trong lực lượng lao động 102.000 người. Tính tốc độ tăng sản lượng, tỷ lệ lạm phát và tỷ lệ thất nghiệp năm C. Sau đó giải thích vì sao số người có việc và tỷ lệ thất nghiệp lại biến động như vậy.",
      ],
      [
        "Real GDP grew by (1,040 − 1,030) ÷ 1,030 × 100 ≈ **0.97%**. Inflation was **0%** because the index did not change; prices did not return to the year A level. Unemployment rose to (104,000 − 97,000) ÷ 104,000 ≈ **6.73%**, up from 5.88%. Employment rose by 1,000, but the labor force grew by 2,000, so the unemployed now account for a larger share.",
        "GDP thực tăng (1.040 − 1.030) ÷ 1.030 × 100 ≈ **0,97%**. Lạm phát bằng **0%** vì chỉ số giá không đổi; không có nghĩa là mức giá quay về năm A. Tỷ lệ thất nghiệp là (104.000 − 97.000) ÷ 104.000 ≈ **6,73%**, cao hơn mức 5,88%. Số người có việc tăng 1.000, nhưng lực lượng lao động tăng 2.000, nên tỷ trọng người thất nghiệp tăng.",
      ],
    ],
    explanation: [
      "Real GDP compares production after removing the effect of price changes. Nominal GDP includes both price and quantity changes; unemployment describes the labor market.",
      "GDP thực so sánh sản lượng sau khi loại trừ ảnh hưởng của biến động giá. GDP danh nghĩa chịu tác động của cả giá lẫn lượng; tỷ lệ thất nghiệp phản ánh tình hình thị trường lao động.",
    ],
  },
  shocks: {
    title: [
      "Aggregate demand, supply shocks, and policy",
      "Cú sốc tổng cầu, tổng cung và lựa chọn chính sách",
    ],
    concept: [
      "A macroeconomic shock is an unexpected change in conditions that shifts a curve in the aggregate demand–aggregate supply (AD–AS) model. Aggregate demand (AD) shows how much real output buyers plan to purchase at each overall price level. Short-run aggregate supply (SRAS) shows how much firms are willing to produce at each price level under current cost and capacity conditions. Their intersection gives the model's short-run real output and price level.",
      "Cú sốc kinh tế vĩ mô là thay đổi bất ngờ làm dịch chuyển một đường trong mô hình tổng cầu – tổng cung (AD–AS). Đường tổng cầu (AD) cho biết khối lượng hàng hóa và dịch vụ mà người mua dự định mua ở từng mức giá chung. Đường tổng cung ngắn hạn (SRAS) cho biết doanh nghiệp sẵn sàng sản xuất bao nhiêu ở từng mức giá, với chi phí và năng lực sản xuất hiện có. Giao điểm hai đường xác định sản lượng thực và mức giá chung trong ngắn hạn theo mô hình.",
    ],
    method: [
      "**A negative demand shock:** If households cut planned spending at every price level, AD shifts left. With SRAS unchanged, firms sell and produce less, and the equilibrium price level falls.\n\n**An adverse supply shock:** If a widely used input becomes more costly, firms supply less at each price level, so SRAS shifts left. With AD unchanged, equilibrium output falls while the price level rises. Both shocks reduce output in this model; their price effects differ.",
      "**Cú sốc làm tổng cầu giảm:** Nếu các hộ gia đình giảm chi tiêu dự kiến ở mọi mức giá, đường AD dịch sang trái. Khi SRAS không đổi, doanh nghiệp bán và sản xuất ít hơn, còn mức giá cân bằng giảm.\n\n**Cú sốc bất lợi đối với tổng cung:** Nếu một đầu vào được dùng rộng rãi trở nên đắt hơn, doanh nghiệp cung ứng ít hơn ở mỗi mức giá, nên đường SRAS dịch sang trái. Khi AD không đổi, sản lượng cân bằng giảm nhưng mức giá chung tăng. Cả hai cú sốc đều làm sản lượng giảm trong mô hình này, nhưng tác động đến mức giá thì ngược nhau.",
    ],
    limits: [
      "Fiscal policy uses government purchases, taxes, or transfers; monetary policy changes financial conditions through central-bank decisions. Either can support aggregate demand, but higher spending does not repair a supply bottleneck. When SRAS shifts left, demand support may recover some output at the cost of a higher price level than without that support. These are comparisons with an otherwise unchanged short-run model, not forecasts of next year's inflation rate.",
      "Chính sách tài khóa tác động thông qua chi mua của chính phủ, thuế hoặc các khoản chuyển giao. Chính sách tiền tệ tác động đến điều kiện vay vốn và tài chính thông qua quyết định của ngân hàng trung ương. Cả hai có thể hỗ trợ tổng cầu, nhưng tăng chi tiêu không khắc phục được tình trạng thiếu đầu vào. Khi SRAS dịch sang trái, kích cầu có thể giúp sản lượng phục hồi phần nào, đổi lại mức giá cao hơn so với khi không kích cầu. Đây là kết quả so sánh trong mô hình ngắn hạn khi các điều kiện khác không đổi, không phải dự báo lạm phát năm sau.",
    ],
    source: [
      `OpenStax, *Principles of Macroeconomics 3e*: identify when an input-cost increase shifts the entire SRAS curve in §11.3 ([Source](${book}11-3-shifts-in-aggregate-supply)).`,
      `OpenStax, *Principles of Macroeconomics 3e* (tiếng Anh): xem mục 11.3 để nhận biết khi nào chi phí đầu vào tăng làm cả đường SRAS dịch chuyển ([Source](${book}11-3-shifts-in-aggregate-supply)).`,
    ],
    worked: [
      "A hypothetical economy starts at real output 100 (an index) and a price index of 100. A long electricity shortage affects factories, shops, and transport services together. Firms pay for backup power or cut operating hours. Because the disruption is widespread, the short-run model represents it as a leftward shift of aggregate supply rather than a change in one product's price. Hold AD fixed: the new model equilibrium has lower real output and a higher price level. If the disruption were confined to one small factory, we could not assume the same economy-wide effect.",
      "Một nền kinh tế giả định bắt đầu với chỉ số sản lượng thực và chỉ số giá đều bằng 100. Tình trạng thiếu điện kéo dài ảnh hưởng đồng thời đến nhà máy, cửa hàng và dịch vụ vận tải. Doanh nghiệp phải trả thêm tiền cho nguồn điện dự phòng hoặc giảm giờ hoạt động. Do gián đoạn xảy ra trên diện rộng, ta biểu diễn bằng việc đường tổng cung ngắn hạn dịch sang trái, thay vì chỉ xét giá của một mặt hàng. Giữ nguyên AD: tại điểm cân bằng mới, sản lượng thực thấp hơn và mức giá chung cao hơn. Nếu chỉ một nhà máy nhỏ bị mất điện, ta không thể mặc nhiên suy ra tác động tương tự cho cả nền kinh tế.",
    ],
    variation: [
      "Start again at output 100 and price index 100. This time electricity is available, but households across the economy cut planned purchases. SRAS stays fixed and AD shifts left. Output again falls, but the price level falls instead of rising. In actual data, both curves may shift together: to distinguish the two explanations, look for evidence such as widespread generator costs versus a broad drop in spending orders.",
      "Xét lại điểm ban đầu với hai chỉ số đều bằng 100. Lần này nguồn điện không bị gián đoạn, nhưng nhiều hộ gia đình cắt giảm chi tiêu dự kiến. SRAS giữ nguyên còn AD dịch sang trái. Sản lượng cũng giảm, nhưng mức giá chung giảm thay vì tăng. Trong thực tế, cả hai đường có thể cùng dịch chuyển. Để phân biệt hai cách giải thích, hãy tìm thêm bằng chứng, chẳng hạn chi phí chạy máy phát tăng ở nhiều ngành hay đơn đặt hàng giảm trên diện rộng.",
    ],
    practice: [
      [
        "Return to the electricity-shortage case. Hold the new SRAS fixed and suppose the government increases purchases without restoring any power supply. Which curve shifts this time? Compare output and the price level with the shortage case without intervention. Say what you cannot conclude about output relative to its original level of 100.",
        "Quay lại tình huống thiếu điện. Giữ nguyên đường SRAS sau cú sốc và giả sử chính phủ tăng chi mua nhưng chưa khôi phục nguồn điện. Lần này đường nào dịch chuyển? So sánh sản lượng và mức giá với trường hợp thiếu điện mà chính phủ không can thiệp. Nêu điều chưa thể kết luận khi so sản lượng với mức ban đầu là 100.",
      ],
      [
        "The increase in purchases shifts AD to the right. Along the new upward-sloping SRAS, both output and the price level rise relative to the shortage case without intervention. Whether output returns to 100 depends on the size of the spending increase and the supply shift; the direction of the movements is not enough.",
        "Chi mua của chính phủ tăng làm AD dịch sang phải. Dọc theo đường SRAS mới dốc lên, cả sản lượng và mức giá đều tăng so với trường hợp thiếu điện mà không can thiệp. Sản lượng có trở về 100 hay không còn tùy mức tăng chi mua và mức dịch chuyển của tổng cung; chỉ biết hướng thay đổi thì chưa đủ.",
      ],
    ],
    explanation: [
      "An adverse supply shock shifts short-run aggregate supply left. With aggregate demand fixed, output falls and the price level rises.",
      "Cú sốc cung bất lợi làm tổng cung ngắn hạn dịch sang trái. Khi tổng cầu không đổi, sản lượng giảm còn mức giá chung tăng.",
    ],
  },
} satisfies Record<string, OverviewReading>;

export function macroOverviewBody(
  key: keyof typeof overviewReadings,
  lang: 0 | 1,
) {
  const reading = overviewReadings[key];
  return readingBody(
    {
      concept: reading.concept[lang],
      method: reading.method[lang],
      limits: reading.limits[lang],
      assignedReading: readingSection(
        ["Textbook reading", "Đọc trong giáo trình"],
        reading.source[lang],
        lang,
      ),
      worked: reading.worked[lang],
      visual:
        key === "shocks"
          ? [
              lang
                ? "Trên đồ thị, giữ nguyên tổng cầu và thử tăng chi phí đầu vào. Đối chiếu hướng thay đổi của hai chỉ số với tình huống thiếu điện."
                : "In the diagram, hold aggregate demand fixed and raise input costs. Compare the direction of each change with the electricity-shortage example.",
              "::economics-lab supply-shock",
            ].join("\n\n")
          : undefined,
      variation: reading.variation[lang],
      practice: reading.practice,
    },
    lang,
  );
}
