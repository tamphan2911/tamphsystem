import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";

export const analyticsBaselineFeedback: Readonly<Record<string, Bilingual>> = {
  "trustworthy-baseline-counts-before-scaling": [
    "The shipment is still on the manifest, but it now lacks a usable measurement. The total stays fixed and the observed denominator falls. Missing evidence is not a late delivery.",
    "Lô hàng vẫn có trên danh sách xuất hàng nhưng mất số đo dùng được. Tổng số lô giữ nguyên, còn số lô có đo giảm. Thiếu bằng chứng không có nghĩa là giao trễ.",
  ],
  "trustworthy-baseline-chart-coverage-and-delivery": [
    "Coverage says one of four outcomes is known. The on-time rate of 1/1 describes that one observed shipment; the other three cannot be classified.",
    "Độ bao phủ cho biết chỉ có kết quả của một trong bốn lô. Tỷ lệ đúng hạn 1/1 chỉ mô tả lô có số đo; chưa thể phân loại ba lô còn lại.",
  ],
  "trustworthy-baseline-freeze-dispatch-cohort-before-revising": [
    "The dispatch date fixes the cohort, so later evidence moves the shipment from unmeasured to measured without changing the number originally dispatched.",
    "Ngày xuất hàng quyết định lô thuộc nhóm nào. Bằng chứng đến sau chỉ chuyển lô từ chưa đo sang đã đo, không thay đổi số lô đã xuất.",
  ],
  "trustworthy-baseline-visualize-a-revision-with-denominators": [
    "There are shipments in the denominator for coverage, so zero observed shipments gives zero coverage. There is no measured denominator for on-time performance, so that percentage is undefined, not zero.",
    "Có lô trên danh sách nên không có số đo nào thì độ bao phủ bằng 0. Tỷ lệ đúng hạn lại cần số lô đã đo làm mẫu số; mẫu số bằng 0 nên tỷ lệ này không xác định.",
  ],
  "trustworthy-baseline-reconcile-membership-in-two-dispatch-extracts": [
    "A removal and an addition can leave the same count, as can transfers in opposite directions. Match IDs and compare their hub fields before treating the roster as unchanged.",
    "Bỏ một lô và thêm một lô khác có thể giữ nguyên tổng; chuyển lô theo hai chiều cũng vậy. Ghép theo mã lô rồi so trường trung tâm xử lý trước khi kết luận danh sách không đổi.",
  ],
  "trustworthy-baseline-compare-same-dispatches-across-extract-revisions": [
    "This paired comparison fixes both the shipment and the promise. A changed promise can change classification even if the measured duration did not; report it separately.",
    "Phép so theo cặp giữ nguyên cả lô hàng lẫn cam kết. Nếu cam kết đổi, kết quả đúng hạn có thể đổi dù thời gian đo được như cũ. Hãy báo riêng trường hợp đó.",
  ],
  "trustworthy-baseline-verify-two-sources-before-counting": [
    "This audit requires matching measured durations. Both readings imply late delivery, but 145 and 150 are different values, so they are a conflict under this definition.",
    "Đợt đối soát này yêu cầu hai nguồn ghi cùng thời gian. Cả hai số đều cho thấy giao trễ, nhưng 145 khác 150 nên theo định nghĩa vẫn là xung đột.",
  ],
  "trustworthy-baseline-plot-distribution-of-verified-delivery-gaps": [
    "The cumulative curve at +15 counts every verified gap no greater than 15, including negative gaps and zero. Divide by verified dispatches, not by the entire roster.",
    "Đường tích lũy tại +15 tính mọi lô đã xác minh có độ trễ không quá 15 phút, kể cả giao sớm và đúng hạn. Mẫu số là số lô đã xác minh, không phải toàn bộ danh sách.",
  ],
  "trustworthy-baseline-compare-duration-and-outcome-verification-policies": [
    "The tolerance test has two requirements: durations must be at most two minutes apart, and their status must agree. A one-minute gap that crosses the promise fails the second test.",
    "Quy tắc có hai điều kiện: thời gian lệch không quá hai phút và kết luận đúng hạn phải giống nhau. Lệch một phút nhưng nằm hai phía của mốc cam kết thì không đạt điều kiện thứ hai.",
  ],
  "trustworthy-baseline-bound-fleet-on-time-performance-with-unresolved-shipments":
    [
      "The measured denominator is zero, so there is no observed rate. The roster is 20, so fleet performance could be 0/20 if all are late or 20/20 if all are on time.",
      "Chưa có lô nào được xác định kết quả nên không tính được tỷ lệ quan sát. Danh sách có 20 lô: toàn đội có thể đúng hạn 0/20 nếu tất cả trễ, hoặc 20/20 nếu tất cả đúng hạn.",
    ],
  "trustworthy-baseline-trace-fleet-bound-changes-across-evidence-revisions": [
    "Shipment-level changes can offset. Join the snapshots by stable ID and list each before-and-after state; unchanged totals alone cannot reveal a withdrawal paired with a new verification.",
    "Thay đổi ở từng lô có thể bù nhau. Ghép hai ảnh chụp theo mã ổn định rồi liệt kê trạng thái trước và sau. Tổng không đổi vẫn có thể che một kết quả bị rút và một kết quả mới được xác minh.",
  ],
  "trustworthy-baseline-identify-which-unresolved-groups-matter-for-a-fleet-target":
    [
      "Even the best outcomes outside B are not enough if all three in B are late. Finding one on-time shipment at B removes that obstacle, but does not settle the outcomes outside B.",
      "Ngay cả khi các lô ngoài B đều đúng hạn, mục tiêu vẫn không đạt nếu cả ba lô ở B đều trễ. Tìm được một lô đúng hạn ở B chỉ gỡ điều kiện cản trở đó, chưa xác định kết quả ngoài B.",
    ],
  "trustworthy-baseline-hand-off-and-independently-rerun-a-local-verification-report":
    [
      "Equal totals can come from different inputs. Record that the output matched but the input fingerprint did not; the mismatch does not identify which row or outcome differs.",
      "Hai đầu vào khác nhau vẫn có thể cho cùng tổng. Ghi rõ kết quả khớp nhưng mã băm đầu vào không khớp; chỉ từ mã băm chưa biết dòng hay kết quả nào đã đổi.",
    ],
  "trustworthy-baseline-audit-proof-arrival-at-equal-dispatch-ages": [
    "Changing the age threshold can remove recent dispatches from the eligible population. The share can rise through a smaller denominator without any newly verified shipment.",
    "Đổi ngưỡng tuổi lô có thể loại các lô vừa xuất khỏi tập đủ điều kiện. Tỷ lệ tăng có thể do mẫu số nhỏ đi, không phải vì có thêm lô được xác minh.",
  ],
  "trustworthy-baseline-reconcile-a-candidate-with-a-local-hub-shift-baseline":
    [
      "The fleet total can hide discrepancies in opposite directions across shifts. The report includes shift-level claims, so reconcile those rows before release.",
      "Chênh lệch trái chiều giữa các ca có thể triệt tiêu ở tổng toàn đội. Báo cáo có kết quả theo ca nên cần đối soát những dòng đó trước khi phát hành.",
    ],
  "local-and-distributed-storage-blocks-and-spark-tasks": [
    "HDFS block locations and replicas describe stored bytes. Spark shuffle partitions describe work and exchanged records; report rows describe the final analytical result.",
    "Vị trí khối và bản sao HDFS mô tả nơi lưu byte. Phân vùng shuffle của Spark mô tả công việc và dữ liệu trao đổi; các dòng báo cáo là kết quả sau phân tích.",
  ],
  "local-and-distributed-explain-before-running": [
    "Grouping reduces the output to a small number of hub rows before sending it to the driver. Collecting the original shipments would send every row; collect itself does not impose a size limit.",
    "Phép gom nhóm rút dữ liệu xuống ít dòng theo trung tâm rồi mới gửi về driver. Nếu thu cả bảng gốc, mọi dòng đều được chuyển; collect không tự giới hạn kích thước.",
  ],
  "local-and-distributed-compare-shuffle-keys-and-partitions": [
    "Grouping by (hub, service) changes which records are combined, producing one row per pair. Changing shuffle partitions only changes how the computation is distributed.",
    "Gom theo cặp (trung tâm, dịch vụ) làm đổi các bản ghi được gộp, tạo một dòng mỗi cặp. Đổi số phân vùng shuffle chỉ đổi cách phân phối việc tính.",
  ],
  "local-and-distributed-trace-materialized-reuse-and-release": [
    "The plan shows a cache-backed reader is available. Only runtime evidence after an action shows materialized partitions, later reuse and any reads still needed.",
    "Kế hoạch cho thấy có thể đọc từ bộ nhớ đệm. Muốn biết phân vùng nào đã được tạo, đã dùng lại hay vẫn phải đọc nguồn, cần xem bằng chứng lúc chạy sau một action.",
  ],
  "local-and-distributed-compare-adaptive-plans-after-action": [
    "AQE can complete without coalescing partitions. The final plan shows the optimization was not applied here, not that adaptive execution failed or that the underlying rows changed.",
    "AQE có thể chạy xong mà không gộp phân vùng. Kế hoạch cuối chỉ cho thấy lần này không dùng bước tối ưu đó, không chứng minh AQE thất bại hay dữ liệu gốc đổi.",
  ],
  "local-and-distributed-measure-occupied-partitions-after-filtering": [
    "Repartitioning without the constant key can spread rows across slots. Hashing one repeated label sends those rows together; filtering and the number of nonempty slots are separate from the business totals.",
    "Phân vùng lại mà không dùng khóa hằng có thể chia dòng ra nhiều ô. Băm cùng một nhãn dồn chúng vào một nơi. Số ô có dữ liệu không phải số dòng nghiệp vụ.",
  ],
  "local-and-distributed-trace-a-retried-spark-task": [
    "Attempt 1 failed; the accepted retry provided the partition result. Task attempts can repeat, so counting all attempts as separate business output would double count.",
    "Lần chạy đầu thất bại; lần chạy lại được chấp nhận mới cung cấp kết quả phân vùng. Một tác vụ có thể chạy nhiều lần; tính mỗi lần như một đầu ra độc lập sẽ đếm trùng.",
  ],
  "local-and-distributed-distinguish-lineage-cache-and-local-checkpoint": [
    "A local checkpoint can truncate lineage using executor-local storage. It does not write and verify a durable report version or change the pointer used by readers.",
    "Checkpoint cục bộ có thể cắt chuỗi phụ thuộc nhờ dữ liệu lưu tại executor. Nó không ghi và xác minh một bản báo cáo bền vững, cũng không đổi con trỏ mà người đọc dùng.",
  ],
  "local-and-distributed-compare-source-rows-and-task-bytes": [
    "Equal row counts can hide variable-width source records. The byte counter proves a difference in input volume, not an equal difference in runtime or network traffic.",
    "Cùng số dòng vẫn có thể đọc các bản ghi dài ngắn khác nhau. Bộ đếm byte cho thấy dung lượng đầu vào khác, chưa chứng minh thời gian chạy hay lưu lượng mạng chênh đúng theo tỷ lệ đó.",
  ],
  "local-and-distributed-separate-shuffle-traffic-from-task-spill": [
    "Positive disk spill is direct evidence that a task wrote spill data. Shuffle reads measure exchanged data and can be large even without any spill.",
    "Bộ đếm ghi tràn ra đĩa lớn hơn 0 là bằng chứng trực tiếp tác vụ đã ghi dữ liệu tràn. Byte đọc shuffle đo dữ liệu trao đổi và có thể lớn dù không ghi tràn.",
  ],
  "local-and-distributed-measure-partial-aggregation-before-shuffle": [
    "Positive shuffle bytes establish that shuffle data was written. A zero spill counter only says no disk spill was recorded; it does not describe where all shuffle blocks lived.",
    "Số byte shuffle dương cho thấy đã ghi dữ liệu shuffle. Bộ đếm tràn bằng 0 chỉ nói không ghi nhận tràn ra đĩa; không cho biết mọi khối shuffle được lưu ở đâu.",
  ],
  "local-and-distributed-combine-counts-not-rates": [
    "Add the on-time and measured counts separately for the pooled rate. Add measured and total counts separately for coverage. Rounded percentages do not preserve the original denominators.",
    "Cộng riêng số đúng hạn và số đã đo để tính tỷ lệ chung. Cộng riêng số đã đo và tổng số lô để tính độ bao phủ. Phần trăm đã làm tròn làm mất thông tin mẫu số gốc.",
  ],
  "local-and-distributed-merge-distinct-keys-not-distinct-counts": [
    "One customer appears in both NORTH batches. Summing local distinct counts counts that person twice; merge the known ID sets before counting.",
    "Một khách hàng xuất hiện trong cả hai lô dữ liệu NORTH. Cộng số khách riêng của từng lô sẽ đếm người đó hai lần; cần hợp nhất các mã đã biết rồi mới đếm.",
  ],
  "local-and-distributed-calculate-percentiles-from-pooled-data": [
    "Merged minute frequencies reconstruct the pooled ordering, including ties. Batch medians and row counts cannot tell where the target pooled rank falls.",
    "Gộp tần số theo từng số phút khôi phục thứ tự của mẫu chung, kể cả giá trị trùng. Chỉ có trung vị và số dòng từng đợt thì không biết thứ hạng cần tìm rơi vào giá trị nào.",
  ],
  "local-and-distributed-audit-approximate-distinct-counts": [
    "A lower relative standard deviation requests a more precise estimate, not a guarantee on the side of a threshold. Near the cutoff, check the exact count before deciding.",
    "Giảm độ lệch chuẩn tương đối là yêu cầu ước lượng chính xác hơn, không bảo đảm kết quả nằm đúng phía ngưỡng. Gần ngưỡng, cần đếm chính xác trước khi quyết định.",
  ],
  "local-and-distributed-validate-a-quantile-by-rank-and-decision": [
    "Rank tolerance limits how far the estimate can move in the ordering. A small shift in rank can span a large time gap, so inspect the values at the rank bounds before interpreting minutes.",
    "Dung sai thứ hạng giới hạn vị trí trong danh sách sắp xếp. Lệch ít bậc vẫn có thể chênh nhiều phút. Hãy xem giá trị ở hai đầu khoảng hạng trước khi diễn giải sai lệch theo phút.",
  ],
  "local-and-distributed-measure-and-split-skewed-work": [
    "Temporary buckets are useful only if merging them reconstructs the original on-time, measured and total counts per hub. A timing change alone does not establish equivalent results.",
    "Chia nhóm tạm chỉ hữu ích khi gộp lại được đúng các số đúng hạn, có đo và tổng số lô theo từng trung tâm. Thời gian chạy thay đổi không tự chứng minh kết quả tương đương.",
  ],
};
