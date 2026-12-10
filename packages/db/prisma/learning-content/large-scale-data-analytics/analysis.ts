import { alertGatesCoding } from "./alert-gates-coding";
import { readingAlertHoldout } from "./alert-holdout";
import { alertScoringCoding } from "./alert-scoring-coding";
import { readingAlertWorkload } from "./alert-workload";
import { alertWorkloadCoding } from "./alert-workload-coding";
import { allocationCoding } from "./allocation-coding";
import { readingAllocationRevisions } from "./allocation-revisions";
import { readingBusinessDay } from "./business-day";
import { chargeCoding } from "./charge-coding";
import { readingChargeShares } from "./charge-shares";
import { clockCoding } from "./clock-coding";
import { readingClockCoverage } from "./clock-coverage";
import { readingClock } from "./clock-windows";
import { b, sectionBrief } from "./contract";
import { correlationCoding } from "./correlation-coding";
import { readingHandoff } from "./dataframe-handoff";
import { readingDockSnapshots } from "./dock-snapshots";
import { readingDock } from "./dock-validation";
import { readingExplorationBrief } from "./exploration-brief";
import { followupCoding } from "./followup-coding";
import { readingFollowupSample } from "./followup-sample";
import { handoffCoding } from "./handoff-coding";
import { readingIndependentCohort } from "./independent-alert-cohort";
import { readingIncidentTriangulation } from "./incident-triangulation";
import { intervalCoding } from "./interval-coding";
import { readingIntervalCoverage } from "./interval-coverage";
import { readingJoin } from "./joins";
import { readingMeasurementBias } from "./measurement-bias";
import { readingMonitoringIntervals } from "./monitoring-intervals";
import { readingNestedItems } from "./nested-items";
import { readingNotebook } from "./notebook-lab";
import { readingObservationWindow } from "./observation-window";
import { readingPairedCapture } from "./paired-capture";
import { readingPairedInfluence } from "./paired-influence";
import { readingPairs } from "./paired-exploration";
import { routeCoding } from "./route-coding";
import { readingRowContract } from "./row-contract";
import { readingScanPanel } from "./scan-coverage-panel";
import { scanPanelCoding } from "./scan-panel-coding";
import { readingServiceRollup } from "./service-rollup";
import { snapshotCoding } from "./snapshot-coding";
import { sqlCoding } from "./sql-coding";
import { readingGrainParity } from "./sql-grain-parity";
import { sqlParityCoding } from "./sql-parity-coding";
import { readingRateMix } from "./sql-rate-mix";
import { readingSqlReport } from "./sql-report";
import { readingStratifiedPairs } from "./stratified-pairs";
import { readingTagBridge } from "./tag-bridge";
import { temporalCoding } from "./temporal-coding";
import { readingTemporalJoin } from "./temporal-join";
import { historyCoding } from "./window-coding";
import { readingWindowHistory } from "./window-history";

export const analyticsAnalysis = [
  {
    key: "dataframe-transforms",
    title: b(
      "Transformations and reliable joins",
      "Biến đổi dữ liệu và nối bảng không đếm trùng",
    ),
    lessons: [
      sectionBrief(
        b(
          "Before adding route information",
          "Trước khi bổ sung thông tin tuyến",
        ),
        [
          b(
            "Shipment grain, composite keys and reference uniqueness",
            "Mỗi vận đơn một dòng, khóa ghép và khóa không trùng trong bảng tra",
          ),
          b(
            "Keeping unmatched rows and finding their keys",
            "Giữ các dòng không khớp và tìm khóa của chúng",
          ),
          b(
            "Matched routes versus measured distances",
            "Phân biệt tuyến đã khớp với tuyến có quãng đường",
          ),
          b(
            "Select the route version effective at dispatch",
            "Chọn phiên bản tuyến có hiệu lực lúc điều phối",
          ),
          b(
            "Use only delivery outcomes available at the time of dispatch",
            "Chỉ dùng kết quả giao hàng đã biết lúc điều phối",
          ),
          b(
            "Input profiling, signed delivery gaps and verified exports",
            "Kiểm tra đầu vào, tính chênh lệch giao hàng có dấu và đọc lại tệp xuất",
          ),
          b(
            "Distinguish missing measurements from invalid ones and audit changes across extracts",
            "Phân biệt số đo bị thiếu với số đo sai và đối chiếu thay đổi giữa hai bản xuất",
          ),
          b(
            "Compare row and time windows, then audit readings against a changing schedule",
            "So sánh cửa sổ theo dòng và theo thời gian, rồi đối chiếu số đo với lịch thay đổi",
          ),
          b(
            "Resolve revisions in order and verify the output without losing repeated rows",
            "Chọn bản sửa theo đúng thứ tự và đối chiếu cả những dòng giống nhau trong đầu ra",
          ),
          b(
            "Reconcile nested items, preserve totals in integer allocations, and derive the local business date",
            "Đối chiếu danh sách mặt hàng, chia phí theo số nguyên đúng tổng và xác định ngày vận hành địa phương",
          ),
          b(
            "Merge overlapping intervals, audit many-to-many tags, and distinguish detail from subtotals",
            "Gộp khoảng chồng nhau, kiểm tra quan hệ nhiều-nhiều theo nhãn và phân biệt chi tiết với dòng tổng",
          ),
        ],
        b(
          "The dispatch team has shipment counts but wants distance by route. A duplicated reference key can inflate the report, while an inner join can hide exactly the orders with missing reference data.",
          "Nhóm điều phối đã có số đếm vận đơn nhưng muốn biết quãng đường theo tuyến. Khóa trùng ở bảng tra có thể làm tổng phình lên; nối trong lại có thể che mất chính những đơn thiếu thông tin tuyến.",
        ),
        b(
          "Check both input and output grain, use a left join and an anti join for different purposes, and write an audit whose counts remain correct on a different dataset.",
          "Kiểm tra đơn vị của mỗi dòng trước và sau khi nối, dùng nối trái và nối loại trừ cho hai mục đích khác nhau, rồi viết chương trình đối chiếu vẫn đúng với dữ liệu mới.",
        ),
      ),
      readingJoin,
      routeCoding,
      readingTemporalJoin,
      temporalCoding,
      readingWindowHistory,
      historyCoding,
      readingHandoff,
      handoffCoding,
      readingDock,
      readingDockSnapshots,
      snapshotCoding,
      readingClock,
      readingClockCoverage,
      clockCoding,
      readingAllocationRevisions,
      allocationCoding,
      readingRowContract,
      readingNestedItems,
      readingChargeShares,
      chargeCoding,
      readingBusinessDay,
      readingIntervalCoverage,
      intervalCoding,
      readingTagBridge,
      readingServiceRollup,
    ],
  },
  {
    key: "sql-and-exploration",
    title: b(
      "Spark SQL and exploratory analysis",
      "Spark SQL và phân tích khám phá",
    ),
    lessons: [
      sectionBrief(
        b(
          "Can two reports agree for the right reasons?",
          "Hai báo cáo có khớp đúng từng chỉ tiêu?",
        ),
        [
          b(
            "Group by hub and service without losing unmeasured shipments",
            "Nhóm theo điểm và dịch vụ mà không bỏ đơn thiếu số đo",
          ),
          b(
            "Compare SQL with DataFrame output",
            "Đối chiếu kết quả SQL với DataFrame",
          ),
          b(
            "Verify detail and subtotal rows independently, then compare rates at a common service mix",
            "Kiểm tra riêng dòng chi tiết và dòng tổng, rồi so tỷ lệ khi dùng cùng cơ cấu dịch vụ",
          ),
          b(
            "Separate reporting coverage from measured association",
            "Tách mức độ có dữ liệu khỏi mối liên hệ tính trên số đo",
          ),
          b(
            "Compare pooled and within-service associations and test sensitivity to an individual shipment",
            "So tương quan gộp với tương quan trong từng dịch vụ và kiểm tra độ nhạy với một vận đơn",
          ),
          b(
            "Audit unequal coverage and choose a sampling frame",
            "Đối chiếu mức độ có số đo giữa các nhóm và chọn danh sách lấy mẫu",
          ),
          b(
            "Find missing scan stages and compare capture methods on the same shipments",
            "Tìm lượt quét còn thiếu và so các cách ghi nhận trên cùng vận đơn",
          ),
          b(
            "Compare fixed observation windows and audit a stratified follow-up sample",
            "So các khoảng theo dõi cố định và kiểm tra mẫu xác minh phân tầng",
          ),
          b(
            "Compare explanations against independent sources and validate a frozen alert rule on later weeks",
            "Đối chiếu cách giải thích bằng nguồn độc lập và kiểm tra quy tắc cảnh báo đã chốt trên các tuần sau",
          ),
          b(
            "Show monitoring uncertainty and compare review workload with detection quality",
            "Trình bày độ bất định của chỉ tiêu giám sát và so khối lượng kiểm tra với khả năng phát hiện",
          ),
          b(
            "Investigate a weekly reporting anomaly in a notebook",
            "Dùng notebook điều tra một tuần có số liệu bất thường",
          ),
          b(
            "Validate rollout on an independent cohort and write a decision brief",
            "Kiểm tra điều kiện mở rộng trên đợt độc lập và viết bản đề xuất",
          ),
        ],
        b(
          "Dispatch wants the same figures from SQL and DataFrame pipelines. Its new question about distance and delivery time uses only shipments with both values, so the report must also show who was left out.",
          "Nhóm điều phối cần SQL và DataFrame cho cùng số liệu. Câu hỏi mới về quãng đường và thời gian chỉ dùng các đơn có đủ hai trường, nên báo cáo cũng phải chỉ rõ dữ liệu nào không được dùng.",
        ),
        b(
          "Write a grouped query, test both implementations on the same input, and explain a coefficient using its paired count rather than a causal claim.",
          "Viết truy vấn phân nhóm, chạy hai cách trên cùng đầu vào và giải thích hệ số kèm số đơn đủ dữ liệu, không suy thành quan hệ nhân quả.",
        ),
      ),
      readingSqlReport,
      sqlCoding,
      readingGrainParity,
      sqlParityCoding,
      readingRateMix,
      readingPairs,
      readingStratifiedPairs,
      correlationCoding,
      readingPairedInfluence,
      readingMeasurementBias,
      readingScanPanel,
      scanPanelCoding,
      readingPairedCapture,
      readingObservationWindow,
      readingFollowupSample,
      followupCoding,
      readingIncidentTriangulation,
      readingAlertHoldout,
      alertScoringCoding,
      readingMonitoringIntervals,
      readingAlertWorkload,
      alertWorkloadCoding,
      readingNotebook,
      readingIndependentCohort,
      alertGatesCoding,
      readingExplorationBrief,
    ],
  },
] as const;
