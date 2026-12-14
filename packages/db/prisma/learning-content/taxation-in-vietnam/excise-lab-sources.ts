import { sourceLink as link } from "./exam-sources";
import { taxSources } from "./sources";

export const exciseLabLaw = {
  scope: link(
    taxSources.excise.url,
    "111/VBHN-VPQH (20 May 2026), Arts. 2–4 (scope and taxpayer)",
    "111/VBHN-VPQH (20/05/2026), Điều 2–4 (phạm vi và người nộp)",
  ),
  bases: link(
    taxSources.excise.url,
    "111/VBHN-VPQH, Arts. 5–7 and Art. 8 (calculation, tax point and schedule)",
    "111/VBHN-VPQH, Điều 5–7 và Điều 8 (cách tính, thời điểm và biểu thuế)",
  ),
  rates: link(
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/111-vbhn-vpqh.pdf#page=7",
    "111/VBHN-VPQH, Art. 8, Parts I–II (signed rate schedule)",
    "111/VBHN-VPQH, Điều 8, Phần I–II (biểu thuế trong bản ký)",
  ),
  tobacco: link(
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/66qhm.signed.pdf#page=7",
    "Enacted Law 66/2025/QH15, Art. 8(1), Part I, item 1 (tobacco schedule)",
    "Luật 66/2025/QH15 bản ban hành, khoản 1 Điều 8, Phần I mục 1 (biểu thuế thuốc lá)",
  ),
  vehicleAmendment: link(
    "https://vanban.chinhphu.vn/?docid=218095&pageid=27160",
    "Law 09/2026/QH16, Art. 4 (amends the electric vehicle schedule, not tobacco)",
    "Luật 09/2026/QH16, Điều 4 (sửa biểu đối với xe điện, không sửa thuốc lá)",
  ),
  exceptions: link(
    taxSources.exciseDecree.url,
    "Decree 360/2025/NĐ-CP, Arts. 3–4 (goods, services and non-taxable cases)",
    "Nghị định 360/2025/NĐ-CP, Điều 3–4 (hàng hóa, dịch vụ và trường hợp không chịu thuế)",
  ),
  documentation: link(
    "https://vanban.chinhphu.vn/?docid=216477&pageid=27160",
    "Circular 158/2025/TT-BTC, Arts. 3–4 (evidence for exclusions and biofuel refunds)",
    "Thông tư 158/2025/TT-BTC, Điều 3–4 (hồ sơ không chịu thuế và hoàn thuế xăng sinh học)",
  ),
  documentationUpdate: link(
    taxSources.exciseCircular.url,
    "Circular 136/2026/TT-BTC, Art. 1 (updates Circular 158 Art. 3(2))",
    "Thông tư 136/2026/TT-BTC, Điều 1 (sửa khoản 2 Điều 3 Thông tư 158)",
  ),
  gasoline: link(
    "https://vanban.chinhphu.vn/?docid=220165&pageid=27160",
    "Resolution 45/2026/NQ-CP, Arts. 1–2 (gasoline 0%, 1 November 2026 through 31 March 2027)",
    "Nghị quyết 45/2026/NQ-CP, Điều 1–2 (xăng 0% từ 01/11/2026 đến hết 31/03/2027)",
  ),
  domestic: link(
    taxSources.exciseDecree.url,
    "Decree 360/2025/NĐ-CP, Art. 5(1), (4)–(6) (selling price and receipts); Art. 7 (tobacco unit conversion)",
    "Nghị định 360/2025/NĐ-CP, khoản 1, 4–6 Điều 5 (giá bán và khoản thu); Điều 7 (quy đổi đơn vị thuốc lá)",
  ),
  credit: link(
    taxSources.exciseDecree.url,
    "Decree 360/2025/NĐ-CP, Art. 8(2)–(7) (matched input and import deductions)",
    "Nghị định 360/2025/NĐ-CP, khoản 2–7 Điều 8 (khấu trừ nguyên liệu và hàng nhập tương ứng)",
  ),
  repayment: link(
    taxSources.excise.url,
    "111/VBHN-VPQH, Art. 9(1)–(3) (refund and deduction), Art. 10 (relief for damage)",
    "111/VBHN-VPQH, khoản 1–3 Điều 9 (hoàn, khấu trừ) và Điều 10 (giảm thuế do thiệt hại)",
  ),
  repaymentDecree: link(
    taxSources.exciseDecree.url,
    "Decree 360/2025/NĐ-CP, Art. 8(1) and (3) (actual exports and permitted biofuel production)",
    "Nghị định 360/2025/NĐ-CP, khoản 1 và 3 Điều 8 (hàng thực xuất và sản xuất xăng sinh học được phép)",
  ),
  customsFiling: link(
    taxSources.customsFiling.url,
    "Circular 86/2026/TT-BTC, Arts. 11–12 (customs refund procedure and review)",
    "Thông tư 86/2026/TT-BTC, Điều 11–12 (thủ tục hải quan hoàn thuế và kiểm tra)",
  ),
  vat: link(
    taxSources.vatConsolidated.url,
    "114/VBHN-VPQH, Art. 7(1)(a)–(b) (domestic and import VAT bases), Arts. 14–15",
    "114/VBHN-VPQH, điểm a–b khoản 1 Điều 7 (giá tính GTGT nội địa và khâu nhập), Điều 14–15",
  ),
};
