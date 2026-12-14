import { examLaw, sourceLink } from "./exam-sources";
import { exciseLabLaw as sct } from "./excise-lab-sources";
import { panels, type Topic } from "./lesson";
import { p, taxSources, type Text } from "./sources";
import { vatClinicLaw } from "./vat-lab";
import { paragraphs as ps, vatRule } from "./vat-rules";
import { incomeCalculationWorkshops } from "./income-calculation-workshops";

const named = (title: Text, body: Text): Text =>
  p(`**${title[0]}** ${body[0]}`, `**${title[1]}** ${body[1]}`);

const practice = (title: Text, task: Text, answer: Text) => ({
  title,
  task,
  answer,
});

const customs: Topic = {
  key: "duty-calculation-workshop",
  title: p(
    "Calculation workshop: Import and export duties",
    "Luyện tính thuế xuất khẩu, thuế nhập khẩu",
  ),
  concept: p(
    "Calculate duty line by line. For ordinary percentage duty, multiply the customs value by the rate that applies at the tax point. An import's value in these exercises includes qualifying freight and insurance to the first import border gate; exclude separately evidenced transport after that point. For an export, use the sale value up to the export border gate, excluding international freight and insurance. Rates and exchange rates in this workshop are supplied for calculation, not tariff quotes for actual goods.",
    "Tính thuế theo từng dòng hàng. Với thuế theo tỷ lệ, lấy trị giá hải quan nhân thuế suất áp dụng tại thời điểm tính thuế. Trong các bài này, trị giá nhập khẩu gồm cước và bảo hiểm đủ điều kiện đến cửa khẩu nhập đầu tiên; loại cước sau cửa khẩu nếu có chứng từ tách riêng. Trị giá xuất khẩu là giá bán đến cửa khẩu xuất, không gồm cước và bảo hiểm quốc tế. Thuế suất và tỷ giá trong buổi này là dữ kiện để luyện tính, không phải mức tra cho hàng thật.",
  ),
  method: ps(
    p(
      "Write one row per customs line: invoice price, additions or deductions not already included, customs value in VND, applicable rate and duty. Allocate common freight and insurance on the stated basis, then check the row totals equal the supported total. Do not assume that shipping from an FTA partner establishes preferential origin. For duty already paid on export-production inputs, a refund calculation must trace quantities to actual qualifying exports; production or inventory alone does not establish the amount.",
      "Lập một dòng cho mỗi mặt hàng: giá hóa đơn, khoản cộng hoặc trừ chưa phản ánh trong giá, trị giá quy đổi ra đồng Việt Nam, thuế suất và tiền thuế. Phân bổ cước, bảo hiểm theo căn cứ đã cho rồi kiểm tra tổng phân bổ khớp chứng từ. Hàng gửi từ nước có FTA không đương nhiên đạt xuất xứ ưu đãi. Với tiền thuế nhập đã nộp cho nguyên liệu sản xuất hàng xuất, phải truy lượng nguyên liệu vào hàng thực xuất đủ điều kiện; sản xuất xong hoặc còn tồn kho chưa đủ để xác định số được hoàn.",
    ),
    sourceLink(
      "https://vanban.chinhphu.vn/?docid=219872&pageid=27160",
      "156/2026/VBHN-LQ-VPQH, Customs Law, Art. 86(2)–(4)",
      "156/2026/VBHN-LQ-VPQH, Luật Hải quan, khoản 2–4 Điều 86",
    ),
    examLaw.tariff,
    examLaw.dutyRefund,
  ),
  example: ps(
    named(
      p(
        "A. Two import lines with shared freight.",
        "A. Hai dòng hàng nhập dùng chung cước.",
      ),
      p(
        "Invoice values are USD 15,000 and 10,000; allocate USD 2,500 freight and USD 500 insurance by invoice value. At 60:40 the added amounts are 1,800 and 1,200. At VND 25,000/USD, customs values are VND 420m and 280m. With verified rates of 4% and 8%, duties are 16.8m and 22.4m, total 39.2m. If line A cannot claim the preferential rate and applies the stipulated 10% MFN rate, the duty on A rises by 25.2m.",
        "Giá hóa đơn lần lượt 15.000 và 10.000 USD; phân bổ cước 2.500 USD và bảo hiểm 500 USD theo tỷ lệ giá hóa đơn. Theo tỷ lệ 60:40, khoản cộng là 1.800 và 1.200 USD. Quy đổi 25.000 đồng/USD, trị giá hải quan là 420 và 280 triệu đồng. Thuế suất đã xác minh là 4% và 8%, số thuế 16,8 và 22,4 triệu, tổng 39,2 triệu. Nếu dòng A không đủ điều kiện ưu đãi đặc biệt và phải dùng mức ưu đãi MFN 10% theo đề, thuế dòng A tăng 25,2 triệu.",
      ),
    ),
    named(
      p(
        "B. Work back from an export CIF price.",
        "B. Tính ngược từ giá CIF khi xuất khẩu.",
      ),
      p(
        "The invoice is USD 21,000 including verified post-export-border freight of 1,500 and insurance of 500. The export customs value is USD 19,000, or VND 475m at 25,000/USD. With the supplied 3% export rate, duty is 14.25m. Do not deduct domestic transport to the export gate already in the price.",
        "Hóa đơn 21.000 USD đã gồm cước sau cửa khẩu xuất 1.500 và bảo hiểm 500, có chứng từ tách riêng. Trị giá hải quan xuất là 19.000 USD, tương đương 475 triệu đồng ở tỷ giá 25.000. Với mức thuế xuất 3% theo đề, thuế là 14,25 triệu. Không trừ phần vận tải nội địa đến cửa khẩu xuất đã nằm trong giá.",
      ),
    ),
  ),
  task: p(
    "**1. Compare preferential and MFN duty.** Two import lines are USD 18,000 and 12,000 before freight. Shared eligible freight and insurance total USD 3,600; allocate by invoice value. A separate USD 700 inland charge in Vietnam after the first border gate is not in the invoice or freight total and is documented separately. Use 25,000 VND/USD. Rates: A 5% with valid origin evidence or 9% MFN without it; B 12%. Calculate the customs values and both total duties.",
    "**1. So sánh ưu đãi đặc biệt và MFN.** Hai dòng hàng nhập giá 18.000 và 12.000 USD chưa cước. Cước và bảo hiểm đủ điều kiện dùng chung là 3.600 USD, phân bổ theo giá hóa đơn. Khoản chở nội địa tại Việt Nam 700 USD sau cửa khẩu nhập đầu tiên có chứng từ riêng, chưa nằm trong hóa đơn hay cước nói trên. Tỷ giá 25.000 đồng/USD. Thuế suất A là 5% nếu đủ hồ sơ xuất xứ hoặc 9% MFN nếu không; B là 12%. Tính trị giá từng dòng và tổng thuế ở hai trường hợp.",
  ),
  answer: p(
    "Allocate 2,160 and 1,440 USD; do not add the inland charge. Values are 20,160 and 13,440 USD, or 504m and 336m VND. A at 5% is 25.2m; B is 40.32m; total 65.52m. A at 9% is 45.36m, so total 85.68m; the difference is 20.16m.",
    "Phân bổ 2.160 và 1.440 USD; không cộng cước nội địa sau cửa khẩu. Trị giá hai dòng là 20.160 và 13.440 USD, tức 504 và 336 triệu đồng. A ở mức 5% là 25,2 triệu; B là 40,32 triệu, tổng 65,52 triệu. A ở mức 9% là 45,36 triệu, tổng 85,68 triệu; chênh 20,16 triệu.",
  ),
  morePractice: [
    practice(
      p(
        "Practice 2: Export from a delivered price",
        "Bài 2: Tính thuế xuất từ giá giao tại nơi đến",
      ),
      p(
        "An exporter invoices USD 36,400 DAP at the overseas buyer's location. International freight and insurance beyond the export gate, included in the invoice and supported separately, total USD 1,600. No other adjustments. Use 25,000 VND/USD and a stipulated 4% export rate. Compute customs value and duty; identify the error if the invoice total is used.",
        "Doanh nghiệp lập hóa đơn DAP tại địa điểm người mua ở nước ngoài giá 36.400 USD. Cước và bảo hiểm quốc tế sau cửa khẩu xuất đã gồm trong giá, có chứng từ tách riêng, tổng 1.600 USD. Không điều chỉnh khác. Dùng tỷ giá 25.000 đồng/USD và thuế suất xuất 4% theo đề. Tính trị giá, thuế và số thuế tính thừa nếu lấy nguyên hóa đơn.",
      ),
      p(
        "(36,400 − 1,600) × 25,000 = 870m VND; duty is 34.8m. The full invoice gives 36.4m in duty, overstating it by 1.6m.",
        "(36.400 − 1.600) × 25.000 = 870 triệu đồng; thuế 34,8 triệu. Nếu lấy nguyên hóa đơn, thuế thành 36,4 triệu, cao hơn 1,6 triệu.",
      ),
    ),
    practice(
      p(
        "Practice 3: Trace duty to actual exports",
        "Bài 3: Đối chiếu thuế nhập với lượng thực xuất",
      ),
      p(
        "A uniform lot of 10,000 inputs had a total customs value of VND 800m and the firm paid import duty at 7.5%. Verified records trace 6,600 inputs to qualifying actual exports, 1,900 to domestic sales and 1,500 to inventory. All refund conditions for the actual exports are met. Find paid duty, potential refund and the duty represented by each remaining bucket.",
        "Lô 10.000 đơn vị nguyên liệu đồng nhất có trị giá hải quan 800 triệu đồng, đã nộp thuế nhập 7,5%. Hồ sơ truy được 6.600 đơn vị vào hàng thực xuất đủ điều kiện, 1.900 vào hàng bán nội địa và 1.500 còn tồn. Giả định đủ điều kiện hoàn đối với phần thực xuất. Tính thuế đã nộp, số đề nghị hoàn và số thuế tương ứng từng nhóm còn lại.",
      ),
      p(
        "Paid duty = 800 × 7.5% = 60m. Exports use 66%, so potential refund is 39.6m. Domestic sales account for 11.4m; stock accounts for 9m, with no current export refund for either. Check: 39.6 + 11.4 + 9 = 60.",
        "Thuế đã nộp = 800 × 7,5% = 60 triệu. Phần thực xuất chiếm 66%, đề nghị hoàn 39,6 triệu. Nội địa tương ứng 11,4 triệu; tồn kho 9 triệu, chưa hoàn theo diện xuất khẩu cho hai nhóm này. Đối chiếu: 39,6 + 11,4 + 9 = 60.",
      ),
    ),
  ],
};

const excise: Topic = {
  key: "sct-calculation-workshop",
  title: p(
    "Calculation workshop: Special consumption tax",
    "Luyện tính thuế tiêu thụ đặc biệt",
  ),
  concept: p(
    "Find whether the quoted amount already includes SCT or VAT. An included percentage is removed by division; subtraction using the percentage of the gross receipt gives the wrong base. For taxable imported goods, keep border SCT separate from SCT on domestic resale. For inputs used in exports, track the amount attributable to actual export separately from any credit for goods sold domestically.",
    "Xác định giá đề cho đã gồm TTĐB hay GTGT chưa. Muốn tách khoản thuế tỷ lệ đã nằm trong giá, dùng phép chia; lấy tỷ lệ nhân vào nguyên giá thu rồi trừ sẽ sai căn cứ. Với hàng nhập chịu TTĐB, tách số thuế khâu nhập khỏi số tính ở khâu bán trong nước. Với nguyên liệu dùng cho hàng xuất, theo dõi riêng phần gắn với hàng thực xuất và phần khấu trừ đối với hàng bán nội địa.",
  ),
  method: ps(
    p(
      "For a domestic price inclusive of both taxes and no other adjustment, remove VAT first, then divide by 1 plus the SCT rate. In the border case below, SCT applies to the customs value plus duty payable. For domestic resale of the imported goods, the supported import SCT deduction is limited to the paid SCT on units actually sold and to the calculated SCT on those sales. Do not pull remaining stock into the current deduction.",
      "Với giá nội địa đã gồm cả hai sắc thuế và không có điều chỉnh khác, tách GTGT trước, rồi chia cho 1 cộng thuế suất TTĐB. Trong ca nhập khẩu dưới đây, tính TTĐB trên trị giá hải quan cộng thuế nhập phải nộp. Khi bán lại trong nước, số TTĐB nhập khẩu được khấu trừ giới hạn theo thuế đã nộp của lượng thực bán và số TTĐB tính trên phần bán đó. Không đưa hàng tồn vào khấu trừ kỳ hiện tại.",
    ),
    sct.bases,
    sct.rates,
    sct.domestic,
    sct.credit,
    sct.repaymentDecree,
  ),
  example: ps(
    named(
      p(
        "A. Karaoke revenue is more than the room charge.",
        "A. Doanh thu karaoke không chỉ có tiền phòng.",
      ),
      p(
        "Room charges and accompanying food are 110m and 33m VND before VAT, both including SCT. The Article 8 rate is 30%. The combined SCT-inclusive amount is 143m; the SCT base is 143 ÷ 1.30 = 110m, and SCT is 33m. Separately listing the accompanying food on the invoice does not take it out of the SCT calculation for this package.",
        "Tiền phòng và ăn uống đi kèm lần lượt 110 và 33 triệu đồng chưa GTGT nhưng đã gồm TTĐB. Thuế suất theo Điều 8 là 30%. Tổng tiền đã có TTĐB là 143 triệu; giá tính thuế 143 ÷ 1,30 = 110 triệu, TTĐB là 33 triệu. Ghi ăn uống thành dòng riêng trên hóa đơn không loại khoản này khỏi giá tính TTĐB của gói.",
      ),
    ),
    named(
      p(
        "B. Same receipt across a rate change.",
        "B. Cùng giá thu nhưng khác thời điểm tính thuế.",
      ),
      p(
        "Two equivalent domestic beer sales have different tax points, one in December 2026 and one in January 2027. Each receipt is 330m before VAT, including SCT. At 65%, base and tax in 2026 are 200m and 130m. At the scheduled 70% in 2027, base and tax are approximately 194.12m and 135.88m. At a fixed tax-inclusive price, the tax rises by about 5.88m and the pre-SCT amount falls by the same amount.",
        "Hai giao dịch bán bia nội địa tương đương có thời điểm tính thuế ở tháng 12/2026 và tháng 01/2027. Mỗi giao dịch thu 330 triệu chưa GTGT, đã gồm TTĐB. Mức 65% cho giá tính thuế 200 triệu và thuế 130 triệu trong 2026. Với mức 70% theo biểu 2027, giá tính thuế khoảng 194,12 triệu, thuế khoảng 135,88 triệu. Giữ nguyên giá đã gồm thuế, số thuế tăng khoảng 5,88 triệu và phần giá chưa TTĐB giảm tương ứng.",
      ),
    ),
  ),
  task: p(
    "**1. Separate VAT and SCT in a package.** A licensed karaoke operator collects 198m VND for room use and 59.4m for accompanying food and drinks, both including VAT at the stipulated 10% and SCT at 30%. No other price components. Find the total before VAT, SCT base, SCT and output VAT.",
    "**1. Tách GTGT và TTĐB trong giá gói.** Cơ sở karaoke có giấy phép thu 198 triệu đồng tiền phòng và 59,4 triệu tiền đồ ăn, thức uống đi kèm; cả hai đã gồm GTGT 10% theo đề và TTĐB 30%. Giá không có cấu phần khác. Tính tổng chưa GTGT, giá tính TTĐB, tiền TTĐB và GTGT đầu ra.",
  ),
  answer: p(
    "Total customer receipt 257.4m. Remove VAT: 257.4 ÷ 1.10 = 234m; VAT is 23.4m. Then divide 234 by 1.30 to find the 180m SCT base; SCT is 54m. Check: 180 + 54 + 23.4 = 257.4.",
    "Tổng khách trả 257,4 triệu. Tách GTGT: 257,4 ÷ 1,10 = 234 triệu; GTGT 23,4 triệu. Chia tiếp 234 cho 1,30, giá tính TTĐB là 180 triệu và TTĐB 54 triệu. Đối chiếu: 180 + 54 + 23,4 = 257,4.",
  ),
  morePractice: [
    practice(
      p(
        "Practice 2: Import and resell beer",
        "Bài 2: Nhập khẩu và bán lại bia",
      ),
      p(
        "In December 2026 an importer pays duty of 30m VND on a uniform 1,000-unit beer lot with 300m customs value. No other border duties. It sells 600 units in December for 396m before VAT including SCT; assume that price satisfies applicable valuation rules. All credit evidence is valid. Calculate border SCT, gross and net resale SCT, and paid SCT still represented by stock. Beer SCT is 65%.",
        "Tháng 12/2026, doanh nghiệp nhập lô bia đồng nhất 1.000 đơn vị, trị giá 300 triệu đồng và nộp thuế nhập 30 triệu. Không có thuế nhập bổ sung. Bán 600 đơn vị trong tháng với giá 396 triệu chưa GTGT, đã gồm TTĐB; giả định giá đáp ứng quy định. Chứng từ khấu trừ hợp lệ. Tính TTĐB nhập khẩu, TTĐB bán ra trước và sau khấu trừ, và phần thuế đã nộp còn theo dõi trong hàng tồn. Thuế suất bia 65%.",
      ),
      p(
        "Border SCT = (300 + 30) × 65% = 214.5m. Resale base = 396 ÷ 1.65 = 240m; gross resale SCT is 156m. Paid SCT on sold units is 214.5 × 60% = 128.7m, less than gross resale SCT. Net resale due = 27.3m. Stock still represents 85.8m; it is not a deduction this period.",
        "TTĐB nhập khẩu = (300 + 30) × 65% = 214,5 triệu. Giá tính khi bán = 396 ÷ 1,65 = 240 triệu; TTĐB trước khấu trừ 156 triệu. Thuế đã nộp tương ứng lượng bán = 214,5 × 60% = 128,7 triệu, thấp hơn TTĐB đầu ra. Còn nộp khâu bán 27,3 triệu. Hàng tồn tương ứng 85,8 triệu, chưa khấu trừ kỳ này.",
      ),
    ),
    practice(
      p(
        "Practice 3: Match input SCT to exports and domestic sales",
        "Bài 3: Phân bổ TTĐB nguyên liệu cho hàng xuất và hàng bán nội địa",
      ),
      p(
        "A producer paid 90m VND SCT on 1,500 uniform litres of imported taxable ingredients. Verified records match 600 litres to qualifying actual exports, 450 to finished goods sold domestically and 450 to inventory. The domestic use qualifies in full within the prescribed norms, and gross domestic SCT is 50m. Find the refund, domestic deduction, net domestic SCT and stock balance.",
        "Doanh nghiệp nộp 90 triệu đồng TTĐB trên 1.500 lít nguyên liệu nhập chịu thuế, đồng nhất. Hồ sơ truy 600 lít vào hàng thực xuất đủ điều kiện, 450 vào thành phẩm bán trong nước và 450 còn tồn. Phần bán nội địa đủ điều kiện khấu trừ và nằm trong định mức; TTĐB đầu ra trước khấu trừ là 50 triệu. Tính số hoàn, khấu trừ, số thuế nội địa còn nộp và phần theo dõi tồn kho.",
      ),
      p(
        "Each litre represents 0.06m. Potential refund is 600 × 0.06 = 36m; deduction is 450 × 0.06 = 27m; domestic SCT due is 50 − 27 = 23m. Stock represents 27m unclaimed now. The original 90m reconciles to 36 + 27 + 27.",
        "Mỗi lít tương ứng 0,06 triệu. Đề nghị hoàn 600 × 0,06 = 36 triệu; khấu trừ 450 × 0,06 = 27 triệu; TTĐB nội địa còn 50 − 27 = 23 triệu. Hàng tồn còn 27 triệu chưa xử lý. Đối chiếu thuế gốc 90 = 36 + 27 + 27.",
      ),
    ),
  ],
};

const vat: Topic = {
  key: "vat-calculation-workshop",
  title: p(
    "Calculation workshop: Value-added tax",
    "Luyện tính thuế giá trị gia tăng",
  ),
  concept: p(
    "Under the deduction method, output VAT and eligible input VAT are different schedules. A gross receipt must be divided by 1 plus the relevant rate to find the pre-VAT amount. A balance of eligible credit is not automatically a refund. Work the output, then evidence and allocation, then the balance and any separate refund test.",
    "Theo phương pháp khấu trừ, theo dõi GTGT đầu ra và GTGT đầu vào đủ điều kiện ở hai bảng khác nhau. Muốn tìm giá chưa GTGT từ số khách trả, chia cho 1 cộng thuế suất tương ứng. Còn số thuế được khấu trừ không tự động được hoàn. Làm lần lượt: thuế đầu ra, chứng từ và phân bổ đầu vào, rồi số dư và điều kiện hoàn nếu có.",
  ),
  method: ps(
    p(
      "The 8% cases use eligible supplies in December 2026 under Resolution 204; the exclusion check still applies to each line. Keep qualifying 0% exports in taxable turnover when allocating common input. Non-taxable teaching is separate. Verify payment conditions before applying a turnover ratio. For an export refund, first deduct net domestic VAT due from qualifying export input, then test the 300m threshold and only then apply the 10% turnover cap.",
      "Các ca 8% dùng giao dịch đủ điều kiện trong tháng 12/2026 theo Nghị quyết 204; vẫn phải kiểm tra danh mục loại trừ theo từng dòng. Khi phân bổ đầu vào dùng chung, doanh thu xuất khẩu đủ điều kiện 0% nằm trong doanh thu chịu thuế; dạy học không chịu thuế theo dõi riêng. Xét chứng từ thanh toán trước khi áp tỷ lệ. Khi hoàn xuất khẩu, bù trừ thuế nội địa còn phải nộp vào đầu vào xuất khẩu đủ điều kiện, xét ngưỡng 300 triệu rồi mới áp trần 10% doanh thu.",
    ),
    vatRule.scope,
    vatRule.reliefDates,
    vatRule.steel,
    vatRule.allocation,
    vatRule.evidence,
    vatRule.deferred,
    vatClinicLaw.refunds,
  ),
  example: ps(
    named(
      p(
        "A. Gross invoice totals at different rates.",
        "A. Giá đã thuế theo từng mức.",
      ),
      p(
        "An eligible furniture line collects 216m VND at 8%; excluded steel collects 330m at 10%; qualifying fertilizer collects 105m at 5%. Divide each gross amount by its own factor: 1.08, 1.10, 1.05. The bases are 200m, 300m and 100m; tax is 16m, 30m and 5m, total 51m. A separate fully evidenced 180m export adds zero tax but is still taxable turnover.",
        "Đồ gỗ đủ điều kiện thu 216 triệu đồng ở mức 8%; thép bị loại thu 330 triệu ở mức 10%; phân bón đủ điều kiện thu 105 triệu ở mức 5%. Chia lần lượt cho 1,08; 1,10; 1,05. Giá tính thuế là 200, 300, 100 triệu; thuế là 16, 30, 5 triệu, tổng 51 triệu. Lô xuất khác đủ hồ sơ, trị giá 180 triệu, không làm tăng tiền thuế nhưng vẫn thuộc doanh thu chịu thuế.",
      ),
    ),
    named(
      p(
        "B. A goods return and an input credit reversal.",
        "B. Trả hàng và điều chỉnh giảm khấu trừ.",
      ),
      p(
        "Draft output VAT is 40m. A correctly invoiced 8% sale is partly returned that month, with a signed base decrease of 10m. Output tax falls by 0.8m to 39.2m. Draft input credit of 22m includes 3m that lacks the required noncash evidence when due. Reduce the credit to 19m. VAT payable is 20.2m, not 39.2 − 22.",
        "Dự thảo thuế đầu ra là 40 triệu. Một giao dịch 8% đã lập đúng được trả lại một phần trong tháng, giá tính thuế điều chỉnh giảm 10 triệu. Thuế đầu ra giảm 0,8 còn 39,2 triệu. Số đầu vào tạm tính 22 triệu có 3 triệu chưa có chứng từ không dùng tiền mặt khi đến hạn. Giảm số khấu trừ còn 19 triệu. Thuế phải nộp là 20,2 triệu, không phải 39,2 − 22.",
      ),
    ),
    vatClinicLaw.adjustments,
  ),
  task: ps(
    p(
      "**1. Close a mixed sales register.** A deduction-method business has the December 2026 amounts below. Valid input VAT for taxable activities alone is 26m, for teaching alone 4m, and untraceable common VAT is 9m. Payment records are valid for all entries, and there is no opening balance. Find output VAT, allowable credit and net VAT.",
      "**1. Khóa bảng kê có nhiều loại doanh thu.** Doanh nghiệp theo phương pháp khấu trừ có số liệu tháng 12/2026 như bảng. Thuế đầu vào hợp lệ dùng riêng cho hoạt động chịu thuế là 26 triệu, dùng riêng cho dạy học 4 triệu, dùng chung không tách được 9 triệu. Chứng từ thanh toán đầy đủ, không có số dư đầu kỳ. Tính GTGT đầu ra, số được khấu trừ và số phải nộp.",
    ),
    panels(
      [
        p("Sales line", "Dòng bán"),
        p("Amount (million VND)", "Giá trị (triệu đồng)"),
      ],
      [
        [
          p("Eligible furniture, gross", "Đồ gỗ đủ điều kiện, giá đã thuế"),
          p("324", "324"),
        ],
        [
          p("Excluded steel, gross", "Thép không được giảm, giá đã thuế"),
          p("220", "220"),
        ],
        [
          p(
            "Qualifying fertilizer, gross",
            "Phân bón đủ điều kiện, giá đã thuế",
          ),
          p("105", "105"),
        ],
        [
          p(
            "Qualifying export / non-taxable teaching",
            "Xuất khẩu đủ điều kiện / dạy học không chịu thuế",
          ),
          p("400 / 200", "400 / 200"),
        ],
      ],
    ),
  ),
  answer: p(
    "Bases are 300, 200 and 100, with tax of 24, 20 and 5; output is 49m. Taxable turnover is 1,000 including the export. Use 1,000/1,200 on the common 9m to get 7.5m credit. Exclude the 4m dedicated to teaching. Eligible input is 33.5m and VAT payable is 15.5m.",
    "Giá tính thuế 300, 200 và 100; tiền thuế 24, 20 và 5; tổng đầu ra 49 triệu. Doanh thu chịu thuế là 1.000, đã gồm xuất khẩu. Phần dùng chung được khấu trừ 9 × 1.000/1.200 = 7,5 triệu. Không khấu trừ 4 triệu dành riêng cho dạy học. Tổng khấu trừ 33,5 triệu, còn nộp 15,5 triệu.",
  ),
  morePractice: [
    practice(
      p(
        "Practice 2: Review the purchase ledger",
        "Bài 2: Kiểm tra hồ sơ mua vào",
      ),
      p(
        "All purchases are for taxable use. Two same-day cash invoices from one supplier total VND 3.3m and 2.2m gross, both at 10%. A separate deferred purchase contains 4m VAT provisionally deducted; at maturity only 75% of its gross amount has qualifying payment evidence. A different fully eligible input of 12m was already counted. For this exercise, compute the input credit remaining on these entries and the credit recoverable once the rest of the deferred bill is paid by qualifying transfer.",
        "Tất cả khoản mua dùng cho hoạt động chịu thuế. Hai hóa đơn trả tiền mặt cùng ngày, cùng nhà cung cấp, có tổng thanh toán từng hóa đơn 3,3 triệu và 2,2 triệu, cùng thuế suất 10%. Khoản mua trả chậm khác có 4 triệu GTGT đã khấu trừ trước hạn; đến hạn chỉ 75% tổng thanh toán có chứng từ đủ điều kiện. Đã tính một khoản đầu vào khác hợp lệ 12 triệu. Tính số còn được khấu trừ từ các khoản này và số có thể khấu trừ lại khi chuyển khoản hợp lệ phần trả chậm còn thiếu.",
      ),
      p(
        "The cash invoices total 5.5m gross, so the 0.5m VAT is excluded. On the deferred purchase retain 4 × 75% = 3m and reverse 1m at maturity. Closing eligible input is 12 + 3 = 15m. A later qualifying transfer supports only the 1m previously reversed.",
        "Hai hóa đơn tiền mặt cộng 5,5 triệu đã gồm thuế, nên loại 0,5 triệu GTGT. Khoản trả chậm giữ 4 × 75% = 3 triệu, điều chỉnh giảm 1 triệu khi đến hạn. Tổng còn được khấu trừ 12 + 3 = 15 triệu. Chuyển khoản hợp lệ sau đó chỉ khấu trừ lại 1 triệu đã điều chỉnh.",
      ),
    ),
    practice(
      p(
        "Practice 3: Test the export threshold and cap",
        "Bài 3: Xét ngưỡng và trần hoàn xuất khẩu",
      ),
      p(
        "A refund period has qualifying export turnover 2,800m VND, domestic taxable turnover 1,200m, direct eligible export input 275m and eligible shared input 100m. Assume domestic VAT payable after allocating its share is 30m. All other requirements are met. Find the export input, refund and carryforward. Repeat the refund decision if net domestic VAT payable is 50m instead.",
        "Kỳ hoàn có doanh thu xuất khẩu đủ điều kiện 2.800 triệu đồng, doanh thu nội địa chịu thuế 1.200 triệu, đầu vào đủ điều kiện dùng riêng cho xuất khẩu 275 triệu và dùng chung 100 triệu. Giả định sau khi phân bổ phần dùng chung, nội địa còn phải nộp 30 triệu. Đủ điều kiện khác. Tính đầu vào xuất khẩu, số đề nghị hoàn và số kết chuyển. Xét lại nếu GTGT nội địa còn phải nộp là 50 triệu.",
      ),
      p(
        "Export share is 70%. Input is 275 + 70 = 345m. After offset 315m remains, so the 300m threshold passes; the cap is 280m, and 35m carries forward. At net domestic VAT of 50m, only 295m remains, so claim zero and carry 295m. Do not apply the cap to decide whether the threshold is met.",
        "Tỷ lệ xuất khẩu 70%. Đầu vào 275 + 70 = 345 triệu. Sau bù trừ còn 315 triệu, đạt ngưỡng 300; trần 280 triệu nên kết chuyển 35 triệu. Nếu nội địa phải nộp 50 triệu thì chỉ còn 295 triệu, chưa hoàn và kết chuyển 295 triệu. Không lấy trần hoàn để xét có đạt ngưỡng hay không.",
      ),
    ),
  ],
};

export const calculationWorkshops: Partial<Record<string, Topic>> = {
  customs,
  excise,
  vat,
  ...incomeCalculationWorkshops,
};
