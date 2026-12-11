import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { sqlPeriodUnit } from "./period-unit";

const situations = [
  item(
    "A payment was authorized on the last local day of May and posted on June 1. The report reconciles amounts entered into the ledger.|Một giao dịch được chấp thuận vào ngày cuối tháng 5 theo giờ địa phương và ghi sổ ngày 1/6. Báo cáo cần đối chiếu số tiền đã vào sổ.",
    "The payment belongs to June for this report.|Giao dịch thuộc tháng 6 trong báo cáo này.",
    "Use the posting timestamp for reporting membership.|Dựa vào thời điểm ghi sổ để xếp giao dịch vào tháng.",
    "Every report must assign a payment to its authorization month.|Mọi báo cáo đều phải đưa giao dịch vào tháng được chấp thuận.",
    "Compare the authorization time to the month's boundaries instead of the posting time.|So thời điểm chấp thuận với hai mốc của tháng thay cho thời điểm ghi sổ.",
  ),
  item(
    "Two timestamped rows represent the same instant, one written with a UTC offset of +00:00 and the other as local time with +07:00.|Hai dòng biểu diễn cùng một thời điểm: một dòng ghi giờ với độ lệch +00:00, dòng kia ghi giờ địa phương với +07:00.",
    "Their clock fields can differ while their instants are equal.|Giờ hiển thị có thể khác nhau dù đó là cùng một thời điểm.",
    "Parse them as timestamptz values before comparing the instants.|Đọc cả hai thành timestamptz trước khi so sánh thời điểm.",
    "Different clock fields prove the events happened at different instants.|Giờ hiển thị khác nhau chứng minh hai sự kiện xảy ra ở hai thời điểm khác nhau.",
    "Discard both offsets and compare only the clock readings to establish equality of instants.|Bỏ cả hai độ lệch và chỉ so giờ hiển thị để xác định hai thời điểm có trùng nhau không.",
  ),
  item(
    "A reporting team uses posted_at BETWEEN start_at AND end_at. The end of July is also the start of August.|Nhóm báo cáo dùng posted_at BETWEEN start_at AND end_at. Mốc cuối tháng 7 đồng thời là mốc đầu tháng 8.",
    "An event at the shared endpoint can appear in both monthly reports.|Giao dịch đúng mốc chung có thể vào cả hai báo cáo tháng.",
    "Use >= for the start predicate and < for the end predicate.|Dùng >= cho mốc đầu và < cho mốc cuối.",
    "BETWEEN excludes the upper boundary for timestamps.|BETWEEN không tính mốc cuối khi so sánh thời điểm.",
    "Use <= for the upper boundary and keep >= for the next month's start.|Giữ <= ở mốc cuối và >= ở mốc đầu tháng tiếp theo.",
  ),
  item(
    "A predicate includes the last day only up to 23:59:59. The source stores fractional seconds.|Điều kiện lọc chỉ lấy ngày cuối đến 23:59:59. Dữ liệu nguồn lưu cả phần lẻ của giây.",
    "Events later than 23:59:59 can still belong to that same day.|Giao dịch sau 23:59:59 vẫn có thể thuộc ngày đó.",
    "Use the next day's midnight as an exclusive end instead of guessing the last representable instant.|Dùng 0 giờ ngày sau làm mốc cuối không được tính, thay vì đoán thời điểm cuối cùng mà kiểu dữ liệu lưu được.",
    "Any event after 23:59:59 must be on the next calendar date.|Mọi sự kiện sau 23:59:59 đều đã sang ngày tiếp theo.",
    "Round all source timestamps upward to whole seconds before assigning the calendar day.|Làm tròn lên từng thời điểm nguồn đến giây nguyên trước khi xếp vào ngày.",
  ),
  item(
    "The report uses Ho Chi Minh City time, but the query starts the month at 00:00 UTC on the first calendar day.|Báo cáo theo giờ Thành phố Hồ Chí Minh, nhưng truy vấn bắt đầu từ 0 giờ UTC ngày đầu tháng.",
    "That UTC boundary is later than local midnight, so the report can miss early local transactions.|Mốc UTC này đến sau 0 giờ địa phương nên báo cáo có thể bỏ sót giao dịch đầu tháng tại địa phương.",
    "Interpret both local midnights in Asia/Ho_Chi_Minh and compare the resulting instants.|Diễn giải cả hai mốc 0 giờ theo Asia/Ho_Chi_Minh rồi dùng các thời điểm vừa tính để so sánh.",
    "Midnight UTC is also midnight in Ho Chi Minh City.|0 giờ UTC cũng là 0 giờ tại Thành phố Hồ Chí Minh.",
    "Change the output display label to local time but keep the existing UTC filter.|Đổi nhãn hiển thị sang giờ địa phương nhưng giữ nguyên bộ lọc UTC.",
  ),
  item(
    "A named reporting zone changes offset halfway through a calendar month. An analyst adds the number of days in that month multiplied by 24 hours to the start instant.|Độ lệch UTC của múi giờ báo cáo đổi giữa tháng. Người phân tích lấy số ngày của tháng nhân 24 giờ rồi cộng vào thời điểm bắt đầu.",
    "The computed end may not be local midnight at the start of the next month.|Mốc cuối tính theo cách đó có thể không đúng 0 giờ đầu tháng sau theo giờ địa phương.",
    "Build each local calendar boundary first and convert each separately in the named zone.|Tạo riêng từng mốc theo lịch địa phương rồi đổi từng mốc theo tên múi giờ.",
    "An offset change does not affect elapsed time between local month boundaries.|Thay đổi độ lệch UTC không ảnh hưởng số giờ thực giữa hai mốc tháng địa phương.",
    "Reuse the offset at the start to interpret both calendar boundaries.|Dùng độ lệch ở đầu tháng để diễn giải cả hai mốc địa phương.",
  ),
  item(
    "A row is marked posted but posted_at is NULL. The report is based on the period in which posting occurred.|Một dòng được đánh dấu đã ghi sổ nhưng posted_at là NULL. Báo cáo dựa vào kỳ xảy ra việc ghi sổ.",
    "Membership in the period cannot be established for this row.|Chưa thể xác định dòng này có thuộc kỳ báo cáo hay không.",
    "Keep the row out of the period result and log it as a missing-time exception.|Không đưa dòng này vào kết quả của kỳ và ghi nhận riêng là giao dịch thiếu thời điểm.",
    "A posted status identifies the calendar month without the time field.|Trạng thái đã ghi sổ đủ để xác định tháng dù không có trường thời gian.",
    "Fill in the first instant of the report month for every missing posting time.|Thay mọi thời điểm ghi sổ còn thiếu bằng mốc đầu kỳ đang báo cáo.",
  ),
  item(
    "A PostgreSQL query shows one timestamptz value differently after the analyst changes the session timezone, but the underlying row is unchanged.|Sau khi người phân tích đổi múi giờ của phiên PostgreSQL, cùng một giá trị timestamptz hiển thị khác đi nhưng dòng dữ liệu không đổi.",
    "The display changed, not the instant captured by the stored value.|Chỉ cách hiển thị thay đổi, còn thời điểm đã lưu vẫn giữ nguyên.",
    "Use AT TIME ZONE 'UTC' on the timestamptz when a stable UTC display is needed.|Dùng AT TIME ZONE 'UTC' trên timestamptz nếu cần hiển thị nhất quán theo UTC.",
    "Changing the session setting rewrites the recorded instant.|Đổi cài đặt múi giờ của phiên làm thay đổi thời điểm đã lưu.",
    "Overwrite the timestamp after every session timezone change so its instant stays the same.|Ghi đè thời điểm mỗi khi đổi múi giờ của phiên để giữ nguyên thời điểm thực.",
  ),
  item(
    "On a fall clock-change day, two events display 01:20 locally, but their UTC timestamps are an hour apart.|Vào ngày đồng hồ chỉnh lùi, hai sự kiện cùng hiển thị 01:20 theo giờ địa phương, nhưng thời điểm UTC cách nhau một giờ.",
    "The repeated local clock reading does not imply a duplicate or an exact tie.|Giờ hiển thị lặp lại không chứng minh có dòng trùng hay hai sự kiện cùng thời điểm.",
    "Sort by the event instants, not by the local clock label.|Sắp theo thời điểm thực của sự kiện, không theo giờ hiển thị tại địa phương.",
    "The row with the larger ID must have happened later.|Dòng có mã lớn hơn chắc chắn xảy ra sau.",
    "Deduplicate the events using the shared local clock label alone.|Chỉ dựa vào giờ hiển thị trùng để xóa bớt sự kiện.",
  ),
  item(
    "A service promises a response within four elapsed hours. Its timestamps are stored as instants, and the local civil clock jumps forward during a case.|Dịch vụ cam kết phản hồi trong bốn giờ thực. Hệ thống lưu thời điểm xác định và đồng hồ địa phương được chỉnh tiến trong một ca.",
    "The difference between the local clock readings need not equal elapsed time.|Chênh lệch giữa hai giờ hiển thị không nhất thiết bằng thời gian thực đã trôi qua.",
    "Subtract the stored instants and compare the elapsed duration with four hours.|Lấy hai thời điểm đã lưu trừ nhau rồi so thời lượng thực với bốn giờ.",
    "The local calendar date difference determines whether four hours elapsed.|Chênh lệch ngày địa phương đủ để biết đã qua bốn giờ chưa.",
    "Remove timezone information and subtract only the local wall-clock fields.|Bỏ thông tin múi giờ và chỉ lấy hai giá trị giờ địa phương trừ nhau.",
  ),
] as const;

const match = pairs([
  [
    "A posting at the shared midnight belongs in the next month only.|Giao dịch đúng 0 giờ ở mốc chung chỉ thuộc kỳ sau.",
    "Inclusive start, exclusive end|Tính mốc đầu, không tính mốc cuối",
  ],
  [
    "The input is a clock reading with no known zone.|Đầu vào chỉ cho ngày giờ, chưa biết múi giờ.",
    "Timestamp without time zone|Timestamp không kèm múi giờ",
  ],
  [
    "The source value represents one instant, but its local display can change.|Giá trị nguồn biểu diễn một thời điểm thực, nhưng giờ hiển thị có thể thay đổi.",
    "Timestamp with time zone|Timestamp có múi giờ",
  ],
  [
    "The month starts at midnight according to a named timezone.|Tháng bắt đầu lúc 0 giờ theo tên múi giờ cho trước.",
    "Interpret the local boundary in the reporting zone|Diễn giải mốc địa phương theo múi giờ báo cáo",
  ],
  [
    "A payment has an eligible status but no recorded posting time.|Giao dịch có trạng thái đủ điều kiện nhưng chưa ghi thời điểm ghi sổ.",
    "Investigate as a time exception|Đưa vào danh sách kiểm tra thời điểm thiếu",
  ],
  [
    "Measure how many actual hours passed, even across a clock change.|Đo số giờ thực đã trôi qua dù có chỉnh đồng hồ.",
    "Subtract the stored instants|Lấy hai thời điểm đã lưu trừ nhau",
  ],
]);
const diagnose = [0, 2, 4, 6, 8, 9].map((index) => {
  const [evidence, , action] = situations[index]!;
  return [evidence, action] as const;
});
const ask = (evidence: Text, en: string, vi: string) =>
  p(`${evidence[0]} ${en}`, `${evidence[1]} ${vi}`);

export const sqlPeriodPool = analyticsPool(sqlPeriodUnit.id, {
  easy: [
    {
      key: "interpret",
      cases: situations.map(([evidence, fact, , wrong, wrongStep]) =>
        one(
          ask(evidence, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          fact,
          wrong,
          wrongStep,
          p(
            "No report needs to specify which local calendar it uses.",
            "Báo cáo không cần nói đang dùng lịch theo múi giờ nào.",
          ),
        ),
      ),
    },
    {
      key: "check",
      cases: situations.map(([evidence, , action, wrong, wrongStep]) =>
        one(
          ask(evidence, "Which action is suitable?", "Nên xử lý thế nào?"),
          action,
          wrongStep,
          wrong,
          p(
            "Discard all timestamps and use file order as a substitute.",
            "Bỏ mọi thời điểm và lấy thứ tự trong tệp để thay thế.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "audit",
      cases: situations.flatMap(
        ([evidence, fact, action, wrong, wrongStep]) => [
          both(
            ask(
              evidence,
              "Select the sound conclusion and the suitable action.",
              "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
            ),
            fact,
            action,
            wrong,
            wrongStep,
          ),
          both(
            ask(
              evidence,
              "Select the two statements or actions to reject.",
              "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
            ),
            wrong,
            wrongStep,
            fact,
            action,
          ),
        ],
      ),
    },
  ],
  hard: [
    {
      key: "audit-two-independent-reports",
      cases: situations.flatMap(([a, , aCheck, , aWrong], i) =>
        situations
          .slice(i + 1)
          .map(([b, , bCheck, , bWrong]) =>
            both(
              p(
                `Report A: ${a[0]} Report B: ${b[0]} Select a suitable action for each.`,
                `Báo cáo A: ${a[1]} Báo cáo B: ${b[1]} Chọn một cách xử lý cho mỗi báo cáo.`,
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

export const sqlPeriodReview = () =>
  composeAssessment(
    `${sqlPeriodUnit.id}-review`,
    [sqlPeriodPool],
    "SECTION_REVIEW",
  );
