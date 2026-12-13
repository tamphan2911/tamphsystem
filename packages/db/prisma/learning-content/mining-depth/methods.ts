import { node, panel, value as v } from "../lesson-figures/model";
import { bikeCitation, bikeCsv, bikeDays } from "./bike";
import {
  chapter,
  fig,
  h,
  link,
  t,
  weka,
  type Figures,
  type Lesson,
} from "./model";

const bike = link(
  t(
    "Capital Bikeshare daily data (CSV; Fanaee-T, UCI, CC BY 4.0)",
    "Dữ liệu theo ngày Capital Bikeshare (CSV; Fanaee-T, UCI, CC BY 4.0)",
  ),
  bikeCsv,
);
const metadata = link(
  t(
    "UCI Bike Sharing source and variables",
    "Nguồn và định nghĩa biến của UCI Bike Sharing",
  ),
  bikeCitation,
);
const lessonId = (key: string) => "data-mining-" + key;
const target = (key: string) => ({ id: lessonId(key) });
const future = bikeDays.slice(365);
const training = bikeDays.slice(0, 365);
const firstMean = training.reduce((s, r) => s + r[4], 0) / training.length;
const error = (estimate: (i: number) => number) =>
  future.reduce((s, r, i) => s + Math.abs(r[4] - estimate(i)), 0) /
  future.length;
export const forecastErrors = [
  error(() => firstMean),
  error((i) => bikeDays[364 + i]![4]),
];
export const busyCounts = future.slice(1).reduce(
  (counts, row, i) => {
    const actual = row[4] >= 6000,
      predict = future[i]![4] >= 6000;
    counts[predict ? (actual ? 0 : 1) : actual ? 2 : 3]!++;
    return counts;
  },
  [0, 0, 0, 0],
);

export const methodFigures: Figures = {
  "mining-depth-grain": {
    kind: "flow",
    inline: true,
    target: target("workflow-grain-concept"),
    title: t(
      "Build the prediction row at the decision grain",
      "Tạo một dòng dự báo theo đúng đơn vị ra quyết định",
    ),
    caption: t(
      "Each step changes the data used by the next. Historical rental totals and calendar data play different roles.",
      "Mỗi bước chuẩn bị dữ liệu cho bước sau. Lượt thuê quá khứ và dữ liệu lịch có vai trò khác nhau.",
    ),
    steps: [
      node(
        t("Choose the decision", "Xác định quyết định"),
        t(
          "Predict demand for one system and one date.",
          "Dự báo nhu cầu của một hệ thống trong một ngày.",
        ),
      ),
      node(
        t("Summarize compatible histories", "Tổng hợp lịch sử cùng đơn vị"),
        t(
          "Keep one row per date; retain the evidence available by the morning cutoff.",
          "Giữ một dòng mỗi ngày; chỉ lấy thông tin có trước giờ chốt buổi sáng.",
        ),
      ),
      node(
        t("Add the outcome later", "Gắn kết quả sau khi quan sát"),
        t(
          "Compare the prediction with subsequently recorded rentals.",
          "Đối chiếu dự báo với lượt thuê thực tế ghi nhận về sau.",
        ),
      ),
    ],
  },
  "mining-depth-scale": {
    kind: "matrix",
    inline: true,
    target: target("preparation-scale-concept"),
    title: t(
      "Scale for interpretation, comparison or distance",
      "Chuẩn hóa theo mục đích diễn giải, so sánh hoặc tính khoảng cách",
    ),
    caption: t(
      "Scaling numeric columns does not turn an ID or weather code into a meaningful continuous quantity.",
      "Đổi thang cho cột số không biến mã định danh hoặc mã thời tiết thành đại lượng liên tục có ý nghĩa.",
    ),
    corner: t("Operation", "Phép biến đổi"),
    columns: [
      t("What it changes", "Thay đổi gì"),
      t("What to learn from training", "Học gì từ tập huấn luyện"),
    ],
    rows: [
      {
        label: t("Unit conversion", "Đổi đơn vị"),
        cells: [
          t("Rescales by a known unit factor", "Đổi theo hệ số đơn vị đã biết"),
          t("Nothing if the factor is fixed", "Không học gì nếu hệ số cố định"),
        ],
      },
      {
        label: t("Standardization", "Chuẩn hóa z"),
        cells: [
          t(
            "Centers and scales by standard deviation",
            "Trừ trung bình và chia độ lệch chuẩn",
          ),
          t(
            "Use training mean and SD",
            "Lấy trung bình và độ lệch chuẩn của tập huấn luyện",
          ),
        ],
      },
      {
        label: t("Robust scaling", "Chuẩn hóa ít nhạy với ngoại lệ"),
        cells: [
          t(
            "Uses median and quantile spread",
            "Dùng trung vị và độ rộng phân vị",
          ),
          t(
            "Use training median and IQR",
            "Lấy trung vị và IQR của tập huấn luyện",
          ),
        ],
      },
    ],
  },
  "mining-depth-feature-leak": {
    kind: "matrix",
    inline: true,
    target: target("features-holdout-concept"),
    title: t(
      "Available before the forecast or only after the day?",
      "Thông tin sẵn có trước dự báo hay chỉ có khi hết ngày?",
    ),
    caption: t(
      "A day-ahead forecast uses information known at its cutoff. The UCI daily table combines fields with different availability times.",
      "Dự báo cho ngày tới dùng thông tin biết trước giờ chốt. Bảng ngày của UCI ghép các trường có thời điểm sẵn có khác nhau.",
    ),
    corner: t("Candidate field", "Trường dự kiến"),
    columns: [t("Available as an input?", "Dùng làm đầu vào được không?")],
    rows: [
      {
        label: t("Tomorrow’s calendar weekday", "Thứ của ngày mai"),
        cells: [t("Yes, fixed in advance", "Có, biết trước theo lịch")],
      },
      {
        label: t(
          "Tomorrow’s observed daily temperature",
          "Nhiệt độ quan sát của cả ngày mai",
        ),
        cells: [
          t(
            "No; archived forecast is a different field",
            "Không; dự báo thời tiết đã lưu là một trường khác",
          ),
        ],
      },
      {
        label: t(
          "Tomorrow’s casual plus registered rentals",
          "Lượt thuê vãng lai cộng lượt thuê đã đăng ký của ngày mai",
        ),
        cells: [
          t(
            "No, their sum is the target",
            "Không, tổng hai trường chính là nhãn",
          ),
        ],
      },
    ],
  },
  "mining-depth-neighbor-scale": {
    kind: "plots",
    inline: true,
    target: target("similarity-distance-concept"),
    title: t(
      "Distance depends on scale and metric",
      "Khoảng cách phụ thuộc thang đo và công thức tính",
    ),
    caption: t(
      "Illustrative warehouse profiles. Each point is a daily operating profile, not a geographic location. The lines show distances from the target profile, not transfers.",
      "Hồ sơ kho giả lập. Mỗi điểm là một hồ sơ vận hành theo ngày, không phải tọa độ địa lý. Đường nối biểu diễn khoảng cách đến hồ sơ cần so, không phải luồng di chuyển.",
    ),
    panels: [
      panel(
        [
          t(
            "Volume difference per 100 orders",
            "Chênh lệch lượng đơn trên mỗi 100 đơn",
          ),
          t(
            "Delay difference per 10 minutes",
            "Chênh lệch thời gian trễ trên mỗi 10 phút",
          ),
        ],
        {
          points: [
            { at: [0, 0], tone: 0 },
            { at: [1, 4], tone: 1 },
            { at: [3, 1], tone: 2 },
          ],
          lines: [
            {
              points: [
                [0, 0],
                [1, 4],
              ],
              tone: 1,
            },
            {
              points: [
                [0, 0],
                [3, 1],
              ],
              tone: 2,
            },
          ],
        },
        {
          xDomain: [-0.5, 5],
          yDomain: [-0.5, 5],
          equalUnits: true,
          legend: [t("Target", "Hồ sơ cần so"), v("A"), v("B")],
        },
        undefined,
        "coordinate-diagram",
      ),
    ],
  },
  "mining-depth-backtest": {
    kind: "flow",
    inline: true,
    target: target("generalization-curve-concept"),
    title: t(
      "Walk forward without importing the future",
      "Đánh giá cuốn chiếu mà không dùng dữ liệu tương lai",
    ),
    caption: t(
      "Illustration of chronological testing. Each forecast is recorded before revealing that day’s outcome.",
      "Minh họa kiểm tra theo thời gian. Ghi dự báo trước khi xem kết quả của ngày cần dự báo.",
    ),
    steps: [
      node(
        t("2011 reference", "Dữ liệu tham chiếu 2011"),
        t(
          "Fit the frozen mean and fix the comparison protocol.",
          "Tính bình quân cố định và chốt cách so sánh.",
        ),
      ),
      node(
        t("Predict 1 January 2012", "Dự báo ngày 1/1/2012"),
        t(
          "Yesterday’s known rentals are from 31 December 2011.",
          "Lượt thuê đã biết của ngày trước là số ngày 31/12/2011.",
        ),
      ),
      node(
        t("Predict 2 January", "Dự báo ngày 2/1"),
        t(
          "Record error from day 1; use its value only when it becomes available.",
          "Ghi sai số ngày 1; chỉ dùng kết quả ngày 1 sau khi số liệu có sẵn.",
        ),
      ),
    ],
  },
  "mining-depth-bike-matrix": {
    kind: "matrix",
    inline: true,
    target: target("evaluation-matrix-concept"),
    title: t(
      "Test 365 day-ahead alerts against observed rentals",
      "Đối chiếu 365 cảnh báo ngày tới với lượt thuê quan sát",
    ),
    caption: t(
      "2012 after the first day; predict busy when the preceding observed day had at least 6,000 rentals. Rows are actual outcomes.",
      "Năm 2012 sau ngày đầu; dự báo đông nếu ngày trước có ít nhất 6.000 lượt. Hàng biểu thị kết quả thực tế.",
    ),
    corner: t("Observed outcomes", "Kết quả thực tế"),
    columns: [
      t("Alert issued", "Có cảnh báo"),
      t("No alert", "Không cảnh báo"),
    ],
    rows: [
      {
        label: t("Busy day", "Ngày đông"),
        cells: [v(String(busyCounts[0])), v(String(busyCounts[2]))],
      },
      {
        label: t("Not busy", "Ngày không đông"),
        cells: [v(String(busyCounts[1])), v(String(busyCounts[3]))],
      },
    ],
  },
  "mining-depth-source-grain": {
    kind: "matrix",
    inline: true,
    target: target("web-textbook-web-source-representations-v1"),
    title: t(
      "Two real sources, two incompatible levels of detail",
      "Hai nguồn thực, hai mức chi tiết không thể đánh đồng",
    ),
    caption: t(
      "Neither source is private activity data. Document what each extract can and cannot answer.",
      "Cả hai nguồn đều không phải nhật ký hoạt động cá nhân. Nêu câu hỏi mỗi tệp trả lời được và không trả lời được.",
    ),
    corner: t("Source", "Nguồn"),
    columns: [
      t("One row", "Một dòng"),
      t("Not observed", "Không quan sát được"),
    ],
    rows: [
      {
        label: t("WDI population", "Dân số WDI"),
        cells: [
          t("Country, indicator, year", "Quốc gia, chỉ tiêu, năm"),
          t("Individual moves to cities", "Việc từng người chuyển vào đô thị"),
        ],
      },
      {
        label: t("UCI Bike Sharing daily", "Bike Sharing theo ngày của UCI"),
        cells: [
          t("Washington, DC, one date", "Washington, DC, một ngày"),
          t(
            "Station stockouts and unmet demand",
            "Trạm hết xe và nhu cầu chưa đáp ứng",
          ),
        ],
      },
    ],
  },
  "mining-depth-text-split": {
    kind: "flow",
    inline: true,
    target: target("text-text-evaluation-concept"),
    title: t(
      "Evaluate text routing at the point of assignment",
      "Đánh giá phân luồng văn bản đúng thời điểm tiếp nhận",
    ),
    caption: t(
      "Classroom support workflow. A final tag is useful as a label, not as a predictor available at intake.",
      "Quy trình hỗ trợ minh họa. Nhãn lúc kết thúc dùng để đánh giá, không phải biến dự báo sẵn có lúc tiếp nhận.",
    ),
    steps: [
      node(
        t("First message", "Tin nhắn ban đầu"),
        t(
          "Create an intake snapshot and keep negation or phrase information.",
          "Lưu nội dung lúc tiếp nhận và giữ thông tin phủ định hoặc cụm từ.",
        ),
      ),
      node(
        t("Fit and freeze", "Huấn luyện và chốt quy trình"),
        t(
          "Learn vocabulary on earlier training tickets only.",
          "Chỉ học từ vựng từ phiếu huấn luyện trước đó.",
        ),
      ),
      node(
        t("Evaluate later", "Đánh giá trên phiếu về sau"),
        t(
          "Compare predictions to reviewed outcomes by issue and language.",
          "So dự báo với nhãn đã kiểm tra theo nhóm vấn đề và ngôn ngữ.",
        ),
      ),
    ],
  },
};

const prep = chapter(
  "00002-7",
  t(
    "Witten et al., Ch. 2: Attributes and preparing input",
    "Witten và cộng sự, Chương 2: Thuộc tính và chuẩn bị dữ liệu",
  ),
);
const evalBook = chapter(
  "00005-2",
  t(
    "Witten et al., Ch. 5: Credibility and evaluation",
    "Witten và cộng sự, Chương 5: Độ tin cậy và đánh giá",
  ),
);
export const methodLessons: readonly Lesson[] = [
  {
    id: lessonId("workflow-grain-concept"),
    title: t(
      "Decide what one row and one prediction represent",
      "Xác định một dòng và một dự báo đại diện cho điều gì",
    ),
    theory: [
      h(
        t(
          "Separate the decision, grain, cutoff and outcome window",
          "Tách quyết định, đơn vị quan sát, giờ chốt và thời hạn ghi nhận kết quả",
        ),
        t(
          "Start with who acts and when. The grain is the unique key for one modeling row. The cutoff controls which predictors were available when action was possible. The outcome window determines when the label is mature. A chart or model validated at daily-system grain does not validate hourly or station-level decisions.",
          "Bắt đầu từ ai sẽ hành động và lúc nào. Đơn vị quan sát quyết định bộ khóa duy nhất của một dòng mô hình. Giờ chốt giới hạn các biến đã biết khi còn có thể hành động. Thời hạn theo dõi kết quả quyết định lúc nào có thể gắn nhãn. Đánh giá mô hình ở cấp toàn hệ thống theo ngày không đồng nghĩa đã đánh giá quyết định theo giờ hoặc theo trạm.",
        ),
      ),
      h(
        t(
          "Prevent one-to-many joins from duplicating a signal",
          "Tránh để ghép một-nhiều nhân bản tín hiệu",
        ),
        t(
          "A one-to-many join can repeat a daily target on every station row and give busy days undue weight. Aggregate first to the intended grain, or explicitly redefine the task and evaluation for station-day predictions. Check unique keys, unmatched rows and totals before and after joining. A row count that matches only after dropping unmatched days is not a reconciliation.",
          "Ghép một-nhiều có thể lặp nhãn theo ngày ở từng trạm và làm ngày nhiều trạm ảnh hưởng quá mức. Tổng hợp về đúng đơn vị trước khi ghép, hoặc định nghĩa lại bài toán và phép đánh giá ở cấp trạm-ngày. Kiểm tra khóa duy nhất, dòng không khớp và tổng trước/sau ghép. Số dòng bằng nhau chỉ sau khi bỏ các ngày không khớp không phải là đối chiếu đầy đủ.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-grain"),
      h(
        t(
          "Real case: predicting system load",
          "Tình huống thực: dự báo nhu cầu toàn hệ thống",
        ),
        t(
          "The public Capital Bikeshare day file gives 731 system-days and observed totals. Predicting tomorrow’s system total from it is well defined. Sending a truck to individual stations is a different decision requiring station capacity, hourly inventory and truck constraints.",
          "Tệp công khai Capital Bikeshare cho 731 ngày toàn hệ thống cùng tổng lượt đã ghi nhận. Bài toán dự báo tổng lượt ngày mai có thể định nghĩa từ tệp. Điều xe tải đến từng trạm là quyết định khác, cần sức chứa, số xe theo giờ và ràng buộc vận chuyển.",
        ),
      ),
    ],
    practice: t(
      "Write a one-sentence decision, row key, cutoff and outcome for a staffing alert. Then explain why joining the daily count to every hour and summing it would be wrong.",
      "Viết một câu nêu quyết định, khóa dòng, giờ chốt và kết quả của cảnh báo bố trí nhân sự. Giải thích vì sao không được ghép tổng lượt ngày vào từng giờ rồi cộng.",
    ),
    answer: t(
      "For example: before tomorrow opens, flag a system-day likely to exceed 6,000 rentals; key = system + local date, inputs fixed before opening, outcome = observed daily rentals after close. Joining to hours and summing counts the same day repeatedly. To predict hours, use hourly outcomes and validate at that grain.",
      "Ví dụ: trước khi bắt đầu ngày mai, cảnh báo ngày toàn hệ thống có khả năng đạt 6.000 lượt; khóa gồm hệ thống và ngày địa phương; chốt đầu vào trước khi mở; nhãn dùng tổng lượt ghi nhận sau khi kết thúc ngày. Ghép vào từng giờ rồi cộng sẽ đếm lặp cùng ngày. Muốn dự báo theo giờ phải dùng nhãn theo giờ và đánh giá ở cấp đó.",
    ),
    reading: [
      chapter(
        "00001-5",
        t(
          "Witten et al., §1.4: Data mining process",
          "Witten và cộng sự, mục 1.4: Quy trình khai phá dữ liệu",
        ),
      ),
      bike,
      metadata,
    ],
  },
  {
    id: lessonId("preparation-scale-concept"),
    title: t(
      "Fit transformations on training data and keep their units visible",
      "Học phép biến đổi từ tập huấn luyện và ghi rõ đơn vị",
    ),
    theory: [
      h(
        t("What a z-score actually means", "Điểm z thực sự có nghĩa gì?"),
        t(
          "z = (x − training mean) / training SD expresses displacement in training standard deviations. A z-score of 2 is not two rentals or a probability. Standardization makes squared distances less dominated by large numeric units, but does not automatically make features equally important. A standard deviation of zero requires a decision: drop a constant training feature or define how it will be handled.",
          "z = (x − trung bình huấn luyện) / độ lệch chuẩn huấn luyện cho biết giá trị cách trung bình bao nhiêu độ lệch chuẩn. z bằng 2 không phải hai lượt thuê hay một xác suất. Chuẩn hóa giúp đơn vị số lớn ít lấn át khoảng cách bình phương, nhưng không khiến các biến tự động quan trọng như nhau. Nếu độ lệch chuẩn bằng 0, cần bỏ biến hằng trong tập huấn luyện hoặc quy định rõ cách xử lý.",
        ),
      ),
      h(
        t(
          "Detect change instead of scaling it away",
          "Nhận ra thay đổi thay vì chuẩn hóa cho biến mất",
        ),
        t(
          "A model trained on standardized inputs expects the same transformation on later data. Relearning each month’s mean makes every month center on zero, concealing a level shift and changing the model’s input. Median and interquartile range are alternatives when extreme values distort mean and SD, but still must be learned before evaluating.",
          "Mô hình huấn luyện trên biến đã chuẩn hóa cần dùng cùng phép biến đổi cho dữ liệu mới. Tính lại trung bình từng tháng khiến tháng nào cũng có tâm bằng 0, che mất dịch chuyển mức và thay đổi đầu vào mô hình. Trung vị và khoảng tứ phân vị là lựa chọn khác khi ngoại lệ kéo lệch trung bình và độ lệch chuẩn, nhưng cũng phải học trước khi đánh giá.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-scale"),
      h(
        t(
          "Real case: compare the same system over two years",
          "Tình huống thực: so cùng một hệ thống qua hai năm",
        ),
        t(
          "Capital Bikeshare averaged about 3,406 rentals per day in 2011 and 5,600 in 2012. Separate within-year z-scores would center both years at zero even though the raw average rose by about 2,194 rentals. That might help describe unusual days within a year, but not measure the level change. Keep the original columns and document which reference is used.",
          "Capital Bikeshare có bình quân khoảng 3.406 lượt mỗi ngày năm 2011 và 5.600 lượt năm 2012. Nếu chuẩn hóa riêng từng năm, cả hai đều có trung bình z bằng 0 dù số lượt thực tăng khoảng 2.194. Cách đó có thể dùng để tìm ngày bất thường trong từng năm nhưng không đo được dịch chuyển mức. Giữ cột gốc và ghi rõ dùng giai đoạn nào làm mốc.",
        ),
      ),
    ],
    practice: t(
      "Use 2011 as the reference. In a worksheet obtain its mean and sample SD, then calculate one z-score for the first day of 2012 without refitting. What changes if you recenter all of 2012 first?",
      "Lấy 2011 làm giai đoạn tham chiếu. Trên bảng tính, tính trung bình và độ lệch chuẩn mẫu của năm này rồi tính z cho ngày đầu năm 2012 mà không học lại. Kết quả nói lên điều gì khác nếu trừ trung bình của chính năm 2012?",
    ),
    answer: t(
      "Filter dates to 2011 to obtain AVERAGE and STDEV.S. The 1 January 2012 count is 2,294, so z ≈ (2,294 − 3,405.76) / 1,378.75 ≈ −0.81. Using the 2012 mean instead would compare this day to its own year, not to the frozen 2011 reference.",
      "Lọc 2011 để tính AVERAGE và STDEV.S. Ngày 1/1/2012 có 2.294 lượt, nên z ≈ (2.294 − 3.405,76) / 1.378,75 ≈ −0,81. Dùng trung bình 2012 sẽ so ngày đó với chính năm 2012, không còn so với chuẩn 2011 đã chốt.",
    ),
    reading: [prep, bike, metadata],
  },
  {
    id: lessonId("features-holdout-concept"),
    title: t(
      "Test feature usefulness against when the feature arrives",
      "Đánh giá ích lợi của biến cùng với thời điểm có biến",
    ),
    theory: [
      h(
        t(
          "Information leakage versus valid usefulness",
          "Rò rỉ thông tin khác với khả năng dự báo hợp lệ",
        ),
        t(
          "Target leakage occurs when a feature directly encodes the label or information not available at prediction. Evaluation leakage occurs when held-out data shape transformations or model selection. A column can be strongly associated with the target and still be unusable in production. For each candidate record the source, event time, availability time and the decision horizon.",
          "Rò rỉ nhãn xảy ra khi biến chứa ngay kết quả hoặc chứa thông tin chưa biết lúc dự báo. Rò rỉ khi đánh giá xảy ra khi dữ liệu giữ riêng ảnh hưởng đến phép biến đổi hay lựa chọn mô hình. Cột tương quan rất mạnh với nhãn vẫn có thể không dùng được khi triển khai. Ghi nguồn, giờ phát sinh, giờ tra cứu được và mốc cần dự báo cho từng biến.",
        ),
      ),
      h(
        t(
          "Compare one change on the same holdout",
          "So một thay đổi trên cùng dữ liệu giữ riêng",
        ),
        t(
          "A feature ablation compares otherwise identical pipelines with and without a feature. Perform the comparison on development/validation data, using transforms fitted inside training. Keep the final test out of feature selection. A deployable feature must also provide enough lift to justify the cost, delay and missing-value handling it introduces.",
          "Thử bỏ biến là so hai quy trình giống nhau, chỉ khác việc có hoặc không có biến. So trên tập phát triển hoặc kiểm định, và chỉ học phép xử lý từ phần huấn luyện. Không dùng tập kiểm tra cuối để chọn biến. Biến dùng được còn cần mang lại lợi ích đủ bù chi phí, độ trễ và cách xử lý khi nó thiếu.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-feature-leak"),
      h(
        t(
          "Real case: two rental counters add to the answer",
          "Tình huống thực: hai bộ đếm cộng lại thành đáp án",
        ),
        t(
          "UCI defines total rentals as casual plus registered rentals. Using the two realized counters from the day being predicted can produce a perfect score that says nothing about tomorrow. Use yesterday’s closed totals as historical lags and archived forecasts if valid weather information is available.",
          "UCI định nghĩa tổng lượt thuê bằng lượt vãng lai cộng lượt đã đăng ký. Đưa hai số thực tế của ngày cần dự báo vào mô hình có thể cho điểm hoàn hảo mà không giúp biết trước ngày mai. Có thể dùng tổng của ngày trước đã chốt, và dùng dự báo thời tiết được lưu từ trước nếu có nguồn phù hợp.",
        ),
      ),
    ],
    practice: t(
      "Classify day of week, total rentals two days ago, tomorrow’s realized temperature and tomorrow’s registered rentals as eligible, conditionally eligible, or forbidden for a night-before forecast. State the condition for the historical total.",
      "Phân loại thứ trong tuần, tổng lượt cách hai ngày, nhiệt độ thực tế ngày mai và số lượt đăng ký ngày mai thành dùng được, dùng có điều kiện hoặc không được dùng khi dự báo từ tối hôm trước. Nêu điều kiện của tổng lượt quá khứ.",
    ),
    answer: t(
      "Weekday is known. The two-day lag is usable only if ingested by the cutoff and not silently revised afterward. Tomorrow’s actual temperature and realized registered rentals are forbidden; an archived forecast available at the cutoff is a different feature.",
      "Biết trước thứ trong tuần. Tổng lượt cách hai ngày chỉ dùng được nếu hệ thống đã nhận trước giờ chốt và không âm thầm thay bằng bản sửa sau đó. Nhiệt độ thực tế và lượt đăng ký ngày mai không được dùng; bản dự báo thời tiết đã lưu đúng hạn là biến khác.",
    ),
    reading: [
      chapter(
        "00008-8",
        t(
          "Witten et al., Ch. 8: Data transformations and attributes",
          "Witten và cộng sự, Chương 8: Biến đổi dữ liệu và thuộc tính",
        ),
      ),
      metadata,
    ],
  },
  {
    id: lessonId("similarity-distance-concept"),
    title: t(
      "Choose a distance that matches the intended meaning of similarity",
      "Chọn khoảng cách phù hợp với ý nghĩa của sự tương đồng",
    ),
    theory: [
      h(
        t(
          "A metric specifies how differences combine",
          "Thước đo quy định cách gộp các chênh lệch",
        ),
        t(
          "Manhattan distance adds absolute coordinate differences. Euclidean distance takes the square root of squared differences, giving large differences in one dimension more influence than the sum approach. Both depend on units and weights. A weather code of 3 is not three units of weather: use explicit category comparisons or encode the categories appropriately instead of treating arbitrary codes as coordinates.",
          "Khoảng cách Manhattan cộng chênh lệch tuyệt đối theo từng chiều. Euclid lấy căn bậc hai tổng bình phương, khiến một chênh lệch lớn theo một chiều có ảnh hưởng mạnh hơn cách cộng tuyệt đối. Cả hai phụ thuộc đơn vị và trọng số. Mã thời tiết 3 không phải ba đơn vị thời tiết: cần so theo nhóm hoặc mã hóa phân loại phù hợp, không coi mã tùy ý là tọa độ định lượng.",
        ),
      ),
      h(
        t(
          "Plausibility before clustering",
          "Kiểm tra tính hợp lý trước khi phân cụm",
        ),
        t(
          "The nearest profile on a chart is only nearest under the displayed coordinates and metric. Make the scaling correspond to operational trade-offs and test whether reasonable alternatives change neighbor rankings. If records are sparse or dimensions are numerous, nearest does not mean close enough to borrow a prediction.",
          "Hồ sơ gần nhất trên hình chỉ gần nhất theo tọa độ và thước đo đang dùng. Chọn cách đổi thang phản ánh đánh đổi vận hành rồi kiểm tra thứ hạng láng giềng có đảo khi dùng giả định hợp lý khác không. Nếu dữ liệu thưa hoặc có quá nhiều chiều, gần nhất chưa chắc đủ gần để mượn một dự báo.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-neighbor-scale"),
      h(
        t(
          "Applied case: compare warehouse days",
          "Tình huống ứng dụng: tìm ngày vận hành kho tương tự",
        ),
        t(
          "For the target at (0,0), A = (1,4) and B = (3,1). Manhattan gives 5 and 4; Euclidean gives √17 and √10. Both choose B under the shown equal weights. If relative importance or units change, compare again before taking staffing from a neighboring day.",
          "Với điểm cần so (0,0), A = (1,4) và B = (3,1). Manhattan cho 5 và 4; Euclid cho √17 và √10. Cả hai chọn B khi hai chiều có trọng số như hình. Nếu tầm quan trọng hoặc đơn vị thay đổi, cần so lại trước khi lấy lịch nhân sự từ một ngày tương tự.",
        ),
      ),
    ],
    practice: t(
      "Double the scaled order-volume difference but keep the delay axis unchanged. Compare A and B using Manhattan distance. Discuss which business rule justifies doubling one axis.",
      "Nhân đôi chênh lệch lượng đơn đã đổi thang nhưng giữ nguyên trục chậm giao. So A và B theo Manhattan. Thảo luận quy tắc vận hành nào có thể biện minh cho việc nhân đôi một trục.",
    ),
    answer: t(
      "A becomes (2,4) with distance 6; B becomes (6,1) with distance 7, so the neighbor changes. The change matters if a difference in volume has about twice the operational importance under the chosen scale; it should come from a stated cost or staffing policy, not an arbitrary visual adjustment.",
      "A thành (2,4), khoảng cách 6; B thành (6,1), khoảng cách 7 nên đổi láng giềng. Chỉ nên làm vậy nếu chênh lệch lượng đơn quan trọng hơn theo chi phí hoặc quy tắc bố trí nhân sự được nêu rõ, không phải vì tùy ý đổi hình.",
    ),
    reading: [
      chapter(
        "00004-0",
        t(
          "Witten et al., Ch. 4: Instance-based learning and clustering",
          "Witten và cộng sự, Chương 4: Học dựa trên láng giềng và phân cụm",
        ),
      ),
      weka(26),
    ],
  },
  {
    id: lessonId("generalization-curve-concept"),
    title: t(
      "Separate a learning curve from a time-series backtest",
      "Phân biệt đường cong học với kiểm tra theo thời gian",
    ),
    theory: [
      h(
        t(
          "Name what changes along the horizontal axis",
          "Nêu rõ yếu tố thay đổi trên trục ngang",
        ),
        t(
          "A learning curve changes training sample size and measures performance on a comparable validation design. A complexity curve changes a model setting such as tree depth. A walk-forward backtest instead advances the prediction date. A narrowing gap could come from more data, while a failure versus a future period can reflect a changed population or season. They are different diagnostics.",
          "Đường cong học thay đổi cỡ tập huấn luyện và đo kết quả trên cách kiểm định có thể so sánh. Đồ thị độ phức tạp đổi cấu hình như độ sâu cây. Kiểm tra cuốn chiếu lại dời ngày dự báo tiến về sau. Khoảng cách lỗi hẹp dần có thể do thêm dữ liệu; giảm chất lượng ở kỳ tương lai có thể do đổi tổng thể hoặc mùa. Đây là ba phép chẩn đoán khác nhau.",
        ),
      ),
      h(
        t(
          "Use a rule that could run on that day",
          "Dùng quy tắc thực hiện được tại ngày dự báo",
        ),
        t(
          "A frozen mean is an honest baseline if estimated on earlier dates. Persistence predicts the next value from the latest observed value; it is valid only if that value is available by the forecast time. Fix how initial days and missing lags are handled before comparing; calculate both errors on the same eligible dates.",
          "Bình quân cố định là mốc so sánh hợp lệ nếu tính từ giai đoạn trước. Quy tắc giữ nguyên lấy số gần nhất đã quan sát để dự báo tiếp; chỉ dùng nếu số đó đã có lúc dự báo. Quy định cách xử lý ngày đầu và ngày thiếu độ trễ trước khi so; tính lỗi hai cách trên cùng ngày đủ điều kiện.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-backtest"),
      h(
        t(
          "Real case: forecast daily rentals in 2012",
          "Tình huống thực: dự báo lượt thuê theo ngày năm 2012",
        ),
        t(
          "For 366 dates in 2012, predicting the frozen 2011 mean gives MAE about 2,489 rentals. Predicting the previous calendar day gives about 870, using 31 December 2011 for the first day. This simple baseline captures persistence and part of the level shift. It does not promise the same error in another city or period.",
          "Trên 366 ngày năm 2012, dự báo bằng bình quân cố định 2011 cho MAE khoảng 2.489 lượt. Dùng số ngày liền trước cho khoảng 870 lượt; ngày đầu dùng số 31/12/2011. Mốc so sánh đơn giản này tận dụng việc nhu cầu giữa hai ngày gần nhau thường liên hệ và theo được một phần thay đổi về mức. Không bảo đảm sai số tương tự ở thành phố hoặc giai đoạn khác.",
        ),
      ),
    ],
    practice: t(
      "In a worksheet, align yesterday’s rentals with today’s date, compute absolute errors for both baselines and average over 2012. If two dates of data are missing, what should you check before using the previous row as yesterday?",
      "Trên bảng tính, ghép số lượt ngày trước với đúng ngày cần dự báo, tính sai số tuyệt đối cho hai cách rồi lấy bình quân năm 2012. Nếu tệp thiếu hai ngày, cần kiểm tra gì trước khi coi dòng trước là hôm qua?",
    ),
    answer: t(
      "Check that the date difference is exactly one calendar day. Otherwise the previous row is not necessarily yesterday; use a predefined missing-lag rule or exclude that evaluation date from both models. Recount the dates and label the resulting coverage.",
      "Kiểm tra chênh lệch đúng một ngày theo lịch. Nếu không, dòng trước chưa chắc là hôm qua; dùng quy tắc xử lý thiếu đã định hoặc loại ngày đó khỏi phép so cả hai mô hình. Đếm lại số ngày và nêu độ phủ của kết quả.",
    ),
    reading: [evalBook, bike, metadata],
  },
  {
    id: lessonId("evaluation-matrix-concept"),
    title: t(
      "Translate a confusion matrix into a staffing decision",
      "Chuyển ma trận nhầm lẫn thành thông tin bố trí nhân sự",
    ),
    theory: [
      h(
        t(
          "Track actual outcomes and decisions separately",
          "Tách kết quả thực tế khỏi quyết định",
        ),
        t(
          "A confusion matrix counts actual class crossed with predicted class. Write which class is positive, the evaluation window and the decision threshold. Precision divides true alerts by all alerts. Recall divides true alerts by all actual positives. Accuracy divides both correct cells by total cases; it does not by itself justify a workload plan. If the denominator is zero, the corresponding ratio is undefined, not evidence of perfect performance.",
          "Ma trận nhầm lẫn đếm theo cặp nhãn thực tế và nhãn dự báo. Ghi lớp nào là dương, thời hạn đánh giá và ngưỡng ra quyết định. Precision lấy cảnh báo đúng chia mọi cảnh báo. Recall lấy cảnh báo đúng chia mọi trường hợp dương thực. Độ chính xác lấy hai ô đúng chia tổng; chỉ số này không đủ để bố trí nhân sự. Khi mẫu số bằng 0, tỷ lệ tương ứng không xác định, không phải kết quả hoàn hảo.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-bike-matrix"),
      h(
        t(
          "Real case: alert for a busy bike-rental day",
          "Tình huống thực: cảnh báo ngày thuê xe đông",
        ),
        t(
          "Use days 2–366 of 2012 so every scored day has yesterday within the same year. Alert when yesterday had at least 6,000 rentals. There are 141 hits, 38 false alarms, 38 missed busy days and 148 correct quiet predictions; precision and recall both happen to be 141/179 ≈ 78.8%. Their equality is a property of these counts, not a general rule. Check staffing capacity and the consequences of misses before adoption.",
          "Dùng từ ngày thứ 2 đến 366 của năm 2012 để mọi ngày đánh giá đều có ngày hôm trước trong cùng năm. Cảnh báo nếu hôm qua có ít nhất 6.000 lượt. Có 141 cảnh báo đúng, 38 cảnh báo nhầm, 38 ngày đông bỏ sót và 148 ngày không đông dự báo đúng; precision và recall tình cờ đều là 141/179 ≈ 78,8%. Hai tỷ lệ bằng nhau do số đếm trong bảng này, không phải quy luật. Trước khi áp dụng cần kiểm tra sức bố trí nhân sự và hậu quả bỏ sót.",
        ),
      ),
    ],
    practice: t(
      "Compare to always predicting not busy on these same dates. Show alerts, recall and accuracy, then say why neither model score measures the effect of adding staff.",
      "So với quy tắc luôn dự báo ngày không đông trên cùng các ngày. Tính số cảnh báo, recall và độ chính xác. Vì sao điểm của cả hai không đo được tác động của việc tăng người?",
    ),
    answer: t(
      "Always-not-busy sends zero alerts, has recall 0/179 = 0 and accuracy 186/365 ≈ 51.0%; precision is undefined. Persistence gives 289/365 ≈ 79.2% accuracy but still misses 38 busy days. Historical labels evaluate predictions; they do not tell us what staffing intervention would change.",
      "Luôn dự báo không đông tạo 0 cảnh báo, recall 0/179 = 0 và độ chính xác 186/365 ≈ 51,0%; precision không xác định. Dùng ngày hôm qua đạt 289/365 ≈ 79,2% nhưng vẫn bỏ sót 38 ngày đông. Nhãn lịch sử dùng đánh giá dự báo, không cho biết tăng người sẽ thay đổi kết quả thế nào.",
    ),
    reading: [evalBook, bike, metadata],
  },
  {
    id: lessonId("web-textbook-web-source-representations-v1"),
    title: t(
      "A public source is useful only for the unit it observes",
      "Nguồn công khai chỉ trả lời được theo đơn vị mà nó quan sát",
    ),
    theory: [
      h(
        t(
          "Compare snapshots, events and published aggregates",
          "Phân biệt bản chụp, sự kiện và số liệu tổng hợp công bố",
        ),
        t(
          "A page snapshot records what a source displayed at capture time. An event table reports instrumented actions subject to logging coverage. A published aggregate may estimate a whole country-year and have a revision policy. Similar labels on these sources do not make their rows directly joinable. Use an approved export or public interface, preserve source and extraction dates, and check how revisions and missing keys are recorded.",
          "Bản chụp trang ghi nội dung nguồn hiển thị lúc lưu. Bảng sự kiện ghi những hành động có hệ thống ghi nhận, tùy phạm vi theo dõi. Số liệu tổng hợp công bố có thể là ước tính cho toàn quốc theo năm và có thể được chỉnh lại. Tên cột giống nhau không có nghĩa ghép trực tiếp được. Dùng tệp được phép hoặc giao diện công khai, lưu nguồn và ngày lấy, rồi kiểm tra cách ghi lần chỉnh sửa và khóa bị thiếu.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-source-grain"),
      h(
        t(
          "Real case: comparing Vietnam population indicators",
          "Tình huống thực: so các chỉ tiêu dân số Việt Nam",
        ),
        t(
          "World Bank reports Vietnam’s urban share at about 35.57% in 2020 and 38.49% in 2024, while the respective population estimates are about 98.08 and 100.99 million. Pair by country and year, retain both indicator identifiers and the source revision. The 2.92 percentage-point rise does not directly count migration; urban classification, mortality and births can also affect shares.",
          "World Bank công bố tỷ lệ dân số đô thị của Việt Nam khoảng 35,57% năm 2020 và 38,49% năm 2024, trong khi tổng dân số ước tính lần lượt khoảng 98,08 và 100,99 triệu. Ghép theo quốc gia và năm, lưu cả mã chỉ tiêu và lần cập nhật nguồn. Mức tăng 2,92 điểm phần trăm không đếm trực tiếp số người di cư; cách phân loại đô thị, tử vong và sinh cũng ảnh hưởng đến tỷ lệ.",
        ),
      ),
    ],
    practice: t(
      "Using the two endpoints, estimate the urban population for both years. What would you say if one of the two indicator-year pairs were missing?",
      "Dùng hai mốc đầu cuối để ước tính dân số đô thị mỗi năm. Nếu một trong hai chỉ tiêu bị thiếu ở một năm, bạn sẽ báo cáo thế nào?",
    ),
    answer: t(
      "Multiply the national total by the share in decimals: about 34.89 million in 2020 and 38.87 million in 2024. The product is an approximate indicator-based estimate, not a migrant count. Leave an unpaired year missing; do not assume its share or impute zero simply to complete a plot.",
      "Nhân tổng dân số với tỷ lệ dạng thập phân: khoảng 34,89 triệu năm 2020 và 38,87 triệu năm 2024. Đây là ước tính từ chỉ tiêu, không phải số người di cư. Để trống năm ghép thiếu; không tự coi tỷ lệ bằng 0 chỉ để vẽ đủ điểm.",
    ),
    reading: [
      link(
        t(
          "World Bank: Vietnam urban share",
          "World Bank: Tỷ lệ dân số đô thị Việt Nam",
        ),
        "https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS?locations=VN",
      ),
      link(
        t(
          "Vietnam urban share snapshot (CSV)",
          "Tệp tỷ lệ dân số đô thị Việt Nam đã lưu (CSV)",
        ),
        "/course-materials/practice/data-mining/vietnam-urban-share-wdi-2020-24.csv",
      ),
      link(
        t(
          "Vietnam population snapshot (CSV)",
          "Tệp dân số Việt Nam đã lưu (CSV)",
        ),
        "/course-materials/practice/data-mining/vietnam-population-wdi-2020-24.csv",
      ),
      link(
        t(
          "World Bank: official API query structure",
          "World Bank: Cấu trúc truy vấn API chính thức",
        ),
        "https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures",
      ),
    ],
  },
  {
    id: lessonId("text-text-evaluation-concept"),
    title: t(
      "Evaluate which kinds of messages are being misrouted",
      "Đánh giá nhóm tin nhắn nào bị chuyển sai",
    ),
    theory: [
      h(
        t(
          "The prediction-time document and the label are different",
          "Văn bản lúc dự báo và nhãn kết quả là hai thứ khác nhau",
        ),
        t(
          "For routing at intake, the input is the content visible before assignment. Later replies and final tags can supply labels, not inputs. Fit vocabulary and weights on earlier tickets; group related messages, then test on later independent threads. For rare classes, report per-class recall and sample size. Overall accuracy can mostly reflect the most common request type.",
          "Nếu chuyển phiếu ngay khi tiếp nhận, đầu vào chỉ là nội dung đã thấy trước khi phân công. Phản hồi và nhãn cuối dùng làm kết quả, không làm đầu vào. Học từ vựng và trọng số trên phiếu cũ, gom các tin cùng vụ việc rồi đánh giá trên luồng về sau độc lập. Với nhóm hiếm, báo recall từng lớp và cỡ mẫu; độ chính xác chung có thể chủ yếu phản ánh yêu cầu phổ biến nhất.",
        ),
      ),
    ],
    evidence: [
      fig("mining-depth-text-split"),
      h(
        t(
          "Applied case: Vietnamese payment-support tickets",
          "Tình huống ứng dụng: phiếu hỗ trợ thanh toán bằng tiếng Việt",
        ),
        t(
          "Use synthetic messages rather than exposing customers. A phrase such as 'không nhận được tiền' should be distinguishable from 'đã nhận được tiền'. A review should check errors on negative phrases, mixed Vietnamese/English messages and new templates. Sending all mixed-language cases to a human can improve error control but raises workload and changes the set on which automated accuracy is reported.",
          "Dùng câu giả lập thay vì đưa tin nhắn thật của khách lên lớp. Cụm 'không nhận được tiền' cần phân biệt với 'đã nhận được tiền'. Khi so lỗi, xem riêng câu phủ định, tin nhắn trộn tiếng Việt và tiếng Anh, và mẫu câu mới. Chuyển mọi câu trộn ngôn ngữ cho nhân viên có thể giúp kiểm soát lỗi nhưng tăng khối lượng và đổi tập dùng để báo độ chính xác tự động.",
        ),
      ),
    ],
    practice: t(
      "In a 100-ticket simulation, a route is correct for 80 of 80 common cases and 6 of 20 payment disputes. Compute overall accuracy and dispute recall if those six are all of the disputes correctly routed. What would you ask to see before launch?",
      "Trong mô phỏng 100 phiếu, mô hình chuyển đúng cả 80 phiếu phổ biến và 6 trong 20 phiếu tranh chấp thanh toán. Tính độ chính xác chung và recall tranh chấp nếu sáu phiếu này là toàn bộ tranh chấp chuyển đúng. Trước khi triển khai cần xem gì thêm?",
    ),
    answer: t(
      "Overall accuracy is 86%; dispute recall is 6/20 = 30%. Ask for the class confusion table, counts by language and label quality, plus operational cost and a review plan for missed disputes. A good overall score does not remove the dispute failure.",
      "Độ chính xác chung 86%; recall tranh chấp 6/20 = 30%. Cần ma trận nhầm lẫn theo lớp, số phiếu theo ngôn ngữ và chất lượng nhãn, cùng chi phí vận hành và kế hoạch rà soát tranh chấp bị bỏ sót. Điểm chung cao không xóa được vấn đề ở nhóm tranh chấp.",
    ),
    reading: [
      evalBook,
      link(
        t(
          "Vu et al.: Vietnamese word segmentation",
          "Vu và cộng sự: Tách từ tiếng Việt",
        ),
        "https://aclanthology.org/N18-5012/",
      ),
    ],
  },
];
