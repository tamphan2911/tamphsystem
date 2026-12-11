import { p } from "../textbook-path/model";
import {
  branchMeanId,
  branchScatterId,
  relationshipsKey,
} from "./relationships-data";
import { visualBook, visualMaterials, visualUnit } from "./model";

const association = visualBook.url + "visualizing-associations.html";
const uncertainty = visualBook.url + "visualizing-uncertainty.html";
const title = p("Relationships and uncertainty", "Mối liên hệ và độ bất định");

function workshop(lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  return [
    p(
      "## Audit a staffing chart and its uncertainty",
      "## Kiểm tra biểu đồ nhân sự và cách trình bày độ bất định",
    )[lang],
    p(
      "Each row is one fictional branch during the same week. `staff_on_duty` is the number of agents on its standard shift; `mean_wait_minutes` is the branch's mean time to first response for that week. Customer counts are not provided. A mean of branch means gives every branch equal weight; it does not give every customer equal weight. Staffing was not assigned at random.",
      "Mỗi dòng là một chi nhánh giả lập trong cùng một tuần. `staff_on_duty` là số nhân viên trực trong ca chuẩn; `mean_wait_minutes` là số phút chờ đến phản hồi đầu tiên, tính trung bình tại chi nhánh trong tuần đó. Dữ liệu không có số lượt khách. Lấy trung bình của các chi nhánh thì mỗi chi nhánh có trọng số như nhau, chứ không phải mỗi khách có trọng số như nhau. Số nhân viên trực không được phân công ngẫu nhiên.",
    )[lang],
    p(
      `Place the [branch CSV](${visualMaterials}/branch-staffing.csv) beside the [starter notebook](${visualMaterials}/relationships-starter-${locale}.ipynb). Use Jupyter Notebook with a Python kernel that has NumPy, Matplotlib, and SciPy. The starter runs the setup, then asks you to repair two marked calculations before plotting.`,
      `Đặt [CSV dữ liệu chi nhánh](${visualMaterials}/branch-staffing.csv) cạnh [notebook khởi đầu](${visualMaterials}/relationships-starter-${locale}.ipynb). Mở trong Jupyter Notebook, chọn kernel Python có NumPy, Matplotlib và SciPy. Chạy ô chuẩn bị rồi sửa hai phép tính được đánh dấu trước khi vẽ.`,
    )[lang],
    p(
      "1. Replace the summary calculation so it fits one line per category. Draw the pooled and grouped scatterplots on shared axes. Record all three slopes in minutes per staff member. Limit each displayed line to its observed x range.\n2. Use sample standard deviation and a Student t critical value to repair the 95% interval calculation. Plot the six neighborhood branch means as dots and the sample mean and interval on the same minutes scale. Put an assumption and a limitation in your caption.\n3. Append one neighborhood branch with 9 staff and a 13-minute mean to a copy. Run the fits and interval again. Report what changes and why the single extra branch does not show a staffing effect.",
      "1. Sửa phép tính để khớp một đường riêng cho mỗi loại chi nhánh. Vẽ hình gộp và hình tách nhóm trên cùng thang trục. Ghi ba hệ số góc, tính bằng phút cho mỗi nhân viên. Chỉ vẽ mỗi đường trong khoảng x đã quan sát.\n2. Dùng độ lệch chuẩn mẫu và giá trị tới hạn của phân bố Student t để sửa công thức khoảng 95%. Vẽ sáu điểm trung bình của nhóm khu phố, rồi vẽ trung bình mẫu và khoảng tin cậy trên cùng thang đo bằng phút. Ghi một giả định và một giới hạn trong chú thích.\n3. Thêm vào bản sao một chi nhánh khu phố có 9 nhân viên và thời gian chờ trung bình 13 phút. Tính lại các đường và khoảng tin cậy. Nêu kết quả thay đổi ra sao và vì sao chi nhánh mới không chứng minh tác động của việc tăng người trực.",
    )[lang],
    "::reading-answer",
    p(
      `[Worked notebook](${visualMaterials}/relationships-solution-${locale}.ipynb). The pooled slope is +0.99 minute per staff member, while both category slopes are −0.74. The neighborhood mean is 7.00 minutes, with a 95% t interval of 5.52 to 8.48 minutes under the sampling assumptions. After adding the branch to a copy, the neighborhood slope is about −0.006, the mean is 7.86, and the interval is 5.44 to 10.27. The regional values do not change. Demand or work complexity could differ between branches; the chart does not show what would happen if one branch changed its staffing.`,
      `[Notebook lời giải](${visualMaterials}/relationships-solution-${locale}.ipynb). Hệ số góc khi gộp là +0,99 phút mỗi nhân viên, còn hai hệ số riêng đều là −0,74. Trung bình nhóm khu phố là 7,00 phút; khoảng tin cậy t 95% từ 5,52 đến 8,48 phút, với các giả định lấy mẫu. Khi thêm chi nhánh vào bản sao, hệ số góc nhóm khu phố còn khoảng −0,006, trung bình là 7,86 và khoảng là 5,44–10,27. Số liệu nhóm vùng không đổi. Các chi nhánh có thể khác nhau về nhu cầu hoặc độ khó công việc; biểu đồ không cho biết chuyện gì sẽ xảy ra nếu một chi nhánh thay đổi số nhân viên.`,
    )[lang],
    "::end-reading-answer",
  ].join("\n\n");
}

export const relationshipsUnit = visualUnit(
  {
    moduleId: relationshipsKey,
    introKey: "introduction",
    coreKeys: [],
    bookRange: p(
      "Fundamentals of Data Visualization, Chapters 12 and 16: scatterplots, groups, error bars and confidence bands.",
      "Fundamentals of Data Visualization, chương 12 và 16: biểu đồ phân tán, phân nhóm, thanh sai số và dải tin cậy.",
    ),
    map: p(
      "Start with paired observations and comparisons within groups. Then separate the spread of observations from uncertainty about a parameter. Check the label and assumptions before reading any interval or band.",
      "Bắt đầu từ các cặp giá trị của cùng một đơn vị quan sát và so sánh trong từng nhóm. Sau đó phân biệt độ phân tán của các quan sát với độ bất định khi ước lượng một tham số. Đọc nhãn và giả định trước khi diễn giải khoảng hoặc dải.",
    ),
    concepts: [
      {
        key: "stratified-scatter",
        after: "introduction",
        title: p(
          "Read relationships from paired observations",
          "Đọc mối liên hệ từ các cặp quan sát",
        ),
        passage: ["Wilke Chapter 12: visualizing associations", association],
        focus: p(
          "Compare the first ungrouped scatterplot with the version identifying two groups.",
          "So hình phân tán ban đầu với hình có ký hiệu cho hai nhóm.",
        ),
        theory: [
          [
            p(
              "Define a point before drawing it",
              "Xác định mỗi điểm biểu thị gì",
            ),
            p(
              "A scatterplot maps two quantitative measurements on the same observational unit to x and y. Label both units and identify what one point represents. Look for direction, form, spread and unusual points. Do not connect records as if their file order were time. When observations overlap, report multiplicity or use a transparency or count display to make it visible.",
              "Biểu đồ phân tán đặt hai số đo của cùng một đơn vị quan sát lên trục x và y. Ghi đơn vị trên hai trục và cho biết một điểm đại diện cho gì. Quan sát chiều liên hệ, dạng phân bố của đám điểm, mức phân tán và điểm khác thường. Không nối các dòng theo thứ tự trong tệp như thể đó là trình tự thời gian. Nếu nhiều điểm trùng vị trí, hãy báo số điểm trùng hoặc dùng độ trong suốt hay ký hiệu số lượng.",
            ),
          ],
          [
            p(
              "A fitted line describes a comparison",
              "Đường khớp mô tả một cách so sánh",
            ),
            p(
              "A linear fit describes how fitted y changes per unit of x. It is not a time trajectory, a guarantee for a new observation, or evidence of an intervention's effect. A pooled fit compares records across and within groups. Separate fits compare within groups. Group averages and group composition can drive the pooled direction. Mark groups with shapes as well as color and compare on common axes.",
              "Hệ số góc của đường khớp tuyến tính cho biết giá trị y trên đường thay đổi bao nhiêu khi x tăng một đơn vị. Đường này không phải diễn biến theo thời gian, không bảo đảm kết quả cho lượt mới và không chứng minh tác động của một can thiệp. Đường gộp dùng cả so sánh giữa nhóm lẫn trong nhóm; mỗi đường riêng chỉ so trong nhóm đó. Mức trung bình và thành phần các nhóm có thể chi phối chiều của đường gộp. Dùng cả hình dạng điểm lẫn màu để phân nhóm và so trên các trục giống nhau.",
            ),
          ],
          [
            p(
              "Check how the pooled and grouped slopes differ",
              "Kiểm tra chiều của đường gộp và đường theo nhóm",
            ),
            p(
              `The regional branches generally have higher staffing and longer waits. Read the grouped panel before concluding that longer waits occur at higher staffing within a branch category. The staffing ranges overlap only partially; don't extend the grouped lines into ranges where that group was not observed.\n\n::reading-figure ${branchScatterId}`,
              `Chi nhánh vùng thường có nhiều người trực hơn và thời gian chờ lâu hơn. Xem hình tách nhóm trước khi kết luận rằng trong cùng một loại chi nhánh, nơi có nhiều nhân viên hơn cũng chờ lâu hơn. Khoảng số nhân viên của hai nhóm chỉ trùng một phần; không kéo dài đường của nhóm đến vùng chưa có quan sát.\n\n::reading-figure ${branchScatterId}`,
            ),
          ],
        ],
      },
      {
        key: "mean-interval",
        after: "stratified-scatter",
        title: p(
          "Distinguish observed spread from a confidence interval",
          "Phân biệt độ phân tán quan sát với khoảng tin cậy",
        ),
        passage: ["Wilke Chapter 16: visualizing uncertainty", uncertainty],
        focus: p(
          "Find Figure 16.5 and identify what changes between its interval types even though the observations stay fixed.",
          "Tìm Hình 16.5 và xem ý nghĩa các khoảng khác nhau thế nào dù vẫn dùng cùng các quan sát.",
        ),
        theory: [
          [
            p(
              "Spread and precision answer different questions",
              "Độ phân tán và độ chính xác trả lời hai câu hỏi khác nhau",
            ),
            p(
              "Sample standard deviation (SD) measures spread among observations. The standard error of the mean (SE) measures the sampling variation of the mean. For independent observations with a common distribution, estimate it with SD divided by the square root of n. More comparable, independent observations can improve precision without making individual values less variable. An error bar is a graphic; it can represent SD, SE, a confidence interval or another stated quantity.",
              "Độ lệch chuẩn mẫu (SD) đo mức chênh lệch giữa các quan sát. Sai số chuẩn của trung bình (SE) đo mức dao động của trung bình khi lấy mẫu lại. Nếu quan sát độc lập và cùng phân bố, ước tính SE bằng SD chia căn bậc hai của n. Có thêm quan sát độc lập, cùng loại có thể làm ước lượng chính xác hơn, chứ không làm từng giá trị bớt phân tán. Thanh sai số chỉ là ký hiệu đồ họa; nó có thể biểu diễn SD, SE, khoảng tin cậy hoặc một đại lượng khác được ghi rõ.",
            ),
          ],
          [
            p(
              "State what makes the interval valid",
              "Nêu điều kiện để dùng khoảng tin cậy",
            ),
            p(
              "For a two-sided t interval for a mean, use the sample mean plus or minus the t critical value times SE, with n − 1 degrees of freedom. With independent draws from a normal population, about 95% of intervals built by the 95% method would cover its fixed mean over repeated sampling. That does not put 95% of observed or future values inside this particular interval. With only six observations, strong skew, extreme observations, shared demand shocks or nonrepresentative branch selection can undermine the interpretation. The fictional example illustrates the method under its assumptions; it is not evidence about real branches.",
              "Để lập khoảng tin cậy t hai phía cho trung bình, lấy trung bình mẫu cộng và trừ tích của giá trị tới hạn t với SE, dùng n − 1 bậc tự do. Nếu lấy mẫu độc lập từ tổng thể có phân bố chuẩn và lặp lại nhiều lần, khoảng 95% các khoảng lập theo phương pháp 95% sẽ chứa trung bình cố định của tổng thể. Điều đó không có nghĩa khoảng cụ thể này chứa 95% giá trị quan sát hay giá trị tương lai. Với chỉ sáu quan sát, phân bố lệch mạnh, điểm quá xa, biến động nhu cầu chung hoặc cách chọn chi nhánh thiếu đại diện đều làm diễn giải kém tin cậy. Ví dụ giả lập minh họa phương pháp theo giả định; không phải bằng chứng về chi nhánh thực.",
            ),
          ],
          [
            p(
              "Compare the points and the interval",
              "So các điểm quan sát với khoảng tin cậy",
            ),
            p(
              `The individual observations at 5 and 9 minutes sit outside the illustrated interval. This is not a contradiction: the interval is for the mean, not for individual outcomes.\n\n::reading-figure ${branchMeanId}`,
              `Hai giá trị quan sát 5 và 9 phút nằm ngoài khoảng minh họa. Điều này không mâu thuẫn: khoảng dành cho trung bình, không dành cho từng quan sát.\n\n::reading-figure ${branchMeanId}`,
            ),
          ],
        ],
      },
      {
        key: "bands-and-contrasts",
        after: "mean-interval",
        title: p(
          "Read bands and compare estimates directly",
          "Đọc dải và so sánh trực tiếp các ước lượng",
        ),
        passage: [
          "Wilke Chapter 16: confidence bands and comparisons",
          uncertainty,
        ],
        focus: p(
          "Compare Figures 16.7–16.8, then see what the trend bands show in Figures 16.15 and 16.17.",
          "So Hình 16.7–16.8, rồi xem các dải quanh đường xu hướng biểu diễn gì trong Hình 16.15 và 16.17.",
        ),
        theory: [
          [
            p(
              "A band for a fitted mean is not a prediction band",
              "Dải cho trung bình khớp không phải dải dự đoán",
            ),
            p(
              "A pointwise confidence band displays intervals for the fitted mean response at individual x values. A 95% interval at each specified x does not by itself guarantee 95% coverage of an entire curve. A prediction interval answers a different question about an individual future response and, in the usual linear model, adds the variation of an individual response. State what the band targets, how it was constructed and where the data support the fit. Do not extrapolate just because shading can be extended.",
              "Dải tin cậy theo từng điểm gồm các khoảng cho giá trị trung bình của đáp ứng tại từng x. Khoảng 95% ở mỗi x đã chọn không tự bảo đảm độ bao phủ 95% cho toàn bộ đường. Khoảng dự đoán trả lời câu hỏi khác, về một kết quả riêng trong tương lai; trong mô hình tuyến tính thông thường, nó tính thêm độ biến động của kết quả riêng đó. Hãy ghi đại lượng mà dải nhắm tới, cách xây dựng và vùng có dữ liệu để khớp. Việc kéo dài phần tô màu không làm ngoại suy đáng tin hơn.",
            ),
          ],
          [
            p(
              "The contrast needs its own interval",
              "Chênh lệch cần có khoảng ước lượng riêng",
            ),
            p(
              "If the question asks whether two population means differ, compute the difference and an interval for that difference. For two independent samples, the standard error of their difference uses both group variances and sample sizes; for paired observations, analyze the within-pair differences instead. Overlap or nonoverlap between separately drawn intervals is not a general test. A plot can highlight a contrast without claiming the policy that caused it.",
              "Nếu câu hỏi là hai trung bình tổng thể có khác nhau không, hãy tính chênh lệch và lập khoảng cho chính chênh lệch đó. Với hai mẫu độc lập, sai số chuẩn của hiệu phụ thuộc phương sai và cỡ mẫu của cả hai nhóm. Nếu dữ liệu theo cặp, hãy phân tích hiệu trong từng cặp. Nhìn hai khoảng riêng có chồng nhau hay không không thay thế được kiểm định. Biểu đồ có thể làm rõ chênh lệch nhưng không tự xác định chính sách nào gây ra nó.",
            ),
          ],
        ],
      },
    ],
    review: [
      [
        p(
          "Why can the pooled slope be positive when both category slopes are negative?",
          "Vì sao đường gộp có thể dốc lên khi đường của cả hai nhóm đều dốc xuống?",
        ),
        p(
          "The pooled fit also compares groups with different centers. Within each group, comparisons can have the opposite direction. Neither fit alone establishes causation.",
          "Đường gộp còn so các nhóm có vị trí trung tâm khác nhau. So trong nhóm có thể ra chiều ngược lại. Chỉ một đường khớp không đủ để kết luận nhân quả.",
        ),
      ],
      [
        p(
          "Does a 95% interval for a group mean need to contain 95% of the branch observations?",
          "Khoảng tin cậy 95% cho trung bình nhóm có cần chứa 95% quan sát của các chi nhánh không?",
        ),
        p(
          "No. It is a procedure for estimating a fixed population mean. To show individual observations, draw their dots or another distribution plot.",
          "Không. Đó là phương pháp ước lượng trung bình cố định của tổng thể. Muốn cho thấy từng quan sát, hãy vẽ điểm hoặc biểu đồ phân bố phù hợp.",
        ),
      ],
      [
        p(
          "Two separate mean intervals overlap. What can you draw to answer the difference question more directly?",
          "Hai khoảng cho hai trung bình chồng một phần. Nên vẽ gì để trả lời trực tiếp câu hỏi về chênh lệch?",
        ),
        p(
          "Draw the estimated difference with its own interval and a reference line at zero. Use a method matched to the sampling design.",
          "Vẽ chênh lệch ước lượng cùng khoảng của chính nó và mốc 0. Dùng phương pháp phù hợp với cách lấy mẫu.",
        ),
      ],
      [
        p(
          "Which kind of interval is needed for the next individual observation at a specified x?",
          "Cần loại khoảng nào cho một quan sát mới tại x đã chọn?",
        ),
        p(
          "A prediction interval under an appropriate model, not merely an interval for the fitted mean.",
          "Cần khoảng dự đoán theo mô hình phù hợp, không chỉ khoảng tin cậy cho giá trị trung bình trên đường khớp.",
        ),
      ],
    ],
    reviewLinks: [["Wilke Chapter 16: error bars and bands", uncertainty]],
    practiceSource: p(
      "Use the figures to name the target of every interval before interpreting its width.",
      "Dùng các hình trong chương để nêu khoảng dành cho đại lượng nào trước khi diễn giải độ rộng.",
    ),
  },
  title,
  [
    p(
      "Compare pooled and grouped associations without making a causal claim.",
      "So mối liên hệ gộp và theo nhóm mà không kết luận nhân quả.",
    ),
    p(
      "Label a mean interval with its target, level and assumptions.",
      "Ghi rõ khoảng tin cậy dành cho trung bình nào, mức tin cậy và các giả định.",
    ),
    p(
      "Distinguish intervals for means, differences and individual predictions.",
      "Phân biệt khoảng cho trung bình, cho chênh lệch và khoảng dự đoán từng quan sát.",
    ),
  ],
  {
    key: "audit-staffing-and-waits",
    title: p(
      "Audit staffing and wait-time charts",
      "Kiểm tra biểu đồ nhân sự và thời gian chờ",
    ),
    body: p(workshop(0), workshop(1)),
    minutes: 45,
  },
);
