import { citFigure, citLabLaw as l } from "./cit-lab";
import { panels, topic } from "./lesson";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

export const citApplicationTopics = [
  topic(
    "cit-investment-incentive-timeline",
    p(
      "Investment incentives: Eligible income and two timelines",
      "Ưu đãi đầu tư: thu nhập đủ điều kiện và hai mốc tính thời hạn",
    ),
    ps(
      p(
        "**An incentive follows the qualifying income, not every receipt of the legal entity.** Start with the actual activity and location and establish whether it is a qualifying new investment project or an expansion. Keep the investment or registration records and evidence of what the project produces. An eligible new project producing software products can qualify under Articles 12–14; software resale or unrelated consulting does not automatically get that project's treatment. If a project qualifies on more than one legal basis, verify the applicable election and remaining term instead of adding up separate holidays. An eligible expansion may inherit remaining incentives or qualify for a distinct exemption and reduction without a new preferential rate, depending on its circumstances.",
        "**Ưu đãi gắn với thu nhập đủ điều kiện, không áp cho mọi khoản thu của doanh nghiệp.** Xác định hoạt động thực tế, địa bàn và dự án là đầu tư mới hay mở rộng, có thuộc diện ưu đãi hay không. Lưu hồ sơ đầu tư hoặc đăng ký và căn cứ về sản phẩm của dự án. Dự án mới sản xuất sản phẩm phần mềm đủ điều kiện có thể hưởng theo Điều 12–14; bán lại phần mềm hoặc tư vấn không thuộc dự án không tự động được hưởng theo dự án. Nếu cùng khoản thu nhập đáp ứng nhiều diện, kiểm tra quyền lựa chọn và thời gian còn lại, không cộng dồn các kỳ miễn. Đầu tư mở rộng đủ điều kiện có thể được hưởng tiếp ưu đãi còn lại hoặc hưởng miễn, giảm riêng mà không có thuế suất ưu đãi mới, tùy trường hợp.",
      ),
      p(
        "**Two clocks for the example project.** The ordinary case here stipulates 10% for 15 years, four years exempt and nine subsequent years at a 50% reduction of project tax. The rate period starts when the project first has revenue. The holiday generally starts when the project first has income subject to tax; if there is none in the first three years from the first revenue year, start the holiday in year four. Special certification and short-first-period rules can change the dates; this example assumes full years and no election. The two clocks run independently. In the reduced period calculate at the applicable rate for that year first, then halve the project tax, not the project revenue or the enterprise's entire bill.",
        "**Hai mốc tính thời hạn của dự án trong bài.** Giả định dự án thông thường này được áp 10% trong 15 năm, miễn bốn năm và giảm 50% số thuế dự án trong chín năm tiếp theo. Thời gian áp thuế suất tính từ năm đầu có doanh thu. Thời gian miễn, giảm thường tính từ năm đầu có thu nhập chịu thuế; nếu ba năm đầu kể từ năm có doanh thu đều chưa có thu nhập chịu thuế thì bắt đầu từ năm thứ tư. Quy định riêng về chứng nhận và kỳ đầu dưới 12 tháng có thể làm đổi mốc; bài giả định kỳ đủ năm, không chọn dời mốc. Hai thời hạn chạy độc lập. Trong kỳ giảm, tính thuế dự án theo thuế suất áp dụng của năm đó rồi giảm một nửa số thuế, không giảm một nửa doanh thu hay toàn bộ thuế của công ty.",
      ),
      l.incentives,
      l.tracking,
    ),
    ps(
      citFigure("incentives"),
      p(
        "**Track the project separately.** Record its sales, attributable costs and applicable dates separately from ordinary taxable activities. If separate accounting is not possible, Article 23(1) prescribes a revenue or deductible-cost proportion for the applicable allocation; keep the basis and worksheet. The sector and location incentive is distinct from the three-year first-registration SME exemption available under the 2026 rules to eligible SMEs. For that exemption check the first registration, excluded founders or reorganizations, exclusions by income and any short initial period election. Do not assume either exemption follows any newly issued business registration. Separately, the temporary 30% relief has a specific statutory order: only reduce the tax that remains after any other incentive if the entity qualifies.",
        "**Theo dõi riêng dự án.** Tách doanh thu, chi phí và mốc ưu đãi của dự án khỏi hoạt động thông thường. Nếu không hạch toán riêng được, khoản 1 Điều 23 quy định phân bổ theo tỷ lệ doanh thu hoặc chi phí được trừ phù hợp; lưu căn cứ và bảng tính. Ưu đãi theo ngành, địa bàn khác với miễn ba năm cho doanh nghiệp nhỏ và vừa đủ điều kiện đăng ký lần đầu theo quy định năm 2026. Với diện này, kiểm tra lần đăng ký đầu, người thành lập hoặc hình thức tổ chức lại bị loại, loại thu nhập bị loại và lựa chọn nếu kỳ đầu ngắn. Không mặc định có đăng ký doanh nghiệp mới là được miễn. Riêng chính sách giảm 30% có thứ tự áp dụng riêng: nếu đủ điều kiện, chỉ tính giảm trên số thuế còn lại sau ưu đãi khác.",
      ),
      l.startup,
      l.relief,
    ),
    p(
      "An eligible project first has revenue in 2026 and first has income subject to tax in 2028. Assuming unchanged law and conditions for this future illustration, the 10% rate runs 2026–2040, exemption 2028–2031 and half-tax relief 2032–2040. For 2032, 900 million VND of project taxable income produces 45 million in project CIT after the half-tax reduction. A separate 300 million of ordinary base at 20% produces 60 million; combined tax is 105 before prepayments with no other relief.",
      "Dự án đủ điều kiện có doanh thu đầu tiên năm 2026 và thu nhập chịu thuế đầu tiên năm 2028. Giả định quy định và điều kiện không đổi để minh họa cho các năm sau: mức 10% áp giai đoạn 2026–2040, miễn 2028–2031, giảm một nửa 2032–2040. Năm 2032, thu nhập tính thuế của dự án 900 triệu đồng cho số thuế sau giảm là 45 triệu. Hoạt động thông thường tính riêng 300 triệu ở mức 20% cho 60 triệu; cộng lại 105 triệu trước tạm nộp, không có giảm thuế khác.",
    ),
    p(
      "A separate qualifying Đà Nẵng software production project first earns revenue in 2026 but has no income subject to tax in 2026–2028. It first has such income in 2030. Assume unchanged incentive rules, full years, no special certificate or election and no other relief. Map the 10% rate, exemption and half-tax years. Compare total CIT for 2032, 2033 and 2041 if in each of those years the project tax base after any losses is 800 million VND and separately tracked ordinary taxable income is 250 million at 20%.",
      "Dự án sản xuất sản phẩm phần mềm đủ điều kiện tại Đà Nẵng có doanh thu đầu tiên năm 2026 nhưng không có thu nhập chịu thuế trong giai đoạn 2026–2028. Đến 2030 mới có thu nhập chịu thuế. Giả định quy định về ưu đãi không đổi, kỳ đủ năm, không có chứng nhận đặc thù hay lựa chọn dời mốc, không có chính sách giảm khác. Xác định thời gian áp 10%, thời gian miễn và thời gian giảm một nửa. So sánh tổng TNDN các năm 2032, 2033, 2041 nếu mỗi năm dự án có thu nhập tính thuế sau chuyển lỗ 800 triệu đồng, còn hoạt động thông thường hạch toán riêng có 250 triệu tính theo 20%.",
    ),
    p(
      "The 15-year rate runs in 2026–2040. With no taxable earnings in the first three revenue years, the holiday starts in 2029 even though the project remains unprofitable that year. The exemption is 2029–2032 and the nine half-tax years are 2033–2041. Ordinary tax is 250 × 20% = 50 million each year. In 2032 the project is exempt: total 50. In 2033 project tax is 800 × 10% × 50% = 40: total 90. In 2041 the 10% rate has expired but the last half-tax year remains: at the assumed ordinary 20%, project tax is 80 and total is 130 million.",
      "Mức ưu đãi 15 năm áp trong 2026–2040. Không có thu nhập chịu thuế ở ba năm đầu kể từ năm có doanh thu, nên thời gian miễn bắt đầu từ 2029 dù dự án năm đó vẫn chưa có thu nhập. Miễn 2029–2032; chín năm giảm một nửa là 2033–2041. Thuế hoạt động thông thường mỗi năm: 250 × 20% = 50 triệu. Năm 2032 dự án được miễn, tổng thuế 50. Năm 2033 thuế dự án 800 × 10% × 50% = 40, tổng 90. Năm 2041 hết thời hạn 10% nhưng còn năm giảm cuối: theo mức phổ thông 20% giả định, thuế dự án là 80, tổng 130 triệu.",
    ),
  ),
  topic(
    "cit-loss-vintage-ledger",
    p(
      "Loss carryforward: Five years, separate balances and expiry",
      "Chuyển lỗ: thời hạn năm năm, theo dõi riêng và xử lý hết hạn",
    ),
    ps(
      p(
        "**Only a finalized tax loss starts the clock.** An accounting loss can become taxable income after adding back deductions the law does not allow. Decree 320 defines the current loss before previous losses are carried into the calculation. If a new loss arises, give it its own row and expiry year. Carry eligible losses fully and continuously into the next available qualifying income, limited to the five consecutive years after the loss year. An intervening zero-income or loss year consumes a year and does not restart the clock. Quarter-to-quarter offsets during the year are provisional; year-end finalization determines the annual loss.",
        "**Chỉ số lỗ tính thuế theo quyết toán mới đưa vào bảng chuyển lỗ.** Doanh nghiệp có thể lỗ kế toán nhưng chuyển thành có thu nhập tính thuế sau khi cộng các chi phí không được trừ. Nghị định 320 xác định lỗ kỳ hiện tại trước khi đưa số lỗ từ các năm trước vào. Phát sinh lỗ mới thì lập dòng riêng, có năm hết hạn riêng. Chuyển toàn bộ và liên tục vào thu nhập đủ điều kiện trong các năm tiếp theo, tối đa năm năm liên tiếp sau năm phát sinh. Năm không có thu nhập hoặc phát sinh thêm lỗ vẫn tính vào thời hạn, không làm thời hạn chạy lại. Bù trừ giữa các quý chỉ là tạm tính; số lỗ của năm xác định khi quyết toán.",
      ),
      p(
        "**An activity restriction can stop a valid loss from offsetting the current profit.** General business activities can be reconciled subject to Article 7(3); that is not permission to offset everything against incentives. Under Articles 7(4) and 16(2), specified transfers of mining projects or rights are tracked separately: same-year ordinary profit does not absorb that loss and carried mining-transfer losses can offset qualifying income of that activity only. In a restructuring, check legal succession or allocation and preserve the original expiry date. Do not reopen expired losses.",
        "**Lỗ còn hạn chưa chắc trừ được vào khoản lãi đang có.** Các hoạt động kinh doanh thông thường bù trừ theo khoản 3 Điều 7; không vì vậy mà bù mọi khoản vào hoạt động ưu đãi. Theo khoản 4 Điều 7 và khoản 2 Điều 16, một số khoản chuyển nhượng dự án hoặc quyền liên quan khoáng sản theo dõi riêng: không dùng lãi kinh doanh thông thường cùng kỳ để bù lỗ này, và chỉ chuyển lỗ vào thu nhập của hoạt động tương ứng. Khi tổ chức lại doanh nghiệp, kiểm tra quyền kế thừa hoặc phân bổ và giữ mốc hết hạn gốc. Không đưa khoản đã hết hạn trở lại bảng.",
      ),
      l.losses,
    ),
    ps(
      citFigure("losses"),
      p(
        "Record activity, year of origin, tax return evidence, opening balance, use, expiration and closing balance separately. Use the oldest still-eligible ordinary loss first in the exercises as a ledger convention, not a substitute for the statutory requirement to carry losses continuously or for activity restrictions. Keep restricted losses in a separate register. Check the arithmetic: opening plus new losses equals losses used plus expiry plus closing balance.",
        "Ghi rõ hoạt động, năm phát sinh, hồ sơ quyết toán, số đầu kỳ, số đã chuyển, phần hết hạn và số cuối kỳ. Trong bài, dùng khoản lỗ thông thường còn hạn cũ nhất trước để dễ theo dõi; cách sắp xếp này không thay cho yêu cầu chuyển lỗ liên tục hoặc giới hạn theo hoạt động. Dùng bảng riêng cho lỗ bị giới hạn. Kiểm tra phép tính: số đầu kỳ cộng lỗ mới bằng đã chuyển cộng hết hạn cộng số cuối kỳ.",
      ),
    ),
    p(
      "A company has an accounting loss of 40 million VND but booked a non-deductible fine of 60, with no other differences. Its tax result is positive 20 before old losses, so it generates no new loss. If it has an eligible 2019 loss in the file, that loss was usable only in 2020–2024, not against 2026 profits.",
      "Doanh nghiệp lỗ kế toán 40 triệu đồng nhưng đã ghi 60 triệu tiền phạt không được trừ, không có chênh lệch khác. Theo thuế, kết quả trước lỗ cũ là dương 20 nên không phát sinh lỗ tính thuế mới. Khoản lỗ năm 2019 nếu có chỉ dùng được trong 2020–2024, không trừ vào lãi năm 2026.",
    ),
    p(
      "At the start of 2026 an enterprise in Quảng Ninh has ordinary losses of 95 million VND from 2021 and 80 from 2024, and a separate restricted mining-project-transfer loss of 40 from 2023. It has adjusted ordinary income before carryforward of 60 in 2026, zero in 2027 and 120 in 2028, and no qualifying mining-transfer income in any of those years. There are no new losses. At 20% on ordinary income and no incentives, prepare the closing ledger and ordinary CIT for all three years.",
      "Đầu 2026, doanh nghiệp tại Quảng Ninh còn lỗ thông thường 95 triệu đồng từ 2021 và 80 từ 2024, cùng khoản lỗ chuyển nhượng dự án khai thác khoáng sản thuộc nhóm theo dõi riêng 40 từ 2023. Thu nhập thông thường đã điều chỉnh trước chuyển lỗ là 60 năm 2026, bằng 0 năm 2027 và 120 năm 2028; cả ba năm không có thu nhập chuyển nhượng khoáng sản tương ứng. Không phát sinh lỗ mới. Với thuế suất thông thường 20%, không ưu đãi, lập bảng số dư cuối kỳ và tính thuế của cả ba năm.",
    ),
    ps(
      panels(
        [
          p("Year", "Năm"),
          p("Use and expiry, million VND", "Đã chuyển và hết hạn, triệu đồng"),
          p(
            "Ordinary tax base / CIT",
            "Thu nhập tính thuế / TNDN thông thường",
          ),
        ],
        [
          [
            p("2026", "2026"),
            p(
              "Use 60 of 2021; expire 35. Carry 80 from 2024 and restricted 40.",
              "Dùng 60 từ 2021, hết hạn 35. Còn 80 từ 2024 và 40 theo dõi riêng.",
            ),
            p("0 / 0", "0 / 0"),
          ],
          [
            p("2027", "2027"),
            p(
              "No use. Carry 80 from 2024 and restricted 40; the calendar still advances.",
              "Không chuyển vào thu nhập. Còn 80 từ 2024 và 40 theo dõi riêng; thời hạn vẫn tiếp tục chạy.",
            ),
            p("0 / 0", "0 / 0"),
          ],
          [
            p("2028", "2028"),
            p(
              "Use 80 from 2024. Restricted 40 cannot offset ordinary income and expires at year-end.",
              "Dùng 80 từ 2024. Khoản 40 không bù với lãi thông thường và hết hạn cuối năm.",
            ),
            p("40 / 8", "40 / 8"),
          ],
        ],
      ),
      p(
        "The last usable years are 2026 for the 2021 loss, 2029 for the 2024 loss and 2028 for the restricted 2023 loss. All 215 of opening losses reconcile to 140 used and 75 expired, with no closing balance in 2028.",
        "Năm cuối còn được chuyển lần lượt là 2026 cho lỗ năm 2021, 2029 cho lỗ năm 2024 và 2028 cho lỗ năm 2023 theo dõi riêng. Đối chiếu 215 đầu kỳ = 140 đã chuyển + 75 hết hạn; cuối 2028 không còn số dư.",
      ),
    ),
  ),
  topic(
    "cit-finalization-case",
    p(
      "Capstone: From the ledger to final CIT payable",
      "Bài tổng hợp: từ sổ kế toán đến số thuế TNDN còn nộp",
    ),
    ps(
      p(
        "Treat the return as a set of linked schedules. Start with accounting profit before tax and document which tax adjustments are not already booked. Identify exempt and separately rated income, then close the loss register before calculating the tax by eligible activity. Apply any incentive to the right income or tax line and apply the temporary reduction after other incentives. Finally match tax already paid to the relevant year, not to the accounting expenses. The 30% reduction cannot turn a zero liability into cash.",
        "Hãy xem tờ khai là kết quả của nhiều bảng đối chiếu. Bắt đầu từ lợi nhuận kế toán trước thuế, chỉ rõ phần điều chỉnh thuế chưa phản ánh trong số này. Xác định thu nhập miễn và thu nhập phải tính riêng rồi chốt bảng chuyển lỗ trước khi tính thuế theo từng hoạt động. Áp ưu đãi vào đúng phần thu nhập hoặc số thuế rồi mới tính khoản giảm tạm thời. Sau cùng, đối chiếu tiền đã nộp theo đúng năm, không coi là chi phí được trừ. Nếu số thuế còn lại bằng 0, giảm 30% không làm phát sinh khoản được nhận.",
      ),
      l.base,
      l.relief,
      l.prepayments,
    ),
    ps(
      citFigure("close"),
      p(
        "Check quarterly compliance separately. Under Article 24(3), total provisional payments for the four quarters must be at least 80% of the tax due on annual finalization. Compare payments made by the fourth-quarter deadline with that floor. An annual settlement balance is not itself the amount short of the floor; dates and shortfalls determine any late charge. Retain the year-end bridge with the return and proof of payments so both figures can be recomputed.",
        "Kiểm tra riêng nghĩa vụ tạm nộp theo quý. Theo khoản 3 Điều 24, tổng số tạm nộp bốn quý phải đạt tối thiểu 80% số thuế phải nộp theo quyết toán năm. Đối chiếu số đã nộp đến hạn tạm nộp quý IV với ngưỡng này. Số còn nộp khi quyết toán không phải số nộp thiếu so với ngưỡng; phải xét cả số thiếu và ngày nộp để tính tiền chậm nộp nếu có. Lưu bảng đối chiếu, tờ khai và chứng từ để tính lại riêng từng số.",
      ),
    ),
    p(
      "If adjusted income is 820 million VND, of which an eligible project supplies 300 in a four-year holiday, and other activity is taxable at 20%, ordinary tax is 104. The project tax is zero. If the company also qualifies for the 30% reduction for 2026, it reduces 104 by 31.2 to 72.8, not a larger amount calculated on the exempt project's base. Prepayments of 60 by the fourth-quarter deadline exceed the 58.24 minimum. The company still owes 12.8 at settlement but has no shortfall against the 80% floor.",
      "Nếu thu nhập đã điều chỉnh là 820 triệu đồng, trong đó 300 thuộc dự án đang trong bốn năm miễn thuế, còn hoạt động khác chịu 20%, thuế hoạt động thông thường là 104. Dự án không phát sinh thuế. Nếu doanh nghiệp đủ điều kiện giảm 30% năm 2026, giảm 31,2 trên 104, còn 72,8; không tính giảm thêm trên phần dự án đã miễn. Số đã tạm nộp 60 đến hạn quý IV cao hơn ngưỡng 58,24. Khi quyết toán vẫn còn nộp 12,8 triệu nhưng không thiếu so với ngưỡng 80%.",
    ),
    ps(
      p(
        "Close calendar 2026 for a fictional established independent Cần Thơ supplier with no project incentives, no split-entity exclusion and no income taxed separately. It qualifies for the 17% rate if the revenue test is met. All amounts are million VND. Prepare the tax base, tax reduction, balance to pay and year-end loss ledger. What if total 2026 revenue was 10,250 instead, with the taxable income and all other facts unchanged?",
        "Quyết toán năm 2026 cho doanh nghiệp cung ứng độc lập giả định ở Cần Thơ, đã hoạt động từ trước, không có ưu đãi dự án, không thuộc ngoại lệ chia tách và không có thu nhập tính thuế riêng. Nếu đạt ngưỡng doanh thu, doanh nghiệp đủ điều kiện áp 17%. Đơn vị: triệu đồng. Lập bảng thu nhập tính thuế, số giảm, số còn nộp và số lỗ cuối năm. Nếu tổng doanh thu 2026 là 10.250, thu nhập tính thuế và các điều kiện khác không đổi thì kết quả thế nào?",
      ),
      panels(
        [p("Item", "Khoản mục"), p("Million VND", "Triệu đồng")],
        [
          [
            p(
              "2025 relevant revenue / 2026 actual total revenue",
              "Doanh thu xét thuế suất 2025 / tổng doanh thu thực tế 2026",
            ),
            p("8,200 / 9,600", "8.200 / 9.600"),
          ],
          [
            p(
              "Profit before CIT, after the listed expenses",
              "Lợi nhuận trước thuế, đã trừ các chi phí dưới đây",
            ),
            p("870", "870"),
          ],
          [
            p(
              "Qualifying exempt domestic distribution included in profit",
              "Lợi nhuận được chia trong nước đủ điều kiện miễn, đã tính vào lợi nhuận",
            ),
            p("95", "95"),
          ],
          [
            p(
              "Booked fine, unsupported cash purchase and excess depreciation",
              "Phạt hành chính, mua trả tiền mặt thiếu chứng từ và khấu hao vượt mức đã hạch toán",
            ),
            p("18 + 14 + 22", "18 + 14 + 22"),
          ],
          [
            p(
              "Unused ordinary loss from 2020 / from 2023",
              "Lỗ thông thường chưa dùng từ 2020 / từ 2023",
            ),
            p("35 / 120", "35 / 120"),
          ],
          [
            p("CIT already prepaid for 2026", "Thuế TNDN đã tạm nộp cho 2026"),
            p("70", "70"),
          ],
        ],
      ),
    ),
    ps(
      p(
        "**Base and losses.** Add back 54 of disallowed expenses and remove 95 of exempt income: 870 + 54 − 95 = 829. The 2020 loss expired after 2025 and supplies no deduction. Use all 120 from 2023, which is still in its 2024–2028 window. The base is 709 and there is no ending eligible loss balance.",
        "**Thu nhập và chuyển lỗ.** Cộng lại 54 chi phí không được trừ và loại 95 thu nhập miễn: 870 + 54 − 95 = 829. Lỗ năm 2020 đã hết hạn sau 2025, không được chuyển. Trừ toàn bộ 120 từ 2023 còn trong giai đoạn 2024–2028. Thu nhập tính thuế 709 và không còn số lỗ đủ điều kiện chuyển tiếp.",
      ),
      p(
        "**Rate, reduction and payment.** Prior revenue of 8,200 selects 17%, so pre-relief tax is 120.53. Actual revenue of 9,600 qualifies for 30% reduction: 36.159. Net CIT is 84.371; subtract 70 prepaid, leaving 14.371 million VND. At actual revenue 10,250 the 17% still applies, but without reduction; the balance is 50.53 million. Do not infer payment dates or late charges from these balances.",
        "**Thuế suất, giảm và số còn nộp.** Doanh thu kỳ trước 8.200 nên áp 17%, số thuế trước giảm là 120,53. Doanh thu thực tế 9.600 đạt điều kiện giảm 30%: giảm 36,159. Sau giảm còn 84,371; trừ 70 đã tạm nộp, còn 14,371 triệu đồng. Nếu doanh thu thực tế 10.250, vẫn áp 17% nhưng không được giảm; còn nộp 50,53 triệu. Không suy ra ngày nộp hay tiền chậm nộp chỉ từ số còn phải nộp.",
      ),
    ),
  ),
];
