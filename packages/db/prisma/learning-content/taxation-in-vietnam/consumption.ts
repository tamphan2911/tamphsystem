import { panels, topic, type Unit } from "./lesson";
import { p } from "./sources";

export const excise: Unit = {
  key: "excise",
  title: p("Special consumption tax", "Thuế tiêu thụ đặc biệt"),
  outcome: p(
    "Identify a charge within the excise schedule, recover the tax-exclusive base, and explain why excise and VAT must be kept separate.",
    "Nhận diện khoản thu thuộc biểu thuế TTĐB, tách phần thuế khỏi giá đã bao gồm thuế và giải thích vì sao phải tách TTĐB khỏi GTGT.",
  ),
  framing: p(
    "Excise is selective: the legal description of a good or service and its date matter more than a general description such as 'entertainment' or 'beverages'.",
    "TTĐB đánh có chọn lọc: cần đọc mô tả hàng hóa, dịch vụ trong luật và xác định ngày áp dụng, không suy ra chỉ từ tên nhóm như ‘giải trí’ hay ‘đồ uống’.",
  ),
  map: p(
    "Start with scope, bases and schedules. Then use the venue's invoice values to separate taxes. The workshop uses dining sold with karaoke to test how the case is classified.",
    "Bắt đầu từ phạm vi, giá tính và biểu thuế. Sau đó dùng số liệu trên hóa đơn để tách hai sắc thuế. Bài thực hành dùng doanh thu ăn uống đi kèm karaoke để kiểm tra cách phân loại.",
  ),
  sources: ["excise", "exciseDecree", "exciseCircular", "vatReliefDecree"],
  topics: [
    topic(
      "scope",
      p(
        "Selective tax, different bases and changes over time",
        "Thuế có chọn lọc, căn cứ tính và lộ trình thuế suất",
      ),
      p(
        "Special consumption tax (SCT) applies to goods and services specifically identified by law. Producers, importers and providers of covered services can have different points at which the obligation arises. This distinguishes excise from a broad consumption tax. A schedule can use an ad valorem rate, a fixed amount by unit, or both; rate changes can be phased in. Higher rates can discourage consumption and raise revenue, but actual incidence and revenue depend on prices, substitution and compliance.",
        "Thuế tiêu thụ đặc biệt (TTĐB) áp dụng cho hàng hóa, dịch vụ được luật liệt kê. Nhà sản xuất, nhà nhập khẩu và cơ sở cung cấp dịch vụ có thể phát sinh nghĩa vụ ở các khâu khác nhau. Vì vậy TTĐB khác một sắc thuế tiêu dùng diện rộng. Biểu thuế có thể quy định tỷ lệ phần trăm, mức tuyệt đối theo đơn vị hoặc cả hai; một mức mới có thể được áp theo lộ trình. Tăng thuế có thể làm giảm tiêu dùng và tăng thu, nhưng tác động thực tế còn tùy giá, hàng thay thế và mức tuân thủ.",
      ),
      p(
        "For each line, check the legal product or service description, date, taxpayer and base before reading the rate. A tax-exclusive base multiplied by 30% gives a different result from multiplying a price that already includes the tax. The consolidated law's Article 8 lists distinct rows for karaoke and dance halls; the decree further explains which receipts are included. If the case does not establish that an activity falls within the listed service, flag the classification rather than choosing by analogy.",
        "Với mỗi dòng, xác định mô tả theo luật, ngày, người nộp và giá tính trước khi tra mức. Nhân 30% với giá chưa có thuế khác hẳn nhân với giá đã có thuế. Điều 8 của luật hợp nhất có các dòng riêng cho karaoke và vũ trường; nghị định hướng dẫn khoản thu nào tính vào doanh thu. Nếu hồ sơ chưa đủ để xếp hoạt động vào danh mục, đánh dấu cần làm rõ thay vì lấy mức của một dịch vụ có vẻ giống.",
      ),
      p(
        "A licensed karaoke venue's November 2026 file shows a directly specified SCT-exclusive base of 50 million VND for covered activities. Under Article 8, karaoke's 30% yields 15 million VND. A dance hall is a different line at 40%; do not use 30% for it just because both deliver entertainment.",
        "Hồ sơ tháng 11/2026 của cơ sở karaoke được cấp phép cho sẵn giá tính chưa gồm TTĐB là 50 triệu đồng đối với hoạt động chịu thuế. Theo Điều 8, mức 30% cho kết quả 15 triệu đồng. Vũ trường nằm ở dòng khác, mức 40%; không áp 30% chỉ vì cả hai cùng là dịch vụ giải trí.",
      ),
      p(
        "On the same date the base of a licensed dance hall is 50 million VND and is already tax-exclusive. Calculate the SCT and explain the difference.",
        "Cùng ngày, cơ sở vũ trường được cấp phép có giá tính chưa thuế là 50 triệu đồng. Tính TTĐB và giải thích vì sao khác ví dụ karaoke.",
      ),
      p(
        "20 million VND (50 × 40%), 5 million more at the same base. The change results from the service classification, not a higher amount of sales.",
        "20 triệu đồng (50 × 40%), cao hơn 5 triệu trên cùng căn cứ. Chênh lệch do phân loại dịch vụ, không phải do bán được nhiều hơn.",
      ),
    ),
    topic(
      "included-tax",
      p(
        "Recover the base from a price that includes excise",
        "Tách giá tính khi giá bán đã có TTĐB",
      ),
      p(
        "A VAT-exclusive price may still contain SCT. If the service charge before VAT is P, the excise-exclusive base is B and the rate is r, the simple ad valorem case is P = B × (1 + r). Backing out the base avoids charging excise on the excise already in the price. For karaoke, included receipts can contain food and other services connected to the venue, not just room time.",
        "Giá chưa có GTGT vẫn có thể đã gồm TTĐB. Gọi P là giá trước GTGT, B là giá chưa TTĐB và r là thuế suất. Trong trường hợp chỉ tính theo tỷ lệ, P = B × (1 + r). Phải tách B để không tính TTĐB trên chính số TTĐB đã nằm trong giá. Với karaoke, doanh thu tính thuế có thể gồm cả ăn uống và dịch vụ đi kèm, không chỉ tiền phòng.",
      ),
      p(
        "Read Article 6 of the law and Article 4 of Decree 360. Identify whether the price is before VAT and includes SCT. In this case divide by 1 + r to obtain B, and subtract B from P as a cross-check. VAT is evaluated separately on the sale under the VAT law. The ordinary karaoke service is not eligible for the general temporary VAT reduction because it is subject to SCT. The algebra here does not substitute for the special valuation rules for imports or related-party cases.",
        "Đọc Điều 6 của luật và Điều 4 Nghị định 360. Xác định giá đang xét chưa GTGT nhưng đã có TTĐB hay không. Trong bài này, chia cho 1 + r để ra B, rồi kiểm tra bằng P trừ B. Tính GTGT riêng theo Luật Thuế GTGT. Dịch vụ karaoke thông thường chịu TTĐB nên không thuộc diện giảm GTGT phổ biến xuống 8%. Công thức này không thay thế quy định đặc thù với hàng nhập hoặc giao dịch giữa các bên liên kết.",
      ),
      p(
        "On 10 December 2026, total covered karaoke receipts are 130 million VND before VAT and include SCT. Base: 130 ÷ 1.30 = 100 million; SCT: 30 million. At 10% VAT on the 130 million before VAT, the output VAT is 13 million. Multiplying 130 by the 30% SCT rate would incorrectly give 39 million.",
        "Ngày 10/12/2026, tổng doanh thu karaoke chịu thuế là 130 triệu đồng trước GTGT và đã gồm TTĐB. Giá tính TTĐB: 130 ÷ 1,30 = 100 triệu; TTĐB: 30 triệu. GTGT đầu ra bằng 10% × 130 = 13 triệu đồng. Nếu lấy 130 nhân thẳng 30% thì ra 39 triệu, tính sai do chưa loại phần TTĐB trong giá.",
      ),
      p(
        "Replace the receipts with 156 million VND, on the same price basis. Recalculate the three amounts.",
        "Thay doanh thu bằng 156 triệu đồng, giữ nguyên cách ghi giá. Tính lại giá tính TTĐB, TTĐB và GTGT đầu ra.",
      ),
      p(
        "Base 120, SCT 36, output VAT 15.6 million VND. The pre-VAT total is 120 + 36 and the customer total is 171.6 million VND.",
        "Giá tính TTĐB 120, TTĐB 36, GTGT đầu ra 15,6 triệu đồng. Giá trước GTGT là 120 + 36; số người mua trả là 171,6 triệu đồng.",
      ),
    ),
  ],
  workshop: {
    prompt: panels(
      [
        p("Line before VAT, including SCT", "Dòng tiền chưa GTGT, đã gồm TTĐB"),
        p("Million VND", "Triệu đồng"),
      ],
      [
        [p("Karaoke room charges", "Tiền phòng karaoke"), p("104", "104")],
        [
          p(
            "Food served as part of the karaoke service",
            "Đồ ăn phục vụ kèm karaoke",
          ),
          p("26", "26"),
        ],
      ],
    ),
    task: p(
      "On 10 December 2026 calculate the tax base, SCT and output VAT. Then show the effect of incorrectly omitting the food from the SCT base.",
      "Ngày 10/12/2026, tính giá tính TTĐB, TTĐB và GTGT đầu ra. Sau đó chỉ ra sai lệch nếu bỏ đồ ăn khỏi căn cứ TTĐB.",
    ),
    answer: p(
      "Include both items: 130 ÷ 1.30 = 100; SCT 30; output VAT 13. Leaving out the accompanying food would use a base of 80 and calculate SCT of 24, understating it by 6 million VND. Reconcile the scope to the nature of the combined service; a standalone restaurant is a separate fact pattern.",
      "Tính cả hai dòng: 130 ÷ 1,30 = 100; TTĐB 30; GTGT đầu ra 13. Bỏ đồ ăn sẽ làm giá tính còn 80, TTĐB còn 24, thiếu 6 triệu đồng. Phải căn cứ vào bản chất dịch vụ đi kèm; một nhà hàng độc lập là tình huống khác.",
    ),
  },
};

export const vat: Unit = {
  key: "vat",
  title: p("Value-added tax", "Thuế giá trị gia tăng"),
  outcome: p(
    "Classify supplies, explain 0% versus non-taxable treatment, and reconcile output VAT to eligible input VAT and the return.",
    "Phân loại giao dịch, phân biệt thuế suất 0% với không chịu thuế và đối chiếu GTGT đầu ra, GTGT đầu vào được khấu trừ với tờ khai.",
  ),
  framing: p(
    "The VAT credit system taxes value added across stages. Whether a sale is taxable, which rate applies and whether an input can be credited are three separate decisions.",
    "Cơ chế khấu trừ thuế GTGT đánh vào phần giá trị tăng thêm qua từng khâu. Giao dịch có chịu thuế không, áp thuế suất nào và đầu vào có được khấu trừ không là ba quyết định riêng.",
  ),
  map: p(
    "Read the scope and rate decision table first. Then reconcile invoices and payment evidence. The workshop intentionally includes two purchases from one supplier on the same day.",
    "Đọc bảng phân loại và chọn thuế suất trước. Sau đó đối chiếu hóa đơn và chứng từ thanh toán. Bài thực hành có hai lần mua cùng nhà cung cấp trong một ngày để kiểm tra điều kiện khấu trừ.",
  ),
  sources: [
    "vat",
    "vatAmendment",
    "amendment2026",
    "vatDecrees",
    "vatAppendix",
    "vatRelief",
    "vatReliefDecree",
  ],
  topics: [
    topic(
      "classification-and-rates",
      p(
        "Taxable supplies, zero-rating and temporary relief",
        "Giao dịch chịu thuế, thuế suất 0% và giảm thuế có thời hạn",
      ),
      p(
        "VAT taxes consumption, but firms record and remit it through the supply chain. Under the credit method a seller calculates output VAT; an eligible business can credit qualifying input VAT, so it is not simply taxed on all turnover without allowance for purchases. The direct method is a separate regime; its base and calculation are not the credit formula. Zero-rated supplies are taxable at 0% with a distinct evidence test, while non-taxable supplies are outside output VAT and generally do not give the same input-credit treatment.",
        "Thuế GTGT đánh vào tiêu dùng nhưng doanh nghiệp ghi nhận và nộp qua các khâu. Theo phương pháp khấu trừ, bên bán tính thuế đầu ra; đầu vào đủ điều kiện được trừ, nên không phải cứ lấy toàn bộ doanh thu nhân thuế suất rồi bỏ qua phần mua vào. Phương pháp trực tiếp có căn cứ và cách tính riêng. Giao dịch thuế suất 0% vẫn thuộc diện chịu thuế và có bộ điều kiện chứng minh; hàng hóa, dịch vụ không chịu thuế không phát sinh GTGT đầu ra và thường không cho quyền khấu trừ tương tự.",
      ),
      panels(
        [
          p("Decision", "Cần quyết định"),
          p("Evidence and outcome", "Căn cứ và kết quả"),
        ],
        [
          [
            p("Outside taxable supplies", "Không chịu thuế"),
            p(
              "Check Article 5 and amendments; do not enter it as a 0% taxable sale.",
              "Tra Điều 5 và văn bản sửa đổi; không ghi là doanh thu chịu thuế 0%.",
            ),
          ],
          [
            p("Taxable at 0% or 5%", "Chịu thuế 0% hoặc 5%"),
            p(
              "Read the specific category in Article 9 and related evidence requirements.",
              "Tra nhóm cụ thể tại Điều 9 và điều kiện chứng từ liên quan.",
            ),
          ],
          [
            p("Otherwise standard at 10%", "Các trường hợp theo mức 10%"),
            p(
              "Check whether a temporary measure changes the rate. Resolution 204 and Decree 174 reduce eligible standard-rated supplies to 8% under the credit method, from 1 July 2025 through 31 December 2026 under that measure. Do not assume extension or that all supplies qualify.",
              "Kiểm tra chính sách có thời hạn. Nghị quyết 204 và Nghị định 174 giảm từ 10% xuống 8% đối với nhóm đủ điều kiện theo phương pháp khấu trừ, từ 01/07/2025 đến hết 31/12/2026 theo chính sách này. Không mặc nhiên kéo dài hay áp cho mọi giao dịch.",
            ),
          ],
        ],
      ),
      p(
        "A credit-method seller in December 2026 has 120 million VND of confirmed eligible standard-rated supplies and 50 million VND of confirmed standard-rated supplies excluded from relief. Both amounts are before VAT. Match rate to line: 120 × 8% + 50 × 10% = 14.6 million VND output VAT. Applying 8% to the combined base would understate VAT by 1 million VND.",
        "Doanh nghiệp tính theo phương pháp khấu trừ trong tháng 12/2026 bán 120 triệu đồng thuộc nhóm đủ điều kiện giảm và 50 triệu đồng thuộc nhóm 10% không được giảm, đều là giá chưa VAT. Tính theo dòng: 120 × 8% + 50 × 10% = 14,6 triệu đồng thuế đầu ra. Nếu dùng 8% cho cả hai nhóm thì thiếu 1 triệu đồng.",
      ),
      p(
        "Another 25 million VND of the excluded standard-rated sales is recorded. What is the new output VAT? Name the evidence needed for the first group's 8% rate.",
        "Ghi nhận thêm 25 triệu đồng hàng thuộc nhóm 10% không được giảm. Tổng GTGT đầu ra là bao nhiêu? Cần căn cứ gì cho mức 8% của nhóm đầu?",
      ),
      p(
        "Output VAT is 17.1 million VND. Support the 8% by the goods/service classification, taxable timing, method and a check against the applicable relief exclusions. The customer agreeing to 8% is not a source of law.",
        "GTGT đầu ra là 17,1 triệu đồng. Muốn áp 8% phải có căn cứ phân loại hàng, dịch vụ, thời điểm, phương pháp tính và kết quả đối chiếu danh mục không được giảm. Khách đồng ý mức 8% không phải căn cứ pháp lý.",
      ),
    ),
    topic(
      "input-credit",
      p(
        "Input evidence, deduction and refund boundaries",
        "Chứng từ đầu vào, khấu trừ và giới hạn hoàn thuế",
      ),
      p(
        "Input VAT recorded in the purchase ledger is not automatically eligible input VAT. Separate use for taxable business, invoice or import documents, and payment conditions. The credit-method formula subtracts only eligible input tax; a negative position is not an automatic cash refund. A refund needs a separate statutory basis and evidence. For mixed-use purchases, check allocation rather than putting all inputs in the eligible column.",
        "Thuế GTGT đầu vào trên sổ mua hàng chưa chắc là số được khấu trừ. Kiểm tra mục đích dùng cho hoạt động chịu thuế, hóa đơn hoặc chứng từ nhập khẩu, rồi điều kiện thanh toán. Phương pháp khấu trừ chỉ trừ phần đủ điều kiện; số âm không đồng nghĩa được nhận tiền hoàn. Hoàn thuế cần căn cứ và hồ sơ riêng. Nếu đầu vào dùng chung cho hoạt động chịu và không chịu thuế, xem quy định phân bổ thay vì trừ toàn bộ.",
      ),
      p(
        "Article 14 of the VAT law and Article 26 of the implementing decree govern the evidence. In ordinary domestic purchases the VND 5 million threshold is VAT-inclusive; split purchases below that amount from the same taxpayer on the same day are assessed together for the non-cash requirement. Special payment arrangements and documented deferred payment have additional rules. This exercise uses purchases already paid and no exceptions.",
        "Điều 14 Luật Thuế GTGT và Điều 26 nghị định hướng dẫn quy định về chứng từ. Với giao dịch mua trong nước thông thường, ngưỡng 5 triệu đồng là giá đã có GTGT; mua nhiều lần dưới ngưỡng trong một ngày từ cùng người nộp thuế thì cộng lại để kiểm tra điều kiện thanh toán không dùng tiền mặt. Thanh toán đặc thù và mua trả chậm có quy định riêng. Bài này chỉ xét khoản đã trả, không có ngoại lệ.",
      ),
      p(
        "For December 2026, output VAT is 14.6 million VND. Purchase X: 5.5 million VAT-inclusive, paid by bank transfer, VAT 0.5 million, otherwise eligible. Purchase Y: 11 million VAT-inclusive, paid in cash, VAT 1 million, no exception. Claim only 0.5 million; net VAT is 14.1 million. Show why Y was excluded rather than deleting its invoice from the records.",
        "Tháng 12/2026 có 14,6 triệu đồng GTGT đầu ra. Mua X: 5,5 triệu đã có GTGT, chuyển khoản, GTGT 0,5 triệu, đủ điều kiện khác. Mua Y: 11 triệu đã có GTGT, trả tiền mặt, GTGT 1 triệu, không có ngoại lệ. Chỉ khấu trừ 0,5 triệu, còn phải nộp 14,1 triệu. Ghi lý do loại Y chứ không xóa hóa đơn khỏi sổ.",
      ),
      p(
        "Replace Y with two cash invoices from the same seller on one day. Each is 3.3 million VND including 0.3 million VAT. Can either input be claimed on these facts?",
        "Thay Y bằng hai hóa đơn mua của cùng người bán trong cùng ngày, đều trả tiền mặt. Mỗi hóa đơn 3,3 triệu đồng gồm 0,3 triệu GTGT. Có được khấu trừ một trong hai không?",
      ),
      p(
        "No. Their same-seller, same-day total including VAT is 6.6 million VND, so non-cash evidence is required in the ordinary case. The combined 0.6 million remains outside the deductible VAT column.",
        "Không. Tổng hai lần mua cùng người bán, cùng ngày là 6,6 triệu đồng đã có GTGT, nên phải có chứng từ thanh toán không dùng tiền mặt trong trường hợp thông thường. Không đưa 0,6 triệu đồng vào cột GTGT được khấu trừ.",
      ),
    ),
  ],
  workshop: {
    prompt: panels(
      [
        p("December 2026 record", "Chứng từ tháng 12/2026"),
        p("Amount in million VND", "Số tiền (triệu đồng)"),
      ],
      [
        [
          p(
            "Sales before VAT: eligible / excluded",
            "Bán chưa GTGT: đủ điều kiện giảm / không được giảm",
          ),
          p("90 at 8% / 40 at 10%", "90 mức 8% / 40 mức 10%"),
        ],
        [
          p("Business input A by bank transfer", "Đầu vào A chuyển khoản"),
          p("11 gross; VAT 1", "11 gồm GTGT; thuế 1"),
        ],
        [
          p(
            "Same seller, same day; both paid cash",
            "Cùng người bán, cùng ngày; đều trả tiền mặt",
          ),
          p("3.3 each, VAT 0.3 each", "3,3 mỗi hóa đơn, GTGT 0,3 mỗi hóa đơn"),
        ],
      ],
    ),
    task: p(
      "Reconcile output, eligible input, excluded input and net VAT. Then explain the result if the two smaller invoices are properly paid non-cash instead, with all other requirements met.",
      "Đối chiếu đầu ra, đầu vào được trừ, đầu vào bị loại và số phải nộp. Sau đó tính lại nếu hai hóa đơn nhỏ được thanh toán không dùng tiền mặt đúng quy định và đáp ứng các điều kiện còn lại.",
    ),
    answer: p(
      "Output 11.2; eligible 1; excluded 0.6; payable 10.2 million VND. If both payments qualify, eligible input rises to 1.6 and payable falls to 9.6. Output VAT remains unchanged.",
      "Đầu ra 11,2; đầu vào được trừ 1; bị loại 0,6; phải nộp 10,2 triệu đồng. Nếu đủ điều kiện thanh toán, đầu vào được trừ tăng lên 1,6, phải nộp còn 9,6. GTGT đầu ra không đổi.",
    ),
  },
};
