import { t, topic, type Section } from "./types";

export const foundations: readonly Section[] = [
  {
    key: "workflow",
    question: t(
      "From an operational question to a testable mining task",
      "Từ câu hỏi nghiệp vụ đến bài toán khai thác dữ liệu có thể kiểm chứng",
    ),
    opening: t(
      "A data-mining project starts with an output somebody can use. A score ranks cases, a cluster describes groups of similar observations, and an association identifies values that occur together. None of these outputs is a decision by itself. The analyst and the person responsible for acting must agree on who is eligible, what action can be taken, how many cases can be handled, and when there will be enough evidence to judge the result.",
      "Một dự án khai thác dữ liệu bắt đầu từ câu hỏi: ai sẽ dùng kết quả và dùng để làm gì? Điểm dự báo giúp xếp thứ tự ưu tiên; phân cụm giúp nhận ra các nhóm có đặc điểm gần nhau; luật kết hợp cho biết những đặc điểm nào thường xuất hiện cùng nhau. Không đầu ra nào tự nó là một quyết định. Người phân tích cần thống nhất với người thực hiện về đối tượng đủ điều kiện, hành động có thể thực hiện, số hồ sơ xử lý được và thời điểm có đủ dữ liệu để đánh giá.",
    ),
    sequence: t(
      "First match the task to the output you need. Then specify the decision, the unit represented by a row, and the information cutoff. Once that specification is fixed, use independent evidence to check whether a pattern found during exploration still holds. This order matters: a convincing result at the wrong grain or with future information cannot be repaired by a stronger model.",
      "Trước hết, chọn loại bài toán theo đầu ra cần dùng. Sau đó xác định quyết định, đơn vị mà mỗi dòng đại diện và mốc chốt thông tin. Khi đã chốt các điều kiện này, dùng dữ liệu độc lập để kiểm tra xem mẫu vừa phát hiện có lặp lại hay không. Mô hình tốt hơn không thể sửa một kết quả vốn được tính sai đơn vị hoặc dùng thông tin chưa có lúc ra quyết định.",
    ),
    workshop: t(
      "The section workshop uses a return-review queue. Compare two rules at the same review capacity and on the same cohort, then distinguish finding more returns from preventing returns. Keep the eligible orders, cutoff, and outcome window in your written comparison; those fields make the analysis reproducible.",
      "Buổi thực hành dùng danh sách đơn hàng cần rà soát nguy cơ trả hàng. So hai quy tắc trên cùng nhóm đơn và cùng số lượt rà soát; sau đó phân biệt việc phát hiện thêm đơn bị trả với việc ngăn đơn bị trả. Ghi rõ đơn đủ điều kiện, thời điểm chốt đầu vào và khoảng theo dõi trả hàng để người khác kiểm tra lại phép so.",
    ),
    review: t(
      "Be able to turn a proposed action into a grain, a cutoff, a measurable outcome and a fair baseline. Explain which claims require a separate intervention study.",
      "Chuyển một đề xuất hành động thành đặc tả gồm đơn vị quan sát, mốc chốt thông tin, kết quả đo được và quy tắc mốc để so sánh. Phân biệt kết luận nào cần một nghiên cứu riêng về tác động của can thiệp.",
    ),
    topics: [
      topic(
        "decision",
        t(
          "Specify the decision before choosing a model",
          "Đặc tả quyết định trước khi chọn mô hình",
        ),
        t(
          "Begin with the action and work backward. If a team can review only eight records, the relevant output may be a ranked queue rather than a yes/no label for every record. Specify the eligible population, the action time and the outcome that can be verified later. The capacity constraint defines how the score becomes an action: review the top eight, use a threshold, or send ambiguous cases to a human. These policies can generate different workloads even when they use the same score. Compare candidate policies with a baseline that operates under the same conditions.",
          "Hãy bắt đầu từ hành động rồi suy ngược về dữ liệu cần dùng. Nếu tổ rà soát chỉ xử lý được tám hồ sơ, đầu ra hữu ích có thể là danh sách xếp hạng, thay vì nhãn có/không cho toàn bộ hồ sơ. Cần nêu rõ hồ sơ nào đủ điều kiện, khi nào hành động và kết quả nào sẽ được quan sát sau đó. Giới hạn nhân lực quyết định cách chuyển điểm thành hành động: lấy tám hồ sơ đầu, đặt ngưỡng, hoặc chuyển ca chưa rõ cho người xử lý. Cùng một điểm nhưng ba chính sách có thể tạo tải công việc khác nhau. Khi so sánh, quy tắc mốc cũng phải chịu cùng điều kiện.",
        ),
        t(
          "Distinguish the model output from the action policy and both from evidence that the action changes the outcome.",
          "Tách đầu ra của mô hình khỏi quy tắc hành động; đừng nhầm cả hai với bằng chứng rằng hành động làm thay đổi kết quả.",
        ),
        t(
          "When reporting a gain, name both denominators: confirmed cases among reviewed records and confirmed cases among all actual positives.",
          "Khi báo mức cải thiện, nêu rõ hai mẫu số: số hồ sơ đã xem và tổng số ca thực sự có kết quả cần phát hiện.",
        ),
      ),
      topic(
        "grain",
        t(
          "One row, one key, one quantity to count",
          "Một dòng, một khóa, một đơn vị cần đếm",
        ),
        t(
          "Grain is what one row in a table represents. The unit of analysis is the entity about which you want to draw a conclusion. They need not match in the source: one order can have several product lines and several status messages. Before calculating an order return rate, reconcile one outcome per eligible order. Add quantities that are genuinely additive, such as item quantities, but do not add an order-level return flag repeated on every line. A one-to-many join changes how often each order appears, so summing the joined table may silently give more influence to larger orders.",
          "Mức chi tiết của bảng cho biết mỗi dòng đại diện cho điều gì. Đơn vị phân tích là đối tượng mà ta muốn kết luận. Hai đơn vị này không nhất thiết trùng nhau trong tệp gốc: một đơn hàng có thể có nhiều dòng sản phẩm và nhiều lần cập nhật trạng thái. Trước khi tính tỷ lệ trả hàng theo đơn, hãy xác định một kết quả cho từng đơn đủ điều kiện. Có thể cộng số lượng sản phẩm, nhưng không được cộng cờ trả hàng cấp đơn nếu cờ đó lặp ở nhiều dòng. Phép nối một-nhiều làm thay đổi số lần mỗi đơn xuất hiện, nên cộng thẳng trên bảng đã nối có thể khiến đơn lớn được tính nhiều hơn.",
        ),
        t(
          "Name the row key, aggregate the finer table where needed, and reconcile the eligible units, unmatched keys and totals after the join.",
          "Ghi rõ khóa của mỗi dòng, tổng hợp bảng chi tiết hơn nếu cần, rồi đối chiếu số đơn đủ điều kiện, khóa không khớp và tổng số sau khi nối.",
        ),
        t(
          "Check whether the available grain can support the action. A system-wide daily total does not tell a bike operator which station will run out at 9 a.m.",
          "Kiểm tra xem mức chi tiết của dữ liệu có đủ cho hành động không. Tổng lượt thuê cả hệ thống theo ngày không cho biết trạm nào sẽ hết xe lúc 9 giờ sáng.",
        ),
      ),
      topic(
        "cutoff",
        t(
          "Use only information known at the time of action",
          "Chỉ dùng thông tin đã có tại thời điểm hành động",
        ),
        t(
          "Distinguish the event time, the time it became available to the production process, and the time at which the outcome can be confirmed. A shipment scan may occur before checkout yet arrive in a later batch. An outcome may be measured correctly but still be ineligible as a predictor. Reconstruct features as they would have appeared at each historical cutoff. A current snapshot can mislead when it has overwritten old states; use an as-of history or document that the evaluation cannot reproduce deployment conditions.",
          "Cần phân biệt thời điểm sự kiện xảy ra, thời điểm hệ thống thực sự nhận được thông tin và thời điểm có thể xác nhận kết quả. Một lượt quét vận chuyển có thể diễn ra trước mốc chấm điểm nhưng chỉ được gửi lên ở đợt đồng bộ sau. Kết quả quan sát sau này có thể hoàn toàn chính xác mà vẫn không được dùng làm biến đầu vào. Khi kiểm định bằng dữ liệu quá khứ, hãy dựng lại đầu vào đúng như hệ thống nhìn thấy ở mốc đó. Nếu bảng hiện tại đã ghi đè trạng thái cũ, cần lịch sử dữ liệu theo thời điểm hoặc phải nêu rõ rằng phép kiểm định chưa tái hiện được điều kiện triển khai.",
        ),
        t(
          "Build a small availability ledger before fitting: event time, visible time, cutoff and reason for inclusion.",
          "Lập bảng đối chiếu trước khi huấn luyện: lúc sự kiện xảy ra, lúc thông tin có thể dùng, mốc chốt và lý do giữ hay loại biến.",
        ),
        t(
          "An event that occurs in time but is uploaded late is not available. Keep the prediction horizon separate from the time allowed for labels to mature.",
          "Sự kiện xảy ra trước mốc chốt nhưng được tải lên sau mốc đó vẫn chưa thể dùng. Tách khoảng dự báo khỏi thời gian chờ để xác định kết quả.",
        ),
      ),
      topic(
        "evidence",
        t(
          "Separate finding a pattern from verifying it",
          "Tách phát hiện mẫu khỏi kiểm chứng mẫu",
        ),
        t(
          "Exploration is useful because it lets you search across groups, features and windows. The same flexibility makes a surprisingly large difference likely to appear by chance. The data that suggested the claim have already influenced its wording and cannot serve as untouched confirmation. Write down the comparison group, metric, minimum meaningful effect and checking period before opening a later cohort. If the criterion fails, keep that result in the record. A different pattern in that cohort can become a new hypothesis, but needs its own check.",
          "Phân tích khám phá cho phép thử nhiều nhóm, biến và khoảng thời gian. Chính vì thử nhiều cách, ta dễ gặp một chênh lệch lớn chỉ do ngẫu nhiên. Dữ liệu đã gợi ra nhận định cũng đã ảnh hưởng đến cách ta đặt câu hỏi, nên không thể đồng thời là bằng chứng kiểm chứng độc lập. Trước khi mở dữ liệu của nhóm tiếp theo, hãy ghi lại nhóm so sánh, thước đo, mức chênh lệch đáng quan tâm và kỳ kiểm tra. Nếu không đạt tiêu chí, vẫn phải ghi nhận kết quả đó. Một mẫu khác xuất hiện ở kỳ kiểm tra có thể gợi ra giả thuyết mới, nhưng cần được kiểm tra bằng dữ liệu khác.",
        ),
        t(
          "Write the verification rule as a sentence another analyst could apply without changing the threshold or comparator.",
          "Viết quy tắc kiểm chứng thành một câu để người khác áp dụng được mà không phải tự đổi ngưỡng hay nhóm đối chiếu.",
        ),
        t(
          "A smaller measured gap may reflect noise, population change, or a discovery that was not stable. It does not justify silently selecting a new winner.",
          "Chênh lệch nhỏ đi có thể do dao động ngẫu nhiên, do đối tượng thay đổi hoặc do mẫu ban đầu không ổn định. Không vì vậy mà âm thầm chọn một nhóm khác cho kết quả đẹp hơn.",
        ),
      ),
    ],
  },
  {
    key: "preparation",
    question: t(
      "Prepare comparable inputs without erasing their meaning",
      "Chuẩn bị đầu vào nhất quán mà không làm mất ý nghĩa dữ liệu",
    ),
    opening: t(
      "Data preparation converts operational records into comparable measurements. It is not simply deleting inconvenient values. A text field can be a key, a zero can be a legitimate observation, and a large observation can signal the very event the project needs to detect. Each transformation must have a documented reason, a definition that applies to future batches, and a check that would reveal unintended changes.",
      "Chuẩn bị dữ liệu là chuyển bản ghi nghiệp vụ thành các phép đo có thể so sánh, không phải xóa những giá trị khó xử lý. Cột văn bản có thể là khóa, số 0 có thể là giá trị đo thật, còn một giá trị rất lớn có thể chính là sự kiện cần phát hiện. Mỗi phép biến đổi phải có lý do rõ ràng, có quy tắc áp dụng được cho lô sau và có cách kiểm tra xem kết quả có bị thay đổi ngoài ý muốn không.",
    ),
    sequence: t(
      "Read the value-state lesson before touching missing fields. Next validate types and keys, decide how to handle blanks and unusual values, then estimate scaling rules from a fixed reference. Ordered changes and rolling averages come last because they require comparable measurements in the correct time order.",
      "Đọc bài phân biệt các trạng thái dữ liệu trước khi xử lý ô trống. Tiếp theo, kiểm tra kiểu và khóa, quyết định cách xử lý giá trị thiếu hoặc bất thường, rồi tính tham số đổi thang từ một tập tham chiếu cố định. Chênh lệch theo thời gian và trung bình trượt học sau cùng vì chúng cần dữ liệu cùng đơn vị và đúng thứ tự.",
    ),
    workshop: t(
      "Use the spreadsheet to keep raw and transformed columns side by side. Record the number of observed values, blanks, replacements and retained extremes. A downstream summary or model comparison is only useful when the preparation rule can be repeated without looking ahead.",
      "Trong bảng tính, giữ cột gốc cạnh cột đã biến đổi. Đếm số giá trị quan sát, số ô thiếu, số giá trị được điền và số giá trị cực đoan được giữ lại. Kết quả tổng hợp hoặc so sánh mô hình chỉ có ích khi quy tắc chuẩn bị có thể lặp lại mà không biết trước dữ liệu tương lai.",
    ),
    review: t(
      "Explain when zero, blank and invalid mean different things; show what is fitted on the reference period and what is merely applied later.",
      "Giải thích vì sao số 0, ô trống và giá trị sai là ba trạng thái khác nhau. Chỉ ra phần nào được tính từ kỳ tham chiếu và phần nào chỉ áp dụng cho kỳ sau.",
    ),
    topics: [
      topic(
        "types",
        t(
          "Interpret values before converting types",
          "Hiểu nghĩa của dữ liệu trước khi đổi kiểu",
        ),
        t(
          "A type describes operations that make sense on a field, not just its appearance. Although an ID may contain only digits, arithmetic on it is meaningless and leading zeros may be significant. A numeric measurement needs both units and a valid range. A timestamp needs a time zone and an unambiguous format; ordering two local clock readings without conversion can reverse the apparent order of events. Keep the original data and a canonical comparison value. Test uniqueness after conversion, not only before, because some conversions collapse formerly distinct keys.",
          "Kiểu dữ liệu cho biết thao tác nào có ý nghĩa với một cột, chứ không chỉ mô tả cách cột hiển thị. Mã có thể toàn chữ số nhưng không có ý nghĩa khi đem cộng, và số 0 ở đầu đôi khi là một phần của mã. Biến đo cần có đơn vị và miền giá trị hợp lệ. Dấu thời gian cần định dạng rõ và múi giờ; so trực tiếp hai giờ địa phương có thể làm đảo thứ tự sự kiện. Hãy giữ dữ liệu gốc bên cạnh giá trị đã chuẩn hóa để so sánh. Kiểm tra khóa sau khi đổi kiểu vì hai mã khác nhau ban đầu có thể đã bị gộp thành một.",
        ),
        t(
          "For each field, name its meaning, intended type and unit, then write one check for an import or conversion error.",
          "Với mỗi cột, nêu ý nghĩa, kiểu cần dùng, đơn vị và một phép kiểm tra lỗi khi nhập hoặc chuyển đổi.",
        ),
        t(
          "Verify conversions with at least one boundary example: an identifier with a leading zero or a local time that crosses midnight after conversion.",
          "Kiểm tra ít nhất một trường hợp ranh giới: mã có số 0 đầu hoặc thời điểm đổi sang múi giờ khác làm đổi ngày.",
        ),
      ),
      topic(
        "missing-outliers",
        t(
          "Keep observed values separate from estimates",
          "Phân biệt số đo thật và giá trị ước tính",
        ),
        t(
          "A measured zero answers the question with a value; a blank says there was no usable measurement. An invalid value contradicts a known rule, while an extreme value merely looks unusual and may be real. Inspect where blanks occur, since missingness can itself affect which cases are represented. When filling is appropriate, estimate the rule using past or training data, preserve a missing flag, and report results based on observations separately from results that include fills. The median is less sensitive to a few extreme values than the mean, but it does not recover any particular unobserved value.",
          "Số 0 là một kết quả đo; ô trống cho biết không có số đo dùng được. Giá trị sai vi phạm một quy tắc đã biết, còn giá trị cực đoan chỉ là khác thường và có thể là thật. Hãy xem ô thiếu tập trung ở đâu vì chúng có thể làm thay đổi nhóm hồ sơ được đại diện. Nếu cần điền, tính quy tắc từ dữ liệu quá khứ hoặc tập huấn luyện, giữ cờ đánh dấu ô thiếu, rồi tách kết quả tính từ số đo thật khỏi kết quả có giá trị điền. Trung vị ít bị vài giá trị lớn chi phối hơn trung bình, nhưng không khôi phục được chính xác từng số đo bị thiếu.",
        ),
        t(
          "Report both the observed fraction and the rule used for the analytical column. Do not describe a filled mean as the observed mean.",
          "Báo tỷ lệ có số đo và quy tắc tạo cột phân tích. Không gọi trung bình có giá trị điền là trung bình quan sát.",
        ),
        t(
          "Trace a verified extreme and a verified zero through the rule. Neither should be removed just because it is inconvenient for the summary.",
          "Theo dõi một giá trị cực đoan đã xác minh và một số 0 có thật qua quy tắc xử lý. Không loại chúng chỉ vì chúng làm bảng tổng hợp khó diễn giải hơn.",
        ),
      ),
      topic(
        "scale",
        t(
          "Fit the scale once and apply it consistently",
          "Tính tham số đổi thang một lần rồi áp dụng nhất quán",
        ),
        t(
          "Standardization measures the distance from a training mean in training standard deviations. Min–max scaling measures position relative to the old minimum and range. They preserve order when their denominators are positive, but answer different questions. A later value above the old maximum legitimately maps above one; clipping hides the extent of that difference. A constant training column has zero spread, so handle it explicitly rather than divide by zero. Hold the fitted constants fixed when comparing later, otherwise a transformed change might come from a moving reference instead of a changed observation.",
          "Chuẩn hóa z cho biết giá trị cách trung bình huấn luyện bao nhiêu độ lệch chuẩn. Đổi thang min–max cho biết vị trí so với giá trị nhỏ nhất và khoảng biến thiên của tập tham chiếu. Cả hai giữ thứ tự nếu mẫu số dương, nhưng trả lời hai câu hỏi khác nhau. Giá trị kỳ sau vượt mức lớn nhất cũ có thể đổi thang ra số lớn hơn 1; chặn ở 1 sẽ giấu mức vượt. Nếu cả cột huấn luyện giống nhau, độ phân tán bằng 0 và cần quy tắc riêng. Khi so kỳ sau, giữ nguyên tham số đã tính để không nhầm tác động của mốc đổi thang với thay đổi thật trong dữ liệu.",
        ),
        t(
          "Write down the reference period and constants before applying the formula to another batch.",
          "Ghi rõ kỳ tham chiếu và các tham số trước khi dùng công thức cho lô dữ liệu khác.",
        ),
        t(
          "Explain an out-of-range value in original units before deciding whether it is drift, a unit error or a legitimate new observation.",
          "Diễn giải giá trị vượt khoảng bằng đơn vị gốc trước khi kết luận đó là thay đổi phân bố, sai đơn vị hay một quan sát mới hợp lệ.",
        ),
      ),
      topic(
        "ordered-transform",
        t(
          "Compute changes only on comparable periods",
          "Chỉ tính thay đổi giữa các kỳ có thể so sánh",
        ),
        t(
          "An absolute change subtracts the earlier observation, whereas a relative change divides that difference by the earlier value. They answer different questions. A verified zero is a valid endpoint for a difference but not a valid base for a growth rate. A missing period cannot be treated as a zero or as equally spaced evidence. A trailing average combines multiple observed periods available by the cutoff; it damps short fluctuations and can also delay the apparent onset of a real change. State the window and whether a partial window is allowed.",
          "Mức thay đổi tuyệt đối lấy giá trị mới trừ giá trị cũ. Tốc độ thay đổi lấy phần chênh lệch chia cho giá trị cũ. Hai phép tính trả lời hai câu hỏi khác nhau. Số 0 có thật dùng được khi lấy hiệu, nhưng không thể làm mẫu số tính tăng trưởng. Kỳ bị thiếu không phải kỳ có giá trị 0 và không thể ngầm coi là đã được quan sát. Trung bình trượt lùi chỉ dùng những kỳ đã có số liệu ở mốc tính. Nó làm dịu dao động ngắn hạn nhưng cũng có thể làm ta nhận ra một thay đổi thật muộn hơn. Hãy ghi rõ độ dài cửa sổ và cách xử lý cửa sổ chưa đủ kỳ.",
        ),
        t(
          "Build a dated table with value, absolute change and relative change before plotting. Leave mathematically undefined rates marked as such.",
          "Lập bảng theo ngày gồm giá trị, chênh lệch tuyệt đối và thay đổi tương đối rồi mới vẽ. Đánh dấu rõ tỷ lệ không xác định thay vì điền 0.",
        ),
        t(
          "When a lag or rolling window is used for prediction, confirm that its newest input predates or is already available at the scoring cutoff.",
          "Khi dùng biến trễ hoặc trung bình trượt để dự báo, kiểm tra đầu vào mới nhất đã có ở mốc chấm điểm.",
        ),
      ),
    ],
  },
];
