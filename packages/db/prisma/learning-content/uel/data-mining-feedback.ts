import type { Text } from "./types";

export const miningFeedback: Readonly<Record<string, Text>> = {
  "workflow-reading": [
    "18 confirmed cases out of 60 reviews give a 30% yield. Subtract the 15% baseline to get 15 percentage points. The answer compares two rates; it is not a 15% relative increase.",
    "Xác nhận được 18 ca trong 60 ca rà soát, tức 30%. Trừ tỷ lệ đối chiếu 15% được 15 điểm phần trăm. Đây là chênh lệch giữa hai tỷ lệ, không phải mức tăng tương đối 15%.",
  ],
  "workflow-trace": [
    "24/60 = 40%. Compared with the 15% baseline, the lift is 25 percentage points. The same number of reviews makes the two yields directly comparable.",
    "24/60 = 40%. So với mốc 15%, kết quả cao hơn 25 điểm phần trăm. Hai trường hợp rà soát cùng số ca nên có thể so trực tiếp tỷ lệ xác nhận.",
  ],
  "workflow-lab": [
    "The review count stays at 60, but confirmed cases rise from 18 to 24. Yield increases from 30% to 40%, so the gap above the unchanged baseline rises from 15 to 25 points.",
    "Vẫn rà soát 60 ca nhưng số ca xác nhận tăng từ 18 lên 24. Tỷ lệ xác nhận tăng từ 30% lên 40%. Vì mốc đối chiếu không đổi, chênh lệch tăng từ 15 lên 25 điểm phần trăm.",
  ],
  "workflow-code": [
    "The review slot is for one order, not one item. Add D's item values to get 170 thousand VND, which is greater than E's 160 thousand VND.",
    "Mỗi lượt rà soát dành cho một đơn hàng, không phải một món. Cộng hai món của D được 170 nghìn đồng, cao hơn tổng 160 nghìn đồng của E.",
  ],
  "preparation-reading": [
    "Subtract the training mean, then divide by the training standard deviation: (33 − 25)/4 = 2. The observation is two training standard deviations above the mean, not two minutes above it.",
    "Lấy 33 trừ trung bình của tập huấn luyện rồi chia cho độ lệch chuẩn: (33 − 25)/4 = 2. Thời gian này cao hơn trung bình hai độ lệch chuẩn, không phải hai phút.",
  ],
  "preparation-trace": [
    "Using unchanged training statistics, (21 − 25)/4 = −1. The negative sign means the time is below the training mean; the time itself is positive.",
    "Giữ nguyên thống kê của tập huấn luyện: (21 − 25)/4 = −1. Dấu âm nghĩa là thời gian thấp hơn trung bình; bản thân thời gian vẫn dương.",
  ],
  "preparation-lab": [
    "With the same mean and standard deviation, 33 minutes gives 2 and 21 minutes gives −1. Only the observation changed, so the standardized score is lower.",
    "Giữ nguyên trung bình và độ lệch chuẩn, 33 phút cho điểm chuẩn hóa 2, còn 21 phút cho −1. Chỉ thời gian quan sát thay đổi nên điểm chuẩn hóa giảm.",
  ],
  "preparation-code": [
    "Estimate the fill value before looking at April, using only training data. Then reuse it on missing April entries. Using observed April values lets the held-out set influence preprocessing, and a recorded zero is not missing.",
    "Tính giá trị điền khuyết chỉ từ tập huấn luyện, rồi dùng lại cho các ô bị thiếu trong tháng 4. Lấy số liệu tháng 4 để tính sẽ để tập kiểm tra ảnh hưởng bước tiền xử lý. Số 0 đã ghi nhận không phải ô thiếu.",
  ],
  "visualization-reading": [
    "The bin contains 40/80 = 0.5 of the observations. Divide the proportion by the 10-minute width to obtain 0.05 per minute. The bar area, not its height, represents the share.",
    "Khoảng này chứa 40/80 = 0,5 số quan sát. Chia tỷ phần cho độ rộng 10 phút được mật độ 0,05 trên mỗi phút. Tỷ phần ứng với diện tích cột, không phải chiều cao.",
  ],
  "visualization-trace": [
    "The share remains 40/80 = 0.5. Spread that share over 20 minutes: 0.5/20 = 0.025 per minute. A lower bar need not mean fewer observations.",
    "Tỷ phần vẫn là 40/80 = 0,5. Chia cho độ rộng 20 phút được 0,025 trên mỗi phút. Cột thấp hơn không nhất thiết có ít quan sát hơn.",
  ],
  "visualization-lab": [
    "The bin keeps half the sample but doubles in width from 10 to 20 minutes. Its density halves from 0.05 to 0.025 per minute; the area stays at 0.5.",
    "Khoảng vẫn chứa nửa số quan sát nhưng rộng gấp đôi, từ 10 lên 20 phút. Mật độ giảm một nửa, từ 0,05 xuống 0,025 trên mỗi phút; diện tích vẫn là 0,5.",
  ],
  "visualization-code": [
    "Partner has fewer returns, but fewer deliveries too: 2/10 = 20%, while Web has 4/100 = 4%. Show those denominators so readers can see how little evidence supports the Partner estimate.",
    "Kênh đối tác ít đơn trả hơn nhưng cũng giao ít đơn hơn: 2/10 = 20%, còn Web là 4/100 = 4%. Ghi rõ mẫu số để người đọc thấy tỷ lệ của kênh đối tác chỉ dựa trên 10 lượt giao.",
  ],
  "features-reading": [
    "The drop in error cost is 125 − 93 = 32 thousand VND. Subtract the 19-thousand feature cost to get net savings of 13 thousand VND.",
    "Chi phí do dự báo sai giảm 125 − 93 = 32 nghìn đồng. Trừ tiếp 19 nghìn đồng để có biến mới thì còn tiết kiệm ròng 13 nghìn đồng.",
  ],
  "features-trace": [
    "The feature still avoids 32 thousand VND of error cost, but now costs 35 thousand. Net savings are −3 thousand VND, so it increases total cost by 3 thousand.",
    "Biến mới vẫn giảm được 32 nghìn đồng chi phí do dự báo sai, nhưng nay tốn 35 nghìn đồng. Tiết kiệm ròng bằng −3 nghìn đồng, tức tổng chi phí tăng 3 nghìn đồng.",
  ],
  "features-lab": [
    "Error costs do not change. Raising the feature fee from 19 to 35 thousand lowers net savings by 16 thousand, from 13 to −3 thousand VND.",
    "Chi phí do dự báo sai không đổi. Chi phí để có biến tăng từ 19 lên 35 nghìn đồng, nên mức tiết kiệm ròng giảm 16 nghìn đồng: từ 13 xuống −3 nghìn đồng.",
  ],
  "features-code": [
    "The model must score orders at checkout. A later refund decision is unavailable then and can leak the outcome. Renaming it or getting a high test score with it does not fix the timing problem.",
    "Mô hình phải chấm điểm ngay lúc khách đặt hàng. Quyết định hoàn tiền phát sinh sau đó nên không dùng được và có thể làm lộ kết quả cần dự báo. Đổi tên cột hoặc đạt điểm kiểm tra cao không khắc phục được vấn đề thời điểm.",
  ],
  "similarity-neighborhood-concept": [
    "Choose k on validation cases and state how to handle tied votes. Also flag cases with unusually distant neighbors: a winning vote can still offer weak evidence. Evaluating the usefulness of clusters addresses a different task.",
    "Dùng tập xác thực để chọn k và quy định cách xử lý khi số phiếu bằng nhau. Cần đánh dấu trường hợp láng giềng quá xa: có nhãn thắng phiếu chưa chắc đã đủ căn cứ. Đánh giá cụm có hữu ích hay không là một bài toán khác.",
  ],
  "similarity-reading": [
    "Square each gap before applying its weight: 3² + 1 × 4² = 25. The check asks for squared distance, so do not take the square root.",
    "Bình phương từng chênh lệch rồi nhân với trọng số: 3² + 1 × 4² = 25. Đề hỏi bình phương khoảng cách nên không lấy căn bậc hai.",
  ],
  "similarity-trace": [
    "The activity contribution remains 3² = 9. The balance contribution is 2 × 4² = 32. Add them to get 41; the multiplier applies to the squared term, not to the gap before it is squared.",
    "Phần đóng góp của mức hoạt động vẫn là 3² = 9. Phần của số dư là 2 × 4² = 32. Cộng lại được 41; nhân trọng số sau khi bình phương chênh lệch.",
  ],
  "similarity-lab": [
    "Only the weight on the balance gap changes. It adds another 4² = 16, increasing the weighted squared distance from 25 to 41.",
    "Chỉ trọng số của chênh lệch số dư thay đổi. Phần này tăng thêm 4² = 16, làm bình phương khoảng cách có trọng số tăng từ 25 lên 41.",
  ],
  "similarity-code": [
    "The same monetary difference is numerically 1,000 times larger in VND than in thousand VND. An unscaled distance gives it more influence relative to other fields, so the order of neighbors can change even though no price changed.",
    "Cùng một chênh lệch tiền, số ghi theo đồng lớn gấp 1.000 lần số ghi theo nghìn đồng. Nếu không chuẩn hóa thang đo, biến tiền sẽ chi phối khoảng cách mạnh hơn; thứ tự láng giềng có thể đổi dù không đơn nào đổi giá.",
  ],
  "generalization-reading": [
    "Compare the two validation losses on the same data: 17 − 12 = 5 units of improvement. Using the training loss of 3 would change the comparison and would not measure improvement on unseen cases.",
    "So hai mức tổn thất trên cùng tập xác thực: 17 − 12 = 5 đơn vị cải thiện. Lấy mức tổn thất 3 từ tập huấn luyện sẽ không đo được mức cải thiện trên dữ liệu chưa dùng để khớp mô hình.",
  ],
  "generalization-trace": [
    "The original validation loss is 17 and the simpler model's is 19. Improvement is 17 − 19 = −2: the simpler model makes the validation loss worse by two units.",
    "Tổn thất xác thực của mô hình ban đầu là 17, còn của mô hình đơn giản hơn là 19. Mức cải thiện bằng 17 − 19 = −2, tức mô hình đơn giản hơn làm tổn thất tăng hai đơn vị.",
  ],
  "generalization-lab": [
    "The original model's validation loss stays at 17. The changed simpler model has validation loss 19 instead of 12, so the improvement drops from 5 to −2, despite the same training loss in the example.",
    "Tổn thất xác thực của mô hình gốc vẫn là 17. Tổn thất của mô hình đơn giản hơn đổi từ 12 lên 19, nên mức cải thiện giảm từ 5 xuống −2 dù tổn thất huấn luyện trong ví dụ không đổi.",
  ],
  "generalization-code": [
    "February helped choose the tree, so its winning score is not an independent estimate. Freeze the selected tree and its preprocessing, then score a later sample that played no part in selection.",
    "Bạn đã dùng tháng 2 để chọn cây, nên điểm của cây thắng trên tập này không còn là đánh giá độc lập. Hãy chốt cây và cách tiền xử lý rồi kiểm tra trên một mẫu kỳ sau chưa từng dùng để lựa chọn.",
  ],
  "evaluation-reading": [
    "A false alert costs one unit in the example, and a miss costs six. The total is 30 × 1 + 8 × 6 = 78 units. Simply adding the two counts would ignore their different costs.",
    "Trong ví dụ, một cảnh báo nhầm tốn một đơn vị, còn một ca bỏ sót tốn sáu. Tổng chi phí là 30 × 1 + 8 × 6 = 78 đơn vị. Không thể chỉ cộng số ca vì hai loại sai sót có chi phí khác nhau.",
  ],
  "evaluation-trace": [
    "The 30 false alerts still cost 30 units. Five misses cost 5 × 6 = 30 more, for a total of 60 units.",
    "30 cảnh báo nhầm vẫn tốn 30 đơn vị. Năm ca bỏ sót tốn thêm 5 × 6 = 30 đơn vị. Tổng cộng là 60 đơn vị.",
  ],
  "evaluation-lab": [
    "False alerts stay at 30, while three fewer misses save 3 × 6 = 18 units. The total drops from 78 to 60.",
    "Số cảnh báo nhầm vẫn là 30. Giảm ba ca bỏ sót tiết kiệm 3 × 6 = 18 đơn vị, làm tổng chi phí giảm từ 78 xuống 60.",
  ],
  "evaluation-code": [
    "Scores at least 0.80 flag A and B, using both slots. Lowering the threshold to 0.60 also flags C because equality counts, so that rule needs three reviews.",
    "Ngưỡng từ 0,80 trở lên chọn A và B, vừa đủ hai lượt. Hạ ngưỡng xuống 0,60 thì chọn thêm C vì điểm đúng bằng ngưỡng vẫn được tính; khi đó cần ba lượt rà soát.",
  ],
  "web-reading": [
    "Remove the five verified duplicate completion rows first. The conversion rate is (29 − 5)/120 = 20%. Keep the 120 eligible visits as the denominator.",
    "Loại năm dòng hoàn tất đã xác nhận là trùng. Tỷ lệ chuyển đổi là (29 − 5)/120 = 20%. Mẫu số vẫn là 120 lượt truy cập đủ điều kiện.",
  ],
  "web-trace": [
    "Remove nine duplicate completion rows from 29, leaving 20 completions. The rate is 20/120, or about 16.67%; 20 is a count, not the percentage.",
    "Bỏ chín dòng hoàn tất trùng trong 29 dòng, còn 20 lượt hoàn tất. Chia 20 cho 120 được khoảng 16,67%; số 20 là số lượt, không phải tỷ lệ phần trăm.",
  ],
  "web-lab": [
    "Verified duplicates rise from five to nine, removing four more rows from the numerator. With visits fixed at 120, conversion falls from 20% to about 16.67%. This is a reconciliation change, not evidence that customer behavior changed.",
    "Số dòng xác nhận trùng tăng từ năm lên chín, nên tử số giảm thêm bốn lượt. Với 120 lượt đủ điều kiện, tỷ lệ giảm từ 20% xuống khoảng 16,67%. Đây là thay đổi do đối soát, chưa chứng minh hành vi khách hàng thay đổi.",
  ],
  "web-code": [
    "No Partner records means the current figure does not measure Partner. Compare both periods on the same channels before making a claim about improvement. Deduplication does not correct a coverage gap.",
    "Không có dữ liệu kênh đối tác nghĩa là tỷ lệ hiện tại không đo kênh này. Muốn kết luận có cải thiện, hãy so hai kỳ trên cùng nhóm kênh. Loại dòng trùng không bù được phần kênh bị thiếu.",
  ],
  "text-reading": [
    "Use this lesson's smoothed formula: 3 × (1 + ln(121/9)) ≈ 10.7957. Three is the term count within this document; eight counts training documents containing the term.",
    "Dùng công thức có làm trơn của bài: 3 × (1 + ln(121/9)) ≈ 10,7957. Số 3 là số lần từ xuất hiện trong văn bản này; số 8 là số văn bản huấn luyện có chứa từ đó.",
  ],
  "text-trace": [
    "With 45 training documents containing the term, the smoothed weight is 3 × (1 + ln(121/46)) ≈ 5.9014. The count within the current document is still three.",
    "Khi 45 văn bản huấn luyện chứa từ này, trọng số có làm trơn là 3 × (1 + ln(121/46)) ≈ 5,9014. Từ vẫn xuất hiện ba lần trong văn bản đang xét.",
  ],
  "text-lab": [
    "The term appears in more training documents, so ln((120 + 1)/(DF + 1)) decreases. The raw count in the current document stays at three, so its weighted value falls from about 10.80 to 5.90.",
    "Từ xuất hiện trong nhiều văn bản huấn luyện hơn, làm ln((120 + 1)/(DF + 1)) giảm. Từ vẫn xuất hiện ba lần trong văn bản hiện tại, nên trọng số giảm từ khoảng 10,80 xuống 5,90.",
  ],
  "text-code": [
    "Keep copies of the same template and messages from the same thread on one side of the split. Otherwise the test can reward remembering repeated wording rather than handling new tickets.",
    "Đưa các bản sao của cùng một mẫu thư và các tin nhắn cùng luồng về cùng một phía khi chia tập. Nếu tách chúng ra, điểm kiểm tra có thể phản ánh việc nhớ câu chữ lặp lại thay vì xử lý yêu cầu mới.",
  ],
  "text-text-notebook": [
    "The first two rows use the same individual words with the same counts, so unigram vectors match. With two-word features, one contains 'not charge' and the other 'not refund', revealing the order that word counts discarded.",
    "Hai dòng đầu có cùng từng từ và cùng số lần xuất hiện nên vectơ đếm từ đơn giống nhau. Khi đếm cặp từ liền nhau, một dòng có 'not charge', dòng kia có 'not refund'. Cặp từ giữ được thứ tự mà cách đếm từ đơn đã bỏ qua.",
  ],
  "text-release-a-return-review-rule": [
    "Five alerts exceed the four-order capacity, so the frozen rule cannot launch as tested. Develop the replacement with development data and test it on a fresh cohort. Hiding an alert or tuning on the held-out sample does not solve the problem.",
    "Năm cảnh báo vượt khả năng rà soát bốn đơn, nên chưa thể triển khai quy tắc đã kiểm tra. Hãy điều chỉnh trên tập phát triển rồi kiểm tra bằng một đợt đơn mới. Bỏ bớt cảnh báo khỏi báo cáo hoặc chỉnh ngưỡng trên tập kiểm tra không giải quyết được vấn đề.",
  ],
};
