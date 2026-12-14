import { examLaw, sourceLink as link } from "./exam-sources";
import { panels, topic } from "./lesson";
import { p, taxSources as s } from "./sources";
import { paragraphs as ps } from "./vat-rules";

export const pitFigure = (id: string) =>
  p(`::reading-figure pit-lab-${id}`, `::reading-figure pit-lab-${id}`);
export const pitLabLaw = {
  residence: link(
    s.pit.url,
    "112/VBHN-VPQH, Arts. 2, 6, 8, 21 and 29(1)–(2)",
    "112/VBHN-VPQH, Điều 2, 6, 8, 21 và khoản 1–2 Điều 29",
  ),
  scope: link(
    s.pitDecree.url,
    "Decree 253/2026, Arts. 4–6, 64 and 66(1)(a)",
    "Nghị định 253/2026, Điều 4–6, Điều 64 và điểm a khoản 1 Điều 66",
  ),
  wages: link(
    s.pit.url,
    "112/VBHN-VPQH, Arts. 3(2), 4, 8–11",
    "112/VBHN-VPQH, khoản 2 Điều 3, Điều 4 và Điều 8–11",
  ),
  wageItems: link(
    s.pitDecree.url,
    "Decree 253/2026, Arts. 8, 26–27",
    "Nghị định 253/2026, Điều 8, 26–27",
  ),
  deductions: link(
    s.pitDecree.url,
    "Decree 253/2026, Arts. 46–49",
    "Nghị định 253/2026, Điều 46–49",
  ),
  dependant: link(
    s.pitCircular.url,
    "Circular 87/2026/TT-BTC, Arts. 3–4",
    "Thông tư 87/2026/TT-BTC, Điều 3–4",
  ),
  settlement: link(
    s.pitDecree.url,
    "Decree 253/2026, Arts. 50(1)–(2), 51 and 68(2)",
    "Nghị định 253/2026, khoản 1–2 Điều 50, Điều 51 và khoản 2 Điều 68",
  ),
  filing: link(
    s.filing.url,
    "Decree 252/2026, Art. 10(5), incl. (a) and (c)",
    "Nghị định 252/2026, khoản 5 Điều 10, gồm điểm a và c",
  ),
  investments: link(
    s.pit.url,
    "112/VBHN-VPQH, Arts. 3(3)–(5), 4(1)–(2), 4(6), 12–14",
    "112/VBHN-VPQH, khoản 3–5 Điều 3, khoản 1–2 và khoản 6 Điều 4, Điều 12–14",
  ),
  transactions: link(
    s.pitDecree.url,
    "Decree 253/2026, Arts. 18–19, 24(2), 52–57",
    "Nghị định 253/2026, Điều 18–19, khoản 2 Điều 24 và Điều 52–57",
  ),
  business: link(
    s.pit.url,
    "112/VBHN-VPQH, Art. 7(1)–(5) and Art. 29(2)",
    "112/VBHN-VPQH, khoản 1–5 Điều 7 và khoản 2 Điều 29",
  ),
  rental: link(
    "https://vanban.chinhphu.vn/?docid=217111&pageid=27160",
    "Decree 68/2026, Arts. 3–6 and 10 (as amended)",
    "Nghị định 68/2026, Điều 3–6 và Điều 10 (đã sửa đổi)",
  ),
  threshold: examLaw.rentalAmendment,
  relief: link(
    s.incomeReliefDecree.url,
    "Decree 398/2026, Art. 2(1)–(4): business PIT reduction",
    "Nghị định 398/2026, khoản 1–4 Điều 2: giảm thuế TNCN kinh doanh",
  ),
  future: link(
    "https://web.gdt.gov.vn/wps/wcm/connect/73474582-9846-46d3-9d96-0382ad44a241/Luat%2Bso%2B33%2B.%2BLuat%2Bsua%2Bdoi%2Bbs%2B3%2BLuat%2Bthue.pdf.pdf%2B%281%29.pdf?CACHEID=ROOTWORKSPACE73474582-9846-46d3-9d96-0382ad44a241&MOD=AJPERES",
    "Law 33/2026/QH16, Arts. 3(2) and 4(2): method election from the 2027 period",
    "Luật 33/2026/QH16, khoản 2 Điều 3 và khoản 2 Điều 4: lựa chọn phương pháp từ kỳ 2027",
  ),
};
const l = pitLabLaw;

export const pitLabTopics = [
  topic(
    "pit-residency-tax-period",
    p(
      "Tax residency, income source and the first tax period",
      "Cư trú thuế, nguồn thu nhập và kỳ tính thuế đầu tiên",
    ),
    ps(
      p(
        "**Residence determines what enters Vietnam's PIT analysis.** Under Article 2, a resident is generally within scope for income arising both in and outside Vietnam. A nonresident is within scope for Vietnam-source income. The bank account, currency and place of payment do not establish the source. For employment, ask where the work was physically performed; for mixed duties, document the allocation and apply Decree 253 Article 64 if the Vietnam share cannot be isolated. Treaty relief and foreign tax credit require their own facts and documentation; do not infer either merely from a foreign employer or a tax withheld abroad.",
        "**Tình trạng cư trú quyết định phạm vi thu nhập cần xét.** Theo Điều 2, cá nhân cư trú thường phải xét thu nhập phát sinh trong và ngoài Việt Nam; cá nhân không cư trú xét thu nhập phát sinh tại Việt Nam. Tài khoản nhận tiền, đồng tiền hay nơi trả tiền không xác định nguồn thu nhập. Với tiền lương, xem công việc thực hiện ở đâu. Nếu làm cả trong và ngoài nước, lưu căn cứ tách thu nhập; nếu không tách được phần tại Việt Nam thì xem Điều 64 Nghị định 253. Áp dụng hiệp định và khấu trừ thuế đã nộp ở nước ngoài cần hồ sơ riêng, không suy ra chỉ từ việc công ty ở nước ngoài hoặc đã bị giữ thuế ở đó.",
      ),
      p(
        "**Test presence and regular abode.** Presence of at least 183 days in a calendar year or the first rolling 12 months can establish residence. Arrival and departure each count; if they occur on the same day, count the day once. Another route considers a qualifying regular abode: a registered place of residence or qualifying rental arrangements for at least 183 days, including eligible employer rentals. Where a person has a regular abode but is in Vietnam for fewer than 183 days, check proof of residence elsewhere under Article 4(2) before concluding. Nationality and a single entry stamp are not substitutes for this work.",
        "**Xét số ngày có mặt và nơi ở thường xuyên.** Từ 183 ngày có mặt trong năm dương lịch hoặc trong 12 tháng liên tục đầu tiên có thể xác định là cá nhân cư trú. Tính cả ngày đến và ngày đi; đến và đi cùng ngày chỉ tính một lần. Căn cứ khác là nơi ở thường xuyên theo quy định: nơi đăng ký cư trú hoặc hợp đồng thuê nhà đủ thời hạn từ 183 ngày, kể cả trường hợp cơ quan thuê hộ đủ điều kiện. Nếu có nơi ở thường xuyên nhưng thực tế có mặt dưới 183 ngày, kiểm tra chứng cứ cư trú thuế ở nước khác theo khoản 2 Điều 4 trước khi kết luận. Không chỉ nhìn quốc tịch hoặc một dấu nhập cảnh.",
      ),
      l.residence,
      l.scope,
    ),
    ps(
      pitFigure("residence"),
      p(
        "**Then fix the tax period and method.** If the person is below 183 days in their first calendar year but meets the day count in the first 12 months from arrival, use that 12-month period for the first annual wage calculation under Article 66(1)(a), then check the calendar-year and overlap rules for the next year. Do not treat overlapping months as fresh untaxed earnings, or deduct all first-period tax from year two. For a confirmed nonresident, the domestic statutory wage rule is 20% of remuneration for work in Vietnam, without resident family deductions or the progressive schedule. Check a treaty separately if applicable.",
        "**Sau đó chốt kỳ tính thuế và cách tính.** Nếu năm dương lịch đầu tiên có mặt dưới 183 ngày nhưng đủ ngày trong 12 tháng liên tục kể từ ngày đến, dùng 12 tháng đó làm kỳ tính thuế lương đầu tiên theo điểm a khoản 1 Điều 66. Sang năm thứ hai, kiểm tra kỳ năm dương lịch và cách loại phần trùng. Không coi các tháng trùng là thu nhập chưa từng tính thuế, cũng không trừ toàn bộ thuế kỳ đầu vào năm hai. Với cá nhân xác định không cư trú, luật trong nước tính 20% trên tiền lương cho công việc thực hiện tại Việt Nam, không giảm trừ gia cảnh hay dùng biểu lũy tiến của cá nhân cư trú. Nếu có hiệp định, xét riêng.",
      ),
    ),
    p(
      "A consultant has 96 days in Vietnam in both relevant windows, no regular abode in Vietnam and no applicable treaty relief in this case. Her employer pays all salary abroad, but VND 240 million is documented remuneration for work physically performed in Vietnam; 160 million is for work entirely abroad. Ordinary nonresident wage PIT is 240 × 20% = 48 million. The bank location does not turn the Vietnam work into foreign-source work.",
      "Chuyên gia có mặt tại Việt Nam 96 ngày trong cả hai khoảng thời gian cần xét, không có nơi ở thường xuyên tại Việt Nam và bài không có ưu đãi hiệp định. Công ty trả toàn bộ lương ở nước ngoài, nhưng hồ sơ tách được 240 triệu đồng cho công việc tại Việt Nam và 160 triệu cho công việc chỉ thực hiện ở nước ngoài. Thuế tiền lương của cá nhân không cư trú là 240 × 20% = 48 triệu. Nơi đặt tài khoản không đổi nguồn của phần lương tại Việt Nam.",
    ),
    p(
      "Minh first arrives on 1 August 2026 and has 130 unique presence days by 31 December, then 70 more through 31 July 2027. He has no regular abode triggering residency separately. What is his status and first annual wage tax period? For a separate worker with 120 days in each relevant test, no regular abode and no treaty relief, assume wages of 225 million VND for Vietnam work and 90 for work abroad, both paid overseas. Classify the receipts and calculate the Vietnam wage PIT.",
      "Minh đến Việt Nam lần đầu ngày 01/08/2026, có mặt 130 ngày không trùng đến 31/12 và thêm 70 ngày đến 31/07/2027. Minh không có nơi ở thường xuyên làm phát sinh căn cứ cư trú riêng. Xác định tình trạng cư trú và kỳ tính thuế lương năm đầu của Minh. Một người khác chỉ có mặt 120 ngày theo mỗi cách kiểm tra, không có nơi ở thường xuyên và không áp dụng ưu đãi hiệp định; lương 225 triệu đồng cho công việc tại Việt Nam và 90 triệu cho công việc ở nước ngoài, cả hai trả ở nước ngoài. Phân loại các khoản và tính thuế lương tại Việt Nam.",
    ),
    p(
      "Minh has 130 days in calendar 2026 but 200 in the first 12 months, so he is resident for the first annual period of 1 August 2026 to 31 July 2027. Review the next calendar-year overlap separately. The second worker is nonresident. Only 225 enters Vietnam's wage base in this case; tax is 45 million. There is no resident deduction or progressive bracket for that worker.",
      "Minh có 130 ngày trong năm 2026 nhưng đủ 200 ngày trong 12 tháng đầu, nên là cá nhân cư trú với kỳ tính thuế năm đầu từ 01/08/2026 đến 31/07/2027. Kiểm tra riêng phần trùng với kỳ theo năm dương lịch tiếp theo. Người thứ hai không cư trú. Chỉ 225 triệu vào căn cứ tính thuế lương tại Việt Nam trong bài, thuế là 45 triệu. Không áp giảm trừ của cá nhân cư trú hay biểu lũy tiến cho người này.",
    ),
  ),
  topic(
    "pit-payroll-deduction-ledger",
    p(
      "Resident wage PIT: Build the annual base before using the bands",
      "Thuế lương của cá nhân cư trú: lập thu nhập tính thuế trước khi dùng biểu lũy tiến",
    ),
    ps(
      p(
        "**Separate exclusions, deductions and payments.** Start from salaries, bonuses and taxable benefits from employment, then identify excluded or exempt items. For example, qualifying night-work and overtime pay under Article 26 depends on the labour-law conditions and payroll or time records; excess not covered by the law is taxable. A qualifying statutory pension is exempt, not a wage deduction. Next subtract eligible compulsory insurance and deductions. The annual personal allowance in the ordinary full-year case is VND 186 million (15.5 million monthly); each eligible dependant gives 6.2 million per qualifying month. Count actual months; a dependant cannot be claimed by two taxpayers in the same tax year.",
        "**Tách khoản miễn, giảm trừ và tiền thuế đã nộp.** Bắt đầu từ lương, thưởng và lợi ích chịu thuế, rồi xác định khoản không tính vào thu nhập hoặc được miễn. Chẳng hạn, xét miễn lương làm đêm, làm thêm theo Điều 26 dựa vào điều kiện của pháp luật lao động và hồ sơ lương hoặc chấm công; phần vượt quy định vẫn chịu thuế. Lương hưu theo chế độ đủ điều kiện được miễn, không phải khoản giảm trừ vào lương. Tiếp đó trừ bảo hiểm bắt buộc và các khoản giảm trừ đủ điều kiện. Trường hợp thông thường đủ năm, giảm trừ bản thân là 186 triệu đồng (15,5 triệu/tháng); mỗi người phụ thuộc đủ điều kiện được giảm 6,2 triệu cho từng tháng. Đếm đúng số tháng; không để hai người cùng tính giảm trừ cho một người phụ thuộc trong cùng năm tính thuế.",
      ),
      p(
        "For dependant groups subject to an income test, Circular 87 Article 3 sets a monthly average across all sources of no more than 3 million VND for the year; that is an eligibility test, not the amount deductible. Also check relationship, age or work-capacity criteria where required. Under Article 48(2), register and submit the supporting records before 31 December of the tax year. When the conditions were met and filed on time but not counted in payroll, the finalization can reflect the eligible months from the start of the support obligation.",
        "Với nhóm người phụ thuộc phải xét thu nhập, Điều 3 Thông tư 87 quy định thu nhập bình quân tháng trong năm từ tất cả nguồn không quá 3 triệu đồng. Đây là điều kiện, không phải số được giảm trừ. Còn phải xét quan hệ, độ tuổi hoặc khả năng lao động tùy nhóm. Theo khoản 2 Điều 48, đăng ký và nộp hồ sơ chứng minh trước ngày 31/12 của năm tính thuế. Khi đã đáp ứng điều kiện và nộp hồ sơ đúng hạn nhưng chưa giảm trừ qua bảng lương, lúc quyết toán có thể tính từ tháng phát sinh nghĩa vụ nuôi dưỡng.",
      ),
      l.wages,
      l.wageItems,
      l.deductions,
      l.dependant,
    ),
    ps(
      p(
        "**2026 year-end claims under Article 49.** Qualifying medical care at domestic facilities within the health-insurance service list is capped at a total of 23 million VND a year. Qualifying education and training at domestic institutions is capped separately at a total of 24 million. These cover eligible expenses of the taxpayer and dependants, not a separate cap per person. Keep the invoice and named supporting documents; medical claims also need the medical cost statement. Exclude costs paid by insurance, employers or another source. These reduce wage taxable income, not the calculated tax. Claiming Article 49 deductions requires personal finalization under Art. 51(3).",
        "**Giảm trừ khi quyết toán năm 2026 theo Điều 49.** Chi khám, chữa bệnh đủ điều kiện tại cơ sở trong nước, thuộc danh mục do BHYT chi trả, được giảm trừ tổng tối đa 23 triệu đồng/năm. Chi giáo dục, đào tạo đủ điều kiện tại cơ sở trong nước có trần riêng là 24 triệu đồng/năm. Đây là mức tổng cho chi phí đủ điều kiện của người nộp thuế và người phụ thuộc, không phải mỗi người một trần. Lưu hóa đơn, chứng từ có thông tin người nộp thuế hoặc người phụ thuộc; với y tế cần thêm bảng kê chi phí khám, chữa bệnh. Loại phần bảo hiểm, đơn vị sử dụng lao động hoặc nguồn khác đã chi trả. Các khoản này làm giảm thu nhập tính thuế lương, không trừ trực tiếp vào tiền thuế. Muốn yêu cầu giảm trừ theo Điều 49 thì phải tự quyết toán theo khoản 3 Điều 51.",
      ),
      pitFigure("bands"),
      p(
        "Apply 5%, 10%, 20%, 30% and 35% to the portions inside their own brackets, not the entire base at the highest rate reached. Use annual bands for a calendar-year finalization and monthly bands only for monthly calculations. Subtract withholding after computing the liability. Resident wages use these rules for tax year 2026; do not split that annual calculation at the general 1 July effective date.",
        "Áp 5%, 10%, 20%, 30% và 35% cho phần thu nhập nằm trong từng bậc, không nhân toàn bộ với mức cao nhất đã chạm. Dùng ngưỡng năm để quyết toán năm dương lịch, ngưỡng tháng để tính theo tháng. Đối chiếu số đã khấu trừ sau khi tính nghĩa vụ. Tiền lương của cá nhân cư trú dùng quy định này cho kỳ 2026, không chia phép quyết toán năm tại ngày hiệu lực chung 01/07.",
      ),
      l.settlement,
      l.residence,
    ),
    p(
      "A resident who has 390 million VND of annual taxable wages after all deductions owes 6 million on the first 120, 24 million on the next 240 and 6 million on the final 30. The tax is 36 million. The last slice is in the 20% band, but the effective rate on this base is only 36/390, about 9.23%.",
      "Cá nhân cư trú còn 390 triệu đồng thu nhập tính thuế năm sau giảm trừ. Thuế là 6 triệu cho 120 đầu tiên, 24 triệu cho 240 tiếp theo và 6 triệu cho 30 cuối. Tổng 36 triệu. Phần cuối chịu 20%, nhưng tỷ lệ thuế thực tế trên thu nhập tính thuế chỉ là 36/390, khoảng 9,23%.",
    ),
    p(
      "A year-round resident of Đà Nẵng received 680 million VND in taxable wages and benefits before deductions. Separately documented overtime pay that qualifies for exemption under Article 26 is not included in the 680. Eligible compulsory insurance is 32; one dependant qualifies for eight months and was registered on time. At a domestic clinic, eligible bills total 29, of which insurance paid 4. Eligible domestic tuition of 28 was paid entirely by the taxpayer. All documents are complete. Payroll withheld 45. Find the annual base, liability, overpayment or unpaid balance, and filing route if the taxpayer claims both expenses.",
      "Cá nhân cư trú đủ năm ở Đà Nẵng nhận 680 triệu đồng lương và lợi ích chịu thuế trước giảm trừ. Khoản lương làm thêm đủ điều kiện miễn theo Điều 26 có hồ sơ riêng và chưa tính vào 680. Bảo hiểm bắt buộc đủ điều kiện là 32; một người phụ thuộc đủ điều kiện tám tháng, đã đăng ký đúng hạn. Chi phí khám chữa bệnh thuộc danh mục tại cơ sở trong nước là 29, trong đó bảo hiểm đã trả 4. Học phí trong nước đủ điều kiện là 28, cá nhân tự trả toàn bộ. Hồ sơ đầy đủ. Đã khấu trừ thuế lương 45. Tính thu nhập tính thuế, nghĩa vụ, số nộp thừa hoặc còn nộp và cách quyết toán nếu yêu cầu giảm trừ cả hai khoản chi.",
    ),
    p(
      "Do not subtract the exempt overtime pay again. Dependant allowance is 8 × 6.2 = 49.6. Own eligible medical spend is 25 but limited to 23; tuition is limited to 24. The base is 680 − 32 − 186 − 49.6 − 23 − 24 = 365.4. Tax is 6 + 24 + 5.4 × 20% = 31.08 million. With 45 withheld, the overpayment is 13.92 million. The taxpayer files directly to claim the Article 49 deductions and seeks a refund or offset if appropriate.",
      "Không trừ lại tiền làm thêm đã loại. Giảm trừ người phụ thuộc là 8 × 6,2 = 49,6. Tiền y tế tự chi đủ điều kiện là 25, bị giới hạn ở 23; học phí chỉ tính 24. Thu nhập tính thuế là 680 − 32 − 186 − 49,6 − 23 − 24 = 365,4. Thuế là 6 + 24 + 5,4 × 20% = 31,08 triệu. Đã khấu trừ 45 nên nộp thừa 13,92 triệu. Cá nhân tự quyết toán để yêu cầu giảm trừ theo Điều 49 và đề nghị hoàn hoặc bù trừ nếu phù hợp.",
    ),
  ),
  topic(
    "pit-withholding-and-filing",
    p(
      "Payroll withholding, filing authority and the annual true-up",
      "Khấu trừ tiền lương, ủy quyền và đối chiếu khi quyết toán",
    ),
    ps(
      p(
        "**Withholding is not a final tax rate.** Ordinary resident payroll under a contract of at least three months uses monthly taxable income and the progressive table. For resident remuneration with no contract or a contract under three months, the ordinary rule under Article 50(2) is to withhold 10% on each payment of at least VND 5 million. The threshold is per payment, not a monthly or annual minimum. Below it, the payer may withhold at the person's request; a valid commitment to defer withholding has separate eligibility. A zero-withholding payment can still be wage income at finalization. A nonresident's remuneration must be assessed under the nonresident rules, not the resident short-contract rule.",
        "**Khấu trừ tại nguồn không phải thuế suất quyết toán.** Tiền lương thông thường của cá nhân cư trú ký hợp đồng từ ba tháng áp biểu lũy tiến trên thu nhập tính thuế tháng. Nếu không ký hoặc hợp đồng dưới ba tháng, khoản 2 Điều 50 quy định thông thường khấu trừ 10% khi chi từ 5 triệu đồng mỗi lần. Ngưỡng xét theo lần trả, không theo tháng hay năm. Dưới ngưỡng, bên trả có thể khấu trừ theo yêu cầu; trường hợp làm cam kết để tạm chưa khấu trừ phải đáp ứng điều kiện riêng. Khoản không bị khấu trừ vẫn có thể là thu nhập từ tiền lương khi quyết toán. Thu nhập của cá nhân không cư trú theo quy định riêng, không dùng quy tắc hợp đồng ngắn của cá nhân cư trú.",
      ),
      p(
        "**Choose who finalizes.** Article 51 allows authorization in the ordinary one-employer case with a contract of at least three months and the employee still working there at settlement. It can also cover a qualifying worker whose separate occasional remuneration averages no more than 15 million VND per month over the year, has been withheld at 10% as required, and is left outside the settlement. Do not use that exception for wages from a second ordinary long-term employer. Where the taxpayer claims Article 49 deductions or the specified hardship reduction, the taxpayer must file directly. If more tax has already been paid and there is no request to refund or offset it, check the no-finalization exception.",
        "**Xác định ai quyết toán.** Điều 51 cho phép ủy quyền trong trường hợp thông thường có một nơi trả lương theo hợp đồng từ ba tháng, vẫn làm việc tại đó lúc quyết toán. Có thể ủy quyền cả khi có khoản vãng lai ở nơi khác bình quân tháng trong năm không quá 15 triệu đồng, đã khấu trừ 10% đúng quy định và không đưa phần đó vào quyết toán. Không áp ngoại lệ này cho lương thông thường từ hợp đồng dài hạn tại nơi thứ hai. Nếu yêu cầu giảm trừ theo Điều 49 hoặc giảm thuế do hoàn cảnh được quy định, cá nhân tự quyết toán. Khi đã nộp nhiều hơn số phải nộp mà không đề nghị hoàn hoặc bù trừ, kiểm tra trường hợp không phải quyết toán.",
      ),
      l.settlement,
      l.filing,
    ),
    ps(
      pitFigure("filing"),
      p(
        "Check withholding certificates and year-to-date totals against the payers, then reconcile included income to the withholding deducted from that same income. Do not subtract a credit for occasional pay left out of settlement. For ordinary calendar-year filings, the payer generally files by the end of the third month after year-end, and a directly filing wage earner by the end of the fourth; check holiday adjustments and any special first-period or departure rule.",
        "Đối chiếu chứng từ khấu trừ và số lũy kế với từng nơi trả. Chỉ trừ thuế đã giữ của khoản thu nhập được đưa vào quyết toán. Nếu không quyết toán phần vãng lai thì không lấy số đã khấu trừ của phần đó để trừ cho lương chính. Với kỳ năm dương lịch thông thường, hạn của đơn vị trả thu nhập là cuối tháng thứ ba sau kỳ, của cá nhân trực tiếp quyết toán lương là cuối tháng thứ tư; kiểm tra ngày nghỉ và quy định riêng cho kỳ đầu hoặc khi xuất cảnh.",
      ),
    ),
    p(
      "Two ordinary payments of VND 4.9m and 5m go to a resident on a short contract after 1 July 2026, with no request to withhold below the threshold and no valid commitment. Withhold zero and 0.5m respectively. If these amounts must be included in finalization, include 9.9m gross and credit 0.5m, not only the larger payment or the net cash received.",
      "Sau 01/07/2026, cá nhân cư trú có hợp đồng ngắn nhận hai khoản thông thường là 4,9 và 5 triệu. Cá nhân không yêu cầu khấu trừ dưới ngưỡng và không có cam kết hợp lệ. Khấu trừ lần lượt bằng 0 và 0,5 triệu. Nếu phải đưa các khoản này vào quyết toán, dùng tổng 9,9 triệu trước khấu trừ và đối chiếu 0,5 triệu đã giữ, không chỉ khai khoản lớn hơn hoặc tiền thực nhận.",
    ),
    p(
      "A resident with a main permanent employer still works there at settlement. The main salary base after annual deductions is 400 million VND and the employer withheld 34. From a separate short job she had six payments of 12 million each after July, all rightly withheld at 10%. No additional deductions or other complications. Compare the liability and settlement when (A) she qualifies to leave the side income outside and authorizes the main employer, and (B) she elects to include the side income and files directly. Use the annual wage schedule in both calculations.",
      "Cá nhân cư trú vẫn làm tại đơn vị chính theo hợp đồng dài hạn vào lúc quyết toán. Thu nhập tính thuế lương chính sau giảm trừ năm là 400 triệu đồng, đơn vị đã giữ 34 triệu. Việc ngắn hạn ở nơi khác trả sáu lần, mỗi lần 12 triệu sau tháng 7, đều khấu trừ đúng 10%. Không có giảm trừ hay yếu tố khác. So sánh nghĩa vụ và số còn nộp nếu (A) đủ điều kiện không quyết toán khoản vãng lai và ủy quyền nơi chính, hoặc (B) chọn đưa khoản vãng lai vào và tự quyết toán. Dùng biểu lũy tiến năm cho cả hai.",
    ),
    p(
      "Side gross is 72, or 6 million a month averaged over the year, with 7.2 withheld. A: the main base of 400 yields 30 + (400 − 360) × 20% = 38; the main settlement balance is 4. Leave the 7.2 outside this return with its income. B: combine to 472; annual tax is 30 + 112 × 20% = 52.4. Credit 34 + 7.2 = 41.2; 11.2 remains payable. The 10% collected at source does not become a separate final wage rate in B.",
      "Thu nhập vãng lai trước khấu trừ là 72, bình quân 6 triệu/tháng trong năm, đã giữ 7,2. A: lương chính tính trên 400, thuế 30 + (400 − 360) × 20% = 38; quyết toán phần chính còn nộp 4. Không đưa 7,2 vào tờ khai này vì thu nhập tương ứng cũng nằm ngoài. B: tổng thu nhập tính thuế 472, thuế năm 30 + 112 × 20% = 52,4. Trừ 34 + 7,2 = 41,2 đã giữ; còn nộp 11,2. Trường hợp B không coi 10% đã giữ là thuế suất quyết toán riêng.",
    ),
  ),
];
