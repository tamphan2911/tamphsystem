import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { p } from "./data-mining-inherited-types";
import type { Text } from "./types";

type Item = (
  n: number,
) => readonly [prompt: Text, answer: Text, mistake: Text, alternate: Text];
type FourItems = readonly [Item, Item, Item, Item];
const number = (value: number): Text =>
  p(String(value), String(value).replace(".", ","));
const fraction = (a: number, b: number): Text => p(`${a}/${b}`, `${a}/${b}`);
const named = (n: number, en: string, vi: string): Text =>
  p(`${n} ${en}`, `${n} ${vi}`);
const clock = (minutes: number) => `10:${String(minutes).padStart(2, "0")}`;

const cases: Record<string, FourItems> = {
  workflow: [
    (n) => [
      p(
        `Two items on order A cost ${10 + n} and 30 thousand VND. Order B has one item at 36. Which order ranks first by order value, and what value should be reported?`,
        `Hai món của đơn A có giá ${10 + n} và 30 nghìn đồng. Đơn B có một món giá 36. Đơn nào đứng đầu theo tổng tiền, và tổng đó là bao nhiêu?`,
      ),
      p(`A, ${40 + n} thousand VND`, `A, ${40 + n} nghìn đồng`),
      p("B, 36 thousand VND", "B, 36 nghìn đồng"),
      p(`A, ${10 + n} thousand VND`, `A, ${10 + n} nghìn đồng`),
    ],
    (n) => [
      p(
        `A team must decide at ${clock(10 + n)}. Order total is visible at ${clock(5 + n)}. A carrier incident occurred at ${clock(3 + n)} but arrives in the dashboard at ${clock(15 + n)}. Which information can be used?`,
        `Nhóm phải quyết định lúc ${clock(10 + n)}. Tổng tiền đơn có từ ${clock(5 + n)}. Sự cố vận chuyển xảy ra lúc ${clock(3 + n)} nhưng đến ${clock(15 + n)} mới hiện trên bảng theo dõi. Dùng được thông tin nào?`,
      ),
      p("Order total only", "Chỉ tổng tiền đơn"),
      p("Carrier incident only", "Chỉ sự cố vận chuyển"),
      p(
        "Both, because both events happened before the cutoff",
        "Cả hai vì sự kiện đều xảy ra trước mốc chốt",
      ),
    ],
    (n) => [
      p(
        `A list of ${10 + n} reviewed accounts contains four of the seven accounts that later missed a payment. What fraction of all missed payments did it detect?`,
        `Danh sách ${10 + n} tài khoản được rà soát có bốn trong bảy tài khoản sau đó trả trễ. Danh sách phát hiện được bao nhiêu phần số ca trễ?`,
      ),
      fraction(4, 7),
      fraction(4, 10 + n),
      fraction(7, 10 + n),
    ],
    (n) => [
      p(
        `On discovery data a category's cancellation rate was 16% against 8% elsewhere. The team declared that the next month's difference must be at least 6 percentage points. It observes ${12 + n}% and ${8 + n}% respectively. What does this show?`,
        `Khi thăm dò, một nhóm có tỷ lệ hủy 16% so với 8% ở phần còn lại. Nhóm phân tích chốt trước rằng tháng sau phải chênh ít nhất 6 điểm phần trăm. Tháng sau lần lượt được ${12 + n}% và ${8 + n}%. Kết quả cho thấy gì?`,
      ),
      p(
        "Four points; the pattern did not meet the rule",
        "Chênh bốn điểm; kết quả không đạt tiêu chí đã chốt",
      ),
      p(
        "Eight points; use the discovery result to verify itself",
        "Chênh tám điểm; dùng kết quả thăm dò để tự kiểm chứng",
      ),
      p(
        "The category caused more cancellations",
        "Nhóm hàng là nguyên nhân làm tăng số đơn bị hủy",
      ),
    ],
  ],
  preparation: [
    (n) => [
      p(
        `A fee export records a numeric 0, a blank, and ${6 + n} thousand VND. What is the observed average before filling any values?`,
        `Tệp phí ghi số 0, một ô trống và ${6 + n} nghìn đồng. Trung bình quan sát trước khi điền ô thiếu là bao nhiêu?`,
      ),
      number((6 + n) / 2),
      number(6 + n),
      number(0),
    ],
    (n) => [
      p(
        `Training wait times have mean 20 and standard deviation 5 minutes. A later wait is ${30 + n * 5} minutes. What standardized value uses the frozen training scale?`,
        `Thời gian chờ huấn luyện có trung bình 20 phút và độ lệch chuẩn 5 phút. Kỳ sau có lượt chờ ${30 + n * 5} phút. Dùng thang huấn luyện đã chốt thì giá trị chuẩn hóa là bao nhiêu?`,
      ),
      number(2 + n),
      number(30 + n * 5),
      number(0),
    ],
    (n) => [
      p(
        `Orders in consecutive periods are 0 then ${20 + n}. The zero is confirmed. How should the change be reported?`,
        `Hai kỳ liên tiếp có 0 rồi ${20 + n} đơn. Số 0 đã được xác nhận. Nên báo thay đổi thế nào?`,
      ),
      p(
        `Up ${20 + n} orders; percentage growth undefined`,
        `Tăng ${20 + n} đơn; không xác định tỷ lệ tăng`,
      ),
      p(`Up ${20 + n}%`, `Tăng ${20 + n}%`),
      p(
        "No change because the first count is zero",
        "Không đổi vì kỳ trước bằng 0",
      ),
    ],
    (n) => [
      p(
        `The same file contains store keys 000${n + 1} and ${n + 1}. No reconciliation exists. What is the safer import before joining?`,
        `Tệp có hai mã cửa hàng 000${n + 1} và ${n + 1}. Chưa có bảng đối chiếu. Nhập thế nào trước khi ghép?`,
      ),
      p(
        "Keep text keys distinct and verify any proposed mapping",
        "Giữ riêng hai mã dạng văn bản, kiểm tra trước khi quy đổi",
      ),
      p(
        "Convert to numbers and assume they refer to one store",
        "Đổi sang số và coi là cùng cửa hàng",
      ),
      p("Drop the leading-zero row", "Bỏ dòng có số 0 đầu mã"),
    ],
  ],
  visualization: [
    (n) => [
      p(
        `Two continuous intervals have widths 5 and 10 minutes, each with ${20 + n} visits. For a density histogram, how do the bars compare?`,
        `Hai khoảng liên tiếp rộng 5 và 10 phút, mỗi khoảng có ${20 + n} lượt. Trong biểu đồ mật độ, hai cột so với nhau thế nào?`,
      ),
      p(
        "Equal areas; the narrow bar is twice as high",
        "Diện tích bằng nhau; cột hẹp cao gấp đôi",
      ),
      p(
        "Equal heights because the counts are equal",
        "Chiều cao bằng nhau vì số lượt bằng nhau",
      ),
      p("The wide bar has twice the density", "Cột rộng có mật độ gấp đôi"),
    ],
    (n) => [
      p(
        `Hour A has ${8 + n} errors in 100 attempts. Hour B has the same number of errors in 400 attempts. When comparing failure risk per attempt, which display is right?`,
        `Giờ A có ${8 + n} lỗi trên 100 lượt thử; giờ B có cùng số lỗi trên 400 lượt. Khi so rủi ro trên mỗi lượt thử, nên thể hiện gì?`,
      ),
      p(
        "A has four times the rate of B; show attempts too",
        "A có tỷ lệ gấp bốn lần B; ghi cả mẫu số",
      ),
      p(
        "Both rates are equal because the error counts match",
        "Hai tỷ lệ bằng nhau vì số lỗi bằng nhau",
      ),
      p(
        "B has four times the rate because its traffic is higher",
        "B có tỷ lệ gấp bốn vì lưu lượng nhiều hơn",
      ),
    ],
    (n) => [
      p(
        `A daily line chart has a missing date between ${n + 3} and ${n + 5} March. The adjacent dates have valid rates. How should the missing data be drawn?`,
        `Biểu đồ ngày thiếu một ngày giữa ${n + 3} và ${n + 5}/3. Hai ngày bên cạnh có tỷ lệ hợp lệ. Vẽ ngày thiếu thế nào?`,
      ),
      p(
        "Keep its date and leave a gap",
        "Giữ ngày đó trên trục và để đường đứt đoạn",
      ),
      p(
        "Insert 0% to keep the line continuous",
        "Điền 0% để đường nối liên tục",
      ),
      p(
        "Remove the date and make the two dates adjacent",
        "Bỏ ngày đó để hai ngày có dữ liệu nằm liền nhau",
      ),
    ],
    (n) => [
      p(
        `Two completion rates are ${95 + n / 2}% and ${96 + n / 2}%. A bar chart starts at ${94 + n / 2}%. How should the chart be revised to compare levels?`,
        `Hai tỷ lệ hoàn tất là ${String(95 + n / 2).replace(".", ",")}% và ${String(96 + n / 2).replace(".", ",")}%. Biểu đồ cột bắt đầu ở ${String(94 + n / 2).replace(".", ",")}%. Nên sửa thế nào để so mức tỷ lệ?`,
      ),
      p(
        "Use bars starting at zero and label the one-point difference",
        "Vẽ cột từ 0 và ghi rõ chênh một điểm phần trăm",
      ),
      p(
        "Keep the crop and claim the second rate is twice the first",
        "Giữ trục cắt và nói tỷ lệ sau gấp đôi",
      ),
      p(
        "Use a different vertical scale for each bar",
        "Dùng thang trục dọc riêng cho mỗi cột",
      ),
    ],
  ],
  features: [
    (n) => [
      p(
        `A file has amount in VND and amount in thousands of VND. Every complete row satisfies a ratio of 1,000; there are ${30 + n} training rows. What should the feature audit do?`,
        `Tệp có hai cột số tiền tính theo đồng và nghìn đồng. Trên mọi dòng đủ dữ liệu, tỷ số là 1.000; có ${30 + n} dòng huấn luyện. Khi rà biến nên làm gì?`,
      ),
      p(
        "Check the dictionary and retain one copy of the amount",
        "Đối chiếu mô tả dữ liệu và giữ một bản của đại lượng",
      ),
      p(
        "Keep both as independent measurements",
        "Giữ cả hai như hai đại lượng độc lập",
      ),
      p(
        "Use the unseen test outcomes to choose the unit",
        "Dùng nhãn tập kiểm tra để chọn đơn vị",
      ),
    ],
    (n) => [
      p(
        `Two standardized features have positive correlation ${(n + 2) / 10}. What fraction of their total variance is retained by the first principal component?`,
        `Hai biến đã chuẩn hóa có tương quan dương 0,${n + 2}. Thành phần chính thứ nhất giữ bao nhiêu phần tổng phương sai?`,
      ),
      number((12 + n) / 20),
      number((n + 2) / 10),
      number(1),
    ],
    (n) => [
      p(
        `Adding a feature reduces development MAE by ${n + 1} minutes, but the value arrives one day after the prediction. Staff need the score now. What is the decision?`,
        `Thêm một biến làm MAE trên tập phát triển giảm ${n + 1} phút, nhưng số liệu đến sau lúc chấm một ngày. Nhân viên cần dự báo ngay. Nên quyết định gì?`,
      ),
      p(
        "Do not use that version for the live decision",
        "Không dùng phiên bản đó để ra quyết định ngay",
      ),
      p(
        "Use it because any MAE improvement overrides timing",
        "Vẫn dùng vì MAE giảm quan trọng hơn mốc thời gian",
      ),
      p(
        "Fill the live score with the value learned tomorrow",
        "Điền điểm hôm nay bằng giá trị sẽ biết ngày mai",
      ),
    ],
    (n) => [
      p(
        `A selection wrapper compares ${3 + n} feature subsets. On which data should the winning subset be chosen?`,
        `Cách chọn biến có huấn luyện thử ${3 + n} bộ biến. Dùng dữ liệu nào để chọn bộ tốt nhất?`,
      ),
      p(
        "Development splits, with preprocessing fit only on each training split",
        "Các lần chia tập phát triển, chỉ tính tiền xử lý trên phần huấn luyện",
      ),
      p(
        "Final test only, to pick the highest test score",
        "Chỉ dùng tập kiểm tra cuối để lấy điểm cao nhất",
      ),
      p(
        "All data together, then reuse them as an independent test",
        "Dùng toàn bộ rồi dùng lại như tập kiểm tra độc lập",
      ),
    ],
  ],
  similarity: [
    (n) => [
      p(
        `Two points differ by ${n + 3} and 4 on two comparable axes. What is their Manhattan distance?`,
        `Hai điểm lệch ${n + 3} và 4 trên hai trục tương đương. Khoảng cách Manhattan bằng bao nhiêu?`,
      ),
      number(n + 7),
      number((n + 3) * 4),
      number(n + 3),
    ],
    (n) => [
      p(
        `Five nearest rows have sorted labels 1, 0, 0, 1, 0. Their distances start at ${n + 1} and increase strictly. What are the unweighted predictions for k=1 and k=3?`,
        `Năm dòng gần nhất có nhãn theo thứ tự 1, 0, 0, 1, 0. Khoảng cách bắt đầu từ ${n + 1} và tăng dần. Dự báo theo đa số với k=1 và k=3 lần lượt là gì?`,
      ),
      p("1 then 0", "1 rồi 0"),
      p("0 then 1", "0 rồi 1"),
      p("1 then 1", "1 rồi 1"),
    ],
    (n) => [
      p(
        `A cluster has two points (${n + 1},2) and (${n + 3},6). What center should k-means use after updating?`,
        `Một cụm có hai điểm (${n + 1};2) và (${n + 3};6). Cập nhật tâm k-means thành điểm nào?`,
      ),
      p(`(${n + 2},4)`, `(${n + 2};4)`),
      p(`(${n + 3},6)`, `(${n + 3};6)`),
      p(`(${2 * n + 4},8)`, `(${2 * n + 4};8)`),
    ],
    (n) => [
      p(
        `The smallest and largest pairwise distances between two clusters are ${n + 1} and ${n + 6}. Which distance is used by complete linkage?`,
        `Khoảng cách nhỏ nhất và lớn nhất giữa các cặp điểm thuộc hai cụm là ${n + 1} và ${n + 6}. Liên kết đầy đủ dùng số nào?`,
      ),
      number(n + 6),
      number(n + 1),
      number(n + 3.5),
    ],
  ],
  generalization: [
    (n) => [
      p(
        `A deep tree misses ${n + 2} of 100 training and ${n + 19} of 100 validation cases. A shallow tree misses ${n + 8} and ${n + 12}. Which candidate performs better on validation?`,
        `Cây sâu sai ${n + 2}/100 trên tập học và ${n + 19}/100 trên kiểm định. Cây nông sai ${n + 8} và ${n + 12}. Ứng viên nào tốt hơn trên kiểm định?`,
      ),
      p(
        "Shallow, with seven fewer validation errors",
        "Cây nông vì ít hơn bảy lỗi kiểm định",
      ),
      p(
        "Deep, because it has fewer training errors",
        "Cây sâu vì ít lỗi huấn luyện hơn",
      ),
      p(
        "They tie because the validation sizes agree",
        "Hai cây hòa vì cỡ tập kiểm định bằng nhau",
      ),
    ],
    (n) => [
      p(
        `With the same model settings, training size changes from ${n + 4}00 to ${n + 8}00. Which graph directly answers how adding training data affects validation error?`,
        `Giữ nguyên cấu hình, tăng tập huấn luyện từ ${n + 4}00 lên ${n + 8}00 dòng. Biểu đồ nào trả lời trực tiếp thêm dữ liệu học ảnh hưởng lỗi kiểm định thế nào?`,
      ),
      p(
        "Learning curve: validation error against training size",
        "Đường học: lỗi kiểm định theo cỡ tập huấn luyện",
      ),
      p(
        "Complexity curve: error against tree depth only",
        "Đường độ phức tạp: lỗi chỉ theo độ sâu cây",
      ),
      p("Histogram of the test labels", "Biểu đồ tần suất nhãn kiểm tra"),
    ],
    (n) => [
      p(
        `Minimum leaf sizes 1 and ${10 + n} give validation losses 15 and 12 under identical splits. Which is justified now?`,
        `Số mẫu tối thiểu mỗi lá là 1 hoặc ${10 + n}, cho sai số kiểm định 15 hoặc 12 trên cùng lần chia. Có thể kết luận gì?`,
      ),
      p(
        "The more constrained option is the current candidate; confirm on later data",
        "Cấu hình ràng buộc hơn là ứng viên hiện tại; cần kiểm tra trên dữ liệu sau",
      ),
      p(
        "Unlimited complexity must be chosen to avoid any bias",
        "Phải bỏ giới hạn độ phức tạp để không có độ chệch",
      ),
      p(
        "The lower loss proves all future cohorts will improve",
        "Sai số thấp hơn chứng minh mọi đợt sau đều tốt hơn",
      ),
    ],
    (n) => [
      p(
        `A new customer's orders will be scored in month ${n + 5}. The training file has many repeat rows per customer. How should a validation exercise for new customers be designed?`,
        `Đơn của khách mới sẽ được chấm ở tháng ${n + 5}. Tệp học có nhiều dòng lặp theo khách. Nên thiết kế kiểm định cho khách mới thế nào?`,
      ),
      p(
        "Hold out later customers as groups so the same customer is not on both sides",
        "Giữ riêng nhóm khách kỳ sau để cùng khách không nằm cả hai phía",
      ),
      p(
        "Split individual rows randomly even if each customer straddles the split",
        "Chia ngẫu nhiên từng dòng dù cùng khách có ở cả hai tập",
      ),
      p(
        "Include later outcomes in training to balance labels",
        "Đưa nhãn kỳ sau vào huấn luyện cho cân lớp",
      ),
    ],
  ],
  evaluation: [
    (n) => [
      p(
        `There are ${10 + n} actual returns. A rule flags eight, with six correct alerts. What is its recall?`,
        `Thực tế có ${10 + n} đơn trả. Quy tắc báo tám đơn, đúng sáu. Recall là bao nhiêu?`,
      ),
      fraction(6, 10 + n),
      fraction(6, 8),
      fraction(8, 10 + n),
    ],
    (n) => [
      p(
        `A flags ${11 + n} cases, of which seven are true positives. B flags nine, of which six are true positives. Capacity is ten. Which rule fits?`,
        `A báo ${11 + n} hồ sơ, trong đó đúng bảy. B báo chín, trong đó đúng sáu. Giới hạn mười. Quy tắc nào phù hợp?`,
      ),
      p(
        "Only B; all alerts use capacity",
        "Chỉ B; mọi cảnh báo đều tốn lượt xem",
      ),
      p(
        "Both; only true positives use capacity",
        "Cả hai; chỉ cảnh báo đúng mới tốn lượt",
      ),
      p(
        "Only A; it finds more positive cases",
        "Chỉ A vì tìm được nhiều ca dương hơn",
      ),
    ],
    (n) => [
      p(
        `Residuals, actual minus predicted, are −${n + 4}, 0 and +${n + 4} minutes. What is their mean signed error?`,
        `Phần dư, thực tế trừ dự báo, là −${n + 4}, 0 và +${n + 4} phút. Trung bình sai số có dấu bằng bao nhiêu?`,
      ),
      number(0),
      number(n + 4),
      number(2 * (n + 4)),
    ],
    (n) => [
      p(
        `Model A has MAE ${n + 3} on a holiday week; model B gets ${n + 4} on a normal week. What comparison is defensible?`,
        `Mô hình A có MAE ${n + 3} vào tuần lễ; B có ${n + 4} vào tuần thường. Nên so thế nào?`,
      ),
      p(
        "Score both on the same orders and with the same inputs and metric",
        "Chấm cả hai trên cùng đơn, cùng thông tin và chỉ số",
      ),
      p(
        "Conclude A won by one in every week",
        "Kết luận A tốt hơn một đơn vị ở mọi tuần",
      ),
      p("Use only the lower existing number", "Chỉ dùng số đang thấp hơn"),
    ],
  ],
  web: [
    (n) => [
      p(
        `A permitted data table contains weekly listing counts by category plus contact details for ${20 + n} sellers. Only the category totals are needed. What should be retained?`,
        `Bảng được phép dùng có số tin theo tuần và theo nhóm cùng thông tin liên hệ của ${20 + n} người bán. Bài toán chỉ cần tổng theo nhóm. Nên giữ gì?`,
      ),
      p(
        "Week, category and count; omit contact details",
        "Tuần, nhóm và số tin; không lấy thông tin liên hệ",
      ),
      p(
        "All columns in case they later prove useful",
        "Mọi cột phòng khi cần sau này",
      ),
      p(
        "Only personal profiles; reconstruct counts from them",
        "Chỉ hồ sơ cá nhân rồi tự đếm lại",
      ),
    ],
    (n) => [
      p(
        `Click rows are (E1,S1), (E1,S1), (E2,S1), and (E${n + 3},S2). How many distinct sessions clicked after reconciliation?`,
        `Các dòng nhấp là (E1;S1), (E1;S1), (E2;S1) và (E${n + 3};S2). Sau đối chiếu có bao nhiêu phiên khác nhau đã nhấp?`,
      ),
      number(2),
      number(3),
      number(4),
    ],
    (n) => [
      p(
        `Version one stores ${n + 12} dollars. Version two stores ${100 * (n + 12)} cents for the same item. What should a versioned report show?`,
        `Bản một ghi ${n + 12} đô la. Bản hai ghi ${100 * (n + 12)} xu cho cùng mặt hàng. Báo cáo đối chiếu nên ghi gì?`,
      ),
      p(
        "No change after converting cents to dollars",
        "Không đổi sau khi quy xu ra đô la",
      ),
      p("A hundredfold price increase", "Giá tăng một trăm lần"),
      p(
        "No need to record the units if the keys match",
        "Không cần ghi đơn vị nếu mã khớp",
      ),
    ],
    (n) => [
      p(
        `Of ${12 + n} eligible sessions, only eight have observed outcomes; four of those completed. What is the observed completion rate?`,
        `Trong ${12 + n} phiên đủ điều kiện, chỉ tám phiên có kết quả; bốn trong số đó hoàn tất. Tỷ lệ hoàn tất quan sát là bao nhiêu?`,
      ),
      fraction(4, 8),
      fraction(4, 12 + n),
      fraction(8, 12 + n),
    ],
  ],
  text: [
    (n) => [
      p(
        `A ticket receives a first message, then an agent reply ${n + 2} hours later containing the final routing label. Which text can enter a model that predicts routing at arrival?`,
        `Phiếu có tin đầu, rồi sau ${n + 2} giờ nhân viên trả lời và ghi nhãn phân luồng cuối. Đoạn nào dùng được để dự báo ngay lúc nhận phiếu?`,
      ),
      p("First message only", "Chỉ tin đầu"),
      p("Agent reply only", "Chỉ tin nhân viên"),
      p(
        "First message and final reply together",
        "Gộp tin đầu và trả lời cuối",
      ),
    ],
    (n) => {
      const terms = ["thu phí", "giao hàng", "nhận tiền", "mở khóa"];
      const phrase = terms[n]!;
      return [
        p(
          `Compare “không ${phrase}” and “${phrase}”. Which preprocessing step keeps the key difference?`,
          `So “không ${phrase}” với “${phrase}”. Bước tiền xử lý nào giữ được khác biệt chính?`,
        ),
        p(
          "Retain the negation token and inspect its adjacent phrase",
          "Giữ từ phủ định và kiểm tra cụm từ liền sau",
        ),
        p("Drop không as noise", "Bỏ từ không như nhiễu"),
        p(
          "Sort and then deduplicate all documents with a shared word",
          "Xếp rồi loại trùng mọi tài liệu có chung một từ",
        ),
      ];
    },
    (n) => [
      p(
        `One term occurs in all ${n + 8} training documents. With IDF=ln(N/DF) and a raw count of three in a new ticket, what is its TF–IDF?`,
        `Một từ có mặt trong cả ${n + 8} tài liệu huấn luyện. Dùng IDF=ln(N/DF); từ xuất hiện ba lần trong phiếu mới. TF–IDF bằng bao nhiêu?`,
      ),
      number(0),
      number(3),
      number(n + 8),
    ],
    (n) => [
      p(
        `A model is correct on ${90 + n} of 100 routine tickets but 4 of 10 tickets with negation. Which number describes the negation group specifically?`,
        `Mô hình đúng ${90 + n}/100 phiếu thường nhưng chỉ 4/10 phiếu có phủ định. Số nào mô tả riêng nhóm phủ định?`,
      ),
      named(40, "percent", "phần trăm"),
      named(90 + n, "percent", "phần trăm"),
      fraction(94 + n, 110),
    ],
  ],
};

export const miningRecognitionPrompt =
  "Which topic best describes the following issue?";

export function miningAppliedQuestion(stock: BankQuestion) {
  if (
    stock.kind !== "SINGLE_CHOICE" ||
    !stock.prompt.endsWith(miningRecognitionPrompt)
  )
    return;
  const index = Number(stock.id.split("-").at(-1)) - 8;
  const items = cases[stock.poolKey?.replace(/^data-mining-/, "") ?? ""];
  if (!items || !Number.isInteger(index) || index < 0 || index >= 16) return;
  const [prompt, answer, mistake, alternate] = items[index % 4]!(
    Math.floor(index / 4),
  );
  const correct = index % 3;
  const choices = [mistake, alternate];
  choices.splice(correct, 0, answer);
  return {
    prompt: prompt[0],
    promptVi: prompt[1],
    definition: { options: choices.map(([en]) => en), correct: [correct] },
    definitionVi: { options: choices.map(([, vi]) => vi), correct: [correct] },
  };
}
