import { t, type Pair } from "../revision/types";

export type Extension = readonly [setup: Pair, answer: Pair];
export const practiceExtensions: Record<string, Extension> = {
  "workflow-decision": [
    t(
      "Add a baseline row for a rule that always predicts payment on time. Compare what this baseline can say about accuracy with what the ranked queue can say about the ten people actually reviewed.",
      "Thêm dòng mốc cho quy tắc luôn dự báo trả đúng hạn. So thông tin quy tắc mốc cho về accuracy với thông tin danh sách xếp hạng cho về mười người thực sự được rà soát.",
    ),
    t(
      "The baseline is 95% accurate and detects none of the late accounts. The queue finds four of the six late accounts, with six unnecessary reviews. These are different measures; neither is causal evidence.",
      "Quy tắc mốc đạt 95% nhưng không phát hiện ca chậm nào. Danh sách tìm bốn trong sáu ca và có sáu lượt xem không cần thiết. Các thước đo khác nhau; không thước nào chứng minh nhân quả.",
    ),
  ],
  "workflow-grain": [
    t(
      "Show a check that would detect a conflicting status on the new order line before you refresh the pivot. Describe what to do with the order if the flags disagree.",
      "Nêu cách kiểm tra trạng thái mâu thuẫn ở dòng hàng mới trước khi làm mới bảng tổng hợp. Nêu xử lý thế nào nếu các cờ của một đơn không khớp.",
    ),
    t(
      "Group by order and compare the minimum and maximum of verified binary flags, or count distinct valid flags. If they disagree, quarantine the conflicting label and reconcile it against the order register; do not choose the first row.",
      "Gom theo đơn và so min với max của cờ nhị phân hợp lệ, hoặc đếm cờ phân biệt. Nếu mâu thuẫn, tách nhãn đó để đối chiếu với sổ đơn; không chọn dòng đầu tùy ý.",
    ),
  ],
  "workflow-evidence": [
    t(
      "Treat the five-point rule as inclusive. Then describe what happens if one cancellation in category A was later corrected to a completed order, with the denominator unchanged.",
      "Coi ngưỡng năm điểm là có tính bằng ngưỡng. Sau đó xét nếu một ca hủy trong nhóm A được sửa thành đơn hoàn tất, còn mẫu số giữ nguyên.",
    ),
    t(
      "The original gap is 8% − 3% = 5 points. With the correction it becomes 7% − 3% = 4 points and no longer triggers the check. Record the version change rather than quietly changing the rule.",
      "Chênh lệch ban đầu là 8% − 3% = 5 điểm. Sau sửa còn 7% − 3% = 4 điểm, không kích hoạt. Ghi thay đổi phiên bản thay vì âm thầm đổi quy tắc.",
    ),
  ],
  "workflow-cutoff": [
    t(
      "Use separate columns for event time, system-visible time and decision. Suppose an address correction is uploaded at 15:05, after the decision. Explain which address version the historical replay should use.",
      "Dùng cột riêng cho lúc xảy ra, lúc hệ thống nhận và quyết định giữ hay loại. Giả sử địa chỉ được sửa lúc 15:05, sau quyết định. Nêu phiên bản địa chỉ cần dùng khi dựng lại quá khứ.",
    ),
    t(
      "Use the value visible at 15:00 (the 14:55 version). Store the later correction for audit rather than overwriting the historical predictor.",
      "Dùng giá trị thấy được lúc 15:00 (bản 14:55). Giữ lần sửa sau để kiểm tra, không ghi đè biến dự báo quá khứ.",
    ),
  ],
  "preparation-types": [
    t(
      "Write one validation rule per field. Test whether a default import would change the ID, and whether time-zone conversion crosses midnight. The conversion is not valid unless the original date and zone are retained.",
      "Viết một quy tắc kiểm tra mỗi trường. Thử xem nhập mặc định có làm đổi mã và chuyển múi giờ có qua nửa đêm không. Muốn kiểm tra được phép đổi cần giữ ngày và múi giờ gốc.",
    ),
    t(
      "A text ID round-trip must still read 003. The original 23:30 UTC on June 12 becomes 06:30 June 13 UTC+7. Compare using a normalized timestamp while retaining the original evidence.",
      "Xuất rồi nhập lại mã văn bản vẫn phải là 003. 23:30 UTC ngày 12/6 đổi thành 06:30 ngày 13/6 UTC+7. So bằng thời điểm đã chuẩn hóa nhưng giữ chứng cứ gốc.",
    ),
  ],
  "preparation-scale": [
    t(
      "Report the reference constants next to the formulas. In the zero-spread scenario, explain why replacing the denominator with one without documenting it changes the meaning of the result.",
      "Ghi tham số tham chiếu cạnh công thức. Với trường hợp độ phân tán bằng 0, giải thích vì sao âm thầm thay mẫu số bằng 1 sẽ đổi ý nghĩa kết quả.",
    ),
    t(
      "Both the standard deviation and range would be zero. A separately declared handling rule may drop the feature or flag it, but substituting 1 no longer gives a standard-deviation or relative-range measure.",
      "Độ lệch chuẩn và khoảng biến thiên đều bằng 0. Quy tắc riêng có thể loại hoặc đánh dấu biến, nhưng thay bằng 1 không còn đo theo độ lệch chuẩn hay khoảng biến thiên.",
    ),
  ],
  "preparation-missing-outliers": [
    t(
      "Add a short comparison between the mean calculated from observed records and the analytical mean that includes fills. Identify the row that changes the denominator and what it does to the reported coverage.",
      "So ngắn trung bình chỉ dùng số đo với trung bình phân tích có điền. Nêu dòng làm đổi mẫu số và ảnh hưởng của nó đến độ bao phủ báo cáo.",
    ),
    t(
      "G02 adds one estimated contribution but does not create a newly observed response. Original coverage stays 5/6 even if the analytical column has no blanks.",
      "G02 thêm một số ước tính chứ không tạo thêm phản hồi đã đo. Độ bao phủ gốc vẫn 5/6 dù cột phân tích hết ô trống.",
    ),
  ],
  "preparation-ordered-transform": [
    t(
      "Use an explicit three-day window rather than an average of any three populated rows. Mark each rate that depends on a missing or zero previous value, and report which parts of Friday's calculation can still be done.",
      "Dùng cửa sổ đúng ba ngày, không lấy ba dòng có số bất kỳ. Đánh dấu tỷ lệ phụ thuộc vào ngày trước bị thiếu hoặc bằng 0; nêu phần nào của phép tính thứ Sáu vẫn làm được.",
    ),
    t(
      "Friday's change is 15 orders and its growth is 50% versus Thursday in either scenario. Its three-day average is 25 only with verified Wednesday zero; with Wednesday missing the strict window is incomplete.",
      "Dù ở tình huống nào, thứ Sáu tăng 15 đơn, tức 50% so thứ Năm. Trung bình ba ngày là 25 chỉ khi thứ Tư xác nhận bằng 0; nếu thiếu thứ Tư thì cửa sổ không đủ.",
    ),
  ],
  "visualization-distribution": [
    t(
      "Use intervals [0,4), [4,10), [10,20). Plot heights as shares divided by width. Include the horizontal and vertical units, then multiply height by width to check the share carried by each rectangle. Compare your interpretation with what a viewer would infer if the three bars were Categories 1, 2 and 3 of equal displayed width.",
      "Dùng các khoảng [0,4), [4,10), [10,20). Chiều cao bằng tỷ trọng chia độ rộng. Ghi đơn vị hai trục rồi nhân chiều cao với độ rộng để kiểm tra tỷ trọng từng cột. So cách đọc với hình ba cột có bề rộng bằng nhau, đặt nhãn Nhóm 1, 2 và 3.",
    ),
    t(
      "The last two contain 30% each; heights 0.05 and 0.03 differ because their widths are 6 and 10. A point exactly at 10 belongs only in the third bin. Equal-width category columns with these same heights would falsely suggest different shares; they no longer preserve the numerical intervals.",
      "Hai khoảng cuối đều chứa 30%; chiều cao 0,05 và 0,03 khác vì độ rộng 6 và 10. Điểm đúng 10 chỉ thuộc khoảng ba. Nếu dùng cùng chiều cao nhưng vẽ các nhóm rộng bằng nhau, người đọc sẽ tưởng tỷ trọng khác nhau vì hình không giữ độ rộng khoảng số.",
    ),
  ],
  "visualization-scatter": [
    t(
      "Write the x-value and both group values in the caption. Before moving beyond those batches, name a feature such as backlog or parcel mix that could differ across the groups.",
      "Ghi giá trị x cùng hai giá trị nhóm trong chú thích. Trước khi suy rộng, nêu một biến như lượng việc tồn hoặc cơ cấu kiện có thể khác giữa hai nhóm.",
    ),
    t(
      "At 8 km the Priority point is 26 minutes and Standard is 68, a 42-minute descriptive difference. A matched comparison or separate causal design is needed to isolate the reason.",
      "Tại 8 km, Ưu tiên là 26 phút và Tiêu chuẩn là 68, chênh 42 phút về mô tả. Cần phép so tương đồng hoặc thiết kế nhân quả riêng để xác định nguyên nhân.",
    ),
  ],
  "visualization-time-plots": [
    t(
      "State whether the recovered day changes the overall rate because of the numerator, denominator or both. Give a caption that could be used on a revised report showing the now-complete four days.",
      "Nêu ngày vừa khôi phục làm đổi tỷ lệ chung qua tử số, mẫu số hay cả hai. Viết chú thích cho báo cáo cập nhật đã đủ bốn ngày.",
    ),
    t(
      "Both change: failures rise from 14 to 26 and attempts from 700 to 1,000. The observed rate therefore moves from 2% to 2.6%; this is an updated extract, not a before–after policy effect.",
      "Cả hai đổi: lỗi tăng từ 14 lên 26, số lượt từ 700 lên 1.000. Tỷ lệ quan sát tăng từ 2% lên 2,6%; đây là bản trích cập nhật, không phải tác động trước–sau của chính sách.",
    ),
  ],
  "visualization-encoding": [
    t(
      "Label both the rate and eligible count on the same chart. Compare the claim 'B is better by 0.5 percentage point' with the claim 'B has fewer failures'; show which follows from the counts. If a manager is scheduling staff to handle those failures, say whether the rate chart alone answers the scheduling question.",
      "Ghi tỷ lệ và số đủ điều kiện trên cùng hình. So phát biểu «B cao hơn 0,5 điểm phần trăm» với «B có ít lỗi hơn» và chỉ ra câu nào đúng từ số đếm. Nếu quản lý phân công người xử lý lỗi, nêu liệu một biểu đồ tỷ lệ có đủ để bố trí nhân lực không.",
    ),
    t(
      "A is 97%; B is 97.5%. But A has 3 failures and B has 25. The rate and count do not rank workload the same way, because the denominators are different. Staff planning also needs the timing of those failures, not just the total.",
      "A là 97%, B là 97,5%. Nhưng A có 3 lỗi còn B có 25. Tỷ lệ và số đếm không xếp tải giống nhau vì mẫu số khác. Muốn bố trí nhân sự còn phải xem lỗi tập trung khi nào, không chỉ nhìn tổng.",
    ),
  ],
  "features-filters": [
    t(
      "Add a reason and evidence column to the eligibility register. For the undocumented invoice, specify which timestamps you would record to prove that it can be used when scoring. If a preliminary amount exists earlier, do not assume it is equal to the final discounted amount: specify which version the model would read.",
      "Thêm cột lý do và bằng chứng vào bảng xét đầu vào. Với hóa đơn chưa rõ thời điểm, nêu dấu thời gian cần lưu để chứng minh dùng được lúc chấm điểm. Nếu có số tiền tạm tính từ trước, không mặc định nó bằng tiền cuối sau giảm giá: ghi rõ mô hình đọc phiên bản nào.",
    ),
    t(
      "Capture when the amount was finalized, when it was visible to scoring and the cutoff. Until both timing and meaning are verified, keep it out of the scored pipeline rather than guessing.",
      "Ghi lúc chốt tiền, lúc hệ thống chấm điểm nhận được và mốc chấm. Khi chưa xác minh thời điểm và ý nghĩa, không đưa biến vào mô hình thay vì đoán.",
    ),
  ],
  "features-wrappers": [
    t(
      "Report each paired improvement without averaging them first. Consider a manager who would accept any positive pooled average; explain why that is not the published procurement rule.",
      "Báo từng mức cải thiện theo cặp, chưa lấy trung bình. Nếu quản lý muốn chấp nhận bất cứ mức trung bình dương nào, giải thích vì sao đó không phải quy tắc mua đã nêu.",
    ),
    t(
      "Improvements are 0.6 and 0.2 day, averaging 0.4. The requirement is 0.4 in each period, so the second period fails even though the average meets the numerical threshold.",
      "Cải thiện 0,6 và 0,2 ngày, trung bình 0,4. Quy tắc yêu cầu 0,4 ở từng kỳ nên kỳ hai không đạt dù trung bình chạm ngưỡng.",
    ),
  ],
  "features-pca": [
    t(
      "Annotate the plot for each new shift with its original calls and tickets. Compare the coordinates on the retained axis and the discarded contrast before deciding whether the two shifts can share staffing.",
      "Ghi số cuộc gọi và phiếu gốc cạnh mỗi ca trên hình. So tọa độ theo trục giữ lại và độ tương phản bị bỏ trước khi quyết định hai ca có thể dùng cùng nhân sự không.",
    ),
    t(
      "A single component can give similar or identical overall workload coordinates to shifts with different mixes. Keep the contrast or the original fields when staffing depends on the mix.",
      "Một thành phần có thể cho hai ca cùng hoặc gần cùng điểm tải chung dù cơ cấu khác nhau. Giữ độ tương phản hoặc biến gốc nếu bố trí nhân sự phụ thuộc vào cơ cấu.",
    ),
  ],
  "features-holdout": [
    t(
      "Draw two evaluation rows: covered subset with paired model comparison, and full cohort with fallback. Include a coverage column, but do not claim the covered-only lift is the full-policy lift.",
      "Lập hai dòng đánh giá: tập con đủ biến với phép so theo cặp, và toàn bộ nhóm kèm dự phòng. Ghi thêm độ bao phủ nhưng không đồng nhất cải thiện trên tập con với cải thiện cả quy tắc.",
    ),
    t(
      "The feed is available for 180/200 = 90%. The full cohort mixes 180 candidate scores with 20 fallback scores; compare their combined errors with the original policy on all 200.",
      "Nguồn có ở 180/200 = 90%. Toàn bộ nhóm gồm 180 điểm phương án mới và 20 điểm dự phòng; so lỗi chung với quy tắc cũ trên đủ 200.",
    ),
  ],
  "similarity-distance": [
    t(
      "State the origin after rescaling and compare only the order of candidates, not the units of the distances. Explain why scaling just one coordinate could give a different answer.",
      "Ghi gốc sau đổi thang và so thứ tự ứng viên chứ không so đơn vị khoảng cách. Giải thích vì sao chỉ đổi thang một tọa độ có thể cho đáp án khác.",
    ),
    t(
      "Doubling both coordinates doubles both Euclidean and Manhattan distances and preserves their rankings. Scaling one coordinate changes its influence relative to the other.",
      "Nhân đôi cả hai tọa độ làm hai khoảng cách tăng gấp đôi và giữ thứ tự. Chỉ đổi một tọa độ làm đổi ảnh hưởng tương đối của nó.",
    ),
  ],
  "similarity-neighborhood": [
    t(
      "After your votes, assume the closest case is outside the range checked in validation. Distinguish the class the algorithm votes for from a decision to send the case to review. Explain why a three-to-two vote does not, without calibration, promise a 60% chance that the assigned class is correct.",
      "Sau khi đếm phiếu, giả sử bản ghi gần nhất vẫn xa hơn khoảng đã kiểm tra trong xác thực. Phân biệt nhãn do thuật toán bỏ phiếu với quyết định chuyển người xem. Giải thích vì sao ba phiếu trên năm không bảo đảm xác suất đúng là 60% nếu chưa hiệu chuẩn.",
    ),
    t(
      "Keep the vote as the algorithm's output but flag weak support. A policy can abstain based on distance without changing the mechanics of the equal-weight vote.",
      "Giữ kết quả bỏ phiếu của thuật toán nhưng đánh dấu bằng chứng yếu. Quy tắc có thể từ chối tự phân lớp dựa vào độ xa mà không đổi cách bỏ phiếu ngang nhau.",
    ),
  ],
  "similarity-partition": [
    t(
      "Keep the trained centers fixed when placing the new area. The coordinates describe volumes; if the claim involves return risk, show where a denominator belongs in the analysis.",
      "Giữ tâm đã học cố định khi đặt khu mới. Tọa độ mô tả số lượng; nếu kết luận về rủi ro trả hàng, chỉ rõ mẫu số cần dùng.",
    ),
    t(
      "Compare returns per eligible order over the same window, not the raw return coordinate alone. Cluster membership is not evidence of a cause or of a higher group rate by itself.",
      "So số trả trên đơn đủ điều kiện trong cùng kỳ, không chỉ nhìn tọa độ số trả. Thuộc cụm không tự chứng minh nguyên nhân hay tỷ lệ nhóm cao hơn.",
    ),
  ],
  "similarity-hierarchy": [
    t(
      "Label the within-pair merges and the last cross-pair join. Do not draw arrows between independent branches; their relationship is shown by where they meet on the height axis.",
      "Ghi độ cao gộp trong từng cặp và lần gộp cuối giữa hai cặp. Không vẽ mũi tên giữa nhánh độc lập; quan hệ được thể hiện bằng nơi chúng gặp nhau trên trục độ cao.",
    ),
    t(
      "The initial merges stay at 2 km. The nearest cross-pair gap becomes 4, the farthest becomes 8. A cut at 5 joins the groups under single linkage but not complete linkage.",
      "Hai lần gộp đầu vẫn 2 km. Cặp gần nhất giữa hai nhóm cách 4, cặp xa nhất cách 8. Cắt ở 5 gộp nhóm khi liên kết đơn, không gộp khi liên kết hoàn toàn.",
    ),
  ],
  "generalization-errors": [
    t(
      "Include a column for validation minus training error in percentage points and compare against the same baseline. Separate a small gap from a small validation error.",
      "Thêm cột sai số xác thực trừ huấn luyện theo điểm phần trăm và so cùng quy tắc mốc. Phân biệt chênh nhỏ với lỗi xác thực nhỏ.",
    ),
    t(
      "The new candidate's gap is 19% − 18% = 1 point. Its 19% validation error still exceeds the shallow tree's 13%, so the smallest gap is not the selection criterion here.",
      "Chênh của phương án mới là 19% − 18% = 1 điểm. Lỗi xác thực 19% vẫn cao hơn 13% của cây nông, nên không chọn theo chênh nhỏ nhất.",
    ),
  ],
  "generalization-curve": [
    t(
      "Annotate the last point with the incremental improvement. Ask whether the new sample brought a different date mix or only more comparable observations; that changes how to interpret the extra gain.",
      "Ghi cạnh điểm cuối mức cải thiện tăng thêm. Hỏi mẫu mới đổi cơ cấu ngày hay chỉ thêm quan sát tương đồng; điều này ảnh hưởng cách đọc mức cải thiện.",
    ),
    t(
      "Validation improves by 3 minutes from 50 to 100 but 0.2 minute from 200 to 400. The later small gain could be sensitive to variation across splits, so estimate that variation and the cost of extra data.",
      "Xác thực giảm 3 phút từ 50 lên 100 nhưng chỉ giảm 0,2 từ 200 lên 400. Mức nhỏ ở đoạn sau có thể nhạy với lượt chia, nên cần đo dao động và chi phí thêm dữ liệu.",
    ),
  ],
  "generalization-regularize": [
    t(
      "Add a feasibility column for whether the subgroup meets its limit. Explain whether the smaller aggregate loss is enough to promote the new setting.",
      "Thêm cột kiểm tra nhóm có đạt giới hạn không. Giải thích lỗi chung nhỏ hơn có đủ để chọn thiết lập mới không.",
    ),
    t(
      "The new setting is lower overall, 14% versus 15%, but six subgroup errors exceed the limit of three. The prior setting remains eligible with two subgroup errors.",
      "Thiết lập mới thấp hơn về tổng, 14% so 15%, nhưng sáu lỗi nhóm vượt ngưỡng ba. Thiết lập trước còn đạt điều kiện vì chỉ có hai lỗi nhóm.",
    ),
  ],
  "generalization-split": [
    t(
      "State which month supplied each label and reserve a new period for any model changes you propose. The cost calculation uses the February outcomes only for comparison, not for refitting.",
      "Nêu tháng nào cung cấp nhãn và giữ kỳ mới cho các thay đổi đề xuất. Phép tính chi phí chỉ dùng kết quả tháng 2 để so, không huấn luyện lại.",
    ),
    t(
      "With the original counts, J48 costs 5 and uses three slots; ZeroR costs 6 and uses none. The lower cost for J48 does not make it feasible under the two-slot cap.",
      "Theo số liệu ban đầu, J48 tốn 5 và dùng ba lượt; ZeroR tốn 6 và không dùng lượt nào. Chi phí thấp hơn không làm J48 khả thi dưới giới hạn hai lượt.",
    ),
  ],
  "evaluation-matrix": [
    t(
      "Build a two-row confusion matrix for each rule and include total flagged and actual returns. Then compare the change in burden with the change in coverage, without treating either as an approval recommendation.",
      "Lập ma trận hai hàng cho mỗi quy tắc, ghi tổng cảnh báo và tổng thực tế. So phần tải tăng với mức bao phủ tăng nhưng đừng coi riêng số đó là đề xuất chấp nhận.",
    ),
    t(
      "The later policy requires four extra reviews: two additional true alerts and two additional false ones. Recall rises by 20 percentage points, but precision falls from 6/8 to 8/12. The preferred rule depends on the review limit and error costs.",
      "Quy tắc sau cần thêm bốn lượt: hai cảnh báo đúng và hai cảnh báo nhầm. Recall tăng 20 điểm phần trăm nhưng precision giảm từ 6/8 còn 8/12. Chọn quy tắc nào còn tùy giới hạn và chi phí lỗi.",
    ),
  ],
  "evaluation-threshold": [
    t(
      "Prepare one row per threshold with columns for true alerts, false alerts, misses and total reviews. Label the data validation, and write a separate sentence on how the selected threshold would be checked on later orders.",
      "Lập một dòng cho mỗi ngưỡng với cột cảnh báo đúng, cảnh báo nhầm, ca bỏ sót và tổng lượt xem. Ghi rõ đây là tập xác thực, rồi viết riêng cách kiểm tra ngưỡng đã chọn trên đơn kỳ sau.",
    ),
    t(
      "Freeze the candidate before opening later outcomes. Compare on all eligible later orders using the same capacity and return window. If no later rule can fit the limit, report that rather than raising capacity after seeing results.",
      "Chốt ứng viên trước khi mở kết quả kỳ sau. So trên mọi đơn kỳ sau đủ điều kiện với cùng giới hạn và cửa sổ trả hàng. Nếu quy tắc sau vượt tải, phải báo thay vì sửa giới hạn sau khi xem kết quả.",
    ),
  ],
  "evaluation-regression": [
    t(
      "Write a caption identifying whether the 55-minute delivery was overpredicted or underpredicted. Explain why the difference between the new MAE and RMSE is a prompt to inspect the tail rather than a reason to delete the fourth row.",
      "Viết chú thích nêu đơn 55 phút bị dự báo cao hay thấp. Giải thích vì sao chênh MAE–RMSE mới là lý do kiểm tra phần đuôi, không phải xóa dòng thứ tư.",
    ),
    t(
      "At prediction 40 the residual is +15 minutes, an underestimate. It contributes 15 to absolute loss and 225 to squared loss; preserve it unless source evidence shows a measurement problem.",
      "Với dự báo 40, phần dư +15 phút, tức dự báo thấp. Nó đóng góp 15 vào tổng trị tuyệt đối, 225 vào tổng bình phương; giữ lại trừ khi có bằng chứng số đo sai.",
    ),
  ],
  "evaluation-comparison": [
    t(
      "Report separately the gain on the five shared rows and the gain on all six rows with fallback, both against baseline B. Add the fraction of requests the model can score without fallback.",
      "Báo riêng mức cải thiện trên năm dòng chung và trên đủ sáu dòng có dự phòng, đều so với mốc B. Bổ sung tỷ lệ yêu cầu mô hình tự dự báo được.",
    ),
    t(
      "On five rows A totals 22 and B 26, so MAE is 4.4 vs 5.2. With fallback, A's total becomes 26 over six, while B totals 30; coverage without fallback is 5/6. These answer different questions about model versus policy.",
      "Trên năm dòng, A tổng 22 và B 26, nên MAE là 4,4 so 5,2. Có dự phòng, A tổng 26 trên sáu, B tổng 30; độ bao phủ không dùng dự phòng là 5/6. Hai phép so trả lời hai câu hỏi về mô hình và quy tắc.",
    ),
  ],
  "web-permission": [
    t(
      "Write the requested output as a schema: category, reporting period, median age with its unit, and eligible count. Explain why total listing count and average age cannot reconstruct a median.",
      "Viết lược đồ đầu ra: danh mục, kỳ báo cáo, trung vị tuổi tin kèm đơn vị và số tin đủ điều kiện. Giải thích vì sao tổng số tin và tuổi trung bình không dựng lại được trung vị.",
    ),
    t(
      "Different distributions can share a count and mean while their medians differ. Request approved aggregate medians and eligible counts for the exact period; raw profiles are not necessary for this question.",
      "Hai phân bố có thể cùng số lượng và trung bình nhưng khác trung vị. Yêu cầu trung vị tổng hợp đã được phép và số tin đủ điều kiện đúng kỳ; không cần hồ sơ cá nhân.",
    ),
  ],
  "web-event": [
    t(
      "After adding the two events, show one row per eligible session, not just a total. State which new event changes the count of clicked sessions and which only adds to the event count.",
      "Sau khi thêm hai sự kiện, lập một dòng mỗi phiên đủ điều kiện thay vì chỉ báo tổng. Nêu sự kiện nào tăng số phiên có lượt nhấp và sự kiện nào chỉ tăng số lượt.",
    ),
    t(
      "C4 is another click in S2, which already had a click. C5 makes S3 a clicked session. Five distinct events occur in three sessions; 3/4 of registered sessions clicked.",
      "C4 là lượt mới ở S2, vốn đã có nhấp. C5 làm S3 trở thành phiên có nhấp. Có năm sự kiện phân biệt trong ba phiên; 3/4 phiên trong danh sách có lượt nhấp.",
    ),
  ],
  "web-provenance": [
    t(
      "Give the v3 manifest fields even if the unit remains unknown. Include what to compare with a trusted overlap record and how to publish a source caveat if v3 cannot yet be joined.",
      "Ghi các trường của bản kê v3 dù đơn vị chưa xác định. Nêu cần so gì với bản ghi chung đáng tin và ghi chú gì nếu chưa thể ghép v3.",
    ),
    t(
      "Record source, retrieval date, version, field name and missing unit. Compare both items and the documented denomination; don't infer cents just because that fits history. Keep the version gap visible.",
      "Ghi nguồn, ngày lấy, phiên bản, tên trường và đơn vị chưa rõ. Đối chiếu cả hai sản phẩm với đơn vị đã được công bố; không đoán xu chỉ vì khớp lịch sử. Giữ dấu ngắt giữa phiên bản.",
    ),
  ],
  "web-coverage": [
    t(
      "Keep a separate column for eligibility, observation and completion. Mark the two recovered records as observed while preserving the unknown state of A05 and A06. Use the chart only to check how the bounds move, not as a substitute for reporting them.",
      "Tách cột đủ điều kiện, đã quan sát và hoàn tất. Đánh dấu hai dòng khôi phục là đã quan sát nhưng A05 và A06 vẫn chưa biết. Dùng hình để kiểm tra khoảng cận dịch thế nào, không thay cho việc báo số cận.",
    ),
    t(
      "App is observed for 4/6, with an observed rate of 2/4. The full App rate can be 2/6 to 4/6. This still straddles the Web rate of 3/6, so a rank claim is not supported.",
      "App đã quan sát 4/6, tỷ lệ quan sát 2/4. Tỷ lệ toàn App có thể từ 2/6 đến 4/6. Khoảng vẫn bao quanh Web 3/6 nên chưa kết luận được thứ hạng.",
    ),
  ],
  "text-corpus": [
    t(
      "Write a three-column record: prediction-time message, later evidence used only to audit the label, and annotation decision. Include what to do when two charge and delivery labels are both defensible.",
      "Viết bản ghi ba cột: tin lúc dự báo, thông tin về sau chỉ dùng kiểm tra nhãn, và quyết định gán nhãn. Nêu cách xử lý nếu cả nhãn thanh toán và giao hàng đều có lý.",
    ),
    t(
      "Retain the initial 'charged twice' text only for input. Apply an explicit primary-routing rule or escalate disagreements for adjudication. Do not include the resolution or its eventual category in the features.",
      "Chỉ giữ tin đầu «bị tính phí hai lần» làm đầu vào. Áp quy tắc chọn nhóm chính hoặc chuyển ca bất đồng cho người phân xử. Không đưa kết quả xử lý hoặc nhóm cuối vào biến.",
    ),
  ],
  "text-tokens": [
    t(
      "Write both representations in a table, then try removing the first token. Identify which part of the message becomes identical and what that means for routing. Before rolling out a stop-word change, name one more pair of messages for which you want a reviewer to verify that the distinction is preserved.",
      "Lập bảng hai cách biểu diễn rồi thử bỏ đơn vị đầu. Xác định phần nào của hai tin trở thành giống hệt và ý nghĩa với phân luồng. Trước khi đổi danh sách bỏ từ, nêu một cặp tin khác cần người rà soát xác nhận vẫn giữ được khác biệt.",
    ),
    t(
      "Both then retain 'nhận tiền'. Dropping 'chưa' or 'đã' erases the distinction between not yet received and already received. Adjacent pairs keep some local context without preserving all sentence structure. Another check is 'không bị trừ tiền' versus 'bị trừ tiền': the token 'không' must survive to distinguish them.",
      "Cả hai còn «nhận tiền». Bỏ «chưa» hoặc «đã» làm mất khác biệt giữa chưa nhận và đã nhận. Cặp liền nhau giữ một phần ngữ cảnh chứ không giữ toàn bộ cấu trúc câu. Một cặp khác là «không bị trừ tiền» và «bị trừ tiền»: phải giữ «không» để phân biệt.",
    ),
  ],
  "text-weights": [
    t(
      "Build the query table with Token, Raw TF, Training DF, Frozen IDF and Weight. Put unseen tokens in a separate diagnostic list and do not create a trained column just to represent the new query.",
      "Lập bảng truy vấn gồm Đơn vị, TF thô, DF huấn luyện, IDF đã chốt và Trọng số. Đưa từ chưa gặp vào danh sách chẩn đoán riêng, không tạo thêm cột đã học chỉ vì có truy vấn mới.",
    ),
    t(
      "With smoothed IDF, 'late' has DF 2 and TF 2, while 'help' has DF 4 and TF 1. 'Chargeback' is unseen and must not change the trained vocabulary. Monitor its prevalence if later tickets repeatedly contain it.",
      "Với IDF làm trơn, «late» có DF 2 và TF 2, «help» có DF 4 và TF 1. «Chargeback» chưa gặp nên không đổi từ vựng đã học. Nếu từ đó xuất hiện lặp ở phiếu mới, theo dõi tần suất để đánh giá lại.",
    ),
  ],
  "text-text-evaluation": [
    t(
      "Draw a subgroup scorecard with tested count, correct before review and correct under the hypothetical change. Specify whether the same review would change the Vietnamese result and what staffing assumption it makes.",
      "Lập bảng theo nhóm ghi số kiểm định, số đúng trước rà soát và số đúng theo giả định mới. Ghi rõ liệu cách rà soát có đổi kết quả nhóm tiếng Việt không và đang giả định gì về nhân lực.",
    ),
    t(
      "The multilingual group gains two correct decisions at the same denominator, while the Vietnamese row is unchanged by assumption. Verify how many tickets actually need review, not merely how many a reviewer could correct.",
      "Nhóm đa ngôn ngữ đúng thêm hai phiếu với mẫu số không đổi; hàng tiếng Việt giữ nguyên theo giả định. Phải kiểm tra bao nhiêu phiếu thực sự cần xem, không chỉ bao nhiêu ca có thể sửa đúng.",
    ),
  ],
};
