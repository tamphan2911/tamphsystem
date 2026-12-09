import {
  macroTwoLesson as lesson,
  macroTwoPractice,
  t,
  type MacroTwoModule,
} from "./model";

export const macroTwoDemand = {
  key: "demand",
  title: t(
    "Household consumption and private investment",
    "Tiêu dùng hộ gia đình và đầu tư tư nhân",
  ),
  lessons: [
    lesson({
      key: "income-news",
      title: t(
        "Separate today's income from resources over time",
        "Phân biệt thu nhập kỳ này với nguồn lực nhiều kỳ",
      ),
      minutes: 22,
      concept: t(
        "A household deciding what to spend today cares about income now, expected income later, assets, and access to credit. A temporary bonus is not the same as a lasting rise in pay. This two-period model is a way to organize that comparison; it does not assume every household knows its future income or wants exactly equal spending in real life.",
        "Khi quyết định chi bao nhiêu hôm nay, hộ gia đình cân nhắc thu nhập hiện tại, thu nhập dự kiến, tài sản và khả năng vay. Một khoản thưởng có một lần khác với tăng lương lâu dài. Mô hình hai kỳ giúp tách hai trường hợp; ngoài thực tế, hộ không biết chắc thu nhập tương lai và không nhất thiết muốn chi đều hai kỳ.",
      ),
      method: t(
        "With no starting assets, no interest, and no value left at the end of period two, total consumption equals total income: C₁ + C₂ = Y₁ + Y₂. For this lesson suppose the household wants equal consumption and can borrow or save freely. Then each period's consumption is half the total. Savings in period one are Y₁ − C₁; a negative amount is borrowing.",
        "Giả sử không có tài sản ban đầu, lãi suất bằng 0 và không để lại tài sản sau kỳ hai. Tổng tiêu dùng bằng tổng thu nhập: C₁ + C₂ = Y₁ + Y₂. Trong bài, hộ muốn tiêu dùng bằng nhau qua hai kỳ và được vay hoặc gửi tiết kiệm tự do. Mỗi kỳ chi một nửa tổng thu nhập. Tiết kiệm kỳ một bằng Y₁ − C₁; kết quả âm là khoản vay.",
      ),
      worked: t(
        "Base income is 60 in each period. A one-time bonus of 20 today gives incomes of 80 and 60. Consumption is 70 in each period, so the household spends 10 more today and saves 10. Next period, it uses those savings to supplement income. The immediate spending response is half the bonus under these assumptions.",
        "Thu nhập gốc là 60 mỗi kỳ. Có thưởng một lần 20 ngay kỳ này thì thu nhập hai kỳ là 80 và 60. Hộ chi 70 mỗi kỳ: chi thêm 10 ngay kỳ này và để dành 10. Kỳ sau, hộ dùng số dành dụm để bù vào thu nhập. Với các giả định trên, khoản chi tăng ngay bằng nửa tiền thưởng.",
      ),
      variationTitle: t("A pay increase that lasts", "Tăng lương ở cả hai kỳ"),
      variation: t(
        "An increase of 20 in each period instead gives income of 80 and 80, so consumption rises by 20 in each period. Both cases have today's income of 80, but future income differs. Before interpreting spending data, ask whether the income change was expected and whether households think it will persist.",
        "Nếu tăng 20 ở cả hai kỳ thì thu nhập là 80 và 80, nên tiêu dùng tăng 20 mỗi kỳ. Thu nhập kỳ này đều bằng 80 ở hai tình huống, nhưng thu nhập kỳ sau khác nhau. Trước khi đọc số liệu chi tiêu, hãy hỏi người dân đã biết trước khoản tăng chưa và có cho rằng nó sẽ kéo dài không.",
      ),
      practice: [
        t(
          "Keep current income at 60. A credible job offer raises only next-period income to 90. Under free borrowing, compute both consumption values and the current-period loan. Has cash income today changed?",
          "Giữ thu nhập kỳ này ở 60. Một lời mời làm việc đáng tin cậy làm thu nhập kỳ sau tăng lên 90. Nếu được vay tự do, tính tiêu dùng mỗi kỳ và khoản phải vay kỳ này. Tiền thực nhận hôm nay đã đổi chưa?",
        ),
        t(
          "Total income becomes 150; equal consumption is 75 in each period. The household borrows 15 today against its later income. The news changes expected resources without putting more cash in the household's hands today. This distinction matters when borrowing is limited.",
          "Tổng thu nhập là 150, nên hộ chi 75 mỗi kỳ. Hộ vay 15 kỳ này dựa vào thu nhập kỳ sau. Tin mới làm nguồn lực kỳ vọng tăng chứ chưa đem thêm tiền mặt về hôm nay. Phân biệt này quan trọng khi hộ không vay được tùy ý.",
        ),
      ],
      check: [
        t(
          "What differs between the bonus and the lasting raise when today's income is 80 in both?",
          "Tiền thưởng và tăng lương kéo dài khác nhau ở đâu khi thu nhập hôm nay đều là 80?",
        ),
        1,
        t(
          "The purchasing power of today's currency in the example",
          "Sức mua của đồng tiền hôm nay trong ví dụ",
        ),
        t(
          "Expected future income and the amount available across periods",
          "Thu nhập kỳ vọng kỳ sau và tổng nguồn lực qua các kỳ",
        ),
        t("The borrowing rate in the example", "Lãi suất vay trong ví dụ"),
      ],
      reading: {
        path: "03-aggregate-demand-09-smooth-consumption.html",
        label: "§3.9, consumption smoothing",
        task: t(
          "Find an example where current income and typical spending move differently, and identify how the gap is financed.",
          "Tìm một ví dụ thu nhập hiện tại và mức chi thường xuyên thay đổi khác nhau, rồi xác định khoản thiếu được bù bằng gì.",
        ),
      },
    }),
    lesson({
      key: "borrowing-lab",
      title: t(
        "Borrowing constraints and consumption smoothing",
        "Vì sao giới hạn vay làm tiêu dùng khó ổn định?",
      ),
      minutes: 24,
      lab: "macro-two-consumption",
      concept: t(
        "Two households can have the same income today and tomorrow but make different spending choices if only one can borrow. A borrowing limit restricts what is attainable, even if incomes and preferences are unchanged. The experiment below holds all those other inputs fixed.",
        "Hai hộ có thể nhận cùng mức thu nhập hôm nay và kỳ sau nhưng chi tiêu khác nhau nếu một hộ vay được nhiều hơn. Giới hạn vay làm hẹp tập lựa chọn dù thu nhập và sở thích không đổi. Thí nghiệm bên dưới giữ nguyên các yếu tố còn lại.",
      ),
      method: t(
        "Income is 30 now and 90 next period. The two-period budget at zero interest is C₁ + C₂ = 120. The household would choose 60 in each period without a limit. A cap L on borrowing imposes C₁ ≤ 30 + L. For the assumed preference for balance, chosen C₁ is the smaller of 60 and 30 + L; C₂ is what remains after repayment. The vertical line marks the cap. Budget points farther right are infeasible at that cap.",
        "Thu nhập kỳ này là 30, kỳ sau 90. Với lãi suất 0, ngân sách hai kỳ là C₁ + C₂ = 120. Nếu không có giới hạn, hộ muốn chi 60 mỗi kỳ. Trần vay L đòi C₁ ≤ 30 + L. Vì hộ thích chi đều, C₁ được chọn là số nhỏ hơn giữa 60 và 30 + L; C₂ là phần còn lại sau khi trả nợ. Đường đứng đánh dấu giới hạn: điểm ngân sách nằm xa hơn về bên phải không thực hiện được.",
      ),
      worked: t(
        "At L = 15, the household borrows 15 and spends 45 now and 75 next period. At L = 30 it borrows 30 and spends 60 in each period. Move the slider from 15 to 30 and track the chosen point on the budget line. The line itself does not shift because lifetime income and the real interest rate have not changed.",
        "Khi L = 15, hộ vay 15, chi 45 kỳ này và 75 kỳ sau. Khi L = 30, hộ vay 30 và chi 60 mỗi kỳ. Kéo thanh từ 15 lên 30 và theo dõi điểm được chọn trên đường ngân sách. Bản thân đường ngân sách không dịch vì tổng thu nhập hai kỳ và lãi suất thực không thay đổi.",
      ),
      variationTitle: t(
        "When the cap no longer binds",
        "Khi trần vay không còn ràng buộc",
      ),
      variation: t(
        "At L = 40, the right-hand limit moves again, but chosen consumption remains 60 and actual borrowing remains 30. A looser credit rule changes spending only if the old rule prevented the household from choosing what it wanted. The graph does not say what credit price banks would quote if they expanded access.",
        "Khi L = 40, giới hạn bên phải dịch tiếp nhưng hộ vẫn chi 60 và chỉ vay 30. Nới hạn mức làm chi tiêu đổi khi mức cũ đã ngăn hộ chọn phương án mong muốn. Hình không dự báo lãi vay mà ngân hàng sẽ chào nếu mở rộng tín dụng.",
      ),
      practice: [
        t(
          "Set L = 10. Find both consumption amounts. Then imagine the government pays a one-time transfer of 6 now, with the loan limit unchanged and no change in future income. Calculate the two spending amounts again. Is the current-period response the same as for an unconstrained household?",
          "Đặt L = 10 và tính mức chi hai kỳ. Sau đó giả sử chính phủ trợ cấp một lần 6 kỳ này, giữ hạn mức vay và thu nhập kỳ sau. Tính lại mức chi hai kỳ. Chi tiêu kỳ này phản ứng giống hộ không bị giới hạn vay không?",
        ),
        t(
          "Before the transfer, spending is 40 and 80. Afterwards resources total 126, desired equal spending is 63, and the cap is 36 + 10 = 46. Spending becomes 46 and 80. Current spending rises by the full 6. Without the binding cap, it would rise by half the transfer, or 3, in this model.",
          "Trước trợ cấp, hộ chi 40 và 80. Sau trợ cấp, tổng nguồn lực là 126, chi đều mong muốn là 63, nhưng trần chi hiện tại chỉ là 36 + 10 = 46. Hộ chi 46 và 80. Chi kỳ này tăng trọn 6. Nếu không bị giới hạn vay, chi kỳ này chỉ tăng nửa khoản trợ cấp, tức 3, theo mô hình.",
        ),
      ],
      check: [
        t(
          "What does the household actually borrow at L = 40?",
          "Tại L = 40, hộ thực sự vay bao nhiêu?",
        ),
        2,
        t(
          "40, because the limit is always reached",
          "40, vì lúc nào hộ cũng vay đến trần",
        ),
        t("0, because future income is high", "0, vì thu nhập tương lai cao"),
        t(
          "30, enough to reach the desired equal allocation",
          "30, vừa đủ để chi đều hai kỳ",
        ),
      ],
      reading: {
        path: "03-aggregate-demand-10-shocks-and-limits-to-consumption.html",
        label: "§3.10, limits to smoothing",
        task: t(
          "Identify a household that cannot offset an income loss by borrowing and compare it with the graph's binding-cap case.",
          "Tìm ví dụ hộ không thể vay để bù phần thu nhập mất, rồi so với trường hợp trần vay có ràng buộc trên hình.",
        ),
      },
    }),
    lesson({
      key: "investment-hurdle",
      title: t(
        "Expected sales and the investment threshold",
        "Doanh số kỳ vọng và ngưỡng đầu tư",
      ),
      minutes: 21,
      concept: t(
        "Investment varies because a firm pays now for uncertain future receipts. Small changes in expected sales or the financing cost can turn a marginal project from acceptable to unprofitable. Keeping the two changes separate also helps interpret whether investment moves along a fixed spending schedule or shifts the schedule itself.",
        "Đầu tư dễ biến động vì doanh nghiệp phải chi hôm nay cho khoản thu chưa chắc chắn trong tương lai. Doanh số kỳ vọng hoặc chi phí vốn đổi nhẹ cũng có thể khiến dự án sát ngưỡng từ có lãi thành không đáng làm. Tách hai yếu tố này giúp hiểu khi nào đầu tư thay đổi theo lãi suất trên cùng một đường và khi nào cả đường dịch chuyển.",
      ),
      method: t(
        "For a one-period project costing K today and paying expected real cash flow F next period, use NPV = F/(1 + r) − K with the real discount rate r as a decimal. Accept if NPV is positive within the toy model, decline if negative, and recognize indifference at zero before considering other constraints. Do not mix expected nominal cash flow with a real discount rate.",
        "Với dự án một kỳ tốn K hôm nay, thu dòng tiền thực kỳ vọng F vào kỳ sau, dùng NPV = F/(1 + r) − K với lãi suất chiết khấu thực r viết dạng thập phân. Mô hình chọn đầu tư nếu NPV dương, không đầu tư nếu âm; bằng 0 thì hai lựa chọn ngang nhau trước khi xét ràng buộc khác. Không chiết khấu dòng tiền danh nghĩa bằng lãi suất thực.",
      ),
      worked: t(
        "A cold-storage upgrade costs 100 and would yield 108 next period. With r = 5%, NPV is about 2.86. With the same receipts and r = 10%, NPV is about −1.82, so the firm declines. The break-even discount rate is 108/100 − 1 = 8%. These figures compare projects in constant-price units before risk and funding constraints.",
        "Nâng cấp kho lạnh tốn 100 và dự kiến thu 108 vào kỳ sau. Với r = 5%, NPV khoảng 2,86. Giữ khoản thu cũ nhưng tăng r lên 10%, NPV còn khoảng −1,82 nên doanh nghiệp không làm. Lãi suất hòa vốn là 108/100 − 1 = 8%. Các số đều theo giá cố định, chưa xét rủi ro hay giới hạn vốn.",
      ),
      variationTitle: t(
        "A change in expected sales at the same rate",
        "Doanh số kỳ vọng đổi khi lãi suất không đổi",
      ),
      variation: t(
        "Keep r at 10% but suppose a signed sales agreement lifts the expected receipt to 115, holding project cost fixed. NPV is about 4.55. The firm now invests at the same rate at which it previously declined. The change is in expected returns, so a model of planned investment would shift rather than move along the old schedule.",
        "Giữ r = 10%, nhưng một hợp đồng bán hàng làm khoản thu kỳ vọng lên 115, chi phí đầu tư không đổi. NPV khoảng 4,55. Doanh nghiệp nay đầu tư tại đúng lãi suất mà trước đó đã từ chối. Vì khoản thu kỳ vọng đổi, đường đầu tư dự kiến phải dịch chứ không chỉ di chuyển dọc đường cũ.",
      ),
      practice: [
        t(
          "At r = 8%, find the minimum next-period cash flow that breaks even if installation delays make initial costs 105. Can you diagnose a change in output from this hurdle alone?",
          "Tại r = 8%, chi phí ban đầu lên 105 vì lắp đặt chậm. Tính khoản thu kỳ sau tối thiểu để hòa vốn. Chỉ nhìn ngưỡng này có biết sản lượng sẽ thay đổi bao nhiêu không?",
        ),
        t(
          "Break-even cash flow is 105 × 1.08 = 113.4. This is a project threshold, not the economy's output effect. We still need to know which other projects respond, how spending feeds into income, and whether production can expand.",
          "Khoản thu hòa vốn là 105 × 1,08 = 113,4. Đây là ngưỡng của một dự án, không phải tác động lên sản lượng toàn nền kinh tế. Cần biết thêm dự án nào khác phản ứng, chi tiêu làm thu nhập đổi ra sao và sản xuất có thể mở rộng không.",
        ),
      ],
      check: [
        t(
          "At a fixed rate, firms revise expected project sales upward. What changes in an investment-versus-interest chart?",
          "Lãi suất giữ nguyên nhưng doanh nghiệp nâng dự báo doanh số dự án. Đồ thị đầu tư theo lãi suất thay đổi thế nào?",
        ),
        0,
        t(
          "The investment schedule shifts at the original rate",
          "Đường đầu tư dịch tại cùng mức lãi suất",
        ),
        t(
          "It must be movement along the original schedule",
          "Chắc chắn chỉ di chuyển dọc đường cũ",
        ),
        t(
          "The discount rate must fall by the rise in sales",
          "Lãi suất chiết khấu phải giảm đúng bằng doanh số tăng",
        ),
      ],
      reading: {
        path: "03-aggregate-demand-12-investment-spending.html",
        label: "§3.12, investment spending",
        task: t(
          "Identify which reasons for investing can change planned expenditure without changing the interest rate.",
          "Xác định yếu tố nào có thể làm chi đầu tư dự kiến đổi dù lãi suất giữ nguyên.",
        ),
      },
    }),
    lesson({
      key: "household-brief",
      title: t(
        "Spending brief: who receives the same transfer?",
        "Bản phân tích chi tiêu: cùng trợ cấp nhưng trả cho ai?",
      ),
      minutes: 30,
      workshop: true,
      concept: t(
        "When households differ in liquidity, the same transfer can produce different initial consumption. Compare its distribution before applying an aggregate spending multiplier. This two-household example models one immediate round only; borrowing changes are financing, not additional purchases by themselves.",
        "Khi khả năng xoay tiền của các hộ khác nhau, cùng tổng trợ cấp có thể tạo ra mức tiêu dùng ban đầu khác nhau. Hãy so cách phân bổ trợ cấp trước khi áp dụng số nhân. Ví dụ hai hộ chỉ tính vòng chi đầu; khoản vay thay đổi là cách tài trợ, không tự nó là chi tiêu tăng thêm.",
      ),
      method: t(
        `[Download the household scenario CSV](${macroTwoPractice}/household-scenarios.csv). The rows compare the allocation of one transfer across the same two households. Add today's transfer to current income. Equal desired spending is half of total income; actual current spending is the smaller of that amount and current income plus the borrowing limit. Next-period spending is total resources minus current spending. Assume zero interest and no starting assets.`,
        `[Tải bảng tình huống hộ gia đình](${macroTwoPractice}/household-scenarios.csv). Các dòng so cách chia cùng khoản trợ cấp cho hai hộ. Cộng trợ cấp kỳ này vào thu nhập hiện tại. Mức chi đều mong muốn là nửa tổng thu nhập; mức chi thực hiện kỳ này là số nhỏ hơn giữa mức đó và thu nhập hiện tại cộng trần vay. Chi kỳ sau là tổng nguồn lực trừ chi kỳ này. Giả sử không có tài sản ban đầu và lãi suất bằng 0.`,
      ),
      worked: t(
        "With no transfer, household L has income 30 and 90, a borrowing cap of 10, and spends 40 now. Household U also has 30 and 90, but with a cap of 50 spends 60 now. If L receives the entire transfer of 12, it spends 52 now and still borrows 10. U remains at 60. Total initial spending rises from 100 to 112; future spending is unchanged. This does not establish a fiscal multiplier; it gives one channel of the first-round change.",
        "Không trợ cấp: hộ L có thu nhập 30 và 90, trần vay 10, nên chi 40 kỳ này. Hộ U cũng có 30 và 90 nhưng trần vay 50 nên chi 60. Nếu L nhận cả khoản trợ cấp 12 thì chi lên 52 và vẫn vay 10. U vẫn chi 60. Tổng chi ban đầu tăng từ 100 lên 112; chi kỳ sau không đổi. Đây mới là một phần cơ chế ở vòng đầu, chưa phải số nhân tài khóa.",
      ),
      variationTitle: t(
        "The total program cost stays the same",
        "Tổng chi ngân sách vẫn như cũ",
      ),
      variation: t(
        "Give all 12 to U instead. Its desired spending is now 66 each period, and it can borrow 24 to reach that amount. L stays at 40, so total spending now is 106. Total public cost remains 12. The six-unit difference in initial demand comes from how recipients smooth consumption and whether the cap binds.",
        "Nếu U nhận toàn bộ 12, hộ muốn chi 66 mỗi kỳ và có thể vay 24 để đạt mức đó. L vẫn chi 40, nên tổng chi hiện tại là 106. Ngân sách vẫn chi 12. Chênh lệch 6 ở cầu ban đầu do cách các hộ phân bổ tiêu dùng và mức trần vay có thực sự ràng buộc hay không.",
      ),
      practice: [
        t(
          "For the `split` rows, calculate total current spending, the first-round increase over the baseline, and who still hits the borrowing limit. Could a population-wide average from these two households replace data on how many real recipients are constrained?",
          "Với hai dòng `split`, tính tổng chi tiêu kỳ này, mức tăng vòng đầu so với ban đầu và hộ nào vẫn chạm trần vay. Có thể lấy bình quân của hai hộ thay cho số liệu về bao nhiêu người nhận trợ cấp đang bị giới hạn vay không?",
        ),
        t(
          "Each gets 6. L spends 36 + 10 = 46, below its desired 63, while U spends 63 and borrows 27, less than its cap. Total spending is 109, up 9. The average is specific to the two assigned households and their constraints. It does not reveal the mix of households or substitute for data on borrowing limits and wealth.",
          "Mỗi hộ nhận 6. L chi 36 + 10 = 46, thấp hơn mức muốn chi 63; U chi 63 và vay 27, chưa chạm trần. Tổng chi bằng 109, tăng 9. Mức bình quân chỉ đúng với hai hộ và ràng buộc đã cho. Nó không cho biết cơ cấu hộ ngoài thực tế và không thay thế số liệu về khả năng vay hay tài sản.",
        ),
      ],
      check: [
        t(
          "What makes the initial response of the same 12-unit transfer differ across the two cases?",
          "Vì sao cùng khoản trợ cấp 12 nhưng chi tiêu ban đầu tăng khác nhau?",
        ),
        1,
        t(
          "The program costs more in the high-spending case",
          "Chương trình tốn hơn trong trường hợp chi tăng nhiều",
        ),
        t(
          "The borrowing cap stops one household from smoothing in the same way",
          "Trần vay làm một hộ không thể dàn đều chi tiêu như hộ còn lại",
        ),
        t(
          "The example uses different interest rates for the two households",
          "Ví dụ dùng hai lãi suất khác nhau cho hai hộ",
        ),
      ],
    }),
  ],
} satisfies MacroTwoModule;
