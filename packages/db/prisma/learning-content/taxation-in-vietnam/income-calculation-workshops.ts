import { citLabLaw as cit } from "./cit-lab";
import { type Topic } from "./lesson";
import { pitLabLaw as pit } from "./pit-lab";
import { p } from "./sources";
import { paragraphs as ps } from "./vat-rules";

export const incomeCalculationWorkshops = {
  cit: {
    key: "cit-calculation-workshop",
    title: p(
      "Calculation workshop: Corporate income tax",
      "Luyện tính thuế thu nhập doanh nghiệp",
    ),
    concept: p(
      "Use different amounts for different decisions. Start with the agreed profit before tax, reconcile booked items to the legal tax base, and use only eligible unexpired losses. Select the ordinary or preferential rate for each relevant income stream. An allowance or exemption removes a base item; a reduction of tax payable changes the liability; a prepayment only changes the settlement balance.",
      "Mỗi bước dùng một con số khác nhau. Bắt đầu từ lợi nhuận trước thuế, đối chiếu từng khoản đã ghi sổ với quy định và chỉ chuyển lỗ đủ điều kiện còn hạn. Chọn thuế suất phổ thông hoặc ưu đãi cho từng nhóm thu nhập. Khoản miễn làm thay đổi căn cứ tính; giảm số thuế làm thay đổi nghĩa vụ; tiền đã tạm nộp chỉ làm thay đổi số còn phải nộp.",
    ),
    method: ps(
      p(
        "Keep a row for each add-back, exemption and year of loss. For a 2026 or 2027 entity eligible for the 30% reduction, apply it after qualifying project incentives and before prepayments. For quarterly compliance, compare the four-quarter amount paid by the applicable deadline with 80% of the final liability; do not confuse the resulting shortfall with the full year-end balance.",
        "Ghi riêng từng khoản cộng lại, thu nhập miễn và năm phát sinh lỗ. Doanh nghiệp đủ điều kiện giảm 30% năm 2026 hoặc 2027 tính giảm sau ưu đãi dự án hợp lệ, trước khi trừ tạm nộp. Khi xét tạm nộp theo quý, so tổng số đã nộp đúng hạn bốn quý với 80% nghĩa vụ quyết toán; phần thiếu so với ngưỡng không phải toàn bộ số còn nộp cuối năm.",
      ),
      cit.base,
      cit.expenses,
      cit.documents,
      cit.exclusions,
      cit.rates,
      cit.revenueBands,
      cit.incentives,
      cit.relief,
      cit.losses,
      cit.prepayments,
    ),
    example: ps(
      p(
        "**A. Rebuild the 2026 base.** Book profit is 900m VND, after a 12m administrative fine and 18m excess depreciation, and includes a qualifying exempt distribution of 70m. With a verified 60m loss, the base is 900 + 12 + 18 − 70 − 60 = 800m. At 20%, with no incentive, CIT is 160m. A 140m prepayment leaves 20m to settle; it is not another deduction from 800m.",
        "**A. Lập lại thu nhập tính thuế 2026.** Lợi nhuận kế toán 900 triệu đồng đã trừ 12 tiền phạt hành chính, 18 khấu hao vượt mức và đã gồm 70 lợi nhuận được chia thuộc diện miễn. Có 60 triệu lỗ đủ điều kiện. Thu nhập tính thuế = 900 + 12 + 18 − 70 − 60 = 800 triệu. Với 20%, không ưu đãi, TNDN là 160 triệu. Đã tạm nộp 140 còn 20, không trừ 140 khỏi thu nhập tính thuế.",
      ),
      p(
        "**B. Separate the profit streams before reducing tax.** Taxable income is 500m at 17% and 200m from an eligible project at 10% in a 50% relief period. Tax after the project reduction is 85 + 10 = 95m. The company qualifies for the separate temporary 30% reduction, so liability is 95 × 70% = 66.5m. With 54m paid by the fourth-quarter deadline, it meets the 53.2m floor but still owes 12.5m at settlement.",
        "**B. Tách các nhóm thu nhập trước khi giảm thuế.** Thu nhập tính thuế thường 500 triệu áp 17%, thu nhập dự án đủ điều kiện 200 triệu áp 10%, đang ở kỳ giảm 50% số thuế dự án. Thuế sau ưu đãi dự án = 85 + 10 = 95 triệu. Doanh nghiệp đủ điều kiện giảm tạm thời 30%, nên nghĩa vụ là 95 × 70% = 66,5 triệu. Đã tạm nộp 54 triệu đến hạn quý IV, đạt ngưỡng 53,2 nhưng khi quyết toán vẫn còn nộp 12,5 triệu.",
      ),
    ),
    task: p(
      "**1. Reconcile book profit and distinguish the two revenue tests.** An independent firm has 750m VND book profit in 2026. It includes 55m of qualifying exempt domestic profit distribution, and expenses include 10m administrative fine, 15m unsupported cash costs and 20m excess depreciation. It has 110m valid unused ordinary losses. Relevant prior-year revenue is 7.4bn; actual 2026 revenue is 9.2bn. It meets the ordinary rate and temporary relief conditions, no other incentive. Prepaid 65m. Calculate tax and the settlement balance; repeat if actual revenue is 10.4bn with all other amounts fixed.",
      "**1. Điều chỉnh lợi nhuận và phân biệt hai ngưỡng doanh thu.** Doanh nghiệp độc lập có lợi nhuận kế toán 2026 là 750 triệu đồng, đã gồm 55 lợi nhuận được chia trong nước đủ điều kiện miễn. Chi phí đã ghi có phạt hành chính 10, mua trả tiền mặt thiếu chứng từ 15 và khấu hao vượt mức 20. Có 110 triệu lỗ thường hợp lệ chưa dùng. Doanh thu kỳ trước dùng để xét thuế suất là 7,4 tỷ; thực tế 2026 là 9,2 tỷ. Đủ điều kiện thuế suất theo doanh thu và giảm tạm thời, không ưu đãi khác. Đã tạm nộp 65 triệu. Tính thuế và số còn nộp; tính lại nếu doanh thu thực tế là 10,4 tỷ, số khác giữ nguyên.",
    ),
    answer: p(
      "Add back 45 and remove 55: 740m before losses. After 110m loss, the base is 630m. Prior revenue selects 17%, so gross tax is 107.1m. Actual 2026 revenue qualifies for 30% relief: 32.13m reduction, 74.97m liability, 9.97m due. At 10.4bn the rate stays 17% but relief drops to zero; 42.1m remains due.",
      "Cộng lại 45 và loại 55: còn 740 triệu trước chuyển lỗ. Trừ lỗ 110, thu nhập tính thuế 630 triệu. Doanh thu kỳ trước cho mức 17%, thuế trước giảm 107,1 triệu. Doanh thu thực tế 2026 đủ điều kiện giảm 30%: giảm 32,13, nghĩa vụ 74,97, còn nộp 9,97 triệu. Nếu 10,4 tỷ, vẫn 17% nhưng không được giảm; còn nộp 42,1 triệu.",
    ),
    morePractice: [
      {
        title: p(
          "Practice 2: Reconcile an expiring loss",
          "Bài 2: Đối chiếu khoản lỗ sắp hết hạn",
        ),
        task: p(
          "In 2026 a company has 100m of eligible ordinary loss remaining from 2021 and 90m from 2024. Ordinary adjusted income before losses is 70m for 2026, zero in 2027 and 140m in 2028. Use the oldest eligible loss first; no new losses. Find amounts used, expired and carried through each year, plus 2028 CIT at 20% with no incentives.",
          "Năm 2026, doanh nghiệp còn lỗ thông thường đủ điều kiện 100 triệu từ 2021 và 90 triệu từ 2024. Thu nhập đã điều chỉnh trước chuyển lỗ là 70 triệu năm 2026, bằng 0 năm 2027 và 140 triệu năm 2028. Dùng khoản còn hạn cũ nhất trước, không có lỗ mới. Tính số đã chuyển, hết hạn, còn lại từng năm và TNDN 2028 với thuế suất 20%, không ưu đãi.",
        ),
        answer: p(
          "2026 is the last year for the 2021 balance: use 70, expire 30, carry 90 from 2024. In 2027 no income is available; the 90 remains but the clock continues. In 2028 use that 90; the base is 50m and tax is 10m. Opening total 190 = 160 used + 30 expired.",
          "Năm 2026 là năm cuối của lỗ 2021: trừ 70, hết hạn 30, giữ 90 từ 2024. Năm 2027 không có thu nhập để trừ; 90 còn nguyên nhưng thời hạn vẫn chạy. Năm 2028 dùng 90; thu nhập tính thuế 50 triệu, thuế 10 triệu. Đối chiếu số đầu 190 = 160 đã dùng + 30 hết hạn.",
        ),
      },
      {
        title: p(
          "Practice 3: Check settlement and the provisional floor",
          "Bài 3: Tính số quyết toán và mức tạm nộp tối thiểu",
        ),
        task: p(
          "A 2026 company has a documented ordinary base of 600m at 17%, plus project taxable income of 360m at 10% during the project's 50% tax reduction period. The company also qualifies for the temporary 30% cut. Payments by the fourth-quarter deadline total 60m, with no later payments in the data. Calculate final liability, settlement balance and the difference against the 80% provisional floor. Do not calculate late charges.",
          "Doanh nghiệp năm 2026 có thu nhập thông thường 600 triệu áp 17%, thu nhập dự án 360 triệu áp 10% đang trong kỳ giảm 50% số thuế dự án. Doanh nghiệp cũng đủ điều kiện giảm tạm thời 30%. Đã tạm nộp 60 triệu đến hạn quý IV; đề không có khoản nộp sau đó. Tính nghĩa vụ cuối năm, số còn nộp và số thiếu so với ngưỡng tạm nộp 80%. Không tính tiền chậm nộp.",
        ),
        answer: p(
          "Ordinary CIT is 102; project tax after its own reduction is 18. The combined 120 is reduced by 36, leaving 84m. Settlement balance is 24m. The 80% floor is 67.2m, so the fourth-quarter shortfall is 7.2m, not 24m.",
          "Thuế thường là 102; thuế dự án sau ưu đãi riêng là 18. Tổng 120 giảm 36, còn nghĩa vụ 84 triệu. Khi quyết toán còn nộp 24 triệu. Ngưỡng 80% là 67,2 triệu, nên thiếu so với mốc quý IV là 7,2 triệu, không phải 24 triệu.",
        ),
      },
    ],
  },
  pit: {
    key: "pit-calculation-workshop",
    title: p(
      "Calculation workshop: Personal income tax",
      "Luyện tính thuế thu nhập cá nhân",
    ),
    concept: p(
      "A resident's annual wage settlement combines wage income that must be included, not all cash receipts. Personal and dependant deductions reduce taxable wages; withholding reduces the settlement balance only after applying the brackets. Calculate business rental and investment transactions separately. Throughout this workshop amounts are gross unless withholding or net amounts are explicitly identified.",
      "Quyết toán thuế lương năm của cá nhân cư trú chỉ cộng các khoản lương phải đưa vào, không cộng mọi khoản tiền nhận. Giảm trừ bản thân và người phụ thuộc làm giảm thu nhập tính thuế; chỉ đối chiếu khấu trừ sau khi tính thuế theo từng bậc. Cho thuê và đầu tư tính riêng. Các số trong buổi này là trước khấu trừ, trừ khi ghi rõ là số đã giữ hoặc số thực nhận.",
    ),
    method: ps(
      p(
        "For 2026 resident wages use the annual five-band schedule, with the ordinary full-year personal deduction of 186m and 6.2m per eligible dependant-month. Medical and tuition deductions require eligible self-paid costs and documents; apply the separate caps of 23m and 24m. For ordinary rental above the threshold, deduct the annual 1bn only once for PIT; calculate VAT separately on its own base where due. If qualifying business PIT is reduced by 30%, do not reduce wage or investment tax with it.",
        "Với lương năm 2026 của cá nhân cư trú, dùng biểu lũy tiến năm gồm năm bậc. Mức giảm trừ bản thân thông thường đủ năm là 186 triệu; mỗi người phụ thuộc đủ điều kiện được giảm 6,2 triệu mỗi tháng. Chi y tế và học phí phải tự chi, đúng loại và đủ hồ sơ; áp trần riêng 23 triệu và 24 triệu. Với doanh thu cho thuê thông thường vượt ngưỡng, khi tính TNCN chỉ trừ 1 tỷ một lần cho cả năm; nếu phải nộp GTGT thì tính riêng theo căn cứ của GTGT. Khoản giảm 30% TNCN kinh doanh nếu đủ điều kiện không áp cho thuế lương hay đầu tư.",
      ),
      pit.wages,
      pit.deductions,
      pit.settlement,
      pit.investments,
      pit.rental,
      pit.threshold,
      pit.relief,
    ),
    example: ps(
      p(
        "**A. Move from two payers to one annual wage calculation.** A full-year resident has 550m and 175m taxable wages, 35m eligible insurance and one eligible dependant for ten months. The base is 725 − 35 − 186 − 62 = 442m. Annual tax is 30 + 82 × 20% = 46.4m. If the two employers withheld 36m and 8m, the person directly settles 2.4m, assuming both are regular employment and no authorization exception applies.",
        "**A. Từ hai nơi trả lương đến một phép tính thuế lương năm.** Cá nhân cư trú đủ năm có lương chịu thuế 550 và 175 triệu, bảo hiểm hợp lệ 35 triệu và một người phụ thuộc đủ điều kiện mười tháng. Thu nhập tính thuế = 725 − 35 − 186 − 62 = 442 triệu. Thuế năm = 30 + 82 × 20% = 46,4 triệu. Hai nơi giữ 36 và 8 triệu thì cá nhân còn nộp 2,4 triệu khi tự quyết toán, giả định đều là việc làm thường xuyên và không có ngoại lệ ủy quyền.",
      ),
      p(
        "**B. Compare the two tax bases on a rental.** Annual ordinary rental turnover is 1,680m. PIT before relief is (1,680 − 1,000) × 5% = 34m; with qualifying 30% relief, net PIT is 23.8m. Ordinary rental VAT is 1,680 × 5% = 84m. Applying 5% to the excess for both taxes would understate VAT by 50m.",
        "**B. So sánh hai căn cứ tính thuế trên tiền thuê.** Doanh thu năm cho thuê thông thường 1.680 triệu. TNCN trước giảm = (1.680 − 1.000) × 5% = 34 triệu; đủ điều kiện giảm 30%, còn 23,8 triệu. GTGT cho thuê thông thường = 1.680 × 5% = 84 triệu. Nếu cả hai sắc thuế đều chỉ tính trên phần vượt, GTGT bị tính thiếu 50 triệu.",
      ),
    ),
    task: p(
      "**1. Reconcile a wage overpayment.** A full-year resident in 2026 has 680m in taxable salary and bonuses before deductions. Compulsory insurance eligible for deduction is 39m; one dependant was registered on time and qualifies for six months. Medical spend of 29m was covered by insurance for 9m; eligible tuition of 28m was fully self-paid. All Article 49 invoices and evidence are available. Payroll withheld 44m. Find the annual tax base, liability and amount overpaid or due. State who files to claim the expenses.",
      "**1. Đối chiếu thuế lương nộp thừa.** Cá nhân cư trú đủ năm 2026 có lương thưởng chịu thuế trước giảm trừ 680 triệu. Bảo hiểm bắt buộc được trừ 39 triệu; một người phụ thuộc đăng ký đúng hạn đủ điều kiện sáu tháng. Chi y tế 29 triệu, bảo hiểm đã trả 9; học phí đủ điều kiện 28 triệu tự trả toàn bộ. Đủ hóa đơn, chứng từ Điều 49. Đã khấu trừ thuế lương 44 triệu. Tính thu nhập tính thuế, nghĩa vụ và số thừa hoặc thiếu. Nêu ai quyết toán nếu yêu cầu giảm trừ các khoản này.",
    ),
    answer: p(
      "Dependant = 37.2m. Medical = 20m self-paid, below 23m; tuition = 24m after the cap. Taxable base is 680 − 39 − 186 − 37.2 − 20 − 24 = 373.8m. Tax is 30 + 13.8 × 20% = 32.76m. With 44 withheld, overpayment is 11.24m. Claiming Article 49 expenses requires direct filing.",
      "Người phụ thuộc 37,2 triệu. Y tế tự chi 20 triệu, chưa chạm trần 23; học phí lấy 24 triệu sau giới hạn. Thu nhập tính thuế = 680 − 39 − 186 − 37,2 − 20 − 24 = 373,8 triệu. Thuế = 30 + 13,8 × 20% = 32,76 triệu. Đã giữ 44 nên nộp thừa 11,24 triệu. Yêu cầu giảm trừ Điều 49 thì cá nhân tự quyết toán.",
    ),
    morePractice: [
      {
        title: p(
          "Practice 2: Match gross wages and withholding",
          "Bài 2: Đối chiếu lương gộp với tiền đã khấu trừ",
        ),
        task: p(
          "A resident's annual taxable wage base after deductions from a main job, before other employment, is 350m, with 29m already withheld. A separate qualifying short engagement after 1 July 2026 pays 4m, 5m and 10m in separate genuine payments. The payer has no request to withhold below threshold and no commitment; the resident directly finalizes with all wages included. Calculate each withholding and the final wage balance.",
          "Cá nhân cư trú có thu nhập tính thuế năm sau giảm trừ từ việc chính là 350 triệu, đã giữ 29 triệu, chưa tính việc khác. Một hợp đồng ngắn hạn đủ điều kiện sau 01/07/2026 trả ba lần thực tế: 4, 5 và 10 triệu. Không yêu cầu giữ thuế dưới ngưỡng, không có cam kết; cá nhân tự quyết toán và đưa toàn bộ lương vào. Tính số khấu trừ từng lần và số thuế lương còn phải nộp.",
        ),
        answer: p(
          "Withholding on the three payments is 0, 0.5 and 1m. Include all 19m gross, so the base is 369m. Tax is 30 + 9 × 20% = 31.8m. Credit 29 + 1.5 = 30.5m, leaving 1.3m due.",
          "Khấu trừ ba lần bằng 0; 0,5; và 1 triệu. Cộng đủ 19 triệu trước khấu trừ, thu nhập tính thuế 369 triệu. Thuế = 30 + 9 × 20% = 31,8 triệu. Trừ 29 + 1,5 = 30,5 triệu đã giữ; còn nộp 1,3 triệu.",
        ),
      },
      {
        title: p(
          "Practice 3: Rental and investment reconciliation",
          "Bài 3: Đối chiếu thuế cho thuê và đầu tư",
        ),
        task: p(
          "A resident has two ordinary 2026 leases of 780m and 570m and no other business income. Business PIT qualifies for 30% relief and is unpaid; compute rental VAT separately. A cash dividend of 42m and an ordinary listed share sale for 320m had all required PIT withheld. A qualifying personal deposit earns 18m. Find PIT by category, PIT already withheld, the PIT balance and rental VAT.",
          "Cá nhân cư trú có hai hợp đồng cho thuê thông thường trong 2026, doanh thu 780 và 570 triệu, không có hoạt động kinh doanh khác. TNCN kinh doanh đủ điều kiện giảm 30% và chưa nộp; tính riêng GTGT cho thuê. Cổ tức tiền mặt 42 triệu, bán cổ phiếu niêm yết giá 320 triệu, cả hai đã khấu trừ đủ thuế. Lãi tiền gửi cá nhân đủ điều kiện miễn là 18 triệu. Tính TNCN từng nhóm, tổng đã giữ, số còn nộp và GTGT cho thuê.",
        ),
        answer: p(
          "Rent is 1,350m; rental PIT is 350 × 5% × 70% = 12.25m, and rental VAT is 67.5m. Dividend PIT 2.1m; securities PIT 0.32m; deposit exempt. Total PIT is 14.67m, already withheld 2.42m and still due 12.25m, all on the rental schedule.",
          "Doanh thu thuê 1.350 triệu; TNCN cho thuê = 350 × 5% × 70% = 12,25 triệu, GTGT 67,5 triệu. Thuế cổ tức 2,1 triệu; thuế chứng khoán 0,32 triệu; lãi tiền gửi được miễn. Tổng TNCN 14,67 triệu, đã giữ 2,42 triệu, còn 12,25 triệu, toàn bộ thuộc phần cho thuê.",
        ),
      },
    ],
  },
} satisfies Record<string, Topic>;
