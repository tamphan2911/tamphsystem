import { customsLabLaw as law } from "./customs-lab-sources";
import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const figure = (key: string) =>
  p(
    `::reading-figure customs-lab-${key}`,
    `::reading-figure customs-lab-${key}`,
  );

export const customsReliefTopics = [
  topic(
    "exempt-import-and-diversion",
    p(
      "Exempt imports: export production, inventory and domestic diversion",
      "Miễn thuế nhập khẩu: sản xuất xuất khẩu, tồn kho và chuyển tiêu thụ nội địa",
    ),
    ps(
      p(
        "An exemption does not put goods outside the scope of customs duty. It removes a liability for goods meeting a specified regime. Compare imported goods for processing under a qualifying contract, imports for export production, and qualifying temporary imports for re-export. Their conditions and evidence differ. For an ordinary export manufacturer, Article 16(7) and Decree 134 Article 12 require the relevant facility and machinery rights, customs reporting, an eligible use of inputs and records of actual export. A purchase order saying ‘for export’ does not establish an exemption.",
        "Miễn thuế không đưa hàng ra ngoài phạm vi thuế xuất nhập khẩu. Đây là việc không thu thuế đối với hàng đáp ứng một chế độ cụ thể. Hãy phân biệt nhập để gia công theo hợp đồng đủ điều kiện, nhập để sản xuất xuất khẩu và tạm nhập tái xuất đủ điều kiện. Mỗi diện có yêu cầu và chứng từ khác nhau. Với cơ sở tự sản xuất xuất khẩu thông thường, khoản 7 Điều 16 và Điều 12 Nghị định 134 yêu cầu xem xét quyền đối với cơ sở và máy móc, việc thông báo, mục đích sử dụng nguyên liệu và hồ sơ thực xuất. Đơn đặt hàng ghi ‘để xuất khẩu’ không tự chứng minh được miễn.",
      ),
      law.duty,
      law.implementing,
      law.dutyRefund,
    ),
    ps(
      p(
        "Track physical quantities by import line, not just money by sales invoice. Follow received inputs into actual use, exported finished goods, finished goods still in stock and raw stock. For a planned diversion to local consumption, check the new declaration procedure and tax point in Article 8(2); the original exempt declaration does not shelter the diverted goods. In the exercises, the value and rate for the new declaration are expressly supplied; in real files they must be determined under the new declaration's rules. The duty exemption does not by itself determine import VAT.",
        "Theo dõi số lượng theo dòng hàng nhập, không chỉ theo số tiền trên hóa đơn bán. Từ lượng đã nhập, đối chiếu nguyên liệu đưa vào sản xuất, thành phẩm thực xuất, thành phẩm tồn và nguyên liệu tồn. Nếu định chuyển tiêu thụ nội địa, kiểm tra thủ tục tờ khai mới và thời điểm tính thuế theo khoản 2 Điều 8; không lấy tờ khai miễn ban đầu để miễn cho phần chuyển mục đích. Bài tập cho trước trị giá và thuế suất của tờ khai mới; hồ sơ thực tế phải xác định theo quy định áp dụng cho tờ khai đó. Miễn thuế nhập khẩu không tự quyết định GTGT khâu nhập.",
      ),
      figure("exempt-ledger"),
      law.change,
      law.filing,
    ),
    p(
      "Of 1,000 kg originally entered under the export-production regime, 720 kg went into actual exports, 100 kg is diverted and 180 kg remains as documented raw stock for export production. The new declaration establishes 140,000 VND/kg and an assumed duty rate of 5% for the 100 kg. Import duty on the diversion is 700,000 VND. Do not release the 180 kg from the inventory ledger or treat it as exported.",
      "Trong 1.000 kg khai theo diện sản xuất xuất khẩu, 720 kg đã dùng cho sản phẩm thực xuất, 100 kg chuyển tiêu thụ nội địa, 180 kg còn tồn nguyên liệu có hồ sơ theo dõi để sản xuất xuất khẩu. Tờ khai mới xác định 140.000 đồng/kg và thuế suất giả định 5% cho 100 kg. Thuế nhập khẩu phần chuyển nội địa là 700.000 đồng. Không xóa 180 kg khỏi sổ tồn hay coi là hàng đã xuất.",
    ),
    p(
      "An eligible factory receives 1,500 kg duty exempt for export production. It uses 900 kg to make 600 identical units with verified use of 1.5 kg each. Of those units, 480 actually export and 120 remain in stock for export. Of the unprocessed inputs, 200 kg are properly declared for domestic diversion at a stipulated 120,000 VND/kg and 6% duty. The rest remain as raw stock. Reconcile all 1,500 kg, calculate duty on diversion and list records that support the two inventory categories.",
      "Cơ sở đủ điều kiện nhập miễn thuế 1.500 kg nguyên liệu sản xuất xuất khẩu. Dùng 900 kg làm 600 sản phẩm đồng nhất, lượng dùng thực tế đã xác minh 1,5 kg/sản phẩm. Trong đó 480 sản phẩm thực xuất, 120 còn tồn để xuất. Trong nguyên liệu chưa đưa vào sản xuất, 200 kg được khai chuyển nội địa đúng thủ tục, với giá tính thuế đã cho 120.000 đồng/kg và mức thuế 6%. Phần còn lại là nguyên liệu tồn. Đối chiếu đủ 1.500 kg, tính thuế phần chuyển nội địa và nêu hồ sơ phân biệt hai loại tồn.",
    ),
    ps(
      p(
        "**1. Quantity reconciliation.** Actual exports consume 480 × 1.5 = 720 kg. Finished stock contains 120 × 1.5 = 180 kg. Raw stock for export is 1,500 − 900 − 200 = 400 kg. Add 720 + 180 + 400 + 200 = 1,500 kg.",
        "**1. Đối chiếu lượng.** Hàng thực xuất dùng 480 × 1,5 = 720 kg. Thành phẩm tồn chứa 120 × 1,5 = 180 kg. Nguyên liệu còn tồn cho xuất khẩu là 1.500 − 900 − 200 = 400 kg. Cộng lại: 720 + 180 + 400 + 200 = 1.500 kg.",
      ),
      p(
        "**2. Duty and evidence.** The new declaration yields 200 × 120,000 × 6% = 1.44 million VND. Reconcile raw stock to goods receipts and material issues; reconcile finished stock to actual production, finished-goods inventory and export clearance records. No duty refund is claimed for exempt duty that was never paid.",
        "**2. Thuế và hồ sơ.** Tờ khai mới cho số thuế 200 × 120.000 × 6% = 1,44 triệu đồng. Đối chiếu tồn nguyên liệu với phiếu nhập và phiếu xuất dùng; đối chiếu tồn thành phẩm với số sản xuất thực tế, sổ kho thành phẩm và hồ sơ thực xuất. Không xin hoàn khoản thuế đã được miễn và chưa từng nộp.",
      ),
    ),
  ),
  topic(
    "duty-recovery-clinic",
    p(
      "Duty recovery: returned imports, actual exports and co-products",
      "Xử lý thuế đã nộp: hàng nhập trả lại, hàng thực xuất và đồng sản phẩm",
    ),
    ps(
      p(
        "Start with the original customs declaration and amount actually paid. Article 19(1)(c) and (2) concern refunds when the same imported goods are re-exported and have not been used, worked or processed. Decree 134 Article 34, as amended, also requires re-export by the initial importer or its duly authorized or entrusted exporter in the ordinary route taught here. By contrast, Article 19(1)(d) and Decree 134 Article 36 address inputs that are used in products actually exported. Do not apply the ‘unused’ condition of returned goods to export production. A pending sales order or goods sitting in finished stock are not actual exports.",
        "Bắt đầu từ tờ khai ban đầu và số thực nộp. Điểm c khoản 1 và khoản 2 Điều 19 quy định hoàn thuế khi chính hàng đã nhập được tái xuất và chưa qua sử dụng, gia công hay chế biến. Theo Điều 34 Nghị định 134 đã sửa đổi, với tình huống thông thường trong bài, người nhập ban đầu hoặc bên được ủy quyền, ủy thác thực hiện tái xuất. Ngược lại, điểm d khoản 1 Điều 19 và Điều 36 Nghị định 134 xử lý nguyên liệu đã dùng cho sản phẩm thực xuất. Không lấy điều kiện ‘chưa qua sử dụng’ của hàng trả lại áp sang sản xuất xuất khẩu. Đơn hàng đang chờ hay thành phẩm còn trong kho chưa phải hàng thực xuất.",
      ),
      figure("recovery-routes"),
      law.duty,
      law.implementing,
      law.reexport,
    ),
    ps(
      p(
        "For uniform paid-duty inputs with traceable actual use, reconcile the quantity embodied in eligible actual exports to the original input duty. There is a separate rule in Article 36(4) for one imported input that yields several different products when only one type is exported: allocate from the applicable pool of duty by the prescribed export product value over the total value of the products. For that calculation export value is actual export quantity times export tax value, excluding the value of domestic materials embodied in the export; the denominator adds domestic products' selling value. Do not apply the joint-output method to every production run. Keep a ledger of payment, claim and adjudicated amount, and prevent claiming the same duty twice.",
        "Với nguyên liệu đồng nhất đã nộp thuế và theo dõi được lượng dùng, đối chiếu lượng dùng cho hàng thực xuất đủ điều kiện với thuế ban đầu của nguyên liệu. Khoản 4 Điều 36 có quy tắc riêng khi một loại nguyên liệu tạo ra nhiều loại sản phẩm khác nhau nhưng chỉ xuất khẩu một loại: phân bổ thuế của nhóm nguyên liệu theo trị giá sản phẩm xuất khẩu chia tổng trị giá sản phẩm thu được. Trong công thức này, trị giá xuất khẩu tính từ lượng thực xuất nhân trị giá tính thuế xuất khẩu, loại giá trị nguyên liệu mua trong nước cấu thành sản phẩm; mẫu số cộng giá bán sản phẩm tiêu thụ nội địa. Không dùng cách phân bổ đồng sản phẩm cho mọi mẻ. Ghi riêng số nộp, số yêu cầu và số được giải quyết; tránh đòi hoàn hai lần cho cùng một khoản.",
      ),
      p(
        "For a December 2026 production-refund file, read Article 11 of Circular 86 for the current submission route and evidence. Match the request to the original payment and declarations; tie the materials tax report back to actual production, inventory and accounting records. Customs can review evidence before issuing a refund or after issuing one, depending on the file's classification. An overpayment request belongs in a separate part of the file under Articles 7–8; an approval and a bank credit are not the same event.",
        "Với hồ sơ hoàn do sản xuất xuất khẩu tháng 12/2026, tra Điều 11 Thông tư 86 về cách nộp và hồ sơ hiện hành. Đối chiếu yêu cầu với số thực nộp và tờ khai; nối báo cáo tính thuế nguyên liệu với sản xuất thực tế, sổ kho và kế toán. Hải quan có thể kiểm tra trước hoặc sau khi hoàn tùy diện phân loại. Hồ sơ nộp thừa theo Điều 7–8 phải theo dõi riêng; được duyệt và nhận tiền là hai thời điểm khác nhau.",
      ),
      law.filing,
    ),
    p(
      "A firm originally paid 12 million VND evenly across 120 identical valves. It re-exports 30 unopened, unused valves itself, documents their identity and meets all other conditions. Potential refund is 12 × 30/120 = 3 million, and no export duty is payable on that qualifying re-export. Another 10 valves that were used do not qualify under that same refund route merely because the vendor agrees to take them back.",
      "Doanh nghiệp nộp 12 triệu đồng, phân bổ đều cho 120 van giống nhau. Doanh nghiệp trực tiếp tái xuất 30 van chưa mở, chưa sử dụng, chứng minh đúng hàng ban đầu và đáp ứng các điều kiện còn lại. Thuế có thể hoàn là 12 × 30/120 = 3 triệu; không phải nộp thuế xuất khẩu đối với phần tái xuất đủ điều kiện. Mười van đã sử dụng không đủ điều kiện theo cùng căn cứ chỉ vì người bán đồng ý nhận lại.",
    ),
    ps(
      p(
        "**File A.** A firm pays 18 million VND total on 180 identical imported units. It re-exports 45 unused units itself and another 15 after putting them into use. Only the 45 satisfy the route for unused returned goods; each unit originally bore identical duty. Calculate the eligible refund.",
        "**Hồ sơ A.** Doanh nghiệp nộp tổng 18 triệu đồng cho 180 đơn vị hàng nhập giống nhau. Doanh nghiệp tự tái xuất 45 đơn vị chưa sử dụng và thêm 15 đơn vị đã đưa vào sử dụng. Chỉ 45 đơn vị đáp ứng diện hoàn cho hàng trả lại chưa dùng; thuế gốc mỗi đơn vị như nhau. Tính số đủ điều kiện hoàn.",
      ),
      p(
        "**File B.** One different input lot with paid duty of 50 million is fully used to make two co-products. Only type X is actually exported, all of it; X has export tax value of 900 million including 150 million of domestic materials embodied in it. Type Y is sold locally for a total 500 million. All other eligibility conditions for Art. 36(4) are met. Compute the allocated refund and explain why the A ratio does not apply to B.",
        "**Hồ sơ B.** Một lô nguyên liệu khác đã nộp 50 triệu đồng tiền thuế và dùng hết để tạo hai loại đồng sản phẩm. Chỉ loại X được thực xuất, toàn bộ; trị giá tính thuế xuất khẩu của X là 900 triệu, trong đó có 150 triệu giá trị nguyên liệu mua trong nước cấu thành X. Toàn bộ loại Y bán nội địa với giá 500 triệu. Đủ các điều kiện khác của khoản 4 Điều 36. Tính khoản hoàn phân bổ và giải thích vì sao không dùng tỷ lệ của A cho B.",
      ),
    ),
    ps(
      p(
        "**A.** 18 × 45/180 = 4.5 million VND. Match item or batch identifiers and import and re-export declarations; the 15 used units fail this route. **B.** Eligible export value = 900 − 150 = 750; denominator = 750 + 500 = 1,250. Refund = 50 × 750/1,250 = 30 million; 20 million is not refunded under this claim. A concerns the same traceable goods with equal duty per unit; B allocates joint-input duty by the statutory value share, not a count of unmatched products.",
        "**A.** 18 × 45/180 = 4,5 triệu đồng. Đối chiếu mã hàng hoặc lô và tờ khai nhập, tái xuất; 15 đơn vị đã dùng không đủ điều kiện theo căn cứ này. **B.** Trị giá xuất khẩu dùng phân bổ = 900 − 150 = 750; mẫu số = 750 + 500 = 1.250. Hoàn = 50 × 750/1.250 = 30 triệu; 20 triệu không được hoàn theo hồ sơ này. A theo dõi chính hàng đã nhập có cùng số thuế trên đơn vị; B phân bổ thuế của đầu vào chung theo tỷ trọng trị giá luật định, không chia theo số lượng sản phẩm khác loại.",
      ),
    ),
  ),
  topic(
    "customs-declaration-capstone",
    p(
      "Capstone: reconcile a December import and two recovery claims",
      "Bài tổng hợp: đối chiếu một lô nhập tháng 12 và hai khoản xử lý thuế",
    ),
    ps(
      p(
        "A complete customs file answers independent questions in order: who clears the goods and where risk transfers under the contract; which valuation method and adjustments determine the base; what rate can be justified at the declaration; and what later event changes the view of duty. A later origin correction changes the rate for the declaration where accepted, not the physical quantities. Export production changes the evidence about the use of those quantities, not the past Incoterms clause. Record both events to avoid claiming duty that has already been recovered.",
        "Hồ sơ đầy đủ trả lời riêng từng việc theo thứ tự: theo hợp đồng ai thông quan và rủi ro chuyển ở đâu; dùng phương pháp trị giá nào và điều chỉnh gì; lúc khai có căn cứ áp mức nào; sự kiện phát sinh sau đó làm thay đổi khoản thuế nào. Khi được chấp nhận, bổ sung xuất xứ làm đổi thuế suất trên tờ khai, không làm đổi số lượng. Việc sản xuất xuất khẩu thay đổi căn cứ theo dõi cách sử dụng lượng hàng đó, không đổi Incoterms đã thỏa thuận. Ghi riêng cả hai sự kiện để không xin hoàn trùng khoản đã được xử lý.",
      ),
      law.value,
      law.proof,
      law.duty,
      law.implementing,
      law.vat,
    ),
    panels(
      [
        p("Workpaper", "Bảng đối chiếu"),
        p("Check before moving on", "Kiểm tra trước bước tiếp theo"),
      ],
      [
        [
          p("Declaration base", "Căn cứ tờ khai"),
          p(
            "Attach cost schedule, statutory FX and accepted origin/rate evidence available on that date.",
            "Gắn bảng chi phí, tỷ giá hải quan và chứng từ xuất xứ/thuế suất được chấp nhận tại thời điểm đó.",
          ),
        ],
        [
          p("Duty corrections", "Điều chỉnh thuế nhập khẩu"),
          p(
            "Identify actual payment, accepted rate correction and duty that remains attributable to each unit.",
            "Xác định đã nộp bao nhiêu, mức được chấp nhận sau điều chỉnh và số thuế còn phân bổ cho từng đơn vị.",
          ),
        ],
        [
          p(
            "Export use and separate taxes",
            "Sử dụng để xuất khẩu và các sắc thuế riêng",
          ),
          p(
            "Match eligible quantities to actual exports. Open a separate VAT/evidence workpaper.",
            "Đối chiếu lượng đủ điều kiện với hàng thực xuất. Lập bảng GTGT và chứng từ riêng.",
          ),
        ],
      ],
    ),
    p(
      "A uniform lot of 1,000 kg initially bears 80 million VND duty. After an approved origin correction, 30 million has already been recovered. The remaining duty attributable to the lot is 50 million, or 50,000 VND/kg. If 600 kg later qualifies under the export-production refund, claim at most 30 million on those facts, not 48 million calculated from the original payment.",
      "Một lô đồng nhất 1.000 kg ban đầu đã nộp 80 triệu đồng tiền thuế. Sau khi được điều chỉnh xuất xứ, doanh nghiệp đã được xử lý 30 triệu. Thuế còn phân bổ cho lô là 50 triệu, tức 50.000 đồng/kg. Nếu sau đó 600 kg đủ điều kiện hoàn do sản xuất xuất khẩu, số đề nghị theo dữ kiện là tối đa 30 triệu, không phải 48 triệu tính từ số nộp ban đầu.",
    ),
    ps(
      p(
        "**Declaration, 10 December 2026.** A Vietnamese producer buys 1,000 uniform kg at FCA named origin terminal for USD 18,000. Buyer contracts the main freight of USD 1,700 and separately insures for USD 300 to the first Vietnamese import border; neither is in the invoice. A USD 400 post-border delivery is billed separately. Use customs FX 25,000, settlement FX 24,500, MFN 8%, confirmed import VAT 10% and no other border taxes. No preference proof or guarantee is available at clearance.",
        "**Tờ khai ngày 10/12/2026.** Cơ sở sản xuất Việt Nam mua 1.000 kg nguyên liệu đồng nhất giá 18.000 USD theo FCA tại bến đi chỉ định. Bên mua đặt cước chính 1.700 USD và mua bảo hiểm riêng 300 USD đến cửa khẩu nhập đầu tiên; hóa đơn không gồm hai khoản đó. Chặng giao sau cửa khẩu lập riêng 400 USD. Tỷ giá hải quan 25.000, tỷ giá thanh toán 24.500, MFN 8%, GTGT nhập khẩu đã xác nhận 10%, không có thuế khác. Khi thông quan chưa có chứng từ ưu đãi hoặc bảo lãnh.",
      ),
      p(
        "**Later records.** Customs accepts timely FTA proof and an exercise rate of 4%. The 8%-to-4% duty difference has already been recovered before the export refund claim. The firm traces 620 kg into qualifying actual exports, 140 kg into finished stock, 100 kg into products sold locally and 140 kg into raw stock. Exported goods use CPT to the buyer's named destination, with handover to the seller's first carrier at a specified point in Vietnam. Calculate initial border taxes, the duty and VAT bases after the origin determination, the eligible production refund and the duty left unrecovered. Explain risk on both shipments and separate the import VAT decision from the duty claims.",
        "**Hồ sơ sau đó.** Hải quan chấp nhận chứng từ FTA nộp đúng hạn và mức giả định 4%. Chênh lệch thuế từ 8% xuống 4% đã được xử lý trước khi nộp hồ sơ hoàn do sản xuất xuất khẩu. Doanh nghiệp theo dõi 620 kg vào hàng thực xuất đủ điều kiện, 140 kg vào thành phẩm tồn, 100 kg vào hàng bán trong nước và 140 kg còn nguyên liệu tồn. Hàng xuất theo CPT tới nơi đến của bên mua, giao cho người chuyên chở đầu tiên do bên bán thuê tại điểm đã xác định ở Việt Nam. Tính thuế ban đầu tại cửa khẩu, thuế nhập khẩu và căn cứ GTGT sau xác định xuất xứ, số hoàn do sản xuất xuất khẩu và số thuế còn chưa thu hồi. Giải thích rủi ro của hai lô và tách việc xử lý GTGT khỏi hai khoản xử lý thuế nhập khẩu.",
      ),
    ),
    ps(
      p(
        "**1. Contract and value.** FCA delivery at the specified terminal transfers risk to the buyer on delivery to its nominated carrier/person. Under CPT the seller pays carriage to destination but risk normally passes on handover to the first carrier in Vietnam as agreed. Import value = (18,000 + 1,700 + 300) × 25,000 = 500 million VND; the 400 post-border charge and cash FX are outside this calculation.",
        "**1. Hợp đồng và trị giá.** FCA tại bến chỉ định chuyển rủi ro khi giao cho người chuyên chở hoặc người được bên mua chỉ định tại đó. Theo CPT, bên bán trả cước đến nơi đến nhưng thông thường rủi ro chuyển khi giao người chuyên chở đầu tiên ở Việt Nam theo thỏa thuận. Trị giá nhập = (18.000 + 1.700 + 300) × 25.000 = 500 triệu đồng; 400 USD sau cửa khẩu và tỷ giá thanh toán không dùng ở đây.",
      ),
      p(
        "**2. Initial assessment and origin correction.** Initial duty is 40 million; import VAT base is 540 and VAT is 54, for 94 million total. Accepted origin gives duty 20 and a revised import VAT base of 520 (52 million VAT on that revised base). The 20 million duty difference was recovered. The arithmetical VAT difference of 2 million is not an approved cash refund: check the adjusted declaration, payment, whether credit has already been taken and the separate VAT procedure.",
        "**2. Lúc khai và sau xác định xuất xứ.** Thuế nhập khẩu ban đầu 40 triệu; căn cứ GTGT 540 triệu, GTGT 54 triệu; tổng 94 triệu. Sau khi chấp nhận xuất xứ, thuế nhập khẩu 20 triệu, căn cứ GTGT xác định lại 520 triệu (tương ứng 52 triệu GTGT). Đã xử lý 20 triệu chênh thuế nhập khẩu. Chênh GTGT tính ra 2 triệu không phải khoản đã duyệt hoàn: kiểm tra tờ khai điều chỉnh, số đã nộp, số đã khấu trừ và thủ tục GTGT riêng.",
      ),
      p(
        "**3. Production refund.** Quantities sum to 1,000. Only 620 kg qualifies now, so claim 20 × 620/1,000 = 12.4 million VND, leaving 7.6 million of the revised duty unrecovered on the other 380 kg. Do not treat goods in stock as exports, or recalculate import VAT on the newly net-of-production-refund duty without a separate legal basis.",
        "**3. Hoàn do sản xuất xuất khẩu.** Tổng cộng đúng 1.000 kg. Hiện chỉ 620 kg đủ điều kiện, nên đề nghị hoàn 20 × 620/1.000 = 12,4 triệu đồng, còn 7,6 triệu thuế chưa thu hồi trên 380 kg. Không coi tồn kho là thực xuất; không tự tính lại GTGT khâu nhập theo thuế nhập khẩu sau khoản hoàn do sản xuất nếu chưa có căn cứ pháp lý riêng.",
      ),
    ),
  ),
] as const;
