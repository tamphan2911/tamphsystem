import { customs } from "./trade";
import { panels, type Unit } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";
import { taxFigure } from "./exam-figures";
import { examLaw as law } from "./exam-sources";

const [value, border] = customs.topics;
const when = p("Risk at delivery", "Điểm chuyển rủi ro");
const terms = panels(
  [
    p("Rule and mode", "Điều kiện và phương thức"),
    when,
    p("Main cost or clearance difference", "Điểm khác về cước hoặc thông quan"),
  ],
  [
    [
      p("EXW · any", "EXW · mọi phương thức"),
      p(
        "Goods available at the named point, not loaded",
        "Hàng đặt sẵn tại điểm hẹn, chưa bốc lên xe",
      ),
      p(
        "Buyer normally deals with collection and export/import clearance. Consider FCA when buyer cannot arrange export clearance.",
        "Bên mua thường tổ chức nhận hàng, làm thủ tục xuất và nhập. Cân nhắc FCA nếu bên mua khó làm thủ tục xuất.",
      ),
    ],
    [
      p("FCA · any", "FCA · mọi phương thức"),
      p(
        "At seller's site: loaded onto buyer's vehicle. At another named place: on seller's vehicle, ready to unload for the nominated carrier.",
        "Tại cơ sở bên bán: đã bốc lên xe bên mua. Tại điểm khác: trên xe bên bán, sẵn sàng dỡ để giao cho người chuyên chở được chỉ định.",
      ),
      p(
        "Seller clears export; buyer normally contracts the main carriage.",
        "Bên bán làm thủ tục xuất; bên mua thường thuê chặng vận tải chính.",
      ),
    ],
    [
      p(
        "FAS / FOB · sea or inland waterway",
        "FAS / FOB · đường biển hoặc đường thủy nội địa",
      ),
      p(
        "Alongside vessel (FAS); on board (FOB), at origin",
        "Dọc mạn tàu (FAS); trên tàu (FOB), tại cảng đi",
      ),
      p(
        "Buyer arranges main freight. FCA is usually a better fit for containers handed over at a terminal before loading.",
        "Bên mua thu xếp cước chính. Nếu giao container tại bến trước khi lên tàu, FCA thường phù hợp hơn.",
      ),
    ],
    [
      p("CPT / CIP · any", "CPT / CIP · mọi phương thức"),
      p(
        "Handover to carrier at agreed delivery point (normally first carrier if unspecified)",
        "Giao cho người chuyên chở tại điểm giao đã thỏa thuận (thường là người chuyên chở đầu tiên nếu không chỉ rõ)",
      ),
      p(
        "Seller pays carriage to the named destination; CIP also requires insurance, normally broader than CIF.",
        "Bên bán trả cước đến nơi đến chỉ định; CIP còn yêu cầu bảo hiểm, thường rộng hơn CIF.",
      ),
    ],
    [
      p(
        "CFR / CIF · sea or inland waterway",
        "CFR / CIF · đường biển hoặc đường thủy nội địa",
      ),
      p("On board at port of shipment", "Trên tàu tại cảng đi"),
      p(
        "Seller pays freight to destination port. CIF also requires insurance, normally minimum cover unless otherwise agreed.",
        "Bên bán trả cước đến cảng đích. CIF còn yêu cầu bảo hiểm, thường ở mức tối thiểu nếu không có thỏa thuận khác.",
      ),
    ],
    [
      p("DAP / DPU / DDP · any", "DAP / DPU / DDP · mọi phương thức"),
      p(
        "At destination: ready for unloading (DAP/DDP); unloaded (DPU)",
        "Tại nơi đến: sẵn sàng dỡ hàng (DAP/DDP); đã dỡ hàng (DPU)",
      ),
      p(
        "Seller pays carriage to destination. Buyer clears import for DAP/DPU. For DDP the seller arranges import clearance and bears import duties and applicable import taxes under the contract; check who can legally act as importer.",
        "Bên bán trả cước đến nơi đến. Bên mua làm thủ tục nhập theo DAP/DPU. Theo DDP bên bán thu xếp thủ tục và chịu các khoản thuế nhập theo hợp đồng; vẫn phải kiểm tra ai có tư cách đứng tên nhập khẩu.",
      ),
    ],
  ],
);

export const customsExam: Unit = {
  ...customs,
  outcome: p(
    "Explain the eleven Incoterms® 2020 rules by delivery, risk, carriage and clearance. Reconstruct both directions of customs value, separate customs and payment FX, and trace what happens to duty, SCT and VAT.",
    "Giải thích 11 điều kiện Incoterms® 2020 theo điểm giao hàng, rủi ro, vận tải và thông quan. Dựng trị giá hải quan cho cả chiều nhập và xuất, tách tỷ giá hải quan với tỷ giá thanh toán và theo dõi thuế nhập khẩu, TTĐB và GTGT.",
  ),
  map: p(
    "Read the delivery/risk matrix first, then trace the invoice to the correct Vietnamese border. Continue to the border-tax sequence and evidence for export-linked relief. The workshop pairs an FCA import and a CIF export; the rates marked as assumptions are not a tariff lookup.",
    "Đọc bảng so sánh giao hàng và rủi ro, rồi đối chiếu giá hóa đơn đến đúng ranh giới hải quan Việt Nam. Học tiếp thứ tự tính các khoản thu tại cửa khẩu và hồ sơ miễn, hoàn liên quan đến xuất khẩu. Bài thực hành ghép một lô nhập FCA với một lô xuất CIF; thuế suất giả định không thay cho biểu thuế.",
  ),
  topics: [
    {
      ...value,
      title: p(
        "Incoterms®, customs value, classification and origin",
        "Incoterms®, trị giá hải quan, mã hàng và xuất xứ",
      ),
      concept: ps(
        value.concept,
        p(
          "Incoterms® are ICC rules parties can incorporate into a sale, e.g. **FCA Busan export terminal, specific handover point, Incoterms® 2020**. They allocate delivery, transit risk, carriage and costs, insurance when required, and clearance responsibilities. They do not determine title, payment due date, customs value by themselves, or which party the law recognizes as the taxpayer. Write the named port or place precisely: in CIF it is the destination for seller-paid freight, even though risk transfers at the shipment port.",
          "Incoterms® là bộ quy tắc của ICC mà các bên có thể dẫn vào hợp đồng, ví dụ **FCA bến xuất Busan, ghi rõ điểm giao, Incoterms® 2020**. Bộ quy tắc phân chia việc giao hàng, rủi ro dọc đường, chi phí vận tải, nghĩa vụ mua bảo hiểm nếu có và trách nhiệm làm thủ tục. Incoterms® không tự quyết định thời điểm chuyển quyền sở hữu, hạn thanh toán, trị giá hải quan hay người nộp thuế theo luật. Ghi chính xác địa điểm hoặc cảng: với CIF, đó là cảng đích mà bên bán trả cước đến, dù rủi ro chuyển từ cảng xếp hàng.",
        ),
        terms,
        taxFigure("tax-incoterms-risk"),
        law.tradeTerms,
        law.allTerms,
      ),
      method: ps(
        value.method,
        p(
          "### Build the value; do not use a three-letter shortcut",
          "### Dựng trị giá từ chứng từ, không tính theo ba chữ viết tắt",
        ),
        p(
          "For **imports**, start from the price actually paid or payable when the transaction-value conditions are met. Add qualifying freight, insurance and other required adjustments up to the first Vietnamese import border if not already in the price. Compare each amount to the invoice; a CIF price may already cover those legs. A DAP or DDP invoice can include costs after that border or Vietnamese import taxes: do not treat those amounts as automatically deductible without evidence, a permitted adjustment, and separate identification. Transaction value is not available in every file; the next methods use identical goods, similar goods, deductive value, computed value and fallback, with the permitted change in order for deductive/computed methods.",
          "Với **hàng nhập**, bắt đầu từ giá thực trả hoặc sẽ phải trả nếu đủ điều kiện dùng phương pháp trị giá giao dịch. Cộng cước, bảo hiểm và khoản điều chỉnh phải cộng tính đến cửa khẩu nhập đầu tiên của Việt Nam nếu giá chưa bao gồm. Đối chiếu từng khoản với hóa đơn: giá CIF có thể đã gồm các chặng này. Hóa đơn DAP hoặc DDP có thể gồm chi phí sau cửa khẩu hoặc thuế nhập tại Việt Nam; không tự động trừ nếu chưa có chứng từ, chưa xác định được số tách riêng hoặc pháp luật không cho điều chỉnh. Khi không đủ điều kiện dùng trị giá giao dịch, lần lượt xét hàng giống hệt, hàng tương tự, trị giá khấu trừ, trị giá tính toán và phương pháp suy luận; hai phương pháp khấu trừ và tính toán có thể đổi thứ tự theo điều kiện quy định.",
        ),
        p(
          "For **exports**, value the goods up to the Vietnamese export border. A CIF export invoice to the overseas port includes international freight and insurance: where the amounts are established, strip those out, but do not remove the inland leg to the Vietnamese border merely because it is a freight cost. Translate the resulting customs value using the rate applicable to the declaration; a later bank rate does not rewrite customs duty. A settlement FX difference may affect accounts or the CIT schedule separately. The legal valuation boundary and the contractual delivery point answer different questions.",
          "Với **hàng xuất**, xác định trị giá đến cửa khẩu xuất của Việt Nam. Hóa đơn CIF đến cảng nước ngoài có cước và bảo hiểm quốc tế: loại các khoản này nếu xác định được số tiền, nhưng không loại chặng nội địa đến cửa khẩu chỉ vì đó cũng là cước. Quy đổi trị giá theo tỷ giá áp dụng cho tờ khai; tỷ giá thanh toán sau đó không làm đổi thuế theo tờ khai. Chênh lệch tỷ giá khi thu hoặc trả tiền có thể ảnh hưởng sổ kế toán hoặc bảng TNDN riêng. Điểm giao hàng trong hợp đồng và ranh giới tính trị giá hải quan trả lời hai câu hỏi khác nhau.",
        ),
        law.value,
        law.valueMethod,
        law.tariff,
      ),
      example: p(
        "A credit-method importer takes an FCA lot for USD 18,000 at the seller's export terminal. An additional USD 1,200 in carriage and USD 80 insurance up to the first Vietnamese import border are eligible additions not in the price. A separate USD 300 domestic trucking charge starts after that border and is not part of the price or customs base in this case. Customs value = USD 19,280 × 25,000 = 482 million VND. If the carrier hands over later than planned, check the agreed delivery point for risk; do not change the customs base without new valuation facts.",
        "Doanh nghiệp mua một lô FCA giá 18.000 USD tại bến xuất của bên bán. Cước 1.200 USD và bảo hiểm 80 USD tính đến cửa khẩu nhập đầu tiên của Việt Nam là các khoản phải cộng, chưa có trong giá. Hóa đơn riêng 300 USD cho chặng xe sau cửa khẩu không nằm trong giá mua hay trị giá hải quan theo dữ kiện. Trị giá = 19.280 USD × 25.000 = 482 triệu đồng. Nếu lịch giao của đơn vị vận tải thay đổi, đối chiếu điểm giao trong hợp đồng để xác định rủi ro; không tự đổi trị giá hải quan khi chưa có dữ kiện mới về giá.",
      ),
      task: p(
        "A maritime CIF export invoice is USD 31,500 to the overseas port, including confirmed international freight of USD 1,300 and insurance of USD 200. The customs FX rate is 25,000 and the settlement rate is 24,800 VND/USD. An assumed export duty of 2% applies. Calculate customs value and duty, then explain which party bears the risk after loading at the Vietnamese port and which party pays contracted freight.",
        "Hóa đơn xuất CIF đường biển đến cảng nước ngoài là 31.500 USD, gồm cước quốc tế 1.300 USD và bảo hiểm 200 USD đã xác minh. Tỷ giá hải quan 25.000, tỷ giá thanh toán 24.800 đồng/USD. Thuế suất xuất khẩu giả định 2%. Tính trị giá và thuế xuất khẩu, rồi giải thích ai chịu rủi ro sau khi xếp hàng lên tàu ở cảng Việt Nam và ai trả cước theo hợp đồng.",
      ),
      answer: ps(
        p(
          "Value is (31,500 − 1,300 − 200) × 25,000 = 750 million VND; duty is 15 million. The buyer generally bears transit risk once goods are on board at origin; the seller contracts and pays freight and insurance to the named destination. Use 24,800 only to consider the separate settlement accounting, not export duty.",
          "Trị giá là (31.500 − 1.300 − 200) × 25.000 = 750 triệu đồng; thuế xuất khẩu 15 triệu. Khi hàng đã lên tàu tại cảng đi, bên mua thường chịu rủi ro vận chuyển; bên bán vẫn mua bảo hiểm và trả cước đến cảng đích. Chỉ xét tỷ giá 24.800 cho phần kế toán thanh toán riêng, không dùng tính thuế xuất khẩu.",
        ),
        law.value,
        law.tradeTerms,
      ),
    },
    {
      ...border,
      concept: ps(
        border.concept,
        p(
          "### Exemption, refund and input credit are different legal routes",
          "### Miễn, hoàn và khấu trừ là ba cơ chế khác nhau",
        ),
        p(
          "Import for export production may qualify for import-duty exemption under the proper regime and records. If import duty was instead paid, the later refund route depends on the documented quantity embedded in goods actually exported and the Article 36 conditions. Neither relief follows solely from an export invoice or exported sales revenue. Keep raw stock, finished stock and exported units separate. Import VAT already paid, its later credit or refund, and SCT paid on qualifying materials for exported products each have their own evidence and legal basis.",
          "Nhập nguyên liệu để sản xuất hàng xuất khẩu có thể được miễn thuế nhập khẩu nếu đúng loại hình và đủ hồ sơ. Nếu đã nộp thuế nhập khẩu, việc hoàn sau đó phụ thuộc lượng nguyên liệu dùng cho hàng thực xuất và các điều kiện tại Điều 36. Không suy ra quyền miễn hoặc hoàn chỉ từ hóa đơn xuất hay doanh thu xuất khẩu. Tách nguyên liệu còn kho, thành phẩm còn kho và số đã xuất. GTGT đã nộp ở khâu nhập, việc khấu trừ hoặc hoàn GTGT sau đó và TTĐB đã nộp trên nguyên liệu dùng cho hàng xuất đều có điều kiện, chứng từ riêng.",
        ),
        law.tariff,
        law.dutyRefund,
      ),
      method: ps(border.method, law.sct, law.vat),
      example: ps(
        p(
          "For a December 2026 practice import of wine under 20% alcohol by volume, the accepted value is USD 8,000 at 25,000 VND/USD. Use the exercise tariff 5%, 35% SCT under the dated law, and 10% VAT (not eligible for 8%). No additional customs or environmental tax is due. Follow the amounts in the diagram: taxes paid at the border total 111.85 million VND. The later VAT credit check only starts with 28.35 million of import VAT, not all three taxes.",
          "Lô rượu dưới 20 độ nhập tháng 12/2026 có trị giá được chấp nhận là 8.000 USD, tỷ giá 25.000 đồng/USD. Dùng thuế nhập khẩu giả định 5%, TTĐB theo biểu năm 2026 là 35%, VAT 10% (không được giảm còn 8%). Không có thuế nhập khẩu bổ sung hoặc thuế bảo vệ môi trường. Theo sơ đồ, tổng thuế nộp ở cửa khẩu là 111,85 triệu đồng. Khi xét khấu trừ GTGT, chỉ bắt đầu với 28,35 triệu tiền GTGT khâu nhập, không lấy tổng cả ba sắc thuế.",
        ),
        taxFigure("tax-border-bases"),
      ),
      task: p(
        "Assume the same lot now qualifies for documented preferential duty at 0%; the customs value and other rates remain the same. Calculate each amount. List two source documents you would check before carrying the new VAT amount to the return.",
        "Giả sử lô hàng có đủ hồ sơ hưởng thuế suất nhập khẩu ưu đãi 0%; trị giá và các mức thuế còn lại giữ nguyên. Tính từng khoản. Nêu hai chứng từ cần đối chiếu trước khi đưa số GTGT mới vào tờ khai.",
      ),
      answer: p(
        "Import duty 0; SCT 200 × 35% = 70; import VAT (200 + 70) × 10% = 27 million; total 97 million VND. Check the customs declaration and proof of payment of import VAT, as well as the applicable eligibility conditions. Tax-free duty is not VAT exemption.",
        "Thuế nhập khẩu 0; TTĐB 200 × 35% = 70; GTGT khâu nhập (200 + 70) × 10% = 27 triệu; tổng 97 triệu đồng. Đối chiếu tờ khai hải quan và chứng từ nộp thuế GTGT khâu nhập, đồng thời kiểm tra các điều kiện khấu trừ tương ứng. Thuế nhập khẩu bằng 0 không phải miễn GTGT.",
      ),
    },
  ],
  workshop: {
    prompt: p(
      "A December 2026 file has two unrelated ordinary shipments. Import: FCA USD 10,000, add USD 900 carriage and USD 100 insurance to the first Vietnamese import border; USD 200 trucking beyond it is billed separately. The exercise gives 5% duty, confirmed 10% VAT and no other import taxes. Export: CIF USD 24,000 with USD 1,500 documented international freight and USD 100 insurance; assumed export duty 2%. Use a customs rate of 25,000 VND/USD for both; the cash settlements use 24,700.",
      "Hồ sơ tháng 12/2026 có hai lô thông thường không liên quan. Nhập: FCA 10.000 USD, cộng 900 USD cước và 100 USD bảo hiểm đến cửa khẩu nhập đầu tiên; 200 USD vận tải nội địa sau cửa khẩu có hóa đơn riêng. Bài cho thuế nhập khẩu 5%, GTGT đã xác định 10%, không có khoản thuế nhập khác. Xuất: CIF 24.000 USD, gồm 1.500 USD cước và 100 USD bảo hiểm quốc tế có chứng từ; thuế xuất khẩu giả định 2%. Tỷ giá hải quan cả hai lô là 25.000 đồng/USD, tỷ giá thanh toán 24.700.",
    ),
    task: p(
      "Calculate the customs values and tax on both shipments. Then pick a suitable Incoterm if the export is containerized, handed to the carrier before loading and the seller should still pay main carriage and insurance. Explain what happens if the import invoice instead already includes the same freight and insurance.",
      "Tính trị giá hải quan và tiền thuế hai lô. Chọn điều kiện nếu hàng xuất đi container, giao cho hãng vận tải trước khi xếp tàu, nhưng bên bán vẫn phải trả cước chính và bảo hiểm. Nêu cách xử lý nếu giá hóa đơn nhập đã gồm chính các khoản cước và bảo hiểm trên.",
    ),
    answer: ps(
      p(
        "Import: USD 11,000 × 25,000 = 275 million VND; duty 13.75; VAT 28.875. Export: USD 22,400 × 25,000 = 560 million; duty 11.20. Use CIP with a precise destination and delivery point for the container facts. Do not add freight or insurance again if included in the import price. Fix the amount in the valuation worksheet rather than switching to the bank rate.",
        "Nhập: 11.000 USD × 25.000 = 275 triệu đồng; thuế nhập 13,75; GTGT 28,875. Xuất: 22.400 USD × 25.000 = 560 triệu; thuế xuất 11,20. Với dữ kiện giao container, chọn CIP và ghi rõ nơi đến lẫn điểm giao. Không cộng lại cước, bảo hiểm nếu đã có trong giá nhập. Sửa dòng trị giá, không đổi sang tỷ giá ngân hàng.",
      ),
      law.value,
      law.tradeTerms,
    ),
  },
};
