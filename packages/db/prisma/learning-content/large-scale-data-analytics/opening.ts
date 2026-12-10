import { readingAdaptivePlan } from "./adaptive-plan";
import { approxAuditCoding } from "./approx-audit-coding";
import { readingApproxCustomers } from "./approx-customers";
import { readingApproxRank } from "./approx-rank";
import { readingPlan } from "./architecture";
import { readingBatchReplay } from "./batch-replay";
import { boundedBackfillCoding } from "./bounded-backfill-coding";
import { readingBoundedBackfill } from "./bounded-backfill";
import { cohortCoding } from "./cohort-coding";
import { readingCohortCutoff } from "./cohort-cutoff";
import { shipmentBaseline } from "./baseline";
import { readingBaselineGroupAudit } from "./baseline-group-audit";
import { readingBaselineLag } from "./baseline-lag";
import { b, sectionBrief } from "./contract";
import { correctionLedgerCoding } from "./correction-ledger-coding";
import { readingCorrectionLedger } from "./correction-ledger";
import { readingCorrectionSnapshot } from "./correction-snapshot";
import { readingCoverage } from "./coverage";
import { readingDelayDistribution } from "./delay-distribution";
import { deliveryManifestCoding } from "./delivery-manifest-coding";
import { readingDeliveryManifest } from "./delivery-manifest";
import { readingDistinctMerge } from "./distinct-merge";
import { executionAuditCoding } from "./execution-audit-coding";
import { readingExecutionGrain } from "./execution-grain";
import { readingExecutionReuse } from "./execution-reuse";
import { readingExtractMembership } from "./extract-membership";
import { extractMembershipCoding } from "./extract-membership-coding";
import { readingExtractRateParity } from "./extract-rate-parity";
import { readingFleetBounds } from "./fleet-bounds";
import { fleetBoundsCoding } from "./fleet-bounds-coding";
import { readingFollowupPriority } from "./followup-priority";
import { followupPriorityCoding } from "./followup-priority-coding";
import { readingHdfs } from "./hdfs-storage";
import { incrementalCoding } from "./incremental-coding";
import { readingIncremental } from "./incremental-load";
import { scanCoding } from "./ingestion-coding";
import { ingestionGateCoding } from "./ingestion-gate-coding";
import { readingIngestionGate } from "./ingestion-gate";
import { readingIngestion } from "./ingestion";
import { readingParquetEvolution } from "./parquet-evolution";
import { readingParquetCompaction } from "./parquet-compaction";
import { layoutWorkloadCoding } from "./layout-workload-coding";
import { readingLayoutWorkload } from "./layout-workload";
import { readingLineageCheckpoint } from "./lineage-checkpoint";
import { partialsCoding, readingPartials } from "./partials";
import { partitionOccupancyCoding } from "./partition-occupancy-coding";
import { readingPartitionOccupancy } from "./partition-occupancy";
import { percentileFrequencyCoding } from "./percentile-frequency-coding";
import { readingPooledPercentiles } from "./pooled-percentiles";
import { readingRawText } from "./raw-text";
import { readingQuarantineReplay } from "./quarantine-replay";
import { rawTextCoding } from "./raw-text-coding";
import { replayCoding } from "./replay-coding";
import { readingRevisedFleetEvidence } from "./revised-fleet-evidence";
import { readingRevisionVisual } from "./revision-visual";
import { rowGroupPruningCoding } from "./row-group-pruning-coding";
import { readingRowGroupPruning } from "./row-group-pruning";
import { shipmentCoding } from "./shipments-coding";
import { readingShuffleWorkload } from "./shuffle-workload";
import { skewCoding } from "./skew-coding";
import { readingSkew } from "./skew-workshop";
import { sourceReconciliationCoding } from "./source-reconciliation-coding";
import { readingSourceReconciliation } from "./source-reconciliation";
import { readingStorage } from "./storage";
import { sqlReadiness } from "./sql-readiness";
import { readingUnitContract } from "./unit-contract";
import { taskAttemptCoding } from "./task-attempt-coding";
import { readingTaskBytes } from "./task-bytes";
import { readingTaskRetry } from "./task-retry";
import { readingTaskSpill } from "./task-spill";
import { readingVerificationHandoff } from "./verification-handoff";
import { readingVerificationPolicy } from "./verification-policy";

export const analyticsOpening = [
  {
    key: "trustworthy-baseline",
    title: b(
      "A trustworthy local baseline",
      "Đối chiếu kết quả trên dữ liệu nhỏ",
    ),
    lessons: [
      sectionBrief(
        b("What counts as on time?", "Thế nào là giao đúng hẹn?"),
        [
          b(
            "One row per shipment and an ID that keeps its leading zeros",
            "Mỗi vận đơn một dòng; mã giữ nguyên số 0 ở đầu",
          ),
          b(
            "Missing duration, measurement coverage and on-time rate",
            "Thời gian bị thiếu, mức độ có số đo và tỷ lệ đúng hẹn",
          ),
          b(
            "Two charts with separate denominators",
            "Hai biểu đồ với hai mẫu số khác nhau",
          ),
          b(
            "Freeze a dispatch week and compare its reporting revisions",
            "Cố định tuần điều phối rồi so các lần cập nhật báo cáo",
          ),
          b(
            "Audit changes in the dispatch roster and compare the same measured shipments",
            "Đối chiếu thay đổi danh sách điều phối và so cùng các đơn có số đo",
          ),
          b(
            "Reconcile two sources and chart the size of verified delays",
            "Đối chiếu hai nguồn và vẽ phân bố độ trễ đã xác nhận",
          ),
          b(
            "Compare verification rules and bound fleet performance without imputing unknown outcomes",
            "So quy tắc xác minh và tính cận tỷ lệ toàn bộ mà không tự điền kết quả chưa rõ",
          ),
          b(
            "Use revised evidence to reassess the decision and hand off a reproducible check",
            "Dùng bằng chứng đã cập nhật để xét lại kết luận và bàn giao bản kiểm tra có thể chạy lại",
          ),
          b(
            "Compare evidence arrival at equal dispatch ages and validate counts by hub and shift",
            "So thời điểm có bằng chứng ở cùng khoảng chờ và kiểm tra số đếm theo từng điểm-ca",
          ),
        ],
        b(
          "A courier needs a hub report that distinguishes delayed orders from unmeasured orders.",
          "Đơn vị vận chuyển cần báo cáo từng điểm, tách đơn giao trễ khỏi đơn chưa có số đo.",
        ),
        b(
          "Use a typed CSV to produce and chart a baseline, then write your own report for new inputs.",
          "Dùng CSV có kiểu dữ liệu rõ ràng để lập và vẽ báo cáo đối chiếu, rồi tự viết chương trình cho dữ liệu mới.",
        ),
      ),
      shipmentBaseline,
      readingCoverage,
      sqlReadiness,
      shipmentCoding,
      readingCohortCutoff,
      readingRevisionVisual,
      cohortCoding,
      readingExtractMembership,
      extractMembershipCoding,
      readingExtractRateParity,
      readingSourceReconciliation,
      readingDelayDistribution,
      sourceReconciliationCoding,
      readingVerificationPolicy,
      readingFleetBounds,
      fleetBoundsCoding,
      readingRevisedFleetEvidence,
      readingFollowupPriority,
      readingVerificationHandoff,
      readingBaselineLag,
      readingBaselineGroupAudit,
      followupPriorityCoding,
    ],
  },
  {
    key: "local-and-distributed",
    title: b(
      "From a local report to a Spark plan",
      "Từ báo cáo cục bộ đến kế hoạch chạy Spark",
    ),
    lessons: [
      sectionBrief(
        b("Where does the grouping happen?", "Dữ liệu được gom nhóm ở đâu?"),
        [
          b(
            "Hadoop storage blocks versus Spark execution partitions",
            "Khối lưu trữ Hadoop khác phân vùng thực thi Spark thế nào",
          ),
          b(
            "Driver, executor and partition responsibilities",
            "Vai trò của driver, tiến trình thực thi và phân vùng",
          ),
          b(
            "From a deferred plan to an Exchange and an action",
            "Từ kế hoạch chưa chạy đến bước trao đổi dữ liệu và lệnh thực thi",
          ),
          b(
            "Compare grouping keys, shuffle partitions and cache evidence",
            "So khóa nhóm, số phân vùng trao đổi và bằng chứng dùng bộ nhớ đệm",
          ),
          b(
            "Compare initial and final AQE plans and measure occupied partitions",
            "So kế hoạch AQE trước và sau khi chạy, rồi đo số phân vùng có dữ liệu",
          ),
          b(
            "Read task attempts and separate scan volume, shuffle traffic and disk spill",
            "Xem các lần chạy tác vụ và tách lượng đọc nguồn, lượng trao đổi và lượng ghi tạm",
          ),
          b(
            "Separate recomputation from local checkpointing",
            "Phân biệt tính lại dữ liệu với tạo checkpoint cục bộ",
          ),
          b(
            "Measure the partial results or raw records written by a shuffle",
            "Đo số kết quả tạm hoặc dòng thô được ghi để trao đổi",
          ),
          b(
            "Merging counts rather than averaging rates",
            "Gộp số đếm thay vì lấy trung bình tỷ lệ",
          ),
          b(
            "Merge distinct keys and exact frequencies rather than final statistics",
            "Gộp khóa không trùng và tần số chính xác thay vì gộp chỉ tiêu đã tính",
          ),
          b(
            "Validate approximate results and their decisions against exact references",
            "Đối chiếu kết quả gần đúng và kết luận với các mốc chính xác",
          ),
          b(
            "Diagnose partition skew and verify a two-stage aggregate",
            "Tìm phân vùng bị dồn dữ liệu và đối chiếu phép tổng hợp hai bước",
          ),
        ],
        b(
          "The small report works locally. The same rules must hold when one hub's rows are spread across partitions.",
          "Báo cáo nhỏ chạy được trên máy. Khi các dòng của cùng một điểm nằm rải ở nhiều phân vùng, quy tắc tính vẫn phải giữ nguyên.",
        ),
        b(
          "Locate the redistribution in a physical plan, then code a merger that preserves the right denominators.",
          "Xác định bước phân lại dữ liệu trong kế hoạch vật lý, rồi viết mã gộp kết quả mà vẫn giữ đúng mẫu số.",
        ),
      ),
      readingHdfs,
      readingPlan,
      readingExecutionGrain,
      readingExecutionReuse,
      executionAuditCoding,
      readingAdaptivePlan,
      readingPartitionOccupancy,
      partitionOccupancyCoding,
      readingTaskRetry,
      readingLineageCheckpoint,
      readingTaskBytes,
      readingTaskSpill,
      taskAttemptCoding,
      readingShuffleWorkload,
      readingPartials,
      partialsCoding,
      readingDistinctMerge,
      readingPooledPercentiles,
      percentileFrequencyCoding,
      readingApproxCustomers,
      readingApproxRank,
      approxAuditCoding,
      readingSkew,
      skewCoding,
    ],
  },
  {
    key: "ingestion-and-storage",
    title: b(
      "Reliable ingestion and columnar storage",
      "Kiểm tra dữ liệu đầu vào và lưu theo cột",
    ),
    lessons: [
      sectionBrief(
        b(
          "Know what you accept and what you read",
          "Biết dòng nào được nhận, phần nào cần đọc",
        ),
        [
          b(
            "Nested event fields and an explicit JSON schema",
            "Trường lồng trong sự kiện và lược đồ JSON khai báo trước",
          ),
          b(
            "The first test failure as an auditable rejection reason",
            "Lấy lỗi đầu tiên làm lý do loại có thể đối chiếu",
          ),
          b(
            "Extract typed fields from a raw scanner log",
            "Tách và khai báo kiểu trường từ nhật ký máy quét",
          ),
          b(
            "Reconcile retries and conflicting payloads after a schema change",
            "Đối chiếu bản gửi lặp và nội dung mâu thuẫn sau khi đổi lược đồ",
          ),
          b(
            "Commit each batch and its ledger together",
            "Ghi trọn vẹn dữ liệu và sổ theo dõi của từng lô",
          ),
          b(
            "Record corrections as new revisions and preserve the reader's snapshot",
            "Ghi bản sửa thành phiên bản mới và giữ dữ liệu đọc nhất quán",
          ),
          b(
            "Check feed units and audit quarantined rows before release",
            "Kiểm tra đơn vị theo nguồn và đối chiếu dòng bị loại trước khi công bố",
          ),
          b(
            "Verify expected file delivery and reprocess approved repairs once",
            "Đối chiếu tệp phải nhận và chỉ ghi bản sửa đã duyệt một lần",
          ),
          b(
            "Column selection and partition pruning in Parquet",
            "Chọn cột và bỏ qua phân vùng khi đọc Parquet",
          ),
          b(
            "Compare whole-file pruning for several query patterns",
            "So số tệp có thể bỏ qua với nhiều kiểu truy vấn",
          ),
          b(
            "Validate schema revisions and test row-group statistics",
            "Kiểm tra phiên bản lược đồ và thử thống kê nhóm dòng",
          ),
          b(
            "Verify value parity after compaction and bound historical repairs",
            "Đối chiếu giá trị sau khi gộp tệp và giới hạn phạm vi sửa lịch sử",
          ),
        ],
        b(
          "The source sends a typed scan record, but its contents can still be inconsistent. The reporting team needs both a reason count and an efficient way to read one hub's shipments.",
          "Nguồn gửi bản ghi quét đúng kiểu nhưng nội dung vẫn có thể mâu thuẫn. Nhóm báo cáo cần đếm từng lý do loại và chỉ đọc phần vận đơn của điểm đang xem.",
        ),
        b(
          "Classify records without erasing missing values. Inspect which files and columns a Parquet query needs, then write a classifier for new event inputs.",
          "Phân loại bản ghi mà không xóa dấu vết thiếu dữ liệu. Kiểm tra truy vấn Parquet cần tệp và cột nào, rồi tự viết chương trình phân loại sự kiện mới.",
        ),
      ),
      readingIngestion,
      readingUnitContract,
      readingIngestionGate,
      ingestionGateCoding,
      readingDeliveryManifest,
      deliveryManifestCoding,
      readingRawText,
      rawTextCoding,
      readingBatchReplay,
      replayCoding,
      readingIncremental,
      incrementalCoding,
      readingCorrectionLedger,
      readingCorrectionSnapshot,
      correctionLedgerCoding,
      readingQuarantineReplay,
      readingStorage,
      readingLayoutWorkload,
      layoutWorkloadCoding,
      readingParquetEvolution,
      readingRowGroupPruning,
      rowGroupPruningCoding,
      readingParquetCompaction,
      readingBoundedBackfill,
      boundedBackfillCoding,
      scanCoding,
    ],
  },
] as const;
