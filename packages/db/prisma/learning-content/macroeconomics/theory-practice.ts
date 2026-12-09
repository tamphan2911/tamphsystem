import type { LocalText } from "../microeconomics/types";
import {
  independentPractice,
  type ReadingPractice,
} from "../reading-structure";

const p = (en: string, vi: string): LocalText => [en, vi];

export const macroTheoryPractice = {
  "overview-potential": [
    p(
      "A report records GDP rising from 950 to 970. Over the same two quarters, potential is estimated to rise from 1,000 to 1,030 after new production capacity comes online. All amounts are in the same constant prices. Calculate actual growth and the two output gaps. Write one sentence explaining why the two comparisons give different news.",
      "Báo cáo ghi GDP tăng từ 950 lên 970. Cũng trong hai quý đó, sản lượng tiềm năng ước tính tăng từ 1.000 lên 1.030 khi năng lực sản xuất mới đi vào hoạt động. Các số đều tính theo cùng mặt bằng giá. Tính tăng trưởng thực tế và khoảng cách sản lượng ở từng quý. Viết một câu giải thích vì sao hai chỉ tiêu cho hai nhận xét khác nhau.",
    ),
    p(
      "Actual GDP grows by 20/950 ≈ 2.11%. The gap is −50/1,000 = −5.00% in the first quarter and −60/1,030 ≈ −5.83% in the second. Production rose, but the benchmark rose faster, so measured slack widened by about 0.83 percentage points. Check how the estimate accounts for the new capacity before treating the change in the gap as precise.",
      "GDP thực tế tăng 20/950 ≈ 2,11%. Khoảng cách quý đầu là −50/1.000 = −5,00%, quý sau là −60/1.030 ≈ −5,83%. Sản lượng tăng nhưng mốc tiềm năng tăng nhanh hơn, nên sản lượng còn thiếu so với tiềm năng thêm khoảng 0,83 điểm phần trăm. Trước khi coi con số này là chính xác, cần xem cách ước tính đã tính đến năng lực mới ra sao.",
    ),
  ],
  "expenditure-multiplier": [
    p(
      "Take the original investment increase of 20 and c = 0.75. An early report counts only the first three spending rounds, including the initial investment. It claims that this is the full multiplier effect. Compute what the report observes and what remains in the model. Does the difference tell you how many calendar months adjustment takes?",
      "Giữ khoản đầu tư tăng 20 và c = 0,75. Báo cáo sớm chỉ ghi ba vòng chi tiêu đầu, kể cả khoản đầu tư ban đầu, rồi coi đó là toàn bộ tác động của số nhân. Tính phần báo cáo ghi nhận và phần còn lại trong mô hình. Chênh lệch này có cho biết nền kinh tế mất bao nhiêu tháng để điều chỉnh không?",
    ),
    p(
      "The report counts 20 + 15 + 11.25 = 46.25. The model's total is 80, so later rounds account for 33.75. The multiplier compares equilibrium levels and decomposes the difference under fixed prices and a fixed propensity to consume. The algebra does not set the length of a spending round, so it cannot turn 33.75 into a calendar forecast.",
      "Báo cáo tính 20 + 15 + 11,25 = 46,25. Tổng theo mô hình là 80, nên những vòng sau còn 33,75. Số nhân so hai mức cân bằng và tách phần chênh lệch khi giữ giá và khuynh hướng tiêu dùng cố định. Phép tính không quy định mỗi vòng chi tiêu kéo dài bao lâu, nên không thể dùng 33,75 để dự báo theo tháng.",
    ),
  ],
  "expenditure-thrift": [
    p(
      "Use the example after households cut autonomous consumption to 50, but now suppose business investment rises from 40 to 55. Keep the consumption slope at 0.8 and prices fixed. Find equilibrium output and saving. Compare with the original economy before either change, and identify the assumption that no longer holds.",
      "Dùng ví dụ sau khi hộ gia đình giảm phần tiêu dùng không phụ thuộc vào thu nhập xuống 50, nhưng giả sử đầu tư doanh nghiệp tăng từ 40 lên 55. Giữ độ dốc tiêu dùng 0,8 và mức giá không đổi. Tính sản lượng cân bằng và tiết kiệm. So với nền kinh tế ban đầu, trước cả hai thay đổi, rồi chỉ ra giả định nào không còn đúng.",
    ),
    p(
      "The new equation is Y = 50 + 0.8Y + 55, giving Y = 105/0.2 = 525. Consumption is 470 and saving is 55, equal to investment. Both output and saving exceed the starting values of 500 and 40. The earlier result held investment fixed; it does not describe this combined shift. The example stipulates higher investment and does not claim that thrift automatically causes it.",
      "Phương trình mới là Y = 50 + 0,8Y + 55, nên Y = 105/0,2 = 525. Tiêu dùng là 470 và tiết kiệm là 55, bằng đầu tư. Sản lượng và tiết kiệm đều cao hơn mốc 500 và 40 ban đầu. Kết quả trước giả định đầu tư cố định, nên không áp dụng khi cả tiêu dùng lẫn đầu tư đổi. Bài này cho trước đầu tư tăng, không khẳng định tiết kiệm nhiều tự động làm đầu tư tăng.",
    ),
  ],
  "fiscal-leakages": [
    p(
      "Keep c = 0.8 and t = 0.25, but use m = 0.20. Exports rise by 30 and there are no other autonomous changes. Compute the new output increase, the induced imports, and the change in net exports. Why is the trade-balance response not 30?",
      "Giữ c = 0,8 và t = 0,25, nhưng đổi m thành 0,20. Xuất khẩu tăng 30, các khoản chi không phụ thuộc vào thu nhập khác không đổi. Tính sản lượng tăng bao nhiêu, nhập khẩu tăng thêm bao nhiêu và xuất khẩu ròng đổi thế nào. Vì sao cán cân thương mại không tăng trọn 30?",
    ),
    p(
      "The slope is 0.8 × 0.75 − 0.20 = 0.40. Output rises by 30/0.60 = 50, inducing 0.20 × 50 = 10 of extra imports. Net exports improve by 30 − 10 = 20. The output result already incorporated the effect of imports through the slope; subtracting 10 from output once more would count the leakage twice.",
      "Độ dốc là 0,8 × 0,75 − 0,20 = 0,40. Sản lượng tăng 30/0,60 = 50, kéo nhập khẩu tăng 0,20 × 50 = 10. Xuất khẩu ròng tăng 30 − 10 = 20. Tác động của nhập khẩu đã có trong độ dốc dùng để tính sản lượng; trừ thêm 10 khỏi sản lượng sẽ tính khoản rò rỉ hai lần.",
    ),
  ],
  "fiscal-target": [
    p(
      "Use the original output of 440 and benchmark of 500. Only 20 of the 30 planned purchases can be delivered this quarter. A separate lump-sum tax cut can take effect immediately. Using the original linear multipliers with additive effects, find the tax cut needed this quarter. If the remaining 10 of purchases is delivered next quarter, should the analyst count it in this quarter's effect?",
      "Giữ sản lượng 440 và mốc tiềm năng 500. Trong 30 đơn vị chi mua dự kiến, quý này chỉ có thể nhận được hàng hóa và dịch vụ trị giá 20. Chính phủ có thể giảm thuế khoán ngay. Dùng hai số nhân ban đầu, giả sử có thể cộng riêng tác động từng công cụ, để tính số thuế cần giảm trong quý này. Nếu 10 đơn vị chi mua còn lại thực hiện vào quý sau, có tính vào tác động quý này không?",
    ),
    p(
      "The purchases delivered this quarter raise output by 2 × 20 = 40 in the model. Another 20 is needed, so the tax change must be 20/(−1.6) = −12.5, a cut of 12.5. Do not count the later purchases in this quarter. Next quarter, reassess the gap and the policy already in place before applying either multiplier again.",
      "Chi mua thực hiện quý này làm sản lượng tăng 2 × 20 = 40 theo mô hình. Còn thiếu 20, nên thay đổi thuế phải là 20/(−1,6) = −12,5, tức giảm thuế 12,5. Không tính phần chi quý sau vào quý này. Sang quý sau, cần xem lại khoảng thiếu hụt và các chính sách đang có trước khi áp dụng số nhân lần nữa.",
    ),
  ],
  "money-multiplier": [
    p(
      "Initially the monetary base is 100 and the ratio M/B is 4. The base then rises to 110, but the cash-to-deposit ratio rises to 0.3 while total reserves stay at 0.1 per unit of deposits. Recompute broad money in the toy model. Why is multiplying the extra base by the original four not a valid forecast?",
      "Ban đầu tiền cơ sở bằng 100 và tỷ số M/B bằng 4. Sau đó tiền cơ sở tăng lên 110, nhưng tỷ lệ tiền mặt trên tiền gửi tăng lên 0,3, còn tổng dự trữ vẫn bằng 0,1 trên mỗi đơn vị tiền gửi. Tính lại lượng tiền theo mô hình. Vì sao không thể lấy tiền cơ sở tăng thêm nhân với số 4 ban đầu để dự báo?",
    ),
    p(
      "Initial money is 400. The new ratio is (1 + 0.3)/(0.3 + 0.1) = 3.25, so money is 110 × 3.25 = 357.5, a fall of 42.5 even with a larger base. The original four is conditional on the old ratios. This example compares two sets of balances, not a claim that a larger base caused households to switch to cash.",
      "Ban đầu lượng tiền là 400. Tỷ số mới bằng (1 + 0,3)/(0,3 + 0,1) = 3,25, nên lượng tiền còn 110 × 3,25 = 357,5, giảm 42,5 dù tiền cơ sở tăng. Hệ số 4 chỉ đúng với các tỷ lệ ban đầu. Ví dụ đối chiếu hai bộ số dư, không khẳng định tiền cơ sở tăng làm hộ gia đình chuyển sang dùng tiền mặt.",
    ),
  ],
  "islm-crowding": [
    p(
      "Keep the new IS at Y = 360 − 20i. Instead of holding the old LM fixed, the central bank accommodates part of the increase and the new equilibrium rate is 4.5%. Find output, and compare it with output at the original 4% rate and at the fiscal-only rate of 5%. Explain what is held fixed across the three calculations.",
      "Giữ đường IS mới ở Y = 360 − 20i. Thay vì giữ nguyên LM cũ, ngân hàng trung ương hỗ trợ một phần để lãi suất cân bằng mới là 4,5%. Tính sản lượng và so với trường hợp giữ lãi suất cũ 4% và trường hợp chỉ đổi tài khóa khiến lãi suất lên 5%. Nêu đại lượng được giữ nguyên trong cả ba phép tính.",
    ),
    p(
      "Along the same new IS, output is 280 at 4%, 270 at 4.5%, and 260 at 5%. The induced rate rise still offsets 10 of the fixed-rate output gain, versus 20 with no accommodation. The new spending schedule is held fixed across these comparisons. The result is conditional on how monetary conditions change, not a prediction about the exact timing of rate or output movements.",
      "Dọc cùng đường IS mới, sản lượng là 280 tại 4%, 270 tại 4,5% và 260 tại 5%. Lãi suất vẫn tăng nên làm mất 10 đơn vị sản lượng so với trường hợp giữ lãi suất, thay vì mất 20 khi không hỗ trợ. Phần chi tiêu mới được giữ nguyên trong ba phép so. Kết quả phụ thuộc vào điều kiện tiền tệ, không dự báo lãi suất hay sản lượng sẽ đổi vào thời điểm nào.",
    ),
  ],
  "inflation-redistribution": [
    p(
      "A household borrows 100 at 6% for one year. Contract A is fixed in nominal terms. Contract B protects the same real repayment that the lender would expect under Contract A at 2% inflation: set that real amount at signing, then multiply it by the actual price growth factor when settling. Actual inflation is 5%. Compare both nominal and real repayments. Which contract allocates unexpected inflation to the lender?",
      "Một hộ vay 100 trong một năm, lãi suất danh nghĩa 6%. Hợp đồng A cố định theo số tiền danh nghĩa. Hợp đồng B bảo vệ giá trị thực người cho vay kỳ vọng nhận từ A khi dự báo lạm phát 2%: chốt mức thực đó lúc ký, rồi nhân với hệ số giá thực tế khi thanh toán. Lạm phát thực tế là 5%. So số tiền danh nghĩa và giá trị thực phải trả. Hợp đồng nào để người cho vay chịu rủi ro lạm phát ngoài dự kiến?",
    ),
    p(
      "A repays 106 nominal, worth 106/1.05 ≈ 100.95 at the starting prices. B locks in 106/1.02 ≈ 103.92 at starting prices, so it pays about 109.12 nominal at settlement. A leaves unexpected inflation with the lender; under this exact indexation, B instead raises the borrower's nominal payment enough to preserve the agreed purchasing power. Do not multiply an already indexed payment by inflation again.",
      "Hợp đồng A trả 106 danh nghĩa, tương đương 106/1,05 ≈ 100,95 theo giá lúc vay. Hợp đồng B giữ giá trị 106/1,02 ≈ 103,92 theo giá lúc vay, nên trả khoảng 109,12 danh nghĩa khi đáo hạn. Với A, người cho vay chịu phần lạm phát ngoài dự kiến. Với B, khoản trả danh nghĩa tăng đủ để bảo toàn sức mua đã thỏa thuận. Không nhân thêm lạm phát lần nữa vào khoản đã điều chỉnh theo giá.",
    ),
  ],
  "inflation-unemployment-types": [
    p(
      "A district loses 200 manufacturing jobs. Its vacancies also fall from 160 to 90, but 70 remaining posts ask for a qualification few displaced workers have. A policymaker argues that retraining alone solves the whole problem. Separate the evidence for weak demand from the evidence for mismatch and name one additional observation that would test each explanation.",
      "Một huyện mất 200 việc làm sản xuất. Số vị trí tuyển dụng cũng giảm từ 160 xuống 90, nhưng 70 vị trí còn lại đòi bằng cấp mà ít lao động mất việc có. Một người cho rằng chỉ cần đào tạo lại là giải quyết được toàn bộ vấn đề. Tách dấu hiệu cầu lao động yếu khỏi dấu hiệu lệch kỹ năng, rồi nêu một số liệu bổ sung để kiểm tra từng cách giải thích.",
    ),
    p(
      "The broad loss of vacancies is consistent with weaker demand, while vacancies requiring different skills suggest mismatch. Check orders and vacancies in nearby industries to see whether demand fell more broadly; check whether qualified applicants are quickly hired to test the mismatch story. These counts do not divide all 200 workers cleanly into categories. Training can improve matching but cannot create enough positions by itself when employers are cutting vacancies.",
      "Số chỗ tuyển giảm phù hợp với khả năng cầu lao động yếu đi; yêu cầu kỹ năng khác gợi ý có sự lệch giữa người tìm việc và vị trí tuyển. Xem thêm đơn hàng và tuyển dụng ở các ngành lân cận để biết cầu có giảm trên diện rộng không. Kiểm tra người đủ chuẩn có được tuyển nhanh không để đánh giá lệch kỹ năng. Không thể dùng số liệu này để chia rạch ròi cả 200 người theo nguyên nhân. Đào tạo giúp người tìm việc đáp ứng yêu cầu, nhưng tự nó không tạo đủ vị trí khi doanh nghiệp đang giảm tuyển.",
    ),
  ],
  "open-regimes": [
    p(
      "At a peg, the central bank sells 20 million foreign units and receives 480 million domestic units from banks' reserve balances. It then buys domestic bonds by crediting 300 million back to reserves. Ignoring all other transactions, find the net change in domestic reserve balances. How much domestic bond purchasing would fully offset the withdrawal, and would that restore the foreign reserves used?",
      "Để giữ tỷ giá neo, ngân hàng trung ương bán 20 triệu đơn vị ngoại tệ và thu 480 triệu đơn vị nội tệ từ dự trữ của các ngân hàng. Sau đó, ngân hàng trung ương mua trái phiếu trong nước, ghi tăng dự trữ 300 triệu. Bỏ qua giao dịch khác, tính thay đổi ròng của dự trữ nội tệ. Phải mua bao nhiêu trái phiếu nội địa để bù toàn bộ phần hút về, và làm vậy có khôi phục dự trữ ngoại tệ đã dùng không?",
    ),
    p(
      "Domestic reserves fall by 480 − 300 = 180 million. Bond purchases totaling 480 million, or 180 more than the purchase already made, would fully offset the domestic reserve withdrawal. This operation changes the central bank's domestic assets. It does not replace the 20 million foreign units sold, and repeated defense is still limited by available foreign reserves.",
      "Dự trữ nội tệ giảm ròng 480 − 300 = 180 triệu. Nếu tổng giá trị mua trái phiếu là 480 triệu, tức mua thêm 180 triệu so với giao dịch đã thực hiện, thì bù đủ phần dự trữ nội tệ đã hút về. Giao dịch này làm tài sản trong nước của ngân hàng trung ương thay đổi. Nó không bù lại 20 triệu đơn vị ngoại tệ đã bán, nên việc giữ tỷ giá vẫn bị giới hạn bởi lượng dự trữ ngoại hối còn dùng được.",
    ),
  ],
} satisfies Record<string, ReadingPractice>;

export type MacroTheoryKey = keyof typeof macroTheoryPractice;

export function expandMacroTheory(
  key: MacroTheoryKey,
  original: string,
  lang: 0 | 1,
) {
  return [original, independentPractice(macroTheoryPractice[key], lang)].join(
    "\n\n",
  );
}
