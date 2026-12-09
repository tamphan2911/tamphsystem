import type { MiningTeachingCase } from "./data-mining-teaching";
import type { Text } from "./types";

const p = (en: string, vi: string): Text => [en, vi];

export const miningTeachingModels: readonly MiningTeachingCase[] = [
  {
    key: "similarity-partition",
    title: p(
      "Build and check two delivery clusters by hand in a spreadsheet",
      "Lập và kiểm tra hai cụm giao hàng trên bảng tính",
    ),
    question: p(
      "A warehouse needs regions to discuss with its operations team. Each row is one area with weekly order and return counts. For this toy example only, take equal numerical scales on both axes and use k=2. A cluster is a group made under those choices, not a known customer segment or a default business recommendation.",
      "Kho cần chia các khu vực thành nhóm để thảo luận cách vận hành. Mỗi dòng là một khu vực với số đơn và số lượt trả trong một tuần. Riêng ví dụ nhỏ này, dùng cùng thang số cho hai trục và chọn k=2. Cụm là nhóm được tạo theo các lựa chọn đó, chưa phải phân khúc khách hàng có sẵn hay khuyến nghị kinh doanh.",
    ),
    explain: p(
      "K-means alternates between assigning points to the closest center and updating each center to the mean of its assigned points. Squared distance ranks centers in the same order as Euclidean distance and simplifies the spreadsheet. Starting centers and the relative weight of the two features can change the groups; don't use area IDs as numbers.",
      "K-means lặp hai bước: đưa mỗi điểm vào tâm gần nhất rồi lấy trung bình các điểm trong từng nhóm để cập nhật tâm. Khoảng cách bình phương xếp thứ tự các tâm giống khoảng cách Euclid và dễ tính trên bảng tính hơn. Tâm ban đầu và trọng số tương đối của hai biến có thể làm đổi nhóm. Không dùng mã khu vực làm đại lượng số.",
    ),
    files: [
      [
        "delivery-segments.csv",
        p(
          "Area workload counts (CSV)",
          "Số đơn và số lượt trả theo khu vực (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Choose starting centers (1,1) and (9,8), and store them in H2:I3. In D2 enter =(B2-$H$2)^2+(C2-$I$2)^2; in E2 use H3 and I3 with absolute references. Assign with =IF(D2<=E2,1,2), so ties go to group 1. Fill through row 7. The initial memberships are D1–D3 and D4–D6.",
        "Chọn hai tâm ban đầu (1,1) và (9,8), đặt vào H2:I3. Ở D2 nhập =(B2-$H$2)^2+(C2-$I$2)^2; ở E2 dùng H3 và I3 với tham chiếu tuyệt đối. Dùng =IF(D2<=E2,1,2) để phân cụm, nếu bằng nhau chọn cụm 1. Sao chép đến hàng 7. Lượt đầu, D1–D3 thuộc cụm 1 và D4–D6 thuộc cụm 2.",
      ),
      p(
        "Calculate means of B and C within each assigned group using a pivot or AVERAGEIF. Put the new means in a separate pair of center rows, then repeat the distance and assignment columns against those cells. Keep the first-round columns to show which rows moved. The membership does not change. Plot counts on an XY chart, with group membership shown by marker shape.",
        "Dùng bảng tổng hợp hoặc AVERAGEIF lấy trung bình B và C trong mỗi nhóm. Ghi tâm mới ở hai hàng riêng rồi tính lại khoảng cách và nhóm dựa vào các ô mới. Giữ các cột của lượt đầu để đối chiếu điểm có đổi nhóm không. Ở lượt này không điểm nào đổi nhóm. Vẽ biểu đồ XY, dùng hình dạng dấu chấm để phân biệt hai cụm.",
      ),
    ],
    result: p(
      "Updated centers are (2, 4/3) and (26/3, 25/3). Keep the center values unrounded in calculations. The groups differ mainly in the size of weekly counts. A high-volume group is not necessarily a high return-rate group: order count was used as an input, not as a denominator in the feature set.",
      "Tâm mới là (2; 4/3) và (26/3; 25/3). Khi tính tiếp, giữ giá trị chưa làm tròn. Hai cụm chủ yếu khác nhau về quy mô số đơn và lượt trả hằng tuần. Cụm nhiều đơn chưa chắc có tỷ lệ trả hàng cao. Trong bài này, số đơn là một biến đầu vào chứ không phải mẫu số của biến tỷ lệ.",
    ),
    limitation: p(
      "Grouping on return rates answers another question and is noisy for small denominators. Check operational labels and try another scaling or initialization before recommending boundaries. A new area should be assigned to the frozen centers unless the team is intentionally refitting the model.",
      "Nếu phân nhóm theo tỷ lệ trả hàng thì đang trả lời câu hỏi khác; tỷ lệ cũng dễ dao động khi chỉ có vài đơn. Kiểm tra ý nghĩa vận hành, thử đổi thang hoặc tâm ban đầu trước khi đề xuất ranh giới. Với khu vực mới, dùng tâm đã chốt trừ khi nhóm chủ động huấn luyện lại.",
    ),
    practiceTitle: p(
      "Assign a new area without refitting the clusters",
      "Xếp khu vực mới vào cụm mà không tính lại tâm",
    ),
    practice: p(
      "On a separate row, score a new area with five orders and five returns against the updated centers. Submit both squared distances and plot the new point. Then list which quantities you would need to decide whether the area has a genuinely higher return rate than others.",
      "Ở một dòng riêng, xếp khu vực mới có năm đơn và năm lượt trả bằng hai tâm cập nhật. Nộp hai khoảng cách bình phương và đánh dấu điểm mới trên hình. Sau đó nêu số liệu cần thêm để biết nơi này có thực sự có tỷ lệ trả hàng cao hơn các nơi khác hay không.",
    ),
    answer: p(
      "The distances are about 22.44 and 24.56, so choose group 1 without changing either center. Report the number of orders behind each rate, check more weeks and confirm common definitions before comparing. Five orders are too few for a stable percentage.",
      "Hai khoảng cách xấp xỉ 22,44 và 24,56, nên chọn cụm 1, giữ nguyên hai tâm. Trước khi so tỷ lệ, ghi rõ số đơn làm mẫu số, kiểm tra thêm nhiều tuần và xác nhận cùng định nghĩa đơn trả. Năm đơn quá ít để có tỷ lệ ổn định.",
    ),
  },
  {
    key: "web-coverage",
    title: p(
      "Separate a checkout rate from export coverage",
      "Tách tỷ lệ hoàn tất thanh toán khỏi độ bao phủ của tệp xuất",
    ),
    question: p(
      "A consented teaching dataset lists all eligible checkout sessions in a one-week cohort. Completion means checkout finished within seven days of entry. The web export covers all eligible web sessions, but a connector outage left four eligible app sessions without outcome records. The observation window is closed. Missing records are not confirmed failures.",
      "Bộ dữ liệu minh họa đã được phép sử dụng liệt kê mọi phiên đủ điều kiện trong một tuần. Hoàn tất nghĩa là thanh toán xong trong bảy ngày từ lúc vào phiên. Tệp web có đủ kết quả, còn lỗi kết nối làm bốn phiên ứng dụng không có bản ghi kết quả. Thời gian theo dõi đã kết thúc. Không có bản ghi không đồng nghĩa thanh toán thất bại.",
    ),
    explain: p(
      "Publish a coverage denominator from the eligibility register and a separate outcome denominator from observed sessions. Coverage is observed divided by eligible. The observed completion rate divides known completions by observed sessions. If the missing sessions might behave differently, an assumption-free range is all missing failed versus all missing completed.",
      "Dùng danh sách đủ điều kiện làm mẫu số độ bao phủ; dùng số phiên có kết quả làm mẫu số tỷ lệ quan sát. Độ bao phủ bằng số có kết quả chia số đủ điều kiện. Tỷ lệ hoàn tất quan sát bằng số hoàn tất đã biết chia số có kết quả. Nếu các phiên thiếu có thể khác các phiên còn lại, tính khoảng từ trường hợp tất cả phiên thiếu không hoàn tất đến trường hợp tất cả đều hoàn tất.",
    ),
    files: [
      [
        "checkout-coverage.csv",
        p(
          "Eligibility and observed outcome register (CSV)",
          "Danh sách đủ điều kiện và kết quả quan sát (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Keep the outcome column blank where export_available is no. Group by channel in a pivot: count session_id for eligibility, count numeric outcome cells for observed outcomes, and sum outcomes for known completions. Or use COUNTIFS on channel and export_available for observed rows and on channel and outcome=1 for completions. Cross-check that the export flag and outcome availability agree on every row.",
        "Giữ ô kết quả trống khi export_available là no. Tạo bảng tổng hợp theo kênh: đếm mã phiên để biết số đủ điều kiện, đếm ô số ở cột kết quả để biết số phiên có dữ liệu, cộng nhãn để lấy số hoàn tất đã biết. Hoặc dùng COUNTIFS với kênh và cờ có bản ghi để đếm số quan sát, rồi với kênh và kết quả=1 để đếm hoàn tất. Đối chiếu cờ có bản ghi với ô kết quả trên từng dòng.",
      ),
      p(
        "Add columns for coverage, observed rate, minimum possible rate and maximum possible rate. Compute missing as eligible minus observed. The bounds are completed/eligible and (completed+missing)/eligible. Draw a chart or table with counts beside the rates so the two observed 50% results cannot be confused with equal coverage.",
        "Thêm cột độ bao phủ, tỷ lệ quan sát, tỷ lệ nhỏ nhất và lớn nhất có thể. Tính số thiếu bằng số đủ điều kiện trừ số có kết quả. Hai đầu khoảng là hoàn tất/đủ điều kiện và (hoàn tất+thiếu)/đủ điều kiện. Đặt số phiên bên cạnh tỷ lệ trong bảng hoặc biểu đồ để không nhầm hai mức quan sát 50% với độ bao phủ bằng nhau.",
      ),
    ],
    result: p(
      "Web: eligible 6, observed 6, known completions 3. Coverage is 100% and the rate is 50%. App: eligible 6, observed 2, known completions 1. Coverage is 1/3; the observed rate is 1/2, but the possible full-cohort rate is 1/6 to 5/6. Missing outcomes prevent a defensible ranking of the two channels.",
      "Web có 6 phiên đủ điều kiện, đủ 6 kết quả, 3 phiên hoàn tất. Độ bao phủ 100%, tỷ lệ 50%. Ứng dụng có 6 phiên đủ điều kiện, biết kết quả của 2, trong đó 1 hoàn tất. Độ bao phủ 1/3; tỷ lệ quan sát là 1/2, nhưng tỷ lệ của cả nhóm có thể từ 1/6 đến 5/6. Chưa thể xếp hạng hai kênh khi còn thiếu nhiều kết quả.",
    ),
    limitation: p(
      "These bounds handle missing outcomes among known eligible sessions. They do not fix missing entries in the eligibility register itself. Keep source period, join keys, what was collected with consent, and limitations in the report.",
      "Khoảng này chỉ xử lý việc thiếu kết quả trên các phiên đã biết đủ điều kiện. Nó không sửa được việc chính danh sách đủ điều kiện cũng bỏ sót phiên. Trong báo cáo, ghi rõ kỳ lấy dữ liệu, khóa ghép, dữ liệu nào được phép thu thập và các giới hạn.",
    ),
    practiceTitle: p(
      "Update the coverage bounds after partial recovery",
      "Cập nhật khoảng tỷ lệ sau khi khôi phục một phần dữ liệu",
    ),
    practice: p(
      "Two app outcomes are recovered: A03 completed and A04 did not. Leave A05 and A06 blank. Refresh your pivot and submit the new app coverage, observed rate and bounds. Write one sentence describing whether the channel ranking became conclusive.",
      "Khôi phục được hai phiên ứng dụng: A03 hoàn tất và A04 không hoàn tất. Giữ trống A05, A06. Cập nhật bảng rồi nộp độ bao phủ, tỷ lệ quan sát và khoảng của ứng dụng. Viết một câu cho biết bây giờ đã xếp hạng được hai kênh chưa.",
    ),
    answer: p(
      "App coverage becomes 4/6; observed completion is 2/4. The bounds become 2/6 to 4/6. They are narrower but still include 50%, so app may still lie below, equal to, or above web.",
      "Độ bao phủ ứng dụng tăng lên 4/6; tỷ lệ hoàn tất quan sát là 2/4. Khoảng thu hẹp còn 2/6 đến 4/6 nhưng vẫn chứa 50%, nên ứng dụng có thể thấp hơn, bằng hoặc cao hơn web.",
    ),
  },
  {
    key: "text-weights",
    title: p(
      "Build TF–IDF from a fixed set of support tickets",
      "Tự lập trọng số TF–IDF từ một tập phiếu hỗ trợ cố định",
    ),
    question: p(
      "A support team wants terms that help distinguish a new ticket. Training rows T01–T04 contain lowercased, space-separated tokens. Q01 and Q02 are new tickets. One row is one document, and a repeated term counts multiple times inside that row. Use the strings exactly as provided and learn the vocabulary only from training rows.",
      "Nhóm hỗ trợ muốn tìm từ giúp phân biệt phiếu mới. Bốn dòng huấn luyện T01–T04 đã viết thường và tách từ bằng khoảng trắng. Q01 và Q02 là phiếu mới. Mỗi dòng là một tài liệu; từ lặp được tính nhiều lần trong dòng đó. Dùng nguyên chuỗi đã cho và chỉ lập danh sách từ từ bốn dòng huấn luyện.",
    ),
    explain: p(
      "Term frequency (TF) here is a token count within one document. Document frequency (DF) instead counts documents with at least one occurrence. Use IDF=LN(N/DF), where N is the number of training documents, and multiply by TF. This version has no smoothing or document-length normalization. It gives zero weight to a word in all four training documents.",
      "TF ở đây là số lần một từ xuất hiện trong một tài liệu. DF đếm số tài liệu có từ đó ít nhất một lần. Dùng IDF=LN(N/DF), với N là số tài liệu huấn luyện, rồi nhân với TF. Bài này không làm trơn và không chuẩn hóa theo độ dài tài liệu. Từ có mặt trong cả bốn tài liệu huấn luyện nhận trọng số bằng 0.",
    ),
    files: [
      [
        "ticket-tokens.csv",
        p(
          "Training tickets and two queries (CSV)",
          "Phiếu huấn luyện và hai phiếu mới (CSV)",
        ),
      ],
    ],
    steps: [
      p(
        "Add four column headings: late, refund, password, help. For this space-separated dataset, split the tokens into cells on a second sheet or enter them as a rectangular block J2:M7. Use COUNTIF($J2:$M2,D$1) in D2 and copy across and down. This matches whole tokens and avoids falsely counting a term inside a longer word.",
        "Tạo bốn tiêu đề: late, refund, password, help. Với bộ này, tách theo khoảng trắng ở một trang khác hoặc nhập từng từ vào vùng J2:M7. Ở D2 nhập COUNTIF($J2:$M2,D$1) rồi sao chép ngang và xuống. Cách này đếm đúng từng từ, không đếm nhầm một đoạn trùng bên trong từ dài hơn.",
      ),
      p(
        "In a summary row calculate each DF using COUNTIF on only the first four document counts in its column, with the condition >0. The DFs are 2, 2, 1, 4. N=4. The corresponding IDFs are about 0.693, 0.693, 1.386, and 0. Store them in another row, then multiply Q01's counts by those same fixed IDFs. Round only for display.",
        "Ở hàng tổng hợp, dùng COUNTIF với điều kiện >0 trên bốn dòng huấn luyện của từng cột để tính DF. Các DF là 2, 2, 1, 4; N=4. IDF tương ứng khoảng 0,693; 0,693; 1,386; 0. Ghi vào hàng riêng rồi lấy số lần xuất hiện trong Q01 nhân với đúng các IDF đã chốt. Chỉ làm tròn khi hiển thị.",
      ),
    ],
    result: p(
      "Q01 has TF counts (0,2,1,1) and weights (0, 1.386, 1.386, 0). One occurrence of password ties two of refund because it was rarer in training. The two occurrences of late in T01 add two to its TF in T01 but only one to the DF count across training documents.",
      "Q01 có TF (0; 2; 1; 1) và trọng số (0; 1,386; 1,386; 0). Một lần password ngang hai lần refund vì password hiếm hơn trong tập huấn luyện. Từ late xuất hiện hai lần trong T01, nên TF ở T01 là hai, nhưng T01 chỉ đóng góp một tài liệu vào DF của late.",
    ),
    limitation: p(
      "A high weight is not a class label or importance proven by outcomes. Different tokenization, smoothing, or length normalization produces different weights. This vocabulary ignores new terms: do not divide by zero for a term with no training documents or fit a new vocabulary using the evaluation rows.",
      "Trọng số cao không phải nhãn dự báo và chưa chứng minh từ quan trọng với kết quả. Đổi cách tách từ, làm trơn hoặc chuẩn hóa độ dài sẽ làm trọng số thay đổi. Danh sách từ này bỏ qua từ mới. Không chia cho 0 khi chưa có tài liệu huấn luyện chứa từ đó, và không học lại danh sách từ từ tập đánh giá.",
    ),
    practiceTitle: p(
      "Score a new ticket without learning from the query",
      "Tính trọng số phiếu mới mà không dùng phiếu đó để huấn luyện",
    ),
    practice: p(
      "Apply the same training vocabulary and IDFs to Q02. Submit the counts and weights, then compare with a raw frequency ranking. Explain what happens to chargeback and what extra check is needed if many later tickets contain it.",
      "Dùng nguyên danh sách từ và IDF huấn luyện cho Q02. Nộp số đếm và trọng số rồi so với xếp hạng chỉ theo số lần xuất hiện. Giải thích cách xử lý chargeback và cần kiểm tra thêm gì nếu về sau có nhiều phiếu dùng từ này.",
    ),
    answer: p(
      "Q02 weights are (1.386, 0, 0, 0). Raw counts would still show help once, but its IDF is zero. Chargeback has no column in the fixed vocabulary. Monitor out-of-vocabulary rates; if refitting is justified, learn on a revised training period and evaluate on a fresh holdout.",
      "Trọng số Q02 là (1,386; 0; 0; 0). Số đếm gốc vẫn có một lần help, nhưng IDF của nó bằng 0. Chargeback không có cột trong danh sách từ cố định. Theo dõi tỷ lệ từ ngoài danh sách. Nếu cần huấn luyện lại thì dùng kỳ huấn luyện mới và giữ riêng một tập kiểm tra mới.",
    ),
  },
];
