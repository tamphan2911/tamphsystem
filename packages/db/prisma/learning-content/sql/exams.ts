import { composeAssessment } from "../assessment-banks";
import { words, type Wording } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";

type Card = readonly [
  caseText: Wording,
  interpretation: Wording,
  action: Wording,
  misconception: Wording,
];

const material = {
  "sql-query-foundations": [
    [
      "A revenue export should include every posted row whose amount is either at least the threshold or missing.|Tệp doanh thu cần lấy mọi dòng đã ghi sổ có số tiền đạt ngưỡng hoặc chưa ghi số tiền.",
      "The status must apply to both amount cases.|Điều kiện trạng thái phải áp dụng cho cả hai trường hợp số tiền.",
      "Put the two amount cases in parentheses after the posted condition.|Đặt hai trường hợp số tiền trong ngoặc sau điều kiện đã ghi sổ.",
      "Combine the OR without parentheses and assume it cannot include a nonposted NULL amount.|Ghép OR không có ngoặc rồi cho rằng không thể lấy dòng chưa ghi sổ có số tiền NULL.",
    ],
    [
      "An auditor must retrieve exactly one record using its unique payment key.|Người kiểm tra cần lấy đúng một dòng theo mã giao dịch duy nhất.",
      "The payment key identifies a row independently of its amount.|Mã giao dịch xác định dòng mà không phụ thuộc số tiền.",
      "Filter by the unique payment key, not the amount.|Lọc theo mã giao dịch duy nhất, không lọc theo số tiền.",
      "Filter on the amount alone and assume it uniquely identifies the payment.|Chỉ lọc số tiền và coi đó là mã nhận diện duy nhất.",
    ],
    [
      "The five latest events need repeatable membership even when their timestamps tie.|Danh sách năm sự kiện gần nhất phải ổn định kể cả khi trùng thời điểm.",
      "A timestamp alone does not determine all five selected IDs.|Chỉ thời điểm chưa đủ xác định năm mã được chọn.",
      "Order by the timestamp and a unique tie breaker before LIMIT.|Sắp theo thời điểm và cột phá trùng duy nhất trước LIMIT.",
      "Use LIMIT alone and rely on insertion order.|Chỉ dùng LIMIT và dựa vào thứ tự chèn dữ liệu.",
    ],
    [
      "An analyst searches for transactions without a recorded fee.|Người phân tích tìm giao dịch chưa ghi phí.",
      "A missing fee is not identified by equality to NULL.|Không thể tìm phí thiếu bằng cách so bằng với NULL.",
      "Use fee_vnd IS NULL to find missing fees.|Dùng fee_vnd IS NULL để tìm phí chưa ghi.",
      "Use fee_vnd = NULL to match the missing value.|Dùng fee_vnd = NULL để so khớp giá trị thiếu.",
    ],
    [
      "A review requires transactions at the exact published threshold as well as above it.|Bản kiểm tra cần cả giao dịch đúng ngưỡng công bố và giao dịch trên ngưỡng.",
      "The threshold is inclusive.|Ngưỡng phải được tính cả giá trị bằng.",
      "Use >= on the amount column for the threshold test.|Dùng >= trên cột số tiền để kiểm ngưỡng.",
      "Use > and expect the exact threshold to qualify.|Dùng > rồi kỳ vọng lấy cả giá trị đúng ngưỡng.",
    ],
    [
      "A payment file includes the same amount for two distinct payment IDs.|Tệp giao dịch có hai mã khác nhau cùng số tiền.",
      "Equal displayed money does not establish a duplicate payment.|Số tiền hiển thị bằng nhau không chứng minh giao dịch bị trùng.",
      "Keep the payment ID in the report grain and inspect identity before de-duplication.|Giữ mã giao dịch ở cấp báo cáo và kiểm tra nhận diện trước khi loại trùng.",
      "Select only distinct amounts to preserve one row per real payment.|Chỉ chọn số tiền phân biệt để giữ một dòng cho mỗi giao dịch thật.",
    ],
  ],
  "sql-types-and-import": [
    [
      "A source code 0008 becomes 8 after an import.|Mã nguồn 0008 biến thành 8 sau khi nạp.",
      "The import treated a code as a number.|Bước nạp đã coi mã là số.",
      "Stage identifiers as text to retain leading zeros.|Lưu mã dạng text ở bảng trung gian để giữ số 0 đầu.",
      "Cast the code to an integer to preserve every source character.|Ép mã sang số nguyên để giữ từng ký tự nguồn.",
    ],
    [
      "A source memo contains a comma enclosed in quotes.|Ghi chú nguồn có dấu phẩy nằm trong dấu nháy.",
      "The enclosed comma is part of the field, not a column break.|Dấu phẩy trong nháy thuộc nội dung trường, không tách cột.",
      "Use a CSV-aware import with the defined quoting rules.|Dùng trình nạp CSV tôn trọng quy tắc dấu nháy.",
      "Split each line at every comma regardless of quotes.|Tách dòng tại mọi dấu phẩy bất kể có dấu nháy.",
    ],
    [
      "The amount import includes both an explicit 0 and a missing marker.|Dữ liệu số tiền có cả số 0 ghi rõ và ký hiệu thiếu.",
      "The two source cases have different meanings.|Hai trường hợp nguồn có ý nghĩa khác nhau.",
      "Map the missing marker to NULL without changing recorded zeros.|Đổi ký hiệu thiếu sang NULL và giữ nguyên các số 0 đã ghi.",
      "Replace every missing marker with an exact recorded zero.|Đổi mọi ký hiệu thiếu thành số 0 đã ghi.",
    ],
    [
      "One raw amount field contains letters in an otherwise numeric batch.|Một trường số tiền thô có chữ trong lô chủ yếu là số.",
      "Casting the entire raw field set first can stop classification at the malformed field.|Ép kiểu cả lô trước có thể làm việc phân loại dừng tại trường sai.",
      "Classify malformed rows in staging before casting accepted amounts.|Phân loại dòng sai ở bảng trung gian trước khi ép kiểu dòng hợp lệ.",
      "Cast every field and discard any failed raw batch without keeping evidence.|Ép kiểu mọi trường rồi bỏ cả lô lỗi mà không giữ bằng chứng.",
    ],
    [
      "A bank interface records fixed two-decimal currency values and requires exact sums.|Giao diện ngân hàng ghi tiền có hai chữ số lẻ cố định và yêu cầu tổng chính xác.",
      "Approximate binary floating-point is not required for the stored money.|Không cần dùng số thực nhị phân xấp xỉ để lưu tiền.",
      "Use an exact numeric type or integer minor units with explicit scale.|Dùng kiểu số chính xác hoặc số nguyên theo đơn vị nhỏ nhất và nêu rõ hệ số.",
      "Use a floating-point field and assume all decimal currency sums are exact.|Dùng trường dấu phẩy động rồi coi mọi tổng tiền thập phân đều chính xác.",
    ],
    [
      "A batch reports 90 accepted and no rejected rows, but the raw table contains 100 rows.|Báo cáo ghi 90 dòng nhận và không có dòng bị loại, trong khi bảng thô có 100 dòng.",
      "Ten source rows are not accounted for by those outcomes.|Còn mười dòng nguồn chưa được giải thích.",
      "Reconcile source identifiers to all accepted and rejected outcomes.|Đối chiếu mã dòng nguồn với cả kết quả nhận và loại.",
      "Report acceptance without checking whether all source rows were classified.|Báo kết quả nhận mà không kiểm tra mọi dòng nguồn đã được phân loại chưa.",
    ],
  ],
  "sql-keys-and-joins": [
    [
      "A city and site code together identify a warehouse.|Cặp thành phố và mã điểm xác định một kho.",
      "Matching only site code can combine warehouses from different cities.|Chỉ ghép mã điểm có thể trộn kho ở các thành phố khác nhau.",
      "Use both city and site code in the equality join.|Dùng cả thành phố và mã điểm trong điều kiện nối bằng.",
      "Join on common site code only and repair identities by sorting.|Chỉ nối mã điểm chung rồi sửa nhận diện bằng cách sắp xếp.",
    ],
    [
      "Locations with no approved transfer must still appear in an inventory summary.|Báo cáo tồn kho vẫn phải hiện điểm không có lượt điều chuyển đã duyệt.",
      "A right-side status filter in WHERE can drop the unmatched locations.|Điều kiện trạng thái phía phải đặt ở WHERE có thể loại điểm không khớp.",
      "Start from locations and put transfer eligibility in the left join's ON clause.|Bắt đầu từ danh mục điểm và đặt điều kiện lượt điều chuyển ở ON của nối trái.",
      "Use an inner join to guarantee every location appears.|Dùng nối trong để bảo đảm mọi điểm xuất hiện.",
    ],
    [
      "After a left join, an empty depot shows one row with no shipment ID.|Sau nối trái, kho không có chuyến hàng vẫn có một dòng không có mã chuyến.",
      "The placeholder row does not represent a shipment.|Dòng đại diện không phải là một chuyến hàng.",
      "Count shipment IDs rather than every joined row.|Đếm mã chuyến thay vì mọi dòng sau nối.",
      "Count the joined rows and label them as real shipments.|Đếm dòng sau nối rồi ghi nhãn là chuyến hàng thật.",
    ],
    [
      "A repair bill points to a workshop code absent from the directory.|Hóa đơn sửa chữa tham chiếu mã xưởng không có trong danh mục.",
      "The reference violates the expected relationship.|Tham chiếu không đáp ứng quan hệ dữ liệu cần có.",
      "Use a foreign key to enforce that a referenced workshop exists.|Dùng khóa ngoại để buộc xưởng được tham chiếu phải tồn tại.",
      "Rely on ORDER BY to prevent missing workshop references.|Dựa vào ORDER BY để ngăn tham chiếu xưởng không tồn tại.",
    ],
    [
      "An analyst joins three notes per meter to two readings per meter before totaling usage.|Người phân tích nối ba ghi chú và hai số đọc trên mỗi công tơ rồi cộng lượng dùng.",
      "The detail join can repeat each usage reading.|Phép nối chi tiết có thể lặp từng số đọc.",
      "Summarize each side to meter grain before joining them.|Tổng hợp từng bên theo công tơ trước khi nối.",
      "Use SUM(DISTINCT reading) even if two different readings have equal values.|Dùng SUM(DISTINCT reading) dù hai lượt đọc khác nhau có cùng giá trị.",
    ],
    [
      "A unit count can be zero but cannot be negative or NULL.|Số đơn vị có thể bằng 0 nhưng không được âm hay NULL.",
      "A nonnegative CHECK alone does not reject NULL.|CHECK không âm không tự loại NULL.",
      "Combine NOT NULL with CHECK (units >= 0).|Kết hợp NOT NULL với CHECK (units >= 0).",
      "Use only CHECK (units >= 0) and expect NULL to be rejected.|Chỉ dùng CHECK (units >= 0) rồi kỳ vọng NULL bị loại.",
    ],
  ],
  "sql-aggregation-and-quality": [
    [
      "A report must include only dispatched deliveries before calculating depot totals.|Báo cáo chỉ lấy chuyến đã xuất kho trước khi tính tổng theo kho.",
      "Dispatch status decides row eligibility, not group size.|Trạng thái xuất kho quyết định dòng được tính, không phải quy mô nhóm.",
      "Apply the dispatch filter in WHERE before grouping.|Đặt điều kiện đã xuất kho ở WHERE trước khi gộp.",
      "Keep every status in the aggregate and use the total's positivity as a substitute.|Tính mọi trạng thái rồi lấy tổng dương thay cho điều kiện trạng thái.",
    ],
    [
      "Each plan group needs at least four signed contracts, including contracts without prices.|Mỗi nhóm kế hoạch cần ít nhất bốn hợp đồng đã ký, kể cả hợp đồng thiếu giá.",
      "Count of known prices is not the eligibility threshold.|Số hợp đồng có giá không phải ngưỡng đủ điều kiện.",
      "After selecting signed rows, use HAVING COUNT(*) >= 4.|Sau khi lọc hợp đồng đã ký, dùng HAVING COUNT(*) >= 4.",
      "Set the threshold with HAVING COUNT(price) >= 4.|Áp ngưỡng bằng HAVING COUNT(price) >= 4.",
    ],
    [
      "A group has three recorded zero charges and no unknown charges.|Một nhóm có ba khoản phí bằng 0 và không có khoản thiếu.",
      "Three zero charges are known values.|Ba khoản phí 0 đều là giá trị đã biết.",
      "Count the non-null charge column and sum the recorded values.|Đếm cột phí không NULL và cộng các giá trị đã ghi.",
      "Drop all three rows because zero means unknown.|Bỏ cả ba dòng vì coi số 0 là chưa biết.",
    ],
    [
      "Two teams have widely different ticket volumes. A manager needs the fraction of all tickets with an owner.|Hai nhóm có số phiếu hỗ trợ rất khác nhau. Người quản lý cần tỷ lệ phiếu có người phụ trách tính chung.",
      "Giving each team's rate equal weight answers a different question.|Cho hai tỷ lệ cùng trọng số trả lời một câu hỏi khác.",
      "Divide the sum of assigned counts by the sum of all ticket counts.|Chia tổng số phiếu đã giao cho tổng số phiếu.",
      "Average the displayed team percentages regardless of their denominators.|Lấy trung bình tỷ lệ hiển thị của các nhóm mà không xét mẫu số.",
    ],
    [
      "A whole-basis-point rate is computed by dividing two integers first and scaling afterward.|Số nguyên điểm cơ bản được tính bằng cách chia hai số nguyên trước rồi mới nhân hệ số.",
      "Partial coverage can disappear before the scale is applied.|Phần tỷ lệ dưới 100% có thể mất trước khi nhân hệ số.",
      "Multiply the numerator before integer division when truncation is intentional.|Nhân tử số trước phép chia nguyên khi yêu cầu bỏ phần lẻ.",
      "Round the already truncated integer after scaling to recover its lost fraction.|Làm tròn số nguyên đã bị cắt sau khi nhân để lấy lại phần lẻ.",
    ],
    [
      "A single already-largest observed repair cost rises, and other amounts are unchanged.|Một khoản chi sửa chữa vốn lớn nhất tăng lên, còn các khoản khác không đổi.",
      "The observed mean rises while the middle positions stay fixed.|Trung bình quan sát tăng dù các vị trí giữa giữ nguyên.",
      "Compare the mean, median and known subtotal instead of using one as a proxy for all three.|So trung bình, trung vị và tổng đã biết thay vì dùng một chỉ tiêu thay cả ba.",
      "Treat an unchanged median as proof that the total did not rise.|Coi trung vị không đổi là bằng chứng tổng không tăng.",
    ],
  ],
  "sql-reporting-periods": [
    [
      "The authorization date and ledger posting date fall in different quarters.|Ngày chấp thuận và ngày ghi sổ thuộc hai quý khác nhau.",
      "A ledger posting report uses a different event from an authorization report.|Báo cáo ghi sổ dùng sự kiện khác với báo cáo chấp thuận.",
      "Select the posting timestamp for ledger membership.|Chọn thời điểm ghi sổ để xếp giao dịch vào quý của sổ.",
      "Use whichever timestamp is earlier for every report.|Luôn dùng thời điểm nào đến trước cho mọi báo cáo.",
    ],
    [
      "A receipt occurs exactly at the start of the next business day.|Biên nhận xuất hiện đúng mốc đầu ngày kinh doanh tiếp theo.",
      "It belongs to the next interval when periods are half-open.|Biên nhận thuộc ngày sau khi dùng khoảng nửa mở.",
      "Use an exclusive end on the earlier day's filter.|Loại mốc cuối trong điều kiện ngày trước.",
      "Use BETWEEN on consecutive day boundaries and assume no overlap.|Dùng BETWEEN với hai mốc ngày liên tiếp rồi coi không thể đếm trùng.",
    ],
    [
      "A local midnight in a positive-offset timezone is still the previous date in UTC.|Mốc 0 giờ tại múi giờ có độ lệch dương vẫn thuộc ngày trước theo UTC.",
      "A UTC date is not automatically the report's local calendar date.|Ngày UTC không tự trở thành ngày địa phương của báo cáo.",
      "Build the boundaries from the report's named local zone.|Tạo các mốc từ tên múi giờ địa phương của báo cáo.",
      "Use the same midnight literal without a zone in every client session.|Dùng cùng giá trị 0 giờ không kèm múi giờ trong mọi phiên.",
    ],
    [
      "A posting extract contains NULL timestamps on rows marked posted.|Tệp ghi sổ có thời điểm NULL ở một số dòng trạng thái đã ghi sổ.",
      "Status does not establish membership in a specific month.|Trạng thái không xác định được tháng cụ thể.",
      "List missing posting times separately in the period control.|Liệt kê riêng thời điểm ghi sổ thiếu khi đối chiếu kỳ.",
      "Impute the first of the current month for all missing posting times.|Tự điền ngày đầu tháng hiện tại cho mọi thời điểm thiếu.",
    ],
    [
      "A scheduled job measures how many elapsed hours passed across a local clock change.|Tác vụ theo lịch đo bao nhiêu giờ thực trôi qua khi giờ địa phương đổi.",
      "Subtracting clock labels alone may give the wrong duration.|Chỉ trừ hai giờ hiển thị có thể ra thời lượng sai.",
      "Measure the difference between stored instants.|Đo chênh lệch giữa hai thời điểm đã lưu.",
      "Measure elapsed hours using only the calendar day numbers.|Đo số giờ thực chỉ bằng số ngày trên lịch.",
    ],
    [
      "Changing a connection's TimeZone makes one stored timestamptz print differently.|Đổi TimeZone của kết nối làm một timestamptz hiển thị khác.",
      "A new display does not imply a new stored instant.|Cách hiển thị mới không đồng nghĩa thời điểm lưu đã đổi.",
      "Render both values in a specified zone when comparing their displays.|Hiển thị cả hai giá trị theo một múi giờ chỉ định khi so cách hiển thị.",
      "Rewrite the stored row every time the session timezone changes.|Ghi lại dòng nguồn mỗi lần đổi múi giờ phiên.",
    ],
  ],
  "sql-subqueries-and-windows": [
    [
      "A report needs each clinic with at least one accepted claim, not a row for each claim.|Báo cáo cần mỗi phòng khám có ít nhất một hồ sơ được nhận, không cần dòng cho từng hồ sơ.",
      "It is an existence test at clinic grain.|Đây là phép kiểm có hồ sơ ở cấp phòng khám.",
      "Use a correlated EXISTS from clinics to accepted claims.|Dùng EXISTS tương quan từ phòng khám sang hồ sơ được nhận.",
      "Join every accepted claim and assume repeated clinics are impossible.|Nối mọi hồ sơ được nhận rồi cho rằng không thể lặp phòng khám.",
    ],
    [
      "A query needs each claim ID and the total for its clinic on the same row.|Truy vấn cần từng mã hồ sơ và tổng của phòng khám trên cùng dòng.",
      "A clinic-level GROUP BY removes the claim-level rows.|GROUP BY theo phòng khám làm mất các dòng cấp hồ sơ.",
      "Add a window total partitioned by clinic while retaining claim IDs.|Thêm tổng cửa sổ theo phòng khám và giữ mã hồ sơ.",
      "Keep one aggregate row per clinic and describe it as claim detail.|Giữ một dòng tổng hợp mỗi phòng khám rồi mô tả đó là chi tiết hồ sơ.",
    ],
    [
      "Every valid reading contributes to a running meter total, but only alert readings should be displayed.|Mọi số đọc hợp lệ góp vào tổng lũy kế, nhưng chỉ hiển thị số đọc cảnh báo.",
      "An alert filter applied before the window changes the calculation population.|Lọc cảnh báo trước cửa sổ làm đổi tập dùng để tính.",
      "Calculate on valid readings inside a CTE and filter alerts outside it.|Tính trên số đọc hợp lệ trong CTE rồi lọc cảnh báo ở bên ngoài.",
      "Filter to alerts before summing and claim all valid history is included.|Lọc cảnh báo trước khi cộng rồi coi đã tính mọi lịch sử hợp lệ.",
    ],
    [
      "The first row for one user reports the previous event of a different user.|Dòng đầu của một người hiển thị sự kiện liền trước của người khác.",
      "The predecessor is being drawn from a shared sequence.|Dòng liền trước đang lấy từ chuỗi chung.",
      "Partition the sequence by user before using LAG.|Chia chuỗi theo người dùng trước khi dùng LAG.",
      "Group only the displayed labels by user after LAG runs.|Chỉ nhóm nhãn hiển thị theo người dùng sau khi LAG chạy.",
    ],
    [
      "A cumulative sum ordered only by minute includes the other entry in the same minute on the first displayed row.|Tổng lũy kế chỉ xếp theo phút nên dòng đầu đã tính cả bút toán khác cùng phút.",
      "The time-only ordering permits peers in the default frame.|Chỉ xếp theo thời gian làm các dòng trùng phút cùng vào khung mặc định.",
      "Use a deterministic tie breaker and a ROWS frame ending at the current row.|Dùng cột phá trùng ổn định và khung ROWS kết thúc ở dòng hiện tại.",
      "Keep the window unchanged and add an outer ORDER BY as the only fix.|Giữ nguyên cửa sổ và chỉ thêm ORDER BY ở ngoài.",
    ],
    [
      "Only the first ranked row should remain, but the same SELECT's WHERE tries to use its window result.|Chỉ giữ dòng xếp đầu, nhưng WHERE của cùng SELECT định dùng kết quả hàm cửa sổ.",
      "The filter is at the wrong query level for that value.|Bộ lọc đặt sai cấp truy vấn đối với giá trị đó.",
      "Compute the row number in an inner query and keep position one in the outer query.|Tính số thứ tự ở truy vấn trong rồi giữ vị trí một ở truy vấn ngoài.",
      "Move ROW_NUMBER directly into the same WHERE to make it run first.|Đưa thẳng ROW_NUMBER vào WHERE cùng cấp để buộc chạy trước.",
    ],
  ],
  "sql-views-and-query-plans": [
    [
      "A receiving report uses a regular view and the same transaction inserts a qualifying receipt.|Báo cáo nhận hàng dùng khung nhìn thường và cùng giao dịch thêm một dòng đủ điều kiện.",
      "The new receipt can appear in the next read.|Dòng nhận mới có thể xuất hiện khi đọc lại.",
      "Verify the count changes by rerunning the view without a refresh.|Chạy lại khung nhìn và kiểm số đếm đổi mà không làm mới riêng.",
      "Treat the view output as permanently frozen at creation.|Coi dữ liệu của khung nhìn luôn cố định từ lúc tạo.",
    ],
    [
      "A saved materialized count is lower than the current source count after an overnight load.|Số đếm vật hóa thấp hơn số dòng nguồn sau đợt nạp qua đêm.",
      "Refresh timing can account for the observed difference.|Giờ làm mới có thể giải thích sai khác quan sát được.",
      "Verify refresh history and compare against the relevant source snapshot.|Kiểm tra lịch làm mới và so với bản dữ liệu nguồn tương ứng.",
      "Assume reading a stored result recalculates it automatically.|Coi đọc kết quả đã lưu là tự tính lại.",
    ],
    [
      "Two report versions return the same distinct rows but one repeats a key.|Hai phiên bản báo cáo trả cùng tập dòng phân biệt nhưng một bên lặp khóa.",
      "A set-only comparison can miss the extra copy.|So sánh dạng tập có thể bỏ sót bản lặp dư.",
      "Use EXCEPT ALL in both directions to check multiplicities.|Dùng EXCEPT ALL theo hai chiều để kiểm số lần lặp.",
      "Use plain EXCEPT to prove multiplicities are equal.|Dùng EXCEPT thường để chứng minh số lần lặp bằng nhau.",
    ],
    [
      "A forecast extract requests one store and a small range of dates.|Truy vấn lấy dữ liệu dự báo chọn một cửa hàng và khoảng ngày ngắn.",
      "That narrow predicate can benefit from an aligned composite B-tree.|Điều kiện hẹp có thể tận dụng B-tree ghép phù hợp.",
      "Test the store-first, date-second index against the unchanged request.|Thử chỉ mục có cửa hàng trước, ngày sau trên cùng truy vấn.",
      "Recommend an arbitrary date function without checking what the plan can use.|Thêm hàm ngày tùy ý mà không kiểm tra kế hoạch dùng được gì.",
    ],
    [
      "A report reading nearly the entire invoice table uses a sequential scan.|Báo cáo đọc gần hết bảng hóa đơn và dùng quét tuần tự.",
      "The planner may find broad sequential access cheaper.|Bộ lập kế hoạch có thể thấy đọc tuần tự cả vùng rộng ít tốn công hơn.",
      "Inspect estimated and actual selectivity before asking for a new index.|Xem tỷ lệ dòng dự kiến và thực tế trước khi đề nghị chỉ mục mới.",
      "Disable sequential scans permanently because one plan used one.|Tắt quét tuần tự vĩnh viễn vì một kế hoạch đã dùng nó.",
    ],
    [
      "An operator wants to inspect a DELETE plan without running the DELETE.|Người vận hành muốn xem kế hoạch DELETE mà không thực hiện DELETE.",
      "The operator needs estimates, not execution measurements.|Người vận hành cần ước lượng, không cần số đo khi chạy thật.",
      "Use plain EXPLAIN without ANALYZE.|Dùng EXPLAIN thường, không thêm ANALYZE.",
      "Use EXPLAIN ANALYZE on the shared database to guarantee no deletion.|Dùng EXPLAIN ANALYZE trên cơ sở dữ liệu dùng chung để bảo đảm không xóa.",
    ],
  ],
  "sql-reconciliation": [
    [
      "A supplier statement contains one row per contract and month; the purchase file has many orders per contract-month.|Sao kê nhà cung cấp có một dòng mỗi hợp đồng và tháng; tệp mua hàng có nhiều đơn trên cùng khóa.",
      "The two sources have different source grains.|Hai nguồn có cấp dữ liệu ban đầu khác nhau.",
      "Aggregate orders to contract and month before comparing the statement.|Gộp đơn theo hợp đồng và tháng trước khi đối chiếu sao kê.",
      "Repeat the statement value for every purchase row and sum those repeated values.|Lặp số tiền sao kê cho từng dòng mua rồi cộng lại.",
    ],
    [
      "The operations record shows an event with no corresponding statement key.|Dữ liệu vận hành có một sự kiện không có khóa tương ứng trên sao kê.",
      "An absent counterpart is not a measured zero.|Không có dòng đối chiếu không phải là số 0 đã đo.",
      "Preserve the one-sided key and request the counterpart evidence.|Giữ khóa chỉ có một bên và yêu cầu bằng chứng từ phía còn lại.",
      "Fill the absent side with zero and declare the amount exact.|Điền 0 ở bên không có dữ liệu rồi coi chênh lệch là chính xác.",
    ],
    [
      "A dispatch summary and an invoice summary agree on total amount but not document count.|Tổng tiền điều chuyển và tổng hóa đơn bằng nhau nhưng số chứng từ khác.",
      "The count difference still requires investigation.|Chênh số chứng từ vẫn cần kiểm tra.",
      "Record the zero money difference and compare the underlying document references.|Ghi chênh lệch tiền bằng 0 và đối chiếu mã chứng từ bên dưới.",
      "Treat total equality as a complete document-level match.|Coi tổng bằng nhau là đã ghép đúng từng chứng từ.",
    ],
    [
      "A posted credit cannot be assigned to a fiscal period because its time is absent.|Một khoản ghi có đã vào sổ chưa thể xếp kỳ vì thiếu thời điểm.",
      "It contributes to the posted population but not a verified period.|Khoản đó thuộc tập đã ghi sổ nhưng chưa thuộc kỳ đã xác định.",
      "Reconcile it in a separate missing-time bucket and show its ID.|Đối chiếu riêng vào nhóm thiếu thời điểm và ghi rõ mã.",
      "Plug it into the earlier period until the totals agree.|Tự xếp vào kỳ trước đến khi các tổng khớp.",
    ],
    [
      "After an analyst corrects one complete amount in a test, two unrelated days change.|Sau khi người phân tích sửa một số tiền đầy đủ trong phép thử, hai ngày không liên quan đổi số liệu.",
      "The change has an unexpectedly broad effect.|Thay đổi ảnh hưởng rộng hơn dự kiến.",
      "Review the join keys and targeted data before relying on the sensitivity test.|Kiểm tra khóa nối và dữ liệu được sửa trước khi tin vào phép thử độ nhạy.",
      "Accept any changed results as proof the report is correct.|Coi bất kỳ thay đổi kết quả nào cũng chứng minh báo cáo đúng.",
    ],
    [
      "A branch report gives a complete positive bank-minus-ledger difference but no transaction references.|Báo cáo chi nhánh cho chênh lệch ngân hàng trừ sổ dương và đầy đủ, nhưng không có mã từng giao dịch.",
      "A positive difference alone cannot identify the cause or the party at fault.|Chênh lệch dương không tự xác định nguyên nhân hay bên gây lỗi.",
      "State the observed difference and ask for transaction and cutoff evidence before adjustment.|Nêu chênh lệch quan sát được và yêu cầu bằng chứng giao dịch, mốc chốt trước khi điều chỉnh.",
      "Assign fault based only on the direction of the aggregate difference.|Quy lỗi chỉ dựa vào chiều chênh lệch của tổng.",
    ],
  ],
} satisfies Record<string, Card[]>;

type ModuleId = keyof typeof material;
export const sqlExamScope = Object.keys(material) as ModuleId[];
export const sqlMidtermScope = sqlExamScope.slice(0, 5);

export function sqlExam(kind: "MIDTERM" | "FINAL") {
  const final = kind === "FINAL";
  const modules = (final ? sqlExamScope : sqlMidtermScope).map((id) => {
    const cards = material[id].map((card) => card.map(words));
    const paired = cards.map(([caseText, interpretation, action]) =>
      final
        ? ([interpretation!, caseText!] as const)
        : ([caseText!, interpretation!] as const),
    );
    const diagnosis = cards.map(([caseText, , action]) =>
      final ? ([action!, caseText!] as const) : ([caseText!, action!] as const),
    );
    const easy = cards.map(([base, fact, action, wrong], i) => {
      const others = [1, 2].map(
        (offset) => cards[(i + offset) % cards.length]!,
      );
      const prompt = final
        ? p(
            `${base![0]} What is a suitable response?`,
            `${base![1]} Nên xử lý thế nào?`,
          )
        : p(
            `${base![0]} Which conclusion follows?`,
            `${base![1]} Kết luận nào có căn cứ?`,
          );
      return one(
        prompt,
        (final ? action : fact)!,
        wrong!,
        ...others.map((card) => card[final ? 2 : 1]!),
      );
    });
    const additional = cards.map(([base, fact, action, wrong], i) => {
      const others = [1, 2].map(
        (offset) => cards[(i + offset) % cards.length]![final ? 1 : 2]!,
      );
      return one(
        p(
          `${base![0]} ${final ? "Which conclusion can the reviewer justify?" : "Which check addresses this requirement?"}`,
          `${base![1]} ${final ? "Người kiểm tra có thể kết luận gì?" : "Cách kiểm tra nào đáp ứng yêu cầu?"}`,
        ),
        (final ? fact : action)!,
        wrong!,
        ...others,
      );
    });
    const hard = cards.flatMap(([a, aFact, aCheck, aWrong], i) =>
      cards
        .slice(i + 1)
        .map(([b, bFact, bCheck, bWrong]) =>
          both(
            p(
              `Case A: ${a![0]}\n\nCase B: ${b![0]}\n\n${final ? "Select one defensible conclusion per case." : "Select one sound action per case."}`,
              `Tình huống A: ${a![1]}\n\nTình huống B: ${b![1]}\n\n${final ? "Chọn một kết luận có căn cứ cho mỗi tình huống." : "Chọn một cách xử lý phù hợp cho mỗi tình huống."}`,
            ),
            (final ? aFact : aCheck)!,
            (final ? bFact : bCheck)!,
            aWrong!,
            bWrong!,
          ),
        ),
    );
    const pool = analyticsPool(id, {
      easy: [
        { key: "exam-primary", cases: easy },
        { key: "exam-follow-up", cases: additional },
      ],
      medium: [],
      hard: [{ key: "exam-independent-cases", cases: hard }],
      match: paired,
      diagnose: diagnosis,
    });
    return final
      ? {
          ...pool,
          questions: pool.questions.map((q) =>
            q.kind === "MATCHING"
              ? {
                  ...q,
                  prompt:
                    q.difficulty === "HARD"
                      ? "Match each action with the situation it addresses."
                      : "Match each conclusion with the situation that supports it.",
                  promptVi:
                    q.difficulty === "HARD"
                      ? "Ghép mỗi cách xử lý với tình huống phù hợp."
                      : "Ghép mỗi kết luận với tình huống cho phép rút ra kết luận đó.",
                }
              : q,
          ),
        }
      : pool;
  });
  return composeAssessment(`sql-${kind.toLowerCase()}`, modules, kind);
}
