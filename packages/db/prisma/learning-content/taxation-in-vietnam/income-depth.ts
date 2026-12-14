import { examLaw as law, sourceLink as link } from "./exam-sources";
import { panels, topic } from "./lesson";
import { p, taxSources as s } from "./sources";
import { paragraphs as ps } from "./vat-rules";

const cit = link(
  s.cit.url,
  "113/VBHN-VPQH, Arts. 2–4, 7, 9–10 and 16",
  "113/VBHN-VPQH, Điều 2–4, 7, 9–10 và 16",
);
const pit = link(
  s.pit.url,
  "112/VBHN-VPQH, Arts. 2–5, 8–10, 12, 14 and 21",
  "112/VBHN-VPQH, Điều 2–5, 8–10, 12, 14 và 21",
);

export const citTopics = [
  topic(
    "cit-taxpayers-exempt-income-and-rates",
    p(
      "CIT scope: taxpayers, exempt income and rate thresholds",
      "Phạm vi thuế TNDN: người nộp, thu nhập miễn và ngưỡng thuế suất",
    ),
    ps(
      p(
        "Corporate income tax is a direct tax on the income of entities covered by law, not a levy on all receipts. Under Articles 2–3, a Vietnamese enterprise generally has to identify income from both domestic and foreign sources. A foreign enterprise's liability depends on its Vietnamese income, permanent establishment and the connection of the income with that establishment. Do not apply a standard resident-enterprise calculation to every cross-border payment. Verify source, legal status, treaties where relevant and any tax already paid abroad separately.",
        "Thuế thu nhập doanh nghiệp là thuế trực thu đánh vào thu nhập của các tổ chức thuộc phạm vi luật, không đánh trên mọi khoản tiền nhận được. Theo Điều 2–3, doanh nghiệp Việt Nam thông thường phải xác định thu nhập trong và ngoài nước. Nghĩa vụ của doanh nghiệp nước ngoài phụ thuộc vào nguồn thu nhập tại Việt Nam, việc có cơ sở thường trú hay không và mối liên hệ của thu nhập với cơ sở đó. Không áp công thức của doanh nghiệp Việt Nam cho mọi khoản thanh toán xuyên biên giới. Cần kiểm tra riêng nguồn thu nhập, tư cách pháp lý, hiệp định nếu liên quan và thuế đã nộp ở nước ngoài.",
      ),
      p(
        "Article 4 lists income exemptions, including qualifying domestic distributed profit after the distributing business has paid CIT. This is different from excluding a financing receipt that is not business income, a permitted expense, and a rate reduction. Article 10 generally uses 20%. For covered enterprises, the revenue bands in the law offer 15% at no more than 3 billion VND, and 17% above 3 up to 50 billion, subject to eligibility (including restrictions on relationships and specific income). Use prior-period revenue under the applicable rule, then check Decree 141 for the separate small-revenue exemption and its own conditions; the bands are not marginal slabs on current profit.",
        "Điều 4 liệt kê các khoản thu nhập được miễn, trong đó có phần lợi nhuận chia từ hoạt động trong nước đủ điều kiện sau khi bên chia đã nộp TNDN. Miễn một khoản thu nhập khác với loại một khoản nhận vốn vốn dĩ không phải doanh thu, khác với chi phí được trừ và cũng khác giảm thuế suất. Mức phổ thông tại Điều 10 là 20%. Với doanh nghiệp đủ điều kiện, mức 15% áp dụng khi doanh thu không quá 3 tỷ đồng, mức 17% khi trên 3 đến 50 tỷ, có giới hạn về quan hệ giữa các doanh nghiệp và loại thu nhập. Xác định doanh thu kỳ trước theo quy định, rồi kiểm tra thêm ngưỡng và điều kiện miễn riêng cho doanh nghiệp doanh thu nhỏ tại Nghị định 141. Đây không phải biểu lũy tiến trên từng bậc lợi nhuận năm nay.",
      ),
      cit,
      link(
        s.smallBusiness.url,
        "Decree 141/2026/NĐ-CP, Art. 2 (CIT exemption conditions and revenue test)",
        "Nghị định 141/2026/NĐ-CP, Điều 2 (điều kiện miễn TNDN và căn cứ doanh thu)",
      ),
    ),
    ps(
      p(
        "Build a bridge: taxable revenue minus allowable expenses plus other taxable income gives income subject to tax before the applicable exemptions and losses. If starting with book profit, adjust only items still included there: subtract exempt income once, add disallowed expenses once and subtract eligible unused losses. Then multiply by the correct rate and track separately tax-payable relief and amounts prepaid. Singapore uses a 17% headline corporate rate but has partial and qualifying start-up exemptions. That 17% is not equivalent to Vietnam's revenue-banded 17%; compare the conditions and how much income is actually taxable, not just the two numbers.",
        "Lập bảng chuyển từ doanh thu tính thuế, trừ chi phí được trừ và cộng thu nhập chịu thuế khác để xác định thu nhập trước khi xem xét miễn và chuyển lỗ. Nếu xuất phát từ lợi nhuận kế toán, chỉ điều chỉnh khoản đang nằm trong con số đó: loại thu nhập miễn một lần, cộng lại chi không được trừ một lần và trừ số lỗ được chuyển chưa sử dụng. Sau đó nhân thuế suất phù hợp; theo dõi riêng giảm trên số thuế phải nộp và số đã tạm nộp. Singapore áp dụng mức danh nghĩa 17% nhưng có miễn một phần và chính sách riêng đủ điều kiện cho công ty mới. Mức đó không tương đương mức 17% theo ngưỡng doanh thu của Việt Nam; phải so điều kiện và phần thu nhập thực sự bị tính thuế.",
      ),
      link(
        "https://www.iras.gov.sg/quick-links/tax-rates/corporate-income-tax-rates",
        "IRAS, headline rate and exemption schemes by Year of Assessment",
        "IRAS, thuế suất danh nghĩa và các cơ chế miễn theo năm tính thuế",
      ),
    ),
    p(
      "An independent Vietnamese firm had relevant prior-year revenue of 25 billion VND and meets the 17% conditions. Current book profit of 980 million includes exempt domestic distributed profit of 100 million and a booked administrative fine of 20 million. No loss offsets, tax-payable relief or other adjustments apply. The taxable amount is 980 − 100 + 20 = 900 million, and CIT is 153 million.",
      "Một doanh nghiệp Việt Nam độc lập có doanh thu kỳ trước dùng để xác định thuế suất là 25 tỷ đồng và đủ điều kiện áp mức 17%. Lợi nhuận kế toán kỳ này 980 triệu gồm 100 triệu lợi nhuận được chia trong nước đủ điều kiện miễn; trong chi phí đã có 20 triệu tiền phạt hành chính. Không có chuyển lỗ, giảm số thuế phải nộp hay điều chỉnh khác. Thu nhập tính thuế là 980 − 100 + 20 = 900 triệu, thuế TNDN là 153 triệu.",
    ),
    p(
      "A qualifying independent firm has relevant prior-year revenue of 2.5 billion and verified current taxable income of 400 million VND. It is not eligible for an exemption, tax-payable reduction or incentive. Calculate tax and explain why a 15% charge on revenue is wrong.",
      "Doanh nghiệp độc lập đủ điều kiện có doanh thu kỳ trước dùng để xét thuế suất là 2,5 tỷ và thu nhập tính thuế kỳ này đã xác minh là 400 triệu. Doanh nghiệp không được miễn, giảm số thuế phải nộp hoặc hưởng ưu đãi. Tính thuế và giải thích vì sao nhân 15% với doanh thu là sai.",
    ),
    p(
      "CIT is 400 × 15% = 60 million. Prior revenue selects the rate; taxable income is the base. No part of the 2.5 billion is automatically taxed as profit.",
      "TNDN là 400 × 15% = 60 triệu đồng. Doanh thu kỳ trước dùng để chọn thuế suất; căn cứ nhân thuế suất là thu nhập tính thuế. Không tự coi phần nào trong 2,5 tỷ là lợi nhuận.",
    ),
  ),
  topic(
    "cit-loss-ledger-and-separate-activities",
    p(
      "CIT loss carry-forward and activity-level reconciliation",
      "Chuyển lỗ TNDN và đối chiếu riêng theo hoạt động",
    ),
    ps(
      p(
        "A cash loss, a book loss and an eligible tax loss are three different things. Establish the tax result by year after legal adjustments; do not carry forward an accounting loss without that bridge. Article 16 generally allows losses to be deducted in subsequent years, within five continuous years beginning in the year after the loss arose. A year without taxable income still uses one of the five calendar positions. Article 16 also restricts certain mining-project or rights-transfer losses to taxable income of that activity; do not offset them against unrelated ordinary trading profit.",
        "Âm dòng tiền, lỗ kế toán và lỗ tính thuế đủ điều kiện là ba việc khác nhau. Xác định kết quả tính thuế của từng năm sau điều chỉnh; không đưa nguyên lỗ trên báo cáo kế toán vào bảng chuyển lỗ. Điều 16 cho phép trừ lỗ vào các năm sau, trong tối đa năm năm liên tục kể từ năm ngay sau năm phát sinh lỗ. Năm không có thu nhập chịu thuế vẫn nằm trong thời hạn đó. Điều 16 cũng giới hạn chuyển lỗ của một số hoạt động chuyển nhượng dự án hoặc quyền liên quan đến khoáng sản vào thu nhập chịu thuế của chính hoạt động đó; không bù trừ với lãi từ hoạt động thương mại thông thường.",
      ),
      cit,
    ),
    ps(
      panels(
        [
          p("Ledger column", "Cột cần theo dõi"),
          p("What it prevents", "Sai sót cần tránh"),
        ],
        [
          [
            p("Loss year and activity", "Năm phát sinh và loại hoạt động"),
            p(
              "Mixing pools and misdating loss",
              "Gộp các nhóm lỗ và ghi sai năm",
            ),
          ],
          [
            p(
              "Opening balance and last usable year",
              "Số lỗ đầu kỳ và năm cuối được chuyển",
            ),
            p(
              "Reusing previously absorbed losses or extending the window",
              "Dùng lại số đã trừ hoặc tự kéo dài thời hạn",
            ),
          ],
          [
            p(
              "Eligible profit offset, expired portion, closing balance",
              "Lỗ đã trừ vào thu nhập, lỗ hết hạn, số chuyển tiếp",
            ),
            p(
              "Claiming a deduction beyond profits or beyond time",
              "Trừ vượt thu nhập hoặc ngoài thời hạn",
            ),
          ],
        ],
      ),
      p(
        "Compare Singapore before carrying across a foreign model: IRAS applies a shareholding test for unused trade losses and offers conditional carry-back mechanisms. A loss ledger in Vietnam must use Vietnam's time window and activity restrictions, not assume those options or identical eligibility.",
        "Khi so với Singapore, IRAS dùng điều kiện về thay đổi cổ đông đối với lỗ kinh doanh chưa sử dụng và có cơ chế chuyển lỗ về kỳ trước nếu đáp ứng điều kiện. Bảng chuyển lỗ tại Việt Nam phải dùng thời hạn và giới hạn theo loại hoạt động của Việt Nam, không tự mang các lựa chọn hay điều kiện của Singapore sang.",
      ),
      link(
        "https://www.iras.gov.sg/taxes/corporate-income-tax/income-deductions-for-companies/unutilised-items-%28capital-allowances-trade-losses-donations%29",
        "IRAS, unutilised trade losses: shareholding test and carry-back",
        "IRAS, lỗ kinh doanh chưa sử dụng: điều kiện cổ đông và chuyển về kỳ trước",
      ),
    ),
    p(
      "An eligible 2022 tax loss of 300 million VND has 120 million unused entering 2026. Tax-adjusted income before losses is 80 million in 2026 and 70 million in 2027. Offset 80 in 2026 and the remaining 40 in 2027, the last year in the 2023–2027 window. The 2027 taxable base from this activity is 30 million.",
      "Khoản lỗ tính thuế đủ điều kiện năm 2022 là 300 triệu đồng; bước vào 2026 còn 120 triệu chưa dùng. Thu nhập sau điều chỉnh, trước chuyển lỗ là 80 triệu năm 2026 và 70 triệu năm 2027. Trừ 80 triệu năm 2026 và 40 triệu còn lại năm 2027, năm cuối của giai đoạn 2023–2027. Năm 2027 còn 30 triệu thu nhập tính thuế từ hoạt động này.",
    ),
    p(
      "A 2021 normal business tax loss has 90 million still unused at the start of 2026. In 2026, adjusted income before ordinary losses is 50 million and the ordinary rate is 20%. Assume the same business and no relief. Calculate 2026 tax and the amount still usable in 2027 from that loss.",
      "Khoản lỗ tính thuế của hoạt động kinh doanh thông thường phát sinh năm 2021 còn 90 triệu đầu năm 2026. Thu nhập sau điều chỉnh, trước chuyển lỗ năm 2026 là 50 triệu; mức thuế thông thường 20%. Giả sử cùng hoạt động, không ưu đãi. Tính thuế năm 2026 và phần lỗ đó còn được chuyển vào 2027.",
    ),
    p(
      "2026 is the fifth and last year. Offset 50 million, leaving zero taxable income and zero tax from this activity. The remaining 40 million expires; none is available in 2027.",
      "Năm 2026 là năm thứ năm và là năm cuối. Trừ 50 triệu nên thu nhập tính thuế và tiền thuế của hoạt động này bằng 0. Phần 40 triệu còn lại hết hạn; không còn số được chuyển sang năm 2027.",
    ),
  ),
] as const;

export const pitTopics = [
  topic(
    "pit-income-categories-and-exemptions",
    p(
      "PIT income categories, exemptions and withholding",
      "Nhóm thu nhập TNCN, miễn thuế và khấu trừ tại nguồn",
    ),
    ps(
      p(
        "Personal income tax is a direct tax on individuals. Residence determines which income is within scope; the legal category then determines the base, rate, deductions and tax period. Do not pool all cash receipts into wages. Salary, capital investment and transfer of real estate use different rules. A loan principal received is not wages; an amount that is income but exempt under Article 4 (e.g. qualifying interest from a credit institution or qualifying family property transfer) still needs the facts that establish the exemption. A tax reduction under Article 5 is not the same exemption.",
        "Thuế thu nhập cá nhân là thuế trực thu đối với cá nhân. Tình trạng cư trú cho biết phạm vi thu nhập phải xét; nhóm thu nhập theo luật quyết định căn cứ, thuế suất, giảm trừ và kỳ tính. Không gom mọi khoản nhận vào tiền lương. Lương, đầu tư vốn và chuyển nhượng bất động sản có quy tắc khác nhau. Tiền gốc đi vay không phải lương; khoản là thu nhập nhưng được miễn theo Điều 4 (ví dụ lãi tiền gửi đủ điều kiện tại tổ chức tín dụng hoặc chuyển nhượng bất động sản đủ điều kiện trong gia đình) vẫn cần dữ kiện để chứng minh được miễn. Giảm thuế theo Điều 5 là cơ chế khác.",
      ),
      pit,
    ),
    ps(
      panels(
        [
          p("Resident case", "Trường hợp cá nhân cư trú"),
          p("What the base uses", "Căn cứ tính"),
          p("Ordinary treatment", "Cách tính thông thường"),
        ],
        [
          [
            p("Salary", "Tiền lương"),
            p(
              "Taxable salary less applicable deductions",
              "Tiền lương chịu thuế sau giảm trừ đủ điều kiện",
            ),
            p("Marginal schedule by band", "Biểu lũy tiến từng phần"),
          ],
          [
            p("Cash dividend", "Cổ tức bằng tiền"),
            p(
              "Taxable investment income received",
              "Thu nhập đầu tư vốn chịu thuế đã nhận",
            ),
            p("5% under Art. 12", "5% theo Điều 12"),
          ],
          [
            p(
              "Ordinary real-estate transfer",
              "Chuyển nhượng bất động sản thông thường",
            ),
            p(
              "Statutory transfer price, subject to rules and exemptions",
              "Giá chuyển nhượng tính thuế theo quy định, xét trường hợp miễn",
            ),
            p("Generally 2% under Art. 14", "Thông thường 2% theo Điều 14"),
          ],
        ],
      ),
      p(
        "Record withholding only after computing each category's liability. It is a way of collecting tax, not a new type of income. For an employee, compare eligible amounts withheld with final liability when a finalization is required. For a transfer, check date, rate and any separate return. Keep the withholding record distinct from the receipt proving the exemption.",
        "Tính nghĩa vụ của từng nhóm rồi mới ghi nhận đã khấu trừ bao nhiêu. Khấu trừ tại nguồn là cách thu, không phải một loại thu nhập mới. Với người lao động, khi phải quyết toán, đối chiếu số đã khấu trừ đủ điều kiện với nghĩa vụ cuối kỳ. Với chuyển nhượng, kiểm tra thời điểm, thuế suất và hồ sơ kê khai riêng. Chứng từ khấu trừ không thay được hồ sơ chứng minh miễn.",
      ),
    ),
    p(
      "A resident receives a 24 million VND cash dividend and 9 million of bank deposit interest meeting the Article 4 exemption. On these two receipts PIT is 24 × 5% = 1.2 million. Neither the dividend nor the exempt deposit interest is added to marginal wage income.",
      "Cá nhân cư trú nhận cổ tức bằng tiền 24 triệu đồng và 9 triệu lãi tiền gửi ngân hàng đáp ứng điều kiện miễn tại Điều 4. TNCN trên hai khoản này là 24 × 5% = 1,2 triệu. Không cộng cổ tức hoặc lãi tiền gửi được miễn vào thu nhập từ lương tính theo biểu lũy tiến.",
    ),
    p(
      "A resident transfers property at a verified statutory base of 2.4 billion VND and receives 16 million of taxable cash dividends. No transfer exemption applies. Calculate each tax and explain what changes if the transfer is verified as exempt.",
      "Cá nhân cư trú chuyển nhượng bất động sản với giá tính thuế đã xác minh là 2,4 tỷ đồng, đồng thời nhận cổ tức bằng tiền chịu thuế 16 triệu. Chuyển nhượng không thuộc diện miễn. Tính từng khoản thuế và cho biết thay đổi gì nếu hồ sơ chứng minh việc chuyển nhượng được miễn.",
    ),
    p(
      "Property transfer: 48 million. Dividend: 0.8 million. If verified exempt, the transfer tax is zero; the dividend tax stays 0.8 million. Do not merge the events into one marginal-rate computation.",
      "Chuyển nhượng: 48 triệu đồng. Cổ tức: 0,8 triệu. Nếu chứng minh được miễn, số thuế của giao dịch chuyển nhượng bằng 0; thuế cổ tức vẫn là 0,8 triệu. Không gộp hai giao dịch rồi tính theo biểu lũy tiến.",
    ),
  ),
  topic(
    "pit-nonresident-and-country-comparison",
    p(
      "Cross-border employment: residence, source and comparison with Singapore",
      "Làm việc xuyên biên giới: cư trú, nguồn thu nhập và so sánh Singapore",
    ),
    ps(
      p(
        "Residence is neither nationality nor the location of a bank account. Apply Article 2 and the implementing rules to the relevant period and records, including presence and permanent accommodation where relevant. A resident is generally assessed on in-scope income from Vietnam and abroad; a nonresident is assessed on Vietnamese-source income. For Article 21 nonresident wages, the relevant base is pay for labour performed in Vietnam regardless of where payment is made, generally at 20% without the resident wage schedule or family deduction. If duties span countries, establish the attributable amount under the current implementation rule instead of assuming a split.",
        "Cư trú không đồng nghĩa với quốc tịch hay nơi mở tài khoản. Áp Điều 2 và văn bản hướng dẫn cho đúng kỳ, kiểm tra hồ sơ hiện diện và nơi ở thường xuyên nếu có liên quan. Người cư trú thông thường phải xét thu nhập thuộc phạm vi trong và ngoài Việt Nam; người không cư trú xét thu nhập phát sinh tại Việt Nam. Theo Điều 21, với lương của người không cư trú, căn cứ là tiền lương từ công việc thực hiện tại Việt Nam, không phân biệt nơi trả; thông thường áp 20%, không dùng biểu lũy tiến và giảm trừ gia cảnh của người cư trú. Nếu làm việc tại nhiều nước, xác định phần thu nhập tương ứng theo quy định hướng dẫn, không tự chia tỷ lệ.",
      ),
      pit,
      link(
        s.pitDecree.url,
        "Decree 253/2026/NĐ-CP, Art. 64 (nonresident wages and foreign workdays)",
        "Nghị định 253/2026/NĐ-CP, Điều 64 (lương người không cư trú, phân bổ theo thời gian làm việc)",
      ),
    ),
    ps(
      p(
        "Use this order: identify presence and accommodation; document duties and source; verify statutory allocation if needed; apply the domestic rule; then test whether a valid treaty changes that outcome and what documentation is required. Singapore also separates residents from nonresidents. For ordinary nonresident employment Singapore can use the higher of 15% or resident progressive rates, with exceptions and special rules for some roles. A Singapore residence or tax-rate outcome does not determine the Vietnamese outcome; test each country and treaty separately.",
        "Làm theo thứ tự: xác định thời gian hiện diện và nơi ở; ghi nhận công việc và nguồn; phân bổ theo luật nếu cần; tính theo luật trong nước; sau đó xét hiệp định có áp dụng và làm thay đổi kết quả không, cần giấy tờ gì. Singapore cũng phân biệt cư trú và không cư trú. Với lao động không cư trú thông thường, Singapore có thể tính theo mức cao hơn giữa 15% và biểu lũy tiến của người cư trú, có ngoại lệ và quy tắc riêng cho một số vai trò. Kết luận về cư trú hay mức thu tại Singapore không quyết định nghĩa vụ ở Việt Nam; phải kiểm tra từng nước và hiệp định.",
      ),
      link(
        "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates",
        "IRAS, income tax rates for resident and non-resident individuals",
        "IRAS, thuế suất với cá nhân cư trú và không cư trú",
      ),
    ),
    p(
      "A confirmed nonresident is paid from overseas for a 2026 project. VND 240 million is documented as taxable compensation for duties in Vietnam and no treaty relief applies. Vietnam PIT is 240 × 20% = 48 million, regardless of the foreign payroll account.",
      "Một cá nhân đã xác định không cư trú được trả lương từ nước ngoài cho dự án năm 2026. Hồ sơ chứng minh 240 triệu đồng là tiền lương chịu thuế của phần công việc tại Việt Nam, không có ưu đãi theo hiệp định. TNCN Việt Nam bằng 240 × 20% = 48 triệu, không phụ thuộc tài khoản trả lương ở nước ngoài.",
    ),
    p(
      "A confirmed nonresident receives 300 million VND, of which separate contracts and payroll records establish 180 million as taxable pay for Vietnam duties and the rest for duties performed elsewhere. In December 2026 no treaty relief applies. Calculate Vietnam PIT and identify what further evidence would be needed if source were disputed.",
      "Một cá nhân đã xác định không cư trú nhận 300 triệu đồng. Hợp đồng và bảng lương tách riêng xác định 180 triệu là lương chịu thuế cho công việc tại Việt Nam, phần còn lại cho công việc ở nơi khác. Tháng 12/2026 không được giảm theo hiệp định. Tính TNCN Việt Nam và nêu chứng từ bổ sung nếu có tranh luận về nguồn thu nhập.",
    ),
    p(
      "Vietnam PIT is 180 × 20% = 36 million. Check assignment records, travel/workday data and agreements mapping duties to pay. If attribution is not established, use the applicable statutory allocation and its documents; foreign payment alone is insufficient.",
      "TNCN Việt Nam là 180 × 20% = 36 triệu. Kiểm tra phân công, lịch đi lại hoặc ngày làm việc và thỏa thuận gắn nghĩa vụ công việc với tiền lương. Khi chưa tách được nguồn, áp đúng công thức phân bổ theo quy định và chuẩn bị chứng từ; trả tiền từ nước ngoài không đủ chứng minh.",
    ),
  ),
] as const;
