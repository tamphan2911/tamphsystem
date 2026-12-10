import { p, type Concept, type ReviewItem } from "../textbook-path/model";
import { bookPassage } from "./model";

type Text = ReturnType<typeof p>;
function reading(
  key: string,
  title: Text,
  page: number,
  part: string,
  focus: Text,
  meaning: Text,
  method: Text,
  limit: Text,
): Concept {
  return {
    key,
    title,
    after: "introduction",
    passage: bookPassage(page, part),
    focus,
    theory: [
      [p("What it shows", "Biểu diễn điều gì"), meaning],
      [p("How to use it", "Cách đọc và sử dụng"), method],
      [p("Limits and common mistakes", "Giới hạn và lỗi dễ gặp"), limit],
    ],
  };
}

export const summarizeConcepts = [
  reading(
    "scatterplots-patterns-and-units",
    p(
      "Scatterplots: direction, form, spread, and unusual points",
      "Biểu đồ phân tán: chiều, dạng, độ phân tán và điểm bất thường",
    ),
    45,
    "§2.1.1: Scatterplots for paired data",
    p(
      "Identify what one dot represents and describe the pattern before naming a cause.",
      "Xác định mỗi điểm là gì rồi mô tả hình dạng trước khi nói đến nguyên nhân.",
    ),
    p(
      "A scatterplot displays one pair of numerical values per observation. The horizontal axis usually holds the explanatory variable and the vertical axis the response. The plot can show direction, curve shape, clusters, and unusual points that would disappear in a single average.",
      "Biểu đồ phân tán đặt một cặp giá trị định lượng của mỗi đơn vị lên mặt phẳng. Trục ngang thường là biến giải thích, trục đứng là kết quả. Biểu đồ cho thấy chiều liên hệ, dạng cong, cụm và điểm khác thường mà một số trung bình không thể hiện.",
    ),
    p(
      "Check units and ranges, then describe direction and form, the variation around the pattern, and any points worth checking. When groups occupy different ranges, inspect within-group patterns and common ranges rather than describing pooled points as one mechanism.",
      "Kiểm đơn vị và khoảng giá trị, rồi mô tả chiều, dạng, mức phân tán quanh xu hướng và điểm cần kiểm tra. Nếu các nhóm nằm trong những khoảng khác nhau, xem xu hướng trong nhóm và vùng chồng lấn thay vì coi mọi điểm gộp là một cơ chế.",
    ),
    p(
      "A scatterplot can show association but cannot on its own establish a causal effect. A tighter cloud is not necessarily a correct linear fit; curves or changing spread can be informative. Do not remove an unusual observation unless there is evidence it is wrong or out of scope.",
      "Biểu đồ cho thấy liên hệ nhưng một mình nó không xác định tác động nhân quả. Đám điểm sít nhau chưa chắc phù hợp với đường thẳng; dạng cong hoặc độ phân tán thay đổi có thể quan trọng. Không bỏ điểm khác thường nếu chưa có căn cứ rằng điểm sai hoặc ngoài phạm vi.",
    ),
  ),
  reading(
    "histograms-center-and-tails",
    p(
      "Dot plots, histograms, and distribution shape",
      "Biểu đồ chấm, biểu đồ tần số và hình dạng phân phối",
    ),
    50,
    "§§2.1.2–2.1.3: Dot plots, means, and histograms",
    p(
      "Compare the observations displayed individually with the observations grouped into bins.",
      "So số liệu hiện từng điểm với số liệu đã gom vào các khoảng.",
    ),
    p(
      "A distribution describes what values occur and how often. A dot plot preserves individual values in small datasets. A histogram groups numerical values into intervals. With equal-width bins, larger counts mean more observations in the interval; the horizontal scale remains numerical.",
      "Phân phối mô tả những giá trị xuất hiện và tần số của chúng. Biểu đồ chấm giữ từng giá trị trong bộ dữ liệu nhỏ. Biểu đồ tần số gom giá trị định lượng vào khoảng. Khi các khoảng rộng bằng nhau, cột có số đếm lớn hơn chứa nhiều quan sát hơn; trục ngang vẫn là thang số.",
    ),
    p(
      "Describe the center, spread, symmetry or direction of the longer tail, modes, gaps and unusual observations. A right-skewed distribution extends farther toward large values. Use shared bin boundaries and scales for comparisons. For unequal widths, count density (count divided by width) makes areas proportional to counts.",
      "Mô tả vị trí trung tâm, độ phân tán, tính đối xứng hoặc hướng đuôi dài, số đỉnh, khoảng trống và điểm khác thường. Phân phối lệch phải có đuôi dài về phía giá trị lớn. Khi so sánh, dùng chung ranh giới khoảng và thang đo. Nếu độ rộng khác nhau, lấy số đếm chia cho độ rộng để diện tích cột tỷ lệ với số đếm.",
    ),
    p(
      "Fine bins can exaggerate noise; broad bins can hide clusters. Check the shape under a reasonable change in bin width before claiming a second mode. A bar chart uses category labels and is not a histogram.",
      "Khoảng quá hẹp có thể phóng đại dao động ngẫu nhiên; khoảng quá rộng có thể che các cụm. Thử đổi độ rộng ở mức hợp lý trước khi kết luận có đỉnh thứ hai. Biểu đồ cột dùng nhãn nhóm, không phải biểu đồ tần số của biến định lượng.",
    ),
  ),
  reading(
    "mean-variance-and-spread",
    p(
      "Mean, sample variance, and standard deviation",
      "Trung bình, phương sai mẫu và độ lệch chuẩn",
    ),
    54,
    "§2.1.4: Variance and standard deviation",
    p(
      "See why squared deviations are used and why standard deviation is in the original units.",
      "Xem vì sao bình phương độ lệch và vì sao độ lệch chuẩn có lại đơn vị gốc.",
    ),
    p(
      "The mean is the sum divided by the number of observed values. Sample variance is the sum of squared distances from that mean divided by n − 1 for a sample of n ≥ 2. Standard deviation is the square root of variance and describes spread around the mean in the original units.",
      "Trung bình bằng tổng chia cho số quan sát có giá trị. Phương sai mẫu là tổng bình phương khoảng cách đến trung bình chia cho n − 1 với mẫu có n ≥ 2. Độ lệch chuẩn là căn bậc hai của phương sai và mô tả mức phân tán quanh trung bình bằng đơn vị gốc.",
    ),
    p(
      "Deviations add to zero if you keep their signs, so squared deviations measure their size instead. If every observation increases by the same constant, the mean shifts but distances from it do not. If measurements are multiplied by a positive factor, the mean and standard deviation scale by that factor, while variance scales by its square.",
      "Các độ lệch có dấu cộng lại bằng 0, nên cần bình phương để đo độ lớn. Nếu mọi quan sát cùng tăng một hằng số, trung bình đổi nhưng khoảng cách đến trung bình giữ nguyên. Nếu nhân mọi số đo với hệ số dương, trung bình và độ lệch chuẩn nhân theo hệ số đó, còn phương sai nhân với bình phương hệ số.",
    ),
    p(
      "A few far-out values can raise the mean and standard deviation. The latter is not the standard error of a mean. Do not report “most values are within one standard deviation” as a universal rule, since the fraction depends on the distribution.",
      "Vài giá trị rất xa có thể kéo trung bình và độ lệch chuẩn lên. Độ lệch chuẩn không phải sai số chuẩn của trung bình. Không áp dụng máy móc câu “đa số giá trị nằm trong một độ lệch chuẩn” vì tỷ lệ phụ thuộc hình dạng phân phối.",
    ),
  ),
  reading(
    "median-iqr-and-resistant-summaries",
    p(
      "Median, quartiles, IQR, and resistant summaries",
      "Trung vị, tứ phân vị, khoảng tứ phân vị và chỉ tiêu ít nhạy với giá trị cực đoan",
    ),
    57,
    "§§2.1.5–2.1.6: Box plots and robust statistics",
    p(
      "Relate the five-number summary to a box plot, then compare resistance to the mean.",
      "Nối các mốc tóm tắt với biểu đồ hộp, rồi so độ nhạy với trung bình.",
    ),
    p(
      "The median is the middle of the ordered values, averaging the two middle values when there are an even number. Quartiles divide the ordered distribution around the 25th and 75th percentiles. The interquartile range (IQR) is Q3 − Q1, summarizing the spread of the middle half.",
      "Trung vị nằm giữa dãy đã sắp xếp; nếu có số quan sát chẵn, lấy trung bình hai giá trị giữa. Tứ phân vị thứ nhất và thứ ba nằm quanh các mốc 25% và 75%. Khoảng tứ phân vị (IQR) bằng Q3 − Q1, tóm tắt độ trải rộng của nửa giữa.",
    ),
    p(
      "A box plot shows the box from Q1 to Q3 and a median marker. In a common convention, whiskers extend to the most extreme observed values within the 1.5 IQR fences; farther points are shown separately. State the quartile convention for small datasets because different tools can interpolate differently.",
      "Biểu đồ hộp vẽ hộp từ Q1 đến Q3 và có vạch trung vị. Với một quy ước thông dụng, râu kéo tới giá trị quan sát xa nhất còn trong rào 1,5 IQR; điểm xa hơn được vẽ riêng. Với mẫu nhỏ, hãy ghi cách xác định tứ phân vị vì các công cụ có thể nội suy khác nhau.",
    ),
    p(
      "The median and IQR usually suffer less from isolated extremes, but the tail can still matter: an operational service standard may depend specifically on the slowest cases. Use a histogram or dot plot too when clusters or gaps are important. A box-plot flag is a reason to investigate, not a deletion rule.",
      "Trung vị và IQR thường ít bị vài giá trị cực đoan chi phối hơn, nhưng phần đuôi vẫn có thể quan trọng: chuẩn dịch vụ đôi khi quan tâm đúng các hồ sơ chậm nhất. Dùng thêm biểu đồ chấm hoặc tần số nếu cần thấy cụm, khoảng trống. Điểm bị đánh dấu là lý do kiểm tra, không phải quy tắc xóa.",
    ),
  ),
  reading(
    "conditional-proportions-and-group-plots",
    p(
      "Contingency tables and conditional proportions",
      "Bảng chéo và tỷ lệ có điều kiện",
    ),
    70,
    "§§2.2.1–2.2.3: Contingency tables and proportions",
    p(
      "Recalculate both row and column proportions from one table and explain what each measures.",
      "Tính tỷ lệ theo hàng và theo cột từ cùng một bảng rồi giải thích mỗi loại đo gì.",
    ),
    p(
      "A contingency table cross-classifies observations by two categorical variables. Its cells count joint outcomes. A conditional proportion uses the size of a named subset as the denominator: the proportion passing among online submissions differs from the proportion online among passes.",
      "Bảng chéo phân nhóm cùng các quan sát theo hai biến phân loại. Mỗi ô đếm trường hợp có đồng thời hai đặc điểm. Tỷ lệ có điều kiện dùng số quan sát trong nhóm đã nêu làm mẫu số: tỷ lệ đạt trong các hồ sơ trực tuyến khác tỷ lệ nộp trực tuyến trong các hồ sơ đạt.",
    ),
    p(
      "Write the group in words before dividing. If comparing success across channels, divide successes in each channel by eligible outcomes for that channel and explain how unknown outcomes were handled. A 100% stacked bar compares within-group shares; ordinary counts also show how large each group is.",
      "Viết rõ nhóm bằng lời trước khi chia. Nếu so kết quả giữa các kênh, chia số đạt của mỗi kênh cho số kết quả đủ điều kiện của kênh đó, rồi nêu cách xử lý kết quả còn thiếu. Biểu đồ cột chồng 100% so tỷ trọng trong nhóm; số đếm thông thường còn cho biết quy mô từng nhóm.",
    ),
    p(
      "A higher pooled rate can arise because a group contains more easy cases. Compare like groups before attributing a difference to the channel itself. Report both denominators and group counts, especially when a large-looking percentage is based on few cases.",
      "Tỷ lệ gộp cao hơn có thể do nhóm có nhiều hồ sơ dễ hơn. So các nhóm tương đồng trước khi quy chênh lệch cho kênh. Báo cả mẫu số lẫn quy mô nhóm, nhất là khi tỷ lệ có vẻ lớn nhưng tính từ rất ít trường hợp.",
    ),
  ),
  reading(
    "randomization-preview",
    p(
      "A descriptive gap versus chance under random assignment",
      "Chênh lệch mô tả và dao động do phân công ngẫu nhiên",
    ),
    81,
    "§§2.3.1–2.3.3: Variability and a randomization preview",
    p(
      "Focus on what is kept fixed and what is reassigned in the simulation, not the study's subject matter.",
      "Tập trung vào đại lượng được giữ nguyên và phần được phân công lại khi mô phỏng, không cần đi sâu chủ đề nghiên cứu.",
    ),
    p(
      "A difference between two observed groups may be real evidence or a result that random assignment can produce by chance. A randomization comparison asks how unusual the observed statistic would be if group labels made no difference to the outcomes and the assignment rule were repeated.",
      "Chênh lệch giữa hai nhóm đã quan sát có thể là bằng chứng hoặc là kết quả có thể xuất hiện ngẫu nhiên khi phân công. So sánh ngẫu nhiên hóa hỏi thống kê quan sát có hiếm không nếu nhãn nhóm không làm đổi kết quả và ta lặp lại quy tắc phân công.",
    ),
    p(
      "For a simple randomized two-group design, hold outcomes and group sizes fixed, shuffle labels using the original assignment rule, and recompute the difference many times. Compare the observed result with that reference distribution. A blocked design instead needs reshuffling within blocks.",
      "Với hai nhóm phân công ngẫu nhiên đơn giản, giữ kết quả và cỡ nhóm, xáo lại nhãn theo quy tắc ban đầu rồi tính lại chênh lệch nhiều lần. So kết quả quan sát với phân phối tham chiếu đó. Nếu thiết kế chia khối, cần xáo trong từng khối.",
    ),
    p(
      "This is a preview, not a causal procedure for every observational comparison. Shuffling labels arbitrarily when groups were not exchangeable can give a misleading benchmark. Later inference lessons define the null hypothesis and decision rules in full.",
      "Đây là phần xem trước, không phải cách suy ra nhân quả cho mọi so sánh quan sát. Xáo nhãn tùy ý khi các nhóm vốn không thể hoán đổi có thể tạo mốc sai lệch. Các bài suy luận sau sẽ định nghĩa đầy đủ giả thuyết không và quy tắc quyết định.",
    ),
  ),
] as const;

export const summarizePractice: readonly ReviewItem[] = [
  [
    p(
      "The pooled scatterplot slopes upward, but points within each service type are nearly flat. What should you report?",
      "Biểu đồ phân tán gộp dốc lên, nhưng trong từng loại dịch vụ các điểm gần như không có xu hướng. Nên báo gì?",
    ),
    p(
      "Report the pooled association and the weak within-type patterns separately. The mix and ranges of types can create the pooled direction.",
      "Báo riêng xu hướng gộp và xu hướng yếu trong từng loại. Cơ cấu và khoảng giá trị của các loại có thể tạo chiều liên hệ khi gộp.",
    ),
  ],
  [
    p(
      "Why can widening histogram bins hide an important feature?",
      "Vì sao khoảng lớp rộng hơn có thể che một đặc điểm quan trọng?",
    ),
    p(
      "Nearby modes or gaps can land in the same bin. Inspect a reasonable alternate width without selecting bins only to obtain the pattern you expect.",
      "Các đỉnh gần nhau hoặc khoảng trống có thể bị gom chung ô. Hãy thử độ rộng hợp lý khác, không chỉ chọn khoảng để ra hình mình mong đợi.",
    ),
  ],
  [
    p(
      "If a terminal always adds 10 minutes to every recorded service time, which summary shifts, and which does not?",
      "Nếu thiết bị luôn cộng thêm 10 phút vào mọi thời lượng, chỉ tiêu nào dịch chuyển và chỉ tiêu nào không đổi?",
    ),
    p(
      "The mean and median each increase by 10 minutes. Standard deviation and IQR stay unchanged because all distances shift together.",
      "Trung bình và trung vị tăng 10 phút. Độ lệch chuẩn và IQR không đổi vì khoảng cách giữa các giá trị giữ nguyên.",
    ),
  ],
  [
    p(
      "Why might you report a median and IQR for a right-skewed wait but still describe the longest waits?",
      "Vì sao với thời gian chờ lệch phải, vẫn nên mô tả lượt chờ dài nhất dù đã báo trung vị và IQR?",
    ),
    p(
      "Median and IQR describe the center and middle spread without being dominated by extremes. Long waits may still matter to service quality and should remain visible.",
      "Trung vị và IQR mô tả trung tâm và độ trải của nửa giữa mà ít bị điểm cực đoan chi phối. Lượt chờ dài vẫn ảnh hưởng chất lượng dịch vụ và cần được nêu.",
    ),
  ],
  [
    p(
      "A row says 18 of 30 desk cases were resolved. Another cell shows 18 of 50 resolved cases were from the desk. Why are the rates different?",
      "Có 18 trong 30 hồ sơ tại quầy được xử lý xong; 18 trong 50 hồ sơ đã xong đến từ quầy. Vì sao hai tỷ lệ khác nhau?",
    ),
    p(
      "The first conditions on desk, giving 60%. The second conditions on being resolved, giving 36%. Equal numerators do not make the denominators interchangeable.",
      "Tỷ lệ đầu xét trong nhóm tại quầy, được 60%. Tỷ lệ sau xét trong nhóm đã xử lý xong, được 36%. Cùng tử số không làm hai mẫu số thay thế nhau.",
    ),
  ],
  [
    p(
      "In a blocked randomized experiment, should the preview shuffle labels across every participant at once?",
      "Trong thí nghiệm phân công ngẫu nhiên theo khối, có nên xáo nhãn trên toàn bộ người tham gia cùng lúc không?",
    ),
    p(
      "No. Recreate the original assignment rule by shuffling labels within blocks and retaining their assignment counts.",
      "Không. Tái hiện quy tắc ban đầu bằng cách xáo trong từng khối và giữ số được phân công của từng nhóm trong khối.",
    ),
  ],
];
