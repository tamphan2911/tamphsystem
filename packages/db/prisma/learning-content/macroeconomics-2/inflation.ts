import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoInflation = {
  key: "inflation",
  title: t(
    "Inflation dynamics and monetary response",
    "Diễn biến lạm phát và phản ứng của chính sách tiền tệ",
  ),
  lessons: [
    lesson({
      key: "phillips-decomposition",
      title: t(
        "What pushed inflation above expectations?",
        "Vì sao lạm phát cao hơn kỳ vọng?",
      ),
      minutes: 24,
      concept: t(
        "The **short-run Phillips curve** relates inflation to the amount of pressure on the economy's productive capacity, holding expected inflation and supply conditions fixed. This lesson measures that pressure with the **output gap**: the percentage difference between actual and potential output. Some versions use unemployment instead. When production runs above its sustainable level, hiring and capacity become tighter, which can raise wage costs and prices across the economy.\n\nExpectations and supply costs affect inflation even at the same output gap. If workers and firms expect higher inflation, wage agreements and price decisions may reflect it. A widespread increase in input costs can also raise inflation without stronger demand. Distinguishing these channels matters: the same inflation rate can coincide with different levels of activity. One firm's price increase is not, by itself, evidence of any economy-wide channel.",
        "**Đường Phillips ngắn hạn** mô tả mối quan hệ giữa lạm phát và mức độ nền kinh tế sử dụng hết năng lực sản xuất, khi giữ nguyên lạm phát kỳ vọng và điều kiện tổng cung. Bài này đo mức độ đó bằng **chênh lệch sản lượng**: mức sản lượng thực tế cao hoặc thấp hơn sản lượng tiềm năng bao nhiêu phần trăm. Một số mô hình khác dùng tỷ lệ thất nghiệp. Khi sản lượng vượt mức có thể duy trì, doanh nghiệp khó tuyển thêm người và phải vận hành gần hết công suất, từ đó có thể làm chi phí tiền lương và mặt bằng giá tăng.\n\nKỳ vọng và chi phí đầu vào có thể làm lạm phát thay đổi ngay cả khi chênh lệch sản lượng giữ nguyên. Nếu người lao động và doanh nghiệp dự đoán lạm phát cao hơn, dự đoán đó có thể ảnh hưởng đến thỏa thuận tiền lương và giá bán. Chi phí đầu vào tăng trên diện rộng cũng có thể đẩy lạm phát lên dù tổng cầu không tăng. Cùng một tỷ lệ lạm phát có thể đi kèm những mức sản lượng khác nhau. Giá bán của một doanh nghiệp tăng chưa đủ để kết luận điều gì đang xảy ra trên toàn nền kinh tế.",
      ),
      method: t(
        "Write π = e + 0.5x + s. Actual inflation π and expected inflation e are rates in percent on the same periodic basis. The output gap x is 100 × (actual output − potential output)/potential output, so x = −2 means output is 2% below potential, not that it fell by 2% from the previous quarter. The coefficient converts one percentage point of the gap into half a percentage point of inflation. The cost term s contributes directly in percentage points. The coefficient is an assumption for these exercises, not an estimate for Vietnam.",
        "Viết π = e + 0,5x + s. Lạm phát thực tế π và lạm phát kỳ vọng e đều tính bằng phần trăm, cùng cách quy đổi theo kỳ. Chênh lệch sản lượng x = 100 × (sản lượng thực tế − sản lượng tiềm năng)/sản lượng tiềm năng. Chẳng hạn x = −2 nghĩa là sản lượng thấp hơn tiềm năng 2%, không phải đã giảm 2% so với quý trước. Mỗi điểm phần trăm chênh lệch sản lượng đóng góp nửa điểm phần trăm vào lạm phát. Cú sốc chi phí s đóng góp trực tiếp theo điểm phần trăm. Hệ số trong bài là giả định, không phải ước lượng cho Việt Nam.",
      ),
      worked: t(
        "When e = 2%, actual output is 204 against potential 200, and there is no new cost pressure, the gap is +2%. Inflation is 2 + 0.5 × 2 + 0 = 3%. Now take output of 200 instead and a freight surcharge that contributes 1 point: inflation is again 3%. The inflation numbers match, but the source of the excess and the state of activity do not. Before recommending a response, look for order volume, freight costs, capacity use, and expectations rather than classifying from inflation alone.",
        "Giả sử e = 2%, sản lượng thực tế là 204, tiềm năng là 200 và không có áp lực chi phí mới. Chênh lệch sản lượng bằng +2%; lạm phát là 2 + 0,5 × 2 + 0 = 3%. Giờ xét sản lượng bằng 200 và phụ phí vận tải đóng góp 1 điểm phần trăm: lạm phát vẫn là 3%. Hai con số lạm phát giống nhau, nhưng nguồn áp lực và tình hình sản xuất khác nhau. Trước khi đề xuất chính sách, hãy xem lượng đơn hàng, cước vận tải, mức sử dụng công suất và kỳ vọng thay vì chỉ nhìn lạm phát.",
      ),
      variationTitle: t(
        "A shift, not a move along the curve",
        "Khi cả đường Phillips dịch chuyển",
      ),
      variation: t(
        "If expected inflation increases from 2% to 2.5% while x and s stay fixed, the curve shifts up by 0.5 point at every gap. If x changes while e and s stay fixed, the economy moves along the same curve. In observed data both can change, and potential output is not directly measured.",
        "Nếu lạm phát kỳ vọng tăng từ 2% lên 2,5% trong khi x và s giữ nguyên, cả đường Phillips dịch lên 0,5 điểm phần trăm. Nếu chỉ x đổi còn e và s giữ nguyên, điểm trên đồ thị di chuyển dọc đường cũ. Với số liệu thực tế, cả hai thay đổi có thể xảy ra cùng lúc, và sản lượng tiềm năng không đo được trực tiếp.",
      ),
      practice: [
        t(
          "An analyst estimates x = −1%, e = 2.5% and observes π = 3.5%. Calculate the model's implied s. What evidence would you seek before attributing it to imports?",
          "Một nhà phân tích ước x = −1%, e = 2,5% và quan sát π = 3,5%. Tính s theo mô hình. Cần bằng chứng gì trước khi quy phần chênh lệch này cho hàng nhập khẩu?",
        ),
        t(
          "s = 3.5 − 2.5 − 0.5 × (−1) = 1.5 percentage points. This is a residual conditional on the estimates of expectations and the gap. Compare import prices and freight rates, check domestic supplier costs, and test whether a different potential-output estimate changes the conclusion.",
          "s = 3,5 − 2,5 − 0,5 × (−1) = 1,5 điểm phần trăm. Đây là phần dư phụ thuộc vào cách ước lượng kỳ vọng và chênh lệch sản lượng. Hãy đối chiếu giá nhập khẩu, cước vận tải, giá đầu vào trong nước và thử xem kết luận có đổi khi ước lượng lại sản lượng tiềm năng không.",
        ),
      ],
      check: [
        t(
          "Inflation is 1 point higher and expected inflation is also 1 point higher, with the same output gap and costs. How is this represented?",
          "Lạm phát thực tế và kỳ vọng cùng tăng 1 điểm phần trăm; chênh lệch sản lượng và chi phí không đổi. Đồ thị biểu diễn thế nào?",
        ),
        1,
        t(
          "Move to the right on the original curve.",
          "Di chuyển sang phải dọc đường cũ.",
        ),
        t(
          "Shift the curve up by one point.",
          "Dịch cả đường lên một điểm phần trăm.",
        ),
        t(
          "Potential output must have fallen by exactly 1%.",
          "Sản lượng tiềm năng nhất thiết giảm đúng 1%.",
        ),
      ],
      reading: {
        path: "04-inflation-and-employment-05-modelling-relationship-inflation-unemployment.html#figure-4-9",
        label: "§4.5, Figure 4.9",
        task: t(
          "Trace how tighter employment changes the bargaining gap before reading the inflation panel. Identify which axis differs from our output-gap version.",
          "Theo dõi vì sao việc làm tăng làm thay đổi khoảng cách giữa lương theo WS và PS, rồi đọc khung lạm phát. Xác định trục nào khác với phiên bản dùng chênh lệch sản lượng trong bài.",
        ),
      },
    }),
    lesson({
      key: "expectations-after-shock",
      title: t(
        "Why inflation can outlast a one-quarter shock",
        "Vì sao lạm phát có thể kéo dài sau cú sốc một quý?",
      ),
      minutes: 25,
      concept: t(
        "An input cost shock can disappear from the current inflation equation while leaving a trace in wage and price plans. The relevant comparison is not simply whether the input price returned to its old level. Ask whether it is still contributing to inflation and whether people have revised future inflation upward. Inflation returning to target also does not undo the previous rise in the price level.",
        "Một cú sốc chi phí có thể không còn đẩy lạm phát kỳ này lên, nhưng vẫn để lại dấu vết trong kế hoạch trả lương và định giá. Đừng chỉ hỏi giá đầu vào đã về mức cũ chưa. Hãy hỏi giá đầu vào còn làm lạm phát tăng thêm không và các bên đã điều chỉnh dự báo lạm phát về sau lên mức nào. Lạm phát trở lại mục tiêu cũng không xóa mức tăng giá đã xảy ra.",
      ),
      method: t(
        "Use the same Phillips curve, and let e(t) = 2 + ρ × [π(t−1) − 2]. The 2 is a 2% target on the lesson's stated inflation basis. A small ρ means forecasts stay close to the target after a miss; a large ρ gives recent inflation more weight. Begin at π(0) = 2%. Set the output gap to zero for this lesson, so changes in π come only from expectations and the cost term. Write the previous inflation before calculating the next expectation.",
        "Giữ đường Phillips cũ và đặt e(t) = 2 + ρ × [π(t−1) − 2]. Số 2 là mục tiêu 2% theo cách tính lạm phát của bài. Khi ρ nhỏ, dự báo vẫn bám khá sát mục tiêu dù lạm phát vừa đi chệch; khi ρ lớn, người dự báo đặt trọng số lớn hơn vào lạm phát vừa quan sát. Bắt đầu tại π(0) = 2%. Bài này giữ chênh lệch sản lượng bằng 0, nên π chỉ đổi theo kỳ vọng và cú sốc chi phí. Ghi lạm phát kỳ trước rồi mới tính kỳ vọng kỳ sau.",
      ),
      worked: t(
        "A one-quarter fuel disruption adds 3 percentage points in quarter 1 and zero thereafter. Both versions start with expected inflation of 2%, so quarter 1 inflation is 5%. With ρ = 0.2, expectation and inflation in quarter 2 are 2 + 0.2 × (5 − 2) = 2.6%. In quarter 3 inflation is 2.12%. With ρ = 0.8, quarter 2 inflation is 4.4% and quarter 3 is 3.92%. The shock has already stopped contributing in both versions. The later difference comes from the expectations rule.",
        "Đứt nguồn cung nhiên liệu làm lạm phát quý 1 tăng thêm 3 điểm phần trăm, sau đó không đóng góp thêm. Ban đầu, hai trường hợp đều kỳ vọng 2%, nên lạm phát quý 1 là 5%. Với ρ = 0,2, kỳ vọng và lạm phát quý 2 cùng bằng 2 + 0,2 × (5 − 2) = 2,6%, rồi quý 3 còn 2,12%. Với ρ = 0,8, lạm phát quý 2 là 4,4% và quý 3 là 3,92%. Trong cả hai trường hợp, cú sốc đã hết tác động trực tiếp; khác biệt về sau đến từ cách hình thành kỳ vọng.",
      ),
      variationTitle: t(
        "If fuel gets more expensive again",
        "Nếu nhiên liệu lại tăng giá",
      ),
      variation: t(
        "Allow an additional fuel contribution of 1 point in quarter 2 instead of zero. Quarter 2 inflation becomes 3.6% or 5.4%. Even well-anchored expectations cannot prevent a fresh direct cost increase from showing up in this equation. The model separates repeat shocks from spillovers, but the observed headline series does not label them for you.",
        "Nếu nhiên liệu tiếp tục làm lạm phát quý 2 tăng thêm 1 điểm phần trăm thay vì 0, lạm phát quý 2 sẽ là 3,6% hoặc 5,4%. Ngay cả khi kỳ vọng bám mục tiêu khá chắc, chi phí mới vẫn làm lạm phát tăng trực tiếp theo phương trình. Mô hình tách cú sốc lặp lại khỏi tác động lan sang kỳ vọng, nhưng chuỗi lạm phát chung không tự phân loại hai phần này.",
      ),
      practice: [
        t(
          "At π(1) = 5%, assume quarter 2 is observed at 3.5%, with no gap and no further cost contribution. Calculate the implied ρ. Can you infer it without those last two assumptions?",
          "Từ π(1) = 5%, quan sát lạm phát quý 2 là 3,5%. Giả sử chênh lệch sản lượng bằng 0 và chi phí không tăng thêm. Tính ρ theo mô hình. Bỏ hai giả định vừa rồi còn suy ra được ρ không?",
        ),
        t(
          "ρ = (3.5 − 2)/(5 − 2) = 0.5. Without restrictions on activity and new costs, several combinations of the three terms produce the same outcome. Expectation surveys or wage-setting data can help challenge the model's inferred value.",
          "ρ = (3,5 − 2)/(5 − 2) = 0,5. Nếu không biết chênh lệch sản lượng và chi phí mới, nhiều tổ hợp của ba thành phần có thể cho cùng kết quả. Khảo sát kỳ vọng hoặc dữ liệu về thỏa thuận lương giúp kiểm tra lại giá trị suy ra.",
        ),
      ],
      check: [
        t(
          "A positive cost shock is over and x remains zero. What keeps inflation above 2% in quarter 2 in the high-ρ example?",
          "Cú sốc làm tăng chi phí đã qua, x vẫn bằng 0. Vì sao lạm phát quý 2 trong ví dụ ρ cao vẫn trên 2%?",
        ),
        2,
        t(
          "A new cost increase is required.",
          "Nhất thiết đã có chi phí tăng thêm.",
        ),
        t(
          "Current output must be above potential.",
          "Sản lượng hiện tại phải cao hơn tiềm năng.",
        ),
        t(
          "The previous inflation miss raised expected inflation.",
          "Lạm phát quý trước vượt mục tiêu làm kỳ vọng tăng.",
        ),
      ],
      reading: {
        path: "04-inflation-and-employment-06-expected-inflation-shifts-phillips-curve.html",
        label: "§4.6, expected inflation",
        task: t(
          "Trace when observed inflation enters the next wage-setting round. Compare the book's adaptive case with the partial adjustment used here.",
          "Xem khi nào lạm phát đã quan sát đi vào kỳ xác lập lương tiếp theo. So trường hợp kỳ vọng thích nghi trong sách với cách cập nhật một phần của bài này.",
        ),
      },
    }),
    lesson({
      key: "monetary-response-lag",
      title: t(
        "Compare a patient response with faster disinflation",
        "So sánh chờ lạm phát hạ với chủ động đưa về mục tiêu sớm",
      ),
      minutes: 27,
      concept: t(
        "A policy rate increase cannot repair a disrupted fuel supply. It can reduce rate-sensitive spending and thereby lower the pressure from demand, with a lag. A central bank facing higher inflation and already weak activity therefore has a trade-off. In this lesson we calculate the output gaps implied by two stylized responses and evaluate them, rather than treating the example as an estimate of what a particular rate hike will do.",
        "Tăng lãi suất không khôi phục được nguồn cung nhiên liệu bị gián đoạn. Việc đó có thể làm giảm những khoản chi nhạy với lãi suất, từ đó giảm áp lực cầu sau một độ trễ. Khi lạm phát cao mà sản xuất đã yếu, ngân hàng trung ương phải cân nhắc đánh đổi. Bài này tính chênh lệch sản lượng theo hai cách phản ứng giả định và so sánh chúng; đây không phải ước lượng tác động của một mức tăng lãi suất cụ thể.",
      ),
      method: t(
        "Let the output gap this quarter be x(t) = d(t) − γ × [π(t−1) − 2]. The term d is the gap before the response. The coefficient γ summarizes how financial conditions feed into activity after last quarter's miss. It is in units of output-gap points per inflation point, not percentage points of the policy rate. Use e(t) = 2 + 0.8 × [π(t−1) − 2] and then π(t) = e(t) + 0.5x(t) + s(t). The response reacts to realized past inflation, not to this quarter's value calculated at the end.",
        "Đặt chênh lệch sản lượng quý này là x(t) = d(t) − γ × [π(t−1) − 2]. Trong đó d là mức chênh trước khi tính phản ứng chính sách. Hệ số γ tóm tắt mức điều kiện tài chính ảnh hưởng đến sản xuất sau khi lạm phát quý trước lệch mục tiêu. Đơn vị là điểm phần trăm chênh lệch sản lượng trên mỗi điểm lạm phát, không phải mức thay đổi lãi suất điều hành. Tính e(t) = 2 + 0,8 × [π(t−1) − 2], rồi π(t) = e(t) + 0,5x(t) + s(t). Chính sách phản ứng với lạm phát đã ghi nhận, không dùng trước kết quả quý này vừa tính xong.",
      ),
      worked: t(
        "Begin at 2% inflation and set d = 0 every quarter. A temporary cost contribution of 3 in quarter 1 gives 5% inflation for both responses; there is no previous miss yet. In quarter 2 the cost term is zero and expectation is 4.4%. Patient policy (γ = 0) leaves x = 0 and inflation at 4.4%. Faster disinflation (γ = 0.8) gives x = −2.4% and inflation 4.4 − 1.2 = 3.2%. In quarter 3 it gives x = −0.96% and inflation 2.48%; the patient path is still at 3.92% with zero gap.",
        "Bắt đầu với lạm phát 2% và đặt d = 0 ở mọi quý. Cú sốc chi phí đóng góp 3 điểm phần trăm trong quý 1, nên lạm phát lên 5% dưới cả hai cách phản ứng; quý trước chưa có độ lệch. Sang quý 2, cú sốc hết tác động trực tiếp còn kỳ vọng là 4,4%. Nếu chờ (γ = 0), x = 0 và lạm phát là 4,4%. Nếu muốn hạ lạm phát nhanh hơn (γ = 0,8), x = −2,4% và lạm phát là 4,4 − 1,2 = 3,2%. Sang quý 3, phương án này cho x = −0,96% và lạm phát 2,48%; phương án chờ vẫn ở mức 3,92% với chênh lệch sản lượng bằng 0.",
      ),
      variationTitle: t(
        "A weakening economy changes the trade-off",
        "Khi kinh tế đã suy yếu, sự đánh đổi đổi khác",
      ),
      variation: t(
        "If unrelated demand weakness adds d = −1 in quarter 2, the stronger response gives x = −3.4% and π = 2.7% for that quarter. The return toward target is faster than without the demand weakness, but this outcome comes with a larger shortfall. Compare the entire paths and the evidence for persistence. A lower headline rate alone is not a sufficient measure of a better outcome.",
        "Nếu cầu yếu thêm vì lý do khác làm d = −1 trong quý 2, phản ứng mạnh cho x = −3,4% và π = 2,7% trong quý đó. Lạm phát tiến gần mục tiêu nhanh hơn khi cầu không suy yếu, nhưng sản lượng lại thấp hơn tiềm năng nhiều hơn. Hãy so cả hai lộ trình và xem bằng chứng cho thấy lạm phát sẽ dai dẳng đến đâu. Chỉ thấy lạm phát thấp hơn chưa đủ để kết luận kết quả tốt hơn.",
      ),
      practice: [
        t(
          "Return to d = 0, with π(1) = 5% and no further cost pressure. Calculate quarter 2 with γ = 0.4 and ρ = 0.8. Compared with waiting and with γ = 0.8, what trade-off does this choice make?",
          "Trở lại d = 0, với π(1) = 5% và không có áp lực chi phí mới. Tính quý 2 khi γ = 0,4 và ρ = 0,8. So với chờ và với γ = 0,8, phương án này đánh đổi điều gì?",
        ),
        t(
          "Expected inflation is 4.4%, the gap is −1.2%, and inflation is 3.8%. Compared with waiting, inflation is 0.6 point lower at a 1.2-point output-gap cost. Compared with γ = 0.8, inflation is 0.6 point higher but the negative gap is 1.2 points smaller in magnitude. This does not say which objective a policymaker should weight more.",
          "Lạm phát kỳ vọng là 4,4%, chênh lệch sản lượng là −1,2% và lạm phát là 3,8%. So với chờ, lạm phát thấp hơn 0,6 điểm phần trăm nhưng độ hụt sản lượng lớn hơn 1,2 điểm. So với γ = 0,8, lạm phát cao hơn 0,6 điểm, đổi lại độ hụt sản lượng nhỏ hơn 1,2 điểm. Kết quả chưa nói nhà hoạch định nên đặt trọng số lớn hơn cho mục tiêu nào.",
        ),
      ],
      check: [
        t(
          "At γ = 0.8, why is quarter 1 still at 5% in the worked case?",
          "Tại γ = 0,8, vì sao lạm phát quý 1 trong ví dụ vẫn là 5%?",
        ),
        0,
        t(
          "The rule reacts to last quarter, when inflation was still at target.",
          "Quy tắc dựa vào quý trước, khi lạm phát vẫn đúng mục tiêu.",
        ),
        t(
          "The model ignores cost pressure in quarter 1.",
          "Mô hình bỏ qua áp lực chi phí quý 1.",
        ),
        t(
          "The current gap depends on future inflation instead.",
          "Chênh lệch hiện tại lại phụ thuộc vào lạm phát tương lai.",
        ),
      ],
      reading: {
        path: "05-macroeconomic-policy-05-negative-supply-shock.html#figure-5-7",
        label: "§5.5, Figure 5.7",
        task: t(
          "Find the policy dilemma in the inflation and output panels. Note why the book's supply-side equilibrium can change, whereas our one-quarter cost term is temporary.",
          "Tìm sự đánh đổi trong hai khung lạm phát và sản lượng. Giải thích vì sao cân bằng phía cung trong sách có thể thay đổi, còn cú sốc chi phí trong bài chỉ tác động trực tiếp một quý.",
        ),
      },
    }),
    lesson({
      key: "inflation-brief",
      title: t(
        "Policy brief: the same headline, different next quarters",
        "Bản phân tích chính sách: cùng mức lạm phát, khác diễn biến về sau",
      ),
      minutes: 34,
      workshop: true,
      concept: t(
        "A policy committee sees the same first-quarter inflation under several stories. The task is to compare what the stories imply after the first release, then say what observation could change your recommendation. Start with a price or volume measure that relates to the proposed channel. Verify the forecast against both inflation and activity rather than picking a model from one headline number.",
        "Hội đồng chính sách thấy cùng một mức lạm phát quý 1, nhưng có nhiều cách giải thích. Nhiệm vụ là so sánh diễn biến các cách giải thích dự báo sau quý 1, rồi nêu bằng chứng nào có thể làm mình đổi đề xuất. Hãy bắt đầu bằng một chỉ tiêu về giá hoặc lượng gắn với kênh được nêu. Đối chiếu dự báo với cả lạm phát lẫn hoạt động sản xuất, không chọn cách giải thích chỉ từ một số liệu lạm phát chung.",
      ),
      method: t(
        `[Download the four-quarter scenario inputs](${macroTwoPractice}/inflation-scenarios.csv). Start each scenario at 2%. In each row calculate last quarter's miss, expectation e = 2 + ρ × miss, gap x = d − γ × miss, and π = e + 0.5x + s. Read d and s from the current row; carry forward this row's π within the same scenario only. For comparison, record quarter 4 inflation and the sum of negative output-gap magnitudes across quarters. This is a gap-point-quarter measure, not currency or a GDP growth rate.`,
        `[Tải bảng đầu vào cho bốn quý](${macroTwoPractice}/inflation-scenarios.csv). Mỗi kịch bản bắt đầu ở 2%. Với mỗi dòng, lấy độ lệch lạm phát quý trước so với mục tiêu rồi tính e = 2 + ρ × độ lệch, x = d − γ × độ lệch và π = e + 0,5x + s. Lấy d và s từ dòng hiện tại; chỉ chuyển π sang dòng tiếp theo trong cùng kịch bản. Để so sánh, ghi lạm phát quý 4 và cộng độ lớn các mức chênh lệch sản lượng âm qua bốn quý. Tổng này tính theo điểm phần trăm chênh lệch nhân với số quý, không phải số tiền hay tốc độ tăng GDP.`,
      ),
      worked: t(
        "In `cost-slow`, quarter 1 inflation is 3% with no gap. Quarter 2 expectation is 2.8%; gap is −0.8%, the cost term disappears, and inflation is 2.4%. In `demand-only` quarter 1 inflation is also 3%, but demand puts the gap at +2% with no new cost. In quarter 2 demand is still 1 point above potential before policy, so x = 1 − 0.8 = 0.2% and π = 2.9%. Distinguishing the cases matters when the committee sees the same headline today but must forecast next quarter.",
        "Với `cost-slow`, lạm phát quý 1 là 3% dù chênh lệch sản lượng bằng 0. Quý 2, kỳ vọng là 2,8%; chênh lệch sản lượng là −0,8%, cú sốc chi phí hết tác động trực tiếp và lạm phát còn 2,4%. Với `demand-only`, lạm phát quý 1 cũng là 3%, nhưng cầu đẩy chênh lệch sản lượng lên +2% mà không có chi phí mới. Quý 2, cầu vẫn tạo chênh lệch +1 điểm trước khi tính phản ứng, nên x = 1 − 0,8 = 0,2% và π = 2,9%. Tách hai trường hợp có ích khi hội đồng thấy cùng mức lạm phát hiện tại nhưng cần dự báo quý sau.",
      ),
      variationTitle: t(
        "Compare two sets of expectations",
        "So sánh hai cách hình thành kỳ vọng",
      ),
      variation: t(
        "In `cost-anchored` the cost contribution is the same, but ρ is only 0.2. Under γ = 0.4, quarter 2 expectation is 2.2% and x is −0.4%, so inflation reaches 2% in this simplified model. Both coefficients differ in the supplied `cost-slow` path, so rerun that scenario with γ = 0.4 before interpreting the effect of expectations alone. Do not infer that an announcement instantly makes ρ small; compare survey horizons and revised wage plans.",
        "Trong `cost-anchored`, cú sốc chi phí giống hệt nhưng ρ chỉ là 0,2. Với γ = 0,4, kỳ vọng quý 2 là 2,2% và x = −0,4%, nên lạm phát về 2% trong mô hình đơn giản này. Kịch bản `cost-slow` ban đầu khác ở cả hai hệ số. Hãy tính lại kịch bản đó với γ = 0,4 trước khi quy phần chênh lệch riêng cho kỳ vọng. Không nên suy ra rằng chỉ cần công bố mục tiêu là ρ lập tức nhỏ. Hãy so kỳ hạn khảo sát và xem doanh nghiệp có điều chỉnh kế hoạch trả lương không.",
      ),
      practice: [
        t(
          "For `cost-slow`, compare the supplied path with a response halfway as strong, γ = 0.4 instead of 0.8. Give quarter 4 inflation and total shortfall for both. In two sentences say what would make you reconsider a patient response.",
          "Với `cost-slow`, so số liệu gốc với phản ứng mạnh bằng một nửa, dùng γ = 0,4 thay cho 0,8. Nêu lạm phát quý 4 và tổng độ hụt sản lượng của hai cách. Viết hai câu nêu bằng chứng nào sẽ làm bạn cân nhắc lại việc chờ lạm phát tự hạ.",
        ),
        t(
          "With γ = 0.8, inflation is 3, 2.4, 2.16, and 2.064; total shortfall is 0.8 + 0.32 + 0.128 = 1.248. With γ = 0.4, inflation is 3, 2.6, 2.36, and 2.216; total shortfall is 0.4 + 0.24 + 0.144 = 0.784. A stronger policy could merit consideration if the cost has stopped increasing but broad pricing plans and medium-term expectations keep rising. Weak activity and anchored expectations point in the other direction, conditional on the model and the reliability of those measures.",
          "Với γ = 0,8, lạm phát lần lượt là 3; 2,4; 2,16 và 2,064%; tổng độ hụt là 0,8 + 0,32 + 0,128 = 1,248. Với γ = 0,4, lạm phát là 3; 2,6; 2,36 và 2,216%; tổng độ hụt là 0,4 + 0,24 + 0,144 = 0,784. Có thể cân nhắc phản ứng mạnh hơn nếu chi phí đã thôi tăng nhưng dự báo lạm phát trung hạn và kế hoạch tăng giá vẫn lan rộng. Hoạt động yếu và kỳ vọng còn bám mục tiêu gợi ý hướng ngược lại, tùy mô hình và độ tin cậy của các chỉ báo.",
        ),
      ],
      check: [
        t(
          "Which comparison can help tell why the same 3% inflation occurs in two rows?",
          "So sánh nào giúp giải thích vì sao hai dòng cùng cho lạm phát 3%?",
        ),
        1,
        t(
          "Only the difference in the number of decimal places reported.",
          "Chỉ so số chữ số được làm tròn.",
        ),
        t(
          "Compare the activity gap, cost contribution, and expectations across the rows.",
          "Đối chiếu chênh lệch sản lượng, phần đóng góp của chi phí và kỳ vọng giữa hai dòng.",
        ),
        t(
          "Assume both gaps are identical because headline inflation is the same.",
          "Coi hai mức chênh lệch sản lượng như nhau vì lạm phát chung bằng nhau.",
        ),
      ],
      reading: {
        path: "05-macroeconomic-policy-10-inflation-expectations.html",
        label: "§5.10, anchored expectations",
        task: t(
          "Find what ‘anchored’ refers to and propose one direct observation of expectations; a price index alone cannot provide it.",
          "Xác định ‘bám mục tiêu’ nói về điều gì và đề xuất một cách quan sát kỳ vọng trực tiếp; chỉ số giá một mình không cung cấp được thông tin đó.",
        ),
      },
    }),
  ],
} satisfies MacroTwoModule;
