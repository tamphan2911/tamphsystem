import { t, type Pair } from "../revision/types";

type Reading = readonly [title: Pair, first: Pair, second: Pair];
export const lateTheory: Record<string, Reading> = {
  "evaluation-matrix": [
    t(
      "Read two conditional questions from one table",
      "Đọc hai câu hỏi có điều kiện từ cùng một bảng",
    ),
    t(
      "A classification report starts with an evaluation population and a declared positive event. Read the decision row to answer “of the cases sent to the team, how many really needed attention?” Read the observed-positive column to answer “of all cases that needed attention, how many did we find?” The numerator can be the same, but changing the conditioning population changes the question. Compare accuracy with a majority baseline when positives are rare; a rule that never alerts can score highly while detecting nothing.",
      "Báo cáo phân lớp bắt đầu từ tập đánh giá và sự kiện được quy ước là dương. Đọc hàng quyết định để trả lời «trong ca đã chuyển cho nhóm xử lý, bao nhiêu ca thực sự cần xem?». Đọc cột thực tế dương để trả lời «trong toàn bộ ca cần xem, phát hiện được bao nhiêu?». Tử số có thể giống nhưng đối tượng được xét khác nên câu hỏi khác. Khi lớp dương hiếm, so accuracy với quy tắc luôn chọn lớp đa số; quy tắc không bao giờ cảnh báo có thể đạt điểm cao dù không tìm được ca nào.",
    ),
    t(
      "In an audit, show the two margins and reconciliation before reporting a rate. If there are zero alerts, precision has no denominator; it is not evidence of perfect or poor precision. If there are no observed positives, recall cannot be measured on that cohort. Prefer stating the missing comparison explicitly to filling a convenient zero.",
      "Khi kiểm tra, trình bày hai tổng biên và đối chiếu tổng trước khi báo tỷ lệ. Không có cảnh báo thì precision không có mẫu số, không phải bằng chứng tốt hay xấu. Không có ca dương quan sát được thì không đo được recall trên nhóm đó. Nêu rõ thước đo chưa tính được thay vì tự điền 0.",
    ),
  ],
  "evaluation-threshold": [
    t(
      "Read the capacity boundary before looking for the lowest cost",
      "Đọc giới hạn xử lý trước khi tìm chi phí thấp nhất",
    ),
    t(
      "Compute review load from all alerts, not only false alerts. On a fixed set of scores, lowering an inclusive cutoff can only add alerts; those additions may include both true and false positives. A cost-minimizing rule is chosen among feasible policies. In a planning sheet, calculate reviews and cost in separate columns so that a cutoff violating the review limit cannot win because its error cost looks low.",
      "Tính tải từ tất cả cảnh báo, không chỉ cảnh báo nhầm. Với cùng bộ điểm và quy tắc tính cả điểm bằng ngưỡng, hạ ngưỡng chỉ có thể thêm cảnh báo; phần thêm có cả ca đúng và nhầm. Chỉ tìm chi phí nhỏ nhất trong các phương án khả thi. Trên bảng tính, tách cột tải và cột chi phí để ngưỡng vượt tải không thắng chỉ nhờ chi phí lỗi trông thấp.",
    ),
    t(
      "A top-k rule controls the number reviewed directly; a fixed threshold only controls the scores it accepts. In either case specify how ties are resolved, how unavailable scores are handled and how many cases can be passed to manual review. Verify those conditions on a later cohort after fixing the rule.",
      "Lấy k hồ sơ đầu kiểm soát trực tiếp số lượt xem; ngưỡng cố định chỉ định mức điểm được nhận. Cả hai đều cần nói rõ cách xử lý đồng điểm, điểm không có và số hồ sơ có thể chuyển người xử lý. Kiểm tra các điều kiện này trên nhóm kỳ sau khi đã chốt quy tắc.",
    ),
  ],
  "evaluation-regression": [
    t(
      "Read the magnitude, direction and pattern of forecast errors",
      "Đọc độ lớn, chiều sai và mẫu hình của sai số dự báo",
    ),
    t(
      "Fix the sign convention first: e = observed − predicted. The mean signed residual asks whether forecasts are shifted systematically. MAE asks how far forecasts are off in the original unit when all misses are charged linearly. RMSE gives large misses more influence, while returning to the original unit after the square root. Two models may rank differently because the metrics represent different loss preferences, not because one formula was computed incorrectly.",
      "Chốt quy ước dấu: e = quan sát − dự báo. Trung bình phần dư có dấu hỏi dự báo có lệch một phía hay không. MAE hỏi trung bình sai bao nhiêu theo đơn vị gốc nếu chi phí tăng tuyến tính. RMSE đặt trọng số lớn hơn cho lỗi lớn rồi trở về đơn vị gốc sau căn bậc hai. Hai mô hình có thể đổi thứ hạng vì thước đo coi trọng các dạng lỗi khác nhau, không nhất thiết vì tính sai.",
    ),
    t(
      "Use a zero line on a plot against predicted time or date. A cloud that widens with predictions suggests that large expected times are less precise. A run on one side of zero suggests time-dependent bias. Look for repeated patterns on held-out cases and inspect source logs before treating an isolated point as a data error. A plot diagnoses where to investigate; it does not establish the cause.",
      "Dùng đường 0 khi vẽ theo thời gian dự báo hoặc ngày. Nếu đám điểm loe rộng khi dự báo lớn hơn, nhóm có thời gian dự kiến cao có thể kém chính xác hơn. Nếu nhiều điểm liên tiếp cùng phía 0, có thể có độ chệch theo thời gian. Tìm mẫu lặp trên dữ liệu giữ lại và kiểm tra nhật ký trước khi coi điểm đơn lẻ là lỗi dữ liệu. Hình gợi chỗ cần kiểm tra chứ không chứng minh nguyên nhân.",
    ),
  ],
  "evaluation-comparison": [
    t(
      "Separate comparison of models from comparison of deployed policies",
      "Tách phép so mô hình khỏi phép so quy tắc triển khai",
    ),
    t(
      "A common-record comparison isolates prediction performance where both models can score. This is a conditional estimate. A deployment decision also needs an all-eligible comparison: state what happens when the new model cannot score, run the fallback if one exists, and include those errors in the same denominator as the baseline. If coverage differs across customers or periods, report it by group.",
      "So trên bản ghi chung giúp xem chất lượng dự báo ở nơi cả hai mô hình đều có điểm. Đây là ước lượng có điều kiện. Khi quyết định triển khai còn cần so trên toàn bộ hồ sơ đủ điều kiện: nêu cách xử lý khi mô hình mới không chấm được, chạy dự phòng nếu có và tính lỗi đó cùng mẫu số với phương án mốc. Nếu độ bao phủ khác giữa nhóm hoặc kỳ, báo riêng.",
    ),
    t(
      "For the figure below, imagine five pairs of forecasts: A totals 20 error-minutes and B totals 25. On five more requests A cannot score; a separate fallback totals 60, while B totals 35. The first view favors A (4 versus 5 minutes). The second favors B (6 versus 8) because it measures the whole policy. Do not subtract two averages that describe different case populations and call the result a model gain.",
      "Trong hình dưới, giả sử trên năm lượt có cặp dự báo, A tổng 20 phút lỗi và B tổng 25. Trên năm lượt còn lại, A không chấm được; dự phòng riêng tổng 60 và B tổng 35. Hình đầu nghiêng về A (4 so 5 phút). Hình sau nghiêng về B (6 so 8) vì đo cả quy tắc. Không lấy hiệu hai trung bình trên hai nhóm khác nhau rồi gọi đó là cải thiện mô hình.",
    ),
  ],
  "web-permission": [
    t(
      "Define the minimum analysis file before requesting data",
      "Xác định tệp tối thiểu trước khi yêu cầu dữ liệu",
    ),
    t(
      "Specify the purpose and the smallest unit that can answer it. For weekly listing volume by category, request week, category, count and coverage notes. For the median age of listings, those counts cannot reconstruct a distribution. The source can instead compute medians on approved records and return one median plus one eligible count per category. A new measure does not automatically require raw profiles.",
      "Nêu mục đích và mức chi tiết thấp nhất trả lời được câu hỏi. Nếu cần số tin mỗi tuần theo danh mục, đề nghị tuần, danh mục, số đếm và ghi chú bao phủ. Muốn biết trung vị tuổi tin thì số đếm đó không dựng lại phân bố. Nguồn có thể tính trung vị trên bản ghi được phép rồi trả một trung vị và một số đủ điều kiện cho mỗi nhóm. Thước đo mới không tự động đòi hồ sơ cá nhân.",
    ),
    t(
      "Document which fields may be retained and who needs the extract. If a join or a new reporting audience changes the purpose, reassess the permission and minimum fields before collecting more. A useful workflow holds unauthorized data out of the exercise and still lets students reason from aggregates or simulated records.",
      "Ghi trường nào được giữ và ai cần bản trích. Nếu phép nối hoặc đối tượng đọc báo cáo làm đổi mục đích, kiểm tra lại quyền và trường tối thiểu trước khi thu thêm. Có thể loại dữ liệu chưa được phép mà vẫn làm bài bằng số tổng hợp hoặc dữ liệu mô phỏng.",
    ),
  ],
  "web-event": [
    t(
      "Reconcile separately at event and visit level",
      "Đối chiếu riêng cấp sự kiện và cấp lượt truy cập",
    ),
    t(
      "A repeated event ID may reflect retries while a repeated session ID is expected. Compare headers and stable fields before removing rows. An event type, event ID, session ID and timestamp serve different purposes: type tells what occurred, event ID identifies the occurrence, session ID groups related events, and time places it in the analysis window.",
      "Mã sự kiện lặp có thể do gửi lại, còn mã phiên lặp thường là bình thường. Đối chiếu trường ổn định trước khi loại dòng. Loại sự kiện cho biết xảy ra việc gì, mã sự kiện định danh lần xảy ra, mã phiên gom các lượt liên quan và thời gian đặt sự kiện vào kỳ phân tích.",
    ),
    t(
      "Compute event counts from reconciled events, then join to one row per eligible visit. An eligible zero-event visit stays in the denominator. A missing export for that visit is not the same as a verified zero. This distinction matters when a dashboard compares channels with different logging coverage.",
      "Tính số sự kiện từ bản đã đối chiếu, rồi nối với bảng một dòng mỗi lượt đủ điều kiện. Lượt thật sự không có sự kiện vẫn nằm trong mẫu số. Thiếu bản xuất của lượt đó không đồng nghĩa số sự kiện bằng 0. Phân biệt này quan trọng khi bảng điều khiển so các kênh có độ bao phủ ghi nhận khác nhau.",
    ),
  ],
  "web-provenance": [
    t(
      "Record a data contract that makes a trend reproducible",
      "Ghi quy ước dữ liệu để có thể dựng lại xu hướng",
    ),
    t(
      "Store source, retrieval time, query filters, pagination, version, schema and unit. Build a comparison extract from the raw fields under a documented conversion. A field might keep its name but change scale, eligible population, definition or date convention. Match an overlap key against both releases and retain the two source values next to the transformed value.",
      "Lưu nguồn, thời điểm lấy, bộ lọc truy vấn, phân trang, phiên bản, cấu trúc và đơn vị. Tạo bản dùng để so từ các trường gốc theo quy tắc đổi đã ghi. Trường có thể giữ tên nhưng đổi thang, phạm vi đủ điều kiện, định nghĩa hoặc quy ước ngày. Đối chiếu khóa xuất hiện chung ở cả hai bản và giữ hai giá trị nguồn cạnh giá trị đã đổi.",
    ),
    t(
      "When a missing unit prevents a comparison, leave a visible break and record what would resolve it. Plausible continuity is not proof: interpreting 1,250 as cents seems reasonable after a cents release, but the new file could be denominated differently. Wait for source evidence instead of choosing a conversion from the apparent trend.",
      "Nếu thiếu đơn vị làm phép so chưa thực hiện được, để dấu ngắt và ghi cần gì để xác minh. Chuỗi trông liền mạch không chứng minh quy đổi đúng: đọc 1.250 thành xu nghe hợp lý sau bản dùng xu, nhưng bản mới có thể dùng đơn vị khác. Chờ bằng chứng từ nguồn thay vì chọn hệ số theo xu hướng trông hợp lý.",
    ),
  ],
  "web-coverage": [
    t(
      "Use bounds when the missing outcomes can reverse the ranking",
      "Dùng cận khi kết quả thiếu có thể đảo thứ hạng",
    ),
    t(
      "For a binary measure let N be all eligible cases, n the observed count, and k the verified completions. Coverage is n/N, the observed rate is k/n, and the full rate is bounded by k/N and (k+N−n)/N. The extremes correspond to every missing case failing or every missing case succeeding. Do not combine bounds by averaging channel percentages unless the estimand truly weights channels equally.",
      "Với kết quả có hoặc không, gọi N là tổng đơn vị đủ điều kiện, n là số đã quan sát và k là số hoàn tất đã xác minh. Độ bao phủ là n/N, tỷ lệ quan sát là k/n; tỷ lệ toàn nhóm nằm giữa k/N và (k+N−n)/N. Hai cực ứng với mọi ca thiếu đều không hoàn tất hoặc đều hoàn tất. Không lấy trung bình các tỷ lệ kênh nếu mục tiêu không đặt trọng số các kênh bằng nhau.",
    ),
    t(
      "Treat the interval as uncertainty about unobserved outcomes, not sampling error. Additional observations can narrow it; assuming missingness is random is a separate modeling decision that needs evidence. For a threshold or a channel ranking, report the action only if the observed bounds support it under the stated assumptions.",
      "Khoảng phản ánh điều chưa biết ở ca thiếu, không phải sai số lấy mẫu. Thêm quan sát có thể làm hẹp khoảng; giả định thiếu ngẫu nhiên là lựa chọn mô hình riêng cần bằng chứng. Với ngưỡng hành động hay thứ hạng, chỉ báo quyết định nếu các cận ủng hộ nó dưới giả định đã nêu.",
    ),
  ],
  "text-corpus": [
    t(
      "Freeze the document boundary and the annotation scheme",
      "Chốt ranh giới tài liệu và quy tắc gán nhãn",
    ),
    t(
      "One document can mean a first message, one reply, or a completed thread. That choice controls both information availability and independence. A model that chooses the first routing queue cannot use later resolutions. When adjacent rows come from the same conversation, use a split at thread level if your goal is to assess new conversations rather than memorized copies.",
      "Một tài liệu có thể là tin đầu, một phản hồi hoặc toàn bộ cuộc trao đổi đã xong. Cách chọn ảnh hưởng dữ liệu có sẵn và tính độc lập. Mô hình chọn hàng chờ ban đầu không dùng kết quả xử lý về sau. Khi nhiều dòng từ cùng cuộc trao đổi, chia theo cuộc trao đổi nếu muốn đánh giá ca mới thay vì bản gần như trùng.",
    ),
    t(
      "Write examples for clear labels and borderline cases. Keep a log of disagreements and how adjudication resolved them. If the first message reasonably supports two queues, consider an escalation label or explicit priority rule. An ambiguous label is not necessarily an algorithm failure; report annotation quality separately.",
      "Viết ví dụ cho nhãn rõ và trường hợp ở ranh giới. Ghi lại bất đồng và cách phân xử. Nếu tin đầu có thể hợp lý vào hai hàng chờ, cân nhắc nhãn chuyển người xem hoặc quy tắc ưu tiên rõ. Nhãn mơ hồ không nhất thiết là lỗi mô hình; báo chất lượng gán nhãn riêng.",
    ),
  ],
  "text-tokens": [
    t(
      "Test normalization with a pair that should stay different",
      "Thử chuẩn hóa bằng hai tin cần giữ khác nhau",
    ),
    t(
      "Whitespace is a transparent baseline, but a Vietnamese lexical word may include several written syllables. A bag of tokens ignores order; adjacent pairs keep one step of context but enlarge the vocabulary. Evaluate both on the same held-out messages instead of assuming additional features will help. Create a pair such as “chưa nhận tiền” versus “đã nhận tiền” and inspect exactly which units remain.",
      "Tách theo dấu cách là mốc dễ kiểm tra, nhưng một từ tiếng Việt có thể gồm nhiều tiếng viết cách nhau. Túi đơn vị bỏ qua thứ tự; cặp liền nhau giữ một bước ngữ cảnh nhưng mở rộng từ vựng. So cả hai trên cùng tin chưa dùng thay vì mặc định nhiều biến sẽ tốt hơn. Tạo cặp như «chưa nhận tiền» và «đã nhận tiền», rồi xem chính xác đơn vị nào còn lại.",
    ),
    t(
      "A high-frequency token is not automatically uninformative. Removing negation, aspect markers or accents can collapse distinctions the route needs. Log the tokenization and stop-word rules with their version, then inspect an error table by language and intent to see which transformations actually help.",
      "Đơn vị xuất hiện nhiều không mặc nhiên vô ích. Bỏ phủ định, dấu hiệu thời thái hoặc dấu tiếng Việt có thể làm mất khác biệt cần cho phân luồng. Ghi phiên bản cách tách và danh sách từ loại bỏ, rồi xem bảng lỗi theo ngôn ngữ và mục đích tin để biết biến đổi nào thực sự có ích.",
    ),
  ],
  "text-weights": [
    t(
      "Connect each factor to the count that supports it",
      "Gắn từng hệ số với số đếm tạo ra nó",
    ),
    t(
      "With raw term counts and smoothed IDF, weight = TF × [1 + ln((N+1)/(DF+1))]. N is the count of training documents, DF is the count containing the term at least once, and TF is the count in the specific query. Doubling the query count doubles that term's weight with the same fit. Repeating a word five times inside one training document does not add five documents to DF.",
      "Với số đếm thô và IDF làm trơn, trọng số = TF × [1 + ln((N+1)/(DF+1))]. N là số tài liệu huấn luyện, DF đếm tài liệu chứa từ ít nhất một lần, còn TF đếm trong truy vấn cụ thể. Nhân đôi số đếm trong truy vấn làm trọng số từ đó gấp đôi nếu giữ nguyên tham số. Một từ lặp năm lần trong một tài liệu huấn luyện không làm DF tăng năm.",
    ),
    t(
      "A token common to every document has IDF 1 under this convention, not zero. A query-only token is not a newly learned column. Track such tokens to detect language drift; learn a new vocabulary on development data and test on an independent cohort if you decide to change it.",
      "Theo quy ước này, từ có trong mọi tài liệu có IDF 1 chứ không phải 0. Từ chỉ có ở truy vấn không tạo thêm cột đã học. Theo dõi nhóm từ đó để nhận ra thay đổi ngôn ngữ; nếu cập nhật từ vựng thì học trên dữ liệu phát triển và kiểm định bằng nhóm độc lập.",
    ),
  ],
  "text-text-evaluation": [
    t(
      "Read aggregate, group and routing-level evidence together",
      "Đọc đồng thời kết quả chung, theo nhóm và theo hướng phân luồng",
    ),
    t(
      "The overall result is a count-weighted average of subgroup performance, not a guarantee for each language. List the tested counts beside all reported percentages. Add a route-by-route error matrix when the cost differs between a missed payment issue and a harmless general inquiry. Use the same tickets, labels and first-message boundary for both candidate and baseline.",
      "Điểm chung là trung bình theo số lượng từng nhóm, không bảo đảm chất lượng cho mỗi ngôn ngữ. Ghi số phiếu kiểm định cạnh mọi tỷ lệ. Thêm bảng lỗi theo hướng phân luồng nếu bỏ sót lỗi thanh toán có hậu quả khác một câu hỏi chung. Dùng cùng phiếu, nhãn và ranh giới tin đầu để so mô hình mới với quy tắc mốc.",
    ),
    t(
      "A review policy can improve correctness by deferring uncertain cases, but it changes workload and turnaround. Report errors and human review demand together; count all referrals even if some cannot be fixed. Use one batch to design the referral rule and a fresh batch to evaluate it.",
      "Chuyển ca chưa rõ cho người xem có thể tăng tỷ lệ đúng nhưng đổi tải và thời gian xử lý. Báo lỗi cùng nhu cầu rà soát; tính mọi lượt chuyển, kể cả ca không sửa được. Dùng một lô để đề ra quy tắc chuyển và lô mới để đánh giá.",
    ),
  ],
};
