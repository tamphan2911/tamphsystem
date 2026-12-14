import { examLaw as law, sourceLink as link } from "./exam-sources";
import { panels, topic, type Unit } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const env = link(
  "https://vanban.chinhphu.vn/?docid=98568&pageid=27160",
  "Law 57/2010/QH12, Arts. 2–8 and 10–11",
  "Luật 57/2010/QH12, Điều 2–8 và 10–11",
);
const bags = link(
  "https://datafiles.chinhphu.vn/cpp/files/vbpq/2018/10/579.signed.pdf#page=2",
  "Resolution 579/2018/UBTVQH14, Art. 1, row IV; effective from 1 January 2019",
  "Nghị quyết 579/2018/UBTVQH14, Điều 1 mục IV; áp dụng từ 01/01/2019",
);
const resource = link(
  "https://vanban.chinhphu.vn/?docid=92487&pageid=27160",
  "Law 45/2009/QH12, Arts. 2–7 and 9 (read with amendments)",
  "Luật 45/2009/QH12, Điều 2–7 và 9 (đọc cùng văn bản sửa đổi)",
);
const guide = link(
  "https://xaydungchinhsach.chinhphu.vn/van-ban-hop-nhat-thong-tu-huong-dan-thue-tai-nguyen-11926091416211267.htm",
  "33/2026/VBHN-TT-BTC, Arts. 2–6 and 9",
  "33/2026/VBHN-TT-BTC, Điều 2–6 và 9",
);

const environment = topic(
  "environmental-protection-tax",
  p(
    "Environmental protection tax and packaging",
    "Thuế bảo vệ môi trường và bao bì",
  ),
  ps(
    p(
      "Environmental protection tax is an indirect product tax under Law 57/2010. The legislature specifies the goods rather than charging all environmentally harmful activities. The list covers product groups including fuels and specified plastic bags. Producers and importers normally remit; the statutory rules also address entrusted imports. In a bag case, the classification turns on material and purpose. Qualifying pre-packaged goods and certified environmentally friendly bags can be outside the taxable bag definition under the implementing rules. A marketing label such as ‘eco’ is not evidence.",
      "Thuế bảo vệ môi trường là thuế gián thu theo Luật 57/2010, đánh vào hàng hóa được liệt kê chứ không đánh mọi hoạt động gây hại môi trường. Danh mục có các nhóm như nhiên liệu và túi ni lông thuộc diện quy định. Người sản xuất, nhập khẩu thường phải nộp; luật còn quy định trường hợp nhập ủy thác. Với túi, cần phân loại theo vật liệu và mục đích. Bao bì đóng gói sẵn đủ điều kiện và túi được công nhận thân thiện với môi trường có thể nằm ngoài khái niệm túi chịu thuế theo văn bản hướng dẫn. Nhãn quảng cáo ‘sinh thái’ không thay được chứng từ.",
    ),
    env,
    link(
      "https://vanban.chinhphu.vn/default.aspx?docid=165501&pageid=27160",
      "Circular 159/2012/TT-BTC, Art. 1: bag definition and qualifying exclusions",
      "Thông tư 159/2012/TT-BTC, Điều 1: phạm vi túi chịu thuế và trường hợp loại trừ",
    ),
  ),
  ps(
    p(
      "Multiply taxable quantity by the absolute rate for the statutory unit. The rate for bags in row IV is 50,000 VND per kilogram; do not use a VAT percentage or include cartons' weight. Verify timing in Article 9: domestic sales and imports follow different tax triggers, and Article 11 refunds are distinct from Article 4 non-taxable cases. In the UK, HMRC tests finished plastic packaging components and whether at least 30% of the plastic is recycled, with registration and documentary rules. The UK test is not a Vietnamese exclusion.",
      "Lấy số lượng chịu thuế nhân mức thu tuyệt đối theo đúng đơn vị trong biểu. Mức của túi thuộc mục IV là 50.000 đồng/kg; không lấy tỷ lệ GTGT và không tính cả khối lượng thùng đóng hàng. Tra thời điểm tính thuế tại Điều 9: bán trong nước và nhập khẩu có thời điểm phát sinh khác nhau; hoàn theo Điều 11 khác trường hợp không chịu thuế tại Điều 4. Ở Anh, HMRC xem xét thành phần bao bì nhựa đã hoàn thiện và tỷ lệ nhựa tái chế có đạt 30% hay không, cùng quy định đăng ký và hồ sơ. Không dùng ngưỡng của Anh để loại túi khỏi diện chịu thuế ở Việt Nam.",
    ),
    bags,
    link(
      "https://www.gov.uk/guidance/work-out-which-packaging-is-subject-to-plastic-packaging-tax",
      "HMRC, Plastic Packaging Tax: chargeable components and recycled content",
      "HMRC, thuế bao bì nhựa: thành phần chịu thuế và tỷ lệ tái chế",
    ),
  ),
  p(
    "In December 2026 a manufacturer sells 80 kg of qualifying taxable bags, excluding their shipping cartons, and 20 kg of documented non-taxable certified bags. Tax is 80 × 50,000 = 4 million VND. It is not 5 million on both groups.",
    "Tháng 12/2026 cơ sở sản xuất bán 80 kg túi thuộc diện chịu thuế, không tính thùng vận chuyển, và 20 kg túi đã có giấy công nhận, đủ điều kiện không chịu thuế. Thuế bằng 80 × 50.000 = 4 triệu đồng, không phải 5 triệu trên cả hai nhóm.",
  ),
  p(
    "A batch includes 120 kg of independently verified taxable bags and 30 kg of bags claimed to be excluded but not documented. Calculate the undisputed portion. What would you check before excluding the 30 kg?",
    "Một lô gồm 120 kg túi đã xác minh chịu thuế và 30 kg được cho là không chịu thuế nhưng chưa có hồ sơ. Tính phần đã rõ; cần gì trước khi loại 30 kg?",
  ),
  p(
    "The undisputed tax is 6 million VND. Confirm the material and the claimed exclusion's conditions and supporting documentation; do not automatically exclude the remainder. If the 30 kg are confirmed taxable, add 1.5 million.",
    "Số thuế đã rõ là 6 triệu đồng. Kiểm tra vật liệu, điều kiện và chứng từ tương ứng với trường hợp loại trừ; không tự loại 30 kg. Nếu xác minh phần này cũng chịu thuế thì tính thêm 1,5 triệu.",
  ),
);

const extraction = topic(
  "natural-resource-tax",
  p(
    "Natural resource tax: extraction and measurement",
    "Thuế tài nguyên: khai thác và xác định sản lượng",
  ),
  ps(
    p(
      "Resource tax captures part of the value of qualifying natural resources extracted in Vietnam. Its object is the resource output within the law and the liable person is ordinarily the extractor, not the final retail customer. Check the specific treatment of licensed operators, construction extraction and other special arrangements. A redistribution of previously purchased minerals does not itself constitute extraction. Article 9 establishes specified exemptions or reductions; proof that a case falls outside extraction is not an exemption claim.",
      "Thuế tài nguyên thu một phần giá trị tài nguyên thiên nhiên khai thác tại Việt Nam thuộc diện luật quy định. Đối tượng là tài nguyên khai thác; người nộp thường là tổ chức, cá nhân khai thác, không phải người mua lẻ cuối cùng. Kiểm tra riêng cơ sở được cấp phép, tài nguyên phát sinh khi thi công và thỏa thuận khai thác đặc thù. Phân phối khoáng sản đã mua không tự trở thành khai thác. Điều 9 quy định một số trường hợp miễn, giảm; chứng minh không có hoạt động khai thác thuộc diện chịu thuế khác với xin miễn thuế.",
    ),
    resource,
    guide,
  ),
  ps(
    p(
      "For an ordinary quantity-based schedule, multiply the taxable output by statutory unit value and the applicable rate. Determine output at the prescribed stage, not simply the quantity sold. For mixed or processed resources, verify the conversion and rule for identifying recoverable quantities; check the prescribed pricing rules when sales prices do not establish the legal unit price. Record weighbridge data, inventories and the official price and rate separately. Queensland's mineral royalty can instead be weight-based or value-based depending on the mineral, with specified valuation deductions. It is a useful extraction comparison, not the same tax.",
      "Theo cách tính thông thường, lấy sản lượng tính thuế nhân giá tính thuế đơn vị và thuế suất. Xác định sản lượng ở khâu luật quy định, không chỉ lấy lượng đã bán. Với tài nguyên hỗn hợp hoặc qua chế biến, kiểm tra cách quy đổi và xác định lượng thu hồi; nếu giá bán không xác định được giá tính thuế, tra quy tắc định giá. Lưu riêng phiếu cân, tồn kho, căn cứ giá và thuế suất. Tại bang Queensland, tiền thu khai khoáng có thể tính theo khối lượng hoặc giá trị tùy khoáng sản, với những khoản được trừ khi xác định giá trị. Đây là đối chiếu về khai thác, không phải cùng một sắc thuế.",
    ),
    link(
      "https://qro.qld.gov.au/royalty/calculate-mineral/rates/",
      "Queensland Revenue Office, Mineral Resources (Royalty) Regulation 2025 rates and bases",
      "Cơ quan thu Queensland, biểu và căn cứ thu theo quy định khai khoáng năm 2025",
    ),
  ),
  p(
    "Assume 500 tonnes of taxable extraction, 420 sold, an applicable price stipulated at 160,000 VND/tonne and an exercise rate of 10%. Tax is 500 × 160,000 × 10% = 8 million VND. The 80 tonnes still on hand explain a stock difference, not an automatic tax deduction.",
    "Giả sử khai thác 500 tấn tính thuế, bán 420 tấn, giá tính thuế đã cho là 160.000 đồng/tấn và thuế suất giả định 10%. Thuế là 500 × 160.000 × 10% = 8 triệu đồng. 80 tấn còn lại giải thích chênh lệch tồn kho, không tự được trừ thuế.",
  ),
  p(
    "Assume 1,200 tonnes extracted and verified as taxable output, of which 200 were unsold. Use assumed price 100,000 VND/tonne and rate 7%. Calculate tax and name records to support why the base is not 1,000 tonnes.",
    "Giả sử khai thác 1.200 tấn đã xác minh là sản lượng tính thuế, trong đó 200 tấn chưa bán. Dùng giá giả định 100.000 đồng/tấn và thuế suất 7%. Tính thuế và nêu hồ sơ chứng minh không dùng căn cứ 1.000 tấn.",
  ),
  p(
    "Tax is 8.4 million VND. Reconcile extraction logs and weighbridge records to sales and inventory. Do not read the exercise rate as the rate of any particular mineral.",
    "Thuế là 8,4 triệu đồng. Đối chiếu nhật ký khai thác, phiếu cân với số bán và tồn kho. Không lấy thuế suất giả định này áp cho một khoáng sản cụ thể.",
  ),
);

export const propertyTopic = topic(
  "land-use-and-property-events",
  p(
    "Land-use tax: taxable parcels, bands and foreign comparison",
    "Thuế sử dụng đất: thửa đất chịu thuế, bậc thuế và đối chiếu quốc tế",
  ),
  ps(
    p(
      "Vietnam's non-agricultural land-use tax is a recurrent tax on specified land uses. Identify the person with the land-use right or the person named by the special taxpayer rule in Article 4; the invoice address is not the test. Compare Article 2 taxable land and Article 3 non-taxable land, including how non-commercial use is treated. Then check exemptions and reductions in Articles 9–11; an exempt taxable parcel and land that falls outside the statute are not the same.",
      "Thuế sử dụng đất phi nông nghiệp là khoản thu định kỳ đối với những loại đất luật quy định. Xác định người có quyền sử dụng đất hoặc người nộp theo trường hợp riêng tại Điều 4; địa chỉ trên hóa đơn không quyết định. Đối chiếu đất chịu thuế tại Điều 2 với đất không chịu thuế tại Điều 3, trong đó cần kiểm tra việc sử dụng không vào mục đích kinh doanh. Sau đó xét miễn, giảm tại Điều 9–11; thửa đất thuộc diện chịu nhưng được miễn khác với đất không thuộc diện chịu thuế.",
    ),
    law.property,
  ),
  ps(
    p(
      "The base uses taxable land area and a legally prescribed value per square metre. For ordinary residential land, Articles 6–7 use partial bands: 0.03% within quota, 0.07% for the portion above it up to three times the quota in excess, and 0.15% for the higher excess. Determine the relevant quota and aggregation rules rather than applying the highest band to the whole parcel. Condominium land apportionment and certain improper or unused land can have separate rules. Singapore differs: IRAS multiplies a determined Annual Value based on rental potential by the applicable owner-occupier or other schedule, not the Vietnamese area-times-land-price base.",
      "Căn cứ gồm diện tích đất tính thuế và giá theo quy định trên mỗi mét vuông. Với đất ở thông thường, Điều 6–7 áp các mức cho từng phần: 0,03% trong hạn mức, 0,07% đối với phần vượt không quá ba lần hạn mức, 0,15% đối với phần vượt cao hơn. Xác định hạn mức và cách tổng hợp diện tích trước, không áp bậc cao nhất cho toàn bộ thửa. Đất nhà chung cư được phân bổ theo quy tắc riêng; một số trường hợp dùng sai mục đích hoặc chưa sử dụng cũng cần xét riêng. Singapore khác Việt Nam: IRAS nhân giá trị năm ấn định theo khả năng cho thuê với biểu dành cho chủ ở hoặc biểu thích hợp, không dùng diện tích nhân giá đất như Việt Nam.",
    ),
    link(
      "https://www.iras.gov.sg/taxes/property-tax/property-owners/property-tax-rates",
      "IRAS, property tax on Annual Value; owner-occupier bands effective 1 January 2025",
      "IRAS, thuế tài sản theo Annual Value; biểu chủ sở hữu tự ở áp dụng từ 01/01/2025",
    ),
  ),
  p(
    "Assume one 140 m² ordinary residential parcel, 100 m² quota, 8 million VND/m² statutory price, and no relief. Tax: 100 × 8 million × 0.03% = 240,000 VND; 40 × 8 million × 0.07% = 224,000 VND. Total 464,000 VND. A later transfer or registration requires a different analysis.",
    "Giả sử một thửa đất ở thông thường 140 m², hạn mức 100 m², giá tính thuế 8 triệu đồng/m², không miễn giảm. Thuế trong hạn mức: 100 × 8 triệu × 0,03% = 240.000 đồng; phần vượt: 40 × 8 triệu × 0,07% = 224.000 đồng. Tổng 464.000 đồng. Nếu có chuyển nhượng hay đăng ký sau đó, phải xét khoản thu khác.",
  ),
  p(
    "A residential lot has 90 m² all within quota and a legal price of 6 million VND/m². The owner is not exempt. Calculate the land-use tax and explain why a valuation of rental potential is not needed here.",
    "Thửa đất ở 90 m², toàn bộ trong hạn mức, giá tính thuế 6 triệu đồng/m². Chủ đất không được miễn. Tính thuế sử dụng đất và giải thích vì sao không cần ước tính giá thuê.",
  ),
  p(
    "90 × 6 million × 0.03% = 162,000 VND. The Vietnamese base here is taxable area times legal land price; Singapore's rental-based Annual Value is not an input.",
    "90 × 6 triệu × 0,03% = 162.000 đồng. Căn cứ Việt Nam là diện tích tính thuế nhân giá đất theo quy định; giá trị cho thuê dùng ở Singapore không phải đầu vào.",
  ),
);

export const otherTaxUnit: Unit = {
  key: "other-taxes",
  title: p(
    "Environmental, resource and land-use taxes",
    "Thuế bảo vệ môi trường, tài nguyên và sử dụng đất",
  ),
  outcome: p(
    "Distinguish a tax at production/import, a tax at extraction, and a recurring land-use tax. Compute the bases independently and compare each with a foreign instrument.",
    "Phân biệt thuế ở khâu sản xuất hoặc nhập khẩu, thuế khi khai thác và thuế sử dụng đất định kỳ. Tính riêng từng căn cứ và đối chiếu với công cụ nước ngoài.",
  ),
  framing: panels(
    [p("Object", "Đối tượng"), p("Main measurement", "Đại lượng chính")],
    [
      [
        p("Listed product", "Hàng trong danh mục"),
        p(
          "Taxable kilograms or other units",
          "Ki-lô-gam hoặc đơn vị chịu thuế khác",
        ),
      ],
      [
        p("Extracted resource", "Tài nguyên khai thác"),
        p(
          "Output and statutory unit price",
          "Sản lượng và giá tính thuế đơn vị",
        ),
      ],
      [
        p("Taxable land use", "Đất thuộc diện chịu thuế"),
        p(
          "Area, applicable land price and band",
          "Diện tích, giá đất và bậc thuế áp dụng",
        ),
      ],
    ],
  ),
  map: ps(
    p(
      "Study the three legal events separately before deciding which records would prove each one. These extension lessons are not required to complete the course.",
      "Học riêng ba sự kiện pháp lý trước khi chọn hồ sơ chứng minh. Đây là phần học mở rộng, không phải điều kiện hoàn thành khóa học.",
    ),
    env,
    bags,
    resource,
    guide,
    law.property,
  ),
  sources: [],
  topics: [environment, extraction],
  workshop: {
    prompt: p(
      "A firm manufactures taxable bags, extracts a permitted resource for its own use, and occupies industrial land.",
      "Doanh nghiệp sản xuất túi thuộc diện chịu thuế, khai thác hợp pháp tài nguyên để tự dùng và sử dụng đất sản xuất.",
    ),
    task: p(
      "What records would let you distinguish the three possible liabilities?",
      "Cần hồ sơ nào để phân biệt ba nghĩa vụ có thể phát sinh?",
    ),
    answer: p(
      "Check product specifications, weight and sale/dispatch evidence; extraction permit, output logs and valuation rules; land-use documents, area, price and relief rules. Self-use or lack of a sale is not a general exclusion.",
      "Kiểm tra đặc tính túi, khối lượng và chứng từ bán/xuất; giấy phép khai thác, nhật ký sản lượng và quy tắc giá; giấy tờ đất, diện tích, giá và quy định miễn giảm. Tự dùng hoặc chưa bán không phải căn cứ loại trừ chung.",
    ),
  },
};
