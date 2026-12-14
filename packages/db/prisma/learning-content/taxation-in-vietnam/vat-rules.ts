import { p, taxSources, type Text } from "./sources";

export const paragraphs = (...parts: Text[]): Text =>
  p(
    parts.map((part) => part[0]).join("\n\n"),
    parts.map((part) => part[1]).join("\n\n"),
  );

const cite = (url: string, en: string, vi: string) =>
  p(`[${en}](${url})`, `[${vi}](${url})`);
const law = taxSources.vatConsolidated.url;
const decree = taxSources.vatDecrees.url;
const relief = taxSources.vatReliefDecree.url;
const annex =
  "https://g7.cdnchinhphu.vn/api/download/stream?Url=tm-8mq6BhNw0NbrKRhTDAQWsKg3tuqaY0aWypnY78U6M2BY68Ekp0Gvvr483flbR86hLUxOCKtiLNGGqVJp2-pslLbo8_nE1oobS1BbWCbcD2t0t00r4SLsf3zdQgGD2EWO_Ll6sq34lwcCyfS4jWw~~&file_name=2025_895+%2B+896_174-2025-N%C4%90-CP.pdf";
const invoice = taxSources.invoice.url;
const circular = taxSources.invoiceCircular.url;

export const vatRule = {
  scope: cite(
    law,
    "114/VBHN-VPQH, Arts. 5 and 9(1)–(3)",
    "114/VBHN-VPQH, Điều 5 và các khoản 1–3 Điều 9",
  ),
  teaching: cite(
    law,
    "114/VBHN-VPQH, Art. 5(13)",
    "114/VBHN-VPQH, khoản 13 Điều 5",
  ),
  base: cite(
    law,
    "114/VBHN-VPQH, Arts. 6–7 and 11(1)(a)",
    "114/VBHN-VPQH, Điều 6–7 và điểm a khoản 1 Điều 11",
  ),
  credit: cite(law, "114/VBHN-VPQH, Arts. 10–12", "114/VBHN-VPQH, Điều 10–12"),
  mixed: cite(law, "114/VBHN-VPQH, Art. 9(4)", "114/VBHN-VPQH, khoản 4 Điều 9"),
  reliefDates: cite(
    taxSources.vatRelief.url,
    "Resolution 204/2025/QH15, Arts. 1–2",
    "Nghị quyết 204/2025/QH15, Điều 1–2",
  ),
  reliefScope: cite(
    relief,
    "Decree 174/2025/NĐ-CP, Art. 1(1)(a)–(c)",
    "Nghị định 174/2025/NĐ-CP, các điểm a–c khoản 1 Điều 1",
  ),
  annexes: cite(
    annex,
    "Decree 174, Annexes I and II",
    "Nghị định 174, Phụ lục I và II",
  ),
  steel: cite(
    `${annex}#page=24`,
    "Decree 174, Annex I, code 241006 (Gazette p. 25)",
    "Nghị định 174, Phụ lục I, mã 241006 (trang 25 Công báo)",
  ),
  reliefMethod: cite(
    relief,
    "Decree 174/2025/NĐ-CP, Art. 1(2)(a)–(b)",
    "Nghị định 174/2025/NĐ-CP, điểm a–b khoản 2 Điều 1",
  ),
  reliefInvoice: cite(
    relief,
    "Decree 174/2025/NĐ-CP, Art. 1(3)(a), (4)–(6); Annex III, Form 01",
    "Nghị định 174/2025/NĐ-CP, điểm a khoản 3, khoản 4–6 Điều 1; Mẫu 01 Phụ lục III",
  ),
  taxTime: cite(
    law,
    "114/VBHN-VPQH, Art. 8(1)(a)–(b)",
    "114/VBHN-VPQH, điểm a–b khoản 1 Điều 8",
  ),
  invoiceTime: cite(
    invoice,
    "Decree 254/2026/NĐ-CP, Art. 9(1)–(2)",
    "Nghị định 254/2026/NĐ-CP, khoản 1–2 Điều 9",
  ),
  invoiceFields: cite(
    invoice,
    "Decree 254/2026/NĐ-CP, Art. 10(1)(đ)",
    "Nghị định 254/2026/NĐ-CP, điểm đ khoản 1 Điều 10",
  ),
  notice: cite(
    circular,
    "Circular 91/2026/TT-BTC, Art. 10(1)(a); Annex III, Form 04/SS-HĐĐT",
    "Thông tư 91/2026/TT-BTC, điểm a khoản 1 Điều 10; Mẫu 04/SS-HĐĐT Phụ lục III",
  ),
  correction: cite(
    circular,
    "Circular 91/2026/TT-BTC, Art. 10(1)(b), b.1 and b.2",
    "Thông tư 91/2026/TT-BTC, điểm b khoản 1 Điều 10, các mục b.1 và b.2",
  ),
  input: cite(
    law,
    "114/VBHN-VPQH, Art. 14(1)(a)–(b), (2)(a)–(c)",
    "114/VBHN-VPQH, điểm a–b khoản 1 và điểm a–c khoản 2 Điều 14",
  ),
  allocation: cite(
    decree,
    "67/2026/VBHN-NĐ-BTC, Art. 23(2), incl. points (a), (c)",
    "67/2026/VBHN-NĐ-BTC, khoản 2 Điều 23, gồm điểm a và c",
  ),
  evidence: cite(
    decree,
    "67/2026/VBHN-NĐ-BTC, Art. 25 and Art. 26(1), (2)(h), (3)",
    "67/2026/VBHN-NĐ-BTC, Điều 25 và khoản 1, điểm h khoản 2, khoản 3 Điều 26",
  ),
  deferred: cite(
    decree,
    "67/2026/VBHN-NĐ-BTC, Art. 26(2)(g)",
    "67/2026/VBHN-NĐ-BTC, điểm g khoản 2 Điều 26",
  ),
  employee: cite(
    decree,
    "67/2026/VBHN-NĐ-BTC, Art. 26(2)(i)",
    "67/2026/VBHN-NĐ-BTC, điểm i khoản 2 Điều 26",
  ),
  refund: cite(
    law,
    "114/VBHN-VPQH, Art. 14(1)(đ) and Art. 15",
    "114/VBHN-VPQH, điểm đ khoản 1 Điều 14 và Điều 15",
  ),
};
