import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const analyticsReportFeedback: Readonly<Record<string, Bilingual>> = {
  "sql-and-exploration-sql-and-dataframe-parity": [
    "A one-way comparison can find rows on the left not present on the right, but cannot find rows only on the right. Compare both before declaring parity.",
    "So một chiều phát hiện dòng có bên trái mà thiếu bên phải, nhưng không phát hiện dòng chỉ có bên phải. Phải so cả hai chiều trước khi kết luận hai kết quả khớp.",
  ],
  "sql-and-exploration-test-sql-parity-at-detail-and-subtotal-grains": [
    "A service overcount can offset an undercount in the same hub. Validate rows at each (hub, service) key before using a matching rolled-up total as a separate check.",
    "Đếm dư một dịch vụ có thể bù phần đếm thiếu dịch vụ khác trong cùng trung tâm. Kiểm tra đúng từng cặp (trung tâm, dịch vụ); tổng khớp chỉ là một phép kiểm khác.",
  ],
  "sql-and-exploration-compare-observed-rates-at-a-common-service-mix": [
    "Each positive-weight service contributes a known rate to the common mix. If one has no measured outcomes, that term is unknown. Zero-filling changes the result; reweighting changes the reference.",
    "Mỗi dịch vụ có trọng số dương cần một tỷ lệ đã biết. Nếu một dịch vụ chưa có số đo, thành phần đó chưa xác định. Điền 0 làm sai kết quả; chia lại trọng số làm đổi cơ cấu đối chiếu.",
  ],
  "sql-and-exploration-explore-the-paired-sample": [
    "Pearson correlation divides by both standard deviations. Identical distances give zero distance variation, so the coefficient is undefined. Report how many complete pairs provided that evidence.",
    "Tương quan Pearson chia cho độ lệch chuẩn của cả hai biến. Khoảng cách giống nhau thì độ lệch chuẩn của khoảng cách bằng 0, nên không tính được hệ số. Hãy ghi số cặp đủ dữ liệu.",
  ],
  "sql-and-exploration-compare-pooled-and-service-specific-correlations": [
    "Mixing services adds between-service differences to the pooled association. Report the pooled and within-service results with their coverage; the sign reversal does not identify a causal effect.",
    "Khi gộp, khác biệt giữa các dịch vụ cũng ảnh hưởng hệ số chung. Báo cả hệ số chung và hệ số trong từng dịch vụ, kèm độ bao phủ. Đổi dấu chưa chứng minh quan hệ nhân quả.",
  ],
  "sql-and-exploration-audit-influential-pairs-with-leave-one-out": [
    "A sign flip shows the estimate depends on one pair. Verify the source record and report both estimates; remove the pair only if a stated data-quality rule justifies exclusion.",
    "Đổi dấu cho thấy ước lượng phụ thuộc nhiều vào một cặp. Kiểm tra bản ghi gốc và báo cả hai kết quả; chỉ loại cặp nếu có quy tắc chất lượng dữ liệu giải thích được việc loại.",
  ],
  "sql-and-exploration-locate-missing-scan-stages-before-comparing-rates": [
    "Missing starts appear in end-only and neither categories. Count them against the same dispatched roster; complete-pair duration averages cannot describe the missing rows.",
    "Các lô thiếu quét đầu nằm ở nhóm chỉ có quét cuối và nhóm không có cả hai. Dùng cùng danh sách lô đã xuất làm mẫu số. Trung bình thời gian của cặp đủ không nói được về các dòng thiếu.",
  ],
  "sql-and-exploration-compare-capture-methods-on-the-same-shipments": [
    "The exact paired comparison conditions on pairs where the methods disagree. Extra successes shared by both do not change those counts. Two successes unique to the new method do.",
    "Kiểm định cặp chính xác xét các lô mà hai phương pháp cho kết quả khác nhau. Thêm các lô cả hai đều thành công không đổi số cặp bất đồng; hai thành công riêng của phương pháp mới thì có.",
  ],
  "sql-and-exploration-compare-confirmations-at-fixed-shipment-ages": [
    "In a fixed comparison, every included shipment must be old enough for both horizons. Otherwise very recent shipments contribute to one rate but not the other and change the denominator.",
    "Để so trên cùng nhóm, mọi lô được tính phải đủ thời gian quan sát ở cả hai mốc. Nếu không, lô vừa xuất chỉ đi vào một tỷ lệ và làm mẫu số thay đổi.",
  ],
  "sql-and-exploration-draw-and-weight-a-stratified-followup-sample": [
    "Resolving the sampled cases removes ambiguity about their outcomes. They are still a sample rather than the whole frame, so ordinary sampling uncertainty remains.",
    "Xác minh hết các lô trong mẫu loại bỏ phần chưa rõ do thiếu kết quả. Nhưng đó vẫn chỉ là mẫu chứ không phải toàn bộ danh sách, nên còn bất định do lấy mẫu.",
  ],
  "sql-and-exploration-test-competing-scan-failure-explanations": [
    "Completion and the backup end event exist independently of the export. That supports checking the export mapping or cutoff, not assuming the shipment never completed.",
    "Việc hoàn tất và dấu quét cuối trong bản ghi dự phòng tồn tại độc lập với tệp xuất. Bằng chứng hướng tới kiểm tra phép ánh xạ hoặc mốc chốt của tệp xuất, không phải giả định lô chưa hoàn tất.",
  ],
  "sql-and-exploration-choose-an-alert-threshold-before-checking-later-weeks": [
    "The later weeks now influenced the proposed 18% threshold. They are no longer untouched validation for it. Freeze the new rule and evaluate another unseen period.",
    "Các tuần sau đã ảnh hưởng đến đề xuất ngưỡng 18%, nên không còn là dữ liệu kiểm tra độc lập cho ngưỡng đó. Hãy chốt quy tắc mới rồi đánh giá trên một giai đoạn chưa dùng.",
  ],
  "sql-and-exploration-show-uncertainty-in-held-out-alert-rates": [
    "No false alarms were observed among eight verified non-incident weeks. Report 0/8 and its uncertainty; the true chance need not be zero, especially with a small denominator.",
    "Trong tám tuần đã xác nhận không có sự cố, không ghi nhận cảnh báo nhầm. Báo 0/8 và mức bất định; xác suất thực có thể khác 0, nhất là khi mẫu số nhỏ.",
  ],
  "sql-and-exploration-separate-review-workload-from-alert-accuracy": [
    "All six alerts enter the queue and require attention. Only the three adjudicated alerts can enter label-based accuracy calculations; pending alerts still count against capacity.",
    "Cả sáu cảnh báo đều vào hàng chờ và cần xử lý. Chỉ ba cảnh báo đã có kết luận mới dùng để tính độ chính xác, nhưng số còn chờ vẫn chiếm năng lực rà soát.",
  ],
  "sql-and-exploration-notebook-check-scan-coverage": [
    "The dispatch manifest includes the whole target group, including shipments with no measured duration. Sampling from measured records would exclude some of the six by design.",
    "Danh sách xuất hàng bao gồm toàn bộ nhóm cần xét, kể cả lô chưa đo được thời gian. Lấy mẫu chỉ từ các dòng đã đo sẽ loại sẵn một số lô trong sáu lô.",
  ],
  "sql-and-exploration-evaluate-expansion-on-an-independent-alert-cohort": [
    "The rule has a separate capacity gate. Label resolution can improve accuracy estimates, but does not erase work that already entered the queue. Expansion stays on hold.",
    "Quy tắc có điều kiện riêng về năng lực xử lý. Có nhãn mới giúp đánh giá độ chính xác nhưng không xóa công việc đã vào hàng chờ. Vẫn chưa mở rộng.",
  ],
  "sql-and-exploration-write-an-exploratory-alert-decision-brief": [
    "Three detections out of four describe only observed incident recall. An expansion decision also needs adjudication coverage, other accuracy gates, peak workload and a stated condition for reconsideration.",
    "Phát hiện ba trong bốn sự cố chỉ mô tả tỷ lệ phát hiện đã quan sát. Quyết định mở rộng còn cần độ bao phủ kết luận, các tiêu chí chính xác khác, khối lượng lúc cao điểm và điều kiện xem xét lại.",
  ],
  "reproducible-report-repeatable-shipment-report": [
    "The report defines its cohort from the manifest. Keep the otherwise valid scan under scan-only exceptions for follow-up; it cannot add a dispatch to the denominator.",
    "Báo cáo xác định nhóm lô từ danh sách xuất hàng. Giữ dấu quét hợp lệ này trong danh sách ngoại lệ chỉ có dữ liệu quét để rà soát; không đưa nó vào mẫu số lô đã xuất.",
  ],
  "reproducible-report-compare-notebook-and-command-line": [
    "Identical summaries can produce different samples. Reproducing the selection requires the same input snapshot, population, selection rule and seed, not merely the reported counts.",
    "Cùng số tổng hợp vẫn có thể rút các mẫu khác nhau. Muốn lặp lại danh sách đã chọn phải giữ cùng dữ liệu chốt, phạm vi, quy tắc lấy mẫu và seed, không chỉ giữ các số đếm báo cáo.",
  ],
  "reproducible-report-separate-report-format-changes-from-changes-in-meaning":
    [
      "Sorting changes file bytes without changing what each hub's typed counts mean. Compare by unique hub key and matching types, then check presentation separately.",
      "Đổi thứ tự dòng làm byte của tệp khác đi nhưng không đổi ý nghĩa số đếm của từng trung tâm. Hãy so theo khóa trung tâm duy nhất và cùng kiểu dữ liệu, rồi kiểm tra trình bày riêng.",
    ],
  "reproducible-report-compare-clean-report-runs-against-an-approved-correction":
    [
      "An approved fleet delta can mask an unintended hub change that cancels elsewhere. Compare approved and observed changes by hub before releasing.",
      "Chênh lệch toàn đội đúng như phê duyệt vẫn có thể che một thay đổi ngoài dự kiến ở trung tâm, bị bù bởi nơi khác. So phần thay đổi được phép và phần thực tế theo từng trung tâm trước khi phát hành.",
    ],
  "reproducible-report-reconcile-report-evidence-against-an-independent-reference":
    [
      "If the candidate and its reference reuse the same transformation, a shared error can make them agree. An independently built reference can reveal discrepancies the original code cannot detect.",
      "Nếu báo cáo ứng viên và bản đối chiếu dùng chung phép biến đổi, cùng một lỗi có thể cho hai kết quả khớp nhau. Bản đối chiếu làm độc lập giúp phát hiện sai lệch mà mã gốc khó nhận ra.",
    ],
  "reproducible-report-publish-complete-report-versions": [
    "A changed digest means the candidate no longer matches the declared version. Reject the entire candidate and leave the current pointer fixed rather than mixing artifacts.",
    "Mã băm sai nghĩa là bản ứng viên không còn khớp với phiên bản đã khai báo. Loại cả bản và giữ nguyên con trỏ đang dùng, không trộn tệp của các bản khác nhau.",
  ],
  "reproducible-report-prevent-stale-writers-from-replacing-a-newer-report": [
    "Refreshing the generation records the current head, but does not rebuild older input. The separate source-revision check prevents an out-of-date build from replacing a newer release.",
    "Làm mới số thế hệ chỉ cho biết bản đang được công bố, không chạy lại đầu vào cũ. Kiểm tra riêng phiên bản nguồn để bản dựng từ dữ liệu cũ không thay thế báo cáo mới.",
  ],
  "reproducible-report-retain-report-versions-for-in-flight-readers-and-rollback":
    [
      "The first lease expiring says only that one reader's protection ended. Another live lease still requires v1, so cleanup must wait.",
      "Lượt giữ bản đầu tiên hết hạn chỉ chấm dứt bảo vệ cho một người đọc. Một lượt giữ khác vẫn cần v1 nên chưa được dọn bản đó.",
    ],
  "reproducible-report-test-report-release-checks-with-deliberately-bad-input":
    [
      "A rejection reason proves the condition was detected. Check the visible release too: an error is not enough if the bad candidate already changed what readers see.",
      "Lý do từ chối cho thấy đã nhận ra lỗi. Cần kiểm tra cả bản đang hiển thị: báo lỗi chưa đủ nếu dữ liệu sai đã làm đổi nội dung người đọc thấy.",
    ],
  "reproducible-report-build-a-decision-table-with-visible-denominators": [
    "Seven of eight is on-time performance only among measured dispatches. Eight of twenty gives the measurement coverage. Showing both prevents the observed rate from being read as fleet-wide performance.",
    "Bảy trên tám là số đúng hạn trong nhóm đã đo. Tám trên hai mươi là độ bao phủ đo lường. Ghi cả hai để người đọc không hiểu nhầm tỷ lệ quan sát là kết quả của cả đội.",
  ],
  "reproducible-report-verify-detail-subtotal-and-fleet-report-counts": [
    "Add numerator counts and measured denominators separately, then divide. Averaging each displayed hub rate would weight a small hub the same as a large one.",
    "Cộng riêng số lô đúng hạn và số lô đã đo rồi mới chia. Lấy trung bình tỷ lệ từng trung tâm sẽ cho trung tâm nhỏ và lớn trọng số như nhau.",
  ],
  "reproducible-report-route-dispatch-investigations-with-declared-evidence-rules":
    [
      "Full coverage answers whether the roster was observed, not whether there were enough observations for the rule. Four measurements fail the minimum support gate, so the rate cannot trigger action here.",
      "Bao phủ đầy đủ chỉ cho biết đã đo mọi lô trong danh sách, không cho biết số lô đủ lớn để dùng quy tắc. Bốn số đo không qua ngưỡng hỗ trợ tối thiểu nên chưa dùng tỷ lệ này để kích hoạt xử lý.",
    ],
  "reproducible-report-show-which-new-evidence-would-change-the-investigation":
    [
      "The table recomputes the rule under possible outcomes to show where the action switches. It assigns no likelihood to those outcomes.",
      "Bảng chạy lại quy tắc với các kết quả có thể xảy ra để chỉ ra khi nào quyết định đổi. Bảng không gán xác suất cho bất kỳ kết quả nào.",
    ],
  "reproducible-report-audit-overlap-between-delivery-states-and-route-flags": [
    "Measurement coverage and route completeness answer different questions. Keep the verified measurement in coverage and record the absent route as a separate flag.",
    "Độ bao phủ đo lường và độ đầy đủ thông tin tuyến là hai vấn đề khác nhau. Vẫn tính số đo đã xác minh, đồng thời gắn cờ riêng vì thiếu tuyến.",
  ],
  "reproducible-report-rehearse-a-clean-room-handoff-with-an-explicit-input-path":
    [
      "A filename or row count can be identical in a decoy. Compare the actual bytes' fingerprint against the pinned bundle before trusting the reproduced results.",
      "Tệp khác có thể trùng tên hoặc có cùng số dòng. Cần so mã băm của byte thực tế với mã đã chốt trong bộ đầu vào trước khi tin kết quả chạy lại.",
    ],
  "reproducible-report-rehearse-the-dispatch-brief-and-reproducibility-appendix":
    [
      "The decision brief is for readers choosing an action. The appendix must let another analyst run the same procedure: give the command, exact input fingerprints and independent rerun evidence.",
      "Bản tóm tắt giúp người đọc chọn hành động. Phụ lục phải giúp người khác chạy đúng quy trình: ghi lệnh chạy, mã băm từng đầu vào và bằng chứng chạy lại độc lập.",
    ],
};
