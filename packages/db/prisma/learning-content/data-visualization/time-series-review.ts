import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  codePrompt,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { timeSeriesKey } from "./time-series-data";

const cases = [
  item(
    "The May row of a monthly orders file is absent, and the order count is unknown.|Tệp đơn hàng theo tháng thiếu dòng tháng 5 và chưa biết số đơn tháng đó.",
    "May is a missing period, not a measured zero.|Tháng 5 thiếu dữ liệu, không phải có số đơn bằng 0.",
    "Preserve May on the calendar and break the line where its value is unknown.|Giữ tháng 5 trên lịch và ngắt đường ở chỗ chưa có số liệu.",
    "The missing row proves no orders were recorded that month.|Dòng vắng chứng minh tháng đó không có đơn hàng.",
    "Replace the missing value with zero without checking the source.|Thay dữ liệu thiếu bằng 0 mà không kiểm tra nguồn.",
  ),
  item(
    "A cash report gives the ending bank balance and deposits received during each month.|Báo cáo tiền mặt có số dư ngân hàng cuối tháng và số tiền nộp vào trong từng tháng.",
    "The balance is a stock at a date; deposits are a flow over the month.|Số dư là giá trị tại một thời điểm; tiền nộp vào là số phát sinh trong tháng.",
    "Label the timing and units of both measures before comparing them.|Ghi thời điểm hay kỳ đo và đơn vị của cả hai chỉ tiêu trước khi so sánh.",
    "Summing the month-end balances produces the amount deposited.|Cộng các số dư cuối tháng cho ra số tiền đã nộp vào.",
    "Label both measures simply as the cash received that month.|Ghi cả hai chỉ tiêu là tiền nhận trong tháng.",
  ),
  item(
    "Annual observations are available for 2019, 2020 and 2024.|Có số liệu năm 2019, 2020 và 2024.",
    "The elapsed time from 2020 to 2024 is greater than from 2019 to 2020.|Khoảng thời gian 2020 đến 2024 dài hơn khoảng 2019 đến 2020.",
    "Put observations on a numerical year scale for elapsed-time comparison.|Dùng trục năm theo giá trị số để so khoảng thời gian.",
    "The two time gaps are identical because the observations occupy adjacent rows.|Hai khoảng thời gian bằng nhau vì các quan sát nằm ở các dòng liền nhau.",
    "Use equally spaced categories and interpret every segment as a one-year change.|Đặt các năm cách đều và đọc mọi đoạn như thay đổi một năm.",
  ),
  item(
    "A trailing four-week mean needs four consecutive observed weeks. One week is missing.|Trung bình trượt bốn tuần cần đủ bốn tuần liên tiếp có số liệu. Có một tuần bị thiếu.",
    "A window containing that week has no complete-window mean.|Cửa sổ chứa tuần đó không có trung bình theo quy tắc đủ kỳ.",
    "Identify all affected endpoints instead of substituting an earlier recorded week.|Chỉ ra các mốc bị ảnh hưởng thay vì lấy một tuần có số liệu trước đó để thay.",
    "The four most recent nonmissing rows always represent four consecutive weeks.|Bốn dòng có số liệu gần nhất luôn là bốn tuần liên tiếp.",
    "Skip the missing row but still label the result as a complete consecutive-window mean.|Bỏ dòng thiếu rồi vẫn ghi kết quả là trung bình trên bốn tuần liên tiếp có đủ số.",
  ),
  item(
    "A centered three-month mean at June uses May, June and July.|Trung bình trượt ba tháng đặt giữa tháng 6 dùng tháng 5, 6 và 7.",
    "That centered value cannot be available at the end of June.|Giá trị đặt giữa đó chưa thể có vào cuối tháng 6.",
    "Use a trailing window for an indicator that must be available in June.|Dùng cửa sổ tính đến tháng 6 cho chỉ tiêu cần có ngay trong kỳ đó.",
    "The June label guarantees that none of the inputs are from later periods.|Nhãn tháng 6 bảo đảm không có đầu vào nào từ kỳ sau.",
    "Use the centered number in a historical simulation as if it were known at June's end.|Trong mô phỏng quá khứ, dùng giá trị đặt giữa như thể đã biết vào cuối tháng 6.",
  ),
  item(
    "A long moving average barely shows a short-lived service interruption.|Đường trung bình trượt dài gần như không hiện một đợt gián đoạn ngắn.",
    "A longer window can smooth away meaningful short events.|Cửa sổ dài có thể làm mờ sự kiện ngắn nhưng quan trọng.",
    "Show the observed values and explain the chosen window.|Hiện các giá trị quan sát và giải thích cách chọn cửa sổ.",
    "The flat average proves the interruption did not occur.|Đường trung bình ít thay đổi chứng minh không có gián đoạn.",
    "Hide the raw series and claim that no interruption is visible in any data.|Ẩn chuỗi gốc rồi nói không có dữ liệu nào cho thấy gián đoạn.",
  ),
  item(
    "Two small multiples have different y-limits, and one line looks twice as steep.|Hai ô biểu đồ dùng giới hạn trục y khác nhau; một đường trông dốc gấp đôi.",
    "Apparent steepness alone does not determine which absolute change is larger.|Chỉ nhìn độ dốc không xác định được mức thay đổi tuyệt đối ở đâu lớn hơn.",
    "Use the same time and count scales to compare absolute changes across panels.|Dùng cùng thang thời gian và số lượt để so mức thay đổi tuyệt đối giữa các ô.",
    "The steeper-looking line necessarily has twice the absolute growth.|Đường trông dốc hơn chắc chắn có mức tăng tuyệt đối gấp đôi.",
    "Hide the tick labels so the slope comparison looks simpler.|Giấu các mốc trục để việc so độ dốc trông đơn giản hơn.",
  ),
  item(
    "One sales channel has a zero count in the proposed base month.|Một kênh bán hàng có số lượt bằng 0 trong tháng dự kiến dùng làm gốc.",
    "A base-100 index cannot be computed for that channel with this base.|Không tính được chỉ số gốc 100 cho kênh đó theo mốc này.",
    "Choose a documented common positive base, or compare raw counts instead.|Chọn kỳ gốc chung có số dương và ghi rõ, hoặc so bằng số lượt gốc.",
    "A zero base yields a valid index whenever the next value is positive.|Kỳ gốc bằng 0 vẫn cho chỉ số hợp lệ nếu kỳ sau có số dương.",
    "Add one to the denominator without saying the definition has changed.|Tự cộng 1 vào mẫu số mà không nói định nghĩa đã thay đổi.",
  ),
  item(
    "Branch A has a September index of 150 and branch B has 120, each with January = 100.|Chỉ số tháng 9 của chi nhánh A là 150, của B là 120, đều lấy tháng 1 bằng 100.",
    "Branch A grew faster relative to its own January level.|Chi nhánh A tăng nhanh hơn so với mức tháng 1 của chính mình.",
    "Check raw counts before concluding which branch added more units.|Xem số lượt gốc trước khi kết luận chi nhánh nào tăng nhiều lượt hơn.",
    "Branch A must have added exactly 30 more units than B.|Chi nhánh A chắc chắn tăng nhiều hơn B đúng 30 lượt.",
    "Read the index numbers directly as September unit totals.|Đọc hai chỉ số như tổng số lượt tháng 9.",
  ),
  item(
    "A newly recovered April count lies between an unchanged January base and September endpoint.|Số liệu tháng 4 vừa được bổ sung nằm giữa tháng 1 làm gốc và tháng 9; hai mốc này không đổi.",
    "Complete windows containing April may change, but the September index need not.|Các cửa sổ đủ kỳ chứa tháng 4 có thể đổi, nhưng chỉ số tháng 9 không nhất thiết đổi.",
    "Recompute affected windows using the new observation and check the unchanged base and endpoint.|Tính lại các cửa sổ bị ảnh hưởng rồi xác nhận kỳ gốc và kỳ cuối vẫn giữ nguyên.",
    "Every later index value must change because the series now has another observation.|Mọi chỉ số các tháng sau đều phải đổi vì chuỗi có thêm quan sát.",
    "Discard the new report because it does not change the last index value.|Bỏ báo cáo mới vì nó không làm đổi chỉ số cuối kỳ.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const match = pairs([
  [
    "End-of-month inventory|Tồn kho cuối tháng",
    "Stock at a date|Giá trị đo tại một thời điểm",
  ],
  [
    "Requests completed during the month|Yêu cầu xử lý xong trong tháng",
    "Flow over a period|Lượng phát sinh trong một kỳ",
  ],
  [
    "A break at a reporting month|Đường đứt tại một tháng báo cáo",
    "Expected but unobserved value|Kỳ nằm trong lịch nhưng thiếu số liệu",
  ],
  [
    "Index at 125 with base 100|Chỉ số 125 với gốc 100",
    "25% above the base value|Cao hơn mức gốc 25%",
  ],
  [
    "Trailing three-month window|Cửa sổ ba tháng tính đến kỳ hiện tại",
    "End month and the preceding two months|Tháng cuối và hai tháng liền trước",
  ],
  [
    "Center-aligned three-month window|Cửa sổ ba tháng đặt giữa",
    "Marked month and its adjacent months|Tháng ghi nhãn và hai tháng kề bên",
  ],
]);

export const timeSeriesPool = analyticsPool(timeSeriesKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, wrongAction]) =>
        one(
          ask(base, "Which reading is supported?", "Cách đọc nào có căn cứ?"),
          fact,
          wrong,
          wrongAction,
          p(
            "The plotted line provides exact values for all unobserved periods.",
            "Đường đã vẽ cho giá trị chính xác ở mọi kỳ không quan sát.",
          ),
        ),
      ),
    },
    {
      key: "repair",
      cases: cases.map(([base, , check, wrong, wrongAction]) =>
        one(
          ask(
            base,
            "What should the analyst do?",
            "Người phân tích nên làm gì?",
          ),
          check,
          wrongAction,
          wrong,
          p(
            "Remove time labels instead of checking the report.",
            "Bỏ nhãn thời gian thay vì kiểm tra báo cáo.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([base, fact, check, wrong, wrongAction]) => [
        both(
          ask(
            base,
            "Select the supported conclusion and appropriate action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          check,
          wrong,
          wrongAction,
        ),
        both(
          ask(
            base,
            "Select the two statements or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongAction,
          fact,
          check,
        ),
      ]),
    },
    {
      key: "repair-code",
      cases: [
        both(
          codePrompt(
            p(
              "Which two changes preserve gaps while requiring all three months?",
              "Hai thay đổi nào giữ chỗ thiếu và yêu cầu đủ số của ba tháng?",
            ),
            "values = [records.get(month, 0) for month in calendar]\nsummary = np.nanmean(values[-3:])",
          ),
          p(
            "Use NaN as the missing lookup value.",
            "Dùng NaN khi không tìm thấy số tháng.",
          ),
          p(
            "Calculate a mean only if all three consecutive inputs are observed.",
            "Chỉ tính trung bình nếu cả ba kỳ liên tiếp đều có số liệu.",
          ),
          p(
            "Remove every zero so the gaps are obvious.",
            "Bỏ mọi số 0 để chỗ trống dễ thấy.",
          ),
          p(
            "Drop all missing months before selecting the last three rows.",
            "Bỏ mọi tháng thiếu trước khi lấy ba dòng cuối.",
          ),
        ),
      ],
    },
  ],
  hard: [
    {
      key: "audit-two-series",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , checkB, , wrongB]) =>
            both(
              p(
                `Report A: ${a[0]} Report B: ${b[0]} Select one appropriate action per report.`,
                `Báo cáo A: ${a[1]} Báo cáo B: ${b[1]} Chọn một cách xử lý phù hợp cho mỗi báo cáo.`,
              ),
              check,
              checkB,
              wrong,
              wrongB,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose: cases
    .slice(0, 10)
    .filter((_, i) => [0, 3, 4, 6, 7, 8].includes(i))
    .map(([base, , check]) => [base, check]),
});

export const timeSeriesReview = () =>
  composeAssessment(
    `${timeSeriesKey}-review`,
    [timeSeriesPool],
    "SECTION_REVIEW",
  );
