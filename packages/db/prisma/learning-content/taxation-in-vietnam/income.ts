import { panels, topic, type Unit } from "./lesson";
import { p } from "./sources";

export const cit: Unit = {
  key: "cit",
  title: p("Corporate income tax", "Thuế thu nhập doanh nghiệp"),
  outcome: p(
    "Reconcile book profit to taxable income, select the rate with evidence, and distinguish exemptions, loss offsets and reductions of tax payable.",
    "Đối chiếu lợi nhuận kế toán với thu nhập tính thuế, chọn thuế suất có căn cứ và phân biệt miễn thu nhập, chuyển lỗ, giảm số thuế phải nộp.",
  ),
  framing: p(
    "Taxable profit and accounting profit measure different things. A reconciliation explains and documents the difference instead of treating the return as another income statement.",
    "Thu nhập tính thuế và lợi nhuận kế toán phục vụ hai mục đích khác nhau. Bảng đối chiếu cần giải thích và chứng minh phần chênh lệch, không chép lại báo cáo kết quả kinh doanh vào tờ khai.",
  ),
  map: p(
    "Work from the ledger to the tax base first, then read the rate and incentive rules, and finally reconcile tax due after provisional payments. Law 33/2026/QH16 was enacted in November and generally starts on 1 January 2027, with specific transition dates. Do not backdate its small-business changes to the 2026 computations.",
    "Đi từ sổ kế toán đến căn cứ tính thuế trước, sau đó chọn thuế suất và kiểm tra ưu đãi, cuối cùng đối chiếu với số đã tạm nộp. Luật 33/2026/QH16 được thông qua tháng 11, có hiệu lực chung từ ngày 01/01/2027 và một số mốc áp dụng riêng. Không đưa thay đổi về doanh nghiệp nhỏ của luật này vào phép tính năm 2026.",
  ),
  sources: [
    "cit",
    "citDecree",
    "citCircular",
    "smallBusiness",
    "incomeRelief",
    "incomeReliefDecree",
    "amendment2027",
  ],
  topics: [
    topic(
      "taxable-income",
      p(
        "From accounting profit to taxable income",
        "Từ lợi nhuận kế toán đến thu nhập tính thuế",
      ),
      p(
        "Revenue is not profit, and profit shown in the accounts is not automatically taxable income. Start with profit before tax in the exercise, add expenses booked but not allowed for tax, remove exempt income if included, and account for timing and permitted losses. Real returns may require separate tracking for activities with special treatment. A permanent difference will not later reverse merely because the company pays the amount; a timing difference can reverse when the recognition condition changes.",
        "Doanh thu không phải lợi nhuận, và lợi nhuận trên sổ chưa chắc bằng thu nhập tính thuế. Trong bài, lấy lợi nhuận trước thuế, cộng chi phí đã ghi sổ nhưng không được trừ, loại thu nhập miễn thuế đã ghi nhận, rồi xét chênh lệch thời điểm và số lỗ được chuyển. Hồ sơ thật có thể phải theo dõi riêng hoạt động áp dụng quy định đặc thù. Chênh lệch vĩnh viễn không đảo chiều chỉ vì sau này doanh nghiệp thanh toán; chênh lệch thời điểm có thể đảo chiều khi đủ điều kiện ghi nhận.",
      ),
      p(
        "Article 9 and its guidance require testing the actual business purpose and supporting records. A purchase subject to the ordinary VND 5 million non-cash documentation requirement is not proved deductible just because it has an invoice. Pending payment and listed exceptions have separate conditions. Keep disallowance and VAT credit decisions in separate columns. When using a tax loss, confirm its origin, remaining balance and eligibility for the period before deducting it.",
        "Điều 9 và văn bản hướng dẫn yêu cầu xem khoản chi thực tế có phục vụ kinh doanh và có đủ chứng từ không. Giao dịch thuộc ngưỡng 5 triệu đồng cần chứng từ thanh toán không dùng tiền mặt theo trường hợp thông thường; có hóa đơn chưa đủ. Khoản chưa đến hạn thanh toán hoặc trường hợp ngoại lệ có điều kiện riêng. Tách cột chi phí không được trừ khỏi cột GTGT không được khấu trừ. Trước khi chuyển lỗ, kiểm tra nguồn lỗ, số còn lại và quyền chuyển vào kỳ đang xét.",
      ),
      p(
        "A 2026 company reports 800 million VND profit before tax, including a 20 million administrative fine booked as an expense. The exercise supplies a verified eligible loss of 100 million VND, with no other adjustments. The reconciliation is 800 + 20 − 100 = 720 million taxable income. The fine remains in the accounts; it is added back on the tax schedule.",
        "Doanh nghiệp năm 2026 có lợi nhuận trước thuế 800 triệu đồng, đã hạch toán 20 triệu đồng tiền phạt hành chính vào chi phí. Bài cho số lỗ đủ điều kiện chuyển là 100 triệu và không có điều chỉnh khác. Thu nhập tính thuế là 800 + 20 − 100 = 720 triệu đồng. Giữ tiền phạt trên sổ kế toán, nhưng cộng lại trên bảng tính thuế.",
      ),
      p(
        "A review confirms only 60 million of the loss remains eligible. What changes on the tax schedule and in the original accounting profit?",
        "Rà soát cho thấy chỉ còn 60 triệu đồng lỗ đủ điều kiện chuyển. Bảng tính thuế và lợi nhuận kế toán ban đầu thay đổi thế nào?",
      ),
      p(
        "The tax base rises to 760 million VND; accounting profit stays 800 million. Revise the loss schedule and carry the revised balance into the return.",
        "Thu nhập tính thuế tăng lên 760 triệu đồng; lợi nhuận kế toán vẫn là 800 triệu. Điều chỉnh bảng theo dõi lỗ và dùng số đã rà soát khi lập tờ khai.",
      ),
    ),
    topic(
      "rates-and-relief",
      p(
        "Rate, exemption and temporary reduction",
        "Thuế suất, miễn thuế và giảm thuế có thời hạn",
      ),
      p(
        "For ordinary corporate cases, Article 10 starts at 20%, with 15% and 17% for qualifying enterprises in the revenue bands up to 3 billion VND and over 3 billion through 50 billion, respectively. These are eligibility bands for the entity, not marginal rates on slices of profit. Implementing rules generally look to the previous period's revenue for rate eligibility; special cases and exclusions apply. A low-revenue exemption under Decree 141 is a separate test. Do not assume that a new or small firm qualifies just from its name or this year's profit.",
        "Điều 10 dùng mức phổ thông 20% cho trường hợp thông thường; 15% và 17% áp cho doanh nghiệp đủ điều kiện theo hai nhóm doanh thu: đến 3 tỷ đồng và trên 3 tỷ đến 50 tỷ đồng. Đây là điều kiện áp thuế suất cho doanh nghiệp, không phải biểu lũy tiến chia lợi nhuận thành nhiều bậc. Hướng dẫn thường lấy doanh thu kỳ trước để xác định thuế suất, có ngoại lệ và đối tượng bị loại. Miễn thuế do doanh thu thấp theo Nghị định 141 là phép kiểm tra khác. Không kết luận theo tên ‘doanh nghiệp nhỏ’ hoặc chỉ dựa vào lợi nhuận năm nay.",
      ),
      p(
        "Select the rate first. Under Resolution 43 and Decree 398, eligible domestic entities with annual revenue no more than 10 billion VND in the relevant 2026 or 2027 year can reduce the CIT payable by 30%, subject to exclusions and the order for existing incentives. That revenue test is not the same as the previous-period rate test. Keep three rows: tax before relief, amount of relief, and tax remaining. Provisional payments are reconciled after this calculation, not treated as business expenses.",
        "Chọn thuế suất trước. Theo Nghị quyết 43 và Nghị định 398, doanh nghiệp, tổ chức trong nước đủ điều kiện với doanh thu năm không quá 10 tỷ đồng của năm 2026 hoặc 2027 tương ứng được giảm 30% số thuế TNDN phải nộp, có trường hợp loại trừ và quy định thứ tự nếu đang hưởng ưu đãi khác. Đây không phải phép xét doanh thu kỳ trước để chọn thuế suất. Ghi ba dòng: thuế trước giảm, số được giảm, thuế còn lại. Số tạm nộp đối chiếu sau, không ghi là chi phí kinh doanh được trừ.",
      ),
      p(
        "A domestic company with 8 billion VND qualifying prior-period revenue and 9 billion in 2026 meets the 17% rate and the 30% relief conditions; assume no exclusions or other incentives. On 720 million taxable income, initial CIT is 122.4 million. Relief is 36.72 million, leaving 85.68 million. The 30% is applied to the tax, not to the revenue or as 30 percentage points off the rate.",
        "Doanh nghiệp trong nước có doanh thu xét thuế suất kỳ trước 8 tỷ và doanh thu năm 2026 là 9 tỷ đồng; giả sử đủ điều kiện 17% và giảm 30%, không thuộc diện loại trừ, không có ưu đãi khác. Thu nhập tính thuế 720 triệu cho thuế trước giảm 122,4 triệu. Giảm 36,72 triệu, còn 85,68 triệu. Mức giảm 30% tính trên số thuế, không tính trên doanh thu và không trừ 30 điểm phần trăm khỏi thuế suất.",
      ),
      p(
        "Keep prior revenue and taxable income unchanged, but current-year revenue is 12 billion VND. What is the new liability before provisional payments?",
        "Giữ nguyên doanh thu kỳ trước và thu nhập tính thuế, nhưng doanh thu năm 2026 là 12 tỷ đồng. Thuế còn bao nhiêu trước khi đối chiếu tạm nộp?",
      ),
      p(
        "122.4 million VND. On the stated assumptions the rate stays 17%, but the 2026 revenue test for the 30% reduction is no longer met.",
        "122,4 triệu đồng. Theo giả định, thuế suất vẫn là 17%, nhưng doanh thu năm 2026 không còn đáp ứng điều kiện giảm 30%.",
      ),
    ),
  ],
  workshop: {
    prompt: panels(
      [
        p("2026 settlement input", "Dữ kiện quyết toán 2026"),
        p("Million VND", "Triệu đồng"),
      ],
      [
        [p("Profit before tax", "Lợi nhuận trước thuế"), p("1,200", "1.200")],
        [
          p(
            "Administrative fine included in expenses",
            "Tiền phạt hành chính đã ghi chi phí",
          ),
          p("50", "50"),
        ],
        [
          p("Verified eligible loss", "Lỗ đủ điều kiện chuyển"),
          p("250", "250"),
        ],
        [p("Provisional CIT paid", "Thuế TNDN đã tạm nộp"), p("100", "100")],
      ],
    ),
    task: p(
      "The company meets the 17% rate and the 30% relief conditions, with no other adjustment. Compute taxable income, initial tax, net tax and balance to pay. Then explain what is not established by a positive balance.",
      "Doanh nghiệp đủ điều kiện thuế suất 17% và giảm 30%, không có điều chỉnh khác. Tính thu nhập tính thuế, thuế trước giảm, số thuế sau giảm và chênh lệch còn nộp. Kết quả dương chưa nói được điều gì?",
    ),
    answer: p(
      "Taxable income 1,000; initial CIT 170; relief 51; net CIT 119; balance 19 million VND. A positive settlement balance does not establish a missed interim payment deadline or a late charge. Those require the quarterly obligations, payment dates and applicable rules.",
      "Thu nhập tính thuế 1.000; thuế trước giảm 170; giảm 51; thuế sau giảm 119; còn nộp 19 triệu đồng. Số còn nộp dương không chứng minh vi phạm thời hạn tạm nộp hay phát sinh tiền chậm nộp. Muốn kết luận phải xem nghĩa vụ từng quý, ngày nộp và quy định áp dụng.",
    ),
  },
};

export const pit: Unit = {
  key: "pit",
  title: p("Personal income tax", "Thuế thu nhập cá nhân"),
  outcome: p(
    "Classify the person and income category, compute resident employment tax by bands, and distinguish withholding from final settlement.",
    "Xác định tình trạng cư trú và loại thu nhập, tính thuế tiền lương cá nhân cư trú theo từng bậc, phân biệt khấu trừ với quyết toán.",
  ),
  framing: p(
    "Personal income tax (PIT) is not one payroll rate. Residency, income type and the tax period determine which rules apply before any standard deduction or band is used.",
    "Thuế TNCN không có một thuế suất chung cho tiền lương. Phải xác định tình trạng cư trú, loại thu nhập và kỳ tính thuế trước khi dùng khoản giảm trừ hay biểu thuế.",
  ),
  map: p(
    "Begin with scope and deductions, then trace the marginal schedule and reconcile withholding. These numerical drills are for resident employment income; business income is a distinct regime. The newly enacted changes for choosing a method for business income under Law 33/2026/QH16 apply from the 2027 period, not to these 2026 wages.",
    "Bắt đầu với phạm vi và giảm trừ, sau đó tính theo biểu lũy tiến và đối chiếu khấu trừ. Bài tính chỉ xét tiền lương, tiền công của cá nhân cư trú; thu nhập kinh doanh theo chế độ riêng. Quy định mới về lựa chọn phương pháp tính thuế đối với thu nhập kinh doanh theo Luật 33/2026/QH16 áp từ kỳ 2027, không áp cho tiền lương năm 2026 trong bài.",
  ),
  sources: [
    "pit",
    "pitDecree",
    "pitCircular",
    "deductions",
    "incomeRelief",
    "amendment2027",
  ],
  topics: [
    topic(
      "residence-and-deductions",
      p(
        "Residency and the employment tax base",
        "Cư trú và căn cứ tính thuế tiền lương",
      ),
      p(
        "Residency affects the scope of income and the method of calculation. Verify presence, residence evidence and any relevant treaty issues rather than inferring residency from nationality or the employer's address. Wages and salaries have a different tax basis from business income, investment income and transfers. Distinguish gross receipts, income subject to tax, income after allowable deductions, and tax withheld. A payroll transfer is not necessarily the taxable base.",
        "Tình trạng cư trú ảnh hưởng đến phạm vi thu nhập và cách tính. Kiểm tra thời gian hiện diện, chứng từ nơi ở và điều ước nếu liên quan; không suy ra từ quốc tịch hay địa chỉ công ty. Tiền lương, tiền công có căn cứ tính khác thu nhập kinh doanh, đầu tư và chuyển nhượng. Phân biệt tổng thu, thu nhập chịu thuế, thu nhập sau giảm trừ và số đã khấu trừ. Số tiền nhận qua ngân hàng không nhất thiết là căn cứ tính thuế.",
      ),
      p(
        "For the 2026 resident employment period, the family deduction is 15.5 million VND per month for the taxpayer and 6.2 million per eligible dependent per month. The examples give eligible insurance already verified; they do not calculate insurance from gross salary. Apply eligibility and period rules to each deduction. A business-income relief is not a payroll deduction. Article 29 makes the law generally effective from 1 July 2026, while its resident wage and business income rules apply from the 2026 tax period.",
        "Trong kỳ tính thuế 2026, giảm trừ gia cảnh với cá nhân cư trú là 15,5 triệu đồng mỗi tháng cho bản thân và 6,2 triệu đồng mỗi tháng cho mỗi người phụ thuộc đủ điều kiện. Bài cho sẵn bảo hiểm được trừ, không tính bảo hiểm từ lương gộp. Mỗi khoản trừ phải đúng đối tượng và đúng kỳ. Giảm thuế cho thu nhập kinh doanh không phải khoản giảm trừ lương. Điều 29 quy định luật có hiệu lực chung từ 01/07/2026, nhưng quy định về tiền lương, tiền công và thu nhập kinh doanh của người cư trú áp dụng từ kỳ tính thuế năm 2026.",
      ),
      p(
        "In November 2026, a confirmed resident has 40 million VND of income subject to employment tax before deductions, 2 million eligible insurance and one verified dependent. The monthly base is 40 − 2 − 15.5 − 6.2 = 16.3 million VND. No other deduction is assumed.",
        "Tháng 11/2026, cá nhân cư trú có thu nhập chịu thuế từ tiền lương trước giảm trừ là 40 triệu đồng, bảo hiểm được trừ 2 triệu và một người phụ thuộc đủ điều kiện. Thu nhập tính thuế tháng là 40 − 2 − 15,5 − 6,2 = 16,3 triệu đồng. Bài không giả định khoản giảm trừ nào khác.",
      ),
      p(
        "Keep the salary and insurance. No dependent qualifies for that month. Compute the new base and explain why the tax does not rise by exactly 6.2 million.",
        "Giữ nguyên tiền lương và bảo hiểm nhưng tháng này không có người phụ thuộc đủ điều kiện. Tính lại thu nhập tính thuế và giải thích vì sao số thuế không tăng đúng 6,2 triệu đồng.",
      ),
      p(
        "The base is 22.5 million VND. The 6.2 million reduction was a deduction from income, not from tax; the actual change depends on the relevant marginal bands.",
        "Thu nhập tính thuế là 22,5 triệu đồng. 6,2 triệu là khoản trừ khỏi thu nhập, không phải trừ trực tiếp vào tiền thuế; chênh lệch thuế phụ thuộc các bậc chịu thuế.",
      ),
    ),
    topic(
      "bands-and-withholding",
      p(
        "Marginal bands and settlement",
        "Tính lũy tiến từng phần và quyết toán",
      ),
      p(
        "A progressive schedule divides the base into slices, each with its own marginal rate. A person just over a threshold pays the higher rate only on the excess, not on the whole base. Average tax over the taxable base is not the highest marginal rate. Monthly withholding is a payment during the year; settle against the annual liability using the relevant annual brackets and verified amounts already withheld. Use the monthly table only for the stated monthly exercise, not to recreate annual tax by summing uneven months.",
        "Biểu lũy tiến từng phần chia căn cứ tính thuế thành các khoảng, mỗi khoảng chịu một mức. Khi vừa vượt ngưỡng, chỉ phần vượt chịu mức cao hơn, không phải toàn bộ thu nhập. Thuế suất bình quân trên thu nhập tính thuế không bằng mức biên cao nhất. Số khấu trừ hằng tháng là tiền nộp trong năm; khi quyết toán dùng ngưỡng năm và đối chiếu số thực tế đã khấu trừ. Bảng tháng chỉ dùng cho bài tháng; không cộng cơ học thuế từng tháng để thay phép tính năm khi thu nhập không đều.",
      ),
      panels(
        [
          p(
            "2026 resident employment tax",
            "Thuế tiền lương cá nhân cư trú năm 2026",
          ),
          p("Annual band (million VND)", "Bậc năm (triệu đồng)"),
          p("Marginal rate", "Thuế suất biên"),
        ],
        [
          [
            p("Monthly: up to 10", "Tháng: đến 10"),
            p("Up to 120", "Đến 120"),
            p("5%", "5%"),
          ],
          [
            p("Over 10 through 30", "Trên 10 đến 30"),
            p("Over 120 through 360", "Trên 120 đến 360"),
            p("10%", "10%"),
          ],
          [
            p("Over 30 through 60", "Trên 30 đến 60"),
            p("Over 360 through 720", "Trên 360 đến 720"),
            p("20%", "20%"),
          ],
          [
            p("Over 60 through 100", "Trên 60 đến 100"),
            p("Over 720 through 1,200", "Trên 720 đến 1.200"),
            p("30%", "30%"),
          ],
          [
            p("Over 100", "Trên 100"),
            p("Over 1,200", "Trên 1.200"),
            p("35%", "35%"),
          ],
        ],
      ),
      p(
        "On the 16.3 million VND November base, tax is 10 × 5% + 6.3 × 10% = 1.13 million VND. Applying 10% to the whole base instead gives 1.63 million, overstating tax by 0.50 million. Record both the base and the breakdown so the result can be checked.",
        "Trên căn cứ 16,3 triệu đồng tháng 11, số thuế là 10 × 5% + 6,3 × 10% = 1,13 triệu đồng. Nếu lấy 16,3 nhân cả 10% thì ra 1,63 triệu, cao hơn 0,50 triệu. Ghi cả căn cứ và phần tính theo từng bậc để đối chiếu.",
      ),
      p(
        "Use a 31 million VND monthly taxable base. What is the total tax, and how much comes from band three?",
        "Thu nhập tính thuế tháng là 31 triệu đồng. Tổng thuế bao nhiêu, trong đó bậc ba đóng góp bao nhiêu?",
      ),
      p(
        "2.7 million VND: 0.5 in band one, 2.0 in band two, and 0.2 in band three. Only the 1 million above 30 is multiplied by 20%.",
        "2,7 triệu đồng: bậc một 0,5; bậc hai 2,0; bậc ba 0,2. Chỉ 1 triệu vượt mốc 30 chịu thuế suất 20%.",
      ),
    ),
  ],
  workshop: {
    prompt: p(
      "A confirmed resident has 520 million VND of 2026 wages subject to tax before deductions, 24 million verified eligible insurance, and one eligible dependent for all 12 months. Payroll withheld 16 million. No other allowances or deductions are assumed.",
      "Cá nhân cư trú có 520 triệu đồng tiền lương chịu thuế năm 2026 trước giảm trừ, 24 triệu bảo hiểm đủ điều kiện và một người phụ thuộc đủ điều kiện cả 12 tháng. Đã khấu trừ 16 triệu đồng. Không giả định khoản giảm trừ nào khác.",
    ),
    task: p(
      "Compute the annual base and tax, reconcile the withholding, and explain why the 30% business-income relief is not used.",
      "Tính thu nhập tính thuế và tiền thuế năm, đối chiếu số đã khấu trừ và giải thích vì sao không áp mức giảm 30% cho thu nhập kinh doanh.",
    ),
    answer: p(
      "Taxable income: 520 − 24 − 186 − 74.4 = 235.6 million VND. Annual tax: 120 × 5% + 115.6 × 10% = 17.56 million. The difference is 1.56 million payable in the simplified settlement. The relief referenced in Resolution 43 applies to qualifying business income, not to the wages in this case.",
      "Thu nhập tính thuế: 520 − 24 − 186 − 74,4 = 235,6 triệu đồng. Thuế năm: 120 × 5% + 115,6 × 10% = 17,56 triệu. Chênh lệch còn nộp là 1,56 triệu trong bài. Nghị quyết 43 giảm thuế đối với thu nhập kinh doanh đủ điều kiện, không áp vào tiền lương trong tình huống này.",
    ),
  },
};
