import { examLaw, sourceLink } from "./exam-sources";
import { panels } from "./lesson";
import { p, taxCourseId, taxSources, type Text } from "./sources";
import { paragraphs as ps, vatRule } from "./vat-rules";

export const taxMockModuleId = `${taxCourseId}-mock-exam`;
export const taxMockSessionId = `${taxCourseId}-mock-final`;
export const taxMockMinutes = 75;
export const taxMockQuestions = [
  {
    id: "property",
    minutes: 15,
    points: 2,
    title: p("Property-tax policy", "Chính sách thuế tài sản"),
  },
  {
    id: "personal",
    minutes: 20,
    points: 2,
    title: p(
      "Personal income from several sources",
      "Thuế TNCN từ nhiều nguồn",
    ),
  },
  {
    id: "enterprise",
    minutes: 40,
    points: 6,
    title: p(
      "Import, distribution and tax reconciliation",
      "Nhập khẩu, phân phối và đối chiếu thuế",
    ),
  },
] as const;

type RubricRow = readonly [criterion: Text, points: number];
const rubric = (...rows: RubricRow[]) => {
  const number = (points: number) =>
    p(String(points), String(points).replace(".", ","));
  return ps(
    p("### Marking rubric", "### Thang điểm"),
    panels(
      [
        p("Evidence needed for full credit", "Tiêu chí đạt điểm tối đa"),
        p("Marks", "Điểm"),
      ],
      [
        ...rows.map(([criterion, points]) => [criterion, number(points)]),
        [
          p("Total", "Tổng"),
          number(rows.reduce((total, row) => total + row[1], 0)),
        ],
      ],
    ),
  );
};
const law = examLaw;
const sctCredit = sourceLink(
  taxSources.exciseDecree.url,
  "Decree 360/2025/NĐ-CP, Art. 4(1)(d) and Art. 8(4)–(5), (7)",
  "Nghị định 360/2025/NĐ-CP, điểm d khoản 1 Điều 4 và khoản 4–5, 7 Điều 8",
);
const pitRelief = sourceLink(
  taxSources.incomeReliefDecree.url,
  "Decree 398/2026/NĐ-CP, Art. 2",
  "Nghị định 398/2026/NĐ-CP, Điều 2",
);
const capital = sourceLink(
  taxSources.pitDecree.url,
  "Decree 253/2026/NĐ-CP, Arts. 9 and 52",
  "Nghị định 253/2026/NĐ-CP, Điều 9 và 52",
);

const paper = [
  p(
    "A coastal city wants a more stable source of revenue for flood protection. A contractor proposes a recurring levy on the assessed value of land and buildings and a lower reliance on transaction-related receipts. Local officials expect some long-time owner-occupiers to have valuable property but little cash income.",
    "Một thành phố ven biển cần nguồn thu ổn định hơn để chống ngập. Có đề xuất thu định kỳ trên giá trị được định giá của cả đất và công trình, đồng thời giảm phụ thuộc vào các khoản thu khi giao dịch. Chính quyền dự báo một số hộ ở lâu năm có nhà đất giá trị cao nhưng thu nhập tiền mặt thấp.",
  ),
  p(
    "Write a short policy memo. (a) Explain how at least two existing Vietnamese taxes or fees already relate to property; identify the triggering event and what is taxed or charged. (b) Recommend adopting, modifying, or rejecting the proposed levy. Give one reason tied to the city's goal, one drawback and a practical safeguard. Distinguish existing law from your proposal.",
    "Viết một bản phân tích ngắn. (a) Giải thích ít nhất hai khoản thuế hoặc lệ phí hiện hành ở Việt Nam có liên quan đến bất động sản, nêu sự kiện phát sinh và đối tượng hoặc căn cứ tính. (b) Đề xuất áp dụng, điều chỉnh hoặc không áp dụng khoản thu mới. Nêu một lý do gắn với mục tiêu của thành phố, một bất lợi và một biện pháp xử lý khả thi. Phân biệt quy định hiện hành với phương án đề xuất.",
  ),
] as const;

const household = ps(
  p(
    "A confirmed Vietnamese tax resident has the following 2026 amounts (million VND). December receipts are ordinary cash income. Rent is from one commercial property, not lodging; 1,240 is the only annual business turnover and the taxpayer qualifies for the 2026 business PIT reduction. The rental income and investment amounts are gross of PIT. All data needed to compute liabilities are provided; no other deductions or income apply.",
    "Một cá nhân đã xác định là cư trú về thuế tại Việt Nam có các khoản sau trong năm 2026 (triệu đồng). Khoản nhận trong tháng 12 đều bằng tiền. Đây là cho thuê một bất động sản thương mại, không phải dịch vụ lưu trú; 1.240 là toàn bộ doanh thu kinh doanh năm và cá nhân đủ điều kiện giảm thuế TNCN kinh doanh năm 2026. Khoản cho thuê và đầu tư đều ghi trước thuế TNCN. Không có thu nhập hay giảm trừ khác.",
  ),
  panels(
    [
      p("Record", "Khoản mục"),
      p("Amount or condition", "Số tiền hoặc điều kiện"),
    ],
    [
      [
        p(
          "Wages subject to tax before deductions",
          "Tiền lương chịu thuế trước giảm trừ",
        ),
        p(
          "1,584; eligible insurance 48; one eligible dependent for exactly six months",
          "1.584; bảo hiểm đủ điều kiện 48; một người phụ thuộc đủ điều kiện đúng sáu tháng",
        ),
      ],
      [
        p("Payroll PIT already withheld", "Thuế TNCN đã khấu trừ trên lương"),
        p("266", "266"),
      ],
      [
        p("Annual rent turnover", "Doanh thu cho thuê cả năm"),
        p("1,240", "1.240"),
      ],
      [
        p(
          "December: private loan interest from a company; cash dividend; bank deposit interest",
          "Tháng 12: lãi cho công ty vay; cổ tức tiền mặt; lãi tiền gửi tại ngân hàng",
        ),
        p("64; 96; 24", "64; 96; 24"),
      ],
    ],
  ),
  p(
    "(a) Show the annual taxable wage base, PIT by bracket and the employment balance after withholding. (b) Compute rental PIT before and after the reduction; explain which investment receipts are taxed and compute their PIT. Give the sum of liabilities across the categories before withholding. Do not calculate rental VAT or assume all amounts settle on one tax return.",
    "(a) Trình bày thu nhập tính thuế từ lương năm, tiền thuế theo từng bậc và số còn nộp sau khấu trừ trên lương. (b) Tính thuế TNCN cho thuê trước và sau giảm; nêu khoản đầu tư nào chịu thuế và tính số thuế. Cộng nghĩa vụ các nhóm trước khi trừ số đã khấu trừ. Không tính GTGT cho thuê và không giả định rằng mọi khoản quyết toán chung trên một tờ khai.",
  ),
);

const company = ps(
  p(
    "An independent distributor uses the VAT credit method and files monthly. All sales below are in December 2026; the CIT items are for the full 2026 year. Use million VND unless a value or exchange rate is explicitly in USD or VND. Use the supplied customs tariff and stipulated VAT classifications; they are assumptions for this case, not a live tariff lookup.",
    "Một doanh nghiệp phân phối độc lập tính GTGT theo phương pháp khấu trừ và khai theo tháng. Các giao dịch bán dưới đây phát sinh tháng 12/2026; số liệu TNDN dùng cho cả năm 2026. Đơn vị là triệu đồng trừ khoản ghi rõ USD hoặc đồng. Thuế suất xuất nhập khẩu và phân loại GTGT được cho sẵn để làm bài, không dùng để thay biểu thuế áp dụng cho hồ sơ thật.",
  ),
  panels(
    [p("File", "Hồ sơ"), p("Data", "Dữ liệu")],
    [
      [
        p("Import shipment", "Lô hàng nhập"),
        p(
          "2,000 identical cases of beer, FOB at the port of shipment USD 12,000. Ocean freight USD 800 and insurance USD 200 to the first Vietnamese import border are not in the price. An additional USD 250 for separate inland trucking after the border is not part of the sale price. Customs FX 25,000 VND/USD; later settlement at 24,700. Exercise import duty 8%; beer VAT 10%; no other border taxes except SCT. All import taxes were paid in full.",
          "2.000 thùng bia đồng nhất, giá FOB tại cảng đi 12.000 USD. Cước biển 800 USD và bảo hiểm 200 USD đến cửa khẩu nhập đầu tiên của Việt Nam chưa nằm trong giá. Chặng xe nội địa riêng sau cửa khẩu 250 USD không nằm trong giá mua. Tỷ giá hải quan 25.000 đồng/USD; tỷ giá thanh toán sau 24.700. Thuế nhập khẩu giả định 8%; GTGT của bia 10%; tại cửa khẩu không có sắc thuế khác ngoài thuế nhập, TTĐB và GTGT. Đã nộp đầy đủ các khoản này.",
        ),
      ],
      [
        p("Beer agency statement", "Báo cáo của đại lý bia"),
        p(
          "1,800 cases sent to an independent fixed-price commission agent, 1,500 actually sold for 0.605 per case including VAT and SCT. The fee is 18 before VAT. No separate agency VAT entry beyond the input amounts already stated below. The paid import SCT and sold quantities are fully documented. The remaining beer was not sold this month.",
          "Gửi 1.800 thùng cho đại lý độc lập bán đúng giá hưởng hoa hồng; thực bán 1.500 thùng với giá 0,605 triệu/thùng đã gồm GTGT và TTĐB. Hoa hồng 18 triệu chưa thuế. Không tính thêm GTGT của hoa hồng ngoài các khoản đầu vào đã ghi bên dưới. Có đủ chứng từ nộp TTĐB khâu nhập và chứng từ về lượng thực bán. Số bia còn lại chưa bán trong tháng.",
        ),
      ],
      [
        p("Other sales and export", "Bán hàng khác và xuất khẩu"),
        p(
          "Domestic wooden serving boards: 90 before VAT, confirmed eligible at 8%. Scrap: 22 including confirmed 10% VAT. A separate shipment of domestically purchased wooden serving boards is actually exported at CIF USD 9,600, including USD 520 international freight and USD 80 international insurance shown separately. Export FX is 25,000 VND/USD; use exercise export duty 0%. The export meets the 0% VAT conditions and is not made from the imported beer.",
          "Bán nội địa thớt gỗ dùng để bày món ăn: 90 chưa thuế, đã xác định đủ điều kiện 8%. Phế liệu: 22 đã gồm thuế GTGT 10% theo hồ sơ. Một lô thớt gỗ mua trong nước đã thực xuất, giá CIF 9.600 USD gồm 520 USD cước quốc tế và 80 USD bảo hiểm quốc tế xác định riêng. Tỷ giá tờ khai xuất 25.000 đồng/USD; thuế xuất khẩu theo giả định 0%. Lô xuất đủ điều kiện thuế suất GTGT 0% và không làm từ bia nhập khẩu.",
        ),
      ],
      [
        p("VAT input file", "Hồ sơ GTGT đầu vào"),
        p(
          "No opening credit. Import VAT meets all credit conditions. Domestic input VAT of 6.40 is fully eligible. In addition, two packing-supply purchases of 3.24 each including VAT (VAT 0.24 each) were made from the same supplier on the same day and paid in cash. The invoices are valid; no payment exception applies.",
          "Không có số khấu trừ chuyển từ kỳ trước. GTGT khâu nhập đủ điều kiện khấu trừ. GTGT mua trong nước 6,40 đủ điều kiện. Ngoài ra có hai lần mua vật tư đóng gói cùng người bán, cùng ngày, mỗi lần 3,24 đã gồm GTGT (tiền thuế 0,24 mỗi lần), đều trả tiền mặt. Hóa đơn hợp lệ; không có ngoại lệ thanh toán.",
        ),
      ],
      [
        p("Annual CIT closing worksheet", "Bảng quyết toán TNDN năm"),
        p(
          "Book profit before tax is 900, already reflecting all accounting for the sales, stock, FX, VAT and other items above. All tax adjustments other than those requested here are already reflected. Profit includes an administrative fine of 15 and a full year of interest at 22% on 600 borrowed from an unrelated individual. The ordinary 20% Civil Code ceiling applies; capital is fully paid, and other interest conditions are met. Eligible losses: 50. CIT installments paid: 145. Both prior and current annual revenue exceed VND 50 billion; the firm uses 20% CIT and has no incentives.",
          "Lợi nhuận kế toán trước thuế 900 đã phản ánh doanh thu, hàng tồn kho, chênh lệch tỷ giá, GTGT và toàn bộ các nghiệp vụ trên. Các điều chỉnh thuế khác ngoài nội dung được hỏi đã được xử lý trong số liệu. Lợi nhuận đã trừ khoản phạt hành chính 15 và lãi vay cả năm với lãi suất 22% trên khoản vay 600 từ cá nhân không liên kết. Áp trần lãi suất thông thường 20% của Bộ luật Dân sự; đã góp đủ vốn và đáp ứng các điều kiện khác về lãi vay. Lỗ đủ điều kiện chuyển 50. TNDN đã tạm nộp 145. Doanh thu năm trước và năm nay đều vượt 50 tỷ đồng; áp thuế suất TNDN 20%, không ưu đãi.",
        ),
      ],
    ],
  ),
  p(
    "**(a) Customs and border taxes (1.50).** Calculate import and export values, duty in each direction, import SCT and import VAT. State why the later settlement rate and separate inland trucking do not change the declaration base.",
    "**(a) Hải quan và thuế tại cửa khẩu (1,50).** Tính trị giá nhập, trị giá xuất, thuế xuất và thuế nhập, TTĐB khâu nhập và GTGT khâu nhập. Nêu lý do tỷ giá thanh toán sau và cước nội địa riêng không làm đổi căn cứ tính thuế theo tờ khai.",
  ),
  p(
    "**(b) Domestic SCT (1.50).** Use the agent's actual sales, not the dispatch figure. Calculate the SCT-exclusive base, sales SCT, import SCT deductible against those sales and the balance payable. State what happens to the quantity not sold, and whether commission reduces the SCT base.",
    "**(b) TTĐB bán trong nước (1,50).** Dùng lượng đại lý thực bán, không dùng lượng gửi. Tính giá chưa TTĐB, TTĐB đầu ra, TTĐB khâu nhập được khấu trừ cho lượng đã bán và số còn nộp. Giải thích cách xử lý lượng chưa bán và hoa hồng có làm giảm giá tính thuế hay không.",
  ),
  p(
    "**(c) December VAT return (1.50).** Show output by line, eligible credit by source, treatment of the two cash invoices and net VAT. Do not add the full border tax payment to VAT credit.",
    "**(c) Tờ khai GTGT tháng 12 (1,50).** Ghi thuế đầu ra theo từng dòng, thuế được khấu trừ theo nguồn, cách xử lý hai hóa đơn trả tiền mặt và số GTGT còn nộp. Không đưa toàn bộ khoản tiền nộp ở cửa khẩu vào số được khấu trừ.",
  ),
  p(
    "**(d) Annual CIT (1.50).** Reconcile profit, add-backs and eligible loss; compute tax before installments and remaining CIT. Do not rebuild book profit from the December VAT file.",
    "**(d) Quyết toán TNDN năm (1,50).** Đối chiếu lợi nhuận, các khoản cộng lại và số lỗ đủ điều kiện; tính số thuế trước tạm nộp và số còn nộp. Không dựng lại lợi nhuận kế toán từ hồ sơ GTGT tháng 12.",
  ),
);

const propertySolution = ps(
  p(
    "One defensible memo would **modify the proposal** by piloting a recurrent land-only levy with a regularly updated value base. Existing non-agricultural land-use tax is tied to using specified land and generally uses taxable area and a legal land price; it is not a general levy on the market value of all land and buildings. The registration fee arises on a qualifying registration, is typically a one-off charge for that event, and uses its own base and exemptions. A seller's PIT on a qualifying property transfer is another valid example; it is triggered by transfer, subject to statutory exemptions, not by simply retaining the property.",
    "Một phương án hợp lý là **điều chỉnh đề xuất** bằng cách thí điểm thu định kỳ trên đất, cập nhật căn cứ định giá định kỳ. Thuế sử dụng đất phi nông nghiệp hiện hành gắn với việc sử dụng nhóm đất luật định, thường căn cứ vào diện tích tính thuế và giá đất theo quy định; không phải thuế trên toàn bộ giá thị trường của mọi nhà và đất. Lệ phí trước bạ phát sinh khi đăng ký thuộc diện phải nộp, thường thu một lần cho lần đăng ký đó và có căn cứ, trường hợp miễn riêng. Thuế TNCN của bên chuyển nhượng cũng là ví dụ đúng nếu nêu rõ thuế phát sinh khi chuyển nhượng, còn phải xét diện miễn, chứ không thu chỉ vì vẫn giữ nhà đất.",
  ),
  p(
    "A recurrent base can be less dependent on how many properties sell each year. Excluding buildings also avoids directly taxing improvements, but an increase in assessed land value can still leave pensioners with a cash bill they cannot meet. Offer a capped, means-tested deferral on owner-occupied homes until transfer, with clear valuation notices and an appeals route. This is a proposed design, not a statement of current law. A different recommendation can earn full credit if it responds to the facts and justifies its safeguard.",
    "Căn cứ thu định kỳ ít phụ thuộc số giao dịch từng năm hơn. Không tính công trình cũng tránh đánh trực tiếp vào phần giá trị do chủ nhà sửa chữa, nhưng giá đất tính thuế tăng vẫn có thể khiến người sống bằng lương hưu không đủ tiền nộp. Có thể cho hộ thu nhập thấp đang ở chính hoãn nộp trong một giới hạn đến khi chuyển nhượng, kèm thông báo định giá và cơ chế khiếu nại rõ ràng. Đây là phương án đề xuất, không phải luật hiện hành. Có thể chọn hướng khác và vẫn đạt tối đa nếu lập luận sát tình huống, giải thích được cách khắc phục.",
  ),
  law.property,
  law.registration,
  law.pit,
  rubric(
    [
      p(
        "First existing measure: correct event and base or legal scope.",
        "Khoản thu hiện hành thứ nhất: đúng sự kiện và căn cứ hoặc phạm vi.",
      ),
      0.5,
    ],
    [
      p(
        "Second existing measure: correct event and base or legal scope.",
        "Khoản thu hiện hành thứ hai: đúng sự kiện và căn cứ hoặc phạm vi.",
      ),
      0.5,
    ],
    [
      p(
        "Clear recommendation and reason linked to stable local funding.",
        "Đề xuất rõ, lập luận gắn với mục tiêu ổn định nguồn thu.",
      ),
      0.5,
    ],
    [
      p(
        "Specific drawback and workable safeguard; no confusion with current law.",
        "Nêu bất lợi cụ thể và biện pháp khả thi; không nhầm với luật hiện hành.",
      ),
      0.5,
    ],
  ),
);

const personalSolution = ps(
  p(
    "**Wages.** Personal deduction = 15.5 × 12 = 186; dependent deduction = 6.2 × 6 = 37.2. The annual wage base is 1,584 − 48 − 186 − 37.2 = **1,312.8**. Tax by bracket: 120 × 5% = 6; 240 × 10% = 24; 360 × 20% = 72; 480 × 30% = 144; 112.8 × 35% = 39.48. Employment PIT = **285.48**; less 266 withheld, **19.48** remains for the wage settlement.",
    "**Tiền lương.** Giảm trừ bản thân = 15,5 × 12 = 186; người phụ thuộc = 6,2 × 6 = 37,2. Thu nhập tính thuế năm là 1.584 − 48 − 186 − 37,2 = **1.312,8**. Thuế theo bậc: 120 × 5% = 6; 240 × 10% = 24; 360 × 20% = 72; 480 × 30% = 144; 112,8 × 35% = 39,48. Thuế lương năm **285,48**; trừ 266 đã khấu trừ, còn **19,48** khi quyết toán lương.",
  ),
  p(
    "**Rental and investment.** Rental PIT before reduction = (1,240 − 1,000) × 5% = 12; after 30% reduction = **8.40**. Loan interest from the company: 64 × 5% = 3.20; cash dividend: 96 × 5% = 4.80; ordinary bank deposit interest: zero, exempt. Total liability for comparison = 285.48 + 8.40 + 3.20 + 4.80 = **301.88 million VND**, not the remaining balance on a single return.",
    "**Cho thuê và đầu tư vốn.** TNCN cho thuê trước giảm = (1.240 − 1.000) × 5% = 12; giảm 30%, còn **8,40**. Lãi cho công ty vay: 64 × 5% = 3,20; cổ tức tiền mặt: 96 × 5% = 4,80; lãi tiền gửi ngân hàng thông thường được miễn. Tổng nghĩa vụ để đối chiếu = 285,48 + 8,40 + 3,20 + 4,80 = **301,88 triệu đồng**, không phải số còn nộp trên một tờ khai.",
  ),
  law.pit,
  law.rental,
  law.rentalAmendment,
  pitRelief,
  capital,
  rubric(
    [
      p(
        "Wage base: eligible insurance and both deductions with correct periods.",
        "Căn cứ tính thuế lương: bảo hiểm và hai khoản giảm trừ đúng kỳ.",
      ),
      0.5,
    ],
    [
      p(
        "Marginal brackets, wage tax and separate balance after withholding.",
        "Đúng cách tính theo bậc, thuế lương và số còn nộp sau khấu trừ.",
      ),
      0.5,
    ],
    [
      p(
        "Rental: annual threshold, 5% on the excess, then 30% reduction.",
        "Cho thuê: đúng ngưỡng năm, tính 5% phần vượt rồi giảm 30%.",
      ),
      0.5,
    ],
    [
      p(
        "Investment treatment (0.25); correctly aggregate liability before withholding (0.25).",
        "Phân loại khoản đầu tư (0,25); tổng hợp nghĩa vụ trước khấu trừ (0,25).",
      ),
      0.5,
    ],
  ),
);

const businessSolution = ps(
  p(
    "**(a) Customs and border taxes.** Import customs value is (12,000 + 800 + 200) × 25,000 = **325**. Do not add trucking after the first import border or substitute the payment rate. Import duty = 325 × 8% = **26**. Import SCT = (325 + 26) × 65% = **228.15**. Import VAT = (325 + 26 + 228.15) × 10% = **57.915**. Export value = (9,600 − 520 − 80) × 25,000 = **225**; export duty **0** at the assumed rate. The CIF receipt is not the customs value because the separately identified international freight and insurance are outside the export boundary.",
    "**(a) Hải quan và thuế tại cửa khẩu.** Trị giá nhập = (12.000 + 800 + 200) × 25.000 = **325**. Không cộng cước sau cửa khẩu nhập đầu tiên và không dùng tỷ giá thanh toán. Thuế nhập = 325 × 8% = **26**. TTĐB khâu nhập = (325 + 26) × 65% = **228,15**. GTGT khâu nhập = (325 + 26 + 228,15) × 10% = **57,915**. Trị giá xuất = (9.600 − 520 − 80) × 25.000 = **225**; thuế xuất **0** theo thuế suất giả định. Giá CIF không phải trị giá hải quan vì cước và bảo hiểm quốc tế đã xác định riêng nằm ngoài ranh giới tính trị giá xuất.",
  ),
  p(
    "**(b) Domestic SCT.** Actual turnover inclusive of VAT is 1,500 × 0.605 = 907.5; before VAT it is **825**. Divide by 1.65 to get an SCT base of **500**; sales SCT = **325**. Credit the lesser of 325 or 228.15 × 1,500 ÷ 2,000 = **171.1125**; net domestic SCT = **153.8875** (153.888 rounded). Keep 300 unsold cases at the agent and 200 in the warehouse outside the domestic sales calculation. Their imported SCT is not a credit against this month's sales. Do not subtract the 18 commission from the prescribed price.",
    "**(b) TTĐB bán trong nước.** Doanh thu thực bán đã gồm GTGT = 1.500 × 0,605 = 907,5; giá trước GTGT là **825**. Chia 1,65 được giá tính TTĐB **500**; tính được **325** TTĐB đầu ra. Mức khấu trừ là số nhỏ hơn giữa 325 và 228,15 × 1.500 ÷ 2.000 = **171,1125**; TTĐB nội địa còn **153,8875** (làm tròn 153,888). Loại khỏi phép tính bán trong nước 300 thùng còn tại đại lý và 200 thùng còn ở kho. Không dùng TTĐB khâu nhập của lượng này để khấu trừ cho hàng bán tháng này. Không trừ 18 hoa hồng khỏi giá do bên bán quy định.",
  ),
  p(
    "**(c) VAT.** Output: beer 825 × 10% = 82.50; boards 90 × 8% = 7.20; scrap 22 ÷ 1.10 × 10% = 2; the qualifying export contributes zero. Total output = **91.70**. Same-day purchases have a combined VAT-inclusive value of 6.48, above the 5 threshold, and were paid cash, so neither 0.24 credit is allowed. Eligible input = 57.915 + 6.40 = **64.315**; net VAT = **27.385**. The SCT deduction on sold beer does not lower the beer's output VAT base and the local sales percentage is not used to prorate eligible import VAT in this case.",
    "**(c) GTGT.** Đầu ra: bia 825 × 10% = 82,50; thớt gỗ 90 × 8% = 7,20; phế liệu 22 ÷ 1,10 × 10% = 2; hàng xuất đủ điều kiện nên thuế đầu ra bằng 0. Tổng đầu ra **91,70**. Hai khoản mua cùng người bán, cùng ngày có tổng giá đã gồm thuế 6,48 triệu, trên ngưỡng 5 triệu và trả tiền mặt, nên không khấu trừ hai khoản 0,24. Đầu vào được trừ = 57,915 + 6,40 = **64,315**; GTGT còn nộp **27,385**. Khấu trừ TTĐB của bia đã bán không làm giảm giá tính GTGT đầu ra của bia; theo dữ kiện bài này, không phân bổ GTGT khâu nhập đủ điều kiện theo tỷ lệ bia đã bán.",
  ),
  p(
    "**(d) CIT.** Add back the administrative fine of 15 and the excess interest: 600 × (22% − 20%) = 12. Taxable income = 900 + 15 + 12 − 50 = **877**. Annual CIT = 877 × 20% = **175.40**; remaining CIT = 175.40 − 145 = **30.40**. The annual book-profit figure already includes the accounted December sales and other items; do not bring them in a second time.",
    "**(d) TNDN.** Cộng lại tiền phạt 15 và phần lãi vay vượt trần: 600 × (22% − 20%) = 12. Thu nhập tính thuế = 900 + 15 + 12 − 50 = **877**. Thuế năm = 877 × 20% = **175,40**; còn nộp 175,40 − 145 = **30,40**. Lợi nhuận kế toán năm đã phản ánh doanh thu tháng 12 và các nghiệp vụ khác; không đưa vào lần nữa.",
  ),
  law.value,
  law.tariff,
  law.sct,
  sctCredit,
  law.vat,
  vatRule.annexes,
  vatRule.evidence,
  law.cit,
  law.civil,
  rubric(
    [
      p(
        "(a) Import value and duty (0.50); import SCT and VAT (0.50); export value, duty and correct treatment of timing/charges (0.50).",
        "(a) Trị giá và thuế nhập (0,50); TTĐB và GTGT khâu nhập (0,50); trị giá, thuế xuất và xử lý đúng mốc tỷ giá, chi phí (0,50).",
      ),
      1.5,
    ],
    [
      p(
        "(b) Actual units and commission treatment (0.50); price and gross SCT (0.50); quantity-based, capped credit and balance (0.50).",
        "(b) Lượng thực bán và xử lý hoa hồng (0,50); giá tính và TTĐB đầu ra (0,50); khấu trừ theo lượng với mức trần và số còn nộp (0,50).",
      ),
      1.5,
    ],
    [
      p(
        "(c) Output by line (0.50); eligible amounts and explanation of cash exclusion (0.50); net VAT (0.50).",
        "(c) Đầu ra từng dòng (0,50); đầu vào đủ điều kiện và lý do loại khoản tiền mặt (0,50); GTGT còn nộp (0,50).",
      ),
      1.5,
    ],
    [
      p(
        "(d) Penalty and interest add-backs (0.50); taxable income after losses (0.50); annual and unpaid CIT (0.50).",
        "(d) Cộng lại tiền phạt và lãi vay (0,50); thu nhập tính thuế sau chuyển lỗ (0,50); thuế năm và số còn nộp (0,50).",
      ),
      1.5,
    ],
  ),
);

const prompts = [ps(...paper), household, company];
const answers = [propertySolution, personalSolution, businessSolution];
const intro = p(
  "**75 minutes · 10 marks · Open notes.** This is optional self-marking practice, not the graded final. Work on paper or in the draft fields below; nothing is submitted or graded by the site. For each calculation show the starting amounts, the applicable rule or assumption, the formula and the result with units. Keep full precision in intermediate steps and round final answers to three decimals where needed. Rules checked 14 December 2026; use the periods and assumptions stated in each case.",
  "**75 phút · 10 điểm · Được dùng tài liệu.** Đây là bài thi thử tự chấm, không thay bài thi cuối kỳ chính thức. Làm trên giấy hoặc nhập nháp bên dưới; hệ thống không nhận bài hay chấm điểm. Với mỗi phép tính, ghi số liệu đầu vào, quy định hoặc giả định áp dụng, công thức và kết quả kèm đơn vị. Giữ đủ chữ số ở các bước trung gian; nếu cần, chỉ làm tròn kết quả cuối đến ba chữ số thập phân. Văn bản được đối chiếu đến 14/12/2026; dùng kỳ và giả định ghi trong từng câu.",
);
const marking = p(
  "## Solutions and self-marking\n\nOpen after your attempt. Award method credit for correct steps. Carry an earlier arithmetic error forward when the later reasoning is correct; do not deduct twice for the same error. Accept a sound alternative policy argument. A bare number cannot earn marks allocated to classification, evidence or workings.",
  "## Lời giải và tự chấm\n\nChỉ mở sau khi làm bài. Cho điểm các bước làm đúng. Nếu dùng số sai ở bước trước nhưng xử lý đúng ở bước sau, không trừ hai lần cho cùng một lỗi tính. Chấp nhận lập luận chính sách khác nếu hợp lý. Chỉ ghi kết quả không được tính điểm dành cho phân loại, chứng từ hoặc cách làm.",
);

function render(lang: 0 | 1) {
  return [
    intro[lang],
    "::tax-mock-workspace",
    ...taxMockQuestions.map((q, i) =>
      [
        lang
          ? `## Câu ${i + 1}. ${q.title[1]} (${q.points} điểm · ${q.minutes} phút)`
          : `## Question ${i + 1}. ${q.title[0]} (${q.points} marks · ${q.minutes} minutes)`,
        prompts[i]![lang],
      ].join("\n\n"),
    ),
    marking[lang],
    ...answers.map((solution, i) =>
      [
        "::reading-answer",
        lang ? `## Lời giải câu ${i + 1}` : `## Question ${i + 1} solution`,
        solution[lang],
        "::end-reading-answer",
      ].join("\n\n"),
    ),
  ].join("\n\n");
}

export const taxMockSession = {
  id: taxMockSessionId,
  order: 1,
  type: "LESSON_EXPLORATION" as const,
  title: "75-minute mock final",
  titleVi: "Đề thi thử cuối kỳ (75 phút)",
  estimatedMinutes: taxMockMinutes,
  content: render(0),
  contentVi: render(1),
};
