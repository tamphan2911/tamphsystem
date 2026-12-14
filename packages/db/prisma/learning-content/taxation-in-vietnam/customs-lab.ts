import { customsLabLaw as law } from "./customs-lab-sources";
import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const figure = (key: string) =>
  p(
    `::reading-figure customs-lab-${key}`,
    `::reading-figure customs-lab-${key}`,
  );
const date = p(
  "Unless stated otherwise, the declarations are in December 2026. All exercise tariff rates and product-specific thresholds expressly given as assumptions are for calculation only.",
  "Nếu không nêu khác, tờ khai trong bài được đăng ký tháng 12/2026. Các mức thuế hoặc ngưỡng theo mặt hàng được ghi là giả định chỉ dùng để làm bài.",
);

export const customsLabTopics = [
  topic(
    "incoterms-contract-clinic",
    p(
      "Incoterms clinic: delivery, risk and the price on the invoice",
      "Thực hành Incoterms: nơi giao, rủi ro và giá trên hóa đơn",
    ),
    ps(
      p(
        "An Incoterms® 2020 clause allocates duties between seller and buyer. Record the mode of transport, named point, delivery and risk event, who contracts and pays carriage, who buys insurance if required, and who clears each border. Keep those entries separate from ownership, payment, carrier liability and the statutory taxpayer. In a container shipment, if the buyer books the main leg and the seller hands over at the origin terminal before loading, FCA normally reflects delivery better than FOB. If the seller must contract main carriage and insurance, CIP can fit the same physical handover. Under CIP, the destination named in the contract is where the seller pays carriage to, not normally where risk passes.",
        "Điều kiện Incoterms® 2020 phân chia nghĩa vụ giữa bên bán và bên mua. Ghi riêng phương thức vận tải, địa điểm chỉ định, lúc giao và chuyển rủi ro, ai ký hợp đồng và trả cước, ai mua bảo hiểm nếu bắt buộc, và ai thông quan ở mỗi đầu. Các nội dung đó khác với quyền sở hữu, thanh toán, trách nhiệm của người chuyên chở và người nộp thuế theo luật. Với hàng container, nếu bên mua đặt chặng chính, bên bán giao tại bến đi trước khi xếp tàu, FCA thường phản ánh điểm giao tốt hơn FOB. Nếu bên bán phải thu xếp cước chính và bảo hiểm thì có thể chọn CIP. Nơi đến ghi sau CIP là điểm đến mà bên bán trả cước tới, thường không phải điểm chuyển rủi ro.",
      ),
      figure("risk-and-cost"),
      law.contract,
      law.allTerms,
    ),
    ps(
      p(
        "CIF fits maritime delivery on board, and the default insurance cover is narrower than CIP. Compare warehouse offers separately: DAP delivers ready for unloading, DPU after the seller unloads, and DDP adds seller responsibility for import clearance and duties to a delivery that is normally ready for unloading. Before agreeing to DDP, verify that the seller can legally arrange import clearance and meet the applicable tax obligations. Even if a seller pays a cost, a buyer still needs the breakdown and statutory evidence; a delivered quote cannot be declared blindly as customs value.",
        "CIF phù hợp với giao hàng trên tàu trong vận tải thủy; mức bảo hiểm mặc định hẹp hơn CIP. Với báo giá giao kho, phân biệt DAP giao khi hàng sẵn sàng dỡ, DPU giao sau khi bên bán dỡ, còn DDP đặt thêm trách nhiệm thông quan nhập khẩu và chịu thuế cho bên bán, nhưng thông thường giao khi hàng sẵn sàng dỡ. Trước khi chọn DDP, kiểm tra bên bán có thể tổ chức thông quan và thực hiện nghĩa vụ thuế hợp pháp không. Dù bên bán trả một khoản chi phí, bên mua vẫn cần bảng tách khoản và chứng từ; không lấy nguyên báo giá giao tận kho làm trị giá hải quan.",
      ),
      law.value,
    ),
    p(
      "A Da Nang exporter hands a container to its first contracted carrier at a named depot and pays carriage and insurance to a Melbourne warehouse. The deal uses CIP with the handover point recorded. If the container is damaged after the depot handover but before loading, the buyer normally bears transit risk between seller and buyer; carriage and insurance obligations remain with the seller. Check insurance terms before assuming who will recover from the insurer.",
      "Doanh nghiệp Đà Nẵng giao container cho người chuyên chở đầu tiên do mình thuê tại bãi được chỉ định, đồng thời trả cước và mua bảo hiểm tới kho ở Melbourne. Hai bên chọn CIP và ghi rõ điểm giao. Nếu container hỏng sau khi giao tại bãi nhưng chưa xếp lên tàu, giữa hai bên mua bán thì bên mua thường đã chịu rủi ro; việc trả cước và thu xếp bảo hiểm vẫn thuộc bên bán. Muốn biết có được bảo hiểm bồi thường không phải đọc hợp đồng bảo hiểm.",
    ),
    p(
      "A Hai Phong importer receives three offers for containerized machinery: (A) FCA at the seller's terminal and the buyer books carriage; (B) CIP at the buyer's warehouse, with the seller's first carrier taking charge at origin and the buyer clearing import; (C) DPU at the same warehouse, with the seller unloading and the buyer clearing import. Recommend the offer if the importer needs the seller to retain risk during unloading. Then compare B and C if damage happens just before unloading. Which documents would let you isolate the transport before the first Vietnamese import border?",
      "Doanh nghiệp Hải Phòng nhận ba báo giá máy đóng container: (A) FCA tại bến bên bán, bên mua đặt vận tải; (B) CIP tại kho bên mua, người chuyên chở đầu tiên của bên bán nhận hàng tại nơi đi, bên mua thông quan nhập; (C) DPU tại cùng kho, bên bán dỡ hàng, bên mua thông quan nhập. Chọn phương án nếu muốn bên bán chịu rủi ro trong lúc dỡ. So B và C nếu hàng hỏng ngay trước khi dỡ. Dùng hồ sơ nào để tách chi phí vận chuyển đến cửa khẩu nhập đầu tiên của Việt Nam?",
    ),
    ps(
      p(
        "**1. Choose C.** Under DPU, the seller's delivery is completed after unloading. Under B, risk generally passed at the agreed carrier handover at origin; under C, immediately before unloading, the seller still bears it. Neither B nor C makes the seller responsible for import clearance in this case.",
        "**1. Chọn C.** Với DPU, bên bán hoàn thành giao hàng sau khi dỡ. Phương án B thường chuyển rủi ro lúc giao cho người chuyên chở ở nơi đi; phương án C, ngay trước khi dỡ, bên bán vẫn chịu rủi ro. Trong bài, cả B lẫn C đều không đặt nghĩa vụ thông quan nhập cho bên bán.",
      ),
      p(
        "**2. Build a valuation file.** Obtain the invoice and contract, through transport document, provider's freight breakdown and insurance record if relevant. Mark the first Vietnamese import border and separate post-border delivery. Do not infer a deductible amount from a named warehouse alone.",
        "**2. Lập hồ sơ trị giá.** Thu thập hóa đơn, hợp đồng, chứng từ vận tải suốt chặng, bảng tách cước của đơn vị vận tải và chứng từ bảo hiểm nếu liên quan. Xác định cửa khẩu nhập đầu tiên và tách chặng giao trong nước. Tên kho trên báo giá không chứng minh được một khoản điều chỉnh trừ.",
      ),
    ),
  ),
  topic(
    "customs-valuation-clinic",
    p(
      "Customs valuation clinic: six methods and an adjustment ledger",
      "Thực hành trị giá hải quan: sáu phương pháp và bảng điều chỉnh",
    ),
    ps(
      p(
        "For an import sale, transaction value starts with the price actually paid or payable, adjusted under the valuation rules. Check whether restrictions on disposal, an unquantifiable condition, a share of resale proceeds or a related-party price affects admissibility. Related parties are not automatically rejected; establish whether the relationship influenced the price. A free replacement without a sale for export does not establish a zero transaction value. If the first method cannot be used, test in order transaction value of identical goods, transaction value of similar goods, deductive value, computed value and fallback. The order of deductive and computed methods can be reversed on the declarant's written request; fallback is not an arbitrary reference price.",
        "Với giao dịch mua bán để nhập khẩu, trị giá giao dịch bắt đầu từ giá thực tế đã hoặc sẽ thanh toán, sau đó điều chỉnh theo quy định. Kiểm tra hạn chế quyền định đoạt, điều kiện giá không định lượng được, khoản thu bên bán hưởng sau khi bán lại và ảnh hưởng của quan hệ đặc biệt. Hai bên có quan hệ đặc biệt không tự bị bác trị giá; phải xác định quan hệ đó có ảnh hưởng giá không. Hàng thay thế miễn phí, không có giao dịch bán để nhập khẩu, không vì vậy có trị giá giao dịch bằng 0. Nếu không dùng được phương pháp đầu, xét lần lượt giao dịch của hàng giống hệt, hàng tương tự, trị giá khấu trừ, trị giá tính toán, rồi suy luận. Có thể đổi thứ tự khấu trừ và tính toán nếu người khai đề nghị bằng văn bản; phương pháp suy luận không phải tự lấy một giá tham chiếu.",
      ),
      figure("value-sequence"),
      law.value,
      law.valuation,
      law.consultation,
    ),
    ps(
      p(
        "Identical and similar goods must meet the respective comparison criteria, not merely share a broad HS heading. Normalize quantities, trade level and relevant transport differences where allowed and supported. The deductive method starts from a qualifying domestic resale price and removes prescribed expenses and taxes; computed value starts from supported production costs with the prescribed profit, expenses and transport elements. Fallback applies the earlier methods with permitted flexibility. Keep a record of what evidence is available and why each earlier method cannot be used before moving down the sequence.",
        "Hàng giống hệt và hàng tương tự phải đáp ứng tiêu chí so sánh riêng, không chỉ cùng một nhóm HS rộng. Nếu được phép và có chứng từ, điều chỉnh khác biệt về số lượng, cấp độ thương mại và vận tải. Phương pháp khấu trừ xuất phát từ giá bán trong nước đủ điều kiện, trừ các khoản chi phí và thuế theo quy định. Trị giá tính toán xuất phát từ chi phí sản xuất có căn cứ, cộng lợi nhuận, chi phí và yếu tố vận tải theo quy định. Phương pháp suy luận vận dụng linh hoạt các phương pháp trước trong phạm vi cho phép. Trước khi chuyển bước, ghi nhận dữ liệu đã có và lý do không áp dụng được phương pháp xếp trước.",
      ),
      p(
        "Eligibility comes before arithmetic. Mark each cost as already included, a qualifying addition, an eligible deduction from an included price, or outside the base. Common additions include eligible packing, buyer-supplied production tooling (an assist, apportioned to the goods) and freight/insurance to the first import border if not already included. Check the conditions separately for royalties. A separately documented post-import installation included in the price can be deducted if the rule's conditions are met; a cost neither in the base nor in the invoice is not subtracted. Translate at the appropriate customs FX. For exports the opposite boundary matters: keep the costs to the Vietnamese export border and, with objective support, exclude international freight and insurance from a delivered export price.",
        "Xét điều kiện pháp lý trước khi tính. Đánh dấu từng khoản: đã nằm trong giá, đủ điều kiện cộng, đủ điều kiện trừ khỏi giá đã gồm, hoặc không nằm trong căn cứ. Các khoản cộng thường gặp gồm bao bì đủ điều kiện, khuôn do người mua cung cấp để sản xuất (phải phân bổ cho số hàng liên quan), cước và bảo hiểm tới cửa khẩu nhập đầu tiên nếu chưa có trong giá. Với phí bản quyền, kiểm tra điều kiện riêng. Chi phí lắp đặt phát sinh sau nhập khẩu đã gồm trong giá có thể trừ nếu có chứng từ tách riêng và đáp ứng điều kiện; khoản không nằm trong giá thì không trừ thêm. Quy đổi theo tỷ giá hải quan áp dụng. Khi xuất khẩu, giữ các khoản đến cửa khẩu xuất Việt Nam; nếu giá giao ở nước ngoài đã gồm cước và bảo hiểm quốc tế, loại chúng khi có căn cứ khách quan.",
      ),
      date,
      law.transition,
    ),
    p(
      "A machinery sale invoice is USD 28,000, including separately evidenced eligible post-import installation of USD 2,000. Freight and insurance to the first import border are already in that price. An assist of USD 900 is properly allocated to this shipment and absent from the invoice. Customs value = (28,000 − 2,000 + 900) × 25,000 = 672.5 million VND. At 8% exercise duty and a stipulated 10% import VAT, with no other taxes, duty = 53.8; VAT = (672.5 + 53.8) × 10% = 72.63 million VND.",
      "Hóa đơn mua máy 28.000 USD, đã gồm 2.000 USD lắp đặt sau nhập khẩu có chứng từ tách riêng, đủ điều kiện trừ. Cước và bảo hiểm đến cửa khẩu nhập đầu tiên đã nằm trong giá. Khoản trợ giúp 900 USD đã phân bổ cho lô này nhưng chưa nằm trong hóa đơn. Trị giá = (28.000 − 2.000 + 900) × 25.000 = 672,5 triệu đồng. Với thuế nhập khẩu giả định 8% và GTGT khâu nhập đã cho 10%, không có thuế khác: thuế nhập khẩu = 53,8 triệu; GTGT = (672,5 + 53,8) × 10% = 72,63 triệu.",
    ),
    ps(
      p(
        "**File A (import).** A container is bought FCA for USD 16,000. Eligible packing USD 200, currently not in the invoice, and freight USD 1,200 plus insurance USD 120 to the first Vietnamese import border are all supported. Inland trucking after the border is USD 480, separately billed and not in the stated invoice or freight. The customs FX is 25,000 VND/USD; the settlement FX is 24,700. Duty is 5% and import VAT 10% by assumption; no other taxes.",
        "**Hồ sơ A (nhập).** Mua một container theo FCA giá 16.000 USD. Có chứng từ cho 200 USD bao bì đủ điều kiện chưa nằm trong hóa đơn, cùng 1.200 USD cước và 120 USD bảo hiểm đến cửa khẩu nhập đầu tiên. Chặng xe tải sau cửa khẩu 480 USD lập riêng, không có trong hóa đơn hoặc tiền cước đã nêu. Tỷ giá hải quan 25.000, tỷ giá thanh toán 24.700 đồng/USD; thuế nhập khẩu giả định 5%, GTGT khâu nhập 10%, không có thuế khác.",
      ),
      p(
        "**File B (export).** A separate CIF shipment is USD 22,500 and includes proven international freight of USD 1,400 and insurance of USD 100. Local freight to the export border is already in the invoice. Use the same customs FX and a stipulated 2% export duty. Calculate the bases and respective taxes, then explain the first step if File A had no sale and contained only a USD 0 pro forma invoice.",
        "**Hồ sơ B (xuất).** Một lô khác theo CIF giá 22.500 USD, đã gồm 1.400 USD cước quốc tế và 100 USD bảo hiểm có chứng từ. Cước nội địa đến cửa khẩu xuất cũng đã nằm trong hóa đơn. Dùng cùng tỷ giá hải quan và thuế xuất khẩu giả định 2%. Tính trị giá và từng khoản thuế; sau đó nêu bước tiếp theo nếu A không có giao dịch mua bán, chỉ có hóa đơn chiếu lệ 0 USD.",
      ),
    ),
    ps(
      p(
        "**A.** USD value = 16,000 + 200 + 1,200 + 120 = 17,520. Customs value = 438 million VND. Duty = 21.9; import VAT = (438 + 21.9) × 10% = 45.99; total = 67.89 million. Leave the 480 outside; do not subtract it from an invoice that never included it. Settlement FX does not revalue the declaration.",
        "**A.** Căn cứ USD = 16.000 + 200 + 1.200 + 120 = 17.520. Trị giá hải quan = 438 triệu đồng. Thuế nhập khẩu = 21,9 triệu; GTGT = (438 + 21,9) × 10% = 45,99 triệu; tổng = 67,89 triệu. Để 480 USD ngoài căn cứ, không trừ khỏi hóa đơn vốn không có khoản này. Không dùng tỷ giá thanh toán để tính lại tờ khai.",
      ),
      p(
        "**B.** (22,500 − 1,400 − 100) × 25,000 = 525 million; export duty = 10.5 million. Keep local freight to the export border. **No sale in A:** do not declare zero by transaction value. First look for admissible identical-goods transaction data; move to similar goods if the identical-goods method cannot be applied.",
        "**B.** (22.500 − 1.400 − 100) × 25.000 = 525 triệu; thuế xuất khẩu 10,5 triệu. Giữ cước nội địa đến cửa khẩu xuất. **Nếu A không có giao dịch mua bán:** không khai trị giá giao dịch bằng 0. Trước hết tìm dữ liệu giao dịch đủ điều kiện của hàng giống hệt; nếu không áp được mới xét hàng tương tự.",
      ),
    ),
  ),
  topic(
    "origin-preference-clinic",
    p(
      "Origin clinic: product rules, transit and late evidence",
      "Thực hành xuất xứ: quy tắc mặt hàng, quá cảnh và nộp bổ sung",
    ),
    ps(
      p(
        "Classification describes the goods; origin describes where they obtain their economic nationality under a specific rule; consigning country describes the transport route. Non-preferential origin can matter for trade remedies or other measures. Preferential origin asks whether the product satisfies a given FTA, often through wholly obtained status, use of originating materials, or a product-specific rule such as change in tariff classification (CTC) or regional value content (RVC). A change of packaging or sale through a hub does not by itself establish origin. In RCEP, cumulation can treat a documented originating material from a participating member as originating for the finished good. An invoice from a member is not the proof that the material itself originated there.",
        "Phân loại trả lời hàng là gì; xuất xứ cho biết hàng được coi là có nguồn gốc ở đâu theo quy tắc cụ thể; nước gửi hàng chỉ phản ánh tuyến vận chuyển. Xuất xứ không ưu đãi có thể liên quan đến phòng vệ thương mại hoặc biện pháp khác. Với xuất xứ ưu đãi, xét theo từng FTA: hàng thuần túy, làm từ nguyên liệu có xuất xứ, hoặc đáp ứng quy tắc cụ thể như chuyển đổi mã số hàng hóa (CTC) hay hàm lượng giá trị khu vực (RVC). Đổi bao bì hay bán qua một trung tâm trung chuyển không tự tạo xuất xứ. Theo RCEP, nguyên liệu của thành viên khác đã có chứng từ chứng minh xuất xứ có thể được cộng gộp khi xét thành phẩm. Hóa đơn của doanh nghiệp ở nước thành viên không chứng minh nguyên liệu có xuất xứ tại đó.",
      ),
      figure("origin-gates"),
      law.rcep,
      law.rcepAmendment,
      law.rate,
      law.rateAmendment,
    ),
    ps(
      p(
        "Under the illustrative RCEP build-down method, RVC = (FOB value − value of non-originating materials) ÷ FOB value. This is an origin calculation, not the import valuation formula. Check the actual HS-specific rule and partner rate column: origin may also interact with tariff differentials. An intermediate stop is not necessarily disqualifying; test the permitted operations, customs supervision and evidence under the agreement. Match origin documents against the goods, shipment and applicable issue/validity rules. For ordinary FTA evidence submitted later, Article 12(1) of Circular 33 distinguishes the general one-year filing window and two-year windows for EVFTA/UKVFTA, with proof validity still a separate condition. Do not extend those time limits to unrelated documentation categories.",
        "Theo cách tính gián tiếp minh họa của RCEP, RVC = (trị giá FOB − trị giá nguyên liệu không có xuất xứ) ÷ trị giá FOB. Đây là phép tính xuất xứ, không phải công thức trị giá nhập khẩu. Tra quy tắc của đúng mã HS và cột thuế của đúng đối tác: một số mặt hàng còn có khác biệt thuế quan. Đi qua nước trung gian không đương nhiên mất ưu đãi; kiểm tra các thao tác được phép, giám sát hải quan và chứng từ theo hiệp định. Đối chiếu chứng từ với hàng hóa, lô hàng, điều kiện cấp và hiệu lực. Với chứng từ FTA thông thường nộp bổ sung, khoản 1 Điều 12 Thông tư 33 phân biệt thời hạn chung một năm và hai năm với EVFTA/UKVFTA; chứng từ còn hiệu lực là điều kiện riêng. Không áp các thời hạn đó cho các nhóm chứng từ khác.",
      ),
      law.proof,
      law.proofAmendment,
    ),
    p(
      "A hypothetical product rule requires RVC of at least 40%. FOB value is 100,000 and non-originating materials are 62,000 before reviewing a 12,000 component. It is counted as non-originating until admissible RCEP evidence establishes that it can be cumulated. RVC is initially 38%; after cumulation, the non-originating amount is 50,000 and RVC is 50%. That clears the assumed value-content criterion, not every requirement for the tariff.",
      "Quy tắc giả định yêu cầu RVC ít nhất 40%. Trị giá FOB 100.000, nguyên liệu chưa chứng minh xuất xứ 62.000, trong đó có một linh kiện trị giá 12.000. Vẫn tính linh kiện là không có xuất xứ cho đến khi chứng từ RCEP chứng minh đủ điều kiện cộng gộp. Ban đầu RVC là 38%; sau cộng gộp, nguyên liệu không có xuất xứ còn 50.000, RVC bằng 50%. Kết quả đạt tiêu chí hàm lượng giả định, không tự đáp ứng mọi điều kiện để áp thuế suất ưu đãi.",
    ),
    ps(
      p(
        "A Vietnamese importer has accepted customs value of 500 million VND. Assume MFN duty 8% and a potential RCEP rate of 3%. The partner producer reports FOB value 50,000 and non-originating inputs 32,000, including a 4,000 member input initially unsupported. The exercise rule is RVC ≥ 40%. A transit log shows only unloading/reloading under customs supervision. There is no bank guarantee or valid preference proof at clearance; the MFN basis is confirmed. The producer later proves the component qualifies for cumulation, and customs accepts the timely origin filing and all other preference conditions. Calculate RVC before and after, duty at clearance, revised duty and the difference. Name evidence needed beyond the RVC worksheet.",
        "Doanh nghiệp nhập khẩu Việt Nam có trị giá hải quan đã chấp nhận là 500 triệu đồng. Giả sử mức MFN 8% và mức RCEP có thể áp dụng 3%. Nhà sản xuất đối tác khai FOB 50.000 và nguyên liệu không có xuất xứ 32.000, trong đó một nguyên liệu 4.000 từ nước thành viên ban đầu chưa có chứng từ. Đề giả định yêu cầu RVC ≥ 40%. Hồ sơ trung chuyển cho biết hàng chỉ được dỡ và xếp lại dưới giám sát hải quan. Lúc thông quan không có bảo lãnh hoặc chứng từ ưu đãi hợp lệ, đã xác định dùng MFN. Sau đó có chứng từ chứng minh nguyên liệu được cộng gộp; hải quan chấp nhận nộp bổ sung đúng hạn và đủ các điều kiện khác. Tính RVC trước, sau; thuế lúc thông quan, thuế xác định lại và chênh lệch. Nêu hồ sơ cần có ngoài bảng RVC.",
      ),
    ),
    ps(
      p(
        "**1. Origin.** (50,000 − 32,000)/50,000 = 36%; with accepted cumulation, (50,000 − 28,000)/50,000 = 44%. Keep component origin proof, the final product's valid shipment-level evidence, matched declaration details and through-transport/transit records. The transit fact is checked separately from the percentage.",
        "**1. Xuất xứ.** (50.000 − 32.000)/50.000 = 36%; sau cộng gộp, (50.000 − 28.000)/50.000 = 44%. Lưu chứng từ của nguyên liệu, chứng từ xuất xứ hợp lệ của lô thành phẩm, dữ liệu đối chiếu tờ khai và vận đơn xuyên suốt/hồ sơ trung chuyển. Xét quá cảnh riêng với tỷ lệ.",
      ),
      p(
        "**2. Duty.** Initially 500 × 8% = 40 million; revised 500 × 3% = 15 million; 25 million is overpaid duty after the accepted filing. This is not the Article 19 refund for re-export or export manufacture. Import VAT, if relevant, requires a separate check.",
        "**2. Thuế.** Ban đầu 500 × 8% = 40 triệu; xác định lại 500 × 3% = 15 triệu; nộp thừa 25 triệu sau khi hồ sơ được chấp nhận. Đây không phải hoàn theo Điều 19 vì tái xuất hoặc sản xuất xuất khẩu. Nếu có GTGT nhập khẩu thì kiểm tra riêng.",
      ),
    ),
  ),
] as const;
