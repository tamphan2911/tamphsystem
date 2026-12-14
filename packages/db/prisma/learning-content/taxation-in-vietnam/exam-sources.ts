import { p, taxSources } from "./sources";

export const sourceLink = (url: string, en: string, vi: string) =>
  p(`[${en}](${url})`, `[${vi}](${url})`);
const l = sourceLink;
export const examLaw = {
  tradeTerms: l(
    "https://library.iccwbo.org/clp/clp-incoterms-qa-2020.htm?AGENT=ICC_UK",
    "ICC Incoterms® 2020: A2/B2 delivery, A3/B3 risk, A4–A5 carriage and insurance, A7/B7 clearance, A9/B9 costs",
    "ICC Incoterms® 2020: A2/B2 giao hàng, A3/B3 rủi ro, A4–A5 vận tải và bảo hiểm, A7/B7 thông quan, A9/B9 chi phí",
  ),
  allTerms: l(
    "https://iccwbo.org/business-solutions/incoterms-rules/",
    "ICC reference: all 11 rules and the transport-mode groups",
    "ICC: 11 điều kiện và cách phân nhóm theo phương thức vận tải",
  ),
  value: l(
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/54-vbhn-vpqh.pdf#page=45",
    "Customs Law, 54/VBHN-VPQH, Art. 86(2)–(4)",
    "Luật Hải quan, 54/VBHN-VPQH, khoản 2–4 Điều 86",
  ),
  valueMethod: l(
    "https://congbao.chinhphu.vn/van-ban/thong-tu-so-60-2019-tt-btc-29658.htm",
    "Circular 39/2015/TT-BTC, Arts. 4–6 and 13–15; see amendments in Circular 60/2019/TT-BTC",
    "Thông tư 39/2015/TT-BTC, Điều 4–6 và 13–15; xem phần sửa đổi tại Thông tư 60/2019/TT-BTC",
  ),
  tariff: l(
    taxSources.customs.url,
    "96/VBHN-VPQH, Arts. 5–8, 16(7) and 19(1)(d)",
    "96/VBHN-VPQH, Điều 5–8, khoản 7 Điều 16 và điểm d khoản 1 Điều 19",
  ),
  dutyRefund: l(
    "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-18-2021-nd-cp-33438.htm",
    "Decree 134/2016/NĐ-CP, Arts. 12 and 36, as amended by Decree 18/2021/NĐ-CP",
    "Nghị định 134/2016/NĐ-CP, Điều 12 và 36, đã được sửa đổi bởi Nghị định 18/2021/NĐ-CP",
  ),
  property: l(
    "https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-05-vbhn-vpqh-42914/52138.htm",
    "05/VBHN-VPQH, non-agricultural land tax, Arts. 2, 4, 6–7 and 9–11",
    "05/VBHN-VPQH, thuế sử dụng đất phi nông nghiệp, Điều 2, 4, 6–7 và 9–11",
  ),
  registration: l(
    "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/8/33-vbhn-btc.pdf",
    "33/VBHN-BTC, registration fee, Arts. 3–4, 7–8 and 10",
    "33/VBHN-BTC, lệ phí trước bạ, Điều 3–4, 7–8 và 10",
  ),
  pit: l(
    taxSources.pit.url,
    "112/VBHN-VPQH, PIT Arts. 2–4, 7–10, 12 and 14",
    "112/VBHN-VPQH, Luật Thuế TNCN, Điều 2–4, 7–10, 12 và 14",
  ),
  rental: l(
    "https://vanban.chinhphu.vn/?docid=217111&pageid=27160",
    "Decree 68/2026/NĐ-CP, Arts. 3 and 4(4) (read with amendment)",
    "Nghị định 68/2026/NĐ-CP, Điều 3 và khoản 4 Điều 4 (đọc cùng văn bản sửa đổi)",
  ),
  rentalAmendment: l(
    taxSources.smallBusiness.url,
    "Decree 141/2026/NĐ-CP, Art. 1(1) and Art. 3",
    "Nghị định 141/2026/NĐ-CP, khoản 1 Điều 1 và Điều 3",
  ),
  sct: l(
    taxSources.excise.url,
    "111/VBHN-VPQH, SCT Arts. 2–3, 6, 8 and 9",
    "111/VBHN-VPQH, Luật Thuế TTĐB, Điều 2–3, 6, 8 và 9",
  ),
  sctDecree: l(
    taxSources.exciseDecree.url,
    "Decree 360/2025/NĐ-CP, Art. 4(1)(d) and Art. 8 (refunds and deductions)",
    "Nghị định 360/2025/NĐ-CP, điểm d khoản 1 Điều 4 và Điều 8 (hoàn và khấu trừ)",
  ),
  vat: l(
    taxSources.vatConsolidated.url,
    "114/VBHN-VPQH, VAT Arts. 7, 9, 11 and 14–15",
    "114/VBHN-VPQH, Luật Thuế GTGT, Điều 7, 9, 11 và 14–15",
  ),
  cit: l(
    taxSources.citDecree.url,
    "Decree 320/2025/NĐ-CP, Arts. 6–10 (incl. Art. 10(2), (8)–(10), (12), (16))",
    "Nghị định 320/2025/NĐ-CP, Điều 6–10 (xem thêm khoản 2, 8–10, 12, 16 Điều 10)",
  ),
  civil: l(
    "https://vanban.chinhphu.vn/?docid=183188&pageid=27160",
    "Civil Code No. 91/2015/QH13, Art. 468(1)",
    "Bộ luật Dân sự 91/2015/QH13, khoản 1 Điều 468",
  ),
};
