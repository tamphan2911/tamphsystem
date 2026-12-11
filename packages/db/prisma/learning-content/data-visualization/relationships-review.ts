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
import { relationshipsKey } from "./relationships-data";

const cases = [
  item(
    "In a rent scatterplot, each row is one apartment with area and monthly rent.|Trong biểu đồ tiền thuê, mỗi dòng là một căn hộ có diện tích và tiền thuê theo tháng.",
    "A point pairs both measurements for the same apartment.|Một điểm ghép hai số đo của cùng một căn hộ.",
    "Label area and the monthly rent with their units.|Ghi đơn vị của diện tích và tiền thuê mỗi tháng.",
    "The line through the points is the order in which leases were signed.|Đường nối các điểm cho biết thứ tự ký hợp đồng.",
    "Join points in file order to show rent changing over time.|Nối điểm theo thứ tự trong tệp để cho thấy tiền thuê thay đổi theo thời gian.",
  ),
  item(
    "A survey's pooled slope is positive. Both age groups separately have negative slopes.|Đường gộp của một khảo sát dốc lên. Khi tách nhóm tuổi, cả hai đường đều dốc xuống.",
    "The pooled comparison and within-group comparisons summarize different patterns.|So sánh gộp và so sánh trong nhóm tóm tắt các xu hướng khác nhau.",
    "Show the grouped and pooled plots on common axes before interpreting the result.|Vẽ hình gộp và hình tách nhóm trên cùng thang trục trước khi diễn giải.",
    "The pooled slope proves the pattern is positive at every age.|Hệ số gộp chứng minh xu hướng dương ở mọi độ tuổi.",
    "Remove the age group labels so all points look interchangeable.|Bỏ nhãn nhóm tuổi để các điểm trông như nhau.",
  ),
  item(
    "A firm's branches chose their own staffing levels, and demand varied greatly.|Các chi nhánh tự chọn số người trực và nhu cầu khác nhau nhiều.",
    "An observed staffing slope does not identify the effect of assigning more staff.|Hệ số góc quan sát không xác định tác động của việc bố trí thêm người.",
    "Report the association and discuss how demand could affect both staffing and waits.|Báo mối liên hệ và nêu vì sao nhu cầu có thể ảnh hưởng cả số người trực lẫn thời gian chờ.",
    "The slope proves that an extra worker would change waits by exactly that amount.|Hệ số góc chứng minh thêm một người sẽ làm thời gian chờ đổi đúng mức đó.",
    "Turn the slope directly into a staffing recommendation without checking other factors.|Dùng ngay hệ số góc để đề xuất nhân sự mà không xem yếu tố khác.",
  ),
  item(
    "Two customer groups occupy different portions of the x-axis.|Hai nhóm khách hàng nằm ở các đoạn khác nhau trên trục x.",
    "A fitted line is best supported in the range where its group was observed.|Đường khớp có căn cứ nhất trong khoảng đã quan sát của nhóm đó.",
    "Keep shared axes and limit the fitted segments to each group's observed x range.|Giữ cùng thang trục và chỉ vẽ đoạn khớp trong khoảng x đã quan sát của từng nhóm.",
    "A straight line is equally well supported at unseen values of x.|Đường thẳng đáng tin như nhau tại những x chưa quan sát.",
    "Extend every line to the full x-axis to suggest evidence for all x values.|Kéo mọi đường hết trục x để gợi rằng có bằng chứng ở mọi giá trị.",
  ),
  item(
    "A plot compares a sample's raw measurements with a 95% t interval for the mean.|Một biểu đồ đặt các số đo của mẫu cạnh khoảng tin cậy t 95% cho trung bình.",
    "Raw points and the interval describe different targets.|Điểm quan sát và khoảng tin cậy mô tả hai đại lượng khác nhau.",
    "Label the interval as one for the mean, and retain outlying points if valid.|Ghi rõ đây là khoảng cho trung bình và giữ các điểm xa nếu hợp lệ.",
    "By definition, 95% of the raw points lie in the interval.|Theo định nghĩa, 95% điểm gốc nằm trong khoảng.",
    "Hide values outside the interval as probable recording errors.|Ẩn giá trị ngoài khoảng vì cho rằng chúng có thể là lỗi ghi chép.",
  ),
  item(
    "A larger independent sample has about the same standard deviation as a smaller sample.|Mẫu độc lập lớn hơn có độ lệch chuẩn gần bằng mẫu nhỏ hơn.",
    "The larger sample can estimate the mean more precisely without reducing observation spread.|Mẫu lớn có thể ước lượng trung bình chính xác hơn dù độ phân tán quan sát không giảm.",
    "Compare standard errors using the sample standard deviations and sample sizes.|So sai số chuẩn dựa trên độ lệch chuẩn mẫu và cỡ mẫu.",
    "Similar standard deviations force the standard errors to be equal.|Độ lệch chuẩn gần bằng nhau buộc sai số chuẩn bằng nhau.",
    "Label the standard error bars as a measure of the raw observation spread.|Ghi nhãn thanh sai số chuẩn như thể chúng đo độ phân tán của quan sát gốc.",
  ),
  item(
    "The estimate comes from 20 repeated readings on just two machines.|Ước lượng dựa trên 20 lần đọc lặp lại, nhưng chỉ từ hai máy.",
    "Twenty rows need not give twenty independent machines.|Hai mươi dòng không đồng nghĩa với hai mươi máy độc lập.",
    "Define the sampling unit and account for dependence before constructing the interval.|Xác định đơn vị lấy mẫu và xử lý sự phụ thuộc trước khi lập khoảng.",
    "Repeating a reading makes the machine-level sample 20 independent machines.|Đọc lặp lại làm mẫu cấp máy có 20 máy độc lập.",
    "Compute a machine-level interval by treating every row as an independent machine.|Tính khoảng cấp máy bằng cách coi mỗi dòng là một máy độc lập.",
  ),
  item(
    "Two separate 95% mean intervals are drawn. The analyst wants to estimate their difference.|Biểu đồ có hai khoảng tin cậy 95% riêng. Người phân tích muốn ước lượng chênh lệch.",
    "The difference and its uncertainty are not given directly by the overlap.|Phần chồng nhau không cho trực tiếp chênh lệch và độ bất định của nó.",
    "Plot the mean difference with its own interval and a zero reference.|Vẽ chênh lệch trung bình cùng khoảng riêng và mốc 0.",
    "Any overlap proves the population means are equal.|Chỉ cần có phần chồng nhau là hai trung bình tổng thể bằng nhau.",
    "Use the overlap as the confidence interval for the difference.|Dùng phần chồng nhau làm khoảng tin cậy của chênh lệch.",
  ),
  item(
    "A chart shades pointwise 95% confidence intervals around a fitted line.|Biểu đồ tô dải khoảng tin cậy 95% theo từng điểm quanh đường khớp.",
    "The band targets the fitted mean at each specified x, not individual outcomes.|Dải nhắm tới trung bình khớp tại từng x đã chọn, không phải kết quả riêng lẻ.",
    "Use and label a prediction interval if the question concerns an individual future outcome.|Dùng và ghi nhãn khoảng dự đoán nếu câu hỏi về một kết quả riêng trong tương lai.",
    "Pointwise 95% intervals guarantee 95% simultaneous coverage for the entire true curve.|Khoảng 95% theo từng điểm bảo đảm bao phủ đồng thời 95% cho toàn bộ đường thực.",
    "Advertise the confidence band as where 95% of future individual values will fall.|Giới thiệu dải tin cậy là nơi sẽ chứa 95% giá trị riêng trong tương lai.",
  ),
  item(
    "A report draws the same unlabeled error bars for different estimates.|Một báo cáo vẽ các thanh sai số không nhãn bên cạnh các ước lượng khác nhau.",
    "Readers cannot determine the target or level of the bars from the marks alone.|Chỉ nhìn ký hiệu, người đọc không xác định được đại lượng hay mức tin cậy.",
    "State the interval type, unit, level if relevant, and how it was estimated.|Ghi loại khoảng, đơn vị, mức tin cậy nếu có và cách ước lượng.",
    "An error bar is always a 95% confidence interval, even when no level is given.|Thanh sai số luôn là khoảng tin cậy 95% dù không ghi mức tin cậy.",
    "Report only the width and leave out what the bars represent.|Chỉ báo độ rộng mà không nói các thanh biểu thị gì.",
  ),
] as const;

const ask = (base: Text, en: string, vi: string) =>
  p(`${base[0]} ${en}`, `${base[1]} ${vi}`);
const match = pairs([
  [
    "One mark in a scatterplot|Một điểm trên biểu đồ phân tán",
    "Two measurements on the same unit|Hai số đo của cùng đơn vị quan sát",
  ],
  [
    "Sample SD|Độ lệch chuẩn mẫu",
    "Spread of the recorded observations|Mức phân tán giữa các quan sát đã ghi",
  ],
  [
    "Standard error of a mean|Sai số chuẩn của trung bình",
    "Sampling variation of the mean|Mức dao động của trung bình khi lấy mẫu lại",
  ],
  [
    "Separate category lines|Đường khớp riêng của từng nhóm",
    "Comparisons within the marked categories|So sánh trong từng nhóm đã đánh dấu",
  ],
  [
    "Prediction interval at x|Khoảng dự đoán tại x",
    "Uncertainty about a new individual response|Độ bất định của một kết quả riêng mới",
  ],
  [
    "Interval for a contrast|Khoảng cho một chênh lệch",
    "Uncertainty about the difference itself|Độ bất định của chính hiệu số",
  ],
]);

export const relationshipsPool = analyticsPool(relationshipsKey, {
  easy: [
    {
      key: "interpret",
      cases: cases.map(([base, fact, , wrong, wrongAction]) =>
        one(
          ask(
            base,
            "Which conclusion is supported?",
            "Kết luận nào có căn cứ?",
          ),
          fact,
          wrong,
          wrongAction,
          p(
            "All intervals in the report must have the same width.",
            "Mọi khoảng trong báo cáo phải có cùng độ rộng.",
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
            "Drop the axis labels so readers focus on the marks.",
            "Bỏ nhãn trục để người đọc chỉ nhìn ký hiệu.",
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
      key: "read-code",
      cases: [
        both(
          codePrompt(
            p(
              "Which two changes repair the two-sided t interval for an independent sample?",
              "Hai thay đổi nào sửa đúng khoảng tin cậy t hai phía cho một mẫu độc lập?",
            ),
            "margin = t.ppf(.95, df=n) * y.std(ddof=1)",
          ),
          p("Use t.ppf(.975, df=n-1).", "Dùng t.ppf(.975, df=n-1)."),
          p(
            "Divide the sample standard deviation by sqrt(n).",
            "Chia độ lệch chuẩn mẫu cho sqrt(n).",
          ),
          p(
            "Replace the standard deviation with the largest observed value.",
            "Thay độ lệch chuẩn bằng giá trị quan sát lớn nhất.",
          ),
          p(
            "Divide the standard deviation by n squared.",
            "Chia độ lệch chuẩn cho bình phương của n.",
          ),
        ),
      ],
    },
  ],
  hard: [
    {
      key: "audit-two-plots",
      cases: cases.flatMap(([a, , check, , wrong], i) =>
        cases
          .slice(i + 1)
          .map(([b, , checkB, , wrongB]) =>
            both(
              p(
                `Plot A: ${a[0]} Plot B: ${b[0]} Select one appropriate action per plot.`,
                `Hình A: ${a[1]} Hình B: ${b[1]} Chọn một cách xử lý phù hợp cho mỗi hình.`,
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
  diagnose: cases.slice(3, 9).map(([base, , check]) => [base, check]),
});

export const relationshipsReview = () =>
  composeAssessment(
    `${relationshipsKey}-review`,
    [relationshipsPool],
    "SECTION_REVIEW",
  );
