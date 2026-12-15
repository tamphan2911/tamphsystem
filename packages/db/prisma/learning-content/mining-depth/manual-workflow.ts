import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";

const methods = p(
  "## Match the output to the question\n\nA distributor records one row per completed delivery. The same table can support different questions, but the output and the way to verify it change with the task.\n\n| Task | Output | Evidence to check |\n| --- | --- | --- |\n| Classification | Probability of a late delivery | A fixed definition of late and completed outcomes for the same unit |\n| Numerical prediction | Expected delivery time in minutes | Actual minutes per comparable delivery, including a record of missing outcomes |\n| Clustering | Groups of routes with similar observed characteristics | Whether groups remain interpretable after rescaling or checking later data, not a predefined label |\n| Association rules | Items often appearing in the same basket | How common the pair and each item are in the eligible baskets |\n\nA score can help prioritize reviews. It does not show that contacting a driver changes what happens next.",
  "## Chọn phương pháp theo đầu ra cần dùng\n\nMột nhà phân phối ghi một dòng cho mỗi chuyến giao đã hoàn tất. Cùng một bảng có thể trả lời nhiều câu hỏi, nhưng mỗi bài toán cho đầu ra khác nhau và cần cách kiểm tra riêng.\n\n| Bài toán | Đầu ra | Bằng chứng cần kiểm tra |\n| --- | --- | --- |\n| Phân loại | Xác suất chuyến giao bị trễ | Tiêu chí trễ đã chốt và kết quả đã ghi nhận cho cùng đơn vị quan sát |\n| Dự đoán số | Thời gian giao dự kiến tính bằng phút | Số phút thực tế ở các chuyến có thể so sánh, có ghi rõ kết quả nào còn thiếu |\n| Phân cụm | Các nhóm tuyến có đặc điểm quan sát gần nhau | Nhóm còn dễ diễn giải sau khi đổi thang đo hoặc xét dữ liệu kỳ sau không; không cần nhãn đích định sẵn |\n| Luật kết hợp | Các mặt hàng thường có trong cùng giỏ | Tần suất của cả cặp và của từng mặt hàng trong các giỏ đủ điều kiện |\n\nĐiểm dự báo có thể giúp xếp lượt rà soát. Nó không cho biết việc gọi cho người giao hàng có làm thay đổi kết quả hay không.",
);

const definition = p(
  "## Reconstruct the data available at the cutoff\n\nPredictive leakage occurs when an input contains information the decision maker could not have known at the moment of prediction. To audit an input, compare two timestamps with the cutoff: when the event happened and when its value first became available to the scoring system. The latest record in an export may carry the original event date even when its value was revised after the cutoff. Use a time-stamped snapshot or a version log to reconstruct what was visible, and record missingness rather than substituting a later value.\n\n### Separate predictors from outcomes\n\nAfter the prediction, wait until the entire observation window has elapsed before assigning the outcome. For a 14-day delivery outcome, an order still in the window is not a confirmed on-time delivery or return-free order. Track it as not yet observed. We use the later outcome to evaluate the prediction, never as an input at the earlier cutoff.\n\n### Apply the two-clock rule\n\n| Field at 09:00 | Timing | Use |\n| --- | --- | --- |\n| Order value | Entered and visible at 08:50 | Predictor |\n| Carrier scan | Occurred at 08:55, visible at 09:20 | Not available at the cutoff |\n| Return within 14 days | Known only after the follow-up window | Outcome for evaluation |\n\nKeep the order row even when the scan did not arrive. A missing scan at 09:00 does not mean the shipment had not been scanned.",
  "## Dựng lại dữ liệu có thể dùng tại mốc chốt\n\nRò rỉ thông tin xảy ra khi biến đầu vào chứa dữ liệu mà người ra quyết định chưa thể biết lúc dự báo. Để kiểm tra một biến, so với mốc chốt theo hai thời điểm: lúc sự kiện xảy ra và lúc hệ thống chấm điểm nhìn thấy giá trị lần đầu. Bản xuất mới nhất có thể giữ nguyên ngày sự kiện dù giá trị được sửa sau mốc chốt. Dùng bản chụp có thời điểm hoặc nhật ký phiên bản để dựng lại đúng dữ liệu từng có; ghi nhận dữ liệu thiếu thay vì điền giá trị cập nhật muộn.\n\n### Tách biến đầu vào khỏi kết quả cần dự báo\n\nSau khi dự báo, chờ hết thời hạn theo dõi mới xác định kết quả. Khi theo dõi đơn trong 14 ngày, đơn chưa hết thời hạn không được mặc định là giao đúng hạn hay không bị trả. Hãy ghi rõ chưa quan sát đủ. Kết quả về sau dùng để đánh giá dự báo, không được làm đầu vào cho quyết định trước đó.\n\n### Kiểm tra cả hai mốc thời gian\n\n| Trường xét lúc 09:00 | Mốc ghi nhận | Cách dùng |\n| --- | --- | --- |\n| Giá trị đơn | Đã nhập và thấy từ 08:50 | Biến đầu vào |\n| Lượt quét vận chuyển | Quét 08:55, dữ liệu tới hệ thống 09:20 | Chưa dùng được lúc chốt |\n| Đơn bị trả trong 14 ngày | Chỉ biết chắc khi đã theo dõi đủ | Kết quả để đánh giá |\n\nVẫn giữ dòng của đơn ngay cả khi lượt quét chưa về. Thiếu dữ liệu quét lúc 09:00 không đồng nghĩa với việc hàng chưa được quét.",
);

export const miningWorkflowCases = {
  "textbook-task-output-and-decision-v1": [
    methods,
    p("A Hanoi dispatch team has historical minutes per delivery and a separate yes/no late label. Today it needs a time estimate for each new delivery, while next month it wants to group unlabelled routes by volume and stop density. Choose the two task types and one evidence check for each.", "Nhóm điều phối ở Hà Nội có số phút giao thực tế và một nhãn giao trễ có/không. Hôm nay nhóm cần ước tính số phút cho từng chuyến mới; tháng sau muốn gom các tuyến chưa có nhãn theo sản lượng và mật độ điểm dừng. Chọn hai loại bài toán và nêu một cách kiểm tra cho mỗi loại."),
    p("Estimate minutes with numerical prediction and check errors in minutes against later completed deliveries. Group routes with clustering; check whether groups remain interpretable after appropriate scaling and on another period. A model predicting only the late label does not answer the time-estimate question.", "Dùng dự đoán số để ước tính số phút; đối chiếu sai số tính bằng phút trên các chuyến hoàn tất sau đó. Dùng phân cụm để gom tuyến; kiểm tra cụm còn dễ diễn giải sau khi đưa các biến về thang đo phù hợp và khi xét kỳ khác. Chỉ dự đoán có trễ hay không thì chưa trả lời được mất bao nhiêu phút."),
  ],
} as const;

export function miningWorkflowTask(lang: 0 | 1) {
  const [theory, question, answer] = miningWorkflowCases["textbook-task-output-and-decision-v1"];
  return [theory[lang], independentPractice([question, answer], lang)].join("\n\n");
}

export const miningCutoff = {
  definition,
  headings: p("## Worked examples and checks", "## Ví dụ và bài kiểm tra nhanh"),
  stockPrefix: p("454b74609f4ca3f9859a7637a7fc200bbd388bdafddeef9ab2ebded4f6e44934", "c097716b7f6e0eafe8ede2ac03a5dd68d4561f20c046107ad027ab54a2771517"),
  secondQuestions: p("An address is entered at 08:50, corrected at 09:10 and overwritten in the export. Which version can you use at 09:00? What should you do if the old value cannot be recovered?", "Địa chỉ được nhập lúc 08:50, sửa lúc 09:10 và bị ghi đè trong tệp xuất. Phiên bản nào dùng được lúc 09:00? Làm gì nếu không khôi phục được giá trị cũ?"),
  newQuestion: p("A January 22 checkout must be observed for 14 full days. An analyst opens the data on January 30 and sees no return. Should the analyst label the order as return-free when measuring precision?", "Đơn thanh toán ngày 22/1 cần theo dõi đủ 14 ngày. Ngày 30/1, người phân tích chưa thấy đơn bị trả. Khi đo precision, có thể gắn nhãn không trả hàng cho đơn này chưa?"),
  newAnswer: p("No. The outcome is not yet observed for the full 14 days. Keep it out of the mature-outcome evaluation and report it as still pending. Calling it a negative could change both the measured error counts and the reported precision.", "Chưa. Đơn chưa được theo dõi đủ 14 ngày. Tách khỏi tập đánh giá đã đủ thời hạn và báo rõ còn chờ kết quả. Nếu tự gắn nhãn âm thì cả số lỗi và precision báo cáo đều có thể thay đổi."),
};

export const miningTextWorksheet = {
  before: p("## Workshop steps", "## Các bước thực hành"),
  starter: p(
    "## Starter table\n\nCopy these rows into a sheet, then enter one token per column without changing word order. Add the seven count and phrase columns described below.\n\n| Message | Raw text |\n| --- | --- |\n| A | refund, not charge |\n| B | charge, not refund |\n| C | not charge again |",
    "## Bảng dữ liệu để bắt đầu\n\nChép các dòng dưới đây vào bảng tính, rồi đưa từng từ vào một cột theo đúng thứ tự. Thêm bảy cột đếm từ và đánh dấu cụm theo hướng dẫn sau.\n\n| Tin nhắn | Văn bản gốc |\n| --- | --- |\n| A | refund, not charge |\n| B | charge, not refund |\n| C | not charge again |",
  ),
  old: p("Both word-count rows are [1, 1, 1].", "Hai dòng đếm từ đều là [1, 1, 1]."),
  check: p(
    "The new note C has counts [1, 1, 0] in the requested word order and phrase flags [0, 1, 0, 0]. Compare A, B and C by the seven columns, not by a token appearing anywhere.\n\nBoth word-count rows for A and B are [1, 1, 1].",
    "Tin C có ba số đếm [1, 1, 0] theo thứ tự từ đã cho và bốn cờ cụm [0, 1, 0, 0]. So A, B và C theo đủ bảy cột, không chỉ xem một từ có xuất hiện đâu đó.\n\nHai dòng đếm từ của A và B đều là [1, 1, 1].",
  ),
};
