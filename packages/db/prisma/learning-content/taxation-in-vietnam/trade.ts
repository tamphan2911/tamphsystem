import { panels, topic, type Unit } from "./lesson";
import { p } from "./sources";

export const foundations: Unit = {
  key: "foundations",
  title: p(
    "Foundations: tax, incidence and legal sources",
    "Nền tảng: bản chất thuế, gánh nặng thuế và nguồn luật",
  ),
  outcome: p(
    "Separate a tax base, rate, liability, remittance and economic burden. Build a source record that a reviewer can reproduce before accepting any calculation.",
    "Phân biệt căn cứ tính thuế, thuế suất, số thuế phải nộp, trách nhiệm nộp và gánh nặng kinh tế. Lập phiếu căn cứ để người khác có thể kiểm tra phép tính.",
  ),
  framing: p(
    "Tax law answers who owes how much and when. Public finance asks who ultimately has fewer resources and how the tax changes behavior. The questions are related, but neither answers the other.",
    "Luật thuế trả lời ai có nghĩa vụ nộp, nộp bao nhiêu và khi nào. Tài chính công đặt câu hỏi ai thực sự chịu thiệt và thuế làm thay đổi hành vi ra sao. Hai góc nhìn liên quan nhưng không thay thế cho nhau.",
  ),
  map: p(
    "Start with tax design and incidence. Then read legal instruments by scope and date. The workshop checks a small case file before any rate is selected.",
    "Học cấu trúc và tác động của thuế trước, sau đó đọc văn bản theo phạm vi và thời điểm. Bài thực hành yêu cầu kiểm tra hồ sơ nhỏ trước khi chọn thuế suất.",
  ),
  sources: [
    "administrationConsolidated",
    "licenceFee",
    "licenceDebt",
    "amendment2026",
  ],
  topics: [
    topic(
      "incidence",
      p(
        "Tax design and who bears the cost",
        "Cấu trúc thuế và người thực sự chịu thuế",
      ),
      p(
        "A tax is a compulsory payment to the public sector under law. It is not normally the price of a service supplied to that taxpayer in exchange. Taxes fund public spending, redistribute resources, and alter incentives, as an excise on harmful consumption illustrates. These functions can conflict: a tax can discourage the activity that originally produced its revenue. A tax on income is usually described as direct; a tax collected on a transaction is usually described as indirect. Neither label tells you who ultimately bears the burden.",
        "Thuế là khoản nộp bắt buộc cho Nhà nước theo luật, thường không phải giá trả để được cung cấp một dịch vụ cụ thể. Thuế tạo nguồn chi ngân sách, góp phần phân phối lại thu nhập và điều chỉnh hành vi; thuế tiêu thụ đặc biệt là một ví dụ. Các mục tiêu có thể xung đột: nếu thuế làm tiêu dùng giảm, nguồn thu từ chính mặt hàng đó cũng có thể giảm. Thuế đánh vào thu nhập thường gọi là thuế trực thu, còn thuế thu qua giao dịch thường gọi là thuế gián thu. Cách gọi không cho biết ai cuối cùng chịu gánh nặng.",
      ),
      p(
        "Identify the triggering event, legal taxpayer, base and measurement unit, rate or schedule, and time period. A percentage tax changes with a money-valued base; a specific tax changes with physical units. The average rate is tax divided by the entire base; the marginal rate applies to the next unit within a band. Economic incidence is estimated by comparing the prices buyers pay and sellers receive with a plausible no-tax baseline. Relative responsiveness of supply and demand matters; a change in market conditions can also move prices, so not every observed change is a tax effect.",
        "Xác định sự kiện phát sinh nghĩa vụ, người nộp theo luật, căn cứ và đơn vị đo, mức hoặc biểu thuế, rồi đến kỳ áp dụng. Thuế theo tỷ lệ biến động theo giá trị tính bằng tiền; thuế tuyệt đối tính theo đơn vị hiện vật. Thuế suất bình quân là số thuế chia cho toàn bộ căn cứ; thuế suất biên áp dụng cho phần tăng thêm trong một bậc. Muốn ước lượng gánh nặng kinh tế, so giá người mua trả và giá người bán thực nhận với mức giá hợp lý nếu không có thuế. Độ co giãn cung, cầu ảnh hưởng đến kết quả; giá thay đổi còn có thể do thị trường, không nhất thiết do thuế.",
      ),
      p(
        "In a stylized market, the original price is 100,000 VND. After a hypothetical 10,000 VND per-unit tax remitted by the seller, the buyer pays 106,000 and the seller keeps 96,000. The price wedge is 10,000, split 6,000 to the buyer and 4,000 to the seller if nothing else changes. The seller's payment to the government is still 10,000. This is an economic illustration, not a Vietnamese tax rate.",
        "Trong một thị trường giả định, giá ban đầu là 100.000 đồng. Sau khi áp một khoản thu giả định 10.000 đồng mỗi đơn vị do người bán nộp, người mua trả 106.000 đồng và người bán thực nhận 96.000 đồng. Nếu các yếu tố khác không đổi, người mua chịu 6.000 đồng, người bán chịu 4.000 đồng, dù người bán nộp đủ 10.000 đồng cho Nhà nước. Đây là ví dụ kinh tế học, không phải mức thuế của Việt Nam.",
      ),
      p(
        "Keep the same original price and tax. The new buyer price is 103,000 VND. What does the seller retain, and who bears more?",
        "Giữ nguyên giá trước thuế và mức thu giả định. Nếu người mua trả 103.000 đồng thì người bán thực nhận bao nhiêu, và bên nào chịu nhiều hơn?",
      ),
      p(
        "The seller keeps 93,000 VND, 7,000 below the original price. The buyer pays 3,000 more. The seller bears more under these assumptions, regardless of who writes the payment to the tax authority.",
        "Người bán thực nhận 93.000 đồng, giảm 7.000 đồng; người mua trả thêm 3.000 đồng. Theo giả định của bài, người bán chịu nhiều hơn, bất kể bên nào có trách nhiệm nộp tiền thuế.",
      ),
    ),
    topic(
      "source-audit",
      p(
        "Read an applicable rule, not just a rate",
        "Đọc quy định áp dụng, không chỉ tra thuế suất",
      ),
      p(
        "A law establishes the principal elements of a tax. A decree can specify implementation, calculations and procedures within its authority; a circular can detail assigned matters. A National Assembly resolution can establish a temporary policy. A consolidation brings texts together for reading, but the original instruments and their amendments determine legal force and transition. An English guide is an aid, not evidence that a Vietnamese provision applies to the transaction.",
        "Luật xác định những nội dung chính của sắc thuế. Nghị định có thể quy định chi tiết cách thực hiện, tính toán và thủ tục theo thẩm quyền; thông tư hướng dẫn nội dung được giao. Nghị quyết của Quốc hội có thể đặt ra chính sách có thời hạn. Văn bản hợp nhất giúp đọc liền mạch, nhưng hiệu lực và chuyển tiếp phải tra trong văn bản gốc và văn bản sửa đổi. Bản tóm tắt tiếng Anh giúp tra cứu, không chứng minh điều khoản áp dụng cho giao dịch.",
      ),
      p(
        "Start a source record with the facts, relevant date or tax period, tax name, instrument number and article. Record the effective provision, transition rule, supporting decree or annex, and documents that establish the facts. Separate what the evidence proves from what you are assuming. If the case straddles a reform, document the prior rule as well; a filing made today may still concern a prior tax period.",
        "Ghi vào phiếu căn cứ: dữ kiện, ngày hoặc kỳ tính thuế, tên sắc thuế, số văn bản và điều khoản. Kiểm tra điều khoản hiệu lực, quy định chuyển tiếp, nghị định hoặc phụ lục hướng dẫn, rồi liệt kê chứng từ xác nhận dữ kiện. Tách dữ kiện đã có bằng chứng khỏi giả định. Khi tình huống nằm hai bên mốc sửa luật, đối chiếu cả quy định cũ; hồ sơ nộp hôm nay vẫn có thể thuộc kỳ trước.",
      ),
      p(
        "A company starts in February 2026. An old classroom slide lists an annual business licence fee. Resolution 198/2025/QH15 ended collection from 1 January 2026, so the slide is not the basis for a new 2026 charge. A separate 2025 arrear is a different question: read Resolution 63/2026/QH16 for the special treatment of old balances and late charges, rather than treating the annual charge and historic debt as the same item.",
        "Doanh nghiệp thành lập tháng 2/2026. Slide cũ vẫn có lệ phí môn bài hằng năm. Nghị quyết 198/2025/QH15 chấm dứt thu từ 01/01/2026, nên không dùng slide để tính khoản thu mới cho năm 2026. Nếu hồ sơ có khoản nợ năm 2025, đọc riêng Nghị quyết 63/2026/QH16 về xử lý nợ và tiền chậm nộp; không gộp khoản thu mới với nợ cũ.",
      ),
      p(
        "Two files are marked '2026': a consolidated law and a rate spreadsheet without citations. What information must you add before reusing a rate from either?",
        "Bạn nhận hai tệp cùng ghi ‘2026’: một văn bản hợp nhất và một bảng thuế suất không dẫn nguồn. Trước khi dùng lại một mức thuế, cần bổ sung thông tin gì?",
      ),
      p(
        "Record the exact article and annex, the original/amending instrument, when the provision applies, the taxpayer and taxable event, and any exclusions. Save the evidence for the classification. The label alone establishes none of these facts.",
        "Ghi rõ điều, phụ lục, văn bản gốc hoặc sửa đổi, ngày áp dụng, người nộp và sự kiện chịu thuế, cùng các ngoại lệ. Lưu căn cứ dùng để phân loại. Nhãn ‘2026’ không chứng minh các thông tin đó.",
      ),
    ),
  ],
  workshop: {
    prompt: p(
      "Assemble one evidence row per issue. Do not fill gaps with a number from an older lecture.",
      "Lập một dòng chứng cứ cho mỗi vấn đề. Không lấy số từ bài giảng cũ để điền vào chỗ còn thiếu.",
    ),
    task: p(
      "Classify a new February 2026 business licence fee, a disputed 2025 balance, and the reduced VAT rate for a December 2026 sale with no product description. Mark which conclusion can be reached immediately and what must be obtained for the others.",
      "Phân loại ba vấn đề: lệ phí môn bài mới tháng 2/2026, khoản nợ năm 2025 đang đối chiếu và mức GTGT giảm cho giao dịch tháng 12/2026 chưa có mô tả hàng. Nêu mục nào kết luận được ngay và mục nào còn thiếu căn cứ.",
    ),
    answer: p(
      "No new business licence fee is due on these facts. For 2025, check the coverage of Resolution 63 against the account and its recorded late charges. For VAT, obtain the item or service description and classification, the applicable tax timing and method, then check the 10% rate category and the temporary relief exclusions. You cannot infer 8% from the month alone.",
      "Không phát sinh lệ phí môn bài mới trên dữ kiện đã cho. Với khoản năm 2025, kiểm tra phạm vi xử lý theo Nghị quyết 63 và đối chiếu nợ gốc, tiền chậm nộp trên hồ sơ. Với GTGT, lấy mô tả và phân loại hàng hoặc dịch vụ, xác định thời điểm và phương pháp tính, rồi kiểm tra nhóm 10% và danh mục loại trừ giảm thuế. Không thể suy ra 8% chỉ từ tháng phát sinh.",
    ),
  },
};

export const customs: Unit = {
  key: "customs",
  title: p("Import and export duties", "Thuế xuất khẩu, thuế nhập khẩu"),
  outcome: p(
    "Explain tariff classification, customs value, origin and tariff treatment. Calculate a simplified shipment and reconcile duty to import VAT without treating the sample rate as a live tariff.",
    "Giải thích phân loại hàng, trị giá hải quan, xuất xứ và chế độ thuế. Tính một lô nhập giả định và đối chiếu thuế nhập khẩu với GTGT khâu nhập khẩu mà không dùng thuế suất của bài thay biểu thuế thực tế.",
  ),
  framing: p(
    "Classification determines which tariff row to look up; valuation determines what the rate multiplies; origin and proof determine which treatment is available. A price alone settles none of the three.",
    "Mã hàng quyết định tra dòng nào; trị giá quyết định lấy số nào nhân thuế suất; xuất xứ và chứng từ quyết định được áp dụng chế độ nào. Chỉ có giá mua thì chưa trả lời được ba câu hỏi đó.",
  ),
  map: p(
    "The first lesson builds a defensible duty calculation; the second connects customs duty to import VAT and evidence. The workshop tests a valuation change separately from a rate change.",
    "Bài đầu lập phép tính thuế có căn cứ; bài sau nối thuế nhập khẩu với GTGT và chứng từ. Bài thực hành tách thay đổi trị giá khỏi thay đổi thuế suất.",
  ),
  sources: [
    "customs",
    "customsFiling",
    "vat",
    "amendment2026",
    "vatDecrees",
    "vatReliefDecree",
  ],
  topics: [
    topic(
      "classification-value-origin",
      p("Classification, valuation and origin", "Mã hàng, trị giá và xuất xứ"),
      p(
        "The legal category of the cross-border movement determines whether a duty issue arises. A tariff classification uses objective product features and the applicable tariff schedule; a supplier's description is evidence but not a ruling. For percentage duty, the taxable value is customs value under valuation rules, not necessarily the commercial invoice total. Origin is a separate legal test: where an item ships from is not necessarily where it originates. The importer must show the relevant origin conditions and proof before using a special preferential rate.",
        "Loại hình đưa hàng qua biên giới quyết định có phát sinh vấn đề thuế hay không. Mã hàng dựa vào đặc điểm khách quan của hàng và biểu thuế áp dụng; mô tả của nhà cung cấp là dữ kiện, không phải kết luận phân loại. Thuế theo tỷ lệ tính trên trị giá hải quan xác định theo quy định, không nhất thiết bằng tổng tiền hóa đơn. Xuất xứ là một phép xác định riêng: nơi gửi hàng không nhất thiết là nơi hàng có xuất xứ. Muốn áp dụng thuế suất ưu đãi đặc biệt, phải kiểm tra điều kiện và chứng từ xuất xứ.",
      ),
      p(
        "Establish the registration date and regime; document product description, classification, origin and the rate source. Use the accepted customs value in VND. For an ad valorem case multiply customs value by the rate. A specific duty is quantity times a legal amount per unit; a compound duty combines elements only when the tariff prescribes it. Incoterms help identify which charges a price includes; they are not a standalone valuation rule. Exemptions, trade remedies and special regimes are separate determinations.",
        "Chốt ngày đăng ký tờ khai và loại hình, rồi ghi mô tả, mã hàng, xuất xứ và căn cứ thuế suất. Dùng trị giá hải quan được chấp nhận quy ra đồng Việt Nam. Thuế theo tỷ lệ bằng trị giá nhân thuế suất; thuế tuyệt đối bằng lượng nhân mức tiền trên một đơn vị; chỉ tính hỗn hợp khi biểu thuế quy định. Incoterms giúp nhận biết khoản nào đã nằm trong giá, không tự quyết định trị giá hải quan. Miễn thuế, phòng vệ thương mại và loại hình đặc thù phải kiểm tra riêng.",
      ),
      p(
        "On 10 December 2026 a practice file gives an accepted value of 200 million VND and assumes a 5% percentage duty for the line. Duty is 10 million VND. The 5% is a supplied classroom assumption, not a rate lookup or a claim about any real product.",
        "Tờ khai giả định ngày 10/12/2026 có trị giá được chấp nhận là 200 triệu đồng. Bài cho sẵn thuế suất theo tỷ lệ 5%, nên thuế nhập khẩu là 10 triệu đồng. Mức 5% là giả định của bài, không phải kết quả tra thuế suất của một mặt hàng thật.",
      ),
      p(
        "Keep the classroom rate but accept a revised customs value of 220 million VND. Calculate duty and explain whether a commercial invoice alone proves the revised value.",
        "Giữ thuế suất giả định, điều chỉnh trị giá hải quan được chấp nhận lên 220 triệu đồng. Tính lại thuế và giải thích hóa đơn thương mại có đủ để chứng minh trị giá mới không.",
      ),
      p(
        "Duty is 11 million VND. The invoice can help establish transaction price, but the determination still depends on valuation rules and evidence for relevant adjustments.",
        "Thuế là 11 triệu đồng. Hóa đơn có thể chứng minh giá giao dịch nhưng vẫn phải dùng quy định về trị giá và chứng từ của các khoản điều chỉnh có liên quan.",
      ),
    ),
    topic(
      "import-vat",
      p(
        "Duty and VAT at the border",
        "Thuế nhập khẩu và thuế GTGT tại cửa khẩu",
      ),
      p(
        "Import duty is not VAT. In the ordinary import case, Article 7 of the VAT law starts the import VAT base with the import value at the border and adds the applicable import duty and, where applicable, additional import duty, special consumption tax and environmental protection tax. The same amount may therefore appear as a tax in one step and as a component of the next base. Any later credit of import VAT is a separate question requiring the relevant documentation and conditions.",
        "Thuế nhập khẩu không phải thuế GTGT. Theo Điều 7 Luật Thuế GTGT, giá tính GTGT đối với hàng nhập thông thường bắt đầu từ trị giá nhập tại cửa khẩu, cộng thuế nhập khẩu phải nộp và, nếu có, thuế nhập khẩu bổ sung, thuế TTĐB và thuế bảo vệ môi trường. Vì vậy số thuế ở bước trước có thể là một phần căn cứ ở bước sau. Khấu trừ GTGT đã nộp ở khâu nhập khẩu là bước khác, phải kiểm tra điều kiện và chứng từ riêng.",
      ),
      p(
        "Keep a separate row for each amount and specify which rows enter the VAT base. The base and rate are different decisions; the fact that duty is zero does not by itself make the shipment VAT-free. For a zero or lower duty amount identify whether the cause is the tariff, preferential origin or a separate exemption. Keep the declaration, evidence of payment, and any origin and valuation records for reconciliation.",
        "Tách dòng theo từng khoản và ghi dòng nào đưa vào giá tính GTGT. Giá tính thuế và thuế suất là hai quyết định riêng; thuế nhập khẩu bằng 0 không làm lô hàng tự động không chịu GTGT. Nếu thuế nhập khẩu bằng 0 hoặc giảm, xác định do biểu thuế, ưu đãi xuất xứ hay miễn thuế. Giữ tờ khai, chứng từ nộp thuế và hồ sơ xuất xứ, trị giá để đối chiếu.",
      ),
      p(
        "Use the same 200 million VND shipment and 10 million duty. Suppose there are no other additions and the item is confirmed standard-rated and excluded from the temporary 8% reduction. VAT is (200 + 10) × 10% = 21 million VND. Total border taxes in this simplified case are 31 million VND; the 21 million can later be considered for credit, not the whole 31 million.",
        "Dùng lô hàng 200 triệu đồng với thuế nhập khẩu 10 triệu đồng. Giả sử không có khoản cộng khác và hàng thuộc nhóm 10%, không được giảm còn 8%. GTGT khâu nhập là (200 + 10) × 10% = 21 triệu đồng. Hai khoản nộp ở cửa khẩu cộng 31 triệu; chỉ xem xét khấu trừ 21 triệu GTGT nếu đủ điều kiện, không phải cả 31 triệu.",
      ),
      p(
        "If a documented tariff treatment reduces duty to zero, keep VAT classification unchanged. Recalculate border taxes and name the support needed before claiming import VAT as input VAT.",
        "Nếu chứng từ chứng minh được áp thuế nhập khẩu bằng 0, giữ nguyên phân loại GTGT. Tính lại số nộp tại cửa khẩu và nêu chứng từ cần kiểm tra để khấu trừ GTGT khâu nhập.",
      ),
      p(
        "Import VAT is 20 million VND and is the only border tax in the simplified case. Verify the customs declaration, the import VAT payment evidence, and other applicable input-credit conditions; preferential origin by itself does not establish the credit.",
        "GTGT khâu nhập là 20 triệu đồng, cũng là khoản thu duy nhất ở cửa khẩu trong bài. Kiểm tra tờ khai, chứng từ nộp GTGT khâu nhập và các điều kiện khấu trừ khác; chứng từ xuất xứ không tự chứng minh quyền khấu trừ.",
      ),
    ),
  ],
  workshop: {
    prompt: panels(
      [
        p("File item", "Dữ kiện"),
        p("Amount or assumption", "Giá trị hoặc giả định"),
      ],
      [
        [
          p("Accepted value", "Trị giá chấp nhận"),
          p("300 million VND", "300 triệu đồng"),
        ],
        [
          p(
            "Original duty rate (exercise only)",
            "Thuế suất nhập khẩu ban đầu (giả định)",
          ),
          p("5%", "5%"),
        ],
        [
          p("VAT", "GTGT"),
          p(
            "10%; no temporary reduction; no other additions",
            "10%; không được giảm; không có khoản cộng khác",
          ),
        ],
      ],
    ),
    task: p(
      "Calculate the original duty and VAT. Then add 20 million VND to accepted value at 5%; finally use a properly documented 0% duty on the revised value. Explain which evidence changed the rates and which changed only the base.",
      "Tính thuế ban đầu. Sau đó tăng trị giá 20 triệu đồng nhưng giữ 5%; cuối cùng áp thuế nhập khẩu 0% trên trị giá mới khi đủ căn cứ. Phân biệt chứng từ thay đổi thuế suất với chứng từ chỉ thay đổi trị giá.",
    ),
    answer: p(
      "At 300: duty 15 and VAT 31.5. At 320 with 5%: duty 16 and VAT 33.6. At 320 with zero duty: duty zero and VAT 32. All amounts are million VND. Valuation evidence changes the base; qualifying tariff and origin evidence can change the duty rate. The VAT rate was held fixed throughout.",
      "Với 300: thuế nhập khẩu 15, GTGT 31,5. Với 320 và 5%: thuế nhập khẩu 16, GTGT 33,6. Với 320 và thuế nhập khẩu 0%: thuế nhập khẩu bằng 0, GTGT 32. Đơn vị là triệu đồng. Chứng từ trị giá làm đổi căn cứ; chứng từ về chế độ thuế và xuất xứ có thể làm đổi thuế suất nhập khẩu. Thuế suất GTGT giữ nguyên trong cả ba bước.",
    ),
  },
};
