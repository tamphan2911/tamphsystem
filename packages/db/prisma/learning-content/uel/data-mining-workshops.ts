import { note } from "../economics-sessions";
import type { Text } from "./types";

const p = (en: string, vi: string): Text => [en, vi];
const appendix =
  "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf";

export const dataMiningTextbook = {
  author: "Ian H. Witten, Eibe Frank, Mark A. Hall, Christopher J. Pal",
  title: "Data Mining: Practical Machine Learning Tools and Techniques",
  edition: ["Fourth edition, 2017", "Ấn bản thứ tư, 2017"],
  url: "https://www.sciencedirect.com/science/book/9780128042915",
} as const;

type Workshop = {
  title: Text;
  topics: Text;
  scenario: Text;
  steps: Text;
  result: Text;
  check: Text;
  options: [Text, Text, Text];
  reading?: [string, string, Text];
};

export const dataMiningWorkshops = {
  workflow: {
    title: p(
      "Build a review list at the right grain",
      "Lập danh sách rà soát, mỗi đơn một dòng",
    ),
    topics: p(
      "Decision, observation unit, cutoff, baseline",
      "Quyết định cần hỗ trợ, đơn vị quan sát, thời điểm chốt dữ liệu, mốc so sánh",
    ),
    scenario: p(
      "An online shop can review two orders before dispatch. At 10:00, A has items worth 150 and 80 thousand VND, B one worth 310, and C two worth 140 and 90. B's cancellation is first recorded at 10:20. Review the largest baskets; break a tie by ascending order ID.",
      "Cửa hàng có thể rà soát hai đơn trước khi gửi hàng. Lúc 10:00, đơn A có hai món giá 150 và 80 nghìn đồng, B có một món giá 310 nghìn, C có hai món giá 140 và 90 nghìn. Đến 10:20 mới ghi nhận đơn B bị hủy. Rà soát các đơn có tổng tiền cao nhất. Nếu bằng nhau, ưu tiên mã đơn đứng trước theo thứ tự chữ cái.",
    ),
    steps: p(
      "Enter the five item rows with columns Order and Item value (thousand VND). Insert a pivot table with Order as rows and sum of value as the measure. Sort the three totals and record the selected IDs and cutoff. Specify an outcome to check later, such as a return within 14 days after delivery.",
      "Nhập năm dòng mặt hàng vào hai cột Mã đơn và Giá món (nghìn đồng). Tạo bảng tổng hợp (PivotTable): đưa mã đơn vào hàng và lấy tổng giá món. Sắp xếp ba đơn theo tổng tiền, ghi lại mã được chọn và mốc chốt. Nêu kết quả sẽ kiểm tra sau, chẳng hạn đơn có bị trả trong 14 ngày kể từ lúc giao hay không.",
    ),
    result: p(
      "A = 230, B = 310 and C = 230 thousand VND. Select B and A. The cancellation was not known at 10:00. Choosing item rows instead of orders can miss a large basket composed of smaller items.",
      "A = 230, B = 310 và C = 230 nghìn đồng. Chọn B và A. Lúc 10:00 chưa biết đơn B bị hủy. Nếu xếp theo từng món, bạn có thể bỏ qua một đơn giá trị cao vì đơn đó gồm nhiều món rẻ hơn.",
    ),
    check: p(
      "In a new batch, D has items worth 80 and 90 thousand VND. E has one item worth 160 thousand. Which order should receive the only review slot?",
      "Ở đợt mới, D có hai món giá 80 và 90 nghìn đồng; E có một món giá 160 nghìn. Chỉ rà soát được một đơn. Chọn đơn nào?",
    ),
    options: [
      p(
        "D, because its total is 170 thousand VND.",
        "Đơn D, vì tổng tiền là 170 nghìn đồng.",
      ),
      p(
        "E, because it contains the highest-priced item.",
        "Đơn E, vì có món đắt nhất.",
      ),
      p("E, because it has fewer item rows.", "Đơn E, vì có ít món hơn."),
    ],
  },
  preparation: {
    title: p(
      "Separate an unknown amount from a recorded zero",
      "Phân biệt ô chưa biết với số 0",
    ),
    topics: p(
      "Types, missing values, extremes, scaling and time order",
      "Kiểu dữ liệu, ô thiếu, giá trị bất thường, đổi thang và thứ tự thời gian",
    ),
    scenario: p(
      "The store recorded six return-handling times in minutes. In the supplied ARFF file, ? means unknown; zero means the request was handled immediately.",
      "Cửa hàng ghi nhận sáu lượt xử lý yêu cầu trả hàng, tính bằng phút. Trong tệp ARFF, dấu hỏi chỉ giá trị chưa biết; số 0 nghĩa là yêu cầu được xử lý ngay.",
    ),
    steps: p(
      "Open [handling times (ARFF)](/course-materials/practice/data-mining/handling-times.arff) in Weka 3.8 → Explorer → Preprocess → Open file. Select handling_minutes; note the missing count, minimum and maximum. Choose the unsupervised → attribute → ReplaceMissingValues filter and Apply. Record what replaced the missing value; then Undo and compare it with the median of the five known entries.",
      "Mở [thời gian xử lý (ARFF)](/course-materials/practice/data-mining/handling-times.arff) trong Weka 3.8 → Explorer → Preprocess → Open file. Chọn handling_minutes; ghi số ô thiếu, giá trị nhỏ nhất và lớn nhất. Chọn bộ lọc unsupervised → attribute → ReplaceMissingValues rồi bấm Apply. Ghi giá trị được điền, bấm Undo và so sánh với trung vị của năm giá trị đã biết.",
    ),
    result: p(
      "The known times are 0, 4, 6, 10 and 60 minutes. One entry is missing. Weka fills it with 16 minutes (the mean); the median is 6. Investigate the 60-minute wait before dropping it. For prediction, estimate replacement values from training records only.",
      "Năm giá trị đã biết là 0, 4, 6, 10 và 60 phút; còn một ô thiếu. Weka điền 16 phút (trung bình), trong khi trung vị là 6 phút. Tìm hiểu vì sao có lượt mất 60 phút trước khi loại. Nếu dùng để dự báo, chỉ tính giá trị điền từ tập huấn luyện.",
    ),
    check: p(
      "You reserve April for testing. How should you fill April's missing handling times?",
      "Bạn giữ riêng dữ liệu tháng 4 để kiểm tra mô hình. Nên lấy giá trị ở đâu để điền các ô thời gian xử lý còn thiếu của tháng 4?",
    ),
    options: [
      p(
        "Calculate the fill value from the training set and reuse it in April.",
        "Tính từ tập huấn luyện rồi dùng lại cho tháng 4.",
      ),
      p(
        "Calculate it from April's known values.",
        "Tính từ các giá trị đã biết của tháng 4.",
      ),
      p(
        "Replace every blank and recorded zero with the same value.",
        "Thay cả ô trống lẫn số 0 đã ghi bằng cùng một giá trị.",
      ),
    ],
    reading: [
      "Weka Workbench, §2.3.1",
      appendix + "#page=29",
      p(
        "Compare the GUI's attribute filters and their purposes.",
        "Tra mục bộ lọc thuộc tính để biết từng bộ lọc dùng làm gì.",
      ),
    ],
  },
  visualization: {
    title: p(
      "Chart counts and rates side by side",
      "Vẽ cả số đơn trả lẫn tỷ lệ trả hàng",
    ),
    topics: p(
      "Distributions, scatterplots, time plots, denominators and chart design",
      "Phân phối, biểu đồ phân tán và theo thời gian, mẫu số và cách trình bày biểu đồ",
    ),
    scenario: p(
      "In one completed 14-day window, Web had 100 delivered orders and 6 returns; App had 40 and 6; Partner had 20 and 4. Each delivery can be returned at most once.",
      "Trong một đợt đã theo dõi đủ 14 ngày, Web có 100 đơn giao thành công và 6 đơn trả; ứng dụng có 40 đơn giao và 6 đơn trả; đối tác có 20 đơn giao và 4 đơn trả. Mỗi đơn giao chỉ tính là đơn trả tối đa một lần.",
    ),
    steps: p(
      "Enter Channel, Delivered and Returned. Add a return-rate column (Returned divided by Delivered). Make one bar chart in orders and another in percent; start at zero and keep the same channel order. Label each rate with the number of deliveries.",
      "Nhập ba cột Kênh, Đã giao và Đã trả. Tạo cột tỷ lệ bằng số đơn trả chia số đơn giao. Vẽ một biểu đồ cột theo số đơn và một biểu đồ theo phần trăm. Cho trục giá trị bắt đầu từ 0, giữ cùng thứ tự kênh và ghi số đơn giao bên cạnh từng tỷ lệ.",
    ),
    result: p(
      "Web and App tie at 6 returns. The rates are 6%, 15% and 20%. A single extra Partner return would move its rate by 5 percentage points. Neither chart identifies the cause of the gap.",
      "Web và ứng dụng có cùng 6 đơn trả, nhưng tỷ lệ lần lượt là 6%, 15% và 20% cho ba kênh. Thêm một đơn trả qua đối tác sẽ làm tỷ lệ tăng 5 điểm phần trăm. Cả hai biểu đồ đều chưa giải thích nguyên nhân chênh lệch.",
    ),
    check: p(
      "Next month Partner has 2 returns out of 10 deliveries and Web has 4 out of 100. What should you show?",
      "Tháng sau, đối tác có 2 đơn trả trên 10 đơn giao; Web có 4 trên 100. Nên trình bày thế nào?",
    ),
    options: [
      p(
        "Show 20% versus 4%, with both denominators and a warning about the small sample.",
        "So 20% với 4%, ghi số đơn giao của mỗi kênh và lưu ý mẫu đối tác nhỏ.",
      ),
      p(
        "Compare counts only and call Partner better.",
        "Chỉ so số đơn trả rồi kết luận đối tác tốt hơn.",
      ),
      p(
        "Connect the two channels with a line as if they were dates.",
        "Nối hai kênh bằng đường như thể đó là hai mốc thời gian.",
      ),
    ],
  },
  features: {
    title: p(
      "Rank only features that exist at checkout",
      "Chỉ xếp hạng các biến có sẵn lúc đặt hàng",
    ),
    topics: p(
      "Filter and wrapper methods, validation, principal components",
      "Chọn biến theo tiêu chí riêng hoặc theo mô hình, kiểm định, thành phần chính",
    ),
    scenario: p(
      "At checkout the store knows basket value, shipping distance and whether the parcel requires oversized packaging. The return reason is recorded only after delivery. The training and test files use the same columns.",
      "Lúc khách đặt hàng, cửa hàng biết giá trị đơn, khoảng cách giao và đơn có cần kiện quá khổ không. Lý do trả chỉ được ghi sau khi giao. Hai tệp huấn luyện và kiểm tra dùng cùng cấu trúc cột.",
    ),
    steps: p(
      "Open [January orders](/course-materials/practice/data-mining/january-orders.arff) in Weka Explorer. In Select attributes, set returned as the class and choose InfoGainAttributeEval with Ranker. Start in full training set mode. Record the ranking. Open [February orders](/course-materials/practice/data-mining/february-orders.arff) separately to compare its column names and types, not to redo the ranking.",
      "Mở [đơn tháng 1](/course-materials/practice/data-mining/january-orders.arff) trong Weka Explorer. Ở Select attributes, đặt returned làm nhãn cần dự báo. Chọn InfoGainAttributeEval với Ranker rồi bấm Start ở chế độ dùng toàn bộ tập huấn luyện. Ghi thứ hạng. Mở riêng [đơn tháng 2](/course-materials/practice/data-mining/february-orders.arff) để đối chiếu tên và kiểu cột, không xếp hạng lại.",
    ),
    result: p(
      "Oversized ranks first in January: all oversized orders were returned and no other orders were. This association is not proof that packaging causes returns. The unavailable return reason is ineligible; PCA would form new variables from combinations of eligible inputs instead of keeping the original columns.",
      "Biến kiện quá khổ đứng đầu trong tháng 1: tất cả đơn quá khổ đều bị trả, còn các đơn khác thì không. Chưa thể kết luận kích thước kiện là nguyên nhân. Phải loại lý do trả vì chưa có lúc đặt hàng. Phân tích thành phần chính lại tạo biến mới từ tổ hợp các biến hợp lệ, chứ không đơn thuần giữ vài cột cũ.",
    ),
    check: p(
      "The new field refund_approved is entered after the cutoff and outranks all checkout fields. What should you do?",
      "Cột refund_approved (đã duyệt hoàn tiền) được nhập sau mốc dự báo và xếp trên mọi biến lúc đặt hàng. Nên làm gì?",
    ),
    options: [
      p(
        "Exclude it and rank only fields known at checkout.",
        "Loại cột đó rồi chỉ xếp hạng các biến đã biết lúc đặt hàng.",
      ),
      p(
        "Keep it if it ranks first in the test data too.",
        "Giữ nếu biến vẫn đứng đầu trên tập kiểm tra.",
      ),
      p(
        "Rename it before fitting the model.",
        "Đổi tên cột rồi giữ lại khi huấn luyện.",
      ),
    ],
    reading: [
      "Weka Workbench, §2.7",
      appendix + "#page=45",
      p(
        "Compare ranking individual variables with evaluating a subset.",
        "Đối chiếu đánh giá từng biến với đánh giá một nhóm biến.",
      ),
    ],
  },
  similarity: {
    title: p(
      "Compare neighbors before and after rescaling",
      "Tìm đơn gần nhất trước và sau khi đổi thang đo",
    ),
    topics: p(
      "Distance, scaling, nearest neighbors, partitioning and hierarchical clustering",
      "Khoảng cách, đổi thang đo, láng giềng gần nhất, phân cụm phân hoạch và phân cấp",
    ),
    scenario: p(
      "Each order is described by (delivery distance in km, basket value in thousand VND). The new order is (10, 200); A is (11, 240); B is (16, 202).",
      "Mỗi đơn có hai số theo thứ tự: khoảng cách giao (km) và giá trị đơn (nghìn đồng). Đơn mới là (10, 200); A là (11, 240); B là (16, 202).",
    ),
    steps: p(
      "Subtract the new order's two values from each candidate's values; square both differences and add them. In a second comparison divide the distance difference by 10 km and the basket difference by 100 thousand VND before squaring. Compare which candidate is closer and record why those reference units might make sense.",
      "Lấy hai giá trị của mỗi đơn A, B trừ hai giá trị tương ứng của đơn mới; bình phương hai chênh lệch rồi cộng. Làm lại sau khi chia chênh lệch khoảng cách cho 10 km và chênh lệch số tiền cho 100 nghìn đồng. Xem đơn nào gần hơn và giải thích vì sao có thể dùng hai mốc chia này.",
    ),
    result: p(
      "The raw squared distances are A 1,601 and B 40. Rescaled: A 0.17 and B 0.3604. The nearest order changes from B to A. Before clustering, check whether plausible alternative scales also change membership.",
      "Khoảng cách bình phương ban đầu: A là 1.601, B là 40. Sau khi đổi thang: A là 0,17, B là 0,3604. Đơn gần nhất đổi từ B sang A. Trước khi phân cụm, kiểm tra xem các mốc chia hợp lý khác có làm đổi nhóm hay không.",
    ),
    check: p(
      "Someone converts basket amounts from thousands of VND to VND without changing the distance formula. Why might the nearest order change?",
      "Một người đổi đơn vị tiền từ nghìn đồng sang đồng nhưng giữ nguyên công thức khoảng cách. Vì sao đơn gần nhất có thể thay đổi?",
    ),
    options: [
      p(
        "The unscaled formula now gives money more weight.",
        "Công thức chưa đổi thang khiến số tiền có trọng số lớn hơn.",
      ),
      p(
        "The orders themselves became more expensive.",
        "Giá trị thực của các đơn đã tăng.",
      ),
      p("The number of orders increased.", "Số lượng đơn đã tăng."),
    ],
  },
  generalization: {
    title: p(
      "Test a January rule on February orders",
      "Đem quy tắc tháng 1 kiểm tra trên đơn tháng 2",
    ),
    topics: p(
      "Later data, underfitting, overfitting, learning curves",
      "Dữ liệu kỳ sau, khớp chưa đủ, quá khớp, đường cong học",
    ),
    scenario: p(
      "The shop predicts returns within 14 days. January has 12 completed training orders. February has eight completed orders reserved for testing. In January, every oversized order was returned and every other order was kept.",
      "Cửa hàng dự báo đơn bị trả trong 14 ngày. Có 12 đơn tháng 1 đã theo dõi đủ để huấn luyện và 8 đơn tháng 2 để kiểm tra. Trong tháng 1, mọi đơn quá khổ đều bị trả, còn các đơn khác thì không.",
    ),
    steps: p(
      "Open [January orders](/course-materials/practice/data-mining/january-orders.arff) in Weka Explorer. In Classify set returned as the class. Run trees → J48 with Use training set. Next choose Supplied test set and load [February orders](/course-materials/practice/data-mining/february-orders.arff). Record the confusion matrix. Rerun with rules → ZeroR on the same February file. Don't tune on February.",
      "Mở [đơn tháng 1](/course-materials/practice/data-mining/january-orders.arff) trong Weka Explorer. Ở Classify, đặt returned làm nhãn. Chạy trees → J48 với Use training set. Sau đó chọn Supplied test set và nạp [đơn tháng 2](/course-materials/practice/data-mining/february-orders.arff). Ghi ma trận nhầm lẫn. Chạy lại với rules → ZeroR trên cùng tệp tháng 2. Không dùng kết quả tháng 2 để chỉnh mô hình.",
    ),
    result: p(
      "J48 scores 12/12 on January and 5/8 on February: one true return, two false alerts, one missed return, four correct keeps. ZeroR correctly labels 6/8 but misses both returns. Always report error types and sample size alongside accuracy.",
      "J48 dự báo đúng 12/12 đơn tháng 1 và 5/8 đơn tháng 2: phát hiện đúng một đơn trả, báo nhầm hai đơn, bỏ sót một đơn trả và dự báo đúng bốn đơn được giữ. ZeroR đúng 6/8 nhưng bỏ sót cả hai đơn trả. Khi báo tỷ lệ đúng, nêu cả các loại lỗi và số đơn trong mẫu.",
    ),
    check: p(
      "You tried five trees on February and picked the best score. How can you now assess performance on new orders?",
      "Bạn thử năm cây trên dữ liệu tháng 2 rồi chọn cây có điểm cao nhất. Làm sao đánh giá cây đó trên các đơn mới?",
    ),
    options: [
      p(
        "Freeze the tree and test it on a later untouched sample.",
        "Chốt cây đã chọn và kiểm tra trên một tập kỳ sau chưa từng dùng.",
      ),
      p(
        "Present the winning score from February as independent.",
        "Dùng điểm cao nhất ở tháng 2 làm đánh giá độc lập.",
      ),
      p("Report only its training score.", "Chỉ báo điểm trên tập huấn luyện."),
    ],
    reading: [
      "Weka Workbench, §2.1.4–2.1.5",
      appendix + "#page=19",
      p(
        "Locate the classifier output and test options.",
        "Xem cách đọc kết quả phân loại và các tùy chọn kiểm tra.",
      ),
    ],
  },
  evaluation: {
    title: p(
      "Set a review threshold with a staffing limit",
      "Chọn ngưỡng cảnh báo theo số đơn có thể rà soát",
    ),
    topics: p(
      "Confusion matrices, precision and recall, thresholds, regression errors",
      "Ma trận nhầm lẫn, precision và recall, ngưỡng dự báo, sai số hồi quy",
    ),
    scenario: p(
      "Six validation orders have these scores and observed return labels: A 0.90 yes; B 0.80 no; C 0.60 yes; D 0.50 no; E 0.40 yes; F 0.20 no. The team can review at most three orders.",
      "Sáu đơn kiểm định có điểm và kết quả thực tế như sau: A 0,90 có trả; B 0,80 không trả; C 0,60 có trả; D 0,50 không trả; E 0,40 có trả; F 0,20 không trả. Nhóm chỉ rà soát được tối đa ba đơn.",
    ),
    steps: p(
      "Enter the six orders in a sheet. Make one alert column for scores at least 0.80 and another for scores at least 0.60. For each, count alerts, correct alerts and missed returns. Divide correct alerts by all alerts for precision and by all actual returns for recall.",
      "Nhập sáu đơn vào bảng tính. Tạo hai cột cảnh báo: một cột đánh dấu điểm từ 0,80 trở lên, cột kia từ 0,60 trở lên. Với mỗi cột, đếm số cảnh báo, số cảnh báo đúng và số đơn trả bị bỏ sót. Lấy số cảnh báo đúng chia tổng số cảnh báo để tính precision, rồi chia tổng số đơn trả để tính recall.",
    ),
    result: p(
      "At 0.80: 2 alerts, 1 correct, 2 missed, precision 1/2 and recall 1/3. At 0.60: 3 alerts, 2 correct, 1 missed, precision and recall both 2/3. Choose 0.60 to catch more returns within the limit; verify the workload on a later sample.",
      "Ở ngưỡng 0,80: 2 cảnh báo, đúng 1, sót 2, precision 1/2 và recall 1/3. Ở ngưỡng 0,60: 3 cảnh báo, đúng 2, sót 1, precision và recall đều bằng 2/3. Chọn 0,60 để phát hiện thêm đơn trả mà không vượt giới hạn; kiểm tra lại số cảnh báo trên mẫu kỳ sau.",
    ),
    check: p(
      "The team can now review only two orders. Which rule fits this same validation sheet?",
      "Nhóm chỉ còn đủ người rà soát hai đơn. Trên đúng bảng kiểm định này, ngưỡng nào đáp ứng giới hạn?",
    ),
    options: [
      p("0.80 flags exactly two orders.", "Ngưỡng 0,80 báo đúng hai đơn."),
      p("0.60 flags exactly two orders.", "Ngưỡng 0,60 báo đúng hai đơn."),
      p("Both thresholds flag three orders.", "Cả hai ngưỡng đều báo ba đơn."),
    ],
    reading: [
      "Witten et al., §5.8, pp. 180–186",
      "https://doi.org/10.1016/B978-0-12-804291-5.00005-2",
      p(
        "Compare the confusion matrix and the effect of moving the decision threshold.",
        "Đối chiếu ma trận nhầm lẫn và xem kết quả thay đổi thế nào khi dịch ngưỡng dự báo.",
      ),
    ],
  },
  web: {
    title: p(
      "Reconcile a permitted event export",
      "Đối chiếu tệp sự kiện được phép sử dụng",
    ),
    topics: p(
      "Permission, provenance, event keys, conversion windows and coverage",
      "Quyền sử dụng, nguồn gốc, khóa sự kiện, thời gian theo dõi và phạm vi dữ liệu",
    ),
    scenario: p(
      "A synthetic checkout export covers three Web sessions tracked for seven days: S1, S2, S3. The completion C9 for S1 is listed twice; C10 for S3 once; S2 has no completion. Partner sessions are not collected in this extract.",
      "Tệp đặt hàng giả lập theo dõi ba phiên Web trong bảy ngày: S1, S2 và S3. Sự kiện hoàn tất C9 của S1 xuất hiện hai lần; C10 của S3 xuất hiện một lần; S2 không có sự kiện hoàn tất. Tệp này không thu thập phiên từ kênh đối tác.",
    ),
    steps: p(
      "Open [checkout events](/course-materials/practice/data-mining/checkout-events.csv) in a spreadsheet. Record its source, coverage, event key and permitted teaching use. Make a copy and remove duplicate event_id values. Divide distinct sessions with a completion by distinct eligible sessions. Report the missing channel separately.",
      "Mở [tệp sự kiện đặt hàng](/course-materials/practice/data-mining/checkout-events.csv) bằng bảng tính. Ghi nguồn, phạm vi, khóa sự kiện và mục đích học tập được phép. Tạo bản sao rồi loại event_id trùng. Lấy số phiên khác nhau đã hoàn tất chia cho số phiên đủ điều kiện. Ghi riêng kênh không có dữ liệu.",
    ),
    result: p(
      "Two of three observed sessions converted (66.7%). Duplicate events are not duplicate shoppers or extra conversions. Partner conversion is unknown, not zero. Retain the original file and document deduplication.",
      "Có 2 trong 3 phiên quan sát được đã hoàn tất (66,7%). Dòng sự kiện trùng không có nghĩa là có thêm khách hay thêm lượt hoàn tất. Chưa biết tỷ lệ của đối tác, không được ghi 0%. Giữ tệp gốc và ghi lại quy tắc loại trùng.",
    ),
    check: p(
      "Last month's rate included Partner, but the current export has no Partner records. What can you state?",
      "Tỷ lệ tháng trước có tính kênh đối tác, còn tệp tháng này không có dòng nào của kênh đó. Có thể kết luận gì?",
    ),
    options: [
      p(
        "The current rate excludes Partner; compare the same channels before claiming improvement.",
        "Tỷ lệ kỳ này không gồm đối tác; cần so trên cùng nhóm kênh trước khi kết luận có cải thiện.",
      ),
      p(
        "Partner conversion fell to 0%.",
        "Tỷ lệ hoàn tất của đối tác giảm còn 0%.",
      ),
      p(
        "Removing duplicate events makes the channel mix irrelevant.",
        "Loại trùng xong thì không cần xét các kênh có trong tệp.",
      ),
    ],
    reading: [
      "W3C Data on the Web Best Practices, Data Provenance",
      "https://w3c.github.io/dwbp/bp.html#provenance",
      p(
        "Use the provenance section to report sources and transformations.",
        "Dùng mục về nguồn gốc dữ liệu để ghi xuất xứ và các bước xử lý tệp.",
      ),
    ],
  },
  text: {
    title: p(
      "Retain negation in a customer message",
      "Giữ nghĩa phủ định khi phân tích lời nhắn của khách",
    ),
    topics: p(
      "Corpus, adjacent terms, term weighting, evaluation across languages and threads",
      "Tập văn bản, cụm từ liền nhau, trọng số từ, đánh giá theo ngôn ngữ và luồng trao đổi",
    ),
    scenario: p(
      "Note A reads 'refund, not charge'; note B reads 'charge, not refund'. Ignore punctuation and case. Use a phrase to mean any adjacent two-word sequence.",
      "Tin A viết 'refund, not charge' (hoàn tiền, không thu phí); tin B viết 'charge, not refund' (thu phí, không hoàn tiền). Bỏ qua dấu câu và chữ hoa. Bài này coi mỗi cặp từ đứng liền nhau là một cụm.",
    ),
    steps: p(
      "Make a table with one row per note and columns charge, not and refund. Count each word. Then record whether each phrase appears, in this order: refund not, not charge, charge not, not refund. Repeat on 'not charge again'. Does any occurrence of charge signal assent?",
      "Lập bảng, mỗi tin một dòng và ba cột charge, not, refund. Đếm từng từ. Sau đó đánh dấu từng cụm có xuất hiện không, theo thứ tự: refund not, not charge, charge not, not refund. Làm lại với 'not charge again' (không thu phí lần nữa). Có phải cứ thấy charge là khách đồng ý trả phí không?",
    ),
    result: p(
      "Both word-count rows are [1, 1, 1]. The phrase flags are A [1, 1, 0, 0] and B [0, 0, 1, 1]. The new note still contains not charge. Fixed English phrases miss paraphrases and different languages. Test by language and keep copied templates and each thread together.",
      "Hai dòng đếm từ đều là [1, 1, 1]. Theo cụm từ, A là [1, 1, 0, 0] và B là [0, 0, 1, 1]. Tin mới vẫn có cụm not charge. Danh sách cụm tiếng Anh cố định dễ bỏ sót cách nói khác và không áp dụng nguyên xi cho tiếng Việt. Khi đánh giá, tách kết quả theo ngôn ngữ; giữ các bản sao và tin nhắn cùng luồng ở cùng một phía khi chia tập.",
    ),
    check: p(
      "The same ticket template appears in 50 replies. How should you split the notes to test on new tickets?",
      "Cùng một mẫu nội dung xuất hiện trong 50 phản hồi. Nên chia dữ liệu thế nào để đánh giá khả năng xử lý phiếu mới?",
    ),
    options: [
      p(
        "Keep each template group and each thread together when splitting.",
        "Khi chia tập, giữ mỗi nhóm dùng chung mẫu và mỗi luồng ở cùng một phía.",
      ),
      p(
        "Scatter copies across training and test to balance totals.",
        "Rải bản sao vào cả hai tập để cân bằng số dòng.",
      ),
      p(
        "Merge the test notes into training so no phrase is new.",
        "Gộp các tin kiểm tra vào tập huấn luyện để không còn cụm từ mới.",
      ),
    ],
    reading: [
      "Manning, Raghavan and Schütze: phrase queries",
      "https://nlp.stanford.edu/IR-book/html/htmledition/phrase-queries-1.html",
      p(
        "Compare word presence with adjacent phrases.",
        "So cách ghi nhận từ có mặt với cách giữ thứ tự từ trong cụm.",
      ),
    ],
  },
} satisfies Record<string, Workshop>;

export type MiningSection = keyof typeof dataMiningWorkshops;

export function miningIntroduction(key: MiningSection) {
  const w: Workshop = dataMiningWorkshops[key];
  const body = (lang: 0 | 1) =>
    [
      key === "workflow"
        ? p(
            "You need basic descriptive statistics and the ability to read a table, not programming. Required workshops use a spreadsheet and [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html).",
            "Bạn chỉ cần biết đọc bảng số liệu và nắm thống kê mô tả cơ bản, không cần lập trình. Các bài thực hành bắt buộc dùng bảng tính và [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html).",
          )[lang]
        : "",
      "## " +
        (lang ? "Nội dung chính" : "Topics covered") +
        "\n\n" +
        w.topics[lang],
      "## " +
        (lang ? "Tình huống của chương" : "Section case") +
        "\n\n" +
        w.scenario[lang],
      "## " +
        (lang ? "Việc bạn sẽ làm" : "What you will do") +
        "\n\n" +
        w.title[lang] +
        ".",
    ]
      .filter(Boolean)
      .join("\n\n");
  return {
    type: "LESSON_INTRODUCTION" as const,
    content: body(0),
    contentVi: body(1),
    estimatedMinutes: 6,
  };
}

export function miningWorkshop(key: MiningSection) {
  const w: Workshop = dataMiningWorkshops[key];
  const content = (lang: 0 | 1) =>
    [
      "## " +
        (lang ? "Tình huống và dữ liệu" : "Case and data") +
        "\n\n" +
        w.scenario[lang],
      "## " +
        (lang ? "Các bước thực hành" : "Workshop steps") +
        "\n\n" +
        w.steps[lang],
      "## " +
        (lang ? "Đối chiếu kết quả" : "Verify your result") +
        "\n\n" +
        w.result[lang],
      w.reading
        ? "## " +
          (lang ? "Đọc thêm (tiếng Anh)" : "Further reading") +
          "\n\n" +
          w.reading[0] +
          ". [Source](" +
          w.reading[1] +
          "). " +
          w.reading[2][lang]
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  return note(
    "no-code-workshop",
    w.title,
    p(content(0), content(1)),
    w.check,
    w.options,
    {
      correct: 0,
      workshop: true,
      minutes: 22,
    },
  );
}

export const miningSynthesis = note(
  "release-a-return-review-rule",
  p(
    "Synthesis: should the store launch its return rule?",
    "Tổng hợp: có nên đưa quy tắc dự báo trả hàng vào sử dụng?",
  ),
  p(
    [
      "## The decision",
      "The store can review at most two orders in the next group of eight. It must score each order at checkout, before a return is observed. Use the synthetic [January training data](/course-materials/practice/data-mining/january-orders.arff) and [February test data](/course-materials/practice/data-mining/february-orders.arff). Basket amount is in thousands of VND, distance is in km, and returned means returned within 14 days.",
      "## Build a one-page recommendation",
      "In Weka Explorer, open January in Classify and set returned as the class. Fit J48 and ZeroR on January; load February as a supplied test set for each. Record true alerts, false alerts, missed returns and correct unflagged orders. Calculate the review count. Attach one chart with the same denominator for both models. Note which columns were available at checkout and how you would collect a later, unchanged sample that represents all sales channels.",
      "## Audit your recommendation",
      "J48 alerts on three orders (one correct, two false) and misses one return. ZeroR alerts on zero orders and misses both returns. ZeroR's higher accuracy does not make it a useful alert rule. J48 exceeds the two-order limit, so do not launch either rule as-is. A follow-up can select a capacity-aware rule using development data, freeze it and verify its workload on a fresh later sample; do not choose the new rule using February.",
    ].join("\n\n"),
    [
      "## Quyết định cần đưa ra",
      "Trong nhóm tám đơn tiếp theo, cửa hàng chỉ đủ người rà soát hai đơn. Mỗi đơn phải được chấm điểm lúc khách đặt, khi chưa biết có trả hay không. Dùng [dữ liệu huấn luyện tháng 1](/course-materials/practice/data-mining/january-orders.arff) và [dữ liệu kiểm tra tháng 2](/course-materials/practice/data-mining/february-orders.arff). Giá trị đơn tính bằng nghìn đồng, khoảng cách tính bằng km; returned ghi đơn có bị trả trong 14 ngày không.",
      "## Viết một trang đề xuất",
      "Mở tệp tháng 1 trong Weka Explorer. Ở Classify, chọn returned làm nhãn. Huấn luyện J48 và ZeroR trên dữ liệu tháng 1; dùng tệp tháng 2 làm Supplied test set cho cả hai. Ghi số cảnh báo đúng, cảnh báo nhầm, đơn trả bị bỏ sót và đơn không trả được dự báo đúng. Tính số đơn cần rà soát. Vẽ một biểu đồ dùng cùng mẫu số cho hai mô hình. Nêu cột nào có sẵn lúc đặt hàng và cách thu thập một mẫu kỳ sau có đủ các kênh bán.",
      "## Đối chiếu đề xuất",
      "J48 báo ba đơn (đúng một, nhầm hai) và bỏ sót một đơn trả. ZeroR không báo đơn nào và bỏ sót cả hai đơn trả. Tỷ lệ dự báo đúng cao hơn không làm ZeroR thành một quy tắc cảnh báo hữu ích. J48 vượt giới hạn hai đơn. Không nên dùng nguyên trạng mô hình nào. Có thể chọn quy tắc mới phù hợp năng lực rà soát trên tập phát triển, chốt quy tắc rồi đo số cảnh báo trên dữ liệu kỳ sau chưa dùng; không chọn quy tắc mới dựa vào tháng 2.",
    ].join("\n\n"),
  ),
  p(
    "J48 alerts on three orders and catches one return; the team can handle only two alerts. What is a defensible next step?",
    "J48 báo ba đơn và phát hiện một đơn trả; nhóm chỉ xử lý được hai cảnh báo. Bước tiếp theo nào hợp lý?",
  ),
  [
    p(
      "Select a capacity-aware rule without February, then test it on untouched later orders.",
      "Chọn quy tắc phù hợp năng lực mà không dùng tháng 2, rồi kiểm tra trên đơn kỳ sau chưa từng dùng.",
    ),
    p(
      "Launch J48 because it caught at least one return.",
      "Dùng ngay J48 vì đã phát hiện ít nhất một đơn trả.",
    ),
    p(
      "Hide the third alert in reporting so the rule appears to meet the limit.",
      "Không báo cáo cảnh báo thứ ba để quy tắc có vẻ đáp ứng giới hạn.",
    ),
  ],
  { workshop: true, minutes: 35 },
);
