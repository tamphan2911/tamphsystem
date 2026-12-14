import { examLaw as law, sourceLink as link } from "./exam-sources";
import { panels, topic } from "./lesson";
import { p, taxSources as s } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const customs = link(
  s.customs.url,
  "96/VBHN-VPQH, Arts. 2–3, 5–8, 12–16 and 19",
  "96/VBHN-VPQH, Điều 2–3, 5–8, 12–16 và 19",
);
const sct = link(
  s.excise.url,
  "111/VBHN-VPQH, Arts. 2–10 (scope, base, rates and relief)",
  "111/VBHN-VPQH, Điều 2–10 (phạm vi, căn cứ, biểu thuế và miễn giảm)",
);
const vat = link(
  s.vatConsolidated.url,
  "114/VBHN-VPQH, Arts. 2–7, 9–12 and 14–15",
  "114/VBHN-VPQH, Điều 2–7, 9–12 và 14–15",
);

export const customsTopics = [
  topic(
    "customs-scope-and-taxpayer",
    p(
      "Which movements trigger customs duty, and who pays?",
      "Hàng đi theo luồng nào thì chịu thuế, ai phải nộp?",
    ),
    ps(
      p(
        "Export and import duties are indirect taxes that depend on the legal movement and customs regime of goods. The object of the tax is the goods movement; the taxpayer is the person or organization the law designates. A sale is neither necessary nor sufficient: a replacement sent free of charge can still cross a taxable boundary, and goods merely transiting Vietnam may be outside scope. Article 2 also covers specified movements involving non-tariff zones and on-the-spot import/export. Check the direction and procedure, not just the destination in a customer spreadsheet.",
        "Thuế xuất khẩu, thuế nhập khẩu là thuế gián thu gắn với luồng đi và chế độ hải quan của hàng hóa. Đối tượng chịu thuế là hàng hóa theo luồng luật quy định; người nộp là cá nhân, tổ chức được luật xác định. Không phải cứ có mua bán mới chịu thuế, cũng không phải bán hàng là đủ căn cứ: hàng thay thế gửi miễn phí vẫn có thể đi qua ranh giới chịu thuế, còn hàng chỉ quá cảnh Việt Nam có thể không thuộc phạm vi. Điều 2 còn điều chỉnh một số luồng hàng liên quan đến khu phi thuế quan và xuất nhập khẩu tại chỗ. Hãy kiểm tra hướng đi và thủ tục thực tế, không chỉ nhìn địa chỉ giao hàng.",
      ),
      p(
        "Under Article 3, identify the goods owner or the entrusted importer/exporter, or another statutory person in the relevant case. A broker may file or pay under an authorization; this is not proof that the buyer's freight contractor is the taxpayer. A DDP or FCA term allocates obligations between contracting parties, not the power to rewrite Vietnamese law. Record the declaration, authorization or entrustment contract, and the ownership facts separately.",
        "Theo Điều 3, xác định chủ hàng, tổ chức nhận ủy thác xuất nhập khẩu hoặc người khác được luật quy định cho trường hợp đó. Đại lý có thể khai hoặc nộp theo ủy quyền; điều này không chứng minh đơn vị vận tải của bên mua là người nộp thuế. Điều kiện DDP hay FCA phân chia nghĩa vụ giữa các bên hợp đồng, không sửa luật Việt Nam. Lưu tờ khai, giấy ủy quyền hoặc hợp đồng ủy thác và hồ sơ về chủ hàng thành các tài liệu riêng.",
      ),
      customs,
    ),
    ps(
      panels(
        [
          p("Judgment", "Kết luận"),
          p("Implication", "Hệ quả"),
          p("Example or proof", "Ví dụ hoặc chứng cứ"),
        ],
        [
          [
            p("Outside scope", "Không thuộc diện chịu thuế"),
            p(
              "No duty calculation for that movement",
              "Không tính thuế xuất nhập khẩu với luồng đó",
            ),
            p(
              "Qualifying transit under Art. 2(4); retain transit papers",
              "Hàng quá cảnh đủ điều kiện theo khoản 4 Điều 2; lưu hồ sơ quá cảnh",
            ),
          ],
          [
            p("Within scope, exempt", "Thuộc phạm vi nhưng được miễn"),
            p(
              "Identify the exemption and prove its conditions",
              "Chỉ rõ căn cứ miễn và chứng minh điều kiện",
            ),
            p(
              "Art. 16(7) materials for export production; trace inputs to exports",
              "Nguyên liệu sản xuất xuất khẩu theo khoản 7 Điều 16; theo dõi đầu vào đến hàng xuất",
            ),
          ],
          [
            p("Within scope, zero tariff", "Thuộc phạm vi, thuế suất 0%"),
            p(
              "Calculate zero at the verified tariff; other taxes may still apply",
              "Tính thuế bằng 0 theo biểu đã kiểm tra; vẫn phải xét các sắc thuế khác",
            ),
            p(
              "Identify HS, origin and the applicable schedule",
              "Xác định mã HS, xuất xứ và biểu thuế áp dụng",
            ),
          ],
        ],
      ),
      p(
        "After classification, distinguish a duty exemption from a refund. If import duty was already paid, an Article 19 refund requires the relevant proof of actual export and the amount used; do not treat unsold stock as exported. Singapore Customs instead starts from a narrow group of dutiable goods; import GST can still apply to other imports. Do not copy a Singapore duty determination to a Vietnam declaration.",
        "Sau khi phân loại, phân biệt miễn thuế với hoàn khoản đã nộp. Nếu đã nộp thuế nhập khẩu, hoàn theo Điều 19 cần chứng từ hàng thực xuất và lượng nguyên liệu tương ứng; hàng còn kho không phải hàng đã xuất. Hải quan Singapore có cách tiếp cận khác: chỉ một số nhóm hàng thuộc diện chịu thuế nhập khẩu, nhưng hàng ngoài các nhóm đó vẫn có thể chịu GST khi nhập. Không lấy kết luận về thuế nhập khẩu ở Singapore áp cho tờ khai Việt Nam.",
      ),
      link(
        "https://www.customs.gov.sg/doing-business/import-operations/import-procedures/import-procedures-overview/",
        "Singapore Customs, dutiable categories and import procedures",
        "Hải quan Singapore, nhóm hàng chịu thuế và quy trình nhập khẩu",
      ),
    ),
    p(
      "A carrier brings machinery through a Vietnamese port under a documented transit regime, bound for another country. A separate batch of the same machinery is released into Vietnam for a local buyer. The first movement is outside scope if Article 2(4) applies. The local batch requires tariff analysis, even though both shipments used the same port and HS classification.",
      "Đơn vị vận tải đưa máy qua cảng Việt Nam để đi nước khác, có hồ sơ quá cảnh đầy đủ. Lô máy khác cùng loại được thông quan để giao cho người mua trong nước. Lô thứ nhất không thuộc diện chịu thuế nếu đáp ứng khoản 4 Điều 2. Lô giao trong nước vẫn phải tra biểu thuế dù cùng cảng và cùng mã HS.",
    ),
    p(
      "A firm imports two batches of fabric. Batch A qualifies for exemption as inputs for export production. Duty was paid on batch B at 12 million VND; records show 40% of that uniform batch was used in goods actually exported and every refund condition is met for those inputs. Explain the mechanisms and compute the possible refund.",
      "Doanh nghiệp nhập hai lô vải. Lô A đủ điều kiện miễn thuế do dùng để sản xuất hàng xuất khẩu. Lô B đã nộp 12 triệu đồng tiền thuế; hồ sơ xác nhận 40% lô đồng nhất này đã dùng cho hàng thực xuất và phần đó đủ điều kiện hoàn. Giải thích hai cơ chế và tính khoản có thể được hoàn.",
    ),
    p(
      "A uses the Article 16 exemption route, not repayment of duty paid. B uses Article 19: 12 × 40% = 4.8 million VND refundable under the facts; the remainder is not refundable on that evidence.",
      "Lô A theo diện miễn tại Điều 16, không phải nhận lại thuế đã nộp. Lô B theo Điều 19: 12 × 40% = 4,8 triệu đồng được hoàn theo dữ kiện; chứng từ này không đủ để hoàn phần còn lại.",
    ),
  ),
  topic(
    "tariffs-origin-and-special-bases",
    p(
      "Tariff selection, specific duties and valuation across borders",
      "Chọn biểu thuế, tính thuế tuyệt đối và so sánh trị giá hải quan",
    ),
    ps(
      p(
        "A tariff schedule is not a single rate. Start with the legally correct HS line and the applicable date; then verify actual origin and documentary eligibility. Under Article 5(3), distinguish MFN preferential, FTA special preferential and ordinary rates. The seller's address or the last port is not evidence of origin. Where the ordinary rate rule applies, it is generally 150% of the corresponding preferential rate; the case of a 0% preferential rate is handled separately. Check additional trade-remedy measures separately; they may depend on origin, manufacturer and instrument.",
        "Biểu thuế không có một mức chung. Bắt đầu bằng mã HS đúng và thời điểm áp dụng; sau đó xác minh xuất xứ thực tế và chứng từ để được hưởng mức thuế. Theo khoản 3 Điều 5, phân biệt thuế suất ưu đãi MFN, ưu đãi đặc biệt theo FTA và thông thường. Địa chỉ người bán hay cảng đến cuối cùng không chứng minh xuất xứ. Khi thuộc diện áp dụng thuế suất thông thường, mức này thường bằng 150% mức ưu đãi tương ứng; trường hợp mức ưu đãi bằng 0% có quy định riêng. Thuế phòng vệ thương mại cần kiểm tra riêng, vì còn có thể tùy theo xuất xứ, nhà sản xuất và văn bản áp dụng.",
      ),
      customs,
    ),
    ps(
      panels(
        [
          p("Method", "Phương pháp"),
          p("Formula", "Công thức"),
          p("What to reconcile", "Cần đối chiếu"),
        ],
        [
          [
            p("Ad valorem", "Theo tỷ lệ"),
            p("Customs value × rate", "Trị giá tính thuế × thuế suất"),
            p(
              "Value boundary, customs FX, HS and origin",
              "Ranh giới trị giá, tỷ giá hải quan, mã HS và xuất xứ",
            ),
          ],
          [
            p("Specific", "Thuế tuyệt đối"),
            p(
              "Taxable units × duty per unit",
              "Số lượng chịu thuế × mức thu tuyệt đối",
            ),
            p(
              "Units in the tariff (e.g. kg vs tonnes)",
              "Đơn vị trong biểu (ví dụ kg hay tấn)",
            ),
          ],
          [
            p("Compound", "Thuế hỗn hợp"),
            p(
              "Add the ad valorem and specific parts",
              "Cộng phần theo tỷ lệ và phần tuyệt đối",
            ),
            p("Document both bases separately", "Lưu căn cứ của cả hai phần"),
          ],
        ],
      ),
      p(
        "Vietnam's import valuation goes to the first import border. Australian Border Force instructions instead exclude freight and insurance after the place of export from customs value; they normally add relevant international transport and insurance in the separate import GST base along with duty and applicable wine tax. The same invoice components can therefore move to different rows. A quote headed CIF does not itself settle either jurisdiction's customs value.",
        "Trị giá nhập khẩu tại Việt Nam lấy đến cửa khẩu nhập đầu tiên. Theo hướng dẫn của Hải quan Úc, cước và bảo hiểm sau địa điểm xuất khẩu không nằm trong trị giá hải quan; các khoản vận tải và bảo hiểm quốc tế liên quan thường được đưa vào căn cứ GST nhập khẩu riêng, cùng thuế nhập khẩu và thuế rượu vang nếu có. Cùng khoản trên hóa đơn nhưng có thể nằm ở dòng khác nhau. Tiêu đề CIF không tự quyết định trị giá hải quan của nước nào.",
      ),
      law.value,
      link(
        "https://www.abf.gov.au/trade-and-goods-compliance-subsite/files/fact-sheets/value-imported-goods-fs.pdf#page=1",
        "Australian Border Force, customs valuation, pp. 1–2",
        "Hải quan Úc, hướng dẫn trị giá hải quan, trang 1–2",
      ),
      link(
        "https://www.abf.gov.au/sdg-subsite/Pages/Value-Of-Taxable-Importation.aspx",
        "Australian Border Force, GST value at import",
        "Hải quan Úc, trị giá tính GST nhập khẩu",
      ),
    ),
    p(
      "An import has a verified value of 400 million VND after adding eligible freight to the Vietnam border. Assume the matching FTA rate is 3%, the MFN rate 8%, and origin proof qualifies for MFN only. Duty is 400 × 8% = 32 million, not 12 million. A later right to claim a special rate must be checked against its legal procedure, not assumed.",
      "Hàng nhập có trị giá đã kiểm tra là 400 triệu đồng sau khi cộng cước đủ điều kiện đến cửa khẩu Việt Nam. Giả sử mức FTA là 3%, mức MFN là 8% và chứng từ chỉ đáp ứng điều kiện MFN. Thuế bằng 400 × 8% = 32 triệu, không phải 12 triệu. Có được hưởng mức đặc biệt sau hay không phải kiểm tra thủ tục tương ứng, không tự giả định.",
    ),
    p(
      "Assume a tariff requires 5% ad valorem plus 2,000 VND/kg. The base is 240 million VND and there are 1.5 tonnes under declaration. Calculate both components. Could a missing origin document change the amount simply because the exporter has a Singapore address?",
      "Giả sử biểu yêu cầu 5% theo trị giá cộng 2.000 đồng/kg. Trị giá là 240 triệu đồng, khối lượng khai là 1,5 tấn. Tính từng phần. Thiếu chứng từ xuất xứ, có thể đổi mức thuế chỉ vì nhà xuất khẩu có địa chỉ Singapore không?",
    ),
    p(
      "Value component 12 million; specific component 1,500 × 2,000 = 3 million; total 15 million. The address is not evidence. Obtain the required proof and verify the applicable tariff; the rates in the exercise are assumptions, not a published HS tariff.",
      "Phần theo trị giá 12 triệu; phần tuyệt đối 1.500 × 2.000 = 3 triệu; tổng 15 triệu. Địa chỉ không phải bằng chứng. Hãy bổ sung chứng từ và đối chiếu biểu thuế áp dụng; các mức trong bài là giả định, không phải mức công bố cho một mã HS.",
    ),
  ),
] as const;

export const exciseTopics = [
  topic(
    "excise-objects-and-special-treatments",
    p(
      "Excise scope: products, services and documented exceptions",
      "Phạm vi thuế TTĐB: hàng hóa, dịch vụ và trường hợp ngoại lệ",
    ),
    ps(
      p(
        "Special consumption tax (SCT) is a selective indirect tax, not VAT at a higher rate. Article 2 specifies goods such as beer and tobacco and services such as golf and casino operations. It does not tax other products or service activities simply because they are expensive. Start with the statutory description, including technical characteristics, effective dates and exclusions. Article 4 identifies the producers, importers and service businesses, and addresses goods bought for export but diverted to domestic sale.",
        "Thuế tiêu thụ đặc biệt (TTĐB) là thuế gián thu đánh có chọn lọc, không phải thuế GTGT ở mức cao hơn. Điều 2 quy định hàng hóa như bia, thuốc lá và dịch vụ như kinh doanh gôn, ca-si-nô. Không phải hàng hóa hay dịch vụ nào có giá cao cũng chịu sắc thuế này. Hãy bắt đầu từ mô tả trong luật, kể cả đặc tính kỹ thuật, thời điểm áp dụng và ngoại lệ. Điều 4 xác định người nộp là cơ sở sản xuất, nhập khẩu, kinh doanh dịch vụ và quy định trường hợp mua hàng để xuất khẩu nhưng chuyển tiêu thụ trong nước.",
      ),
      p(
        "Article 3 describes non-taxable situations for goods that might otherwise be listed, for example qualifying direct exports by the producer. A sales contract signed with a foreign customer does not establish actual export. When goods that entered on a temporary basis are diverted or conditions lapse, test the domestic obligation instead of relying on the initial entry. A refund, deduction or statutory reduction under Articles 9–10 is a separate event requiring its own evidence. Keep inventory, sales and clearance evidence linked by lot.",
        "Điều 3 nêu các trường hợp không chịu thuế dù hàng có thể nằm trong danh mục, ví dụ cơ sở sản xuất trực tiếp xuất khẩu đủ điều kiện. Hợp đồng ký với khách nước ngoài không chứng minh hàng đã thực xuất. Khi hàng tạm nhập được chuyển tiêu thụ nội địa hoặc không còn đáp ứng điều kiện, hãy xét nghĩa vụ trong nước, không dựa nguyên vào hồ sơ lúc nhập. Hoàn, khấu trừ hoặc giảm theo Điều 9–10 là cơ chế riêng, cần chứng từ tương ứng. Liên kết số liệu tồn kho, hàng bán và thông quan theo lô.",
      ),
      sct,
    ),
    ps(
      p(
        "Compare three questions in order: Is the item or service listed? Does the movement or use fall under a non-taxable rule? Was tax already assessed, with an eligible deduction, refund or reduction now claimed? Record the reason separately for each quantity. For a domestic product, calculate its own SCT base before VAT and before SCT. For an ordinary taxable import, start with customs value plus applicable import duty and any other statutory components; compare Article 6 and the implementation decree for the exact base. The VAT base has its own rule.",
        "Xét ba câu hỏi theo thứ tự: Hàng hóa, dịch vụ có trong danh mục không? Luồng hàng hoặc mục đích sử dụng có thuộc trường hợp không chịu thuế không? Nếu đã tính thuế, nay có căn cứ khấu trừ, hoàn hoặc giảm không? Ghi lý do riêng cho từng lượng hàng. Với hàng sản xuất bán trong nước, xác định giá tính TTĐB chưa gồm GTGT và chưa gồm TTĐB. Với hàng nhập thông thường thuộc diện chịu thuế, bắt đầu từ trị giá hải quan cộng thuế nhập khẩu áp dụng và các thành phần luật quy định; đối chiếu Điều 6 và nghị định để xác định chính xác. Căn cứ GTGT theo quy định riêng.",
      ),
      law.sctDecree,
    ),
    p(
      "A brewery releases 100 crates: 70 are directly exported with sufficient evidence, 20 sold locally and 10 remain unsold in warehouse. The 70 have a non-taxable export outcome. Assess domestic SCT on the 20 sales; the 10 are still stock in this example. Neither a distributor's commission nor an export invoice for unshipped goods removes domestic tax on a sale.",
      "Cơ sở sản xuất theo dõi 100 két bia: 70 két đã trực tiếp xuất khẩu có đủ chứng từ, 20 két bán trong nước, 10 két chưa bán và còn kho. 70 két thuộc trường hợp xuất khẩu không chịu thuế. Tính TTĐB nội địa trên 20 két đã bán; 10 két là hàng tồn trong ví dụ. Hoa hồng của đại lý hay hóa đơn xuất khẩu cho hàng chưa giao không loại nghĩa vụ thuế với hàng bán trong nước.",
    ),
    p(
      "An export-trading company buys 25 crates from a Vietnamese producer for export. It documents actual export of 15 and sells 10 locally instead. Which portion requires a domestic SCT review and who should review its liability?",
      "Doanh nghiệp thương mại mua 25 két từ cơ sở sản xuất Việt Nam để xuất khẩu. Doanh nghiệp chứng minh thực xuất 15 két nhưng đem 10 két bán trong nước. Phần nào cần xét TTĐB nội địa và doanh nghiệp nào cần kiểm tra nghĩa vụ nộp?",
    ),
    p(
      "Review the 10 diverted crates. Under Article 4 the export business that buys for export but sells domestically is the statutory taxpayer for that diversion. The 15 actually exported need their own records supporting non-taxable treatment.",
      "Xét 10 két chuyển tiêu thụ trong nước. Theo Điều 4, doanh nghiệp mua để xuất khẩu nhưng bán trong nước là người nộp đối với phần chuyển tiêu thụ đó. 15 két thực xuất cần hồ sơ riêng để chứng minh không chịu thuế.",
    ),
  ),
  topic(
    "excise-rates-and-uk-comparison",
    p(
      "Calculate excise by value or quantity: Vietnam and the UK",
      "Tính thuế tiêu thụ theo giá trị hoặc số lượng: Việt Nam và Anh",
    ),
    ps(
      p(
        "A value-based duty responds to the legally defined selling base; a specific duty responds to physical units. A combined schedule uses both. Article 5 sets the framework and Article 8 supplies product schedules and dates. Ordinary Vietnamese beer is 65% in 2026 and 70% from 1 January 2027. For qualifying sweetened beverages the law provides a later schedule (8% from 1 January 2027, 10% from 1 January 2028); verify the statutory category, sugar concentration under TCVN and exclusions instead of applying it to every sweet drink.",
        "Thuế theo tỷ lệ thay đổi theo giá tính thuế luật định; thuế tuyệt đối thay đổi theo số đơn vị vật chất. Biểu hỗn hợp dùng cả hai. Điều 5 nêu khung tính, Điều 8 quy định biểu và mốc áp dụng theo mặt hàng. Bia thông thường tại Việt Nam chịu mức 65% trong năm 2026, 70% từ 01/01/2027. Nước giải khát có đường đủ điều kiện có lộ trình muộn hơn (8% từ 01/01/2027, 10% từ 01/01/2028); cần kiểm tra đúng nhóm hàng, hàm lượng đường theo tiêu chuẩn Việt Nam và trường hợp loại trừ, không áp cho mọi đồ uống ngọt.",
      ),
      sct,
    ),
    ps(
      p(
        "When the domestic price excludes VAT but already includes a percentage SCT and no other tax component, divide by 1 + the rate to recover the SCT base. Do not multiply that SCT-inclusive price by the rate. For a UK comparison, standard non-draught beer at 5% ABV uses litres of pure alcohol (litres of product × ABV); the standard rate in the band was £22.58 per litre of pure alcohol on 14 December 2026. That rate is not £22.58 per litre of beer. Both price and strength might influence product choices, but each tax responds to a different variable.",
        "Khi giá bán trong nước chưa có GTGT nhưng đã gồm TTĐB tính theo tỷ lệ, và không có thành phần thuế khác, chia cho 1 + thuế suất để tìm giá tính TTĐB. Không lấy giá đã gồm TTĐB nhân tiếp với thuế suất. Để so với Anh, bia thường không bán dạng bia tươi đủ điều kiện giảm, nồng độ 5% ABV được tính theo lít cồn nguyên chất (lít bia × ABV); tại 14/12/2026, mức thông thường của nhóm là 22,58 bảng Anh trên mỗi lít cồn nguyên chất. Không tính 22,58 bảng trên mỗi lít bia. Giá và nồng độ đều có thể ảnh hưởng đến lựa chọn sản phẩm, nhưng hai cách thu phản ứng với biến số khác nhau.",
      ),
      link(
        "https://www.gov.uk/guidance/work-out-how-much-alcohol-duty-you-need-to-pay",
        "HMRC, Alcohol Duty: formula, 1 February 2026 rates and product bands",
        "HMRC, thuế đồ uống có cồn: công thức, biểu từ 01/02/2026 và nhóm hàng",
      ),
    ),
    p(
      "Two December 2026 exercises use 100 L beer at 5% ABV. In Vietnam, with a 16.5 million VND price before VAT including SCT, base is 10 million and tax is 6.5 million VND. Under the UK standard calculation it contains 5 L pure alcohol, yielding £112.90. The figures illustrate the mechanics, not which country imposes a larger total tax burden.",
      "Hai bài tính tháng 12/2026 cùng dùng 100 lít bia 5% ABV. Tại Việt Nam, giá chưa GTGT nhưng đã gồm TTĐB là 16,5 triệu đồng thì căn cứ là 10 triệu, thuế 6,5 triệu đồng. Theo cách tính thông thường tại Anh, bia chứa 5 lít cồn nguyên chất nên thuế là 112,90 bảng. Hai con số minh họa cơ chế, không kết luận nước nào đánh thuế nặng hơn.",
    ),
    p(
      "At the same underlying Vietnamese tax base of 20 million VND, compare ordinary beer SCT for December 2026 and January 2027. In the UK December comparison, what happens if the volume doubles with the same 5% strength?",
      "Giữ nguyên căn cứ TTĐB 20 triệu đồng tại Việt Nam, so số thuế bia thông thường giữa tháng 12/2026 và tháng 01/2027. Trong bài so sánh tại Anh tháng 12, số thuế thay đổi ra sao nếu thể tích bia tăng gấp đôi nhưng độ cồn vẫn 5%?",
    ),
    p(
      "Vietnam: 13 million and 14 million, respectively, a difference of 1 million at the unchanged base. UK: 200 L × 5% × £22.58 = £225.80, double. Never use the Vietnamese percentage on an SCT-inclusive price without backing the tax out.",
      "Việt Nam: lần lượt 13 triệu và 14 triệu, chênh 1 triệu khi giữ nguyên căn cứ. Anh: 200 × 5% × 22,58 = 225,80 bảng, gấp đôi. Không áp tỷ lệ của Việt Nam lên giá đã gồm TTĐB nếu chưa loại phần thuế ra.",
    ),
  ),
] as const;

export const vatTopics = [
  topic(
    "vat-scope-payers-and-methods",
    p(
      "VAT scope, taxpayers and calculation methods",
      "Phạm vi GTGT, người nộp và phương pháp tính",
    ),
    ps(
      p(
        "VAT is a broad tax on consumption collected through stages of production, distribution and import. Articles 2–4 identify the goods and services consumed in Vietnam subject to the law, domestic producers or traders and importers, and special collecting or filing situations for cross-border supplies or platforms. The customer can bear some or all of the price effect, but is not automatically the statutory taxpayer. The precise supplier/importer or prescribed remitter matters for registration and records.",
        "GTGT là thuế tiêu dùng có phạm vi rộng, thu qua các khâu sản xuất, lưu thông và nhập khẩu. Điều 2–4 xác định hàng hóa, dịch vụ dùng tại Việt Nam thuộc phạm vi luật, cơ sở sản xuất kinh doanh, tổ chức hoặc cá nhân nhập khẩu và một số cơ chế thu, kê khai riêng cho giao dịch xuyên biên giới hoặc nền tảng. Người mua có thể gánh một phần hoặc toàn bộ tác động qua giá nhưng không tự trở thành người nộp thuế theo luật. Cần xác định đúng bên bán, bên nhập khẩu hoặc bên có nghĩa vụ nộp thay để đăng ký và lưu hồ sơ.",
      ),
      p(
        "Distinguish non-taxable items under Article 5 (for example qualifying education in Clause 13), zero-rated supplies under Article 9 (for example qualifying exports), and an ordinary or reduced positive rate. The first two can produce no output VAT but differ in potential credit. Relief from 10% to 8% for a qualifying December 2026 supply is a temporary rate reduction, not an exemption. A credit-method trader calculates output minus eligible input. Under the direct method, the statute uses a percentage of revenue for covered trades and a separate value-added rule for gold, silver and gemstones; these are not interchangeable with the credit method or the 8% rate.",
        "Phân biệt đối tượng không chịu thuế theo Điều 5 (ví dụ hoạt động dạy học đủ điều kiện tại khoản 13), giao dịch chịu mức 0% theo Điều 9 (ví dụ xuất khẩu đủ điều kiện), và giao dịch chịu mức dương thông thường hoặc mức giảm. Hai trường hợp đầu có thể cùng không phát sinh GTGT đầu ra, nhưng khác về khả năng khấu trừ. Hàng đủ điều kiện áp dụng 8% thay cho 10% trong tháng 12/2026 là giảm thuế suất có thời hạn, không phải miễn thuế. Cơ sở tính theo phương pháp khấu trừ lấy đầu ra trừ đầu vào đủ điều kiện. Với phương pháp trực tiếp, luật quy định tỷ lệ phần trăm trên doanh thu cho hoạt động tương ứng và cách tính riêng theo giá trị gia tăng với vàng, bạc, đá quý; không dùng thay cho công thức khấu trừ hay mức 8%.",
      ),
      vat,
    ),
    ps(
      panels(
        [
          p("Treatment", "Cách xử lý"),
          p("Output", "Đầu ra"),
          p("Input for that activity", "Đầu vào phục vụ hoạt động đó"),
        ],
        [
          [
            p("Positive rate", "Mức thuế suất dương"),
            p("Tax on applicable base", "Tính thuế trên giá tính thuế"),
            p("Credit if requirements met", "Khấu trừ nếu đáp ứng điều kiện"),
          ],
          [
            p("0% export", "Xuất khẩu đủ điều kiện 0%"),
            p("Zero output VAT", "Đầu ra bằng 0"),
            p(
              "Credit may be allowed; refund is a separate test",
              "Có thể khấu trừ; hoàn thuế cần xét riêng",
            ),
          ],
          [
            p("Non-taxable education", "Dạy học không chịu thuế"),
            p("Not a zero-rated sale", "Không phải giao dịch chịu mức 0%"),
            p(
              "Inputs solely for that activity generally not creditable",
              "Đầu vào dùng riêng cho hoạt động đó thường không được khấu trừ",
            ),
          ],
        ],
      ),
      p(
        "Australia similarly distinguishes GST-free supplies, for which inputs can qualify for credit, from input-taxed supplies, for which inputs normally cannot. The terms are useful counterparts when comparing the logic, but the lists of goods, services and exceptions are not the same.",
        "Úc cũng phân biệt giao dịch GST-free, có thể được khấu trừ đầu vào, với giao dịch input-taxed, thường không được khấu trừ đầu vào. Đây là đối chiếu về cơ chế, không có nghĩa danh mục hàng hóa, dịch vụ và ngoại lệ giống Việt Nam.",
      ),
      link(
        "https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/claiming-gst-credits/when-you-can-claim-a-gst-credit",
        "ATO, GST credit eligibility and input-taxed supplies",
        "Cơ quan thuế Úc, điều kiện khấu trừ GST và giao dịch input-taxed",
      ),
    ),
    p(
      "A credit-method exporter documents qualifying zero-rated goods and 12 million VND eligible input VAT related solely to them. It has zero output on those sales but can record the input credit. A licensed school supplying only qualifying non-taxable teaching does not obtain the same credit on 12 million of VAT related exclusively to that teaching.",
      "Cơ sở xuất khẩu theo phương pháp khấu trừ có hồ sơ hàng thực xuất đủ mức 0% và 12 triệu đồng GTGT đầu vào đủ điều kiện, dùng riêng cho lô hàng. Thuế đầu ra bằng 0 nhưng cơ sở vẫn ghi nhận khấu trừ đầu vào. Trường được cấp phép chỉ thực hiện hoạt động dạy học không chịu thuế không được khấu trừ tương tự với 12 triệu GTGT đầu vào chỉ phục vụ dạy học.",
    ),
    p(
      "A credit-method seller has a separately identifiable taxable stationery sale for 100 million VND before confirmed 8% VAT, 5 million eligible input VAT for the sale, and separately billed qualifying non-taxable teaching with 2 million input VAT used only for teaching. Calculate the net VAT.",
      "Cơ sở áp dụng phương pháp khấu trừ bán văn phòng phẩm tách riêng với giá chưa GTGT 100 triệu đồng, đã xác nhận mức 8% và có 5 triệu GTGT đầu vào đủ điều kiện. Hoạt động dạy học đủ điều kiện không chịu thuế được lập riêng, có 2 triệu GTGT đầu vào chỉ phục vụ dạy học. Tính GTGT phải nộp.",
    ),
    p(
      "Output on stationery = 8 million; teaching does not create output or a credit for the exclusive 2 million. Net VAT is 8 − 5 = 3 million VND. Do not treat the teaching as a 0% export.",
      "GTGT đầu ra của văn phòng phẩm là 8 triệu; dạy học không phát sinh đầu ra và không được khấu trừ 2 triệu dùng riêng. GTGT phải nộp là 8 − 5 = 3 triệu đồng. Không xử lý dạy học như hàng xuất khẩu 0%.",
    ),
  ),
  topic(
    "vat-export-claims-and-carryforward",
    p(
      "Export VAT: qualify for 0%, then decide credit or refund",
      "GTGT xuất khẩu: xét mức 0%, sau đó xét khấu trừ hay hoàn",
    ),
    ps(
      p(
        "A zero rate is an output classification, not an immediate refund. Start with Article 9 and the implementation rules for the export category. For ordinary exported goods, prepare the contract, invoice, non-cash settlement evidence and the customs declaration; check logistics documents where applicable. Keep the use and input invoices traceable. Then apply Article 14 to decide which inputs qualify for credit and Article 15 to decide whether any remaining balance qualifies for refund. Goods imported and then exported to another country are excluded from the particular export refund route in Article 15(1)(a); never infer that exclusion from a credit balance alone.",
        "Mức 0% là cách xác định thuế đầu ra, không có nghĩa được hoàn ngay. Đầu tiên, tra Điều 9 và văn bản hướng dẫn theo đúng loại xuất khẩu. Với hàng xuất khẩu thông thường, chuẩn bị hợp đồng, hóa đơn, chứng từ thanh toán không dùng tiền mặt, tờ khai hải quan và chứng từ vận tải nếu có. Đầu vào phải có hóa đơn và đối chiếu được mục đích sử dụng. Sau đó, xét Điều 14 để xác định số được khấu trừ, và Điều 15 để xét hoàn số còn lại. Hàng nhập rồi xuất sang nước khác bị loại khỏi diện hoàn cụ thể tại điểm a khoản 1 Điều 15; không nhìn số dư rồi suy ra hàng có thuộc trường hợp loại trừ hay không.",
      ),
      vat,
    ),
    ps(
      p(
        "Where export and domestic sales coexist, first track export-specific inputs, allocate shared input as prescribed where it cannot be separated, and offset domestic VAT payable. Test whether the eligible export balance after offset reaches 300 million VND. The export refund is subject to the statutory limit tied to 10% of export revenue in the period. A valid credit below the threshold is not a bad invoice: it can carry forward where permitted. Build a schedule with the eligibility decision, offset, ceiling and disposition in separate rows.",
        "Khi vừa xuất khẩu vừa bán trong nước, tập hợp đầu vào dùng riêng cho xuất khẩu, phân bổ phần dùng chung theo quy định nếu không hạch toán riêng được, rồi bù trừ GTGT phải nộp của hàng bán nội địa. Kiểm tra số đủ điều kiện còn lại sau bù trừ có đạt 300 triệu đồng không. Số hoàn xuất khẩu còn chịu giới hạn 10% doanh thu xuất khẩu của kỳ theo luật. Khoản khấu trừ hợp lệ dưới ngưỡng không phải hóa đơn sai; có thể chuyển kỳ sau theo quy định. Hãy ghi riêng từng dòng: số đủ điều kiện, phần bù trừ, mức trần và cách xử lý.",
      ),
      p(
        "::reading-figure tax-vat-export-claim",
        "::reading-figure tax-vat-export-claim",
      ),
      law.vat,
    ),
    p(
      "A factory manufactures furniture in Vietnam and meets all export conditions. It has 360 million VND of eligible uncredited export input VAT after verified offsets, and export revenue of 3.2 billion. It clears the 300 million threshold; the 10% cap is 320 million, so the refund cannot exceed 320 million under this route. Track the 40 million remainder for carry-forward under the rule; a claim is not a payment approval.",
      "Nhà máy sản xuất nội thất tại Việt Nam và đáp ứng điều kiện xuất khẩu. Sau khi bù trừ đã kiểm tra, còn 360 triệu đồng GTGT đầu vào xuất khẩu đủ điều kiện, doanh thu xuất khẩu 3,2 tỷ đồng. Số dư đạt ngưỡng 300 triệu; trần 10% là 320 triệu nên số hoàn theo diện này không vượt 320 triệu. Theo dõi phần 40 triệu để chuyển kỳ theo quy định; nộp hồ sơ chưa có nghĩa đã được duyệt chi.",
    ),
    p(
      "Compare independent exporters of domestically manufactured goods with all evidence complete. Exporter A has 290 million VND eligible net export credit. B has 330 million and export turnover of 4 billion. What is each firm's treatment under the export route?",
      "So sánh hai doanh nghiệp độc lập xuất khẩu hàng sản xuất trong nước, đủ chứng từ. A còn 290 triệu đồng đầu vào xuất khẩu đủ điều kiện sau bù trừ. B còn 330 triệu và có doanh thu xuất khẩu 4 tỷ đồng. Mỗi doanh nghiệp xử lý thế nào theo diện hoàn xuất khẩu?",
    ),
    p(
      "A does not clear the 300 million threshold; carry the eligible 290 million forward. B clears the threshold and the cap is 400 million, so B can seek a 330 million refund subject to verification. Neither conclusion changes output VAT from zero.",
      "A không đạt ngưỡng 300 triệu; chuyển 290 triệu đủ điều kiện sang kỳ sau. B đạt ngưỡng và trần là 400 triệu nên có thể đề nghị hoàn 330 triệu nếu được xác minh. Cả hai kết luận đều không làm thay đổi mức GTGT đầu ra 0%.",
    ),
  ),
] as const;
