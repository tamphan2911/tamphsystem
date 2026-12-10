import { baLesson, t } from "./model";

export const validationModelDetails = [
  baLesson({
    key: "define-a-data-dictionary-with-missing-state-and-authority",
    title: t(
      "Specify what a field means before using it in a rule",
      "Định nghĩa trường dữ liệu trước khi dùng để ra quyết định",
    ),
    minutes: 30,
    concept: t(
      "A data dictionary defines a field's business meaning, units, valid values, source and ownership. An empty value can mean unknown, not applicable or not yet recorded; these states have different consequences. Defaulting an empty value to zero or false can turn a missing input into a decision without authority.",
      "Từ điển dữ liệu ghi ý nghĩa nghiệp vụ, đơn vị, giá trị hợp lệ, nguồn và người phụ trách của từng trường. Ô trống có thể do chưa biết, không áp dụng hoặc chưa ghi. Ba trường hợp có hệ quả khác nhau. Tự gán ô trống thành 0 hay ‘không’ có thể biến đầu vào thiếu thành quyết định chưa được phép.",
    ),
    method: t(
      "For each decision-critical field, record its name, definition, source event, allowed values, missing-state meaning and consumer. Add one boundary example and one missing-value example. Check whether the same word in another report refers to the same event, unit and population.",
      "Với mỗi trường ảnh hưởng quyết định, ghi tên, định nghĩa, sự kiện nguồn, giá trị được phép, ý nghĩa khi thiếu và nơi dùng. Thêm một ví dụ sát ranh giới và một ca thiếu giá trị. Nếu báo cáo khác dùng cùng một từ, kiểm có đo cùng sự kiện, đơn vị và nhóm hồ sơ không.",
    ),
    worked: t(
      "| Field | Business meaning | Example | If unavailable |\n| --- | --- | --- | --- |\n| receipt_time | First confirmed intake in local time | 09:14 | Hold timeliness calculation |\n| amount_vnd | Verified eligible claim amount in VND | 300,000 | Hold eligibility decision |\n| independent_approval | Verified second approval for a case that needs it | confirmed | Reconcile before release |\n\nA claim may legitimately have amount 0 after an adjustment, but an unknown amount is not 0. A case with no second-review requirement is ‘not applicable’, not a failed approval.",
      "| Trường | Ý nghĩa nghiệp vụ | Ví dụ | Nếu chưa có |\n| --- | --- | --- | --- |\n| receipt_time | Giờ địa phương của lần tiếp nhận đã xác nhận đầu tiên | 09:14 | Chưa tính đúng hạn |\n| amount_vnd | Số tiền đủ điều kiện đã xác minh, đơn vị đồng | 300.000 | Chưa chốt đủ điều kiện |\n| independent_approval | Xác nhận lượt duyệt độc lập khi hồ sơ phải có | đã xác nhận | Đối chiếu trước khi cho chuyển |\n\nHồ sơ có thể có số tiền 0 sau điều chỉnh; chưa biết số tiền thì không phải 0. Nếu không cần lượt duyệt thứ hai, ghi ‘không áp dụng’, không ghi trượt bước duyệt.",
    ),
    variation: t(
      "An externally supplied timestamp may use a different time zone. Preserve the source timestamp and its offset where needed; derive a local comparison value separately. Do not silently strip the time zone.",
      "Mốc giờ từ bên ngoài có thể dùng múi giờ khác. Giữ mốc gốc và độ lệch múi giờ khi cần; tạo giá trị giờ địa phương để so ở trường riêng. Không tự bỏ thông tin múi giờ.",
    ),
    practice: [
      t(
        "A report uses paid_amount for both unknown data and unpaid claims. Propose a definition and distinguish their states.",
        "Báo cáo dùng paid_amount giống nhau cho hồ sơ thiếu dữ liệu và hồ sơ chưa chi. Hãy đề xuất định nghĩa và phân biệt hai trạng thái.",
      ),
      t(
        "Define paid_amount as the confirmed settled sum for the case as of the cutoff. Use zero only for verified absence of settlement. Keep unknown when the source is unavailable or unmatched; no payment conclusion follows.",
        "Định nghĩa paid_amount là tổng đã chi và xác nhận đến mốc chốt. Chỉ ghi 0 nếu kiểm được chưa có khoản chi. Nếu chưa có nguồn hoặc chưa ghép được thì ghi chưa biết, không kết luận đã chi hay chưa.",
      ),
    ],
    check: [
      t(
        "What should an unknown claim amount become in a threshold rule?",
        "Khi so ngưỡng, xử lý số tiền chưa biết thế nào?",
      ),
      t(
        "Keep it unknown and follow the agreed reconciliation route.",
        "Giữ trạng thái chưa biết và làm theo luồng đối chiếu đã chốt.",
      ),
      t(
        "Assume the amount is zero because the cell is empty.",
        "Coi số tiền bằng 0 vì ô trống.",
      ),
      t(
        "Assume it is above the limit because there is no value.",
        "Coi đã vượt ngưỡng vì không có giá trị.",
      ),
    ],
  }),
  baLesson({
    key: "test-a-decision-table-for-overlap-and-gaps",
    title: t(
      "Find overlapping or missing rules in a decision table",
      "Tìm quy tắc chồng lấn hoặc còn thiếu trong bảng quyết định",
    ),
    minutes: 32,
    concept: t(
      "A decision table pairs conditions with required actions. It is complete for its stated domain if every allowed condition combination has a disposition. Rules overlap when the same case matches more than one row. Overlap is a problem when actions conflict and the authority has not defined precedence.",
      "Bảng quyết định ghép điều kiện với thao tác phải làm. Bảng đủ cho phạm vi đã nêu khi mọi tổ hợp điều kiện được phép đều có cách xử lý. Quy tắc chồng lấn khi một hồ sơ khớp nhiều dòng. Nếu các dòng cho kết quả mâu thuẫn mà chưa có thứ tự ưu tiên được duyệt, bảng chưa dùng được.",
    ),
    method: t(
      "List permissible inputs, including unknown values if they can occur. Construct a small example per combination or boundary. Count how many rows match and compare their outcomes. Resolve gaps and ambiguous precedence with the decision owner before testing the implementation.",
      "Liệt kê giá trị đầu vào có thể có, kể cả trạng thái chưa biết nếu thực tế có gặp. Đặt một ca nhỏ cho từng tổ hợp hoặc đúng mốc ranh giới. Đếm có bao nhiêu quy tắc áp vào ca đó và so kết quả. Xin người có quyền chốt phần thiếu và thứ tự ưu tiên trước khi thử bản chạy.",
    ),
    worked: t(
      "An early draft says ‘send for standard review if eligible and amount at most 300,000 VND’ and ‘send for independent review if eligible and amount at least 300,000 VND’. An eligible claim at exactly 300,000 matches both. An eligible claim with no verified amount matches neither. The owner confirms independent review at and above the threshold and hold for an unknown amount. Rewrite the standard row to use strictly below the threshold; add the explicit hold. Test ineligible and unknown eligibility separately.",
      "Nháp ghi ‘xét thường nếu đủ điều kiện và số tiền không quá 300.000 đồng’ và ‘xét độc lập nếu đủ điều kiện và số tiền từ 300.000 đồng’. Hồ sơ đủ điều kiện đúng 300.000 khớp cả hai. Hồ sơ đủ điều kiện nhưng chưa xác minh được tiền không khớp dòng nào. Người có quyền chốt xét độc lập từ đúng ngưỡng và giữ hồ sơ thiếu số tiền. Đổi dòng xét thường thành dưới ngưỡng, thêm dòng tạm giữ. Kiểm riêng không đủ điều kiện và chưa rõ điều kiện.",
    ),
    variation: t(
      "Sometimes overlap is intentional, for example send a receipt and log the receipt as two compatible effects. Record whether rules require one mutually exclusive path or several compatible actions.",
      "Có lúc chồng lấn là chủ đích, chẳng hạn vừa gửi xác nhận vừa ghi lịch sử. Phải nói các quy tắc chọn đúng một đường hay cho làm đồng thời nhiều thao tác không mâu thuẫn.",
    ),
    practice: [
      t(
        "A table sends urgent cases to a specialist and sends all incomplete cases back. An urgent incomplete case matches both. List options to bring to the owner without choosing policy yourself.",
        "Bảng chuyển hồ sơ gấp cho chuyên viên và trả lại mọi hồ sơ thiếu. Một hồ sơ vừa gấp vừa thiếu khớp cả hai. Hãy nêu phương án xin chốt mà không tự đặt quy tắc.",
      ),
      t(
        "The owner could make incomplete override urgency, authorize an urgent assisted-completion route, or define simultaneous review and a request for evidence where safe. Once approved, add the overlap case and its expected side effects.",
        "Người có quyền có thể cho thiếu chứng từ được xét trước tính gấp, duyệt luồng giúp bổ sung hồ sơ gấp, hoặc cho xét song song với yêu cầu bổ sung nếu an toàn. Khi chốt xong, thêm ca chồng lấn và các tác động phải kiểm.",
      ),
    ],
    check: [
      t(
        "What demonstrates a gap in a decision table?",
        "Dấu hiệu nào cho thấy bảng quyết định thiếu quy tắc?",
      ),
      t(
        "A valid input combination has no recorded outcome.",
        "Có tổ hợp đầu vào hợp lệ nhưng không có kết quả phải đạt.",
      ),
      t(
        "Two different rows use the same column headings.",
        "Hai dòng dùng cùng tiêu đề cột.",
      ),
      t(
        "The exact boundary is discussed in a lesson.",
        "Mốc đúng ngưỡng được nhắc trong bài học.",
      ),
    ],
  }),
  baLesson({
    key: "validate-an-end-to-end-service-target-with-a-fixed-denominator",
    title: t(
      "Turn a service-time target into an acceptance measurement",
      "Biến chỉ tiêu thời gian phục vụ thành phép đo nghiệm thu",
    ),
    minutes: 31,
    concept: t(
      "A service-time requirement needs a population, start and end events, time basis, threshold and criterion for missing or still-open cases. An average time and a percentage meeting a time limit are not interchangeable. Calculating only completed cases can make a weak service look better when the slowest cases remain open.",
      "Yêu cầu về thời gian phục vụ cần nêu nhóm hồ sơ, mốc bắt đầu và kết thúc, cách tính thời gian, ngưỡng và quy tắc cho hồ sơ thiếu dữ liệu hoặc còn mở. Thời gian bình quân khác tỷ lệ hồ sơ đạt một thời hạn. Nếu chỉ tính hồ sơ đã xong, dịch vụ chậm có thể trông tốt vì ca chậm nhất còn mở.",
    ),
    method: t(
      "Write the target before examining results. Identify the eligible cohort whose deadline has arrived at the cutoff. Count on-time evidence, confirmed late cases and unknowns separately. Report limits where unresolved matches can affect acceptance. Name which cases require follow-up and who can accept the evidence.",
      "Viết chỉ tiêu trước khi xem kết quả. Chọn nhóm đủ điều kiện đã đến hạn ở mốc chốt. Đếm riêng ca có bằng chứng đúng hạn, ca xác nhận trễ và ca chưa biết. Nếu dữ liệu chưa ghép có thể đổi kết luận nghiệm thu, báo khoảng có thể xảy ra. Ghi hồ sơ cần làm rõ và ai có quyền chấp nhận bằng chứng.",
    ),
    worked: t(
      "River requires at least 90% of due eligible claims to have a first confirmed notice within one working day. Of 20 claims, 18 are due and eligible; 15 are confirmed on time, one is confirmed late and two have unknown status. The verified-only ratio is 15/16 = 93.75%. Across all due cases the possible range is 15/18 to 17/18. Fifteen or sixteen on time would not meet 90%; seventeen would. The evidence does not settle acceptance until the unknowns are resolved.",
      "River yêu cầu ít nhất 90% hồ sơ đủ điều kiện đã đến hạn có thông báo đầu đã xác nhận trong một ngày làm việc. Trong 20 hồ sơ, 18 đủ điều kiện và đã đến hạn; 15 xác nhận đúng, một xác nhận trễ, hai chưa biết. Trong số đã kiểm, tỷ lệ là 15/16 = 93,75%. Với cả nhóm đã đến hạn, tỷ lệ có thể từ 15/18 đến 17/18. Đúng hạn 15 hoặc 16 chưa đạt 90%; 17 thì đạt. Chưa thể kết luận nghiệm thu khi hai ca còn chưa rõ.",
    ),
    variation: t(
      "If an open claim has a complete observation window and proof no notice was delivered, it is a confirmed miss, not an unknown. If the source is incomplete, keep the uncertainty and investigate it.",
      "Hồ sơ mở đã qua đủ thời gian quan sát và có bằng chứng không có thông báo đến là ca xác nhận trễ, không phải chưa biết. Nếu nguồn chưa đủ, giữ trạng thái chưa rõ rồi đi xác minh.",
    ),
    practice: [
      t(
        "The same target applies to 30 due eligible cases: 24 on time, four late and two unknown. Can the requirement still pass if both unknowns turn out to be on time?",
        "Vẫn chỉ tiêu đó với 30 hồ sơ đủ điều kiện đã đến hạn: 24 đúng, bốn trễ, hai chưa rõ. Nếu cả hai ca chưa rõ đều đúng hạn, còn có thể đạt yêu cầu không?",
      ),
      t(
        "No. The most favorable rate is 26/30, about 86.7%, below 90%. Still reconcile missing outcomes, but they cannot reverse the acceptance verdict for this cohort.",
        "Không. Thuận lợi nhất cũng là 26/30, khoảng 86,7%, thấp hơn 90%. Vẫn phải đối chiếu ca chưa rõ, nhưng chúng không làm đổi kết luận cho nhóm này.",
      ),
    ],
    check: [
      t(
        "Which cases belong in the denominator for the stated service target?",
        "Theo chỉ tiêu đã nêu, mẫu số gồm hồ sơ nào?",
      ),
      t(
        "All eligible claims already due at the cutoff.",
        "Mọi hồ sơ đủ điều kiện đã đến hạn ở mốc chốt.",
      ),
      t("Only the fastest completed claims.", "Chỉ hồ sơ xong nhanh nhất."),
      t(
        "Every intake ever, including claims not yet due.",
        "Mọi hồ sơ từng nhận, kể cả chưa đến hạn.",
      ),
    ],
  }),
];
