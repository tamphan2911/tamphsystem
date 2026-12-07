import { deepen, p, type ReadingExpansion } from "../reading-depth";

export const foundationsDepth = {
  "research-methods-finance-banking-analysis-crosstab": deepen(
    p(
      "A cross-tabulation puts one categorical variable on each axis. Counts answer how many observations appear in a cell. Percentages answer how large the cell is relative to a chosen reference group. A row percent and a column percent can both be correct yet answer different questions.",
      "Bảng chéo đặt một biến phân loại trên mỗi trục. Số đếm trả lời có bao nhiêu quan sát trong ô. Tỷ lệ trả lời ô lớn thế nào so với nhóm tham chiếu đã chọn. Phần trăm theo hàng và theo cột có thể đều đúng nhưng trả lời câu hỏi khác nhau.",
    ),
    p(
      "Put reminder status in rows and early repayment in columns. For the repayment rate among recipients, divide recipient early repayments by all recipients with known repayment status. Keep unknown outcomes visible as a separate count if present, and state whether they are excluded from the rate.",
      "Đặt trạng thái nhắc theo hàng và trả sớm theo cột. Để tính tỷ lệ trả sớm trong nhóm nhận nhắc, chia số trả sớm của nhóm cho mọi người nhận nhắc có kết quả đã biết. Nếu có kết quả chưa biết thì báo riêng và nêu có loại khỏi tỷ lệ không.",
    ),
    p(
      "| Group | Paid early | Not early | Known total | Share early |\n| --- | ---: | ---: | ---: | ---: |\n| Received reminder | 30 | 70 | 100 | 30% |\n| No reminder | 20 | 30 | 50 | 40% |\n\nThe recipient group is bigger, so it can have more early payments despite the lower within-group rate. Dividing 30 by the 50 total early payers instead answers what share of early payers received a reminder.",
      "| Nhóm | Trả sớm | Không sớm | Tổng đã biết | Tỷ lệ sớm |\n| --- | ---: | ---: | ---: | ---: |\n| Nhận nhắc | 30 | 70 | 100 | 30% |\n| Không nhận nhắc | 20 | 30 | 50 | 40% |\n\nNhóm nhận nhắc lớn hơn nên có thể có nhiều ca trả sớm hơn dù tỷ lệ nội nhóm thấp. Chia 30 cho tổng 50 người trả sớm lại trả lời bao nhiêu phần người trả sớm đã nhận nhắc.",
    ),
    p(
      "If reminders were sent mostly to high-risk borrowers, the groups may not be comparable at baseline. Compare rates within relevant risk groups and report their sizes. This check can change the descriptive interpretation, but it does not by itself turn the comparison into a causal estimate.",
      "Nếu nhắc hẹn chủ yếu gửi người vay rủi ro cao, hai nhóm có thể không tương đương từ đầu. So tỷ lệ trong từng nhóm rủi ro phù hợp và báo cỡ nhóm. Phép kiểm có thể đổi diễn giải mô tả nhưng tự nó không biến so sánh thành ước lượng nhân quả.",
    ),
    p(
      "In a new comparison, 16 of 80 online customers and 9 of 30 branch customers renew. Report the renewal gap for online minus branch; also report the online share among renewals.",
      "Trong so sánh mới, 16 trong 80 khách trực tuyến và 9 trong 30 khách tại quầy gia hạn. Báo chênh tỷ lệ gia hạn trực tuyến trừ tại quầy; rồi báo tỷ trọng trực tuyến trong số ca gia hạn.",
    ),
    p(
      "The rates are **20% versus 30%**, a gap of **−10 percentage points**. The online share among all renewals is **16/(16+9) = 64%**. The last figure uses the renewal column as its reference group.",
      "Hai tỷ lệ là **20% và 30%**, chênh **−10 điểm phần trăm**. Tỷ trọng trực tuyến trong toàn bộ gia hạn là **16/(16+9) = 64%**. Số cuối dùng cột gia hạn làm nhóm tham chiếu.",
    ),
  ),
  "research-methods-finance-banking-writing-results": deepen(
    p(
      "A result sentence reports what the analysis measured. Its interpretation says what that measurement suggests under the design's assumptions. Writing them separately keeps a historical comparison from becoming an unsupported claim about a cause or a different population.",
      "Câu kết quả báo điều phân tích đã đo. Câu diễn giải nói số đo gợi ý gì theo giả định thiết kế. Tách hai câu giúp so sánh lịch sử không biến thành khẳng định vô căn cứ về nguyên nhân hay tổng thể khác.",
    ),
    p(
      "Start with outcome, unit and sample. Give the comparison period or reference group. State the effect in appropriate units; if reporting uncertainty, name the interval and its calculation or report it alongside the table. Note exclusions that can change which records the result represents.",
      "Bắt đầu bằng kết quả đo, đơn vị và mẫu. Nêu kỳ so hoặc nhóm tham chiếu. Ghi hiệu ứng theo đơn vị phù hợp; nếu báo bất định, nêu khoảng và cách tính hoặc đưa cạnh bảng. Nêu tiêu chí loại có thể làm đổi tập bản ghi mà kết quả đại diện.",
    ),
    p(
      "Return on assets (ROA) is a profitability ratio; state the exact calculation used in the study. In the example, 1.3% − 1.0% is an absolute change of **0.3 percentage points**. Dividing 0.3 by the starting 1.0 gives a **30% relative increase**, a different statement. ‘Among 22 matched banks’ indicates that the same banks form the comparison.",
      "Tỷ suất sinh lời trên tài sản (ROA) là một tỷ số sinh lời; cần nêu công thức nghiên cứu sử dụng. Trong ví dụ, 1,3% − 1,0% là chênh tuyệt đối **0,3 điểm phần trăm**. Chia 0,3 cho mốc 1,0 cho **tăng tương đối 30%**, một phát biểu khác. ‘Trong 22 ngân hàng được ghép’ chỉ cùng các ngân hàng góp vào so sánh.",
    ),
    p(
      "If there are 22 banks initially but only 18 report later, compare both periods for the 18 matched banks and show who dropped out. A difference between two unmatched averages can reflect changes in composition, even if no individual bank changed.",
      "Nếu ban đầu có 22 ngân hàng nhưng về sau chỉ 18 báo cáo, so hai kỳ của 18 ngân hàng được ghép và cho biết nhóm vắng mặt. Chênh hai trung bình không ghép có thể do đổi cơ cấu dù từng ngân hàng không đổi.",
    ),
    p(
      "Among 200 matched businesses, late invoices fall from 12% to 9% between two years. Write one result sentence. Can you say a new policy caused the decline?",
      "Trong 200 doanh nghiệp được ghép, tỷ lệ hóa đơn trễ giảm từ 12% xuống 9% giữa hai năm. Viết một câu kết quả. Có thể nói chính sách mới gây ra mức giảm không?",
    ),
    p(
      "‘Among the 200 matched businesses, the measured late-invoice rate fell from 12% to 9%, a decline of **3 percentage points**.’ This is a matched descriptive comparison. Attribution to the policy requires additional evidence separating it from other changes between the years.",
      "‘Trong 200 doanh nghiệp được ghép, tỷ lệ hóa đơn trễ đo được giảm từ 12% xuống 9%, tức giảm **3 điểm phần trăm**.’ Đây là so sánh mô tả ghép mẫu. Quy nguyên nhân cho chính sách cần thêm bằng chứng tách chính sách khỏi thay đổi khác giữa hai năm.",
    ),
  ),
  "research-methods-finance-banking-analysis-summarize": deepen(
    p(
      "Center is only one feature of a distribution. A complete description makes the valid count, spread, missingness and unusual points visible. The median is the middle position after sorting; unlike the mean, it does not shift much when one already extreme value changes.",
      "Trung tâm chỉ là một đặc điểm phân phối. Mô tả đủ làm rõ số hợp lệ, độ phân tán, mức thiếu và điểm bất thường. Trung vị là vị trí giữa sau sắp xếp; khác trung bình, nó ít đổi khi một giá trị vốn cực đoan thay đổi.",
    ),
    p(
      "Start by sorting or plotting the raw values and checking the unit. Compute the ordinary mean from valid observations and select the median from their order. Preserve counts before removing anything. For a small sample, a dot plot displays every point and can make a gap more visible than a histogram.",
      "Bắt đầu bằng sắp xếp hoặc vẽ giá trị thô rồi kiểm đơn vị. Tính trung bình từ quan sát hợp lệ và lấy trung vị theo thứ tự. Giữ số đếm trước khi loại gì. Với mẫu nhỏ, biểu đồ điểm hiện từng điểm và có thể cho thấy khoảng trống rõ hơn biểu đồ tần suất.",
    ),
    p(
      "The balances add to 2+3+4+5+86 = 100 million VND, so the mean is 100/5 = **20 million VND**. The sorted middle entry is **4 million VND**. Four of the five balances are at most 5 million. The mean is useful for scaling up a total, but here it is a weak description of the ordinary account.",
      "Các số dư cộng thành 2+3+4+5+86 = 100 triệu đồng nên trung bình là 100/5 = **20 triệu đồng**. Điểm giữa đã sắp là **4 triệu đồng**. Bốn trong năm số dư không quá 5 triệu. Trung bình hữu ích khi suy ra tổng, nhưng ở đây mô tả tài khoản thông thường không tốt.",
    ),
    p(
      "If the 86 is verified as a keying error and corrected to 6, the mean becomes 4 million and the median remains 4 million. If 86 is a real balance, keep it and describe the tail. Those are different decisions, even though dropping it also reduces the mean.",
      "Nếu 86 được xác minh là lỗi nhập và sửa thành 6 thì trung bình còn 4 triệu, trung vị vẫn 4 triệu. Nếu 86 là số dư thật, giữ lại và mô tả đuôi. Đó là hai quyết định khác nhau dù xóa nó cũng làm giảm trung bình.",
    ),
    p(
      "A sixth balance was not recorded. Explain why treating it as 0 is different from leaving it missing when computing the mean.",
      "Số dư thứ sáu chưa được ghi. Giải thích vì sao ghi 0 khác với để thiếu khi tính trung bình.",
    ),
    p(
      "With missing excluded, report **100/5 = 20 million VND**, five known and one missing. Adding a zero yields 100/6 ≈ 16.67 million, which would claim a measured zero. Without that measurement, retain the missing count and explain the assumed denominator.",
      "Khi loại giá trị thiếu khỏi phép tính, báo **100/5 = 20 triệu đồng**, năm có số và một thiếu. Thêm số 0 cho 100/6 ≈ 16,67 triệu, hàm ý đã đo được số dư 0. Khi không có đo lường đó, giữ số thiếu và giải thích mẫu số.",
    ),
  ),
  "python-finance-control-guided-trace": deepen(
    p(
      "The condition answers a yes/no question before the balance changes. Here money is represented as whole units. An approved request must be positive and no greater than the balance. Checking for a valid amount and checking whether a valid amount is affordable are two different decisions.",
      "Điều kiện trả lời câu hỏi có/không trước khi số dư đổi. Ở đây tiền biểu diễn theo đơn vị nguyên. Yêu cầu được duyệt phải dương và không vượt số dư. Kiểm số tiền hợp lệ và kiểm có đủ tiền cho khoản hợp lệ là hai quyết định khác.",
    ),
    p(
      "Read `0 < request <= balance` as two comparisons that must both hold. When true, subtract the request once. When false, leave the original balance untouched. In these two snippets, `next_request` is prepared for a later extension and does not affect either result.",
      "Đọc `0 < request <= balance` thành hai phép so sánh cùng phải đúng. Khi đúng, trừ yêu cầu một lần. Khi sai, giữ số dư ban đầu. Trong hai đoạn mã này, `next_request` dành cho bước mở rộng sau và không ảnh hưởng kết quả.",
    ),
    p(
      "Trace the code in order: start at 63, read a request for 22, check 0 < 22 and 22 ≤ 63, then subtract. Both programs print **41** for this input. The second is safer because it explicitly enforces the first test; their matching outputs here do not prove the rules are equivalent.",
      "Lần theo thứ tự mã: bắt đầu 63, đọc yêu cầu 22, kiểm 0 < 22 và 22 ≤ 63 rồi trừ. Cả hai chương trình in **41** với bộ đầu vào này. Đoạn hai an toàn hơn vì kiểm tường minh điều kiện đầu; kết quả giống ở đây không chứng minh hai quy tắc tương đương.",
    ),
    p(
      "Try a request of −4 with balance 63. The first condition accepts −4 ≤ 63 and subtracts a negative, producing 67. The guarded version rejects it and prints **63**. Handling the boundary at zero prevents money from appearing in the ledger.",
      "Thử yêu cầu −4 với số dư 63. Điều kiện đầu chấp nhận −4 ≤ 63 rồi trừ số âm, cho 67. Đoạn có bảo vệ từ chối và in **63**. Xử lý điểm biên tại 0 ngăn số tiền tự tăng trong sổ.",
    ),
    p(
      "With opening balance 35, trace separate requests of 35 and 36 through the guarded rule. Treat both as independent cases.",
      "Với số dư đầu 35, lần theo yêu cầu 35 và 36 qua quy tắc có bảo vệ. Xem chúng là hai tình huống độc lập.",
    ),
    p(
      "Request 35 is positive and equal to the balance, so its result is **0**. Request 36 exceeds the balance and leaves **35**. The only changed input is request amount.",
      "Yêu cầu 35 dương và bằng số dư nên kết quả là **0**. Yêu cầu 36 vượt số dư nên còn **35**. Đầu vào duy nhất thay đổi là số tiền yêu cầu.",
    ),
  ),
  "python-finance-lists-guided-trace": deepen(
    p(
      "A cash flow is a change during a period; a balance is a stock at a point in time. A list of signed flows records the sequence of changes. The balance before the first flow is separate and is not a receipt.",
      "Dòng tiền là biến động trong một kỳ; số dư là lượng tại một thời điểm. List dòng tiền có dấu ghi trình tự thay đổi. Số dư trước dòng đầu là phần riêng, không phải khoản thu.",
    ),
    p(
      "Record credits as positive and debits as negative. Calculate net change by summing the list. To see the running balance, start with the opening balance and add each signed change once. Resetting the balance inside the loop discards earlier changes.",
      "Ghi thu dương và chi âm. Tính đổi ròng bằng tổng list. Để xem số dư lũy kế, bắt đầu từ số dư đầu và cộng mỗi biến động có dấu đúng một lần. Đặt lại số dư trong vòng lặp sẽ bỏ các thay đổi trước.",
    ),
    p(
      "| Step | Change | Balance |\n| --- | ---: | ---: |\n| Opening | — | 33 |\n| Credit | +10 | 43 |\n| Debit | −54 | −11 |\n\nThe flow sum is **−44**. The final balance is **−11**, equal to 33 + (−44). The two console results each describe a different quantity.",
      "| Bước | Biến động | Số dư |\n| --- | ---: | ---: |\n| Đầu kỳ | — | 33 |\n| Thu | +10 | 43 |\n| Chi | −54 | −11 |\n\nTổng dòng tiền là **−44**. Số dư cuối là **−11**, bằng 33 + (−44). Hai kết quả in mô tả hai đại lượng khác nhau.",
    ),
    p(
      "Switch the order to debit then credit. The final balance is still −11, but the intermediate balance is −21 instead of 43. For a minimum-balance or overdraft rule, this difference matters even when the same final total reconciles.",
      "Đổi thứ tự thành chi rồi thu. Số dư cuối vẫn −11, nhưng số dư trung gian là −21 thay vì 43. Với quy tắc số dư tối thiểu hay thấu chi, khác biệt này quan trọng dù tổng cuối khớp.",
    ),
    p(
      "Start with 50, receive 20, then pay 30 and 10. Calculate net change, final balance and the lowest balance including opening.",
      "Bắt đầu 50, thu 20 rồi chi 30 và 10. Tính đổi ròng, số dư cuối và số dư thấp nhất kể cả lúc đầu.",
    ),
    p(
      "The changes add to −20. The sequence is 50 → 70 → 40 → 30. Final and lowest balances are both **30** in this case; a different order can change the lowest balance.",
      "Các biến động cộng thành −20. Chuỗi là 50 → 70 → 40 → 30. Số dư cuối và thấp nhất đều **30** trong ví dụ này; thứ tự khác có thể làm đổi mức thấp nhất.",
    ),
  ),
  "python-data-science-profile-guided-trace": deepen(
    p(
      "Profiling should distinguish values you observed from placeholders the source uses for missing observations. Here −1 is documented as a marker. In another dataset, negative amounts could be legitimate refunds, so you cannot discard all negative numbers as a general rule.",
      "Khảo sát dữ liệu cần tách giá trị đã quan sát khỏi ký hiệu thiếu của nguồn. Ở đây −1 được quy định làm mã thiếu. Trong tập khác, số âm có thể là khoản hoàn tiền hợp lệ, nên không loại mọi số âm theo quy tắc chung.",
    ),
    p(
      "Check what a row and a field represent. Start with the original list length, then identify markers using a direct equality test. Count the retained readings and reconcile total = measured + missing. Compute a mean only after checking the retained count is not zero.",
      "Kiểm xem mỗi dòng và trường đại diện gì. Bắt đầu từ độ dài list gốc rồi nhận diện mã thiếu bằng so sánh bằng trực tiếp. Đếm số đo giữ lại và đối soát tổng = có số đo + thiếu. Chỉ tính trung bình sau khi biết số giữ lại không bằng 0.",
    ),
    p(
      "With readings 4, 5 and −1, the first program uses position 0 and prints **4**, the first value. The second excludes the marker; it prints **2**, the number of observed values. Neither program reports the average. If needed, use (4+5)/2 = 4.5 with its unit.",
      "Với số đo 4, 5 và −1, đoạn đầu dùng vị trí 0 và in **4**, giá trị đầu tiên. Đoạn hai loại mã thiếu nên in **2**, số giá trị quan sát. Không đoạn nào báo trung bình. Nếu cần, dùng (4+5)/2 = 4,5 kèm đơn vị.",
    ),
    p(
      "In a list with [0, −1, −1], preserve zero as observed while excluding the markers. A truthiness filter would drop zero and retain both −1 values because nonzero integers are truthy, driving the count in the wrong direction.",
      "Trong list [0, −1, −1], giữ 0 là số đo và bỏ hai mã thiếu. Lọc theo chân trị sẽ loại 0 nhưng giữ cả hai −1 vì số nguyên khác 0 có chân trị đúng, làm số đếm sai hướng.",
    ),
    p(
      "Profile [0, 3, −1, 5] under the same marker rule. How many total, valid and missing readings are there? What is the mean of valid readings?",
      "Khảo sát [0, 3, −1, 5] theo cùng quy tắc mã thiếu. Có bao nhiêu số đo tổng cộng, hợp lệ và thiếu? Trung bình hợp lệ bằng bao nhiêu?",
    ),
    p(
      "There are **4 total, 3 valid and 1 missing**. The mean is (0+3+5)/3 = **8/3 ≈ 2.67**. Excluding the zero as well would wrongly change both numerator membership and denominator.",
      "Có **4 tổng, 3 hợp lệ và 1 thiếu**. Trung bình là (0+3+5)/3 = **8/3 ≈ 2,67**. Loại luôn số 0 sẽ làm sai tập giá trị được tính và mẫu số.",
    ),
  ),
  "microeconomics-production-technology": deepen(
    p(
      "Short-run productivity asks what happens when one input changes and the others stay fixed. Returns to scale instead ask what happens when all inputs change by the same proportion. Comparing output changes without specifying which inputs moved can confuse these two questions.",
      "Năng suất ngắn hạn hỏi điều gì xảy ra khi một đầu vào đổi và các yếu tố khác cố định. Lợi suất theo quy mô hỏi điều gì xảy ra khi tất cả đầu vào đổi cùng tỷ lệ. So biến động sản lượng mà không nêu đầu vào nào đổi dễ trộn hai câu hỏi.",
    ),
    p(
      "Choose a starting input bundle, calculate output, then define a comparison bundle. For a short-run comparison, fix capital and change labor. For a scale comparison, multiply both labor and capital by the same factor. State whether figures are per shift, day or another fixed period.",
      "Chọn tổ hợp đầu vào ban đầu, tính sản lượng rồi xác định tổ hợp so. Với ngắn hạn, giữ vốn và đổi lao động. Với quy mô, nhân cả lao động và vốn với cùng hệ số. Ghi số đo theo ca, ngày hay kỳ cố định khác.",
    ),
    p(
      "With L = 4 and K = 9, Q = √36 = 6. At L = 9 and K = 9, Q = √81 = 9. The extra five units of labor add **3 units of output**. The average addition across that range is 3/5 = **0.6 unit of output per additional unit of labor**, not the overall output per worker.",
      "Với L = 4 và K = 9, Q = √36 = 6. Tại L = 9 và K = 9, Q = √81 = 9. Thêm năm đơn vị lao động làm tăng **3 đơn vị sản lượng**. Mức tăng bình quân trên đoạn là 3/5 = **0,6 đơn vị sản lượng mỗi đơn vị lao động tăng thêm**, không phải năng suất bình quân mọi lao động.",
    ),
    p(
      "By contrast, double both inputs from (4, 9) to (8, 18). Q rises from 6 to √144 = 12, exactly double. This example has constant returns to scale even though increasing labor alone at fixed capital does not double output.",
      "Ngược lại, tăng gấp đôi cả hai đầu vào từ (4, 9) lên (8, 18). Q tăng từ 6 lên √144 = 12, đúng gấp đôi. Ví dụ có lợi suất không đổi theo quy mô dù chỉ tăng lao động với vốn cố định không làm sản lượng gấp đôi.",
    ),
    p(
      "From (L, K) = (4, 9), double labor only. Compare that output to the result of doubling both inputs.",
      "Từ (L, K) = (4, 9), chỉ tăng gấp đôi lao động. So sản lượng đó với khi tăng gấp đôi cả hai đầu vào.",
    ),
    p(
      "Labor only gives √(8×9) = **√72 ≈ 8.49**, below **12** when both inputs double. The first is a change at fixed capital; only the second evaluates returns to scale.",
      "Chỉ tăng lao động cho √(8×9) = **√72 ≈ 8,49**, dưới **12** khi cả hai đầu vào gấp đôi. Cách đầu đổi ở vốn cố định; chỉ cách hai đo lợi suất theo quy mô.",
    ),
  ),
  "macroeconomics-1-measurement-prices": deepen(
    p(
      "Think of nominal output as a bill at current prices and base-year real output as the same current quantities priced using the old price list. The difference involves prices, not extra quantities. With multiple products, the deflator and consumer index can disagree because they measure different baskets.",
      "Hãy xem sản lượng danh nghĩa như hóa đơn theo giá hiện tại, còn sản lượng thực theo năm gốc là lượng hiện tại tính bằng bảng giá cũ. Chênh lệch liên quan đến giá chứ không phải lượng tăng. Khi có nhiều hàng, chỉ số giảm phát và chỉ số tiêu dùng có thể khác vì đo giỏ khác.",
    ),
    p(
      "Use three separate operations. For nominal output multiply current quantities by current prices; for real output in a fixed-base exercise multiply those quantities by base prices. Form a deflator ratio with the same current-period quantities. For inflation, compare the index to its own prior value, not to 100 unless the prior index is 100.",
      "Dùng ba thao tác riêng. Danh nghĩa lấy lượng hiện tại nhân giá hiện tại; thực trong bài năm gốc cố định lấy lượng đó nhân giá gốc. Lập tỷ số giảm phát với cùng lượng đã dùng. Để tính lạm phát, so chỉ số với giá trị kỳ trước của nó, không mặc định chia 100 trừ khi kỳ trước bằng 100.",
    ),
    p(
      "An index reading of 126 says the measured basket is 26% above its base. From a previous reading of 120, the change over this period is (126−120)/120 = **5%**. Likewise, deflator 105 expresses a multiplier of 1.05, so real output 525/1.05 = **500** in base-year price units.",
      "Chỉ số 126 nói giỏ đo cao hơn kỳ gốc 26%. Từ chỉ số kỳ trước 120, mức đổi kỳ này là (126−120)/120 = **5%**. Tương tự, giảm phát 105 là hệ số 1,05, nên sản lượng thực 525/1,05 = **500** theo đơn vị giá gốc.",
    ),
    p(
      "Suppose nominal output rises from 500 to 525 while real output stays 500. The deflator rises from 100 to 105. All the nominal increase in this fixed-base example comes from the price component; real production did not grow.",
      "Giả sử sản lượng danh nghĩa tăng từ 500 lên 525 nhưng sản lượng thực giữ ở 500. Chỉ số giảm phát tăng từ 100 lên 105. Toàn bộ mức tăng danh nghĩa trong ví dụ năm gốc cố định này do giá; sản xuất thực không tăng.",
    ),
    p(
      "The consumer index moves from 150 to 153, then to 154.5. Calculate inflation in each interval. Did prices fall in the second interval?",
      "Chỉ số tiêu dùng từ 150 lên 153, sau đó lên 154,5. Tính lạm phát từng khoảng. Giá có giảm trong khoảng thứ hai không?",
    ),
    p(
      "The first rate is 3/150 = **2%**, and the second is 1.5/153 ≈ **0.98%**. Inflation slowed, but the price index still rose: disinflation, not deflation.",
      "Tỷ lệ đầu là 3/150 = **2%**, tỷ lệ sau 1,5/153 ≈ **0,98%**. Lạm phát chậm lại nhưng chỉ số giá vẫn tăng: giảm tốc lạm phát, không phải giảm phát.",
    ),
  ),
  "basic-data-analysis-clustering-distance-scales-concept": deepen(
    p(
      "An analyst can make routes similar by service time, by caseload, or by both. A Euclidean distance compresses those chosen differences into one number; it does not discover which feature is more important. Choosing scales is part of defining the question.",
      "Người phân tích có thể coi tuyến tương tự về thời gian phục vụ, số lượt, hoặc cả hai. Khoảng cách Euclid nén các chênh đã chọn thành một số; nó không tự tìm ra đặc trưng nào quan trọng hơn. Chọn thang là một phần xác định câu hỏi.",
    ),
    p(
      "Subtract the two records' values one feature at a time. Divide each difference by its comparison unit before squaring. Sum the squared differences and take the square root. Equal scaled differences make equal contributions, even if the original physical units differ.",
      "Lấy hiệu giá trị hai bản ghi theo từng đặc trưng. Chia từng chênh cho đơn vị so sánh rồi mới bình phương. Cộng các bình phương và lấy căn. Chênh bằng nhau sau đổi thang đóng góp bằng nhau dù đơn vị gốc khác.",
    ),
    p(
      "The caseload difference contributes 3² = 9 and the delay difference contributes 4² = 16. Combined squared distance is 25 and distance is **5**. Adding raw numbers 30 and 4 would give 34 with no defensible unit. See the section's interactive comparison to see these scaled legs on the same axes.",
      "Chênh số lượt góp 3² = 9, chênh độ trễ góp 4² = 16. Tổng khoảng cách bình phương là 25, khoảng cách **5**. Cộng thô 30 với 4 cho 34 không có đơn vị có thể giải thích. Xem bài đối chiếu tương tác của chương để quan sát các cạnh đã đổi thang trên cùng trục.",
    ),
    p(
      "With 20 instead of 10 visits per comparison unit, the horizontal difference is 1.5, while delay is unchanged at 4. Distance falls to √(2.25 + 16) ≈ **4.27** even though the original observations are identical. Changing what counts as a meaningful difference changes the result.",
      "Với 20 thay vì 10 lượt mỗi đơn vị so sánh, chênh ngang là 1,5, còn độ trễ giữ ở 4. Khoảng cách giảm còn √(2,25 + 16) ≈ **4,27** dù hai quan sát gốc giống trước. Đổi thế nào là chênh lệch có ý nghĩa làm đổi kết quả.",
    ),
    p(
      "Using 10 visits and 1 minute as comparison units, compare two candidates to a site. A differs by 10 visits and 4 minutes; B differs by 30 visits and 1 minute. Which is closer?",
      "Dùng 10 lượt và 1 phút làm đơn vị so sánh, đối chiếu hai ứng viên với một cơ sở. A chênh 10 lượt, 4 phút; B chênh 30 lượt, 1 phút. Điểm nào gần hơn?",
    ),
    p(
      "A gives √(1²+4²) = **√17 ≈ 4.12**. B gives √(3²+1²) = **√10 ≈ 3.16**, so B is closer under these scales. A different scale can reverse the ranking.",
      "A cho √(1²+4²) = **√17 ≈ 4,12**. B cho √(3²+1²) = **√10 ≈ 3,16**, nên B gần hơn theo các thang này. Thang khác có thể đảo thứ hạng.",
    ),
  ),
} satisfies Record<string, ReadingExpansion>;
