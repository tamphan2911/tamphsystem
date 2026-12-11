import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { distributionsKey } from "./distributions-data";

const cases = [
  item(
    "Two histogram bins have equal counts but different widths.|Hai lớp histogram có cùng số lượt nhưng độ rộng khác nhau.",
    "Their areas should represent equal shares of the same sample.|Diện tích phải biểu thị tỷ trọng bằng nhau trong cùng mẫu.",
    "Divide each bin share by its own width to obtain its density height.|Chia tỷ trọng mỗi lớp cho độ rộng của lớp đó để tìm chiều cao mật độ.",
    "A larger width always represents more observations.|Lớp rộng hơn luôn có nhiều quan sát hơn.",
    "Use equal height across both bins and read their areas as exact shares.|Dùng cùng chiều cao ở hai lớp rồi đọc diện tích như tỷ trọng chính xác.",
  ),
  item(
    "One group uses narrow bins and the other uses wide bins for the same measure.|Một nhóm dùng lớp hẹp, nhóm kia dùng lớp rộng cho cùng chỉ tiêu.",
    "The binning choices can create apparent differences in shape.|Cách chia lớp có thể làm hai hình trông khác nhau dù dữ liệu không đổi.",
    "Compare both groups with common edges, units and axis ranges.|So hai nhóm bằng ranh giới lớp, đơn vị và khoảng trục chung.",
    "Different binning schemes do not influence how shape appears.|Cách chia lớp khác nhau không ảnh hưởng cách nhìn hình dạng.",
    "Omit the bin boundaries and compare only the tallest bars.|Bỏ ranh giới lớp rồi chỉ so cột cao nhất.",
  ),
  item(
    "A chart must show the observed fraction within 15 minutes, including exactly 15.|Biểu đồ cần cho tỷ lệ quan sát trong 15 phút, tính cả đúng 15 phút.",
    "A value exactly at 15 contributes to the cumulative level there.|Giá trị đúng 15 được tính vào mức tích lũy tại đó.",
    "Read the ECDF at 15 or count values <= 15 in the recorded sample.|Đọc ECDF tại 15 hoặc đếm giá trị <= 15 trong nhóm đã ghi.",
    "The cumulative fraction always excludes observations equal to its threshold.|Tỷ lệ tích lũy luôn loại giá trị bằng ngưỡng.",
    "Use only the height of the histogram bin containing 15 as the cumulative share.|Lấy riêng chiều cao cột chứa 15 làm tỷ lệ tích lũy.",
  ),
  item(
    "Twelve devices have exactly the same recorded lifetime.|Mười hai thiết bị có cùng tuổi thọ đã ghi.",
    "The empirical curve jumps by their combined share at that value.|Đường thực nghiệm tăng một bước bằng tỷ trọng gộp của chúng tại giá trị đó.",
    "Keep the ties and show one step that accounts for all twelve records.|Giữ các giá trị trùng và vẽ một bước tính đủ mười hai lượt.",
    "A cumulative empirical distribution cannot contain ties.|Phân bố tích lũy thực nghiệm không thể có giá trị trùng.",
    "Spread the lifetimes across adjacent values so the curve becomes smooth.|Rải tuổi thọ sang các giá trị gần đó để đường trơn hơn.",
  ),
  item(
    "A team wants to compare corresponding quantiles of two price distributions.|Nhóm muốn so các phân vị tương ứng của hai phân bố giá.",
    "The question concerns values at matching ranks, not a cumulative percentage at one price.|Câu hỏi về giá trị ở các vị trí phân vị tương ứng, không phải phần trăm tích lũy tại một giá.",
    "Use a Q–Q plot with the quantile values placed on the two axes.|Dùng đồ thị Q–Q với giá trị phân vị trên hai trục.",
    "A Q–Q plot puts cumulative probabilities on both axes by definition.|Đồ thị Q–Q mặc định dùng xác suất tích lũy trên cả hai trục.",
    "Read the vertical axis of a Q–Q plot as the percentage of cases below the displayed price.|Đọc trục dọc Q–Q như tỷ lệ trường hợp dưới mức giá hiển thị.",
  ),
  item(
    "One repair duration lies beyond the upper whisker of a 1.5-IQR box plot.|Một thời gian sửa chữa nằm ngoài râu trên của biểu đồ hộp theo quy tắc 1,5 IQR.",
    "The point is a candidate for inspection, not proof of a recording error.|Điểm cần được xem lại, nhưng chưa chứng minh lỗi ghi chép.",
    "Check its source and units, and retain it if it is a valid observation.|Kiểm tra nguồn và đơn vị, giữ nếu đó là quan sát hợp lệ.",
    "A whisker is the maximum observation regardless of the chosen convention.|Râu luôn đến giá trị lớn nhất bất kể quy ước.",
    "Delete all points beyond the whisker before deciding whether they are valid.|Xóa mọi điểm ngoài râu trước khi xác minh có hợp lệ không.",
  ),
  item(
    "Two wait groups have the same median but one has several extreme long waits.|Hai nhóm chờ có trung vị bằng nhau nhưng một nhóm có vài lượt rất lâu.",
    "Matching centers do not imply matching tails.|Vị trí trung tâm giống nhau không có nghĩa đuôi giống nhau.",
    "Report both a center and a tail measure and keep the extremes visible.|Báo cả chỉ tiêu trung tâm lẫn phần đuôi và giữ các điểm xa.",
    "Equal medians imply equal wait distributions.|Trung vị bằng nhau chứng minh hai phân bố chờ giống nhau.",
    "Hide extreme observations and report the median as a complete summary of risk.|Giấu các điểm xa rồi dùng trung vị như tóm tắt đầy đủ rủi ro.",
  ),
  item(
    "A service log has durations that are blank mainly on difficult cases. The plot excludes blanks.|Nhật ký dịch vụ thiếu thời gian chủ yếu ở ca khó. Biểu đồ loại các ô trống.",
    "The recorded distribution may not represent all cases.|Phân bố đã ghi có thể không đại diện toàn bộ ca.",
    "Report missing counts and qualify comparisons as comparisons among recorded cases.|Báo số lượt thiếu và nêu rõ chỉ so các ca đã ghi thời gian.",
    "Dropping blanks makes the remaining cases representative by definition.|Bỏ ô trống tự động làm các ca còn lại có tính đại diện.",
    "Convert every missing duration to an immediate response.|Đổi mọi thời gian thiếu thành phản hồi ngay.",
  ),
  item(
    "A smoothed density for a tiny sample appears to show two peaks after changing bandwidth.|Đường mật độ làm trơn của mẫu nhỏ có vẻ có hai đỉnh sau khi đổi độ làm trơn.",
    "The displayed peaks can depend on the bandwidth rather than stable sample structure.|Đỉnh hiển thị có thể do mức làm trơn, chưa chắc là đặc điểm ổn định của mẫu.",
    "Show the recorded dots and inspect the result under more than one bandwidth.|Hiển thị các điểm gốc và kiểm tra trên nhiều mức làm trơn.",
    "A second smooth peak proves that two population groups exist.|Đỉnh thứ hai chứng minh tổng thể có hai nhóm.",
    "Report the most dramatic bandwidth without showing counts or observations.|Chỉ báo hình ở mức làm trơn gây ấn tượng nhất, không ghi số lượt hay điểm gốc.",
  ),
  item(
    "A channel had no recorded waits, but it did have unrecorded requests.|Một kênh không có thời gian chờ nào được ghi nhưng có yêu cầu thiếu dữ liệu.",
    "There is no recorded denominator for its cumulative share.|Không có mẫu số quan sát để tính tỷ lệ tích lũy.",
    "Show the missing count and leave the observed share undefined.|Báo số lượt thiếu và để tỷ lệ quan sát là chưa xác định.",
    "No recording proves that no request exceeded the threshold.|Không có số liệu chứng minh không yêu cầu nào vượt ngưỡng.",
    "Label its chart with a measured 0% even though the observed sample is empty.|Ghi 0% như kết quả đo dù mẫu quan sát rỗng.",
  ),
] as const;

const match = pairs([
  [
    "Area represents the observed share across an interval.|Diện tích biểu thị tỷ trọng quan sát trong khoảng.",
    "Density histogram|Histogram mật độ",
  ],
  [
    "Vertical levels show the observed share at or below a threshold.|Mức theo trục dọc cho tỷ lệ quan sát không quá ngưỡng.",
    "ECDF|ECDF",
  ],
  [
    "Compare matching quantile values on the two axes.|So giá trị phân vị tương ứng trên hai trục.",
    "Q–Q plot|Đồ thị Q–Q",
  ],
  [
    "Length between the first and third quartiles.|Khoảng từ tứ phân vị thứ nhất tới thứ ba.",
    "Interquartile range|Khoảng tứ phân vị",
  ],
  [
    "Smooth the displayed distribution with a tunable parameter.|Làm trơn hình phân bố với tham số có thể điều chỉnh.",
    "Bandwidth|Độ làm trơn",
  ],
  [
    "Identify which entries had no measured duration.|Xác định dòng chưa ghi thời gian đo.",
    "Missing-value audit|Kiểm tra dữ liệu thiếu",
  ],
]);
const diagnose = [0, 1, 2, 5, 7, 8].map(
  (i) => [cases[i]![0], cases[i]![2]] as const,
);
const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
export const distributionsPool = analyticsPool(distributionsKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, wrongAction]) =>
        one(
          ask(base, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          fact,
          wrong,
          wrongAction,
          p(
            "The title alone establishes the data distribution.",
            "Chỉ tiêu đề là xác định được phân bố dữ liệu.",
          ),
        ),
      ),
    },
    {
      key: "correct",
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
            "Hide the units so that the differences are easier to compare.",
            "Giấu đơn vị để dễ so các chênh lệch.",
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
  ],
  hard: [
    {
      key: "audit-two-distributions",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , otherCheck, , otherWrong]) =>
            both(
              p(
                `Plot A: ${a[0]} Plot B: ${b[0]} Select a suitable action for each.`,
                `Hình A: ${a[1]} Hình B: ${b[1]} Chọn một cách xử lý phù hợp cho mỗi hình.`,
              ),
              check,
              otherCheck,
              wrong,
              otherWrong,
            ),
          ),
      ),
    },
  ],
  match,
  diagnose,
});
export const distributionsReview = () =>
  composeAssessment(
    `${distributionsKey}-review`,
    [distributionsPool],
    "SECTION_REVIEW",
  );
