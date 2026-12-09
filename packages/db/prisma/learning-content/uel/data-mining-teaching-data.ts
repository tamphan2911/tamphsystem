import type { MiningTeachingCase } from "./data-mining-teaching";
import type { Text } from "./types";

const p = (en: string, vi: string): Text => [en, vi];

export const miningTeachingData: readonly MiningTeachingCase[] = [
  {
    key: "workflow-grain",
    title: p(
      "Match the data row to the decision",
      "Chọn đúng đơn vị quan sát trước khi tính",
    ),
    question: p(
      "A shop estimates the fraction of completed orders that later come back. The export has one row per order line. On a return, every line repeats the same order-level label. A quantity of two on one line means two units of that product, not two orders. The eight rows in this file represent five completed orders; all five have been observed through the same return window.",
      "Cửa hàng muốn biết bao nhiêu phần trăm đơn đã giao sau đó bị trả. Tệp xuất có một dòng cho mỗi mặt hàng trong đơn. Với đơn bị trả, tất cả dòng của đơn đều lặp lại cùng nhãn. Số lượng hai trên một dòng là hai sản phẩm, không phải hai đơn. Tám dòng trong tệp thuộc năm đơn và cả năm đều đã được theo dõi hết thời hạn trả hàng.",
    ),
    explain: p(
      "Decide what your numerator and denominator count before making a pivot. Group line prices by order with a sum, but do not sum repeated yes/no flags from the same order. For the label, first verify that all lines agree and then keep one value per order. Otherwise orders with more lines get more influence even when the stated question is about orders, not line items.",
      "Trước khi tạo bảng tổng hợp, xác định tử số và mẫu số đang đếm gì. Cộng tiền các dòng theo mã đơn, nhưng không cộng các nhãn có/không bị lặp trong cùng một đơn. Kiểm tra mọi dòng của đơn có cùng nhãn rồi mới giữ một nhãn. Nếu không, đơn có nhiều mặt hàng sẽ ảnh hưởng nhiều hơn dù câu hỏi đang nói về đơn hàng.",
    ),
    files: [
      [
        "order-grain.csv",
        p("Order-line export (CSV)", "Tệp từng dòng mặt hàng (CSV)"),
      ],
    ],
    steps: [
      p(
        "In a new G column, calculate G2 as =D2*E2 and copy down. E is price per unit in thousand VND. Use a pivot with order ID as rows and Sum of G as a value. Put Min and Max of returned_order next to it. If Min and Max differ, the label needs investigation before the order is counted.",
        "Thêm cột G, nhập =D2*E2 ở ô G2 rồi sao chép xuống. Cột E là đơn giá tính bằng nghìn đồng. Tạo bảng tổng hợp với mã đơn ở hàng và tổng G ở phần giá trị. Thêm giá trị nhỏ nhất và lớn nhất của returned_order. Nếu hai số khác nhau, kiểm tra lại nhãn trước khi tính đơn đó.",
      ),
      p(
        "Above the pivot, record the counts of original lines and unique orders. The amounts for A through E are 250, 280, 220, 260, 160 thousand VND. After confirming labels agree, the order labels are 1, 0, 1, 0, 0. Sum those five labels and divide by five. Compare this with counting the four flagged lines among eight original lines.",
        "Ghi cạnh bảng tổng hợp số dòng gốc và số mã đơn khác nhau. Tổng tiền A đến E lần lượt là 250, 280, 220, 260, 160 nghìn đồng. Sau khi kiểm tra nhãn không mâu thuẫn, năm nhãn theo đơn là 1, 0, 1, 0, 0. Cộng năm nhãn đó rồi chia cho năm. So với cách đếm bốn dòng có nhãn 1 trên tám dòng gốc.",
      ),
    ],
    result: p(
      "The order return rate is 2/5 = 40%. The line-weighted result is 4/8 = 50%. Neither the percentage nor the denominator can be swapped without changing the question. As a check, both the line totals and the five order totals should add to 1,170 thousand VND.",
      "Tỷ lệ trả theo đơn là 2/5 = 40%. Nếu tính theo dòng mặt hàng, kết quả là 4/8 = 50%. Không thể dùng thay nhau vì hai tỷ lệ trả lời hai câu hỏi khác nhau. Dùng tổng tiền để kiểm tra: cộng từ tệp từng dòng hay từ năm đơn đều phải ra 1.170 nghìn đồng.",
    ),
    limitation: p(
      "This file uses an order-level label. It does not tell us whether every item physically came back. To estimate the item return rate you need an item-level return quantity, not repeated order flags.",
      "Tệp chỉ cho biết đơn nào bị trả, không cho biết khách đã trả lại mọi mặt hàng trong đơn hay chưa. Muốn tính tỷ lệ trả theo sản phẩm, cần số lượng trả theo từng mặt hàng, không thể dùng nhãn lặp của đơn.",
    ),
    practiceTitle: p(
      "Rebuild the return rate by sales channel",
      "Tính lại tỷ lệ trả hàng theo kênh bán",
    ),
    practice: p(
      "Add channel to your one-row-per-order result. Use a second pivot to show the returned order count, total orders, and rate by channel. Add a new line A4 worth 50 thousand VND to order A with the same return label. Refresh both pivots. Submit the tables before and after, and explain what changed.",
      "Thêm kênh bán vào bảng mỗi đơn một dòng. Tạo bảng tổng hợp thứ hai để hiện số đơn trả, tổng số đơn và tỷ lệ theo kênh. Thêm dòng A4 trị giá 50 nghìn đồng vào đơn A, giữ nguyên nhãn trả hàng. Cập nhật cả hai bảng rồi nộp kết quả trước và sau, kèm lời giải thích phần thay đổi.",
    ),
    answer: p(
      "Web: 1/2 (50%); app: 1/3 (33.3%). A rises to 300 thousand VND and total order value to 1,220 thousand. Neither channel's order return rate changes. The misleading line-based rate becomes 5/9, about 55.6%.",
      "Web: 1/2 (50%); ứng dụng: 1/3 (33,3%). Tổng tiền A tăng lên 300 nghìn và tổng tiền năm đơn lên 1.220 nghìn. Tỷ lệ theo đơn của hai kênh không đổi. Cách đếm sai theo dòng lại tăng thành 5/9, khoảng 55,6%.",
    ),
  },
  {
    key: "visualization-scatter",
    title: p(
      "Check whether pooled and grouped scatterplots tell different stories",
      "So sánh biểu đồ phân tán chung với biểu đồ theo nhóm",
    ),
    question: p(
      "A dispatcher sees a positive relationship between delivery distance and minutes from an order entering the warehouse queue to dispatch. Each row is one batch average, not a single parcel. There are two service levels with different queue rules. The aim is to describe the six batches, not to estimate how changing distance would affect delivery times.",
      "Điều phối viên thấy tuyến xa thường có số phút từ lúc đơn vào hàng chờ đến lúc xuất kho cao hơn. Mỗi dòng là trung bình của một đợt, không phải của từng gói hàng. Kho có hai nhóm dịch vụ với cách xếp hàng chờ khác nhau. Ta mô tả sáu đợt này, chưa tìm tác động của việc thay đổi quãng đường.",
    ),
    explain: p(
      "Put distance on a numerical horizontal axis and minutes on a numerical vertical axis. A scatterplot preserves the spacing between observed values. Plotting one color for every batch hides the service distinction. When broad groups differ in both variables, the pooled association can point in the opposite direction from the association inside either group.",
      "Đưa quãng đường lên trục ngang và số phút lên trục dọc, cả hai theo thang số. Biểu đồ phân tán giữ đúng khoảng cách giữa các giá trị. Nếu chấm mọi đợt cùng màu, ta không thấy khác biệt theo dịch vụ. Khi hai nhóm khác nhau ở cả hai biến, xu hướng gộp có thể ngược với xu hướng trong từng nhóm.",
    ),
    files: [
      [
        "dispatch-scatter.csv",
        p("Dispatch batches (CSV)", "Dữ liệu các đợt xuất kho (CSV)"),
      ],
    ],
    steps: [
      p(
        "Insert an XY scatterplot with C2:C7 as x and D2:D7 as y. Label axes Distance (km) and Time to dispatch (minutes). Then create a second XY chart using C2:C4 and D2:D4 for Priority, and C5:C7 and D5:D7 for Standard. Keep the same scales on both charts, for example x from 0 to 14 and y from 20 to 75.",
        "Chèn biểu đồ XY, lấy C2:C7 làm x và D2:D7 làm y. Đặt tên trục là Quãng đường (km) và Thời gian đến lúc xuất kho (phút). Vẽ biểu đồ XY thứ hai với C2:C4 và D2:D4 cho nhóm ưu tiên, C5:C7 và D5:D7 cho nhóm tiêu chuẩn. Giữ cùng giới hạn trên hai biểu đồ, chẳng hạn x từ 0 đến 14 và y từ 20 đến 75.",
      ),
      p(
        "Make the two groups distinguishable by marker shape as well as color. Use CORREL(C2:C7,D2:D7) for the pooled result and the corresponding smaller ranges for each group. Cross-check the slopes from plotted points: from 2 to 6 km Priority drops 8 minutes; from 8 to 12 km Standard also drops 8 minutes.",
        "Phân biệt hai nhóm bằng cả hình dạng dấu chấm lẫn màu. Tính CORREL(C2:C7,D2:D7) cho toàn bộ, rồi tính lại với dải ô của từng nhóm. Đối chiếu độ dốc trên hình: nhóm ưu tiên giảm 8 phút khi đi từ 2 đến 6 km; nhóm tiêu chuẩn cũng giảm 8 phút khi đi từ 8 đến 12 km.",
      ),
    ],
    result: p(
      "Pooled r is about +0.756; both within-group r values are −1 in this constructed dataset. Priority averages (4 km, 34 minutes); Standard averages (10 km, 64 minutes). The positive pooled association compares different service groups, not just different distances inside the same service. The perfect negative results come from three constructed points per group, not robust operational evidence.",
      "Hệ số tương quan gộp khoảng +0,756; trong từng nhóm đều bằng −1 ở bộ số liệu minh họa này. Trung bình nhóm ưu tiên là (4 km, 34 phút), nhóm tiêu chuẩn là (10 km, 64 phút). Tương quan gộp dương phản ánh việc so cả hai nhóm dịch vụ, không chỉ so các cự ly trong cùng nhóm. Mỗi nhóm chỉ có ba điểm được tạo cho bài tập, nên mức −1 không phải bằng chứng vận hành chắc chắn.",
    ),
    limitation: p(
      "These distance ranges do not overlap. Do not use the group averages to claim a service-level effect at equal distance. Ask for comparable distances, order sizes and workload before judging a policy change.",
      "Hai khoảng cách của hai nhóm không chồng lên nhau. Không dùng hai trung bình nhóm để kết luận tác động của loại dịch vụ tại cùng một cự ly. Cần tìm các đợt có cự ly, quy mô đơn và khối lượng công việc tương đương trước khi đánh giá thay đổi chính sách.",
    ),
    practiceTitle: p(
      "Write a chart caption that survives a new batch",
      "Viết chú thích biểu đồ khi có thêm một đợt",
    ),
    practice: p(
      "Plot an additional Priority batch at 8 km and 26 minutes without removing the existing six rows. Keep the original charts as a reference. Identify the first overlapping distance and compare the two readings there. Submit the grouped chart and a caption that separates the descriptive difference from a causal claim.",
      "Thêm vào biểu đồ một đợt ưu tiên ở 8 km và 26 phút, giữ nguyên sáu dòng cũ. Giữ lại biểu đồ ban đầu để đối chiếu. Xác định cự ly đầu tiên có cả hai nhóm và so hai giá trị ở đó. Nộp biểu đồ theo nhóm và chú thích phân biệt chênh lệch quan sát với kết luận nhân quả.",
    ),
    answer: p(
      "At 8 km the observed means are 26 and 68 minutes, a 42-minute difference. Label these two batch averages, not effects or individual outcomes. One overlap does not establish comparable loads or a causal result.",
      "Ở 8 km, hai trung bình quan sát là 26 và 68 phút, chênh 42 phút. Gọi đúng là trung bình của hai đợt, không phải tác động chính sách hay số liệu của từng đơn. Một điểm trùng cự ly chưa chứng minh khối lượng công việc tương đương hay quan hệ nhân quả.",
    ),
  },
  {
    key: "features-pca",
    title: p(
      "Trace what the first principal component keeps",
      "Theo dõi thành phần chính thứ nhất giữ lại thông tin gì",
    ),
    question: p(
      "A support team records incoming calls and tickets in six equally long shifts. Both are counts, but a phone-heavy shift and a ticket-heavy shift may need different staffing. The team wants a compact chart of overall workload. This is an unsupervised description; no quality or waiting-time label is used to find the component.",
      "Nhóm hỗ trợ ghi số cuộc gọi và số phiếu yêu cầu trong sáu ca có cùng thời lượng. Cả hai đều là số lượt, nhưng ca nhiều cuộc gọi và ca nhiều phiếu có thể cần bố trí người khác nhau. Nhóm muốn vẽ một trục gọn để nhìn khối lượng việc chung. Đây là cách mô tả không dùng nhãn chất lượng hay thời gian chờ để tìm thành phần.",
    ),
    explain: p(
      "Standardized PCA looks for a weighted sum of the standardized input columns with the greatest variance. It creates new columns instead of keeping one old column unchanged. For exactly two standardized inputs with positive correlation r, the two orthogonal directions are their sum and difference, each divided by √2. The variances are 1+r and 1−r, and the total standardized variance is 2. This shortcut is specific to two standardized variables.",
      "PCA trên dữ liệu chuẩn hóa tìm tổ hợp có trọng số của các cột sao cho phương sai của tổ hợp lớn nhất. Nó tạo cột mới, không đơn thuần giữ lại một cột cũ. Với đúng hai biến đã chuẩn hóa và tương quan dương r, hai hướng vuông góc là tổng và hiệu, mỗi giá trị chia cho căn 2. Hai phương sai là 1+r và 1−r, tổng bằng 2. Cách tính này chỉ áp dụng cho hai biến đã chuẩn hóa.",
    ),
    files: [
      [
        "correlated-load.csv",
        p(
          "Calls and tickets by shift (CSV)",
          "Số cuộc gọi và phiếu theo ca (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Check means with AVERAGE(B2:B7) and AVERAGE(C2:C7): 10 and 20. Both sample standard deviations, computed with STDEV.S, are √2. In D2 and E2 subtract each column's mean and divide by its standard deviation. Use absolute references for training summaries and copy the two formulas through row 7.",
        "Dùng AVERAGE(B2:B7) và AVERAGE(C2:C7) để kiểm tra trung bình: 10 và 20. Độ lệch chuẩn mẫu tính bằng STDEV.S đều là căn 2. Ở D2 và E2, lấy mỗi số trừ trung bình cột rồi chia độ lệch chuẩn của cột. Cố định tham chiếu đến các ô tổng hợp rồi sao chép hai công thức đến hàng 7.",
      ),
      p(
        "Calculate principal component scores with =(D2+E2)/SQRT(2) in F2 and =(D2-E2)/SQRT(2) in G2. Apply VAR.S to F2:F7 and G2:G7. The input correlation from CORREL(B2:B7,C2:C7) is 0.80, so the variance checks are 1.80 and 0.20. Display the explained-variance fractions as two bars on a 0–100% scale.",
        "Tính điểm thành phần chính bằng =(D2+E2)/SQRT(2) ở F2 và =(D2-E2)/SQRT(2) ở G2. Dùng VAR.S cho F2:F7 và G2:G7. Tương quan từ CORREL(B2:B7,C2:C7) là 0,80, nên phương sai hai cột phải là 1,80 và 0,20. Vẽ hai cột thể hiện tỷ lệ phương sai trên thang 0–100%.",
      ),
    ],
    result: p(
      "PC1 explains 90% of the standardized variance. For S3 and S4 the call count is 10, but tickets differ: PC1 is −0.5 and +0.5. PC2 describes a mismatch between channels. It may matter for deciding which staff to roster even though it accounts for only 10% of the variance. A software package can reverse an axis sign without changing the amount of variation captured.",
      "PC1 giữ 90% phương sai đã chuẩn hóa. S3 và S4 cùng có 10 cuộc gọi nhưng số phiếu khác nhau nên điểm PC1 lần lượt là −0,5 và +0,5. PC2 thể hiện mức lệch tải giữa hai kênh. Thành phần này có thể quan trọng khi xếp người dù chỉ giữ 10% phương sai. Phần mềm có thể đảo dấu một trục mà không đổi lượng biến thiên trục đó giữ lại.",
    ),
    limitation: p(
      "An explained-variance target is not a prediction accuracy target. If fitting a predictive pipeline, estimate both the scaling and component directions on training data only and compare against a model that keeps both original inputs.",
      "Tỷ lệ phương sai giữ được không phải độ chính xác dự báo. Nếu dùng PCA trước bước dự báo, chỉ lấy dữ liệu huấn luyện để tính thang đo và các hướng. Sau đó so kết quả với mô hình giữ nguyên hai biến gốc.",
    ),
    practiceTitle: p(
      "Compare equal workload scores with unequal staffing needs",
      "So hai ca có cùng điểm tải nhưng cần bố trí người khác nhau",
    ),
    practice: p(
      "Add two new shifts: (12 calls, 18 tickets) and (10 calls, 20 tickets). Apply the original means, spreads and directions without recalculating them. Plot the two new rows on PC1 and PC2. Submit the points and explain what a one-component staffing report would miss.",
      "Thêm hai ca mới: (12 cuộc gọi, 18 phiếu) và (10 cuộc gọi, 20 phiếu). Dùng nguyên trung bình, độ lệch chuẩn và hướng đã tìm, không tính lại. Vẽ hai ca trên trục PC1 và PC2. Nộp biểu đồ và giải thích báo cáo chỉ dùng PC1 sẽ bỏ sót gì.",
    ),
    answer: p(
      "Both are at PC1=0. The first has PC2=2; the second has PC2=0. Their combined workload scores are equal, but only the first is shifted toward calls relative to the training mix. Keeping PC1 alone hides that distinction.",
      "Cả hai có PC1=0. Ca đầu có PC2=2, ca sau có PC2=0. Điểm tải chung bằng nhau, nhưng chỉ ca đầu lệch về cuộc gọi so với tỷ lệ trong dữ liệu huấn luyện. Chỉ giữ PC1 sẽ không thấy khác biệt này.",
    ),
  },
];
