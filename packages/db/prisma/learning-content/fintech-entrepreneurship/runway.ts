import { fintechLesson, fintechPractice, source, t } from "./model";

export const runway = [
  fintechLesson({
    key: "build-a-dated-cash-plan",
    title: t(
      "Build a dated cash plan, not a profit forecast",
      "Lập lịch thu chi, đừng chỉ dự báo lợi nhuận",
    ),
    concept: t(
      "Revenue earned for a month and money collected that month can differ when customers pay after the service has been delivered. Cash burn is a rate, not a bank balance. Gross burn counts cash outflows; net burn deducts receipts over the same period. Runway is how long available cash can support the plan. Under stable net outflows a ratio can give a rough estimate, but one late payment can bring the first shortage forward.",
      "Doanh thu ghi nhận trong tháng có thể khác tiền thực thu nếu khách dùng dịch vụ trước, trả tiền sau. Mức tiêu tiền là số tiền tính theo kỳ, không phải số dư ngân hàng. Mức chi gộp là tổng tiền chi ra; mức tiêu tiền ròng bằng tiền chi trừ tiền thu trong cùng kỳ. Thời gian cầm cự là khoảng thời gian tiền hiện có còn đủ để thực hiện kế hoạch. Nếu dòng tiền ra ròng ổn định, phép chia cho một ước tính nhanh, nhưng chỉ một khoản thu về muộn cũng có thể làm thiếu tiền sớm hơn.",
    ),
    method: t(
      "Start with spendable cash, not the balance of funds held for customers. List receipts when they are expected to arrive and payments when they fall due. Calculate closing cash as opening cash plus receipts minus payments, then carry it forward. Compare each closing balance with the minimum cash reserve, not just with zero. If a payment and receipt share a reporting period, check their order before relying on the closing balance. Keep financing that is not committed out of the base case.",
      "Bắt đầu từ số tiền doanh nghiệp được dùng, không cộng tiền đang giữ hộ khách. Ghi khoản thu vào ngày dự kiến nhận được và khoản chi vào ngày đến hạn. Tính số dư cuối kỳ bằng số dư đầu kỳ cộng thu trừ chi, rồi chuyển sang kỳ tiếp theo. So từng số dư cuối kỳ với mức dự phòng tối thiểu, không chỉ với 0. Nếu thu và chi nằm cùng kỳ báo cáo, hãy kiểm khoản nào đến trước. Không đưa nguồn vốn chưa cam kết vào kịch bản cơ sở.",
    ),
    worked: t(
      "Sổ Quầy starts with 18 million VND it can spend and wants a 3 million VND reserve. It earns 20 million in month 1, collects none of it that month and pays 16 million in operating expenses. Assume no other expenses. The period shows a positive 4 million VND operating result but closes with only 2 million VND cash, below the reserve. In month 2 it collects the 20 million and pays 18 million, closing at 4 million. Waiting for the month 2 balance would hide the month 1 breach.",
      "Sổ Quầy có 18 triệu đồng được phép sử dụng và muốn giữ tối thiểu 3 triệu. Tháng 1 ghi nhận 20 triệu doanh thu, chưa thu đồng nào từ số đó và chi 16 triệu để vận hành. Giả sử không có chi phí khác. Kết quả hoạt động tháng dương 4 triệu đồng, nhưng tiền cuối tháng chỉ còn 2 triệu, dưới mức dự phòng. Tháng 2 thu 20 triệu đó, chi 18 triệu và còn 4 triệu. Chỉ xem số dư tháng 2 sẽ bỏ sót lần vi phạm ngưỡng ở tháng 1.",
    ),
    variation: t(
      "If payroll falls on Wednesday and a large receipt is expected Friday, a positive Friday balance is not evidence that Wednesday is covered. Check daily balances around known due dates. Advance billing could move a real receipt earlier; entering a promise to pay in the spreadsheet does not.",
      "Nếu phải trả lương thứ Tư mà dự kiến thứ Sáu mới nhận khoản thu lớn, số dư thứ Sáu dương không chứng minh rằng thứ Tư có đủ tiền. Quanh các ngày đến hạn đã biết, hãy theo dõi số dư theo ngày. Thu tiền trước có thể đưa tiền thật về sớm hơn; ghi lời hứa trả tiền vào bảng tính thì không.",
    ),
    practice: [
      t(
        `Open the [four-week forecast inputs](${fintechPractice}/cash-forecast.csv) in a spreadsheet. The file uses VND, not millions of VND. Begin with 12 million VND cash and a reserve of 3 million. Add columns for opening and closing cash. Then copy the assumptions and delay the entire week 3 receipt to week 4; the scheduled week 4 receipt still arrives. Identify the first end-of-week reserve breach and how much additional cash would be required at that point to meet the reserve. Treat the weekly result as a signal to inspect dates, not proof that each day is funded.`,
        `Mở [dữ liệu dự báo bốn tuần](${fintechPractice}/cash-forecast.csv) trong bảng tính. Số trong tệp tính bằng đồng, không phải triệu đồng. Tiền đầu kỳ là 12 triệu, mức dự phòng là 3 triệu. Thêm cột số dư đầu và cuối tuần. Sau đó sao chép kịch bản và chuyển toàn bộ khoản thu tuần 3 sang tuần 4; khoản thu đã lên lịch ở tuần 4 vẫn về. Tìm tuần đầu tiên số dư cuối tuần thấp hơn dự phòng và tính số tiền cần bổ sung lúc đó để đủ mức dự phòng. Kết quả theo tuần là dấu hiệu cần xem lại ngày thu chi, không chứng minh từng ngày đều đủ tiền.`,
      ),
      t(
        "Base closing cash, in million VND: 4, 5, 6, 7. With the delay: 4, 5, −6, 7. Week 3 is the first breach. The temporary funding gap to restore the 3 million VND reserve is 9 million VND. Week 4 has the same modeled ending balance before any financing cost or change to operations because true receipts were moved, not lost. A negative projected balance flags an infeasible plan without action, not an available overdraft.",
        "Số dư cơ sở theo tuần, đơn vị triệu đồng: 4, 5, 6, 7. Khi chậm thu: 4, 5, −6, 7. Tuần 3 lần đầu xuống dưới ngưỡng. Để bù khoản thiếu tạm thời và giữ dự phòng 3 triệu đồng, cần thêm 9 triệu đồng. Số dư cuối tuần 4 vẫn bằng kịch bản cơ sở nếu chưa tính chi phí vốn hay thay đổi vận hành, vì tiền chỉ về muộn chứ không mất. Số dư dự kiến âm báo rằng kế hoạch không thực hiện được nếu không xử lý; đó không phải hạn mức thấu chi sẵn có.",
      ),
    ],
    reading: source(
      "https://openstax.org/books/entrepreneurship/pages/9-4-developing-startup-financial-statements-and-projections",
      "OpenStax Entrepreneurship, §9.4: cash flow and financial projections",
      t(
        "Distinguish the line that changes when a receipt moves from week 3 to week 4 from the line that records earned revenue.",
        "Chỉ ra dòng nào đổi khi khoản thu chuyển từ tuần 3 sang tuần 4, và dòng nào vẫn ghi nhận doanh thu dịch vụ.",
      ),
    ),
    check: [
      t(
        "A venture opens the week with 9 million VND. A 7 million VND bill is due Tuesday and a 6 million VND customer payment is expected Friday. The cash reserve is 4 million VND. What should the founder flag?",
        "Đầu tuần doanh nghiệp có 9 triệu đồng. Thứ Ba đến hạn chi 7 triệu, thứ Sáu dự kiến khách trả 6 triệu. Mức dự phòng là 4 triệu. Nhà sáng lập cần báo vấn đề gì?",
      ),
      t(
        "Tuesday falls 2 million VND below the reserve even though Friday closes above it.",
        "Thứ Ba thiếu 2 triệu đồng so với mức dự phòng dù thứ Sáu kết tuần trên ngưỡng.",
      ),
      t(
        "There is no shortage at any point because the weekly closing balance is 8 million VND.",
        "Không lúc nào thiếu vì số dư cuối tuần là 8 triệu đồng.",
      ),
      t(
        "Friday's 6 million VND should be added to Tuesday's opening cash because both are in one week.",
        "Cộng 6 triệu đồng của thứ Sáu vào tiền đầu ngày thứ Ba vì đều trong một tuần.",
      ),
    ],
    explanation: t(
      "Tuesday leaves 9 − 7 = 2 million VND, or 2 million below the reserve. Friday closes at 8 million only if the receipt arrives. Check the low point as well as the closing balance.",
      "Thứ Ba còn 9 − 7 = 2 triệu đồng, thấp hơn dự phòng 2 triệu. Thứ Sáu chỉ còn 8 triệu nếu tiền về đúng dự kiến. Phải xem cả điểm thấp nhất lẫn số dư cuối tuần.",
    ),
    minutes: 22,
    workshop: true,
  }),
  fintechLesson({
    key: "compare-acquisition-cost-with-cohort-payback",
    title: t(
      "Measure acquisition payback on the same customer cohort",
      "Đo thời gian thu hồi chi phí tìm khách trên cùng một nhóm",
    ),
    concept: t(
      "Customer acquisition cost (CAC) is acquisition spending divided by new customers meeting a defined milestone. For this lesson the milestone is a first paid subscription, not a signup. Payback is the first period when cumulative contribution from that acquired group covers its acquisition spending. Payback is not the same as total customer lifetime value, and contribution payback does not imply that cash has been collected.",
      "Chi phí có thêm khách hàng (CAC) bằng khoản chi để tìm khách chia cho số khách mới đạt một mốc đã định. Trong bài này, mốc là trả tiền cho kỳ dịch vụ đầu tiên, không phải đăng ký tài khoản. Chi phí được thu hồi ở kỳ đầu tiên mà tổng biên đóng góp lũy kế của chính nhóm mới đủ bù khoản chi đó. Thời gian thu hồi khác với giá trị trọn đời của khách; thu hồi theo biên đóng góp cũng không có nghĩa tiền đã thực thu.",
    ),
    method: t(
      "Define the channel, time window and first-payment rule. Include campaign and attributable onboarding costs once, not twice. Keep later subscribers from other campaigns out of the original group. For each renewal month, multiply the remaining active customers by the contribution per active customer, or sum actual customer-level contribution when it varies. Report 'not recovered within observation' rather than projecting every observed group will eventually pay back.",
      "Xác định kênh, thời gian và quy tắc tính khách trả tiền lần đầu. Tính chi phí chiến dịch và chi phí hướng dẫn ban đầu liên quan đúng một lần. Không đưa khách đến sau từ chiến dịch khác vào nhóm gốc. Ở mỗi tháng gia hạn, nhân số khách còn dùng với biên đóng góp mỗi khách, hoặc cộng đóng góp thực tế từng khách nếu mỗi người một mức. Nếu chưa đủ bù chi phí, ghi ‘chưa thu hồi trong thời gian theo dõi’, đừng mặc định nhóm nào rồi cũng thu hồi được.",
    ),
    worked: t(
      "A single campaign costs 2.4 million VND and brings 12 first-paying shops. CAC is 200,000 VND per new paying shop. Each active shop contributes 100,000 VND per month beyond variable costs. The original group has 12, 8 and 5 paying shops across three months, contributing 1.2 million, 800,000 and 500,000 VND. Cumulative contribution is 1.2, 2.0 and 2.5 million VND. Payback occurs in month 3, not month 2 as 200,000 ÷ 100,000 would suggest if all shops stayed.",
      "Một chiến dịch tốn 2,4 triệu đồng, có 12 quầy trả tiền lần đầu. CAC là 200.000 đồng mỗi quầy mới trả tiền. Mỗi quầy còn dùng đóng góp 100.000 đồng/tháng sau chi phí biến đổi. Nhóm ban đầu có 12, 8 rồi 5 quầy trả tiền trong ba tháng, lần lượt đóng góp 1,2 triệu, 800.000 và 500.000 đồng. Lũy kế là 1,2; 2,0 và 2,5 triệu đồng. Thu hồi chi phí ở tháng 3, không phải tháng 2 như phép chia 200.000 ÷ 100.000 nếu giả định mọi quầy đều ở lại.",
    ),
    variation: t(
      "A channel with cheaper acquisition can take longer to recover its spending if customers leave earlier or require more variable support. Keep the comparison window and definition of an acquired customer the same. Compare cash collected separately when customers pay on invoice.",
      "Kênh có chi phí tìm khách thấp hơn vẫn có thể thu hồi chậm hơn nếu khách rời đi sớm hoặc cần hỗ trợ tốn kém hơn. Giữ cùng khoảng thời gian so sánh và cùng định nghĩa khách mới. Nếu khách trả theo hóa đơn đến hạn, theo dõi riêng tiền đã thu.",
    ),
    practice: [
      t(
        "A second campaign costs 1.5 million VND and acquires 10 paying shops. It contributes 80,000 VND per active shop per month after variable costs. The original group has 10, 5 and 2 active shops over three months. Calculate CAC and the three monthly contributions. State whether the campaign recovered its cost by month 3, and say why adding 4 new shops from another campaign to month 3 is not allowed.",
        "Chiến dịch thứ hai tốn 1,5 triệu đồng, có 10 quầy mới trả tiền. Đóng góp sau chi phí biến đổi là 80.000 đồng mỗi quầy còn dùng mỗi tháng. Nhóm gốc có 10, 5 rồi 2 quầy còn dùng trong ba tháng. Tính CAC và đóng góp từng tháng. Kết luận đến tháng 3 đã thu hồi chưa và giải thích vì sao không được cộng 4 quầy mới từ chiến dịch khác vào tháng 3.",
      ),
      t(
        "CAC is 150,000 VND. Monthly contributions are 800,000, 400,000 and 160,000 VND. Together they are 1,360,000 VND, leaving 140,000 VND unrecovered at month 3. Adding other customers would mix spending from one campaign with contributions earned by another.",
        "CAC là 150.000 đồng. Đóng góp từng tháng là 800.000, 400.000 và 160.000 đồng. Tổng là 1.360.000 đồng, còn thiếu 140.000 đồng ở tháng 3. Nếu cộng quầy khác, ta lấy đóng góp của chiến dịch này để bù chi phí của chiến dịch kia.",
      ),
    ],
    reading: source(
      "https://www.oreilly.com/library/view/running-lean-3rd/9781098108762/ch03.html",
      "Running Lean, chapter 3: Stress Test Your Idea for Viability",
      t(
        "Identify which assumptions about customer throughput and retention would have to hold before increasing spending in this case.",
        "Xác định các giả định về số khách mới và tỷ lệ giữ chân cần kiểm chứng trước khi tăng chi phí trong tình huống này.",
      ),
    ),
    check: [
      t(
        "A team divides campaign spend by 100 form submissions to estimate CAC, but only 12 distinct shops became paying customers. Which denominator matches the stated first-payment rule?",
        "Nhóm chia chi phí cho 100 lượt gửi biểu mẫu để ước tính CAC, nhưng chỉ có 12 quầy khác nhau đã trả tiền. Mẫu số nào đúng với quy tắc tính theo lần trả tiền đầu tiên?",
      ),
      t(
        "12 distinct first-paying shops.",
        "12 quầy khác nhau đã trả tiền lần đầu.",
      ),
      t(
        "100 submissions, whether or not they paid.",
        "100 lượt gửi, bất kể đã trả tiền hay chưa.",
      ),
      t(
        "112, the sum of submissions and paying shops.",
        "112, tổng số lượt gửi và số quầy trả tiền.",
      ),
    ],
    explanation: t(
      "The numerator belongs to one campaign; the denominator counts distinct acquired customers at its declared payment milestone. Signups describe another stage and can be checked separately.",
      "Tử số là chi phí của một chiến dịch. Mẫu số đếm khách mới không trùng đã đạt mốc trả tiền của chiến dịch đó. Đăng ký là bước khác, cần đo riêng.",
    ),
    minutes: 20,
  }),
];
