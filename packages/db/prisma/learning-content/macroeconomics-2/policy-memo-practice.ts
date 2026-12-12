import { independentPractice } from "../reading-structure";
import { core, macroTwoId, macroTwoPractice } from "./model";

export const memoPracticeData =
  macroTwoPractice + "/policy-memo-practice-data.csv";
const reading = core + "05-macroeconomic-policy-16-summary.html";
const practice = (question: string, answer: string, lang: 0 | 1) =>
  independentPractice(
    [
      [question, question],
      [answer, answer],
    ],
    lang,
  );

export const memoPractice = {
  id: macroTwoId + "-growth-policy-memo-practice-v1",
  title: "Policy memo practice: Diagnose a slowdown",
  titleVi: "Luyện viết bản ghi nhớ chính sách: Chẩn đoán kinh tế chậm lại",
  type: "LESSON_EXPLORATION" as const,
  estimatedMinutes: 25,
  content: `## How to move from evidence to a decision

An **output gap** compares current production with estimated capacity. A negative gap can indicate spare capacity even while output is rising. **Quarter-on-quarter inflation** compares the CPI with the previous quarter; a lower positive rate means prices are still rising, only more slowly. In this exercise, write inflation as expected inflation plus a demand-sensitive term plus a residual. The **residual** is what the chosen model does not explain. It is not a direct measure of an energy shock.

Keep two other comparisons separate. At banks, reserves help settle payments, while equity absorbs losses. In the government accounts, the primary balance excludes interest. The debt ratio additionally depends on nominal GDP growth and on transactions or valuation changes outside the primary balance. Read the [CORE Econ Unit 5 summary](${reading}) to distinguish fiscal tools from monetary policy before comparing responses.

## What the file contains

[Download the practice CSV](${memoPracticeData}). Its four rows describe a fictional economy; this is not the graded memo's dataset. Output and estimated potential use the same real-output units. CPI, orders and energy deliveries are separate indices, each starting at 100 in Q0. Expectations and credit growth are quarterly rates in percent. Reserves and equity are end-of-quarter stocks in local currency units; taxes, purchases, transfers and interest are quarterly flows in the same currency units. No values are missing. You can use a spreadsheet without writing code.

${practice(
  `1. For Q1–Q3, calculate the output gap [100 × (output − potential)/potential], CPI inflation [100 × (current CPI / previous quarter's CPI − 1)], primary balance (taxes − purchases − transfers) and overall balance (primary balance − interest). If you graph the gap and inflation, use two labeled panels and plot each against quarter.
2. For Q2 and Q3, calculate s = π − e − 0.5x, where π and e are actual and expected quarterly inflation in percent and x is the output gap in percent of potential. Compare a demand-only interpretation with a combination of weak demand and interrupted energy deliveries. Identify one piece of evidence that could change your diagnosis. Recompute Q3 with potential revised to 250; keep all other observations unchanged.
3. Compare Q2 and Q3 bank reserves, equity and credit growth. What would you request to tell a temporary funding problem from credit losses? Do not infer the cause of weak credit from the three series alone.
4. Compare two Q4 policies with the same total budget cost of 4. A one-off transfer goes to cash-constrained households that immediately spend 65% of it on domestic output. A maintenance purchase delivers just 2 of domestic output in Q4 and the rest in Q5. Ignore induced spending rounds; find the Q4 demand contribution and the spending share at which the ranking reverses. Then calculate two separate baseline debt scenarios, not financing plans for the policies: starting ratio 48% of GDP, nominal interest 4%, nominal GDP growth 1% or 6%, primary surplus 0.75% of Q4 GDP, and a stock-flow adjustment adding 0.40% of Q4 GDP. Multiply the starting ratio by (1 + interest)/(1 + growth), subtract the primary surplus and add the adjustment. Enter interest and growth as decimals.
5. Write a short recommendation covering the preferred timing, one alternative, an observation that would make you change course, and how the revised output gap affects your confidence.`,
  `**Check your calculations.** Use unrounded numbers in the next steps. For Q2, the primary balance is 45 − 40 − 11 = −6. Subtract 2 of interest to get −8 overall.

| Quarter | Output gap (%) | CPI inflation (%) | Primary balance | Overall balance |
| --- | ---: | ---: | ---: | ---: |
| Q1 | −1.60 | 1.00 | 0 | −2 |
| Q2 | −4.00 | 2.00 | −6 | −8 |
| Q3 | −3.13 | 1.00 | −3 | −5 |

**Separate the diagnoses.** The residuals are 2 − 1.1 − 0.5 × (−4) = 2.90 points for Q2 and 1 − 1.1 − 0.5 × (−3.125) = 1.46 points for Q3. Q2 combines weaker orders, a wider negative gap and lower energy deliveries. Demand weakness alone would lower inflation in this model if expectations and the residual stayed fixed. A temporary energy disruption is consistent with the data, but weak orders can also reduce energy demand. Check energy import prices and sector-level prices or reports of delivery delays. No increase in energy costs or no delayed deliveries would weaken the supply explanation. With Q3 potential revised to 250, the gap is only −0.80% and the residual is 0.30 points. Inflation itself does not change. The initial decomposition is sensitive to estimated capacity.

**Read the bank indicators on their own terms.** Reserves recover from 16 to 20, but equity remains at 12. Credit growth rises from 0.4% to 0.8%; that alone does not show that lending standards eased or loan demand strengthened. Ask for the funding maturity schedule and eligible collateral to gauge near-term payment needs. Ask for nonperforming loans, provisions and capital ratios to assess whether losses are binding. A liquidity loan can help meet payments, but it does not replenish equity.

**Compare timing and debt separately.** The transfer contributes 4 × 0.65 = 2.6 to Q4 demand, versus 2.0 from the purchase. They tie when households spend 2/4 = 50%; below that threshold the purchase contributes more in Q4, all else equal. For the two debt baselines, apply [(1 + i)/(1 + g)] × 48 − 0.75 + 0.40. This gives about 49.08% at 1% nominal growth and 46.74% at 6% growth. The 0.40 enters with a plus sign because it creates debt outside the primary balance. These conditional results are not forecasts or estimates of either policy's multiplier.

**Example recommendation.** If orders remain weak and current delivery schedules confirm that purchases would arrive late, prefer the targeted transfer over the slower purchase for near-term support. Reconsider if households are likely to spend less than half locally, or if orders and capacity estimates make the shortfall small. The revised potential estimate makes broad stimulus harder to justify. Track energy prices and orders together; a reopening supply bottleneck calls for reassessing the diagnosis, not assuming every price increase is excess demand. Other choices are defensible if they follow from the evidence and assumptions.`,
  0,
)}`,
  contentVi: `## Từ số liệu đến quyết định

**Chênh lệch sản lượng** cho biết nền kinh tế đang sản xuất cao hay thấp hơn mức tiềm năng ước tính. Chênh lệch có thể vẫn âm trong lúc sản lượng đang phục hồi. **Lạm phát theo quý** được tính bằng cách so CPI với quý liền trước. Nếu lạm phát giảm nhưng vẫn dương thì giá vẫn tăng, chỉ là tăng chậm hơn. Trong bài, tách lạm phát thành kỳ vọng, phần gắn với chênh lệch sản lượng và phần dư. **Phần dư** là phần mô hình chưa giải thích được, không phải số đo trực tiếp của cú sốc năng lượng.

Khi xem số liệu ngân hàng, phân biệt dự trữ dùng để đáp ứng thanh toán với vốn chủ sở hữu dùng để hấp thụ lỗ. Khi xem số liệu ngân sách, cán cân sơ cấp chưa tính tiền lãi. Tỷ lệ nợ trên GDP còn phụ thuộc vào tăng trưởng GDP danh nghĩa và các giao dịch hay thay đổi do định giá lại ngoài cán cân sơ cấp. Đọc [phần tóm tắt Chương 5 của CORE Econ](${reading}) (tiếng Anh) để phân biệt công cụ tài khóa và tiền tệ trước khi so các phương án.

## Dữ liệu trong tệp

[Tải tệp CSV của bài luyện tập](${memoPracticeData}). Tệp có bốn quý của một nền kinh tế giả định, không phải dữ liệu của bài nộp tính điểm. Sản lượng thực và sản lượng tiềm năng dùng cùng đơn vị. CPI, đơn hàng mới và lượng năng lượng giao nhận là ba chỉ số riêng, cùng lấy quý 0 bằng 100. Lạm phát kỳ vọng và tăng trưởng tín dụng là tỷ lệ phần trăm theo quý. Dự trữ và vốn chủ sở hữu là số dư cuối quý theo đơn vị nội tệ; thu thuế, chi mua, trợ cấp và tiền lãi là các khoản phát sinh trong quý, tính theo cùng đơn vị nội tệ. Tệp không có ô trống. Bạn có thể dùng bảng tính, không cần lập trình.

${practice(
  `1. Từ quý 1 đến quý 3, tính chênh lệch sản lượng [100 × (sản lượng thực − tiềm năng)/tiềm năng], lạm phát CPI [100 × (CPI quý đang xét/CPI quý trước − 1)], cán cân sơ cấp (thu thuế − chi mua − trợ cấp) và cán cân tổng thể (cán cân sơ cấp − tiền lãi). Nếu vẽ, dùng hai khung có ghi đơn vị: một khung cho chênh lệch sản lượng và một khung cho lạm phát, cùng đặt quý trên trục ngang.
2. Với quý 2 và quý 3, tính s = π − e − 0,5x, trong đó π và e là lạm phát thực tế và kỳ vọng theo quý (đơn vị %), còn x là chênh lệch sản lượng tính theo phần trăm tiềm năng. So cách giải thích chỉ dựa vào cầu yếu với cách giải thích có thêm gián đoạn giao năng lượng. Nêu một quan sát có thể khiến bạn đổi nhận định. Tính lại cho quý 3 nếu sản lượng tiềm năng được sửa xuống 250; giữ nguyên các số quan sát còn lại.
3. So dự trữ, vốn chủ sở hữu và tăng trưởng tín dụng của quý 2 với quý 3. Bạn cần thêm dữ liệu nào để phân biệt thiếu vốn thanh toán tạm thời với tổn thất tín dụng? Không kết luận nguyên nhân tín dụng tăng chậm chỉ từ ba dãy số này.
4. So hai phương án quý 4 có tổng chi phí ngân sách đều bằng 4. Với trợ cấp một lần, hộ đang thiếu tiền chi ngay 65% khoản nhận để mua hàng hóa và dịch vụ sản xuất trong nước. Với chi bảo trì, khối lượng công việc hoàn thành trong nước chỉ trị giá 2 ở quý 4, phần còn lại sang quý 5. Bỏ qua các vòng chi tiêu tiếp theo. Tính phần cầu tăng trong quý 4 và tỷ lệ chi khiến hai phương án đổi thứ tự. Sau đó tính hai kịch bản nợ cơ sở riêng, không coi là phương án tài trợ cho hai chính sách: nợ đầu kỳ bằng 48% GDP, lãi suất danh nghĩa 4%, GDP danh nghĩa tăng 1% hoặc 6%, thặng dư sơ cấp bằng 0,75% GDP quý 4 và khoản điều chỉnh tồn lượng–luồng làm tăng nợ thêm 0,40% GDP quý 4. Nhân tỷ lệ nợ đầu kỳ với (1 + lãi suất)/(1 + tốc độ tăng GDP), trừ thặng dư sơ cấp rồi cộng khoản điều chỉnh. Nhập lãi suất và tốc độ tăng GDP dưới dạng thập phân.
5. Viết đề xuất ngắn. Nêu vì sao thời điểm thực hiện phù hợp, một phương án khác, dữ kiện có thể khiến bạn đổi hướng, và việc sửa chênh lệch sản lượng làm bạn tin vào đề xuất hơn hay kém đi.`,
  `**Kiểm tra phép tính.** Dùng số chưa làm tròn cho các bước sau. Ở quý 2, cán cân sơ cấp bằng 45 − 40 − 11 = −6. Trừ thêm 2 tiền lãi thì cán cân tổng thể là −8.

| Quý | Chênh lệch sản lượng (%) | Lạm phát CPI (%) | Cán cân sơ cấp | Cán cân tổng thể |
| --- | ---: | ---: | ---: | ---: |
| 1 | −1,60 | 1,00 | 0 | −2 |
| 2 | −4,00 | 2,00 | −6 | −8 |
| 3 | −3,13 | 1,00 | −3 | −5 |

**Phân biệt hai cách chẩn đoán.** Phần dư quý 2 là 2 − 1,1 − 0,5 × (−4) = 2,90 điểm phần trăm; quý 3 là 1 − 1,1 − 0,5 × (−3,125) = 1,46 điểm phần trăm. Quý 2 có ít đơn hàng hơn, chênh lệch sản lượng âm hơn và lượng năng lượng giao nhận giảm. Theo mô hình, chỉ riêng cầu yếu sẽ làm lạm phát thấp hơn nếu kỳ vọng và phần dư không đổi. Gián đoạn giao năng lượng phù hợp với số liệu, nhưng đơn hàng giảm cũng có thể làm nhu cầu năng lượng giảm. Hãy kiểm tra giá năng lượng nhập khẩu, giá theo ngành hoặc tình trạng giao hàng chậm. Nếu giá đầu vào không tăng hoặc không có giao trễ, cách giải thích từ phía cung sẽ kém thuyết phục. Khi sửa sản lượng tiềm năng quý 3 xuống 250, chênh lệch chỉ còn −0,80% và phần dư còn 0,30 điểm phần trăm. Lạm phát thực tế không đổi; cách phân tích ban đầu nhạy với ước tính năng lực sản xuất.

**Đọc riêng từng chỉ tiêu ngân hàng.** Dự trữ phục hồi từ 16 lên 20 nhưng vốn chủ vẫn là 12. Tăng trưởng tín dụng từ 0,4% lên 0,8% chưa cho biết ngân hàng đã nới tiêu chuẩn cho vay hay số hồ sơ vay tăng. Xem lịch đáo hạn nguồn vốn và tài sản đủ điều kiện thế chấp để biết áp lực thanh toán ngắn hạn. Xem nợ xấu, dự phòng và tỷ lệ an toàn vốn để đánh giá ràng buộc do tổn thất. Cho vay hỗ trợ thanh khoản có thể giúp trả đúng hạn nhưng không bù được phần vốn chủ bị mất.

**Tách thời điểm chi khỏi phép tính nợ.** Trợ cấp làm cầu trong quý 4 tăng 4 × 0,65 = 2,6, so với 2,0 từ chi bảo trì. Hai phương án ngang nhau ở tỷ lệ chi 2/4 = 50%. Nếu hộ chi dưới mức đó, chi bảo trì tạo thêm nhiều cầu hơn trong quý 4 khi các điều kiện khác giữ nguyên. Với hai kịch bản nợ, tính [(1 + i)/(1 + g)] × 48 − 0,75 + 0,40. Kết quả khoảng 49,08% khi GDP danh nghĩa tăng 1%, và 46,74% khi tăng 6%. Cộng 0,40 vì đây là khoản làm tăng nợ ngoài cán cân sơ cấp. Hai kết quả phụ thuộc vào giả định, không phải dự báo hay số nhân của mỗi phương án.

**Một đề xuất tham khảo.** Nếu đơn hàng còn yếu và lịch bảo trì xác nhận một nửa công việc phải sang quý sau, có thể ưu tiên trợ cấp đúng đối tượng để hỗ trợ sớm. Xem xét lại nếu hộ có thể chi dưới một nửa vào sản phẩm trong nước hoặc nếu số đơn hàng và ước tính năng lực sản xuất cho thấy mức thiếu hụt nhỏ. Sửa sản lượng tiềm năng xuống khiến việc kích cầu diện rộng khó biện minh hơn. Hãy theo dõi giá năng lượng cùng đơn hàng; nếu lại thiếu nguồn cung, cần chẩn đoán lại thay vì coi mọi lần tăng giá là do cầu quá mạnh. Phương án khác vẫn có thể hợp lý nếu lập luận đúng với số liệu và giả định.`,
  1,
)}`,
};
