import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { encodingsKey } from "./encodings-data";

const cases = [
  item(
    "Every row is a store-month. A point is drawn per row.|Mỗi dòng là một cửa hàng trong một tháng. Mỗi dòng được vẽ thành một điểm.",
    "Each mark represents a store-month, not one purchase.|Mỗi điểm đại diện một cửa hàng trong một tháng, không phải một lượt mua.",
    "State store-month as the unit and label the summarized measure.|Ghi rõ đơn vị quan sát là cửa hàng theo tháng và đặt nhãn cho chỉ tiêu đã tổng hợp.",
    "Every point must represent an individual purchase.|Mỗi điểm chắc chắn biểu diễn một lượt mua riêng.",
    "Label the point as a purchase without changing the data.|Gắn nhãn điểm là một lượt mua mà không đổi dữ liệu.",
  ),
  item(
    "A school identifier looks numeric, but its digits do not measure any school property.|Mã trường nhìn giống số, nhưng các chữ số không đo đặc điểm nào của trường.",
    "The identifier is categorical rather than a quantitative variable.|Mã trường là biến phân nhóm, không phải đại lượng.",
    "Use the identifier as a label rather than a continuous color scale input.|Dùng mã làm nhãn, không đưa vào thang màu liên tục.",
    "A larger code identifies a larger school.|Mã lớn hơn chỉ trường có quy mô lớn hơn.",
    "Use progressively darker colors to rank schools by the code.|Dùng màu ngày càng đậm để xếp hạng trường theo mã.",
  ),
  item(
    "A comparison encodes total output in bar length. The axis begins above zero and the full amounts are not marked.|Biểu đồ dùng độ dài cột để so tổng sản lượng. Trục bắt đầu trên 0 và không ghi giá trị đầy đủ.",
    "The visible length is not proportional to the full amount.|Độ dài nhìn thấy không tỷ lệ với toàn bộ sản lượng.",
    "Use zero-based bars and show the original values and units.|Dùng cột từ mốc 0 và cho biết giá trị gốc cùng đơn vị.",
    "Displayed lengths are exact ratios of the complete amounts regardless of baseline.|Dù mốc nào, tỷ số độ dài nhìn thấy cũng đúng bằng tỷ số sản lượng đầy đủ.",
    "Crop a higher baseline to make the lengths more faithful to total output.|Cắt trục ở mốc cao hơn để độ dài phản ánh sản lượng tốt hơn.",
  ),
  item(
    "Two reported rates differ slightly. The task is to show their positions near a target rather than to draw full magnitudes.|Hai tỷ lệ báo cáo chênh ít. Mục đích là xem vị trí của chúng quanh mục tiêu, không phải vẽ toàn bộ độ lớn.",
    "A position-based mark can display the local gap with an explicit axis.|Dấu vẽ theo vị trí có thể cho thấy chênh lệch gần mục tiêu trên trục ghi rõ.",
    "Use a clearly labeled dot plot with a narrow scale and the target marked.|Dùng biểu đồ điểm với trục hẹp ghi rõ và đánh dấu mục tiêu.",
    "Every chart of any kind must start its numeric axis at zero.|Mọi loại biểu đồ đều phải bắt đầu trục số ở 0.",
    "Crop the length bars and hide the axis labels to emphasize the difference.|Cắt chân cột và giấu nhãn trục để nhấn chênh lệch.",
  ),
  item(
    "Dollar amounts of 10, 20 and 40 lie on a log axis.|Các số tiền 10, 20 và 40 đô la được đặt trên trục log.",
    "The two adjacent gaps represent equal ratios, not equal dollar differences.|Hai khoảng liền nhau biểu thị tỷ số bằng nhau, không phải số đô la tăng bằng nhau.",
    "Label the log scale and interpret equal gaps as equal multiplicative changes.|Ghi rõ thang log và đọc đoạn dài bằng nhau là thay đổi cùng hệ số.",
    "Equal gaps between the marks prove that the dollar increments are equal.|Đoạn giữa các điểm dài bằng nhau chứng minh số đô la tăng bằng nhau.",
    "Report the same absolute increment for both gaps without inspecting the values.|Báo cả hai đoạn có cùng mức tăng tuyệt đối mà không xem số gốc.",
  ),
  item(
    "A dataset has returns that include exact zero and negative values. Someone proposes a standard log axis for all of them.|Dữ liệu lợi suất có cả số 0 và số âm. Có đề xuất đưa tất cả lên trục log chuẩn.",
    "The proposed transformation is undefined for those values.|Phép biến đổi đề xuất không xác định với các giá trị đó.",
    "Use a scale that can represent those observations or explain a justified transformation explicitly.|Chọn thang biểu diễn được các giá trị này hoặc giải thích rõ phép biến đổi có căn cứ.",
    "Standard logarithms preserve the position of zero and negative inputs.|Logarit chuẩn giữ được vị trí của số 0 và số âm.",
    "Silently drop nonpositive values and report the chart as complete.|Lặng lẽ bỏ số không dương rồi ghi biểu đồ gồm toàn bộ dữ liệu.",
  ),
  item(
    "A map encodes how far a measured rate is above or below a fixed quality target.|Bản đồ biểu diễn tỷ lệ cao hơn hoặc thấp hơn mục tiêu chất lượng cố định bao nhiêu.",
    "The target is a meaningful center for the color scale.|Mục tiêu là mốc giữa có ý nghĩa cho thang màu.",
    "Center a diverging scale at zero deviation and label both directions.|Đặt tâm thang phân kỳ ở độ lệch 0 và ghi rõ hai chiều.",
    "The midpoint must always equal the mean of the observed values.|Mốc giữa luôn phải bằng trung bình quan sát.",
    "Choose an arbitrary center to balance the number of regions on both sides.|Chọn mốc giữa tùy ý để số vùng hai phía bằng nhau.",
  ),
  item(
    "A graph distinguishes two series only with red and green lines.|Biểu đồ chỉ dùng đường đỏ và xanh lá để phân biệt hai chuỗi.",
    "The distinction is lost to some readers if hue is the only cue.|Một số người đọc không phân biệt được chuỗi nếu chỉ dựa vào màu.",
    "Add distinct line styles and direct labels or a clearly keyed legend.|Dùng kiểu đường khác nhau và gắn nhãn trực tiếp hoặc chú giải rõ.",
    "Any two different hues always remain distinguishable for all readers.|Hai màu khác nhau luôn phân biệt được với mọi người đọc.",
    "Remove all text and make the red line more saturated.|Bỏ mọi nhãn chữ và tăng độ bão hòa đường đỏ.",
  ),
  item(
    "Two panels show the same cost measure. Both axes use dollars, but the axis ranges differ and are not indicated.|Hai hình cùng vẽ chi phí bằng đô la nhưng dùng khoảng trục khác nhau mà không ghi rõ.",
    "Equal visual lengths across the panels may represent unequal costs.|Độ dài bằng nhau giữa hai hình có thể biểu thị chi phí khác nhau.",
    "Use a common scale for cross-panel magnitude comparisons and label units.|Dùng chung thang để so độ lớn giữa hai hình và ghi đơn vị.",
    "Equal units alone guarantee equal visual scale across panels.|Cùng đơn vị tự bảo đảm cùng thang biểu diễn.",
    "Remove both axes and let the reader compare panel lengths directly.|Bỏ cả hai trục và để người đọc so độ dài trực tiếp.",
  ),
  item(
    "Two branches have the same rate but very different numbers of eligible requests in one week.|Hai chi nhánh có cùng tỷ lệ nhưng số yêu cầu đến hạn trong tuần rất khác nhau.",
    "Equal rates do not mean equal counts or equal evidence about other weeks.|Tỷ lệ bằng nhau không có nghĩa số đếm bằng nhau hay bằng chứng về tuần khác như nhau.",
    "Place the numerator, denominator and week beside the displayed rate.|Đặt tử số, mẫu số và tuần cạnh tỷ lệ hiển thị.",
    "The rate by itself establishes equal service volumes and a lasting result.|Tỷ lệ tự chứng minh lượng yêu cầu bằng nhau và kết quả kéo dài.",
    "Hide the denominators and call the tie proof of equal long-run performance.|Giấu mẫu số rồi coi hai tỷ lệ bằng nhau chứng minh hiệu quả dài hạn giống nhau.",
  ),
] as const;

const match = pairs([
  [
    "What one source row represents.|Một dòng nguồn đại diện cho gì.",
    "Grain|Cấp dữ liệu",
  ],
  [
    "A property such as position, shape or hue carrying data.|Thuộc tính mang dữ liệu như vị trí, hình dạng hay màu.",
    "Visual channel|Kênh thị giác",
  ],
  [
    "Equal spacing represents equal differences in the original units.|Khoảng cách bằng nhau biểu thị chênh lệch bằng nhau theo đơn vị gốc.",
    "Linear scale|Thang tuyến tính",
  ],
  [
    "Equal spacing represents equal ratios of positive inputs.|Khoảng cách bằng nhau biểu thị tỷ số bằng nhau của các giá trị dương.",
    "Log scale|Thang logarit",
  ],
  [
    "A light-to-dark scale codes ordered values.|Dải đậm nhạt biểu diễn đại lượng có thứ tự.",
    "Sequential color|Màu tuần tự",
  ],
  [
    "A meaningful reference separates two directions of departure.|Mốc có ý nghĩa phân tách hai chiều lệch.",
    "Diverging color|Màu phân kỳ",
  ],
]);
const diagnose = [0, 2, 4, 5, 7, 9].map(
  (i) => [cases[i]![0], cases[i]![2]] as const,
);
const question = (caseText: Text, en: string, vi: string) =>
  p(`${caseText[0]} ${en}`, `${caseText[1]} ${vi}`);
export const encodingsPool = analyticsPool(encodingsKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, answer, , wrong, wrongAction]) =>
        one(
          question(
            base,
            "Which conclusion follows?",
            "Kết luận nào có căn cứ?",
          ),
          answer,
          wrong,
          wrongAction,
          p(
            "A more decorative background resolves the interpretation.",
            "Thêm nền trang trí sẽ giải quyết cách diễn giải.",
          ),
        ),
      ),
    },
    {
      key: "correct",
      cases: cases.map(([base, , action, wrong, wrongAction]) =>
        one(
          question(
            base,
            "What should the analyst do?",
            "Người phân tích nên làm gì?",
          ),
          action,
          wrong,
          wrongAction,
          p(
            "Keep the source and figure unchanged and replace the title with a less specific one.",
            "Giữ nguyên dữ liệu và hình, chỉ thay tiêu đề bằng một nhãn chung hơn.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: cases.flatMap(([base, fact, action, wrong, wrongAction]) => [
        both(
          question(
            base,
            "Select the defensible conclusion and the appropriate action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          action,
          wrong,
          wrongAction,
        ),
        both(
          question(
            base,
            "Select the two statements or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          wrongAction,
          fact,
          action,
        ),
      ]),
    },
  ],
  hard: [
    {
      key: "repair-two-charts",
      cases: cases.flatMap(([a, , aCheck, , aWrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , bCheck, , bWrong]) =>
            both(
              p(
                `Figure A: ${a[0]} Figure B: ${b[0]} Select one suitable action for each.`,
                `Hình A: ${a[1]} Hình B: ${b[1]} Chọn một cách xử lý cho mỗi hình.`,
              ),
              aCheck,
              bCheck,
              aWrong,
              bWrong,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose,
});

export const encodingsReview = () =>
  composeAssessment(
    `${encodingsKey}-review`,
    [encodingsPool],
    "SECTION_REVIEW",
  );
