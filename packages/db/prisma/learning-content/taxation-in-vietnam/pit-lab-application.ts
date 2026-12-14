import { panels, topic } from "./lesson";
import { pitFigure, pitLabLaw as l } from "./pit-lab";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

export const pitApplicationTopics = [
  topic(
    "pit-investment-and-property",
    p(
      "Investment income, securities and property transfers",
      "Đầu tư vốn, chứng khoán và chuyển nhượng bất động sản",
    ),
    ps(
      p(
        "**Classify the receipt before looking for a rate.** For a resident, ordinary cash dividends and interest received from a private loan to a company are investment income at 5% of the taxable receipt. Repayment of loan principal is not interest. Qualifying personal deposit interest at a credit institution is exempt under Article 4(6). Do not transfer that exemption to an ordinary company loan; the money may arrive in the same bank account, but the underlying contract differs. For ordinary cash payments, the payer generally withholds investment PIT; stock dividends can instead defer investment PIT until transfer under Decree 253 Article 52(4), when securities transfer PIT can also arise.",
        "**Phân loại khoản nhận trước khi tra thuế suất.** Cá nhân cư trú nhận cổ tức tiền mặt thông thường và lãi cho doanh nghiệp vay theo hợp đồng thì tính 5% trên khoản thu nhập đầu tư vốn chịu thuế. Tiền hoàn gốc không phải lãi vay. Lãi tiền gửi cá nhân đủ điều kiện tại tổ chức tín dụng được miễn theo khoản 6 Điều 4. Không áp miễn cho lãi cho doanh nghiệp vay; tiền có thể vào cùng tài khoản nhưng căn cứ hợp đồng khác nhau. Với khoản trả bằng tiền thông thường, bên trả thường khấu trừ thuế đầu tư vốn. Với cổ tức bằng cổ phiếu, thuế đầu tư vốn có thể phát sinh khi chuyển nhượng theo khoản 4 Điều 52 Nghị định 253, đồng thời có thể phát sinh thuế chuyển nhượng chứng khoán.",
      ),
      p(
        "**Selling an asset changes the tax base.** An ordinary securities sale is taxed at 0.1% of the transfer price per transaction, not of the gain; a loss from buying and selling a listed share does not make that PIT zero. For an ordinary non-securities capital contribution transfer, apply 20% to the documented gain after purchase price and qualifying related costs. When purchase price and related costs cannot be established under the law, Article 13 instead uses 2% of the transfer price; this is not an elective comparison. Keep these apart from a real-estate transfer, generally 2% on the legally determined transfer price, not on the owner's profit.",
        "**Bán tài sản thì căn cứ tính thuế thay đổi.** Chuyển nhượng chứng khoán thông thường tính 0,1% trên giá chuyển nhượng từng lần, không tính trên lãi; bán cổ phiếu niêm yết bị lỗ vẫn có thể phải nộp khoản thuế này. Chuyển nhượng phần vốn góp không phải chứng khoán thông thường tính 20% trên phần chênh lệch có hồ sơ, sau khi trừ giá mua và chi phí liên quan đủ điều kiện. Nếu không xác định được giá mua và chi phí liên quan theo quy định, Điều 13 áp 2% trên giá chuyển nhượng; không phải chọn cách cho số thuế thấp hơn. Chuyển nhượng bất động sản lại thường tính 2% trên giá chuyển nhượng xác định theo luật, không theo lợi nhuận của chủ tài sản.",
      ),
      l.investments,
      l.transactions,
    ),
    ps(
      pitFigure("investments"),
      p(
        "For ordinary real estate, first check the statutory valuation rule; the written price is not always controlling, notably where it is missing or below the applicable legal benchmark. Then test exemptions. The family exemption applies only to listed relationships with the relevant proof. The ordinary sole-home exemption requires the qualifying existing residential property to be the only one in Vietnam, held for at least 183 days and transferred in full. This 183-day ownership condition is different from a residency day count. Rental income belongs to a separate business regime, not to the transfer calculation.",
        "Với bất động sản thông thường, trước hết xem quy tắc xác định giá tính thuế; giá hợp đồng không phải lúc nào cũng là căn cứ, nhất là khi không ghi giá hoặc thấp hơn mức theo quy định. Tiếp đó xét miễn. Miễn cho giao dịch trong gia đình chỉ áp với quan hệ được liệt kê và có hồ sơ chứng minh. Miễn đối với nhà, đất ở duy nhất trong trường hợp thông thường đòi hỏi tài sản ở đủ điều kiện là duy nhất tại Việt Nam, đã có quyền ít nhất 183 ngày và chuyển nhượng toàn bộ. Mốc sở hữu 183 ngày này khác với số ngày có mặt để xét cư trú. Doanh thu cho thuê theo chế độ kinh doanh riêng, không đưa vào phép tính chuyển nhượng.",
      ),
    ),
    p(
      "A listed share bought for 180 million VND sells for 160 million. Securities PIT remains 0.16 million despite the investment loss. In a separate transaction, a resident sells a non-securities capital contribution for 500 million, with verified basis 380 and deductible costs 20; the taxable gain is 100 and PIT is 20. These are not two methods for the same asset.",
      "Cổ phiếu niêm yết mua 180 triệu đồng, bán được 160 triệu. Thuế chuyển nhượng chứng khoán vẫn là 0,16 triệu dù bị lỗ. Trong giao dịch khác, cá nhân cư trú bán phần vốn góp không phải chứng khoán với giá 500 triệu, có giá vốn 380 và chi phí được trừ 20; thu nhập tính thuế là 100, thuế là 20. Đây không phải hai cách để chọn cho cùng tài sản.",
    ),
    p(
      "A resident in Hồ Chí Minh City has these December 2026 amounts, in million VND: cash dividend 32, ordinary company-loan interest 24, qualifying bank deposit interest 14, listed shares sold for 250 (original cost 300), and a sale of her only existing home at a verified statutory price of 2,800 after holding it for 120 days. The whole home was sold to an unrelated buyer. Compute PIT on each line and the comparison total. How would the home line change if held 200 days and all other sole-home conditions were documented?",
      "Cá nhân cư trú tại TP.HCM trong tháng 12/2026 có các khoản (triệu đồng): cổ tức tiền mặt 32, lãi cho doanh nghiệp vay 24, lãi tiền gửi đủ điều kiện miễn 14, bán cổ phiếu niêm yết giá 250 (giá mua 300) và bán căn nhà ở hiện hữu duy nhất với giá tính thuế đã xác định là 2.800 sau khi có quyền 120 ngày. Bán cả căn cho người không có quan hệ thuộc diện miễn. Tính thuế từng dòng và tổng để đối chiếu. Nếu đã có quyền 200 ngày và có hồ sơ chứng minh các điều kiện khác của nhà ở duy nhất thì dòng này thay đổi thế nào?",
    ),
    p(
      "Dividend tax is 1.6; company-loan interest tax is 1.2; eligible deposit interest contributes zero. Securities PIT is 250 × 0.1% = 0.25. The home fails the 183-day holding test: 2,800 × 2% = 56. Total 59.05 million across the separate liabilities. With 200 days and the remaining conditions met, the home transfer is exempt; total only 3.05. No wage deduction or salary withholding changes these separate amounts.",
      "Thuế cổ tức 1,6; thuế lãi cho công ty vay 1,2; lãi tiền gửi đủ điều kiện không phát sinh thuế. Thuế chứng khoán là 250 × 0,1% = 0,25. Nhà chưa đủ 183 ngày: 2.800 × 2% = 56. Tổng các nghĩa vụ riêng là 59,05 triệu. Có quyền 200 ngày và đủ điều kiện còn lại thì miễn thuế nhà; tổng chỉ còn 3,05. Giảm trừ và khấu trừ thuế lương không làm đổi các số này.",
    ),
  ),
  topic(
    "pit-business-and-rental",
    p(
      "Resident business PIT and property rental: Pick the right base",
      "Thuế TNCN kinh doanh và cho thuê bất động sản: chọn đúng căn cứ",
    ),
    ps(
      p(
        "**Separate business revenue from wages and from business profit.** For 2026, the ordinary resident business threshold is VND 1 billion of annual revenue under amended Decree 68. It is not a deduction from salary. Above the threshold through VND 3 billion, an ordinary eligible resident business can compare the turnover-percentage route with the profit-based route (subject to method and filing rules). The former applies the activity rate to the qualifying turnover above the threshold. The latter applies a statutory rate to the full eligible revenue less allowable documented costs, not to profit less another VND 1 billion. Under Article 7(2) the profit-based rate is 15% up to VND 3 billion of revenue, 17% above 3 through 50 billion, and 20% above 50 billion. The case uses one business activity and a lawful 2026 method choice.",
        "**Phân biệt doanh thu kinh doanh với tiền lương và lợi nhuận kinh doanh.** Với kỳ 2026, ngưỡng thông thường của cá nhân cư trú kinh doanh là 1 tỷ đồng doanh thu năm theo Nghị định 68 đã sửa đổi. Đây không phải khoản giảm trừ lương. Trên ngưỡng đến 3 tỷ đồng, hoạt động kinh doanh thông thường đủ điều kiện có thể so sánh cách tính theo tỷ lệ trên doanh thu với cách tính trên thu nhập, theo điều kiện về phương pháp và kê khai. Cách thứ nhất nhân thuế suất của ngành với phần doanh thu tính thuế vượt ngưỡng. Cách thứ hai dùng toàn bộ doanh thu đủ điều kiện trừ chi phí hợp lệ có hồ sơ, không trừ thêm 1 tỷ đồng vào phần chênh lệch đó. Theo khoản 2 Điều 7, thuế suất theo thu nhập là 15% khi doanh thu đến 3 tỷ; 17% khi trên 3 đến 50 tỷ; 20% nếu trên 50 tỷ. Bài chỉ có một hoạt động kinh doanh và có quyền lựa chọn hợp lệ trong năm 2026.",
      ),
      p(
        "**Ordinary property rental is a distinct rule.** For real-estate letting other than accommodation, resident PIT is 5% on annual rental revenue above the VND 1 billion threshold in the ordinary case. Do not subtract that threshold for each contract. The lessor normally reconciles annual revenue across contracts; where the tenant files and pays on the lessor's behalf, identify and document the part of the allowance used on each selected contract. If VAT is due for ordinary rental, the ordinary 5% turnover rate uses the full taxable turnover, not just the excess. Do not report the VAT as PIT or subtract it as wage withholding.",
        "**Cho thuê bất động sản thông thường có quy tắc riêng.** Với cho thuê bất động sản không phải lưu trú, TNCN của cá nhân cư trú trong trường hợp thông thường bằng 5% phần doanh thu năm vượt 1 tỷ đồng. Không trừ 1 tỷ cho từng hợp đồng. Bên cho thuê thường cộng doanh thu năm của các hợp đồng; nếu bên thuê khai, nộp thay thì xác định và ghi rõ phần ngưỡng phân bổ cho từng hợp đồng được chọn. Nếu phát sinh GTGT khi cho thuê thông thường, tỷ lệ 5% tính trên toàn bộ doanh thu tính GTGT, không chỉ phần vượt. Không ghi GTGT thành TNCN hay trừ như tiền đã khấu trừ trên lương.",
      ),
      l.business,
      l.rental,
      l.threshold,
    ),
    ps(
      pitFigure("business"),
      p(
        "**Check temporary relief and the tax year separately.** Under Decree 398, qualifying resident business income in 2026 or 2027 receives a 30% reduction of PIT payable when annual business revenue in the relevant year is at most VND 10 billion. Apply it to business PIT only, not wage tax or VAT. This 10 billion test is different from the business-method threshold: Law 33 changes the statutory upper limit for eligible method choice from 3 to 10 billion from the 2027 tax period. Do not treat provisional collection in 2026, the 30% relief, or the 2027 law as changing the 2026 method choice in this example.",
        "**Kiểm tra riêng chính sách giảm theo từng năm.** Theo Nghị định 398, cá nhân cư trú kinh doanh đủ điều kiện được giảm 30% số TNCN kinh doanh phải nộp năm 2026 hoặc 2027 nếu doanh thu kinh doanh của năm tương ứng không quá 10 tỷ đồng. Giảm trên TNCN kinh doanh, không giảm thuế lương hay GTGT. Ngưỡng 10 tỷ này khác với ngưỡng chọn phương pháp: Luật 33 nâng giới hạn lựa chọn từ 3 lên 10 tỷ từ kỳ tính thuế 2027. Không dùng cách tạm nộp năm 2026, chính sách giảm 30% hay luật từ 2027 để đổi điều kiện chọn phương pháp của ví dụ năm 2026.",
      ),
      l.relief,
      l.future,
    ),
    p(
      "A resident repair-service business with no materials included makes 2,400 million VND in 2026. After review, allowable expenses are 2,280. Assume it may select either method, the statutory turnover percentage is 2% and it qualifies for 30% off business PIT. Turnover method: (2,400 − 1,000) × 2% = 28; after relief 19.6. Profit method: (2,400 − 2,280) × 15% = 18; after relief 12.6. Do not claim the lower amount without meeting the chosen method's documentation and filing rules.",
      "Cá nhân cư trú cung cấp dịch vụ sửa chữa không bao thầu vật tư có doanh thu 2.400 triệu đồng năm 2026; chi phí được trừ đã kiểm tra là 2.280. Giả định được lựa chọn một trong hai phương pháp, tỷ lệ tính trên doanh thu là 2% và đủ điều kiện giảm 30% TNCN kinh doanh. Theo doanh thu: (2.400 − 1.000) × 2% = 28; sau giảm còn 19,6. Theo thu nhập: (2.400 − 2.280) × 15% = 18; sau giảm còn 12,6. Không kê số thấp hơn nếu chưa đáp ứng hồ sơ và quy định khai của phương pháp đã chọn.",
    ),
    p(
      "A resident rents two premises in Huế and Đà Nẵng, neither used for an accommodation service. Relevant annual rental turnover for 2026 is 950 and 460 million VND respectively, with no other business turnover. Assume ordinary rates, self-filing and qualifying 30% relief. Compute rental PIT before and after relief and calculate VAT separately. Recompute both if only the 950 million lease existed for the year.",
      "Cá nhân cư trú cho thuê hai mặt bằng ở Huế và Đà Nẵng, không cung cấp dịch vụ lưu trú. Doanh thu cho thuê trong năm 2026 lần lượt là 950 và 460 triệu đồng, không có doanh thu kinh doanh khác. Áp trường hợp thông thường, cá nhân tự khai và đủ điều kiện giảm 30%. Tính TNCN cho thuê trước, sau giảm và tính riêng GTGT. Tính lại cả hai nếu cả năm chỉ có hợp đồng 950 triệu.",
    ),
    p(
      "Total rental turnover is 1,410. Deduct the threshold once: (1,410 − 1,000) × 5% = 20.5 million PIT. Relief is 6.15; PIT after relief is 14.35. VAT uses the full 1,410 × 5% = 70.5 and does not enter the PIT relief calculation. At 950 alone, neither ordinary rental PIT nor rental VAT is due in this case.",
      "Tổng doanh thu cho thuê là 1.410. Chỉ trừ ngưỡng một lần: (1.410 − 1.000) × 5% = 20,5 triệu đồng TNCN. Giảm 6,15, còn 14,35. GTGT tính trên toàn bộ 1.410 × 5% = 70,5 và không đưa vào phép giảm TNCN. Nếu chỉ có 950 thì trong bài không phát sinh TNCN hay GTGT cho thuê.",
    ),
  ),
  topic(
    "pit-multisource-capstone",
    p(
      "Capstone: Reconcile wages, rent and investment income",
      "Bài tổng hợp: đối chiếu thuế lương, cho thuê và đầu tư",
    ),
    ps(
      p(
        "Build separate schedules by category. For wages, match the payers to the same calendar year, combine the eligible gross wage income, claim the personal deduction once and test each dependent and expense. Calculate the liability before subtracting salary withholding. In parallel, calculate business PIT from its own annual turnover or income rules and separate taxes on investment and securities transactions. A total across schedules is useful for audit, but it does not create one return or allow wage credits to be shifted to another category.",
        "Lập bảng riêng theo nhóm thu nhập. Với lương, đối chiếu cùng năm dương lịch, cộng thu nhập lương trước khấu trừ, tính giảm trừ bản thân một lần và xét từng người phụ thuộc, từng khoản chi. Tính nghĩa vụ rồi mới trừ thuế lương đã khấu trừ. Song song, tính TNCN kinh doanh theo quy tắc doanh thu hoặc thu nhập riêng; tính thuế đầu tư và chứng khoán theo giao dịch. Có thể cộng các bảng để đối chiếu, nhưng không gộp thành một tờ khai hay chuyển số đã khấu trừ trên lương sang nhóm khác.",
      ),
      l.wages,
      l.settlement,
      l.investments,
      l.business,
    ),
    ps(
      pitFigure("close"),
      p(
        "At the end, check that withholding plus separately paid amounts plus any balance equals the sum of the computed PIT liabilities, if none are overpaid. If one schedule is overpaid, label it and check the relevant refund or offset procedure rather than treating it as an unrestricted credit. Keep VAT off the PIT reconciliation. Use fictional facts instead of estimating real liabilities from incomplete records.",
        "Cuối cùng, nếu không có khoản nộp thừa, tổng thuế đã khấu trừ, đã nộp riêng và còn phải nộp phải bằng tổng nghĩa vụ TNCN. Nếu một bảng có nộp thừa, ghi rõ và xét thủ tục hoàn hoặc bù trừ theo quy định; không coi đó là khoản được tự do cấn trừ. Không đưa GTGT vào bảng đối chiếu TNCN. Bài dùng dữ kiện giả định đầy đủ, không suy ra nghĩa vụ thật từ hồ sơ thiếu.",
      ),
    ),
    p(
      "If calculated wage PIT is 48 million VND and payroll withheld 45, the wage balance is 3. If a dividend's 2 million tax was fully withheld and a rental liability of 7 is unpaid, the comparison total is 57 but only 10 remains across the two open schedules. The dividend withholding is not another 2 million wage credit.",
      "Nếu thuế lương tính được là 48 triệu đồng và đã khấu trừ 45, phần lương còn nộp 3. Thuế cổ tức 2 triệu đã giữ đủ, còn 7 triệu thuế cho thuê chưa nộp, thì tổng nghĩa vụ là 57 nhưng chỉ còn 10 ở hai bảng chưa tất toán. Không lấy thêm 2 triệu đã giữ trên cổ tức để trừ thuế lương.",
    ),
    ps(
      p(
        "For 2026, close the following schedules for a year-round resident in Cần Thơ. All amounts are million VND. Both jobs paid regular salary under long-term contracts; all expenses shown are the only relevant deductions beyond the statutory personal and dependant amounts. Determine filing route, tax by category, amounts still payable and the reconciliation total. Keep rental VAT separate.",
        "Quyết toán các bảng sau cho cá nhân cư trú đủ năm 2026 ở Cần Thơ. Đơn vị: triệu đồng. Cả hai công việc đều trả lương theo hợp đồng dài hạn; ngoài giảm trừ bản thân và người phụ thuộc theo luật, bài chỉ có các khoản giảm trừ đã nêu. Xác định cách quyết toán, thuế từng nhóm, số còn nộp và tổng đối chiếu. Tính riêng GTGT cho thuê.",
      ),
      panels(
        [p("Schedule", "Bảng"), p("2026 facts", "Dữ kiện năm 2026")],
        [
          [
            p("Wages and insurance", "Lương và bảo hiểm"),
            p(
              "720 and 90 taxable before deductions; compulsory insurance 44; payroll withheld 48 in total.",
              "Lương chịu thuế trước giảm trừ là 720 và 90; bảo hiểm bắt buộc 44; hai nơi đã khấu trừ tổng 48.",
            ),
          ],
          [
            p("Deductions", "Giảm trừ"),
            p(
              "One eligible dependant for nine months, registered on time. Qualifying personal medical spend 14 and domestic tuition 30, fully self-paid and documented.",
              "Một người phụ thuộc đủ điều kiện chín tháng, đăng ký đúng hạn. Tự chi y tế đủ điều kiện 14 và học phí trong nước 30; đầy đủ hồ sơ.",
            ),
          ],
          [
            p("Rent", "Cho thuê"),
            p(
              "1,250 ordinary annual turnover. No other business, 30% PIT reduction applies and no rental PIT paid yet.",
              "Doanh thu năm 1.250, không phải lưu trú. Không có kinh doanh khác, đủ điều kiện giảm 30% TNCN và chưa nộp thuế TNCN cho thuê.",
            ),
          ],
          [
            p(
              "Investment and listed shares",
              "Đầu tư vốn và cổ phiếu niêm yết",
            ),
            p(
              "48 cash dividend, 30 company-loan interest, 10 exempt deposit interest; listed shares sold for 240. Tax properly withheld on the taxable cash investment receipts and the share sale.",
              "Cổ tức tiền mặt 48, lãi cho công ty vay 30, lãi tiền gửi miễn thuế 10; bán cổ phiếu niêm yết giá 240. Thuế trên khoản đầu tư chịu thuế và giao dịch cổ phiếu đã được giữ đúng.",
            ),
          ],
        ],
      ),
    ),
    ps(
      p(
        "**1. Wages.** Direct filing: two long-term payroll sources and an Article 49 claim. Dependant deduction is 55.8, medical deduction 14 and tuition deduction capped at 24. The annual base is 810 − 44 − 186 − 55.8 − 14 − 24 = 486.2. PIT is 30 + 126.2 × 20% = 55.24; subtract 48 withheld, leaving 7.24.",
        "**1. Tiền lương.** Cá nhân tự quyết toán vì có hai nguồn lương dài hạn và yêu cầu giảm trừ Điều 49. Giảm trừ người phụ thuộc 55,8; y tế 14; học phí tối đa 24. Thu nhập tính thuế năm: 810 − 44 − 186 − 55,8 − 14 − 24 = 486,2. Thuế = 30 + 126,2 × 20% = 55,24; trừ 48 đã khấu trừ, còn 7,24.",
      ),
      p(
        "**2. Other schedules.** Rental PIT is (1,250 − 1,000) × 5% × 70% = 8.75, still unpaid. Rental VAT is 62.5, outside the PIT total. Dividend and loan interest PIT is 2.4 + 1.5 = 3.9; deposit PIT is zero. Securities PIT is 0.24. The last two taxable schedules were withheld in full.",
        "**2. Các bảng khác.** TNCN cho thuê là (1.250 − 1.000) × 5% × 70% = 8,75, chưa nộp. GTGT cho thuê 62,5, không vào tổng TNCN. Thuế cổ tức và lãi cho vay là 2,4 + 1,5 = 3,9; lãi tiền gửi không tính thuế. Thuế chứng khoán 0,24. Thuế đầu tư và chứng khoán đã được giữ đủ.",
      ),
      p(
        "**3. Reconcile.** Combined PIT liability is 55.24 + 8.75 + 3.9 + 0.24 = 68.13; verified withholding is 48 + 3.9 + 0.24 = 52.14. The total still unpaid across schedules is 15.99, made up of 7.24 wages and 8.75 rental. They retain their own filing and payment routes.",
        "**3. Đối chiếu.** Tổng nghĩa vụ TNCN là 55,24 + 8,75 + 3,9 + 0,24 = 68,13; số đã giữ là 48 + 3,9 + 0,24 = 52,14. Tổng chưa nộp là 15,99, gồm 7,24 của lương và 8,75 của cho thuê. Hai phần vẫn khai, nộp theo quy định riêng.",
      ),
    ),
  ),
];
