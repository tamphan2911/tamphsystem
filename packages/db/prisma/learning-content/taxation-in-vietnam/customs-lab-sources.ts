import { examLaw, sourceLink as l } from "./exam-sources";
import { taxSources } from "./sources";

export const customsLabLaw = {
  ...examLaw,
  duty: l(
    taxSources.customs.url,
    "96/VBHN-VPQH, Arts. 5, 8, 16(6)–(7) and 19",
    "96/VBHN-VPQH, Điều 5, Điều 8, khoản 6–7 Điều 16 và Điều 19",
  ),
  contract: l(
    "https://academy.iccwbo.org/incoterms/article/place-of-delivery-risk-transfer-global-trade-contracts/",
    "ICC Academy, Incoterms® 2020: place of delivery and transfer of risk",
    "ICC Academy, Incoterms® 2020: nơi giao hàng và thời điểm chuyển rủi ro",
  ),
  valuation: l(
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/07/21btc.signed.pdf",
    "21/VBHN-BTC: Circular 39/2015 as amended by 60/2019, Arts. 4–15; read with later amendments",
    "21/VBHN-BTC: Thông tư 39/2015 đã được sửa đổi bởi 60/2019, Điều 4–15; đọc cùng văn bản sửa đổi sau đó",
  ),
  consultation: l(
    "https://vanban.chinhphu.vn/?docid=216623&pageid=27160",
    "Circular 121/2025/TT-BTC, Art. 1(12) (valuation checks), Art. 2(2)(a) (partial repeal concerning discounts)",
    "Thông tư 121/2025/TT-BTC, khoản 12 Điều 1 (kiểm tra trị giá), điểm a khoản 2 Điều 2 (bãi bỏ một phần quy định về giảm giá)",
  ),
  transition: l(
    "https://vanban.chinhphu.vn/?docid=219299&pageid=27160&typegroupid=3",
    "Law 11/2026/QH16 amending the Customs Law: effective 1 March 2027",
    "Luật 11/2026/QH16 sửa đổi Luật Hải quan: hiệu lực từ 01/03/2027",
  ),
  proof: l(
    "https://vanban.chinhphu.vn/?docid=208028&pageid=27160",
    "Circular 33/2023/TT-BTC, Arts. 10–12, 14–19 (import origin evidence)",
    "Thông tư 33/2023/TT-BTC, Điều 10–12, 14–19 (chứng từ xuất xứ nhập khẩu)",
  ),
  proofAmendment: l(
    "https://vanban.chinhphu.vn/?docid=219277&pageid=27160",
    "Circular 124/2026/TT-BTC, Art. 1 (supplements Art. 15 of Circular 33)",
    "Thông tư 124/2026/TT-BTC, Điều 1 (bổ sung Điều 15 Thông tư 33)",
  ),
  rcep: l(
    "https://vanban.chinhphu.vn/?docid=205405&pageid=27160",
    "Circular 05/2022/TT-BCT, Arts. 5, 7–10 and 18, Annex I (RCEP, read as amended)",
    "Thông tư 05/2022/TT-BCT, Điều 5, 7–10 và 18, Phụ lục I (RCEP, đọc cùng sửa đổi)",
  ),
  rcepAmendment: l(
    "https://vanban.chinhphu.vn/?docid=206947&pageid=27160",
    "Circular 32/2022/TT-BCT (amends the RCEP rules of origin circular)",
    "Thông tư 32/2022/TT-BCT (sửa Thông tư về quy tắc xuất xứ RCEP)",
  ),
  rate: l(
    "https://vanban.chinhphu.vn/?docid=207257&pageid=27160",
    "Decree 129/2022/NĐ-CP, Art. 4 and annexes (Vietnam's RCEP tariff, read as amended)",
    "Nghị định 129/2022/NĐ-CP, Điều 4 và các phụ lục (biểu thuế RCEP của Việt Nam, đọc cùng sửa đổi)",
  ),
  rateAmendment: l(
    "https://vanban.chinhphu.vn/?docid=209076&pageid=27160",
    "Decree 84/2023/NĐ-CP (RCEP tariff amendments)",
    "Nghị định 84/2023/NĐ-CP (sửa biểu thuế RCEP)",
  ),
  implementing: l(
    "https://congbao.chinhphu.vn/tai-ve-van-ban-so-134-2016-nd-cp-21147-15622?format=pdf",
    "Decree 134/2016/NĐ-CP, Arts. 10, 12, 13, 34 and 36; read with subsequent amendments",
    "Nghị định 134/2016/NĐ-CP, Điều 10, 12, 13, 34 và 36; đọc cùng văn bản sửa đổi",
  ),
  reexport: l(
    "https://congbao.chinhphu.vn/tai-ve-van-ban-so-18-2021-nd-cp-33438-35207?format=pdf#page=40",
    "Decree 18/2021/NĐ-CP, Art. 1(17), amending the re-export rule",
    "Nghị định 18/2021/NĐ-CP, khoản 17 Điều 1, sửa quy định về tái xuất",
  ),
  change: l(
    "https://vanban.chinhphu.vn/?docid=214375&pageid=27160",
    "Decree 167/2025/NĐ-CP, Art. 1(12), amending Art. 25 of Decree 08/2015 (new declaration)",
    "Nghị định 167/2025/NĐ-CP, khoản 12 Điều 1, sửa Điều 25 Nghị định 08/2015 (tờ khai mới)",
  ),
  filing: l(
    taxSources.customsFiling.url,
    "Circular 86/2026/TT-BTC, Arts. 7–8 (overpayment), 11–12 (refund and post-refund checks), 29 (use of specified duty-exempt goods)",
    "Thông tư 86/2026/TT-BTC, Điều 7–8 (nộp thừa), 11–12 (hoàn và kiểm tra sau hoàn), 29 (sử dụng hàng miễn thuế thuộc phạm vi điều này)",
  ),
};
