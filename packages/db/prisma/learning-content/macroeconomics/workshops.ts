import { bilingual, note } from "../economics-sessions";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { MacroChapterKey } from "./calculations";

function workshop(
  key: string,
  title: Bilingual,
  givens: Bilingual,
  task: Bilingual,
  solution: Bilingual,
  question: Bilingual,
  options: readonly Bilingual[],
  correct: number,
) {
  return note(
    key,
    title,
    bilingual((lang) =>
      [
        lang ? "## Dữ kiện giả định" : "## Illustrative case",
        givens[lang],
        lang ? "## Tự lập luận trước" : "## Try the reasoning first",
        task[lang],
        lang ? "## Đối chiếu lập luận" : "## Compare your reasoning",
        solution[lang],
      ].join("\n\n"),
    ),
    question,
    options,
    { minutes: 16, correct, workshop: true },
  );
}

export const macroWorkshops = {
  overview: [
    workshop(
      "diagnose-quarter",
      [
        "Workshop: is this demand or supply?",
        "Thực hành: cú sốc cầu hay cung?",
      ],
      [
        "In economy A, output falls from 100 to 96 and the price index rises from 100 to 105. Economy B has the same output decline but the index falls to 98. These are invented observations, not empirical evidence about a country.",
        "Ở nền kinh tế A, sản lượng từ 100 xuống 96 và chỉ số giá từ 100 lên 105. Nền kinh tế B giảm cùng lượng nhưng chỉ số giá xuống 98. Đây là số liệu giả định, không phải bằng chứng về quốc gia nào.",
      ],
      [
        "Sketch one plausible AD–AS shift for each. Identify a piece of independent evidence that would help you decide between explanations.",
        "Phác một dịch chuyển AD–AS có thể xảy ra cho mỗi nền. Chỉ ra một bằng chứng độc lập giúp phân biệt giải thích.",
      ],
      [
        "A resembles an adverse SRAS shock; B resembles weaker AD. Energy input costs, inventories, survey measures of orders, or the timing of credit conditions can help. Without them, multiple simultaneous shifts could fit either pattern.",
        "A giống cú sốc SRAS bất lợi; B giống AD yếu đi. Chi phí năng lượng, tồn kho, khảo sát đơn hàng hoặc thời điểm thay đổi tín dụng có thể giúp. Thiếu chúng, nhiều dịch chuyển đồng thời vẫn có thể khớp cả hai mẫu.",
      ],
      [
        "Which case most resembles a negative demand shock alone?",
        "Trường hợp nào giống cú sốc cầu âm đơn lẻ nhất?",
      ],
      [
        ["Economy A", "Nền kinh tế A"],
        ["Economy B", "Nền kinh tế B"],
        [
          "Neither; the two shocks always raise prices",
          "Không nền nào; cả hai cú sốc luôn làm tăng giá",
        ],
      ],
      1,
    ),
    workshop(
      "potential-revision",
      [
        "Workshop: revise a noisy output gap",
        "Thực hành: điều chỉnh ước tính chênh lệch sản lượng",
      ],
      [
        "An initial bulletin shows actual output 980 and estimated potential 1,000. A later revision marks potential as 975 without revising actual production.",
        "Bản tin đầu ghi sản lượng thực tế 980, tiềm năng ước tính 1.000. Bản điều chỉnh ghi tiềm năng 975 mà không sửa sản lượng thực tế.",
      ],
      [
        "Calculate the signed gap before and after. Which number moved, and why should policy analysis show both estimates rather than claiming the economy suddenly expanded?",
        "Tính chênh lệch có dấu trước và sau. Số nào đổi, và vì sao nên trình bày cả hai ước tính thay vì nói nền kinh tế bất ngờ mở rộng?",
      ],
      [
        "The initial gap is −2%. The revised gap is 5/975 ≈ +0.51%. Activity was not revised; the estimate of sustainable capacity was. A policy analyst should show sensitivity to potential output and cross-check labor and utilization data.",
        "Chênh lệch ban đầu −2%. Sau điều chỉnh là 5/975 ≈ +0,51%. Hoạt động thực tế không đổi, chỉ sửa ước tính năng lực bền vững. Nên phân tích độ nhạy và đối chiếu lao động cùng công suất.",
      ],
      [
        "Did the revision increase measured actual output?",
        "Bản điều chỉnh có làm sản lượng thực tế đo được tăng không?",
      ],
      [
        ["Yes, from 975 to 980", "Có, từ 975 lên 980"],
        ["Yes, by 2%", "Có, thêm 2%"],
        [
          "No, it changed estimated potential only",
          "Không, chỉ thay đổi tiềm năng ước tính",
        ],
      ],
      2,
    ),
  ],
  measurement: [
    workshop(
      "basket-audit",
      [
        "Workshop: reconstruct a household basket",
        "Thực hành: lập lại giỏ hàng tiêu dùng",
      ],
      [
        "The base basket contains 10 kg of rice and 5 bus rides. Base prices are 20 and 10; current prices are 22 and 12. Prices are in thousand VND per item.",
        "Rổ gốc gồm 10 kg gạo và 5 lượt xe buýt. Giá gốc 20 và 10; giá hiện tại 22 và 12. Đơn vị nghìn đồng mỗi đơn vị hàng.",
      ],
      [
        "Compute both basket costs. Then ask whether a household substituting away from bus trips experiences exactly the same cost increase.",
        "Tính chi phí rổ ở hai kỳ. Sau đó hỏi hộ chuyển sang đi ít xe buýt hơn có gặp đúng mức tăng chi phí đó không.",
      ],
      [
        "The base cost is 250, current cost 280, and index 112. A fixed basket does not capture substitution or each household's weights. This is an index illustration, not an individualized cost-of-living measure.",
        "Chi phí gốc 250, hiện tại 280, chỉ số 112. Rổ cố định không phản ánh thay thế hay trọng số riêng mỗi hộ. Đây là minh họa chỉ số, không phải thước đo chi phí sinh hoạt cho từng hộ.",
      ],
      [
        "What is inflation from the base period in this basket?",
        "Lạm phát của rổ so với kỳ gốc là bao nhiêu?",
      ],
      [
        ["12%", "12%"],
        ["30%", "30%"],
        ["112%", "112%"],
      ],
      0,
    ),
    workshop(
      "national-ledger",
      [
        "Workshop: audit a national accounts ledger",
        "Thực hành: kiểm tra bảng tài khoản quốc gia",
      ],
      [
        "The ledger lists C = 450, I = 130 (including 25 inventory growth), G = 150, transfers = 50, X = 90, and M = 110. A trainee also adds a 100 purchase of shares.",
        "Bảng gồm C = 450, I = 130 (đã gồm tồn kho tăng 25), G = 150, chuyển giao 50, X = 90, M = 110. Một thực tập sinh còn cộng mua cổ phiếu 100.",
      ],
      [
        "Mark each included line, and state exactly why each excluded entry does not belong. Compute correct expenditure GDP and the trade balance.",
        "Đánh dấu từng dòng được tính và nêu rõ lý do loại các dòng khác. Tính GDP theo chi tiêu và cán cân thương mại.",
      ],
      [
        "GDP is 450 + 130 + 150 + 90 − 110 = 710; net exports are −20. The inventory change is already included. Transfers redistribute purchasing power; the share purchase trades an asset rather than buying current production.",
        "GDP bằng 450 + 130 + 150 + 90 − 110 = 710; xuất khẩu ròng −20. Tồn kho đã được tính. Chuyển giao phân phối lại sức mua; mua cổ phiếu là giao dịch tài sản chứ không mua sản lượng hiện tại.",
      ],
      ["What is the corrected GDP?", "GDP sau sửa là bao nhiêu?"],
      [
        ["760", "760"],
        ["710", "710"],
        ["835", "835"],
      ],
      1,
    ),
  ],
  expenditure: [
    workshop(
      "inventory-forecast",
      ["Workshop: read the inventory report", "Thực hành: đọc báo cáo tồn kho"],
      [
        "A town’s producers plan output 360. The expenditure forecast is E = 75 + 0.75Y. Producers do not immediately change prices.",
        "Các nhà sản xuất dự kiến sản lượng 360. Dự báo chi tiêu E = 75 + 0,75Y. Họ chưa điều chỉnh giá ngay.",
      ],
      [
        "Calculate the inventory surprise at Y = 360, then the equilibrium. Why is the size of one period’s surprise different from the difference between current output and equilibrium?",
        "Tính bất ngờ tồn kho tại Y = 360 rồi tính cân bằng. Vì sao bất ngờ trong một kỳ khác khoảng cách từ sản lượng hiện tại đến cân bằng?",
      ],
      [
        "Expenditure is 345, so inventories rise unexpectedly by 15. Equilibrium is 75/0.25 = 300. The full output adjustment is 60 because falling income then reduces consumption, not because all 60 units lacked buyers in the first round.",
        "Chi tiêu là 345 nên tồn kho tăng ngoài dự kiến 15. Cân bằng 75/0,25 = 300. Điều chỉnh sản lượng đầy đủ là 60 vì thu nhập giảm tiếp tục hạ tiêu dùng, chứ không phải cả 60 đơn vị ế ngay vòng đầu.",
      ],
      [
        "What was the first inventory surprise?",
        "Bất ngờ tồn kho vòng đầu là gì?",
      ],
      [
        ["An increase of 15", "Tăng 15"],
        ["A decrease of 60", "Giảm 60"],
        ["An increase of 60", "Tăng 60"],
      ],
      0,
    ),
    workshop(
      "compare-mpc",
      [
        "Workshop: explain two different multipliers",
        "Thực hành: giải thích hai số nhân khác nhau",
      ],
      [
        "Two otherwise similar fixed-price models have MPCs 0.6 and 0.8. Investment increases by 12 in each and there are no taxes or imports.",
        "Hai mô hình giá cố định giống nhau ngoài MPC là 0,6 và 0,8. Đầu tư mỗi nơi tăng 12; không thuế hay nhập khẩu.",
      ],
      [
        "Calculate the second round and the eventual output change in each model. Discuss why the assumption of spare capacity matters.",
        "Tính vòng thứ hai và thay đổi sản lượng cuối cùng trong từng mô hình. Thảo luận vì sao giả định công suất dư quan trọng.",
      ],
      [
        "Second rounds are 7.2 and 9.6. The full output changes are 30 and 60. Higher MPC retains more spending in each round. At capacity, additional demand can instead raise prices; the fixed-price result cannot be extrapolated without limits.",
        "Vòng thứ hai 7,2 và 9,6. Tổng sản lượng tăng 30 và 60. MPC cao giữ lại nhiều chi tiêu hơn qua mỗi vòng. Khi hết công suất, cầu thêm có thể đẩy giá lên; không thể ngoại suy vô hạn.",
      ],
      [
        "Which model has the larger total change in Y?",
        "Mô hình nào có tổng thay đổi Y lớn hơn?",
      ],
      [
        ["MPC 0.6", "MPC 0,6"],
        ["MPC 0.8", "MPC 0,8"],
        ["They must be equal", "Hai mô hình buộc bằng nhau"],
      ],
      1,
    ),
  ],
  fiscal: [
    workshop(
      "budget-brief",
      [
        "Workshop: write a budget brief from two years",
        "Thực hành: viết bản tin ngân sách hai năm",
      ],
      [
        "In year one, Y = 800 and taxes of 20% of output finance G = 138 and transfers = 12. Next year Y falls to 725; G stays at 138 and transfers rise to 19 under existing eligibility rules.",
        "Năm một Y = 800, thuế 20% sản lượng tài trợ G = 138 và chuyển giao 12. Năm sau Y giảm còn 725; G giữ 138 và chuyển giao tăng 19 theo quy tắc hiện hành.",
      ],
      [
        "Compute both balances and decompose the change into the revenue and transfer pieces. Write one sentence on whether this proves discretionary expansion.",
        "Tính số dư hai năm và tách thay đổi do thu và do chuyển giao. Viết một câu về việc số liệu có chứng minh tài khóa chủ động mở rộng hay không.",
      ],
      [
        "Year one: 160 − 138 − 12 = +10. Year two: 145 − 138 − 19 = −12. The balance worsens 22: revenues fall 15 and transfers rise 7. Existing rules can generate the whole change without a new law.",
        "Năm một: 160 − 138 − 12 = +10. Năm sau: 145 − 138 − 19 = −12. Số dư xấu đi 22: thu giảm 15 và chuyển giao tăng 7. Quy tắc hiện hành có thể tạo toàn bộ thay đổi mà không cần luật mới.",
      ],
      [
        "How much did the budget balance worsen?",
        "Số dư ngân sách xấu đi bao nhiêu?",
      ],
      [
        ["7", "7"],
        ["15", "15"],
        ["22", "22"],
      ],
      2,
    ),
    workshop(
      "stabilization-memo",
      [
        "Workshop: compare two fiscal proposals",
        "Thực hành: so sánh hai đề xuất tài khóa",
      ],
      [
        "The estimated output shortfall is 80. The analyst uses a purchases multiplier of 2 and a lump-sum tax multiplier of −1.5; a supply bottleneck could cut both absolute multipliers by a quarter.",
        "Sản lượng được ước tính thiếu 80. Nhà phân tích dùng số nhân chi mua 2 và thuế khoán −1,5; nghẽn cung có thể giảm trị tuyệt đối cả hai số nhân một phần tư.",
      ],
      [
        "Find the baseline increase in G and the tax reduction. Recompute the output effect of unchanged G if the bottleneck binds. Say which evidence would justify a different policy.",
        "Tìm mức tăng G và giảm thuế theo phương án cơ sở. Nếu nghẽn cung xảy ra, tính lại tác động của mức G không đổi. Nêu bằng chứng nào sẽ thúc đẩy đổi chính sách.",
      ],
      [
        "The baseline is G +40 or taxes −53.33. Under a multiplier of 1.5, G +40 raises output by only 60. Delivery capacity, price pressures, and how quickly recipients spend are relevant evidence; the shortfall alone does not establish the best package.",
        "Phương án cơ sở là G +40 hoặc thuế −53,33. Với số nhân 1,5, G +40 chỉ làm Y tăng 60. Năng lực thực hiện, áp lực giá và tốc độ chi của người nhận là bằng chứng liên quan; chỉ chênh lệch sản lượng không cho biết gói tối ưu.",
      ],
      [
        "With the weaker multiplier, what is the output increase from G +40?",
        "Với số nhân yếu hơn, G +40 làm sản lượng tăng bao nhiêu?",
      ],
      [
        ["60", "60"],
        ["80", "80"],
        ["30", "30"],
      ],
      0,
    ),
  ],
  money: [
    workshop(
      "bank-ledger",
      [
        "Workshop: post a loan and a payment",
        "Thực hành: ghi sổ khoản vay và thanh toán",
      ],
      [
        "Bank A lends 50 by crediting its borrower’s deposit. The borrower pays the whole 50 to a business at Bank B. Assume immediate reserve settlement, no fees, and no repayments.",
        "Ngân hàng A cho vay 50 bằng cách ghi có tiền gửi người vay. Người vay trả cả 50 cho doanh nghiệp ở ngân hàng B. Giả định thanh toán dự trữ ngay, không phí, chưa trả nợ.",
      ],
      [
        "Trace deposits and reserves at each bank; then sum across banks. Does a payment between banks extinguish the initial loan?",
        "Theo dõi tiền gửi và dự trữ ở từng ngân hàng rồi cộng toàn hệ thống. Thanh toán liên ngân hàng có xóa khoản vay ban đầu không?",
      ],
      [
        "A still holds the loan; its deposit returns to baseline and its reserves fall 50. B receives reserves and has a customer deposit 50 higher. System deposits are still 50 higher and aggregate reserves are unchanged by the interbank transfer.",
        "A vẫn giữ khoản vay; tiền gửi trở về mức gốc và dự trữ giảm 50. B nhận dự trữ và tiền gửi khách tăng 50. Tiền gửi toàn hệ thống vẫn tăng 50, tổng dự trữ không đổi vì chỉ chuyển giữa ngân hàng.",
      ],
      [
        "After the payment, where is the additional customer deposit?",
        "Sau thanh toán, tiền gửi khách hàng tăng thêm nằm ở đâu?",
      ],
      [
        ["At Bank A", "Tại ngân hàng A"],
        ["At Bank B", "Tại ngân hàng B"],
        ["Nowhere; it was destroyed", "Không đâu; nó đã bị xóa"],
      ],
      1,
    ),
    workshop(
      "policy-rates-case",
      [
        "Workshop: read monetary transmission",
        "Thực hành: đọc cơ chế truyền dẫn tiền tệ",
      ],
      [
        "Policy rates fall. Credit rates for established firms fall from 9% to 8%, but rates for riskier firms remain at 14%. Investment spending barely moves in the first month.",
        "Lãi suất điều hành giảm. Lãi vay hãng uy tín giảm từ 9% xuống 8%, còn hãng rủi ro giữ 14%. Chi đầu tư hầu như không đổi trong tháng đầu.",
      ],
      [
        "Map the policy rate, lending rate, and expenditure links. Suggest two plausible explanations and a piece of evidence that distinguishes them.",
        "Vẽ kênh từ lãi suất điều hành sang lãi vay rồi chi tiêu. Nêu hai giải thích có thể và một dữ liệu giúp phân biệt.",
      ],
      [
        "Passing lower rates on to some borrowers is only one stage. Credit risk can keep spreads wide; projects may need time or lack demand. Compare credit approvals and project commitments across firms before ruling out delayed effects.",
        "Truyền giảm lãi sang một số người vay chỉ là một bước. Rủi ro giữ chênh lệch lãi lớn; dự án có thể cần thời gian hoặc thiếu cầu. So phê duyệt tín dụng và cam kết dự án theo hãng trước khi loại trừ tác động trễ.",
      ],
      [
        "What is justified by the first month's data?",
        "Kết luận nào được dữ liệu tháng đầu hỗ trợ?",
      ],
      [
        ["Every lending rate fell equally", "Mọi lãi vay giảm ngang nhau"],
        [
          "Policy has no effect at any horizon",
          "Chính sách không tác động ở bất kỳ kỳ hạn nào",
        ],
        [
          "Pass-through to borrowing costs differed across firms",
          "Truyền dẫn vào chi phí vay khác nhau giữa các hãng",
        ],
      ],
      2,
    ),
  ],
  islm: [
    workshop(
      "policy-coordination",
      [
        "Workshop: hold the interest rate constant",
        "Thực hành: giữ lãi suất cố định",
      ],
      [
        "IS is Y = 310 − 10i and LM is Y = 160 + 20i. Government spending shifts the IS intercept to 340. A central bank considers adjusting real balances to hold the original i.",
        "IS là Y = 310 − 10i và LM là Y = 160 + 20i. Chi chính phủ nâng hệ số chặn IS lên 340. NHTW cân nhắc điều chỉnh số dư thực để giữ i ban đầu.",
      ],
      [
        "Find the initial i and Y. Find the fiscal-only equilibrium, then the LM intercept needed for unchanged i. Explain how this comparison illustrates crowding out.",
        "Tính i, Y ban đầu. Tính cân bằng chỉ dùng tài khóa, sau đó tính hệ số chặn LM để i không đổi. Giải thích so sánh này minh họa lấn át thế nào.",
      ],
      [
        "Start with i = 5 and Y = 260. Without accommodation i rises to 6 and Y to 280. At unchanged i = 5, new IS gives Y = 290, requiring LM intercept 190. The rate rise in the fiscal-only case reduced the output response by 10.",
        "Ban đầu i = 5, Y = 260. Không hỗ trợ thì i = 6, Y = 280. Nếu giữ i = 5, IS mới cho Y = 290, cần hệ số chặn LM 190. Lãi suất tăng trong phương án chỉ tài khóa làm tác động sản lượng nhỏ hơn 10.",
      ],
      ["Which LM intercept maintains i = 5?", "Hệ số chặn LM nào giữ i = 5?"],
      [
        ["190", "190"],
        ["180", "180"],
        ["160", "160"],
      ],
      0,
    ),
    workshop(
      "model-choice",
      [
        "Workshop: choose between the cross, IS–LM, and AD–AS",
        "Thực hành: chọn giao điểm Keynes, IS–LM hay AD–AS",
      ],
      [
        "An analyst must answer three questions: how much government buying changes output at a fixed rate; how the rate changes when money is fixed; and how a cost shock affects the price level.",
        "Nhà phân tích cần trả lời ba câu: chi mua làm Y đổi thế nào khi lãi suất cố định; lãi suất đổi khi cung tiền cho trước; và cú sốc chi phí làm mức giá đổi thế nào.",
      ],
      [
        "Match each question with the simplest adequate model. For each, name one variable taken as fixed or one market not modeled.",
        "Ghép mỗi câu với mô hình đơn giản đủ dùng. Với mỗi mô hình, nêu một biến giữ cố định hoặc thị trường không mô hình hóa.",
      ],
      [
        "Use the Keynesian cross for fixed-rate expenditure, IS–LM to solve Y and i at fixed P, and AD–AS to jointly reason about output and P. No diagram is automatically superior; the policy question determines the required endogenous variables.",
        "Dùng giao điểm Keynes cho chi tiêu tại lãi suất cố định, IS–LM giải Y và i tại P cố định, AD–AS để xét đồng thời Y và P. Không sơ đồ nào mặc nhiên tốt hơn; câu hỏi chính sách quyết định biến nội sinh cần thiết.",
      ],
      [
        "Which model here can explain the immediate price-level response to a supply shock?",
        "Mô hình nào ở đây giải thích phản ứng mức giá ngay với cú sốc cung?",
      ],
      [
        [
          "Keynesian cross with fixed price",
          "Giao điểm Keynes với giá cố định",
        ],
        ["AD–AS", "AD–AS"],
        ["IS–LM at a fixed price level", "IS–LM với mức giá cố định"],
      ],
      1,
    ),
  ],
  inflation: [
    workshop(
      "inflation-case",
      [
        "Workshop: diagnose a disinflation",
        "Thực hành: chẩn đoán giảm tốc lạm phát",
      ],
      [
        "Across three consecutive years an economy reports inflation of 8%, 5%, and 3%. The price index was 100 immediately before the first year. Wage growth in the last year was 4%.",
        "Ba năm liên tiếp nền kinh tế có lạm phát 8%, 5%, 3%. Chỉ số giá là 100 ngay trước năm đầu. Tăng lương danh nghĩa năm cuối là 4%.",
      ],
      [
        "Find the last price index, compare real and nominal wage growth in the final year, and explain why a household may observe higher prices despite disinflation.",
        "Tìm chỉ số giá cuối, so tăng lương thực với danh nghĩa năm cuối và giải thích vì sao hộ vẫn thấy giá cao hơn dù lạm phát giảm tốc.",
      ],
      [
        "The final index is 100 × 1.08 × 1.05 × 1.03 ≈ 116.80. Real wages in the last year grew by 1.04/1.03 − 1 ≈ 0.97%. Prices rose more slowly but did not return to their old level.",
        "Chỉ số cuối là 100 × 1,08 × 1,05 × 1,03 ≈ 116,80. Lương thực năm cuối tăng 1,04/1,03 − 1 ≈ 0,97%. Giá tăng chậm hơn nhưng không quay về mức cũ.",
      ],
      [
        "Which label describes this three-year pattern?",
        "Nhãn nào mô tả mẫu ba năm này?",
      ],
      [
        ["Deflation", "Giảm phát"],
        ["Disinflation", "Giảm tốc lạm phát"],
        ["Unchanged price level", "Mức giá không đổi"],
      ],
      1,
    ),
    workshop(
      "phillips-data-case",
      [
        "Workshop: read a two-point Phillips plot",
        "Thực hành: đọc hai điểm trên đồ thị Phillips",
      ],
      [
        "In year A, unemployment is 5% and inflation 4%. In year B, unemployment rises to 7% and inflation to 6%. The normal unemployment rate was estimated at 5% in both years.",
        "Năm A thất nghiệp 5%, lạm phát 4%. Năm B thất nghiệp lên 7%, lạm phát lên 6%. Tỷ lệ thất nghiệp tự nhiên ước tính 5% cả hai năm.",
      ],
      [
        "With α = 0.5 and unchanged expectations at 4%, find the supply shock needed in B. What alternative mechanism could fit the same two observations?",
        "Với α = 0,5 và kỳ vọng giữ 4%, tìm cú sốc cung cần có trong B. Cơ chế khác nào có thể khớp hai quan sát này?",
      ],
      [
        "No shock would give 4 − 0.5(7 − 5) = 3%. A three-point adverse supply shock gives 6%; a change in expectations can also shift the curve. With only two observations you cannot separate the two mechanisms.",
        "Không có cú sốc thì 4 − 0,5(7 − 5) = 3%. Cú sốc cung bất lợi ba điểm cho 6%; đổi kỳ vọng cũng dịch đường. Chỉ hai quan sát không tách được hai cơ chế.",
      ],
      [
        "Under the given expectations, what supply shock in percentage points fits year B?",
        "Theo kỳ vọng đã cho, cú sốc cung bao nhiêu điểm phần trăm khớp năm B?",
      ],
      [
        ["3", "3"],
        ["6", "6"],
        ["−1", "−1"],
      ],
      0,
    ),
  ],
  open: [
    workshop(
      "contract-exposure",
      [
        "Workshop: compare exporters’ and importers’ exposures",
        "Thực hành: so độ nhạy của doanh nghiệp xuất và nhập khẩu",
      ],
      [
        "At 25,000 VND/USD a producer sells USD 200 of exports and pays USD 140 for imported inputs. The VND/USD rate rises to 26,000. Other costs and all dollar invoice values are fixed.",
        "Tại 25.000 VND/USD, hãng bán hàng xuất khẩu 200 USD và trả đầu vào nhập 140 USD. Tỷ giá lên 26.000 VND/USD. Chi phí khác và giá trị hóa đơn USD không đổi.",
      ],
      [
        "Calculate the change in VND export revenue, input cost, and net cash flow. What would change if imported input costs instead exceeded export receipts?",
        "Tính thay đổi doanh thu xuất khẩu, chi nhập và dòng tiền ròng theo VND. Điều gì đổi nếu chi đầu vào nhập cao hơn thu xuất khẩu?",
      ],
      [
        "Export receipts rise 200,000 VND and input costs rise 140,000 VND, giving a net increase of 60,000 VND. A firm with a net USD payment would be hurt by the weaker VND in this fixed-invoice case; labels such as 'exporter' are not sufficient.",
        "Thu xuất tăng 200.000 VND và chi đầu vào tăng 140.000 VND, chênh ròng +60.000 VND. Hãng chi USD ròng sẽ bất lợi khi VND yếu trong trường hợp hóa đơn cố định; nhãn 'hãng xuất khẩu' tự nó chưa đủ.",
      ],
      ["What was the net cash flow change?", "Dòng tiền ròng đổi bao nhiêu?"],
      [
        ["+60,000 VND", "+60.000 VND"],
        ["+200,000 VND", "+200.000 VND"],
        ["−140,000 VND", "−140.000 VND"],
      ],
      0,
    ),
    workshop(
      "policy-regime-brief",
      [
        "Workshop: defend a peg or absorb a shock?",
        "Thực hành: bảo vệ neo hay hấp thụ cú sốc?",
      ],
      [
        "Foreign investors reduce domestic bond purchases, raising pressure on the foreign currency. Country F floats; country P defends a peg. No tariff or interest-rate announcement occurs during the shock.",
        "Nhà đầu tư nước ngoài mua ít trái phiếu nội địa hơn, gây áp lực tăng giá ngoại tệ. Nước F thả nổi; nước P bảo vệ neo. Không có công bố thuế quan hay lãi suất khi cú sốc xảy ra.",
      ],
      [
        "Use the foreign-exchange market to describe pressure on P's reserves and the movement of F's rate. State an assumption needed to predict the direction of net exports.",
        "Dùng thị trường ngoại hối để mô tả áp lực lên dự trữ của P và hướng tỷ giá F. Nêu một giả định cần để dự báo chiều xuất khẩu ròng.",
      ],
      [
        "With less foreign currency supplied, F can depreciate, while P may sell reserves to meet demand at the pegged rate. The direction of net exports depends on quantity and price responses, invoicing, and timing; an immediate increase is not guaranteed.",
        "Khi cung ngoại tệ giảm, đồng F có thể mất giá còn P có thể bán dự trữ để đáp ứng cầu tại tỷ giá neo. Chiều xuất khẩu ròng phụ thuộc phản ứng lượng, giá, đồng tiền hóa đơn và thời điểm; không chắc tăng ngay.",
      ],
      [
        "Which country could see reserve losses from defending the existing rate?",
        "Nước nào có thể mất dự trữ để bảo vệ mức tỷ giá hiện tại?",
      ],
      [
        ["F, solely because it floats", "F, chỉ vì thả nổi"],
        [
          "P, if it intervenes to supply foreign currency",
          "P, nếu can thiệp cung ngoại tệ",
        ],
        [
          "Neither; reserves never change in a peg",
          "Không nước nào; dự trữ không đổi khi neo",
        ],
      ],
      1,
    ),
  ],
} satisfies Record<MacroChapterKey, ReturnType<typeof workshop>[]>;
