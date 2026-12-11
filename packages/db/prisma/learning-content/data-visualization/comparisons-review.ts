import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { comparisonsKey } from "./comparisons-data";

const cases = [
  item(
    "One help desk completed more tickets but also received many more eligible tickets.|Một bàn hỗ trợ hoàn tất nhiều phiếu hơn, nhưng cũng nhận nhiều phiếu thuộc phạm vi hơn hẳn.",
    "A completion count alone does not determine its completion rate.|Chỉ số phiếu hoàn tất chưa xác định được tỷ lệ hoàn tất.",
    "Show completed counts for volume and completed divided by eligible for the rate.|Dùng số phiếu hoàn tất cho khối lượng, và chia số hoàn tất cho số đủ điều kiện để tính tỷ lệ.",
    "A larger count guarantees a higher rate.|Số lượt cao hơn bảo đảm tỷ lệ cao hơn.",
    "Compare counts as percentages without stating a denominator.|So số lượt như tỷ lệ phần trăm mà không ghi mẫu số.",
  ),
  item(
    "A display must make it easy to locate the same store in revenue and volume views.|Bản trình bày cần giúp người đọc tìm cùng cửa hàng trong hình doanh thu và hình số lượt.",
    "If the axes independently reorder unlabeled groups, row-to-row comparison is unreliable.|Nếu hai trục tự xếp lại các nhóm không nhãn, không thể tin phép so ngang theo dòng.",
    "Use a common store order and label the two different units.|Dùng chung thứ tự cửa hàng và ghi hai đơn vị khác nhau.",
    "Similar vertical positions identify the same store even when orders differ.|Cùng vị trí dọc xác định cùng cửa hàng dù thứ tự khác nhau.",
    "Sort independently and remove individual store names.|Sắp xếp riêng rồi bỏ nhãn từng cửa hàng.",
  ),
  item(
    "An incident record belongs to exactly one of resolved on time, resolved late, or still open.|Mỗi sự cố thuộc đúng một nhóm: xử lý đúng hạn, xử lý trễ hoặc chưa xong.",
    "The three outcomes can represent parts of one whole at the snapshot.|Ba nhóm có thể biểu diễn các phần của một tổng thể tại mốc chốt.",
    "Use those disjoint outcomes for a complete composition display.|Dùng ba nhóm không trùng để biểu diễn toàn bộ cơ cấu.",
    "An overlapping all-resolved category is a fourth disjoint part.|Nhóm mọi sự cố đã xử lý chồng lên hai nhóm khác nhưng vẫn là phần riêng không trùng.",
    "Stack all resolved on top of both resolved subtypes without changing the denominator.|Chồng toàn bộ đã xử lý lên trên cả hai nhóm con mà không đổi mẫu số.",
  ),
  item(
    "Two departments both reach the top of a normalized stack. One had 40 requests and the other had 400.|Hai phòng đều có cột chồng chuẩn hóa cao đến đỉnh. Một phòng có 40 yêu cầu, phòng kia 400.",
    "The height comparison describes the whole share of each department, not equal workloads.|Chiều cao cho thấy mỗi phòng có tổng tỷ trọng đầy đủ, không nói khối lượng bằng nhau.",
    "Show group totals beside the normalized figure or add a count chart.|Ghi tổng số yêu cầu bên cạnh hình chuẩn hóa hoặc thêm hình số lượt.",
    "Equal normalized heights prove the departments serve equal numbers of requests.|Cột chuẩn hóa cao bằng nhau chứng minh hai phòng có cùng số yêu cầu.",
    "Remove the group denominators to make the totals easier to compare.|Bỏ mẫu số từng nhóm để dễ so tổng số lượt.",
  ),
  item(
    "A decision depends on which group has the highest share of a middle segment in a stack.|Quyết định dựa vào nhóm nào có tỷ trọng phần giữa cột chồng cao nhất.",
    "The lower edge of that segment may differ across stacks.|Mốc dưới của phần đó có thể không giống nhau giữa các cột.",
    "Plot that share separately on a common position scale.|Vẽ riêng tỷ trọng đó trên cùng thang vị trí.",
    "Middle segments always start at the same baseline.|Các phần giữa luôn bắt đầu cùng một mốc.",
    "Increase color saturation and use that as the only comparison aid.|Tăng độ đậm của màu và dùng màu làm cách so duy nhất.",
  ),
  item(
    "A weekly arrival cohort is empty for one location.|Một địa điểm không có lượt đến nào trong tuần được xét.",
    "The outcome rate has a zero denominator and is undefined.|Tỷ lệ kết quả có mẫu số bằng 0 nên chưa xác định.",
    "Show no eligible arrivals and leave the rate undefined.|Ghi không có lượt đủ điều kiện và để tỷ lệ là chưa xác định.",
    "An empty cohort proves that the location's success rate is 0%.|Tập rỗng chứng minh tỷ lệ thành công của địa điểm là 0%.",
    "Place a measured zero on the rate axis without any annotation.|Đặt điểm 0% như giá trị đo được mà không chú thích.",
  ),
  item(
    "A network rate is requested for individual cases, but member sites have different sizes.|Cần tỷ lệ toàn mạng xét theo từng trường hợp, nhưng các điểm có quy mô khác nhau.",
    "An equal-site average can differ from the all-case rate.|Trung bình tính ngang nhau theo điểm có thể khác tỷ lệ trên mọi trường hợp.",
    "Sum eligible and successful counts separately, then divide the totals.|Cộng riêng số đủ điều kiện và số thành công, rồi lấy hai tổng chia nhau.",
    "The all-case rate must always equal the mean site rate.|Tỷ lệ trên mọi trường hợp luôn phải bằng trung bình tỷ lệ các điểm.",
    "Average percentages equally even when the question weights cases equally.|Lấy trung bình các tỷ lệ với trọng số bằng nhau dù câu hỏi cho mỗi trường hợp cùng trọng số.",
  ),
  item(
    "A provider leads overall but trails a peer in the online channel; their channel volumes differ.|Một đơn vị đứng trên khi tính chung nhưng thấp hơn đơn vị kia ở kênh trực tuyến; số lượt theo kênh của hai bên khác nhau.",
    "Pooling weights each channel by its local eligible count.|Khi gộp, trọng số mỗi kênh phụ thuộc số đủ điều kiện của kênh tại đơn vị đó.",
    "Show the within-channel rates and their denominators before interpreting the aggregate.|Trình bày tỷ lệ trong từng kênh cùng mẫu số trước khi diễn giải tỷ lệ gộp.",
    "An overall lead proves a lead in every channel.|Đứng trên khi tính chung chứng minh đứng trên ở từng kênh.",
    "Use the combined ranking to assign staff responsibility without further evidence.|Dùng thứ tự chung để quy trách nhiệm nhân viên mà không có thêm bằng chứng.",
  ),
  item(
    "An audit finds some transactions unclassified, but a chart's labeled parts currently add to less than the reported total.|Đợt kiểm tra phát hiện có giao dịch chưa phân loại; các phần đang vẽ cộng lại ít hơn tổng ghi trên hình.",
    "The displayed parts do not yet account for the reported denominator.|Các phần chưa bao phủ đủ mẫu số đã nêu.",
    "Disclose the unclassified group or revise the display scope and state the revised denominator.|Nêu riêng nhóm chưa phân loại hoặc đổi phạm vi và ghi rõ mẫu số mới.",
    "Missing categories cannot affect the whole being compared.|Thiếu nhóm không thể ảnh hưởng tổng thể đang được so.",
    "Scale the known parts to 100% and still label that as every transaction without explanation.|Chuẩn hóa phần đã biết thành 100% rồi vẫn ghi là toàn bộ giao dịch mà không giải thích.",
  ),
  item(
    "A reader needs the exact success shares of four routes for a threshold decision, not a rough impression of each whole.|Người đọc cần tỷ trọng thành công chính xác của bốn tuyến để xét ngưỡng, không chỉ nhìn sơ cơ cấu từng tuyến.",
    "Aligned positions make that single share easier to compare precisely than several near-equal slices.|Vị trí trên cùng trục giúp so một tỷ trọng chính xác hơn nhiều lát tròn gần bằng nhau.",
    "Use aligned dots with the threshold and exact denominators marked.|Dùng các điểm dóng chung trục, ghi ngưỡng và mẫu số chính xác.",
    "Several separate pies guarantee equal accuracy for comparing nearly equal shares.|Nhiều hình tròn riêng bảo đảm độ chính xác khi so tỷ trọng gần bằng nhau.",
    "Remove the threshold label and compare slice angles by eye alone.|Bỏ nhãn ngưỡng và chỉ so góc bằng mắt.",
  ),
] as const;

const match = pairs([
  [
    "Indicate how much work a location received in original units.|Cho biết một điểm tiếp nhận bao nhiêu việc theo đơn vị gốc.",
    "Count|Số lượt",
  ],
  [
    "Indicate completions relative to all eligible requests.|Cho biết phần hoàn tất so với mọi yêu cầu đủ điều kiện.",
    "Within-group rate|Tỷ lệ trong nhóm",
  ],
  [
    "Make each group reach 100% to inspect its outcome mix.|Cho mọi nhóm cao đến 100% để đọc cơ cấu.",
    "Normalized stack|Cột chồng chuẩn hóa",
  ],
  [
    "Preserve group size as well as its component counts.|Giữ cả quy mô nhóm và số lượt từng phần.",
    "Count stack|Cột chồng theo số lượt",
  ],
  [
    "Compute the share across cases by dividing combined counts.|Tính tỷ lệ trên mọi trường hợp bằng cách chia các tổng số đếm.",
    "Eligible-count weighting|Trọng số theo số đủ điều kiện",
  ],
  [
    "Compare one outcome's precise position across groups.|So vị trí chính xác của một kết quả giữa các nhóm.",
    "Aligned dot plot|Biểu đồ điểm trên cùng trục",
  ],
]);
const diagnose = [0, 2, 4, 5, 7, 8].map(
  (i) => [cases[i]![0], cases[i]![2]] as const,
);
const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
export const comparisonsPool = analyticsPool(comparisonsKey, {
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
            "Chart decoration alone establishes the underlying counts.",
            "Chỉ trang trí biểu đồ là xác định được số đếm gốc.",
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
            "Remove the exact values and rely on the chart title instead.",
            "Bỏ giá trị chính xác và chỉ dựa vào tiêu đề biểu đồ.",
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
      key: "audit-two-comparisons",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , otherCheck, , otherWrong]) =>
            both(
              p(
                `Figure A: ${a[0]} Figure B: ${b[0]} Select a suitable action for each.`,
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
export const comparisonsReview = () =>
  composeAssessment(
    `${comparisonsKey}-review`,
    [comparisonsPool],
    "SECTION_REVIEW",
  );
