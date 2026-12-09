import { independentPractice } from "../reading-structure";
import { miningTeachingData } from "./data-mining-teaching-data";
import { miningTeachingModels } from "./data-mining-teaching-models";
import { miningReadings } from "./data-mining-readings";
import type { Text } from "./types";

export type MiningTeachingCase = {
  key: string;
  title: Text;
  question: Text;
  explain: Text;
  files: readonly (readonly [file: string, name: Text])[];
  steps: readonly Text[];
  result: Text;
  limitation: Text;
  practiceTitle: Text;
  practice: Text;
  answer: Text;
};
const p = (en: string, vi: string): Text => [en, vi];

export const miningTeaching: readonly MiningTeachingCase[] = [
  {
    key: "preparation-missing-outliers",
    title: p(
      "Fill missing handling times without losing real zeros",
      "Điền thời gian xử lý còn thiếu mà không làm mất số 0 thật",
    ),
    question: p(
      "A customer service team measures minutes from opening a return request until the first response. One row is one request. A zero means the response was immediate. A blank means no elapsed time was recorded, not that the request was answered immediately. The team needs a February baseline, so only January can teach it what a typical value looks like. The sample is synthetic; the method is what transfers to work data.",
      "Nhóm chăm sóc khách hàng đo số phút từ lúc mở yêu cầu trả hàng đến lần phản hồi đầu tiên. Mỗi dòng là một yêu cầu. Số 0 nghĩa là có phản hồi ngay; ô trống nghĩa là chưa ghi được thời gian, không phải xử lý ngay. Nhóm cần một mốc so sánh cho tháng 2 nên chỉ dùng tháng 1 để ước lượng thời gian điển hình. Dữ liệu là giả lập; phần cần áp dụng sang dữ liệu thật là cách làm.",
    ),
    explain: p(
      "First count missingness by period and check how it happens. A missing timestamp might come from a system outage; a long wait might be a real staffing bottleneck. They call for different remedies. An unusual number is not a mistake merely because it is far from the rest. Keep four fields in the cleaned copy: original value, missing indicator, fill value when needed, and the final value used for analysis. The raw file stays unchanged.",
      "Trước hết, đếm số ô thiếu theo kỳ và tìm nguyên nhân. Có thể mất dấu thời gian vì hệ thống bị gián đoạn; cũng có thể một lượt chờ lâu phản ánh ca làm thiếu người. Hai trường hợp cần xử lý khác nhau. Một số nằm xa phần còn lại chưa chắc là lỗi. Trong bảng làm sạch, giữ bốn cột: giá trị gốc, cờ báo ô thiếu, số điền nếu cần, và giá trị cuối dùng để phân tích. Không sửa tệp gốc.",
    ),
    files: [
      [
        "return-handling-audit.csv",
        p(
          "Return-handling audit data (CSV)",
          "Dữ liệu kiểm tra thời gian phản hồi (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Import the CSV into a spreadsheet; choose comma as the delimiter. Keep request_id as text and handling_minutes numeric. Header is row 1. January is D2:D13; February is D14:D19. In separate cells, use COUNT to count numeric entries, COUNTBLANK to count omissions, and ROWS as the denominator. January has 10 observed values and 2 blanks out of 12; February has 5 observed and 1 blank out of 6. COUNT includes numeric zero.",
        "Nhập CSV vào bảng tính, chọn dấu phẩy để tách cột. Giữ request_id ở dạng văn bản và handling_minutes ở dạng số. Hàng 1 là tiêu đề. Tháng 1 nằm ở D2:D13; tháng 2 ở D14:D19. Dùng COUNT đếm ô có số, COUNTBLANK đếm ô trống và ROWS đếm tổng số dòng. Tháng 1 có 10 giá trị thật, thiếu 2 trên 12; tháng 2 có 5 giá trị thật, thiếu 1 trên 6. COUNT tính cả số 0.",
      ),
      p(
        "Compare AVERAGE(D2:D13) and MEDIAN(D2:D13). AVERAGE is 14.0 minutes; MEDIAN is 7.0 (the average of the fifth and sixth ordered values, 6 and 8). The 80-minute request pulls the mean up. Check its original timestamps before deciding it is invalid. For this exercise it is a verified long wait, so retain it and choose the median for filling.",
        "So AVERAGE(D2:D13) với MEDIAN(D2:D13). Trung bình là 14 phút; trung vị là 7, do hai giá trị giữa sau khi sắp xếp là 6 và 8. Lượt 80 phút kéo trung bình lên. Đối chiếu mốc giờ gốc trước khi coi đó là lỗi. Trong bài này, 80 phút là một lượt chờ có thật, nên giữ lại và chọn trung vị để điền ô thiếu.",
      ),
      p(
        'Store January\'s median in H2. Create a missing flag in E2 with =IF(D2="",1,0). In F2 use =IF(E2=1,$H$2,D2) and fill down. Excel locales that use semicolon argument separators require semicolons in these formulas. Keep the fixed reference $H$2: otherwise the fill value moves as you copy. Spot-check F2 (original zero), F13 (missing January), and F17 (missing February).',
        'Đặt trung vị tháng 1 ở ô H2. Tạo cờ thiếu ở E2 bằng =IF(D2="",1,0). Ở F2 nhập =IF(E2=1,$H$2,D2) rồi sao chép xuống dưới. Nếu Excel trên máy dùng dấu chấm phẩy để ngăn đối số, thay dấu phẩy trong công thức bằng dấu chấm phẩy. Giữ dấu $ ở $H$2 để khi sao chép, ô chứa trung vị không bị chạy theo. Kiểm tra F2 (số 0 gốc), F13 (thiếu tháng 1) và F17 (thiếu tháng 2).',
      ),
    ],
    result: p(
      "F2 is 0, F13 is 7 and F17 is 7. February's five original responses total 54 minutes; the filled column totals 61 across six rows. Report the observed mean as 10.8 minutes across five recorded responses. The filled mean is about 10.17 minutes across six rows; it includes one estimate and is not the observed response-time statistic.",
      "F2 bằng 0, F13 bằng 7 và F17 bằng 7. Năm lượt có số liệu tháng 2 cộng lại là 54 phút; cột sau khi điền có tổng 61 phút trên sáu lượt. Báo trung bình quan sát là 10,8 phút trên năm lượt có số liệu. Trung bình sau khi điền khoảng 10,17 phút trên sáu lượt, có một giá trị ước lượng nên không gọi đó là trung bình quan sát.",
    ),
    limitation: p(
      "Do not calculate the fill value from February or the combined file if February is used to evaluate a model. Report the share filled as well as the summary. If missingness concentrates in one channel, investigate how timestamps are logged before declaring the channel faster.",
      "Nếu tháng 2 dùng để đánh giá mô hình, không được tính số điền từ tháng 2 hay từ cả hai tháng gộp lại. Báo cả tỷ lệ điền lẫn chỉ số tổng hợp. Nếu một kênh bị thiếu nhiều hơn, kiểm tra cách ghi mốc giờ trước khi kết luận kênh đó phản hồi nhanh hơn.",
    ),
    practiceTitle: p(
      "Audit a March extract against the frozen January rule",
      "Kiểm tra dữ liệu tháng 3 bằng quy tắc đã chốt từ tháng 1",
    ),
    practice: p(
      "In a new sheet enter G01 through G06 with recorded times 0, blank, 10, 11, 13, 26 minutes. Use your January cell from the worked file. Produce a three-column check of original time, missing flag, and final time. Then report the number observed, number filled, observed mean, and mean after filling. Explain why 0 still belongs in both calculations. Submit the table and formula, not only the final mean.",
      "Tạo trang tính mới, nhập G01 đến G06 với thời gian lần lượt 0 phút, ô trống, 10, 11, 13 và 26 phút. Liên kết đến ô chứa trung vị tháng 1 trong tệp đã làm ở bài ví dụ. Lập bảng kiểm tra gồm thời gian gốc, cờ ô thiếu và thời gian sau khi điền. Báo số lượt quan sát được, số lượt phải điền, trung bình quan sát và trung bình sau khi điền. Giải thích vì sao cả hai phép tính vẫn tính số 0. Nộp bảng và công thức, không chỉ nộp số trung bình.",
    ),
    answer: p(
      "Five observed, one filled. The observed total is 60 and the mean is 12 minutes. Fill only G02 with 7 minutes: 67/6 ≈ 11.17 minutes. G01 has a numeric value of zero, so its missing flag is 0 and the filled column keeps zero.",
      "Có năm lượt quan sát được và một lượt phải điền. Tổng quan sát là 60, trung bình 12 phút. Chỉ điền G02 bằng 7 phút: 67/6 ≈ 11,17 phút. G01 có số 0 thật nên cờ ô thiếu bằng 0 và cột đã điền giữ nguyên số 0.",
    ),
  },
  {
    key: "evaluation-threshold",
    title: p(
      "Choose a review threshold under a staffing limit",
      "Chọn ngưỡng rà soát khi số người xử lý có hạn",
    ),
    question: p(
      "An online retailer wants to flag orders for review before shipment. It already has a fixed score per order. Higher score means higher predicted risk; 0.70 is not necessarily a calibrated 70% probability. The available file has 16 completed orders with known return labels. Treat it as validation data. The team can review at most five orders in a batch and must decide before opening next month's untouched test file.",
      "Nhà bán lẻ muốn chọn một số đơn để rà soát trước khi giao. Mỗi đơn đã có một điểm rủi ro; điểm cao hơn nghĩa là dự báo rủi ro cao hơn, nhưng 0,70 chưa chắc tương ứng xác suất 70%. Tệp có 16 đơn đã theo dõi đủ để biết có trả hàng không. Dùng tệp đó để chọn quy tắc, không dùng làm bài kiểm tra cuối. Nhóm xem tối đa năm đơn mỗi đợt và phải chốt quy tắc trước khi mở dữ liệu tháng sau.",
    ),
    explain: p(
      "Specify what counts as an error before comparing thresholds. A false positive is a reviewed order that does not return; it consumes staff time. A false negative is a returned order that was not flagged. A true positive identifies a return risk, but does not prove the review would prevent the return. Always report the four counts, the share of actual returns found, and the number sent for review: accuracy alone mixes errors with different consequences.",
      "Trước khi so ngưỡng, xác định thế nào là sai. Cảnh báo nhầm là đơn bị đưa đi rà soát nhưng không trả hàng; đơn đó vẫn tốn thời gian của nhân viên. Bỏ sót là đơn trả hàng mà hệ thống không chọn. Cảnh báo đúng tìm được một đơn có trả, nhưng chưa chứng minh rà soát sẽ ngăn được việc trả. Báo bốn ô của ma trận nhầm lẫn, tỷ lệ đơn trả được phát hiện và số đơn phải xem. Chỉ nhìn tỷ lệ dự báo đúng sẽ gộp các lỗi có hậu quả khác nhau.",
    ),
    files: [
      [
        "return-score-thresholds.csv",
        p(
          "Validation scores and completed outcomes (CSV)",
          "Điểm kiểm định và nhãn trả hàng (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Import the file. The columns are order ID, zone, return score (C), and actual outcome (D): 1 means returned, 0 means kept. Place a threshold of 0.70 in H2. In E2 enter =IF(C2>=$H$2,1,0) and copy through row 17. Equality matters: B05 has exactly 0.70 and is reviewed. If your Excel uses a comma decimal separator, enter 0,70 and use semicolons as function argument separators.",
        "Nhập tệp. Các cột lần lượt là mã đơn, khu vực, điểm rủi ro (C) và kết quả thực tế (D): 1 là trả hàng, 0 là giữ hàng. Đặt ngưỡng 0,70 tại H2. Ở E2 nhập =IF(C2>=$H$2,1,0) và sao chép đến hàng 17. Đơn B05 có điểm bằng đúng 0,70 nên vẫn được xem. Nếu Excel dùng dấu phẩy thập phân, nhập 0,70 và dùng dấu chấm phẩy để ngăn các đối số trong hàm.",
      ),
      p(
        "Create a 2×2 pivot table with actual outcome in Rows and reviewed flag in Columns. Count order_id, not sum of outcomes. Alternatively, use COUNTIFS on D2:D17 and E2:E17: actual=1, reviewed=1 gives TP; actual=0, reviewed=1 gives FP; actual=1, reviewed=0 gives FN; actual=0, reviewed=0 gives TN. Check that all four counts add up to 16.",
        "Tạo bảng tổng hợp 2×2: hàng là kết quả thực tế, cột là có/không rà soát. Phần giá trị chọn đếm mã đơn, không chọn cộng nhãn. Hoặc dùng COUNTIFS trên D2:D17 và E2:E17: (thực tế=1, rà soát=1) là đúng dương; (0,1) là cảnh báo nhầm; (1,0) là bỏ sót; (0,0) là đúng âm. Tổng bốn ô phải bằng 16.",
      ),
      p(
        "Compare 0.75, 0.70 and 0.60. Report one row per threshold: alert count, TP, FP, FN, TN, precision TP/(TP+FP), and recall TP/(TP+FN). For a chart, put thresholds on the x axis and alert counts on the y axis, then show the capacity line at five. Put precision and recall in a separate chart using a 0–100% axis; do not mix percentages and counts on one scale.",
        "So ba ngưỡng 0,75, 0,70 và 0,60. Mỗi ngưỡng ghi một dòng: số đơn phải xem, đúng dương, cảnh báo nhầm, bỏ sót, đúng âm, precision = đúng dương/số cảnh báo, recall = đúng dương/số đơn thực tế trả. Khi vẽ biểu đồ, đặt ngưỡng trên trục ngang và số cảnh báo trên trục dọc, thêm đường giới hạn ở mức năm. Vẽ precision và recall trên biểu đồ riêng với trục 0–100%; không đặt số đơn và tỷ lệ trên cùng một thang.",
      ),
    ],
    result: p(
      "At 0.75: 3 alerts, counts (TP, FP, FN, TN) = (2,1,3,10), precision about 67%, recall 40%. At 0.70: 5 alerts, (3,2,2,9), 60% precision and 60% recall. At 0.60: 7 alerts, (4,3,1,8), about 57% precision and 80% recall. Of these three rules choose 0.70: it catches the most returns that fit the five-order limit in this validation batch. The always-keep rule has 11/16 accuracy and zero recall; do not confuse its accuracy with a useful review policy.",
      "Ngưỡng 0,75 chọn 3 đơn; bốn số (đúng dương, cảnh báo nhầm, bỏ sót, đúng âm) là (2,1,3,10), precision khoảng 67%, recall 40%. Ngưỡng 0,70 chọn 5 đơn, được (3,2,2,9), precision và recall đều 60%. Ngưỡng 0,60 chọn 7 đơn, được (4,3,1,8), precision khoảng 57%, recall 80%. Trong ba phương án, chọn 0,70 vì phát hiện được nhiều đơn trả nhất mà không vượt mức năm trong đợt này. Nếu luôn dự báo khách giữ hàng thì đúng 11/16 đơn nhưng không phát hiện được đơn trả nào. Không nhầm độ chính xác đó với một quy tắc rà soát hữu ích.",
    ),
    limitation: p(
      "In a future batch, the same threshold may flag more than five orders. Decide separately whether to apply a top-five rule, including how to break ties. Compare errors by zone, showing the actual return count alongside recall. Very small group percentages are unstable. The scores here cannot prove that review changes customer behavior.",
      "Ở đợt sau, cùng một ngưỡng có thể chọn quá năm đơn. Cần quyết định riêng có luôn lấy tối đa năm điểm cao nhất không và xử lý thế nào khi bằng điểm. So sai sót theo khu vực, ghi số đơn trả thực tế cạnh recall. Với nhóm ít đơn, tỷ lệ rất dễ dao động. Các điểm này không chứng minh việc rà soát làm thay đổi hành vi của khách.",
    ),
    practiceTitle: p(
      "Defend a threshold when only four orders can be reviewed",
      "Bảo vệ lựa chọn ngưỡng khi chỉ rà soát được bốn đơn",
    ),
    practice: p(
      "Use the worked spreadsheet, add 0.71 as a fourth candidate, and reduce capacity to four. Recalculate the table without editing labels. For the feasible rule with the most actual returns found, list the missed order IDs and compare misses by zone. If two rules tie on returns found, say how workload affects the decision. Submit the revised pivot or formula table and a two-sentence decision.",
      "Mở bảng tính ở bài ví dụ, thêm ngưỡng 0,71 và hạ giới hạn xuống bốn đơn. Tính lại bảng mà không sửa nhãn. Với phương án không vượt giới hạn và phát hiện nhiều đơn trả nhất, liệt kê mã đơn bị bỏ sót và so theo khu vực. Nếu hai ngưỡng phát hiện cùng số đơn trả, giải thích số đơn phải xem ảnh hưởng thế nào đến lựa chọn. Nộp bảng tổng hợp hoặc bảng công thức đã sửa và hai câu giải thích quyết định.",
    ),
    answer: p(
      "At 0.71: four reviews, TP=2, FP=2, FN=3, TN=9; at 0.75, the same two returns are found with only three reviews. On this batch prefer 0.75 if fewer unnecessary reviews breaks ties. B05 and B14 (far) and B06 (near) are missed. That means 2/3 of actual far returns and 1/2 of actual near returns are missed. Both percentages are based on very few returns.",
      "Ở 0,71, xem bốn đơn: đúng dương 2, cảnh báo nhầm 2, bỏ sót 3, đúng âm 9. Ở 0,75 cũng phát hiện hai đơn trả nhưng chỉ cần xem ba đơn. Nếu dùng số lượt xem ít hơn để phân định, chọn 0,75 trong đợt này. Bỏ sót B05, B14 (khu vực xa) và B06 (khu vực gần). Tức là bỏ sót 2/3 đơn trả ở khu vực xa và 1/2 ở khu vực gần. Cả hai tỷ lệ đều dựa trên rất ít đơn trả.",
    ),
  },
  {
    key: "generalization-split",
    title: p(
      "Test a Weka tree on a later cohort",
      "Kiểm tra cây quyết định trong Weka bằng dữ liệu kỳ sau",
    ),
    question: p(
      "As of the end of January a retailer wants to flag orders at checkout. One row is one order. Basket value is in thousand VND, distance in kilometers, and oversized is a known yes/no field. The target returned is whether the order came back during the follow-up window. The January labels in this classroom example have matured before the tree is used. The February file represents eight later orders whose outcomes are now observed for evaluation, not for model fitting.",
      "Cuối tháng 1, nhà bán lẻ muốn phát hiện đơn có nguy cơ bị trả ngay lúc khách đặt hàng. Mỗi dòng là một đơn. Giá giỏ hàng tính bằng nghìn đồng, khoảng cách tính bằng kilômét; cột oversized cho biết hàng có quá khổ không. Nhãn returned cho biết đơn có bị trả trong thời gian theo dõi hay không. Trong bài này, các đơn tháng 1 đã theo dõi đủ trước khi dùng cây. Tệp tháng 2 gồm tám đơn kỳ sau; nhãn đã biết để đánh giá, không dùng để huấn luyện.",
    ),
    explain: p(
      "Training fit checks whether the model can describe past rows. A later cohort checks whether the rule still helps when the pattern changes. Randomly mixing the two files would let February influence the model while presenting a score as if February were untouched. A majority-class baseline is useful precisely because its mistakes are easy to predict: when most customers keep orders, it can earn good accuracy while finding no returns.",
      "Điểm trên tập huấn luyện cho biết mô hình mô tả lại dữ liệu cũ tốt đến đâu. Tập kỳ sau cho biết quy tắc còn hữu ích không khi đặc điểm đơn hàng thay đổi. Nếu trộn ngẫu nhiên hai tệp, tháng 2 sẽ ảnh hưởng đến mô hình nhưng báo cáo lại có thể khiến người đọc tưởng tháng 2 chưa được dùng. Mốc so sánh luôn đoán theo lớp đông nhất có ích vì dễ thấy điểm yếu: khi đa số giữ hàng, nó có thể đạt tỷ lệ đúng cao mà không phát hiện đơn trả nào.",
    ),
    files: [
      [
        "january-orders.arff",
        p("January training set (ARFF)", "Tập huấn luyện tháng 1 (ARFF)"),
      ],
      [
        "february-orders.arff",
        p("February evaluation set (ARFF)", "Tập đánh giá tháng 2 (ARFF)"),
      ],
    ],
    steps: [
      p(
        "Open January in Weka Explorer → Preprocess. Check that there are 12 instances, both numeric variables are numeric, and both yes/no fields are nominal. In Classify set returned as the class. Choose trees → J48 and leave the defaults (pruning confidence 0.25, minimum two training instances per leaf). Select Use training set and Start. Save the output as a training diagnostic, not your performance estimate.",
        "Mở tệp tháng 1 trong Weka Explorer → Preprocess. Kiểm tra có 12 đơn, hai biến số được nhận là biến số và hai cột yes/no được nhận là biến phân loại. Vào Classify, chọn returned làm nhãn. Chọn trees → J48 và giữ mặc định (hệ số cắt tỉa 0,25; tối thiểu hai mẫu huấn luyện ở lá). Chọn Use training set rồi bấm Start. Lưu kết quả này để xem mô hình khớp tập huấn luyện, không dùng làm điểm dự báo.",
      ),
      p(
        "Keep the January training file in Explorer. In Classify select Supplied test set → Set and load February. Start the same J48 again. In Weka's confusion matrix the rows are actual labels and the columns are predictions. Check the label key printed to the right: no is kept, yes is returned. For J48, read across actual no: four predicted no and two predicted yes; across actual yes: one predicted no and one predicted yes.",
        "Giữ tệp huấn luyện tháng 1 đang mở trong Explorer. Trong Classify chọn Supplied test set → Set rồi nạp tệp tháng 2. Bấm Start với cùng cấu hình J48. Trong ma trận của Weka, hàng là nhãn thật và cột là nhãn dự báo. Xem chú giải bên phải: no là không trả, yes là trả. Với J48, hàng no có bốn dự báo no và hai dự báo yes; hàng yes có một dự báo no và một dự báo yes.",
      ),
      p(
        "Repeat with rules → ZeroR without changing the supplied test set. January has eight kept orders and four returns, so the baseline always predicts kept. On February it records six correct keeps and two missed returns. Make a table with rows J48 and ZeroR; columns correct/total, true alerts, false alerts, missed returns, and alerts sent. Include denominators: accuracy divides by eight, recall divides by two actual returns.",
        "Chạy lại với rules → ZeroR mà không đổi tập kiểm tra. Tháng 1 có tám đơn giữ và bốn đơn trả, nên ZeroR luôn dự báo giữ. Trên tháng 2, nó dự báo đúng sáu đơn giữ và bỏ sót hai đơn trả. Lập bảng hai dòng J48 và ZeroR; các cột gồm đúng/tổng, cảnh báo đúng, cảnh báo nhầm, bỏ sót và số đơn cần xem. Ghi mẫu số: tỷ lệ đúng chia cho tám đơn; recall chia cho hai đơn thực tế trả.",
      ),
    ],
    result: p(
      "J48 training accuracy is 12/12; February accuracy is 5/8 and recall is 1/2, with three reviews. ZeroR February accuracy is 6/8 and recall 0/2, with no reviews. Using a maximum of two reviews and a requirement to catch at least one return, neither rule satisfies both conditions. Testing the rules exposed that conflict; it did not show how to repair it.",
      "J48 đúng 12/12 trên dữ liệu huấn luyện; trên tháng 2 đúng 5/8, recall 1/2 và cần xem ba đơn. ZeroR đúng 6/8 trên tháng 2, recall 0/2 và không yêu cầu xem đơn nào. Nếu chỉ xem được hai đơn và phải phát hiện ít nhất một đơn trả, không quy tắc nào đạt cả hai yêu cầu. Kiểm tra giúp thấy mâu thuẫn này, chưa cho biết nên sửa quy tắc thế nào.",
    ),
    limitation: p(
      "Both rates are noisy with eight examples. Do not try several leaf settings on February and report the best February score as independent evidence. If the rule is revised, select settings on development data and arrange a fresh evaluation cohort. If orders repeat by customer, record whether the new evaluation is intended to measure new orders, new customers, or both.",
      "Với tám đơn, các tỷ lệ còn rất dễ dao động. Không thử nhiều cấu hình lá trên tháng 2 rồi báo điểm cao nhất như một kết quả độc lập. Nếu sửa quy tắc, dùng dữ liệu phát triển để chọn cấu hình và chuẩn bị một đợt kiểm tra mới. Nếu một khách có nhiều đơn, ghi rõ cần đánh giá trên đơn mới, khách mới hay cả hai.",
    ),
    practiceTitle: p(
      "Write a validation memo before changing the tree",
      "Viết bản đánh giá trước khi chỉnh cây",
    ),
    practice: p(
      "Keep the Weka results for February, and suppose one missed costly return is worth three units while one false alert costs one. Compute this cost from the four counts for both models, then report workload and whether each fits capacity two. Save the Weka output and your table. End the memo with one description of a later test you would arrange, including when the prediction is made and when the label is known.",
      "Giữ kết quả Weka tháng 2. Giả sử bỏ sót một đơn trả tốn ba đơn vị, còn cảnh báo nhầm một đơn tốn một đơn vị. Dùng bốn ô trong ma trận tính chi phí cho hai mô hình, sau đó ghi khối lượng công việc và đánh giá theo giới hạn hai đơn. Nộp kết quả Weka và bảng so sánh. Cuối báo cáo, mô tả đợt kiểm tra kỳ sau, nêu rõ khi nào chấm điểm và khi nào biết nhãn.",
    ),
    answer: p(
      "J48 costs 1×3 + 2×1 = 5, but its three alerts exceed capacity. ZeroR costs 2×3 = 6 and meets the staffing limit but catches no returns. A lower error cost does not make a rule feasible. For a new evaluation, record predictions at checkout and wait until the full return window has elapsed before judging a fresh cohort.",
      "J48 tốn 1×3 + 2×1 = 5, nhưng ba cảnh báo vượt giới hạn. ZeroR tốn 2×3 = 6 và không vượt giới hạn, nhưng không phát hiện đơn trả nào. Chi phí sai thấp hơn không làm một quy tắc vượt giới hạn trở nên khả thi. Để đánh giá lại, lưu điểm dự báo ngay lúc đặt hàng, rồi chờ hết thời hạn trả hàng mới chấm kết quả trên một đợt đơn mới.",
    ),
  },
];

export function miningTeachingUpdates(
  cases = miningTeaching,
  retainReadings = false,
) {
  return cases.flatMap((lesson) => {
    const body = (lang: 0 | 1, track: "concept" | "worked" | "practice") => {
      const links = lesson.files
        .map(
          ([file, name]) =>
            `- [${name[lang]}](/course-materials/practice/data-mining/${file})`,
        )
        .join("\n");
      const reading =
        retainReadings &&
        (lesson.key === "text-weights"
          ? ([
              "Manning, Raghavan and Schütze, §6.2.2",
              "https://www.cambridge.org/highereducation/books/introduction-to-information-retrieval/669D108D20F556C5C30957D63B5AB65C/scoring-term-weighting-and-the-vector-space-model/A070D07ACCDBF9934E8B5A4CE38E6258",
              [
                "Compare the effect of counting within a document with counting documents that contain the term.",
                "Đối chiếu cách đếm số lần từ xuất hiện trong một tài liệu với cách đếm số tài liệu có từ đó.",
              ],
            ] as const)
          : miningReadings[lesson.key + "-concept"]);
      if (track === "concept")
        return [
          lang ? "## Tình huống cần xử lý" : "## The decision",
          lesson.question[lang],
          lang ? "## Cách phân tích" : "## How to analyze it",
          lesson.explain[lang],
          lang ? "## Điều kiện để kết luận" : "## Limits on the conclusion",
          lesson.limitation[lang],
          ...(reading
            ? [
                lang ? "## Đọc thêm (tiếng Anh)" : "## Related reading",
                `[${reading[0]}](${reading[1]}). ${reading[2][lang]}`,
              ]
            : []),
        ].join("\n\n");
      if (track === "worked")
        return [
          lesson.question[lang],
          links,
          lang ? "## Làm trên bảng tính" : "## Reproduce this in a spreadsheet",
          ...lesson.steps.map((step, index) => `${index + 1}. ${step[lang]}`),
          ...(lesson.key === "visualization-scatter"
            ? [
                lang
                  ? "![Hai biểu đồ phân tán cùng thang đo: biểu đồ bên trái gộp mọi đợt, biểu đồ bên phải tách hai nhóm dịch vụ](/course-materials/code-output/data-mining-dispatch-scatter-vi.png)"
                  : "![Two scatterplots on identical scales: pooled batches on the left and service groups on the right](/course-materials/code-output/data-mining-dispatch-scatter-en.png)",
              ]
            : []),
          lang
            ? "## Đối chiếu và diễn giải"
            : "## Check and interpret the result",
          lesson.result[lang],
          lesson.limitation[lang],
        ].join("\n\n");
      return [
        links,
        independentPractice([lesson.practice, lesson.answer], lang),
      ].join("\n\n");
    };
    return (["concept", "worked", "practice"] as const).map((track) => ({
      id: "data-mining-" + lesson.key + "-" + track,
      title:
        track === "practice"
          ? lesson.practiceTitle[0]
          : (track === "worked" ? "Worked example: " : "") + lesson.title[0],
      titleVi:
        track === "practice"
          ? lesson.practiceTitle[1]
          : (track === "worked" ? "Ví dụ có lời giải: " : "") + lesson.title[1],
      content: body(0, track),
      contentVi: body(1, track),
      estimatedMinutes: track === "concept" ? 10 : 20,
    }));
  });
}

export function miningTeachingExtensionUpdates() {
  return miningTeachingUpdates(
    [...miningTeachingData, ...miningTeachingModels],
    true,
  );
}
