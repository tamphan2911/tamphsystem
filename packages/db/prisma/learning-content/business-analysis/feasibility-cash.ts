import { baLesson, baPractice, chapter, t } from "./model";

export const feasibilityCash = [
  baLesson({
    key: "find-the-largest-interim-funding-shortfall",
    title: t(
      "Check whether the cash arrives before the bills",
      "Kiểm tra có đủ tiền vào lúc phải thanh toán",
    ),
    minutes: 30,
    concept: t(
      "Value and liquidity answer different questions. A project can have positive net present value and still run out of cash before receipts arrive. The interim funding gap is the largest amount by which the dated cash balance falls below the minimum reserve. A period-end total can conceal an earlier shortfall inside that period.",
      "Giá trị đầu tư và khả năng thanh toán trả lời hai câu hỏi khác nhau. Phương án có giá trị hiện tại ròng dương vẫn có thể thiếu tiền trước khi thu được. Phần vốn cần bổ sung là mức thiếu lớn nhất của số dư tiền so với mức dự trữ tối thiểu tại các mốc phải kiểm. Chỉ nhìn số dư cuối kỳ có thể bỏ qua một lúc thiếu tiền ở giữa kỳ.",
    ),
    method: t(
      "Use the actual dates of cash movements, not the dates a contract is signed. Start with the cash specifically available to the initiative. Add receipts and subtract payments in the order they clear. Compare every balance, including the opening balance, with the reserve. If a receipt and payment share a date, verify which happens first when intraday timing matters.",
      "Dùng ngày thực thu, thực chi, không dùng ngày ký hợp đồng thay thế. Bắt đầu từ số tiền thực sự dành cho phương án. Cộng thu và trừ chi theo thứ tự tiền về, tiền đi. So từng số dư, cả số đầu kỳ, với mức dự trữ. Nếu thu và chi cùng ngày mà thứ tự có thể gây thiếu tiền, hãy xác minh khoản nào thực hiện trước.",
    ),
    reading: chapter(
      9,
      "Assessing feasibility",
      t(
        "Compare the financial feasibility constraint with the value test used in investment appraisal.",
        "So điều kiện có tiền đúng hạn với phép đánh giá giá trị đầu tư.",
      ),
      [
        51,
        "Analyze Potential Value and Recommend Solution",
        t(
          "Identify what other evidence a recommendation needs beyond its expected value.",
          "Tìm loại bằng chứng cần có khi đề xuất, ngoài con số giá trị kỳ vọng.",
        ),
      ],
    ),
    worked: t(
      "| Event | Movement, million VND | Balance after event |\n| --- | ---: | ---: |\n| Opening cash | — | 28 |\n| Day 1 setup | −15 | 13 |\n| Day 4 training | −12 | 1 |\n| Day 12 reimbursement | +26 | 27 |\n\nThe required reserve is 5 million VND at all times. Day 4 leaves only 1 million, so the base case needs at least 4 million of confirmed bridge funding available by day 4. The positive closing balance of 27 million does not cure the breach.",
      "| Mốc | Khoản thu chi, triệu đồng | Số dư sau mốc |\n| --- | ---: | ---: |\n| Tiền đầu kỳ | — | 28 |\n| Ngày 1: thiết lập | −15 | 13 |\n| Ngày 4: tập huấn | −12 | 1 |\n| Ngày 12: nhận khoản hoàn | +26 | 27 |\n\nPhải giữ ít nhất 5 triệu đồng mọi lúc. Ngày 4 chỉ còn 1 triệu, nên theo kịch bản cơ sở phải có nguồn bù ít nhất 4 triệu đã xác nhận trước lúc chi ngày 4. Số dư cuối kỳ 27 triệu không xóa được lần thiếu tiền đó.",
    ),
    variation: t(
      "Shifting the training payment to day 13 removes the original shortfall if the reimbursement clears on day 12. It does not remove the risk of a late receipt. Test at least one delayed collection date before relying on the negotiated schedule.",
      "Dời khoản tập huấn sang ngày 13 tránh thiếu tiền nếu khoản hoàn thực về ngày 12. Rủi ro thu chậm vẫn còn. Hãy thử ít nhất một ngày thu muộn hơn trước khi kết luận lịch mới đủ chắc.",
    ),
    practice: [
      t(
        "Start at 35 million with a 10 million reserve. Pay 18 on day 2 and 12 on day 5; receive 30 on day 9. Check every balance and find how much funding is needed by day 5.",
        "Bắt đầu với 35 triệu và phải giữ 10 triệu dự trữ. Chi 18 vào ngày 2, chi 12 ngày 5, thu 30 ngày 9. Tính từng số dư rồi xác định cần bổ sung bao nhiêu trước ngày 5.",
      ),
      t(
        "Balances are 35, 17, 5 and 35 million. The lowest balance is 5 million on day 5, so the minimum addition is 10 − 5 = 5 million by that payment.",
        "Các số dư lần lượt là 35, 17, 5 và 35 triệu. Thấp nhất 5 triệu vào ngày 5, nên phải có thêm tối thiểu 10 − 5 = 5 triệu trước lúc chi.",
      ),
    ],
    check: [
      t(
        "What proves that there is no interim cash gap?",
        "Bằng chứng nào cho thấy không có lúc thiếu tiền?",
      ),
      t(
        "The lowest verified balance is at least the required reserve.",
        "Số dư thấp nhất đã kiểm vẫn bằng hoặc cao hơn mức dự trữ.",
      ),
      t("The closing balance is positive.", "Số dư cuối kỳ dương."),
      t(
        "The benefits exceed the total undiscounted costs.",
        "Tổng lợi ích lớn hơn tổng chi phí chưa chiết khấu.",
      ),
    ],
  }),
  baLesson({
    key: "compare-flexibility-when-investment-is-delayed",
    title: t(
      "Compare staged spending with an irreversible commitment",
      "So chi theo từng bước với cam kết không thể rút lại",
    ),
    minutes: 31,
    concept: t(
      "A staged commitment spends part of the budget now and makes a later decision after observing defined evidence. Its benefit is avoiding a larger loss when the evidence is poor. Its disadvantages include the first-stage cost, slower benefit and the possibility that the evidence does not resolve the question. An upfront commitment may cost less if demand is known, but it leaves less room to change course.",
      "Cam kết theo giai đoạn chỉ chi một phần trước và dùng bằng chứng đã định để quyết có chi tiếp không. Lợi thế là tránh được khoản lỗ lớn hơn nếu kết quả thử không tốt. Đổi lại, phải trả tiền thử, lợi ích đến muộn hơn và kết quả thử có thể chưa đủ trả lời. Chi hết ngay có thể rẻ hơn nếu đã biết rõ nhu cầu, nhưng sau đó khó đổi phương án.",
    ),
    method: t(
      "Specify the stop and continue conditions before spending. Build a table of net outcomes for each plausible state, including the trial cost and any delay. Compare each strategy under the same evidence assumptions and horizon; give the decision owner the downside as well as the weighted average if credible probabilities are available.",
      "Chốt điều kiện dừng hay làm tiếp trước khi chi. Lập bảng kết quả ròng theo từng tình huống, tính cả tiền thử và tổn thất do chậm. So các phương án theo cùng kỳ và giả định bằng chứng. Nếu có xác suất đáng tin, trình cả mức bất lợi và kết quả kỳ vọng, không chỉ đưa số trung bình.",
    ),
    worked: t(
      "An immediate rollout nets +40 million VND if uptake is high and −30 million if uptake is low. A trial costing 8 million distinguishes the two states in this simplified example. If uptake is high, delayed rollout then nets +32 million before deducting trial cost; if low, stop and lose only the trial's 8 million. The staged net outcomes are therefore +24 and −8. For equal probabilities, immediate expected value is 5 million and staged value is 8 million. Under an approved loss limit of 20 million, rollout is also infeasible as proposed in the low state.",
      "Triển khai ngay cho kết quả ròng +40 triệu đồng nếu nhiều người dùng và −30 triệu nếu ít người dùng. Trong ví dụ đơn giản này, buổi thử tốn 8 triệu và phân biệt được hai tình huống. Nếu nhiều người dùng, triển khai muộn cho +32 triệu trước khi trừ tiền thử. Nếu ít, dừng và chỉ mất 8 triệu. Phương án theo giai đoạn vì vậy cho +24 hoặc −8 triệu. Với hai tình huống có xác suất ngang nhau, kỳ vọng là 5 triệu nếu làm ngay và 8 triệu nếu thử trước. Nếu mức lỗ tối đa cho phép là 20 triệu, phương án làm ngay còn không đáp ứng điều kiện ở tình huống nhu cầu thấp.",
    ),
    variation: t(
      "If the trial can give misleading results or many candidates lack time to take part, its apparent value is overstated. Decide what counts as inconclusive and whether to stop, collect better evidence, or request a new decision.",
      "Nếu đợt thử dễ cho kết quả sai hoặc nhiều người không có thời gian tham gia, lợi ích của việc thử có thể bị đánh giá quá cao. Chốt thế nào là chưa đủ kết luận, khi đó dừng, lấy thêm bằng chứng hay xin quyết định lại.",
    ),
    practice: [
      t(
        "Use the same outcomes but let uptake be high with probability 75%. Calculate both expected values and explain what the loss limit changes.",
        "Giữ các kết quả như trên nhưng xác suất nhiều người dùng là 75%. Tính hai giá trị kỳ vọng rồi giải thích giới hạn lỗ thay đổi kết luận ra sao.",
      ),
      t(
        "Immediate: 0.75×40 + 0.25×(−30) = 22.5 million. Staged: 0.75×24 + 0.25×(−8) = 16 million. Immediate has greater expected value but still breaches the 20 million loss limit in the low state.",
        "Làm ngay: 0,75×40 + 0,25×(−30) = 22,5 triệu. Thử trước: 0,75×24 + 0,25×(−8) = 16 triệu. Làm ngay có kỳ vọng cao hơn nhưng vẫn vượt mức lỗ cho phép 20 triệu ở tình huống ít người dùng.",
      ),
    ],
    check: [
      t(
        "Which result supports staging even when immediate rollout has higher expected value?",
        "Khi làm ngay có kỳ vọng cao hơn, kết quả nào vẫn ủng hộ chi theo giai đoạn?",
      ),
      t(
        "Only staging stays within the mandatory downside limit.",
        "Chỉ phương án theo giai đoạn không vượt giới hạn lỗ bắt buộc.",
      ),
      t(
        "The first-stage cost is omitted from the comparison.",
        "Không tính tiền thử khi so sánh.",
      ),
      t(
        "A trial never delays the benefits.",
        "Thử trước thì lợi ích không bao giờ đến muộn.",
      ),
    ],
  }),
  baLesson({
    key: "audit-the-payment-timetable-under-late-receipts",
    title: t(
      "Workshop: Reconcile a base and delayed cash timetable",
      "Thực hành: Đối chiếu lịch tiền cơ sở và khi thu chậm",
    ),
    minutes: 38,
    workshop: true,
    concept: t(
      "A cash timetable must use chronological cash events. A sensitivity case changes a stated assumption and keeps other inputs comparable. Moving a receipt between weeks may leave total receipts and final cash unchanged while raising the amount that must be financed earlier.",
      "Lịch dòng tiền phải sắp các khoản thực thu, thực chi đúng thứ tự. Phân tích độ nhạy là thay một giả định đã nêu và giữ các đầu vào khác để so được. Dời tuần nhận một khoản có thể không đổi tổng thu và số dư cuối, nhưng làm tăng số tiền phải có sớm hơn.",
    ),
    method: t(
      "Download [the River Campus timetable](" +
        baPractice +
        "/feasibility-cash-timetable.csv). Amounts are in million VND; negative numbers are payments. Import it into Excel or LibreOffice Calc or copy the rows onto paper. Opening cash is 42 million; reserve is 8 million. For each scenario sort by week and event order, calculate balance after each event, then calculate MAX(0, 8 − balance). Retain the row with the largest gap and the first row that breaches the reserve.",
      "Tải [lịch dòng tiền cơ sở River](" +
        baPractice +
        "/feasibility-cash-timetable.csv). Đơn vị triệu đồng; số âm là khoản chi. Mở trong Excel, LibreOffice Calc hoặc chép từng dòng ra giấy. Tiền đầu kỳ 42 triệu, dự trữ bắt buộc 8 triệu. Với mỗi kịch bản, sắp theo tuần rồi theo thứ tự trong tuần, tính số dư sau từng khoản và lấy MAX(0; 8 − số dư). Giữ lại dòng thiếu cao nhất và dòng đầu tiên xuống dưới 8 triệu.",
    ),
    worked: t(
      "In the base case, pay 20 in week 1 (balance 22), then 14 in week 2 (balance 8). In week 3, the 18 receipt clears before the 10 payment, leaving 26 then 16. In week 4 pay 6, leaving 10. The week-5 receipt of 24 leaves 34. There is no shortfall. In the delayed case, week 3 pays 10 without receiving 18, leaving −2. Week 4 pays 6, leaving −8. Week 5 receives both amounts and ends at 34. The first reserve shortfall is 10 in week 3; the maximum is 16 in week 4.",
      "Kịch bản cơ sở: tuần 1 chi 20, còn 22; tuần 2 chi 14, còn 8. Tuần 3 thu 18 trước khi chi 10, nên còn 26 rồi 16. Tuần 4 chi 6, còn 10. Tuần 5 thu 24, còn 34. Không lúc nào thiếu. Kịch bản thu chậm: tuần 3 chi 10 mà chưa thu 18, số dư còn −2. Tuần 4 chi 6, còn −8. Tuần 5 mới thu cả hai khoản, kết thúc ở 34. Thiếu dự trữ lần đầu 10 triệu trong tuần 3, và thiếu nhiều nhất 16 triệu trong tuần 4.",
    ),
    variation: t(
      "If the week-3 payment leaves before the receipt even in the base case, intermediate cash falls from 8 to −2 before recovering to 16. A positive week-end number hides this 10 million gap. Confirm the receipt time rather than assuming the spreadsheet row order will hold.",
      "Nếu ngay trong kịch bản cơ sở, khoản chi tuần 3 đi trước khoản thu, số dư rơi từ 8 xuống −2 rồi mới lên 16. Chỉ nhìn cuối tuần sẽ bỏ sót mức thiếu 10 triệu. Cần xác nhận thời điểm tiền về chứ không mặc định đúng thứ tự trong bảng.",
    ),
    practice: [
      t(
        "The supplier agrees to move the week-4 payment of 6 to week 5 after both receipts. Update only that event in the delayed case. What is the remaining gap and when must it be covered?",
        "Nhà cung cấp đồng ý dời khoản chi 6 của tuần 4 sang tuần 5, sau cả hai khoản thu. Chỉ đổi dòng đó trong kịch bản thu chậm. Còn thiếu bao nhiêu và phải có tiền bù vào lúc nào?",
      ),
      t(
        "The balance still falls to −2 in week 3 and stays there until week 5. Maximum funding need is 8 − (−2) = 10 million, available before the week-3 payment. Closing cash is still 34. Do not recommend rollout unless the early funding or another approved timing change is confirmed.",
        "Tuần 3 vẫn xuống −2 và giữ mức đó tới lúc thu ở tuần 5. Cần bù tối đa 8 − (−2) = 10 triệu trước khoản chi tuần 3. Cuối kỳ vẫn còn 34. Chỉ đề nghị triển khai khi nguồn bù sớm hoặc việc dời lịch đã được duyệt và xác nhận.",
      ),
    ],
    check: [
      t(
        "What changes between the original base and delayed timetables?",
        "Lịch cơ sở và lịch thu chậm ban đầu khác nhau ở kết quả nào?",
      ),
      t(
        "The peak funding need changes even though closing cash is the same.",
        "Mức tiền cần bù cao nhất thay đổi dù số dư cuối kỳ bằng nhau.",
      ),
      t(
        "Closing cash drops by the entire delayed receipt.",
        "Số dư cuối giảm đúng bằng khoản thu chậm.",
      ),
      t(
        "There is no gap if the reserve is met at the end of week 5.",
        "Không thiếu lúc nào nếu cuối tuần 5 đủ mức dự trữ.",
      ),
    ],
  }),
];
