import { exciseLabLaw as law } from "./excise-lab-sources";
import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const fig = (key: string) =>
  p(`::reading-figure sct-lab-${key}`, `::reading-figure sct-lab-${key}`);

export const exciseLabTopics = [
  topic(
    "sct-scope-rate-clinic",
    p(
      "What is taxable? December 2026 rates and the 2027 changes",
      "Đối tượng chịu TTĐB, mức tháng 12/2026 và thay đổi năm 2027",
    ),
    ps(
      p(
        "Special consumption tax (SCT) is a selective indirect tax. Article 2 lists goods such as tobacco, alcoholic drinks, vehicles in specified classes, aircraft and yachts, gasoline, certain air conditioners, playing cards, votive paper and qualifying sugary drinks. It also lists dance halls, massage, karaoke, casinos and prize games, betting, golf and lotteries. An expensive item is not taxable merely because it is expensive. For vehicles and equipment read the specifications: seats, engine capacity or propulsion, licensed or designated use, and equipment capacity. For example a standard 24,000 BTU air conditioner falls below the taxable range; a 36,000 BTU unit is in range unless a specific exclusion applies. Splitting an in-scope system into an indoor and outdoor unit is not an exclusion.",
        "Thuế tiêu thụ đặc biệt (TTĐB) là thuế gián thu đánh có chọn lọc. Điều 2 liệt kê các nhóm như thuốc lá, rượu bia, một số loại xe, máy bay và du thuyền, xăng, một số máy điều hòa, bài lá, vàng mã và nước giải khát có đường đủ điều kiện. Dịch vụ gồm vũ trường, mát-xa, karaoke, ca-si-nô và trò chơi có thưởng thuộc danh mục, đặt cược, gôn và xổ số. Hàng đắt tiền không mặc nhiên chịu thuế. Với xe và thiết bị, cần tra số chỗ, dung tích hoặc loại động cơ, mục đích được xác định và công suất. Ví dụ máy điều hòa thông thường 24.000 BTU chưa vào khoảng chịu thuế; máy 36.000 BTU nằm trong khoảng nếu không có trường hợp loại trừ riêng. Tách cục nóng và cục lạnh của máy thuộc diện chịu thuế không làm hàng ra khỏi phạm vi.",
      ),
      p(
        "Then read Article 3. Qualifying production for actual export, documented transit, temporary import followed by timely re-export that meets the statutory conditions, and certain designated vehicles or transport uses are examples of non-taxable cases. If an export trader buys from a domestic producer for export but sells the goods locally, Article 4(2) places the duty on that trader. Keep contract, export or customs supervision records and records of domestic use; a contract label is not proof of actual export. Article 7 uses transfer of ownership or use rights for domestic goods, completion or invoicing for services as applicable, and declaration registration at import, not the payment date.",
        "Sau đó đọc Điều 3. Một số trường hợp không chịu thuế là hàng sản xuất thực xuất đủ điều kiện, hàng quá cảnh có hồ sơ, hàng tạm nhập tái xuất đúng hạn đáp ứng điều kiện luật định, và một số xe hoặc phương tiện dùng đúng mục đích được quy định. Nếu đơn vị kinh doanh xuất khẩu mua từ nhà sản xuất trong nước để xuất nhưng bán nội địa, khoản 2 Điều 4 quy định chính đơn vị đó phải nộp. Lưu hợp đồng, chứng từ thực xuất hoặc giám sát hải quan và hồ sơ sử dụng trong nước; tên ghi trên hợp đồng không chứng minh hàng đã xuất. Điều 7 căn cứ vào lúc chuyển quyền sở hữu hoặc quyền sử dụng với hàng bán trong nước, khi hoàn thành dịch vụ hoặc lập hóa đơn tùy trường hợp, và lúc đăng ký tờ khai nhập; không lấy ngày thu tiền.",
      ),
      fig("scope-gates"),
      law.scope,
      law.exceptions,
      law.documentation,
      law.documentationUpdate,
    ),
    ps(
      panels(
        [
          p("Selected statutory line", "Một số dòng trong biểu"),
          p("At 14 December 2026", "Tại 14/12/2026"),
          p("Scheduled change or condition", "Lộ trình hoặc điều kiện"),
        ],
        [
          [
            p(
              "Beer and liquor at least 20% ABV",
              "Bia và rượu từ 20 độ trở lên",
            ),
            p("65%", "65%"),
            p(
              "70% from 1 January 2027, then +5 percentage points annually to 90% in 2031",
              "70% từ 01/01/2027, sau đó mỗi năm tăng 5 điểm phần trăm đến 90% năm 2031",
            ),
          ],
          [
            p("Liquor below 20% ABV", "Rượu dưới 20 độ"),
            p("35%", "35%"),
            p(
              "40% from 1 January 2027, then +5 percentage points annually to 60% in 2031",
              "40% từ 01/01/2027, sau đó mỗi năm tăng 5 điểm phần trăm đến 60% năm 2031",
            ),
          ],
          [
            p(
              "Cigarettes in standard 20-stick packs",
              "Thuốc lá điếu, bao chuẩn 20 điếu",
            ),
            p("75%; no fixed component yet", "75%; chưa thêm phần tuyệt đối"),
            p(
              "Enacted 2027 schedule adds VND 2,000/pack; different units require the conversion rule.",
              "Theo luật ban hành, từ 2027 cộng 2.000 đồng/bao; đơn vị khác phải quy đổi theo quy định.",
            ),
          ],
          [
            p(
              "Ordinary ≤9-seat passenger car, ≤1,500 cm³ vs qualifying same-seat battery car",
              "Ô tô chở người thường ≤9 chỗ, ≤1.500 cm³ so với xe chạy pin cùng nhóm chỗ đủ điều kiện",
            ),
            p("35% vs 3%", "35% và 3%"),
            p(
              "Do not use the battery-car row for every electric or hybrid car.",
              "Không lấy dòng xe chạy pin áp cho mọi xe điện hay hybrid.",
            ),
          ],
          [
            p("Gasoline, including E5/E10", "Xăng các loại, gồm E5/E10"),
            p("0% temporarily", "Tạm áp 0%"),
            p(
              "Resolution 45 overrides the underlying 10%/8%/7% rows through 31 March 2027; recheck after expiry.",
              "Nghị quyết 45 thay mức 10%/8%/7% trong biểu đến hết 31/03/2027; hết hạn phải tra lại.",
            ),
          ],
          [
            p(
              "TCVN soft drink with >5 g sugar per 100 mL, no exclusion",
              "Nước giải khát theo TCVN >5 g đường/100 mL, không thuộc ngoại lệ",
            ),
            p("No SCT yet under this line", "Chưa thu TTĐB theo dòng này"),
            p(
              "8% in 2027, 10% from 2028. Exactly 5 g does not meet the threshold.",
              "8% năm 2027, 10% từ 2028. Đúng 5 g không vượt ngưỡng.",
            ),
          ],
          [
            p(
              "In-scope AC; motorcycles >125 cm³; aircraft/yachts unless excluded; playing cards; votive paper",
              "Điều hòa thuộc diện; mô tô >125 cm³; máy bay/du thuyền nếu không thuộc ngoại lệ; bài lá; vàng mã",
            ),
            p(
              "10%; 20%; 30%; 40%; 70%, respectively",
              "Lần lượt 10%; 20%; 30%; 40%; 70%",
            ),
            p(
              "Verify each technical or statutory exception.",
              "Đối chiếu điều kiện kỹ thuật hoặc ngoại lệ của từng dòng.",
            ),
          ],
          [
            p(
              "Dance hall; massage/karaoke; casino/prize games; betting; golf; lottery",
              "Vũ trường; mát-xa/karaoke; ca-si-nô/trò chơi có thưởng; đặt cược; gôn; xổ số",
            ),
            p(
              "40%; 30%; 35%; 30%; 20%; 15%, respectively",
              "Lần lượt 40%; 30%; 35%; 30%; 20%; 15%",
            ),
            p(
              "Check which receipts go into each service base.",
              "Xác định các khoản thu nào tính vào căn cứ của từng dịch vụ.",
            ),
          ],
        ],
      ),
      p(
        "Use the full schedule for subclasses. The signed 2025 enactment gives VND 2,000 per standard pack in 2027; the 2026 consolidation displays a different entry in that cell. The intervening amendment concerns vehicles, not tobacco. For the example use the enacted tobacco line; verify the signed enactment and amendments rather than treating a consolidation as a new law.",
        "Với phân nhóm chi tiết, tra toàn bộ biểu. Luật ban hành năm 2025 ghi 2.000 đồng/bao chuẩn từ 2027, nhưng ô tương ứng trong bản hợp nhất 2026 hiển thị khác. Văn bản sửa đổi ở giữa sửa mục xe, không sửa thuốc lá. Bài dùng mức của luật ban hành; cần đối chiếu bản ký và văn bản sửa đổi, không coi bản hợp nhất là luật mới.",
      ),
      law.bases,
      law.rates,
      law.tobacco,
      law.vehicleAmendment,
      law.gasoline,
    ),
    p(
      "A brewery transfers ownership of beer on 29 December 2026 and receives payment on 5 January 2027. A separate identical sale transfers on 2 January. At a tax-exclusive base of 200 million VND each, gross SCT is 130 million at 65%, then 140 million at 70%. The buyer's January payment does not shift the first tax point.",
      "Cơ sở bia chuyển quyền sở hữu ngày 29/12/2026 và thu tiền ngày 05/01/2027. Một lô khác giống hệt chuyển quyền ngày 02/01. Mỗi lô có giá tính chưa thuế 200 triệu đồng: TTĐB lần lượt là 130 triệu ở mức 65% và 140 triệu ở mức 70%. Thu tiền tháng 1 không làm đổi thời điểm xác định thuế của lô đầu.",
    ),
    p(
      "Classify these independent records and compute any SCT on the supplied tax-exclusive bases (million VND): 36,000 BTU ordinary imported AC (base 80); 24,000 BTU ordinary AC (base 80); local gasoline sale dated 14 December 2026 (base 150); local covered TCVN soft drink at 6 g/100 mL (base 150) delivered once in December 2026 and separately on 2 January 2027; an Article 3 qualifying, documented direct beer export. Explain the different zero outcomes.",
      "Phân loại các hồ sơ độc lập và tính TTĐB trên giá tính đã cho (triệu đồng): điều hòa nhập loại thường 36.000 BTU (80); điều hòa thường 24.000 BTU (80); bán xăng ngày 14/12/2026 (150); nước giải khát thuộc TCVN có 6 g đường/100 mL (150), một lần giao tháng 12/2026 và một lần riêng ngày 02/01/2027; bia trực tiếp thực xuất đủ hồ sơ Điều 3. Giải thích vì sao những trường hợp bằng 0 không giống nhau.",
    ),
    p(
      "The in-scope AC yields 8 million; 24,000 BTU is outside the listed range. Gasoline is listed but temporarily taxed at 0%. The 6 g drink has no tax under that line in December; in January it yields 150 × 8% = 12 million. The documented beer export is a non-taxable transaction under Article 3, not a beer rate of 0%.",
      "Điều hòa thuộc diện chịu thuế phát sinh 8 triệu; máy 24.000 BTU không thuộc khoảng công suất trong danh mục. Xăng nằm trong danh mục nhưng tạm áp 0%. Nước 6 g chưa thu theo dòng này trong tháng 12; tháng 1 tính 150 × 8% = 12 triệu. Bia thực xuất đủ chứng từ không chịu thuế theo Điều 3, không phải bia áp thuế suất 0%.",
    ),
  ),
  topic(
    "sct-domestic-price-clinic",
    p(
      "Domestic SCT: reverse the price, check service receipts and handle mixed tax",
      "TTĐB trong nước: tách giá, xác định doanh thu dịch vụ và tính thuế hỗn hợp",
    ),
    ps(
      p(
        "For domestic taxable goods, start from the statutory selling price of the producer or importer, not the retailer's shelf price by default. Fixed-price commission agents use the prescribed price before commission; dependent branches, related-party sales, processing, deferred payment and giveaways each require a check under Article 6 and Decree 360 Article 5. For bottled beer, packaging value is not simply deductible; the amount paid for unreturned deposit bottles enters the taxable receipts at reconciliation. In an ordinary price with VAT and SCT included, remove VAT first. Then subtract included environmental tax where applicable; divide by one plus the percentage SCT rate. For tobacco that has a fixed component, subtract the applicable absolute amount from the pre-VAT price before dividing, then add it when calculating total SCT.",
        "Với hàng chịu thuế trong nước, bắt đầu từ giá bán theo luật của nhà sản xuất hoặc nhà nhập khẩu, không mặc định lấy giá niêm yết bán lẻ. Đại lý bán đúng giá chỉ hưởng hoa hồng dùng giá quy định trước khi trừ hoa hồng; chi nhánh phụ thuộc, bán cho bên liên kết, gia công, trả chậm và hàng biếu tặng phải kiểm tra riêng theo Điều 6 và Điều 5 Nghị định 360. Với bia chai, không tự trừ giá trị bao bì; khoản tiền cược ứng với vỏ chai không thu hồi đưa vào doanh thu tính thuế khi quyết toán. Khi giá đã gồm GTGT và TTĐB, loại GTGT trước. Trừ thuế BVMT đã có trong giá nếu áp dụng rồi chia cho 1 cộng thuế suất tỷ lệ. Với thuốc lá có phần thuế tuyệt đối, trừ phần đó khỏi giá trước GTGT rồi mới chia; khi tính tổng TTĐB phải cộng phần tuyệt đối trở lại.",
      ),
      fig("domestic-price"),
      law.bases,
      law.domestic,
    ),
    ps(
      p(
        "For a service, identify included receipts before reversing the price. Karaoke includes food and drink provided as part of the venue's taxable operation. Golf includes course-related fees such as buggy and caddy charges, whereas separately identifiable hotel and restaurant services are not part of the golf SCT base. Eligible casino/prize-gaming cash receipts are adjusted for specified returns and prizes actually paid, not ordinary operating expenses. If a business has several SCT rates, set up separate sales records by category; the decree supplies a highest-rate rule where covered operations cannot be separated. Keep output VAT on its own base before the SCT deduction; net SCT payable does not rewrite the selling price.",
        "Với dịch vụ, xác định các khoản thu thuộc phạm vi trước khi tách thuế khỏi giá. Karaoke tính cả đồ ăn, đồ uống phục vụ kèm trong hoạt động của cơ sở. Kinh doanh gôn tính các khoản gắn với chơi gôn như xe điện và người hỗ trợ; dịch vụ khách sạn hoặc nhà hàng được xác định riêng không vào căn cứ TTĐB của gôn. Với ca-si-nô, trò chơi có thưởng đủ điều kiện, trừ các khoản đổi trả và trả thưởng thực tế theo quy định, không trừ chi phí hoạt động thông thường. Khi có nhiều mức TTĐB, lập sổ doanh thu riêng theo nhóm; nghị định quy định cách dùng mức cao nhất khi không tách riêng được hoạt động thuộc phạm vi. Tính GTGT đầu ra theo căn cứ riêng trước khi xét khấu trừ TTĐB; số TTĐB còn phải nộp không làm đổi giá bán.",
      ),
      law.vat,
    ),
    p(
      "A December karaoke business earns 130 million VND before VAT from rooms and 26 million from accompanying food, each SCT-inclusive. Base = 156 ÷ 1.30 = 120; SCT = 36; output VAT at 10% is 15.6. The 26 million is not a standalone restaurant transaction on these facts.",
      "Tháng 12, cơ sở karaoke thu 130 triệu đồng tiền phòng và 26 triệu tiền đồ ăn kèm, đều chưa GTGT và đã gồm TTĐB. Giá tính = 156 ÷ 1,30 = 120; TTĐB = 36; GTGT đầu ra 10% là 15,6 triệu. Theo dữ kiện, 26 triệu không phải doanh thu nhà hàng độc lập.",
    ),
    ps(
      p(
        "**A. Golf, December 2026.** Before VAT, including SCT where applicable: golf fees 96 million VND, buggy/caddy fees 24 million, separate hotel receipts 48 million. Assume no deposit and confirmed 10% VAT for the golf line only. Compute golf SCT and golf output VAT.",
        "**A. Gôn, tháng 12/2026.** Các khoản chưa GTGT, đã gồm TTĐB nếu có: phí chơi gôn 96 triệu đồng, thuê xe và người hỗ trợ 24 triệu, khách sạn tách riêng 48 triệu. Không có ký quỹ. Đã xác nhận GTGT 10% cho dòng gôn; chỉ tính GTGT dòng đó. Tính TTĐB gôn và GTGT đầu ra của gôn.",
      ),
      p(
        "**B. Cigarettes, February 2027.** A producer sells 1,000 standard 20-stick packs for 37 million VND before VAT, including all SCT. Apply the enacted 75% and VND 2,000 per standard pack. Compute the fixed component, value base and total SCT.",
        "**B. Thuốc lá điếu, tháng 02/2027.** Cơ sở sản xuất bán 1.000 bao chuẩn 20 điếu, giá chưa GTGT 37 triệu đồng và đã gồm toàn bộ TTĐB. Áp mức luật ban hành 75% và 2.000 đồng/bao chuẩn. Tính phần tuyệt đối, giá tính theo tỷ lệ và tổng TTĐB.",
      ),
    ),
    ps(
      p(
        "**A.** Golf receipts = 96 + 24 = 120. Exclude the separate hotel receipts from golf SCT. Base = 120 ÷ 1.20 = 100; SCT = 20; golf VAT = 120 × 10% = 12 million VND.",
        "**A.** Thu từ gôn = 96 + 24 = 120. Không gộp doanh thu khách sạn tách riêng vào TTĐB gôn. Giá tính = 120 ÷ 1,20 = 100; TTĐB = 20; GTGT dòng gôn = 120 × 10% = 12 triệu đồng.",
      ),
      p(
        "**B.** Fixed component = 1,000 × 2,000 = 2 million; base = (37 − 2) ÷ 1.75 = 20; ad valorem SCT = 15; total SCT = 17 million. Check: 20 + 17 = 37. Do not divide the entire 37 by 1.75 without removing the fixed component.",
        "**B.** Phần tuyệt đối = 1.000 × 2.000 = 2 triệu; giá tính = (37 − 2) ÷ 1,75 = 20; thuế theo tỷ lệ = 15; tổng TTĐB = 17 triệu. Kiểm tra 20 + 17 = 37. Không chia cả 37 cho 1,75 khi chưa trừ phần tuyệt đối.",
      ),
    ),
  ),
  topic(
    "sct-import-and-resale",
    p(
      "At import and at resale: build two assessments and cap the deduction",
      "Nhập khẩu và bán lại: tính thuế ở hai khâu và áp giới hạn khấu trừ",
    ),
    ps(
      p(
        "At the border use the accepted import customs value plus import duty and applicable additional import duties that are actually due. Do not add the amounts exempted or reduced; a zero or reduced customs tariff is not itself an SCT exclusion. For percentage-only SCT multiply the border base by the right rate; add a fixed component only when the schedule calls for it. Determine the tax point on declaration registration. For import VAT, separately include customs value, actual duties, SCT and environmental tax where applicable. Do not divide a customs value by one plus the SCT rate; an import value is not the SCT-inclusive domestic invoice.",
        "Tại cửa khẩu, lấy trị giá tính thuế nhập khẩu đã xác định cộng thuế nhập khẩu và thuế nhập khẩu bổ sung thực tế phải nộp, nếu có. Không cộng phần được miễn, giảm; thuế nhập khẩu bằng 0 hoặc được giảm không làm hàng mặc nhiên không chịu TTĐB. Nếu TTĐB chỉ tính theo tỷ lệ, nhân căn cứ khâu nhập với mức đúng; chỉ cộng thuế tuyệt đối khi biểu yêu cầu. Thời điểm tính ở khâu nhập là lúc đăng ký tờ khai. Với GTGT khâu nhập, tính riêng trên trị giá, thuế nhập khẩu phải nộp, TTĐB và thuế BVMT nếu có. Không lấy trị giá hải quan chia 1 cộng thuế suất TTĐB như với hóa đơn bán nội địa đã gồm TTĐB.",
      ),
      fig("import-sequence"),
      law.bases,
      law.vat,
    ),
    ps(
      p(
        "If the importer later sells the same taxable goods locally, calculate gross SCT from the selling price on that sale date. Match paid import SCT to the quantity actually sold. The deduction cannot exceed gross resale SCT of those corresponding goods. A low sale price can make the net amount for that sale zero, but the excess is not a negative SCT payment or an automatic refund. Keep lot, payment and sell-through records. Decree 360 addresses amounts not deductible in the CIT calculation; do not treat the same amount both as deductible cost and as a later SCT deduction or refund.",
        "Khi nhà nhập khẩu bán lại chính hàng chịu thuế trong nước, tính TTĐB trước khấu trừ từ giá bán tại thời điểm bán. Gắn TTĐB đã nộp khâu nhập với lượng thực tế đã bán. Không được khấu trừ quá TTĐB đầu ra của chính phần hàng đó. Giá bán thấp có thể làm số phải nộp thêm bằng 0, nhưng phần vượt không phải khoản thuế âm và không tự được hoàn. Lưu sổ lô, chứng từ nộp thuế và lượng thực bán. Nghị định 360 có quy định xử lý số không được khấu trừ khi tính TNDN; không vừa tính cùng một khoản vào chi phí vừa khấu trừ hoặc hoàn TTĐB sau đó.",
      ),
      law.credit,
      law.repayment,
    ),
    p(
      "An in-scope AC import has a 100 million VND customs value, 5 million actual import duty after relief, and no additional duties. At 10% SCT and confirmed 10% VAT, border SCT is 10.5 and import VAT is 11.55 million. If all units sell before VAT for 132 million in a later taxable sale at 10% SCT, gross sale SCT is 12 and the net resale SCT is 1.5 million.",
      "Lô điều hòa thuộc diện chịu thuế có trị giá 100 triệu đồng, thuế nhập khẩu thực tế 5 triệu sau giảm, không có thuế bổ sung. TTĐB 10% là 10,5 triệu và GTGT nhập khẩu 10% đã xác nhận là 11,55 triệu. Sau đó, nếu bán hết với giá chưa GTGT 132 triệu, mức TTĐB 10%, thì TTĐB trước khấu trừ là 12 triệu, còn phải nộp ở khâu bán 1,5 triệu.",
    ),
    p(
      "In December 2026 a trader imports 100 identical in-scope air conditioners. Customs value is 600 million VND. Verified import duty due is 30 million after 10 million relief; separately verified additional import duty due is 20 million. SCT and import VAT are each 10%; no environmental tax. Later it sells 60 units at a total 396 million before VAT, including SCT, with deduction evidence complete. Compute the two border bases and taxes, then the resale base, gross SCT, matched import SCT, deduction and net resale SCT. Identify the tax attached to stock.",
      "Tháng 12/2026, doanh nghiệp nhập 100 máy điều hòa đồng nhất thuộc diện chịu thuế. Trị giá 600 triệu đồng. Thuế nhập khẩu thực nộp 30 triệu sau khi được giảm 10 triệu; thuế nhập khẩu bổ sung thực nộp xác minh riêng là 20 triệu. TTĐB và GTGT khâu nhập cùng 10%, không có thuế BVMT. Sau đó bán 60 máy với tổng giá chưa GTGT 396 triệu đã gồm TTĐB, đủ chứng từ khấu trừ. Tính hai căn cứ và thuế ở khâu nhập; sau đó tính giá tính, TTĐB trước khấu trừ, phần thuế khâu nhập tương ứng, số khấu trừ và số nộp thêm. Xác định thuế gắn với hàng còn tồn.",
    ),
    ps(
      p(
        "**Border.** SCT base = 600 + 30 + 20 = 650; SCT = 65. VAT base = 650 + 65 = 715; import VAT = 71.5 million. The relieved duty of 10 is not part of either base.",
        "**Khâu nhập.** Giá tính TTĐB = 600 + 30 + 20 = 650; TTĐB = 65. Căn cứ GTGT = 650 + 65 = 715; GTGT khâu nhập = 71,5 triệu. Không cộng 10 triệu thuế nhập khẩu đã được giảm vào hai căn cứ.",
      ),
      p(
        "**Resale.** Base = 396 ÷ 1.10 = 360; gross SCT 36. Paid import SCT matched to 60 units is 65 × 60/100 = 39, but the deduction is capped at 36; nothing more is payable. The 3 million excess on units sold is not a refund. The other 26 million of border SCT is attached to the 40 unsold units; it is not part of this resale deduction.",
        "**Khâu bán.** Giá tính = 396 ÷ 1,10 = 360; TTĐB trước khấu trừ 36. Phần TTĐB đã nộp ở khâu nhập ứng với 60 máy là 65 × 60/100 = 39, nhưng chỉ khấu trừ tối đa 36; không nộp thêm. Phần vượt 3 triệu của hàng đã bán không phải số hoàn. 26 triệu TTĐB khâu nhập còn lại gắn với 40 máy chưa bán, không khấu trừ vào lần bán này.",
      ),
    ),
  ),
] as const;
