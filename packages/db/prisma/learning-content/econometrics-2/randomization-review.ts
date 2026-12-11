import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import {
  analyticsPool,
  both,
  one,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { randomizationKey } from "./randomization-data";

const cases = [
  item(
    "A training program randomly offers places, but some workers decline.|Chương trình đào tạo bốc thăm cấp suất học, nhưng một số lao động từ chối.",
    "Assignment can identify an effect of offering a place, not automatically the effect of attendance.|Phân bổ có thể nhận diện tác động của việc mời học, không tự động nhận diện tác động của việc đi học.",
    "Analyze outcomes by initial assignment and report attendance rates separately.|Phân tích theo nhóm phân ban đầu và báo riêng tỷ lệ đi học.",
    "Attendance is randomly assigned because the invitation was randomized.|Việc đi học được phân ngẫu nhiên vì thư mời được bốc thăm.",
    "Compare attendees with nonattendees and label it the randomized effect of attendance.|So người đi học với người không học rồi gọi đó là tác động ngẫu nhiên của việc đi học.",
  ),
  item(
    "An outlet's sales are recorded after it gets a new checkout system.|Doanh số một điểm bán được ghi sau khi lắp hệ thống thanh toán mới.",
    "Sales at the same date without the system are counterfactual for that outlet.|Doanh số của điểm bán vào cùng ngày nếu không lắp hệ thống là kết quả phản thực.",
    "Specify the comparison and justify how other data approximate that missing outcome.|Nêu phương án đối chiếu và giải thích dữ liệu khác xấp xỉ kết quả còn thiếu ra sao.",
    "The previous month's sales are the exact missing potential outcome.|Doanh số tháng trước chính là kết quả tiềm năng còn thiếu.",
    "Subtract last month's value and call the result causal without checking changes over time.|Trừ số tháng trước rồi gọi là tác động mà không xem biến động theo thời gian.",
  ),
  item(
    "Volunteer firms would have had higher profits even without the grant.|Các doanh nghiệp đăng ký vốn sẽ có lợi nhuận cao hơn ngay cả khi không nhận tài trợ.",
    "The untreated-outcome difference is positive selection in the observed comparison.|Chênh lệch kết quả khi không can thiệp tạo sai lệch chọn nhóm theo chiều dương.",
    "Separate the grant effect for recipients from the untreated-outcome contrast.|Tách tác động của tài trợ đối với nhóm nhận khỏi chênh lệch nếu không nhận.",
    "The observed profit gap equals ATT whenever the data include both groups.|Chênh lệch lợi nhuận quan sát bằng ATT miễn dữ liệu có cả hai nhóm.",
    "Interpret all of the observed difference as a grant effect.|Diễn giải toàn bộ chênh lệch quan sát là tác động của tài trợ.",
  ),
  item(
    "Small stores benefit more from a policy, but large stores are most often treated.|Cửa hàng nhỏ hưởng lợi nhiều hơn, nhưng cửa hàng lớn hay được nhận chính sách hơn.",
    "ATT and ATE can differ because they average different units.|ATT và ATE có thể khác vì lấy trung bình trên các đối tượng khác nhau.",
    "State the population used for each target average.|Nêu tổng thể dùng để tính từng đại lượng trung bình.",
    "An effect for treated stores must equal the effect averaged over all stores.|Tác động với cửa hàng nhận phải bằng trung bình trên mọi cửa hàng.",
    "Report ATT as the full-population effect without justification.|Báo ATT như tác động toàn tổng thể mà không giải thích.",
  ),
  item(
    "Offering a discount at one shop diverts orders away from a neighboring shop.|Cấp mã cho một cửa hàng làm đơn chuyển khỏi cửa hàng bên cạnh.",
    "An outcome may depend on other shops' assignments.|Kết quả một cửa hàng có thể phụ thuộc phân bổ của cửa hàng khác.",
    "Define the relevant exposure or redesign the study around groups with shared customers.|Định nghĩa mức tiếp xúc hoặc thiết kế lại theo nhóm cửa hàng chung khách.",
    "Random assignment alone rules out spillovers.|Chỉ cần bốc thăm là loại trừ được ảnh hưởng chéo.",
    "Interpret a simple own-treatment contrast as if no other assignments mattered.|Diễn giải phép so theo can thiệp riêng như thể phân bổ ở nơi khác không quan trọng.",
  ),
  item(
    "The actual lottery selected one project in each district.|Quy trình bốc thăm thật chọn một dự án trong mỗi quận.",
    "District-specific counts are part of the assignment mechanism.|Số lượng được chọn theo quận là một phần của cơ chế phân bổ.",
    "Enumerate only allocations with one selected project per district.|Chỉ liệt kê cách phân bổ có một dự án được chọn trong mỗi quận.",
    "All allocations with the same citywide total are equally plausible under this protocol.|Mọi cách phân bổ có cùng tổng số toàn thành phố đều hợp lệ như nhau theo quy trình này.",
    "Ignore district counts when moving labels in the exact test.|Bỏ số lượng từng quận khi đổi nhãn trong kiểm định chính xác.",
  ),
  item(
    "A valid randomized draw leaves an initial difference in two groups' observed scores.|Một lần bốc hợp lệ cho hai nhóm có điểm ban đầu khác nhau.",
    "Randomization balances baseline features in expectation, not in every draw.|Bốc thăm cân bằng đặc điểm ban đầu theo kỳ vọng, không phải trong mọi lần.",
    "Report the imbalance and check that the pre-specified allocation procedure was followed.|Báo mức chênh lệch và kiểm tra có thực hiện đúng quy trình đã định trước không.",
    "The imbalance alone proves the allocation must have been fraudulent.|Chỉ có chênh lệch đã chứng minh phân bổ bị gian lận.",
    "Keep drawing until the treatment results are most favorable.|Bốc lại đến khi kết quả can thiệp có lợi nhất.",
  ),
  item(
    "Some participants could benefit while others lose by the same amount.|Một số người có thể được lợi trong khi người khác thiệt đúng mức đó.",
    "A zero average does not imply zero effect for every unit.|Trung bình bằng 0 không có nghĩa tác động của từng người bằng 0.",
    "State separately a sharp null for every unit and a null about the mean.|Nêu riêng giả thuyết sắc cho từng đối tượng và giả thuyết về trung bình.",
    "The sharp and zero-average nulls are equivalent with heterogeneous effects.|Giả thuyết sắc và trung bình bằng 0 là như nhau khi tác động khác nhau.",
    "Interpret an exact Fisher test of the sharp null as a direct test of only the average.|Diễn giải kiểm định Fisher về giả thuyết sắc như chỉ kiểm định trung bình.",
  ),
  item(
    "Several allowed draws produce the same absolute test statistic as the observed one.|Một số lần phân bổ hợp lệ cho trị tuyệt đối của thống kê bằng mức quan sát.",
    "The inclusive two-sided tail includes equal magnitudes.|Đuôi hai phía tính cả phương án có độ lớn bằng.",
    "Count both signs with absolute statistic at least as large as observed.|Đếm cả hai dấu có trị tuyệt đối ít nhất bằng mức thấy được.",
    "Ties must always be excluded from the ordinary exact p-value.|Luôn phải loại các trường hợp bằng khỏi giá trị p chính xác thông thường.",
    "Use only positive results strictly above the observed statistic.|Chỉ lấy kết quả dương lớn hơn hẳn thống kê quan sát.",
  ),
  item(
    "Follow-up data are missing mainly for assigned control units.|Dữ liệu theo dõi thiếu chủ yếu ở nhóm được phân làm đối chứng.",
    "Comparability of the complete cases is not guaranteed by initial randomization.|Phân bổ ban đầu không bảo đảm các ca còn dữ liệu vẫn so sánh được.",
    "Compare missingness by assigned arm and examine what assumptions are needed.|So tình trạng thiếu theo nhóm được phân và xem cần giả định nào.",
    "Dropping missing records always preserves the randomized comparison.|Bỏ dòng thiếu luôn giữ được phép so ngẫu nhiên.",
    "Report a complete-case estimate without mentioning differential follow-up.|Báo ước lượng trên ca đủ dữ liệu mà không ghi mất dấu khác nhau.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const codeQuestion = (text: Text) => {
  const code =
    "\n\n\x60\x60\x60r\nsum(null_differences > observed) / length(null_differences)\n\x60\x60\x60";
  return p(text[0] + code, text[1] + code);
};
const match = pairs([
  [
    "Counterfactual for a treated shop|Phản thực của cửa hàng đã nhận mã",
    "The same shop's outcome without the offer in the same week|Kết quả của chính cửa hàng đó trong cùng tuần nếu không nhận mã",
  ],
  [
    "ATE|Tác động trung bình ATE",
    "An average over the target population|Trung bình trên tổng thể đích",
  ],
  [
    "ATT|Tác động trung bình ATT",
    "An average over the actually treated units|Trung bình trên nhóm đã nhận can thiệp",
  ],
  [
    "Interference|Ảnh hưởng chéo",
    "Another unit's assignment changes this unit's outcome|Phân bổ của đối tượng khác làm thay đổi kết quả của đối tượng này",
  ],
  [
    "Sharp no-effect null|Giả thuyết sắc không tác động",
    "Every individual effect is zero|Tác động riêng của từng đối tượng bằng 0",
  ],
  [
    "Intention-to-treat analysis|Phân tích theo phân bổ ban đầu",
    "Estimate the effect of assignment rather than actual use|Ước lượng tác động của việc được phân, không phải việc thực sự sử dụng",
  ],
]);

export const randomizationPool = analyticsPool(randomizationKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, action]) =>
        one(
          ask(base, "Which conclusion follows?", "Kết luận nào có căn cứ?"),
          fact,
          wrong,
          action,
          p(
            "A larger sample alone resolves the causal identification issue.",
            "Chỉ cần mẫu lớn hơn là giải quyết được vấn đề nhận diện nhân quả.",
          ),
        ),
      ),
    },
    {
      key: "repair",
      cases: cases.map(([base, , check, wrong, action]) =>
        one(
          ask(
            base,
            "What should the analyst do?",
            "Người phân tích nên làm gì?",
          ),
          check,
          action,
          wrong,
          p(
            "Omit the assignment protocol from the report.",
            "Bỏ quy trình phân bổ khỏi báo cáo.",
          ),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "design",
      cases: cases.flatMap(([base, fact, check, wrong, action]) => [
        both(
          ask(
            base,
            "Select the supported conclusion and a suitable action.",
            "Chọn kết luận có căn cứ và cách xử lý phù hợp.",
          ),
          fact,
          check,
          wrong,
          action,
        ),
        both(
          ask(
            base,
            "Select two claims or actions to reject.",
            "Chọn hai nhận định hoặc cách xử lý cần bác bỏ.",
          ),
          wrong,
          action,
          fact,
          check,
        ),
      ]),
    },
    {
      key: "exact-r",
      cases: [
        both(
          codeQuestion(
            p(
              "This R line is meant to compute a two-sided exact tail probability. What two corrections are needed?",
              "Dòng R này phải tính xác suất đuôi hai phía chính xác. Cần sửa hai điểm nào?",
            ),
          ),
          p(
            "Compare absolute differences.",
            "So trị tuyệt đối của chênh lệch.",
          ),
          p(
            "Include cases equal to the observed magnitude.",
            "Tính cả trường hợp bằng độ lớn đã quan sát.",
          ),
          p(
            "Divide by the number of shops instead of draws.",
            "Chia cho số cửa hàng thay vì số cách phân bổ.",
          ),
          p(
            "Draw new observed outcomes under every reassignment.",
            "Tạo lại kết quả quan sát theo từng lần phân lại.",
          ),
        ),
      ],
    },
  ],
  hard: [
    {
      key: "compare-two-designs",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , otherCheck, , otherWrong]) =>
            both(
              p(
                `Study A: ${a[0]} Study B: ${b[0]} Select one suitable action per study.`,
                `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Mỗi nghiên cứu chọn một cách xử lý phù hợp.`,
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
  diagnose: cases.slice(2, 8).map(([base, , check]) => [base, check]),
});

export const randomizationReview = () =>
  composeAssessment(
    `${randomizationKey}-review`,
    [randomizationPool],
    "SECTION_REVIEW",
  );
