import {
  independentPractice,
  readingSection,
  type Locale,
} from "../reading-structure";
import { p } from "../textbook-path/model";

export const packagingCase = {
  ebit: 120,
  depreciation: 20,
  normalizedTax: 24,
  actualTax: 24,
  interestPaid: 9,
  openingReceivables: 40,
  closingReceivables: 48,
  openingStock: 30,
  closingStock: 37,
  openingPayables: 22,
  closingPayables: 26,
  netEquipmentSpending: 52,
  debtReceived: 35,
  debtRepaid: 20,
  dividends: 45,
  buybacks: 14,
  shareProceeds: 0,
} as const;

export function financeFoundationsWorkshop(lang: Locale) {
  const t = (en: string, vi: string) => p(en, vi)[lang];
  const c = packagingCase;
  const data = [
    t(
      "| Annual accounting or cash item | Amount |",
      "| Khoản mục kế toán hoặc thu, chi cả năm | Số tiền |",
    ),
    "| --- | ---: |",
    [t("EBIT after depreciation", "EBIT sau khi đã trừ khấu hao"), c.ebit],
    [
      t("Depreciation included in EBIT", "Khấu hao đã tính vào EBIT"),
      c.depreciation,
    ],
    [
      t(
        "Assumed tax on EBIT, and actual cash tax (equal here)",
        "Thuế giả định trên EBIT và thuế thực nộp (bằng nhau trong bài)",
      ),
      c.normalizedTax,
    ],
    [
      t(
        "Interest paid and charged to profit",
        "Lãi vay đã trả và đã ghi chi phí",
      ),
      c.interestPaid,
    ],
    [
      t("Net cash spending on equipment", "Tiền chi ròng cho máy móc"),
      c.netEquipmentSpending,
    ],
    [
      t("Cash borrowed / principal repaid", "Tiền nhận từ vay / nợ gốc đã trả"),
      `${c.debtReceived} / ${c.debtRepaid}`,
    ],
    [
      t(
        "Cash dividends / share repurchases / cash from new shares",
        "Cổ tức tiền mặt / mua lại cổ phần / tiền thu phát hành",
      ),
      `${c.dividends} / ${c.buybacks} / ${c.shareProceeds}`,
    ],
  ]
    .map((row) => (Array.isArray(row) ? `| ${row[0]} | ${row[1]} |` : row))
    .join("\n");
  const working = [
    t(
      "| Operating account | Opening | Closing |",
      "| Khoản mục hoạt động | Đầu năm | Cuối năm |",
    ),
    "| --- | ---: | ---: |",
    `| ${t("Trade receivables", "Phải thu khách hàng")} | ${c.openingReceivables} | ${c.closingReceivables} |`,
    `| ${t("Inventory", "Hàng tồn kho")} | ${c.openingStock} | ${c.closingStock} |`,
    `| ${t("Trade payables", "Phải trả nhà cung cấp")} | ${c.openingPayables} | ${c.closingPayables} |`,
  ].join("\n");
  return [
    readingSection(
      p(
        "The packaging supplier's annual review",
        "Rà soát số liệu năm của doanh nghiệp bao bì",
      ),
      [
        t(
          "You are reviewing a fictional manufacturer. All amounts are in **millions of VND**. There are no noncash investing or financing items, and no other operating accounts change. For the valuation schedule, apply a flat hypothetical tax of 20% to EBIT; it happens to equal taxes actually paid. For the accounting statement in this case, cash interest paid appears under operating activities. No real tax rate or reporting policy is implied.",
          "Bạn đang rà soát số liệu của một doanh nghiệp sản xuất giả định. Đơn vị: **triệu đồng**. Không có nghiệp vụ đầu tư hay tài chính không dùng tiền; các tài khoản hoạt động khác không đổi. Trong bảng định giá, giả định thuế suất 20% tính trên EBIT; kết quả tình cờ bằng thuế đã nộp. Trên báo cáo lưu chuyển tiền tệ của bài, lãi vay đã trả được xếp vào hoạt động kinh doanh. Đây không phải hướng dẫn áp dụng thuế suất hay chính sách báo cáo thực tế.",
        ),
        data,
        working,
      ].join("\n\n"),
      lang,
    ),
    readingSection(
      p(
        "Reconcile profit, operating cash and free cash",
        "Đối chiếu lợi nhuận, dòng tiền kinh doanh và dòng tiền tự do",
      ),
      t(
        "1. Compute after-tax operating profit before financing, net income, and the cash investment in operating working capital. Explain why an increase in supplier payables offsets part of that investment.\n2. Derive free cash flow available to debt and equity investors. Separately calculate the operating cash reported on the accounting statement and explain why subtracting equipment spending from that line does not match your first result.\n3. Reconcile net cash paid to lenders and shareholders, and show the change in reported cash. Could the board conclude that increasing dividends creates additional operating cash?\n4. Keep revenue and all other items fixed. If closing receivables are 6 higher than reported, how do net income, firm free cash and closing cash change? Hold payouts and funding fixed.",
        "1. Tính lợi nhuận hoạt động sau thuế trước tài trợ, lợi nhuận sau thuế và số tiền đầu tư thêm vào vốn lưu động hoạt động. Giải thích vì sao phải trả nhà cung cấp tăng bù được một phần tiền bỏ vào vốn lưu động.\n2. Tính dòng tiền tự do dành cho cả bên cho vay và cổ đông. Tính riêng dòng tiền kinh doanh trên báo cáo lưu chuyển tiền tệ. Vì sao lấy dòng tiền kinh doanh trên báo cáo trừ tiền chi cho máy móc không ra kết quả thứ nhất?\n3. Tính tiền chi ròng cho bên cho vay và cổ đông, rồi đối chiếu mức thay đổi của Tiền. Tăng cổ tức có tạo thêm tiền từ kinh doanh không?\n4. Giữ nguyên doanh thu và các khoản khác. Nếu phải thu cuối năm cao hơn số đã báo 6, lợi nhuận sau thuế, dòng tiền tự do và tiền cuối năm thay đổi thế nào? Giữ nguyên các quyết định chi trả và tài trợ.",
      ),
      lang,
    ),
    "::reading-answer",
    t(
      "**Operations and reinvestment.** After-tax operating profit = 120 − 24 = **96**. Net income = 120 − 9 − 24 = **87**. Operating working capital starts at 40 + 30 − 22 = 48 and closes at 48 + 37 − 26 = 59. The **11** increase uses cash; increased payables of 4 partly fund the 15 increase in receivables and stock.\n\n**Firm cash.** FCFF = 96 + 20 − 52 − 11 = **53**. Cash from operations on the accounting statement is 87 + 20 − 11 = **96**. Subtracting the equipment spend gives 44, which is after paying interest. Here cash tax equals the hypothetical operating tax, so adding back the interest of 9 bridges 44 to 53. In another case, an operating-tax adjustment could also be needed.\n\n**Where the cash went.** Net cash paid to lenders = 9 + 20 − 35 = **−6**; a negative payout means lenders supplied cash net. Equity investors receive 45 + 14 − 0 = **59**. Net paid to both = 53. On the accounting statement, financing cash is 35 − 20 − 45 − 14 = −44 because interest was already in operations. Net cash change = 96 − 52 − 44 = **0**. More dividends distribute more cash, not create it.\n\n**Delayed collections.** Net income stays 87 under the stated assumptions. The operating working-capital increase becomes 17; FCFF falls from 53 to **47**, and closing cash becomes **6 lower** with unchanged payouts and funding.",
      "**Kinh doanh và tái đầu tư.** Lợi nhuận hoạt động sau thuế = 120 − 24 = **96**. Lợi nhuận sau thuế = 120 − 9 − 24 = **87**. Vốn lưu động hoạt động đầu năm = 40 + 30 − 22 = 48; cuối năm = 48 + 37 − 26 = 59. Mức tăng **11** làm giảm tiền: phải thu và tồn kho tăng tổng cộng 15, nhưng phải trả tăng 4 nên doanh nghiệp chưa phải chi toàn bộ 15.\n\n**Tiền dành cho nhà đầu tư.** FCFF = 96 + 20 − 52 − 11 = **53**. Dòng tiền kinh doanh trên báo cáo = 87 + 20 − 11 = **96**. Trừ chi mua máy còn 44, nhưng số đó đã trừ tiền lãi vay. Vì thuế thực nộp bằng thuế trên EBIT theo giả định, cộng lại 9 lãi vay thì từ 44 ra 53. Trường hợp khác có thể phải điều chỉnh cả chênh lệch thuế.\n\n**Tiền đã đi đâu?** Tiền chi ròng cho bên cho vay = 9 + 20 − 35 = **−6**. Dấu âm nghĩa là bên cho vay cấp tiền ròng cho doanh nghiệp. Cổ đông nhận 45 + 14 − 0 = **59**; cộng với phần chi ròng cho bên cho vay ra 53. Trên báo cáo, dòng tiền tài chính = 35 − 20 − 45 − 14 = −44 vì lãi vay đã nằm trong kinh doanh. Tiền thay đổi 96 − 52 − 44 = **0**. Tăng cổ tức là phân phối thêm tiền, không tạo tiền mới.\n\n**Thu tiền chậm.** Lợi nhuận sau thuế vẫn là 87 theo giả định. Vốn lưu động hoạt động tăng 17 thay vì 11; FCFF từ 53 xuống **47**, tiền cuối năm **giảm 6** nếu giữ nguyên chi trả và tài trợ.",
    ),
    "::end-reading-answer",
    independentPractice(
      [
        p(
          "A distributor reports EBIT 75, depreciation included in EBIT of 12, and hypothetical tax on EBIT of 15. Net equipment spending is 30. Receivables rise 9, stock falls 4, and supplier payables rise 3. There are no other operating balances. Estimate free cash to the firm and explain whether operating working capital used or released cash. If stock rose by 4 instead, what changes? Use millions of VND.",
          "Một cơ sở phân phối có EBIT 75, đã trừ khấu hao 12, thuế giả định trên EBIT 15. Chi ròng cho thiết bị 30. Phải thu tăng 9, tồn kho giảm 4, phải trả nhà cung cấp tăng 3. Không có số dư hoạt động khác. Tính dòng tiền tự do của doanh nghiệp và giải thích vốn lưu động làm giảm hay tăng tiền. Nếu tồn kho tăng 4 thay vì giảm 4 thì kết quả đổi thế nào? Đơn vị: triệu đồng.",
        ),
        p(
          "Operating working capital rises by **2**: 9 − 4 − 3. It uses 2 of cash. FCFF = 75 − 15 + 12 − 30 − 2 = **40**. If stock rises 4 instead, the increase in working capital becomes 10 (9 + 4 − 3), and FCFF drops by 8 to **32**.",
          "Vốn lưu động hoạt động tăng **2**: 9 − 4 − 3, làm giảm Tiền 2. FCFF = 75 − 15 + 12 − 30 − 2 = **40**. Nếu tồn kho tăng 4 thay vì giảm 4, vốn lưu động tăng 10 (9 + 4 − 3); FCFF giảm 8 còn **32**.",
        ),
      ],
      lang,
    ),
  ].join("\n\n");
}
