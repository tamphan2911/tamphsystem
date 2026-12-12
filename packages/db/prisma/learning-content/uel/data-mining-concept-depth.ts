import type { Text } from "./types";
import { independentPractice, readingSection } from "../reading-structure";

export type MiningConceptExpansion = {
  explanation: Text;
  example: Text;
  task: Text;
  answer: Text;
  replaceFoundation?: boolean;
  replaceDuplicateSection?: boolean;
};

export const miningConceptDepth: Readonly<
  Record<string, MiningConceptExpansion>
> = {
  "workflow-cutoff-concept": {
    explanation: [
      "Fix the timestamp when the prediction will be made, then ask whether each input's value was visible then. An event may occur before that timestamp but reach the reporting system afterward. Conversely, a later outcome may be valid as a label for judging the prediction, although it must not be an input. Use the original values known at the cutoff, not the latest corrected copy.",
      "Trước hết, xác định lúc cần dự báo. Sau đó xét từng đầu vào: tại lúc đó người dự báo đã thấy giá trị này chưa? Sự kiện có thể xảy ra trước mốc dự báo nhưng đến hệ thống báo cáo sau mốc. Kết quả phát sinh sau vẫn có thể dùng làm nhãn để đánh giá dự báo, nhưng không được dùng làm đầu vào. Hãy lấy giá trị đã biết tại thời điểm đó, không lấy bản đã sửa mới nhất.",
    ],
    example: [
      "At 09:00, a shop selects orders for a manual review. A payment starts at 08:50, but its verification arrives at 09:12. The order amount stored at 08:50 is usable; the verification is not. The actual return within 14 days is a separate outcome.",
      "Lúc 09:00, cửa hàng chọn đơn để kiểm tra thủ công. Khoản thanh toán bắt đầu lúc 08:50 nhưng xác nhận tới lúc 09:12. Dùng được giá trị đơn đã lưu lúc 08:50, chưa dùng được xác nhận thanh toán. Việc khách có trả hàng trong 14 ngày là kết quả để đối chiếu sau.",
    ],
    task: [
      "A warehouse label was first recorded at 08:57 as ready and changed to held at 09:05. Which value belongs in a reconstruction at 09:00? What if the only available export overwrote the old value?",
      "Lúc 08:57, kho ghi trạng thái sẵn sàng và đến 09:05 đổi thành tạm giữ. Khi dựng lại dữ liệu tại 09:00, dùng giá trị nào? Nếu tệp xuất duy nhất đã ghi đè giá trị cũ thì làm sao?",
    ],
    answer: [
      "Use ready if a dated record proves it was visible at the cutoff. With only the overwritten export, the earlier value is not verifiable; leave it out of the reconstructed inputs or obtain a version history.",
      "Dùng trạng thái sẵn sàng nếu có bản ghi theo thời gian chứng minh đã thấy trước mốc chốt. Nếu chỉ có bản xuất đã ghi đè thì không xác minh được giá trị cũ; hãy bỏ trường đó khỏi bản dựng lại hoặc tìm lịch sử thay đổi.",
    ],
  },
  "workflow-evidence-concept": {
    explanation: [
      "In discovery, it is acceptable to compare several groups or try several charts to see what might matter. The strongest of many differences can look impressive by chance. To verify it, state the population, outcome, comparison and decision rule before opening a new sample. Verification checks if the proposed pattern recurs; a claim that changing one factor causes the outcome needs a separate design.",
      "Khi khảo sát, có thể so nhiều nhóm hoặc thử nhiều biểu đồ để tìm dấu hiệu đáng chú ý. Chênh lệch nổi bật nhất trong nhiều phép so đôi khi chỉ do tình cờ. Muốn kiểm chứng, phải nêu trước phạm vi, kết quả cần đo, cách so và tiêu chí đánh giá rồi mới mở mẫu mới. Kiểm chứng giúp xem quy luật có lặp lại không; muốn kết luận một yếu tố gây ra kết quả thì cần thiết kế nghiên cứu riêng.",
    ],
    example: [
      "A February analysis finds that the evening shift has more dispatch errors after inspecting five shifts. For March, decide in advance to compare incorrect dispatches per 100 eligible orders for evening and daytime using the same inclusion rules.",
      "Sau khi xem năm ca trong tháng 2, nhóm phát hiện ca tối có nhiều lỗi xuất hàng hơn. Sang tháng 3, chốt trước phép so số lô xuất sai trên 100 đơn đủ điều kiện giữa ca tối và ca ngày, dùng cùng quy tắc đưa đơn vào mẫu.",
    ],
    task: [
      "In March, evening still has more raw errors but handles twice as many orders as daytime. Is that enough to verify February's proposed difference in error rates? What should be reported?",
      "Tháng 3, ca tối vẫn có nhiều lỗi hơn về số đếm nhưng xử lý gấp đôi số đơn ca ngày. Đã đủ để kiểm chứng chênh lệch tỷ lệ lỗi đề xuất từ tháng 2 chưa? Cần báo số nào?",
    ],
    answer: [
      "No. Give the error count and eligible order count for each shift, calculate both rates and compare them using the predeclared rule. Report a weak or reversed result too; do not replace it with a more favorable comparison.",
      "Chưa. Hãy báo cả số lỗi và số đơn đủ điều kiện của từng ca, tính hai tỷ lệ rồi đối chiếu theo quy tắc đã chốt. Nếu chênh lệch yếu hoặc đổi chiều cũng phải báo, không đổi sang phép so có lợi hơn.",
    ],
  },
  "preparation-types-concept": {
    explanation: [
      "A data type describes the operations that make sense, not the characters on screen. An identifier selects or joins rows; it should not be averaged. Store it as text when padding or case has meaning. For a numerical measurement, record its unit and legal range. For a timestamp, distinguish local time from a time zone and document whether it represents the business event or arrival in the source.",
      "Kiểu dữ liệu phải phù hợp với thao tác cần làm, không chỉ dựa vào ký tự hiển thị. Mã định danh dùng để tìm hoặc ghép dòng, không dùng để tính trung bình. Lưu dạng văn bản nếu số 0 đầu hoặc chữ hoa, chữ thường có ý nghĩa. Với số đo, ghi rõ đơn vị và phạm vi hợp lệ. Với mốc thời gian, ghi rõ múi giờ và phân biệt lúc nghiệp vụ xảy ra với lúc dữ liệu về hệ thống.",
    ],
    example: [
      "In branch A, keys 007 and 7 are distinct. Converting both to a number maps two raw keys to 7. A spreadsheet check that counts distinct raw values for each proposed new key will find the collision before a join.",
      "Ở chi nhánh A, mã 007 và 7 là hai mã khác nhau. Đổi sang số khiến chúng cùng thành 7. Trước khi ghép bảng, có thể dùng bảng tính để đếm số mã gốc khác nhau ứng với từng mã sau đổi và phát hiện trùng.",
    ],
    task: [
      "Two sources both use customer code 007, but one refers to an individual and one to a business. Which part of a combined key is missing if you join on code alone? How can you represent a verified link between records separately?",
      "Hai nguồn đều dùng mã khách 007, nhưng một bên là cá nhân, bên kia là doanh nghiệp. Nếu chỉ ghép theo mã thì khóa chung thiếu thành phần nào? Biểu diễn thế nào nếu đã xác minh hai hồ sơ có liên kết?",
    ],
    answer: [
      "Include the source or scope that makes the local key meaningful. Keep the raw identifiers and use a separate verified cross-reference between them; matching text is not evidence of identity.",
      "Thêm nguồn hoặc phạm vi mà trong đó mã có ý nghĩa. Giữ mã gốc và lập bảng liên kết riêng dựa trên xác minh; hai chuỗi giống nhau không chứng minh cùng đối tượng.",
    ],
  },
  "visualization-distribution-concept": {
    explanation: [
      "A histogram puts a continuous variable on a number line split into intervals. A bar chart puts named categories along the axis; spaces between categories have no numerical meaning. For equal-width intervals, raw counts can be compared by height. If widths differ, use density = fraction of observations divided by interval width, so the bar area rather than its height equals the fraction.",
      "Histogram chia trục số của một biến liên tục thành các khoảng. Biểu đồ cột theo nhóm đặt tên từng nhóm lên trục; khoảng cách giữa các nhóm không có ý nghĩa số học. Nếu các khoảng rộng bằng nhau, có thể so số quan sát bằng chiều cao. Khi độ rộng khác nhau, dùng mật độ bằng tỷ phần quan sát chia độ rộng để diện tích cột, chứ không phải chiều cao, bằng tỷ phần.",
    ],
    example: [
      "Of 20 parcels, eight take [0,10) minutes and 12 take [10,30). The densities are 0.4/10 = 0.04 and 0.6/20 = 0.03 per minute. The first bar is taller although the second contains more parcels. A parcel at exactly 10 belongs to the second interval.",
      "Trong 20 kiện, tám kiện mất [0,10) phút và 12 kiện mất [10,30) phút. Mật độ lần lượt là 0,4/10 = 0,04 và 0,6/20 = 0,03 trên mỗi phút. Cột đầu cao hơn dù cột sau chứa nhiều kiện hơn. Kiện đúng 10 phút thuộc khoảng thứ hai.",
    ],
    task: [
      "The second interval splits into [10,20) with nine parcels and [20,30) with three. Find the two new heights, then check that their combined area equals the original second bar's area.",
      "Chia khoảng thứ hai thành [10,20) có chín kiện và [20,30) có ba kiện. Tính hai chiều cao mới rồi kiểm tra tổng diện tích có bằng diện tích cột thứ hai ban đầu không.",
    ],
    answer: [
      "The heights are (9/20)/10 = 0.045 and (3/20)/10 = 0.015. Their areas are 0.45 and 0.15, totaling 0.60. Choosing different intervals reveals detail without changing the share in their union.",
      "Hai chiều cao là (9/20)/10 = 0,045 và (3/20)/10 = 0,015. Diện tích là 0,45 và 0,15, cộng lại 0,60. Đổi cách chia giúp thấy thêm chi tiết nhưng không đổi tỷ phần của cả vùng.",
    ],
  },
  "features-filters-concept": {
    explanation: [
      "A filter uses a rule about the columns rather than training a final model for every subset. Some filters use only the predictors, such as dropping a constant column. Others compare each predictor with the target; that is supervised selection and must stay inside each training split. Check whether the feature would exist at the decision date before measuring its association.",
      "Phương pháp lọc xét quy tắc trên các cột, không phải huấn luyện lại mô hình cuối cho từng nhóm cột. Một số bộ lọc chỉ dùng biến đầu vào, chẳng hạn bỏ cột có cùng giá trị ở mọi dòng. Số khác so từng biến với nhãn; đó là chọn biến có giám sát và phải làm riêng trong từng tập huấn luyện. Trước khi tính mức liên hệ, cần xem biến có sẵn lúc ra quyết định không.",
    ],
    example: [
      "In a returns model, a column equal to one for every training order has no ability to distinguish those orders. A refund approval flag might look highly informative even though it is set days after scoring; exclude that flag before ranking the candidates.",
      "Trong mô hình dự báo trả hàng, cột luôn bằng 1 ở mọi đơn huấn luyện không phân biệt được các đơn đó. Cờ duyệt hoàn tiền có thể rất sát với nhãn, nhưng chỉ xuất hiện vài ngày sau lúc chấm điểm; cần loại trước khi xếp hạng biến.",
    ],
    task: [
      "A region flag is rare, but a manager says that orders with both that flag and a large parcel may behave differently. Does the low variance rule settle whether the flag is useful? What is the next comparison?",
      "Cờ vùng ít xuất hiện, nhưng quản lý nghi rằng đơn vừa thuộc vùng này vừa có kiện lớn có thể khác các đơn khác. Phương sai nhỏ đã đủ kết luận cờ không hữu ích chưa? Tiếp theo nên so gì?",
    ],
    answer: [
      "No. A rare indicator and a combination of features can matter despite a weak single-column score. Compare a model that can use the combination with the baseline on the same validation cases and inspect that group's sample size.",
      "Chưa. Cờ hiếm và tổ hợp nhiều biến vẫn có thể hữu ích dù điểm xét riêng thấp. So mô hình sử dụng được tổ hợp với phương án gốc trên cùng tập xác thực và kiểm tra nhóm này có đủ quan sát không.",
    ],
  },
  "generalization-regularize-concept": {
    explanation: [
      "Regularization makes highly flexible fits harder to choose. For regression it can penalize large coefficients; for a tree it can require more observations before making a split. Looser rules can follow real local patterns but also chance noise. Tighter rules can stabilize predictions but can miss a real subgroup. Compare candidate settings on the same split and with the same scoring rule.",
      "Điều chuẩn hạn chế mô hình quá linh hoạt. Trong hồi quy, có thể phạt hệ số lớn; với cây, có thể yêu cầu đủ quan sát mới được chia nhánh. Quy tắc lỏng dễ bắt được khác biệt thật trong nhóm nhỏ nhưng cũng dễ chạy theo nhiễu. Quy tắc chặt cho dự báo ổn định hơn nhưng có thể bỏ sót nhóm đặc biệt. Hãy so các mức trên cùng cách chia dữ liệu và cùng thước đo.",
    ],
    example: [
      "A very deep tree has training error 1 and validation error 12. A shallower tree has 4 and 8 on the same splits. The shallower tree gives up some fit to the training rows but is more accurate on that validation sample. This does not prove a still smaller tree would be better.",
      "Cây rất sâu có sai số huấn luyện 1 và xác thực 12. Cây nông hơn cho 4 và 8 trên cùng hai tập. Cây nông bám dữ liệu huấn luyện kém hơn nhưng dự báo tốt hơn trên mẫu xác thực đó. Chưa thể suy ra cây nhỏ hơn nữa sẽ tốt hơn.",
    ],
    task: [
      "A very shallow tree gives training error 9 and validation error 11. Which of the three settings is best on these validation results? What else would you check before choosing a rule for a small customer group?",
      "Một cây rất nông cho sai số huấn luyện 9 và xác thực 11. Trong ba mức, mức nào tốt nhất theo kết quả xác thực? Trước khi chọn quy tắc cho nhóm khách nhỏ, cần kiểm tra gì thêm?",
    ],
    answer: [
      "The middle setting wins with validation error eight. Check how many validation cases are in the small group and compare its specific mistakes across settings. Reserve a different sample to assess the chosen tree.",
      "Mức giữa tốt nhất vì sai số xác thực bằng 8. Hãy xem nhóm nhỏ có bao nhiêu ca xác thực và so loại lỗi trong nhóm giữa các phương án. Giữ một mẫu khác để đánh giá cây đã chốt.",
    ],
  },
  "evaluation-matrix-concept": {
    explanation: [
      "Choose the positive label before reading the table. True positives are correct alerts; false positives are alerts on cases without the outcome; false negatives are outcomes the rule missed; true negatives are correct non-alerts. Precision asks how many alerts are correct, so its denominator is everyone flagged. Recall asks how many actual positives were found, so its denominator is all cases with the outcome.",
      "Chọn trước nhãn dương. Dương đúng là cảnh báo đúng ca có kết quả cần tìm. Dương sai là cảnh báo nhầm ca không có kết quả đó. Âm sai là ca có kết quả nhưng bị bỏ sót. Âm đúng là ca không có kết quả và không bị cảnh báo. Precision hỏi trong số cảnh báo có bao nhiêu đúng; recall hỏi trong số ca dương thực tế tìm được bao nhiêu.",
    ],
    example: [
      "A rule flags six orders: four are actual returns and two are not. Three other returns were missed. Precision is 4/6; recall is 4/7. Changing the reviewing capacity can make the two measures move in different directions.",
      "Quy tắc báo sáu đơn: bốn đơn thật sự bị trả, hai đơn không bị trả. Còn ba đơn trả hàng bị bỏ sót. Precision là 4/6; recall là 4/7. Đổi năng lực rà soát có thể làm hai tỷ lệ thay đổi theo hướng khác nhau.",
    ],
    task: [
      "A stricter rule on the same orders flags only three, all actual returns. Recompute both rates. If it flagged none, which rate would be undefined and which would be zero?",
      "Quy tắc chặt hơn trên cùng số đơn chỉ báo ba đơn, cả ba đều bị trả. Tính lại hai tỷ lệ. Nếu không báo đơn nào, tỷ lệ nào không xác định và tỷ lệ nào bằng 0?",
    ],
    answer: [
      "Precision rises to 3/3 while recall falls to 3/7. With no alerts, precision has a zero denominator and is undefined; recall is 0/7, since seven actual returns remain.",
      "Precision tăng lên 3/3, còn recall giảm xuống 3/7. Nếu không cảnh báo, mẫu số precision bằng 0 nên không xác định; recall bằng 0/7 vì vẫn có bảy đơn trả hàng.",
    ],
  },
  "web-event-concept": {
    explanation: [
      "An event is an occurrence such as opening a checkout screen or submitting payment. A visit can contain several events. A visitor can make several visits, and a visit identifier need not identify a person. Define the unit and the time window before counting. First identify duplicate records of one event, then group the verified events as needed for the chosen measure.",
      "Sự kiện là một lần xảy ra, chẳng hạn mở màn hình thanh toán hoặc gửi yêu cầu trả tiền. Một lượt truy cập có thể có nhiều sự kiện; một khách có thể truy cập nhiều lượt, và mã lượt không nhất thiết nhận diện một người. Xác định đơn vị và khoảng thời gian trước khi đếm. Trước hết xử lý các bản ghi trùng của cùng một sự kiện rồi mới gom theo chỉ tiêu cần tính.",
    ],
    example: [
      "One visit produces a checkout view and a completion, but the completion arrives twice with the same event ID and payload. There are two distinct events, one completion and one completed visit. None of those numbers states how many people used the device.",
      "Một lượt truy cập mở trang thanh toán rồi hoàn tất; bản ghi hoàn tất được gửi hai lần với cùng mã và nội dung. Có hai sự kiện khác nhau, một lần hoàn tất và một lượt truy cập hoàn tất. Không số nào cho biết có bao nhiêu người dùng thiết bị.",
    ],
    task: [
      "A later visit records two checkout clicks in the same displayed second with different verified event IDs. Should you deduplicate them solely because the timestamp matches? For a visit-level completion rate, how many times can the visit enter the denominator?",
      "Lượt sau có hai lần bấm thanh toán cùng giây hiển thị nhưng mang mã sự kiện khác nhau đã xác minh. Có loại một dòng chỉ vì trùng giờ không? Nếu tính tỷ lệ hoàn tất theo lượt, lượt này vào mẫu số mấy lần?",
    ],
    answer: [
      "Do not deduplicate on the coarse clock alone. If both are verified distinct events, retain both. Count the eligible visit once in a visit-level denominator.",
      "Không loại trùng chỉ dựa vào thời gian đã làm tròn. Nếu xác minh là hai sự kiện riêng, giữ cả hai. Lượt đủ điều kiện chỉ vào mẫu số theo lượt một lần.",
    ],
  },
  "text-tokens-concept": {
    explanation: [
      "A token is the unit you count, and tokenization defines where those units begin and end. A unigram records one token; a bigram records two adjacent tokens in order. Lowercasing can combine variants that mean the same thing in a task. Removing all negation or accents can instead merge phrases that tell the reader different things, especially in Vietnamese.",
      "Token là đơn vị đem đi đếm; cách tách token quyết định đơn vị bắt đầu và kết thúc ở đâu. Unigram ghi một token, bigram ghi hai token liền nhau theo thứ tự. Đổi về chữ thường có thể gộp các biến thể cùng nghĩa trong bài. Nhưng xóa hết từ phủ định hoặc dấu tiếng Việt có thể gộp những cụm mang nghĩa khác nhau.",
    ],
    example: [
      "The notes 'not late today' and 'late not today' use the same single-word counts. Their adjacent pairs are different, so the two representations do not lose the same information. In Vietnamese, splitting 'hoàn tiền' at the space treats its two syllables as separate tokens rather than preserving the expression as a unit.",
      "Hai ghi chú 'not late today' và 'late not today' có số đếm từng từ giống nhau nhưng cặp từ liền nhau khác nhau, nên hai cách biểu diễn làm mất thông tin khác nhau. Trong tiếng Việt, tách 'hoàn tiền' theo dấu cách biến hai tiếng thành hai token thay vì giữ cả cụm làm một đơn vị.",
    ],
    task: [
      "On paper, list adjacent whitespace-token pairs from 'không hoàn tiền' and 'đã hoàn tiền'. Which pair is shared and which could help distinguish the notes? Does that alone prove a classifier is reliable?",
      "Dùng giấy liệt kê các cặp token liền nhau sau khi tách theo dấu cách cho 'không hoàn tiền' và 'đã hoàn tiền'. Cặp nào giống nhau, cặp nào có thể giúp phân biệt? Chỉ vậy đã chứng minh bộ phân lớp đáng tin chưa?",
    ],
    answer: [
      "Both have 'hoàn tiền'. The other pairs are 'không hoàn' and 'đã hoàn'. This explains how a feature can preserve nearby words, but reliability needs independent labeled notes, including new wording.",
      "Cả hai đều có 'hoàn tiền'. Hai cặp còn lại là 'không hoàn' và 'đã hoàn'. Ví dụ cho thấy đặc trưng giữ được từ lân cận, nhưng muốn biết có đáng tin phải thử trên ghi chú khác đã gán nhãn, kể cả cách diễn đạt mới.",
    ],
  },
  "similarity-neighborhood-concept": {
    explanation: [
      "Choose the distance, feature scaling and k on data from the relevant users before trusting a new segment. In a classification vote, ties require a defined rule, such as preferring the class of the closest voter. A separate check on the nearest distance can flag predictions unsupported by nearby training records even if all votes agree.",
      "Chọn cách đo khoảng cách, thang đo biến và k trên dữ liệu phù hợp với nhóm sẽ sử dụng mô hình. Khi phân lớp mà số phiếu bằng nhau, cần có quy tắc rõ ràng, chẳng hạn ưu tiên nhãn của láng giềng gần nhất trong các nhãn hòa. Có thể kiểm tra riêng khoảng cách gần nhất để đánh dấu dự báo thiếu bản ghi tham chiếu gần, kể cả khi mọi phiếu đều giống nhau.",
    ],
    example: [
      "For k = 3, two labeled reference accounts vote A and one votes B, so the predicted label is A. If the nearest account is already much farther away than the distances seen on validation accounts, the two-to-one vote does not supply strong local evidence.",
      "Với k = 3, hai tài khoản tham chiếu bỏ phiếu cho A, một tài khoản cho B, nên dự báo là A. Nếu tài khoản gần nhất vẫn xa hơn nhiều so với các khoảng cách thấy trong tập xác thực, hai phiếu thắng một chưa phải bằng chứng mạnh.",
    ],
    task: [
      "Two validation merchants both get four votes for A out of five. For the first, the nearest reference distance is 0.3; for the second it is 7.0. An already validated rule flags cases above two units. What should be reported for each?",
      "Hai người bán trong tập xác thực đều nhận bốn phiếu A trên năm. Khoảng cách đến bản ghi gần nhất là 0,3 cho người thứ nhất và 7,0 cho người thứ hai. Quy tắc đã kiểm chứng đánh dấu trường hợp xa hơn hai đơn vị. Báo thế nào cho từng người?",
    ],
    answer: [
      "Both receive the predicted label A. Flag the second prediction for review because the nearest reference is beyond the distance limit. Neither four-out-of-five vote is, by itself, a calibrated 80% probability.",
      "Cả hai đều được dự báo nhãn A. Đánh dấu dự báo thứ hai để rà soát vì bản ghi gần nhất vẫn vượt ngưỡng khoảng cách. Bốn phiếu trên năm tự nó không phải xác suất 80% đã hiệu chuẩn.",
    ],
  },
};

export function deepenMiningConcept(
  body: string,
  expansion: MiningConceptExpansion,
  lang: 0 | 1,
) {
  const practice = [
    readingSection(
      ["Worked comparison", "Ví dụ đối chiếu"],
      expansion.example[lang],
      lang,
    ),
    independentPractice([expansion.task, expansion.answer], lang),
  ];
  if (expansion.replaceDuplicateSection) {
    const repeat = body.lastIndexOf(
      lang ? "\n\n## Khái niệm\n\n" : "\n\n## Concept\n\n",
    );
    if (repeat >= 0) body = body.slice(0, repeat);
    return [
      body,
      readingSection(
        ["What to compare", "Cần đối chiếu điều gì?"],
        expansion.explanation[lang],
        lang,
      ),
      ...practice,
    ].join("\n\n");
  }
  if (expansion.replaceFoundation) {
    const reading = body.search(/\n\n## (Related reading|Đọc thêm)/);
    return [
      readingSection(
        ["Concept and method", "Khái niệm và cách làm"],
        expansion.explanation[lang],
        lang,
      ),
      ...(reading < 0 ? [] : [body.slice(reading).trim()]),
      ...practice,
    ].join("\n\n");
  }
  const nextSection = body.indexOf("\n\n## ");
  if (nextSection < 0)
    throw Error("Expected a multi-section Data Mining concept");
  let concept = body.slice(0, nextSection);
  let rest = body.slice(nextSection);
  if (
    body.startsWith("## Definition and scope") ||
    body.startsWith("## Khái niệm và phạm vi")
  ) {
    rest = rest.replace(
      lang
        ? /\n\n## Cơ chế\n\n[\s\S]*?(?=\n\n## )/
        : /\n\n## How it works\n\n[\s\S]*?(?=\n\n## )/,
      "",
    );
    if (lang)
      rest = rest.replace(
        "Xem phân phối khoảng cách theo phân khúc, so vài k trên hồ sơ phân khúc mới chưa dùng để khớp.",
        "Xem khoảng cách đến các láng giềng phân bố ra sao ở từng nhóm. So một vài giá trị k trên hồ sơ của nhóm mới chưa dùng để huấn luyện.",
      );
  }
  concept += "\n\n" + expansion.explanation[lang];
  return [concept + rest, ...practice].join("\n\n");
}
