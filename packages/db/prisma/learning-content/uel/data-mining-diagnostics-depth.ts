import type { MiningConceptExpansion } from "./data-mining-concept-depth";

export const miningDiagnosticsDepth: Readonly<
  Record<string, MiningConceptExpansion>
> = {
  "workflow-decision-concept": {
    replaceDuplicateSection: true,
    explanation: [
      "Specify who will act, which records are eligible, when they are scored, how long outcomes take to become known, and how many records can be reviewed. Compare a proposal with the best simple rule the team could use at that time, not with information collected later. The number found within the same limited workload is often more relevant than accuracy across all rows.",
      "Hãy ghi ai sẽ xử lý, hồ sơ nào đủ điều kiện, lúc nào chấm điểm, phải chờ bao lâu mới biết kết quả và có thể rà soát tối đa bao nhiêu hồ sơ. So quy tắc mới với một cách đơn giản mà nhóm thực sự dùng được lúc đó, không so với dữ liệu thu được sau này. Với cùng một khối lượng rà soát, số trường hợp phát hiện được thường có ý nghĩa hơn tỷ lệ dự báo đúng trên tất cả các dòng.",
    ],
    example: [
      "A team can inspect ten shipments a day. On the same set of 100 completed shipments, a priority rule flags four of the eight shipments eventually returned, while the oldest-first rule flags two. Both use the same ten inspection slots. This comparison shows which rule flags more known returns, not whether inspection would prevent them.",
      "Nhóm chỉ kiểm tra được 10 lô hàng mỗi ngày. Trong cùng một tập 100 lô đã hoàn tất, có 8 lô cuối cùng bị trả. Quy tắc xếp ưu tiên đánh dấu 4 lô trong số đó, còn quy tắc kiểm tra lô cũ trước đánh dấu 2. Cả hai dùng đúng 10 lượt kiểm tra. So sánh này cho biết cách nào đánh dấu được nhiều lô bị trả hơn, không cho biết việc kiểm tra có ngăn được trả hàng không.",
    ],
    task: [
      "On a different set of 80 shipments with six returns, both rules flag eight cases. Rule A flags three known returns and rule B flags four. Which has the higher share of confirmed returns within the review list? What separate question must you answer before claiming fewer shipments will be returned?",
      "Ở tập khác gồm 80 lô, có 6 lô bị trả và mỗi quy tắc đánh dấu 8 lô. Quy tắc A đánh dấu đúng 3 lô bị trả, còn B đánh dấu đúng 4. Cách nào có tỷ lệ lô bị trả cao hơn trong danh sách kiểm tra? Trước khi nói số lô bị trả sẽ giảm, phải trả lời câu hỏi nào khác?",
    ],
    answer: [
      "At the same capacity, B has 4/8 = 50%, compared with A's 3/8 = 37.5%. You would need a separate evaluation to establish whether reviewing a shipment reduces the probability it will be returned, rather than merely locating a shipment more likely to be returned.",
      "Với cùng số lượt kiểm tra, B đạt 4/8 = 50%, còn A đạt 3/8 = 37,5%. Cần đánh giá riêng xem việc kiểm tra có làm giảm khả năng lô hàng bị trả hay chỉ giúp tìm đúng lô vốn dễ bị trả hơn.",
    ],
  },
  "generalization-errors-concept": {
    replaceDuplicateSection: true,
    explanation: [
      "Compare candidate rules on identical validation records, using the same error measure. A gap between training and validation error can point to a model that fits the training sample too closely, but it can also appear if the later population changes. Compare the baseline on both sets and examine changes in coverage and input distributions before choosing a diagnosis.",
      "So các quy tắc trên cùng các dòng xác thực và cùng một thước đo sai số. Khoảng cách giữa sai số huấn luyện và xác thực có thể là dấu hiệu mô hình bám quá sát mẫu cũ, nhưng cũng có thể do nhóm hồ sơ kỳ sau thay đổi. Kiểm tra cách dự báo làm mốc trên cả hai tập, rồi xem dữ liệu bao phủ nhóm nào và các đầu vào phân bố ra sao trước khi kết luận.",
    ],
    example: [
      "A simple rule misclassifies 14% of training cases and 16% of validation cases. A more flexible rule misses only 4% in training but 22% on the same validation cases. If lower error is the selection criterion, the simple rule wins. Only after making that choice should you report its performance on the separate test.",
      "Quy tắc đơn giản phân loại sai 14% trên tập huấn luyện và 16% trên tập xác thực. Quy tắc linh hoạt hơn chỉ sai 4% khi huấn luyện, nhưng sai 22% trên chính các hồ sơ xác thực đó. Nếu chọn theo tỷ lệ sai thấp hơn, chọn quy tắc đơn giản. Sau khi chốt mới báo kết quả của quy tắc này trên tập kiểm tra riêng.",
    ],
    task: [
      "On a later cohort, a baseline that missed 15% now misses 28%, and a fitted rule moves from 12% to 27%. Does this by itself show that the fitted rule was too complex? Name two checks that could distinguish a changed cohort from a model-specific failure.",
      "Ở đợt sau, cách dự báo làm mốc tăng tỷ lệ sai từ 15% lên 28%, còn mô hình đã huấn luyện tăng từ 12% lên 27%. Chỉ từ đó có thể kết luận mô hình quá phức tạp không? Nêu hai việc cần kiểm tra để phân biệt thay đổi chung của nhóm hồ sơ với lỗi riêng của mô hình.",
    ],
    answer: [
      "No. The baseline degrades too, so the table alone does not diagnose complexity. Compare both rules by the same customer or data-source groups, and check whether outcome coverage, labeling or the mix of groups changed. A rise concentrated in a newly represented group means something different from a rise for only the fitted rule within comparable groups.",
      "Không. Cách làm mốc cũng sai nhiều hơn, nên bảng kết quả chưa nói được nguyên nhân là độ phức tạp. So cả hai cách theo cùng nhóm khách hoặc nguồn dữ liệu; kiểm tra xem mức độ ghi nhận kết quả, cách gán nhãn hay tỷ trọng các nhóm có thay đổi không. Sai số tăng ở một nhóm mới xuất hiện khác với việc chỉ mô hình sai hơn trong những nhóm vẫn có thể so sánh.",
    ],
  },
  "similarity-distance-concept": {
    explanation: [
      "Scale and weight serve different purposes. Scaling puts input differences on comparable units. Weighting says how much a given difference should count. For a weighted Euclidean distance, multiply each squared difference by its weight, add the products, then take the square root. For weighted Manhattan distance, multiply each absolute difference by its weight and add, without taking a square root.",
      "Đổi thang đo và đặt trọng số là hai việc khác nhau. Đổi thang để các chênh lệch có thể so sánh. Trọng số quy định mỗi chênh lệch ảnh hưởng thế nào đến kết quả. Với khoảng cách Euclid có trọng số, bình phương từng chênh lệch, nhân với trọng số tương ứng, cộng lại rồi lấy căn bậc hai. Với Manhattan có trọng số, lấy trị tuyệt đối của từng chênh lệch, nhân trọng số rồi cộng; không lấy căn.",
    ],
    example: [
      "Two suppliers differ by three scaled units on delivery time and four on defect rate. Euclidean distance is five with both weights set to one. With weights one and four, it is √(9 + 64) ≈ 8.54. The extra emphasis comes from the choice to penalize defects more, not from a change to the source records.",
      "Hai nhà cung cấp chênh nhau 3 đơn vị đã đổi thang về thời gian giao và 4 đơn vị về tỷ lệ lỗi. Khoảng cách Euclid bằng 5 khi cả hai trọng số đều bằng 1. Dùng trọng số 1 và 4 thì khoảng cách là √(9 + 64) ≈ 8,54. Mức phạt tăng vì ta coi chênh lệch tỷ lệ lỗi quan trọng hơn, không phải vì số liệu gốc thay đổi.",
    ],
    task: [
      "Relative to a reference supplier, A has scaled differences (3, 0) and B has (0, 2). Which is nearer with equal weights? Which is nearer if the defect-rate weight is four and the delivery-time weight stays one?",
      "So với nhà cung cấp tham chiếu, A có hai chênh lệch đã đổi thang là (3, 0), còn B là (0, 2). Ai gần hơn khi hai trọng số bằng nhau? Ai gần hơn khi trọng số tỷ lệ lỗi tăng lên 4, còn trọng số thời gian giao vẫn bằng 1?",
    ],
    answer: [
      "With both weights one, B is nearer: 2 rather than 3. With weights one and four, B is at √(4 × 2²) = 4 while A stays at three. Record why the weight changed before using the new ranking.",
      "Khi cả hai trọng số bằng 1, B gần hơn: khoảng cách 2 thay vì 3. Với trọng số 1 và 4, khoảng cách của B là √(4 × 2²) = 4, còn A vẫn bằng 3. Trước khi dùng thứ hạng mới, ghi rõ vì sao đổi trọng số.",
    ],
  },
  "similarity-hierarchy-concept": {
    replaceFoundation: true,
    explanation: [
      "Agglomerative clustering starts with each observation in its own group and repeatedly merges the closest two groups. Single linkage uses the nearest cross-group pair; complete linkage uses the farthest; average linkage takes the mean across all cross-group pairs. In a dendrogram, the height of a join is the linkage distance at that merge. Cutting the tree at a height gives a flat grouping: observations already connected below the cut belong together. An isolated bridge point can join long chains under single linkage; check whether such a chain makes sense for the data.",
      "Phân cụm kết tụ bắt đầu với mỗi quan sát là một cụm rồi lần lượt gộp hai cụm gần nhau nhất. Liên kết đơn dùng cặp gần nhất giữa hai cụm; liên kết đầy đủ dùng cặp xa nhất; liên kết trung bình lấy trung bình khoảng cách của mọi cặp giữa hai cụm. Trên cây phân cụm, độ cao của một nút nối là khoảng cách tại lúc gộp. Nếu cắt ngang cây ở một độ cao, các quan sát đã nối với nhau bên dưới vạch cắt thuộc cùng cụm. Với liên kết đơn, một điểm nằm giữa có thể nối thành chuỗi dài; cần xem nhóm đó có ý nghĩa với dữ liệu không.",
    ],
    example: [
      "On a line, A is at 0, B at 1 and C at 3. A and B merge first at one. The distance from {A, B} to C is two under single linkage, three under complete linkage and 2.5 under average linkage.",
      "Trên trục số, A ở 0, B ở 1 và C ở 3. A và B gộp trước ở độ cao 1. Khoảng cách từ cụm {A, B} đến C là 2 theo liên kết đơn, 3 theo liên kết đầy đủ và 2,5 theo liên kết trung bình.",
    ],
    task: [
      "Now put C at 4, leaving A and B unchanged. At a cut height of 3.25, which rules group all three? What does a different grouping tell you about the data?",
      "Bây giờ đặt C tại 4, giữ nguyên A và B. Nếu cắt cây ở độ cao 3,25, cách liên kết nào gom cả ba điểm? Từ việc cách chia thay đổi, có thể kết luận điều gì?",
    ],
    answer: [
      "Single linkage joins C at three. Complete joins at four; average joins at 3.5. Only single linkage puts all three into one cluster below 3.25. The grouping depends on how you define closeness, not on known class labels.",
      "Liên kết đơn gộp C ở độ cao 3. Liên kết đầy đủ gộp ở 4; liên kết trung bình gộp ở 3,5. Chỉ liên kết đơn gom cả ba điểm bên dưới vạch 3,25. Cách chia phụ thuộc vào cách định nghĩa hai cụm gần nhau, không phản ánh nhãn đã biết trước.",
    ],
  },
  "evaluation-regression-concept": {
    replaceFoundation: true,
    explanation: [
      "In this lesson, a residual is the observed amount minus the predicted amount. A positive residual means the prediction was too low. The mean signed residual measures overall direction, but positive and negative misses can cancel. Mean absolute error (MAE) averages the sizes of the misses. Root mean squared error (RMSE) squares those misses before averaging and takes the square root to return to the original units. That gives occasional large errors more influence. With demand near zero, prefer a meaningful absolute-unit comparison over dividing by near-zero values.",
      "Trong bài này, phần dư bằng giá trị quan sát trừ giá trị dự báo. Phần dư dương nghĩa là dự báo thấp hơn thực tế. Trung bình phần dư cho biết xu hướng lệch, nhưng sai lệch dương và âm có thể triệt tiêu nhau. MAE là trung bình độ lớn của sai lệch. RMSE bình phương các sai lệch, lấy trung bình rồi khai căn để trở về đơn vị ban đầu. Vì vậy, một vài lần sai lệch lớn sẽ ảnh hưởng nhiều hơn. Khi nhu cầu gần 0, nên so bằng đơn vị gốc nếu đơn vị đó có ý nghĩa, thay vì chia cho số rất nhỏ.",
    ],
    example: [
      "Observed demand is 20, 25, 30 and 35 units on four dates. Predictions of 18, 27, 28 and 37 produce residuals +2, −2, +2 and −2. The mean signed residual is zero, but MAE and RMSE are both two units. A zero signed average does not mean accurate forecasts.",
      "Nhu cầu thực tế trong bốn ngày lần lượt là 20, 25, 30 và 35 sản phẩm. Dự báo 18, 27, 28 và 37 cho phần dư +2, −2, +2 và −2. Trung bình phần dư bằng 0, nhưng MAE và RMSE đều bằng 2 sản phẩm. Trung bình có dấu bằng 0 không có nghĩa dự báo chính xác.",
    ],
    task: [
      "A second model predicts 20, 25, 26 and 39 on those same dates. Compare the two models by MAE and RMSE. What else would you check before recommending one?",
      "Mô hình thứ hai dự báo 20, 25, 26 và 39 cho cùng bốn ngày. So sánh hai mô hình theo MAE và RMSE. Trước khi đề xuất chọn một mô hình, cần xem thêm gì?",
    ],
    answer: [
      "The second model has residuals 0, 0, +4 and −4. Its MAE is still two, but its RMSE is √8 ≈ 2.83 units, compared with two for the first model. Plot residuals by date and against predictions on a longer held-out period. Check whether large misses cluster on busy dates and whether too-low and too-high forecasts have different costs.",
      "Mô hình thứ hai có phần dư 0, 0, +4 và −4. MAE vẫn bằng 2, nhưng RMSE là √8 ≈ 2,83 sản phẩm, so với 2 của mô hình đầu. Trên giai đoạn đánh giá dài hơn, vẽ phần dư theo ngày và theo mức dự báo. Xem sai lệch lớn có tập trung vào ngày cao điểm không và dự báo thiếu hay thừa có gây chi phí khác nhau không.",
    ],
  },
  "web-permission-concept": {
    replaceFoundation: true,
    explanation: [
      "Start a web data project by defining the research question and the minimum data needed to answer it. Keep a project record with the approved source, allowed purpose, fields, access method, who can use the extract and when it should be deleted. Treat obtaining data, joining it with other records and publishing results as separate decisions. When the source owner has not approved a proposed use, hold that part of the work and rehearse with a synthetic fixture instead.",
      "Khi làm một dự án dữ liệu web, trước hết hãy nêu câu hỏi và xác định lượng dữ liệu tối thiểu đủ để trả lời. Hồ sơ dự án cần ghi nguồn được duyệt, mục đích, các cột cần lấy, cách truy cập, ai được dùng bản trích xuất và khi nào phải xóa. Lấy dữ liệu, ghép với nguồn khác và công bố kết quả là ba việc cần xem xét riêng. Nếu bên quản lý nguồn chưa đồng ý với mục đích dự kiến, tạm dừng phần đó và tập bằng dữ liệu mô phỏng.",
    ],
    example: [
      "To compare whether two product categories have different weekly return rates, a team uses an approved export with week, category, delivered count and returned count. No customer names, order IDs or message text are needed. It calculates each rate using that category's delivered count.",
      "Để so tỷ lệ trả hàng theo tuần giữa hai nhóm sản phẩm, nhóm phân tích dùng bản xuất đã duyệt gồm tuần, nhóm sản phẩm, số đơn đã giao và số đơn bị trả. Không cần tên khách, mã đơn hay nội dung tin nhắn. Mẫu số của mỗi tỷ lệ là số đơn đã giao của chính nhóm đó.",
    ],
    task: [
      "The team next wants monthly instead of weekly comparisons. Another analyst proposes adding customer emails from a separate export. Which fields are sufficient now, and what would justify revisiting the source approval?",
      "Nhóm muốn chuyển sang so sánh theo tháng. Một thành viên đề xuất ghép thêm email khách hàng từ bản xuất khác. Những cột nào là đủ? Khi nào cần xem lại phạm vi đã được duyệt?",
    ],
    answer: [
      "Use month, category, delivered count and returned count. Request an approved monthly aggregate or specify how boundary weeks are handled; do not quietly count one week in two months. Emails are unnecessary. Revisit approval if a new project question actually needs individual records or a new join.",
      "Dùng tháng, nhóm sản phẩm, số đơn đã giao và số đơn bị trả. Xin bảng tổng hợp tháng đã duyệt, hoặc ghi rõ cách xử lý tuần vắt qua hai tháng; không đếm một tuần vào cả hai tháng. Không cần email. Chỉ xem lại phạm vi đã duyệt nếu câu hỏi mới thật sự cần dữ liệu từng người hoặc cần ghép nguồn khác.",
    ],
  },
  "web-provenance-concept": {
    replaceFoundation: true,
    explanation: [
      "Provenance records where your data came from and how it became the analysis table. A snapshot is the particular copy you used; its manifest identifies the version, export time and time zone, coverage, keys, units and processing steps. Keep original and derived units separate. If the provider revises the same date range, identify both versions rather than overwriting the old one. This lets another analyst rerun a result or explain why it changed.",
      "Thông tin về nguồn gốc cho biết dữ liệu lấy từ đâu và đã qua những bước nào để thành bảng phân tích. Bản chụp là bản sao cụ thể đã dùng; bảng mô tả đi kèm ghi phiên bản, giờ xuất và múi giờ, phạm vi, khóa, đơn vị và các bước xử lý. Tách cột số gốc khỏi cột đã quy đổi. Nếu bên cung cấp sửa số của cùng một giai đoạn, ghi nhận hai phiên bản thay vì ghi đè bản cũ. Nhờ vậy người khác có thể tính lại hoặc giải thích vì sao kết quả đổi.",
    ],
    example: [
      "A shop's January catalog export has item ID SK17, price 1299 and currency USD. The schema says the price is in cents, so the derived price is 12.99 USD. Save the raw amount and schema version with the dated export. The live listing may change before next month's audit.",
      "Bản xuất danh mục tháng 1 của cửa hàng có mặt hàng SK17, giá 1299 và mã tiền USD. Tài liệu về cấu trúc dữ liệu ghi giá theo cent, nên cột quy đổi là 12,99 USD. Lưu số gốc và phiên bản cấu trúc cùng bản xuất có ngày. Đến đợt kiểm tra tháng sau, trang bán hàng có thể đã đổi giá.",
    ],
    task: [
      "A corrected January export has SK17 at 1199. A February export has a price of 12.50 for the same item but no unit metadata. What should you keep, report and check before comparing the months?",
      "Trong bản tháng 1 đã sửa, SK17 có giá 1199. Bản tháng 2 ghi 12,50 nhưng không nêu đơn vị. Cần lưu gì, báo gì và kiểm tra gì trước khi so hai tháng?",
    ],
    answer: [
      "Keep both January versions and document which supports each report. If the schema is still cents, identify 11.99 USD as the revised January value. Mark February's unit unknown until confirmed. Do not divide the February value by 100 or compare it as dollars based only on the decimal point.",
      "Lưu cả hai phiên bản tháng 1 và ghi báo cáo nào dùng bản nào. Nếu cấu trúc vẫn dùng cent, ghi 11,99 USD là giá tháng 1 sau khi sửa. Đánh dấu đơn vị tháng 2 chưa rõ cho đến khi xác minh. Không tự chia giá tháng 2 cho 100 hoặc coi đó là USD chỉ vì số có phần thập phân.",
    ],
  },
  "text-corpus-concept": {
    replaceFoundation: true,
    explanation: [
      "A corpus is a collection of texts selected for a defined purpose. Define a document by what the model will receive at prediction time: one message, a thread up to a cutoff, or a complete report. Define labels by the decision the model supports, and write down how reviewers handle unclear or overlapping cases. Divide records by the source of dependence, such as a ticket ID, so nearly identical messages do not appear in both training and evaluation.",
      "Ngữ liệu là tập văn bản được chọn cho một mục đích cụ thể. Hãy xác định một mẫu văn bản theo những gì mô hình sẽ nhận lúc dự báo: một tin nhắn, cuộc trao đổi đến một thời điểm chốt, hay cả báo cáo. Đặt nhãn theo quyết định cần hỗ trợ và ghi cách xử lý khi nội dung chưa rõ hoặc thuộc nhiều nhóm. Khi chia tập, giữ dữ liệu có liên hệ, chẳng hạn các tin cùng mã phiếu, ở cùng một phía để nội dung gần trùng không lọt vào cả tập huấn luyện lẫn tập đánh giá.",
    ],
    example: [
      "For first-message ticket routing, one document is the customer's opening message and the label is the team that ought to receive the ticket. The final reply may help a reviewer judge the right team after the fact, but it is not input available to the model at routing time.",
      "Khi phân tuyến hỗ trợ từ tin nhắn đầu, mỗi mẫu là lời nhắn mở đầu của khách, còn nhãn là nhóm nên tiếp nhận yêu cầu. Phản hồi cuối có thể giúp người gán nhãn xác định đúng nhóm sau khi xử lý, nhưng mô hình chưa thể nhận phản hồi đó lúc phân tuyến.",
    ],
    task: [
      "An archive has a customer's opening message, two replies and a closure note. A duplicated copy of the opening message has the same ticket ID. What goes into the input, how do you split these records and what do you do if two teams could reasonably handle the ticket?",
      "Kho lưu trữ có tin mở đầu, hai phản hồi và ghi chú đóng phiếu. Một bản trùng của tin mở đầu có cùng mã phiếu. Dữ liệu nào dùng làm đầu vào? Khi chia tập, xử lý các dòng này ra sao? Nếu hai nhóm đều có thể xử lý yêu cầu thì làm gì?",
    ],
    answer: [
      "Keep one copy of the opening message as model input. Keep all records from that ticket on the same side of the split and exclude later fields from the model. Ask reviewers to follow the team's written routing rule, or use a documented ambiguous category if that is part of the task. Do not count the second copy as new evidence.",
      "Chỉ dùng một bản tin mở đầu làm đầu vào. Giữ các dòng cùng phiếu trong một tập và loại các trường phát sinh sau khỏi đầu vào mô hình. Người gán nhãn dùng quy tắc phân tuyến đã thống nhất, hoặc ghi nhãn chưa rõ nếu bài toán có nhóm đó. Không tính bản trùng là một quan sát mới.",
    ],
  },
};
