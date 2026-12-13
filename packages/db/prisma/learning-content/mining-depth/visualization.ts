import { panel, value as v } from "../lesson-figures/model";
import {
  bikeCitation,
  bikeCsv,
  bikeOctober,
  bikeWeather,
  histogramPlot,
  scatterPlot,
} from "./bike";
import { fig, h, lab, link, t, weka, type Figures, type Lesson } from "./model";

const bike = link(
  t(
    "Capital Bikeshare daily data (CSV, adapted from Fanaee-T, UCI, CC BY 4.0)",
    "Dữ liệu theo ngày Capital Bikeshare (CSV, trích từ Fanaee-T, UCI, CC BY 4.0)",
  ),
  bikeCsv,
);
const bikeSource = link(
  t(
    "UCI: Bike Sharing variables and source",
    "UCI: Nguồn và định nghĩa biến của bộ dữ liệu Bike Sharing",
  ),
  bikeCitation,
);
const target = (key: string) => ({ id: "data-mining-visualization-" + key });
const num = (n: number) =>
  t(
    n.toLocaleString("en-US", { maximumFractionDigits: 1 }),
    n.toLocaleString("vi-VN", { maximumFractionDigits: 1 }),
  );
const bins = histogramPlot("2012", 2000, false);
const days = t("Day of October 2012", "Ngày trong tháng 10/2012");
const rentals = t("Recorded rentals", "Lượt thuê ghi nhận");
const weatherTicks = [0, 1, 2].map(
  (i) => [i, t("Code " + (i + 1), "Mã " + (i + 1))] as const,
);
const october = bikeOctober.map((r) => [Number(r[0].slice(-2)), r[4]] as const);
const octoberGap = [
  october.filter(([day]) => day <= 28),
  october.filter(([day]) => day > 29),
];
const linePanel = (hasGap: boolean) =>
  panel(
    [days, rentals],
    {
      lines: (hasGap ? octoberGap : [october]).map((points) => ({
        points,
        tone: 0,
      })),
      points: (hasGap ? octoberGap.flat() : october).map((at) => ({
        at,
        tone: at[0] === 29 ? 2 : 0,
      })),
    },
    {
      xDomain: [1, 31],
      yDomain: [0, 8500],
      xTicks: [1, 8, 15, 22, 29, 31].map((n) => [n, v(String(n))]),
    },
    hasGap
      ? t(
          "Counterfactual: the value is unavailable",
          "Giả định: không có số liệu ngày 29",
        )
      : t(
          "Observed data: very low, not missing",
          "Số liệu thực: rất thấp, không phải bị thiếu",
        ),
    "time-series",
  );

export const vizFigures: Figures = {
  "mining-viz-question-map": {
    kind: "matrix",
    inline: true,
    target: target("textbook-chart-comparison-design-v1"),
    title: t(
      "Choose the view that answers the decision",
      "Chọn dạng đồ thị trả lời đúng câu hỏi",
    ),
    caption: t(
      "These are alternatives, not sequential steps. Every choice starts from the data grain and the question.",
      "Đây là các lựa chọn, không phải các bước nối tiếp. Mỗi lựa chọn phải xuất phát từ đơn vị quan sát và câu hỏi.",
    ),
    corner: t("Question", "Câu hỏi"),
    columns: [
      t("Useful view", "Dạng nên dùng"),
      t("Check before comparing", "Điều cần kiểm tra"),
    ],
    rows: [
      {
        label: t("How variable is demand?", "Nhu cầu dao động thế nào?"),
        cells: [
          t("Histogram or cumulative plot", "Histogram hoặc đồ thị tích lũy"),
          t(
            "Same bands and population of days",
            "Cùng khoảng chia và tập ngày",
          ),
        ],
      },
      {
        label: t(
          "Does weather move with demand?",
          "Thời tiết có biến động cùng nhu cầu?",
        ),
        cells: [
          t(
            "Scatterplot, then compare groups",
            "Đồ thị phân tán rồi so từng nhóm",
          ),
          t(
            "Same dates and level of aggregation",
            "Cùng ngày và cùng mức tổng hợp",
          ),
        ],
      },
      {
        label: t("When did the pattern change?", "Mẫu hình thay đổi lúc nào?"),
        cells: [
          t("Dated line or points", "Đường hoặc điểm theo thời gian"),
          t(
            "Gaps and changes in measurement",
            "Khoảng thiếu và thay đổi cách đo",
          ),
        ],
      },
      {
        label: t("How do groups differ?", "Các nhóm khác nhau ra sao?"),
        cells: [
          t("Bars or dots on shared scales", "Cột hoặc điểm trên thang chung"),
          t(
            "Comparable denominators and group sizes",
            "Mẫu số phù hợp và số quan sát từng nhóm",
          ),
        ],
      },
    ],
  },
  "mining-viz-rental-width": {
    kind: "plots",
    inline: true,
    target: target("distribution-concept"),
    title: t(
      "2012 rentals: counts in equal-width bins",
      "Lượt thuê năm 2012: số ngày trong các khoảng bằng nhau",
    ),
    caption: t(
      "Each bar spans 2,000 rentals; the 6,000–7,999 band contains 167 of 366 observed days. These are counts, not rates or forecast probabilities.",
      "Mỗi cột rộng 2.000 lượt thuê; khoảng 6.000 đến dưới 8.000 có 167 trong 366 ngày quan sát. Đây là số đếm, không phải xác suất dự báo.",
    ),
    panels: [{ plot: bins.plot }],
  },
  "mining-viz-rental-scatter": {
    kind: "plots",
    inline: true,
    target: target("scatter-concept"),
    title: t(
      "Daily weather and rental volume, Washington, DC",
      "Thời tiết và lượt thuê mỗi ngày tại Washington, DC",
    ),
    caption: t(
      "Each point is an observed day. The temperature field is normalized, not a temperature in degrees. Colors mark recorded weather categories; overlapping points do not mean days were removed.",
      "Mỗi điểm là một ngày quan sát. Trục nhiệt độ là chỉ số chuẩn hóa, không phải số độ. Màu biểu thị nhóm thời tiết; các điểm trùng vị trí không có nghĩa là đã loại bớt ngày.",
    ),
    panels: [
      {
        plot: scatterPlot("2011", 0).plot,
        label: t("2011 · 365 days", "2011 · 365 ngày"),
      },
      {
        plot: scatterPlot("2012", 0).plot,
        label: t("2012 · 366 days", "2012 · 366 ngày"),
      },
    ],
  },
  "mining-viz-october-gap": {
    kind: "plots",
    inline: true,
    target: target("time-plots-concept"),
    title: t(
      "A recorded low versus a missing day",
      "Một ngày có số thấp và một ngày bị thiếu dữ liệu",
    ),
    caption: t(
      "Same axes and October 2012 days in both panels. Top: 29 October has 22 recorded rentals. Bottom: the same value is withheld deliberately to illustrate a gap. The lower panel is not another source file.",
      "Hai đồ thị dùng cùng trục và cùng các ngày tháng 10/2012. Trên: ghi nhận 22 lượt thuê ngày 29/10. Dưới: cố tình ẩn giá trị đó để minh họa khoảng thiếu. Hình dưới không phải một nguồn dữ liệu khác.",
    ),
    panels: [linePanel(false), linePanel(true)],
  },
  "mining-viz-weather-denominator": {
    kind: "plots",
    inline: true,
    target: target("encoding-concept"),
    title: t(
      "Weather categories: totals and averages tell different stories",
      "Các nhóm thời tiết: tổng lượt và bình quân trả lời khác nhau",
    ),
    caption: t(
      "Same 731 days in both views. Code 1: clear/partly cloudy; 2: mist/cloudy; 3: light rain or snow group. The total bars start at zero. The second panel compares mean daily rentals on a separate scale.",
      "Hai đồ thị dùng cùng 731 ngày. Mã 1: quang hoặc ít mây; 2: sương hoặc nhiều mây; 3: nhóm mưa nhẹ hoặc tuyết. Cột tổng bắt đầu ở 0. Đồ thị điểm so lượt thuê bình quân ngày trên thang riêng.",
    ),
    panels: [
      panel(
        [
          t("Weather category", "Nhóm thời tiết"),
          t("Total rentals", "Tổng lượt thuê"),
        ],
        {
          rects: bikeWeather.map(({ sum }, i) => [
            i - 0.29,
            i + 0.29,
            0,
            sum,
            0,
          ]),
        },
        { xDomain: [-0.6, 2.6], yDomain: [0, 2400000], xTicks: weatherTicks },
        t("Workload over all observed days", "Khối lượng trên tất cả ngày"),
        "bar-chart",
      ),
      panel(
        [
          t("Weather category", "Nhóm thời tiết"),
          t("Rentals per day", "Lượt thuê mỗi ngày"),
        ],
        {
          points: bikeWeather.map(({ mean }, i) => ({
            at: [i, mean],
            tone: 1,
          })),
        },
        { xDomain: [-0.6, 2.6], yDomain: [0, 6000], xTicks: weatherTicks },
        t("Averages conditional on weather", "Bình quân theo nhóm thời tiết"),
        "categorical-dot",
      ),
    ],
  },
  "mining-viz-weather-n": {
    kind: "matrix",
    inline: true,
    target: target("encoding-concept"),
    title: t(
      "Read the number of days beside each average",
      "Đọc số ngày cùng với từng giá trị bình quân",
    ),
    caption: t(
      "Capital Bikeshare 2011–2012. Group 3 is sparse; a low mean does not estimate the effect of changing the weather.",
      "Capital Bikeshare 2011–2012. Nhóm 3 có ít ngày; bình quân thấp không đo tác động của việc thay đổi thời tiết.",
    ),
    corner: t("Weather group", "Nhóm thời tiết"),
    columns: [
      t("Days", "Số ngày"),
      t("Total", "Tổng lượt"),
      t("Mean per day", "Bình quân ngày"),
    ],
    rows: bikeWeather.map(({ label, days, sum, mean }) => ({
      label,
      cells: [num(days), num(sum), num(mean)],
    })),
  },
};

export const vizLessons: readonly Lesson[] = [
  {
    id: target("textbook-chart-comparison-design-v1").id,
    title: t(
      "From an operational question to a chart",
      "Từ câu hỏi vận hành đến lựa chọn đồ thị",
    ),
    theory: [
      h(
        t(
          "Start with the grain and intended comparison",
          "Bắt đầu từ đơn vị quan sát và mục đích so sánh",
        ),
        t(
          "The grain says what one row represents: one rental, one day or one station-day. A chart of daily totals visualizes days; it cannot reveal queues at a station by the hour. Specify the population, unit, time span and whether the statistic is a count, a rate, a mean or a distribution. Averages weight observations according to their denominator: the average station does not generally answer the question about the average rider.",
          "Đơn vị quan sát cho biết một dòng đại diện cho một lượt thuê, một ngày hay một trạm trong một ngày. Đồ thị tổng theo ngày mô tả biến động giữa các ngày, không cho thấy khách xếp hàng ở trạm nào vào giờ nào. Ghi rõ đối tượng, đơn vị, thời gian và đại lượng cần xem: số đếm, tỷ lệ, bình quân hay phân bố. Mẫu số quyết định cách mỗi quan sát đóng góp vào bình quân: số bình quân theo trạm thường không trả lời câu hỏi về một người thuê điển hình.",
        ),
      ),
      h(
        t(
          "Choose an encoding, then inspect the unseen records",
          "Chọn cách biểu diễn rồi kiểm tra những gì không hiện trên hình",
        ),
        t(
          "Position on common axes supports direct comparison. Bars use length from a baseline; areas or color intensities usually support less precise judgments. A distribution can reveal tail risk that a mean hides. A scatterplot compares paired values, not two independently sorted columns. Before publishing, check missing values, ties, aggregation and whether a small subgroup disappears in the overall chart.",
          "Vị trí trên cùng thang đo giúp so sánh trực tiếp. Cột biểu thị độ dài từ mốc gốc; so qua diện tích hay độ đậm nhạt thường kém chính xác hơn. Phân bố cho thấy các trường hợp ở đuôi mà bình quân che mất. Đồ thị phân tán phải ghép đúng từng cặp giá trị, không sắp xếp hai cột độc lập rồi ghép lại. Trước khi công bố, kiểm tra số thiếu, các điểm trùng nhau, cách tổng hợp và nhóm nhỏ có bị khuất trong đồ thị chung không.",
        ),
      ),
    ],
    evidence: [
      fig("mining-viz-question-map"),
      h(
        t(
          "Real case: planning bike availability",
          "Tình huống thực: lập kế hoạch bố trí xe",
        ),
        t(
          "Capital Bikeshare recorded 731 daily totals in 2011–2012. The dispatch team might want to know how often the system exceeds a busy-day threshold, whether demand and weather move together, and how demand evolves over the calendar. Those are three different plots. The daily extract cannot decide how many bikes to move to a particular station at 08:00: that needs station-level and time-of-day records, plus evidence of unmet demand.",
          "Capital Bikeshare ghi nhận tổng lượt thuê cho 731 ngày trong hai năm 2011–2012. Nhóm điều phối có thể muốn biết hệ thống vượt ngưỡng ngày đông bao nhiêu lần, thời tiết và lượt thuê có đi cùng nhau không, và nhu cầu đổi thế nào theo lịch. Ba câu hỏi cần ba đồ thị khác nhau. Tệp theo ngày chưa đủ để quyết định chuyển bao nhiêu xe đến một trạm lúc 08:00: cần dữ liệu theo trạm, theo giờ và bằng chứng về nhu cầu chưa được đáp ứng.",
        ),
      ),
    ],
    practice: t(
      "For a weekly operations briefing, choose a plot for (1) how often daily rentals reach 6,000, (2) whether rentals fall abruptly, and (3) how recorded weather relates to rentals. Identify one extra field needed to assess whether high rentals coincide with empty stations.",
      "Để chuẩn bị báo cáo tuần, chọn đồ thị cho (1) tần suất ngày có từ 6.000 lượt, (2) có đợt giảm đột ngột không, và (3) thời tiết ghi nhận liên hệ thế nào với lượt thuê. Nêu một trường bổ sung để xem ngày đông có đi kèm trạm hết xe không.",
    ),
    answer: t(
      "Use a histogram or cumulative distribution for (1), a dated line with gaps explicit for (2), and a grouped scatterplot or weather-group summary for (3). Station ID and time-stamped availability, for example, make it possible to measure station stockouts; high completed rental volume alone does not measure unmet demand.",
      "Dùng histogram hoặc phân bố tích lũy cho câu 1, đường theo ngày đánh dấu khoảng thiếu cho câu 2, và đồ thị phân tán phân nhóm hoặc tóm tắt theo thời tiết cho câu 3. Chẳng hạn, mã trạm và số xe còn lại theo giờ giúp đo tình trạng hết xe; lượt thuê đã thực hiện không đo được nhu cầu chưa đáp ứng.",
    ),
    reading: [weka(27), bike, bikeSource],
  },
  {
    id: target("distribution-concept").id,
    title: t(
      "Read area, not just bar height, in a histogram",
      "Đọc diện tích, không chỉ chiều cao cột histogram",
    ),
    theory: [
      h(
        t(
          "Bins are intervals, not categories",
          "Khoảng chia là đoạn số, không phải nhóm phân loại",
        ),
        t(
          "A histogram groups a quantitative variable into adjacent half-open intervals [low, high), so a value on an internal edge enters exactly one bin. On equal widths, comparing heights in counts or shares gives the same shape. If widths differ, plot frequency density: share divided by interval width. The area then equals the share; summing bar heights would be meaningless. A bar chart for weather categories instead has separate groups and width does not carry a numerical meaning.",
          "Histogram chia biến định lượng thành các khoảng kề nhau [cận dưới, cận trên): điểm đúng ở biên chung chỉ vào một khoảng. Khi các khoảng rộng bằng nhau, dùng số đếm hay tỷ lệ đều cho hình dạng giống nhau. Nếu khác độ rộng, dùng mật độ tần số: tỷ lệ chia độ rộng khoảng. Diện tích khi đó mới bằng tỷ lệ; cộng chiều cao cột không có ý nghĩa. Với biểu đồ cột theo nhóm thời tiết, độ rộng cột không biểu thị một khoảng giá trị.",
        ),
      ),
      h(
        t(
          "Bin choice, tails and operational risk",
          "Cách chia khoảng, đuôi phân bố và rủi ro vận hành",
        ),
        t(
          "A wide bin can hide a second peak; narrow bins can exaggerate noise. The median describes the middle, while a high quantile or an exceedance rate is often more useful for staffing peak demand. Use shared boundaries when comparing groups and a density or proportion when group sizes differ. Before labelling an extreme a data error, check the source and the reason it might be real.",
          "Khoảng quá rộng có thể che mất đỉnh thứ hai; khoảng quá hẹp làm dao động ngẫu nhiên nổi bật. Trung vị mô tả phần giữa, còn phân vị cao hoặc tỷ lệ vượt ngưỡng thường hữu ích hơn khi bố trí nhân sự cho lúc đông. Khi so các nhóm, dùng cùng biên khoảng và dùng mật độ hay tỷ lệ nếu số quan sát khác nhau. Trước khi gọi điểm cực đoan là lỗi, xem lại nguồn và lý do nó có thể là giá trị thật.",
        ),
      ),
    ],
    evidence: [
      fig("mining-viz-rental-width"),
      h(
        t(
          "Real case: busy-day staffing",
          "Tình huống thực: bố trí nhân sự cho ngày đông",
        ),
        t(
          "In 2012, 167 days fell in [6,000,8,000) and 12 in [8,000,10,000). For a threshold of at least 6,000, combine the counts: 179/366 ≈ 48.9%. In 2011 only 1/365 days met the threshold. This is a shift in the historical distributions, not evidence that staffing policy caused the shift. Use the controls to change bin width while holding the year fixed.",
          "Năm 2012 có 167 ngày thuộc [6.000,8.000) và 12 ngày thuộc [8.000,10.000). Nếu ngưỡng là từ 6.000, cộng số ngày: 179/366 ≈ 48,9%. Năm 2011 chỉ có 1/365 ngày đạt ngưỡng. Phân bố giữa hai năm khác nhau, nhưng chưa chứng minh do chính sách nhân sự. Hãy đổi độ rộng khoảng trên đồ thị trong khi giữ nguyên năm.",
        ),
      ),
      lab("histogram"),
    ],
    practice: t(
      "Select 2012 and 2,000 rentals per bin. For [6,000,8,000), read the count and convert it to a share. If reported as percent of days per 1,000 rentals, what height should the same bar have? Try it with the density control.",
      "Chọn năm 2012 và chia mỗi khoảng 2.000 lượt thuê. Đọc số ngày trong [6.000,8.000), rồi tính tỷ lệ. Nếu trục đứng ghi phần trăm số ngày trên mỗi 1.000 lượt, chiều cao cột phải bằng bao nhiêu? Đổi chế độ sang mật độ để đối chiếu.",
    ),
    answer: t(
      "167/366 ≈ 45.6%. The width is two units of 1,000 rentals, so height ≈ 22.8 percentage points per 1,000 rentals. Area 2 × 22.8 recovers the share. The count and the share do not change just because the vertical unit changes.",
      "167/366 ≈ 45,6%. Khoảng rộng hai đơn vị 1.000 lượt, nên chiều cao khoảng 22,8 điểm phần trăm trên 1.000 lượt. Diện tích 2 × 22,8 cho lại tỷ lệ. Đổi đơn vị trên trục đứng không làm đổi số ngày hay tỷ lệ.",
    ),
    reading: [weka(27), bike, bikeSource],
    question: {
      prompt: t(
        "A bin spans 2,000 rentals and contains 30% of days. What is its height in percentage points per 1,000 rentals?",
        "Một khoảng rộng 2.000 lượt chứa 30% số ngày. Chiều cao theo điểm phần trăm trên 1.000 lượt là bao nhiêu?",
      ),
      correct: 1,
      options: [v("30"), v("15"), v("60")],
    },
  },
  {
    id: target("scatter-concept").id,
    title: t(
      "Separate a pooled association from a within-group pattern",
      "Tách quan hệ trên dữ liệu gộp khỏi mẫu hình trong từng nhóm",
    ),
    theory: [
      h(
        t(
          "Read shape, spread and leverage",
          "Đọc dạng quan hệ, độ phân tán và điểm có ảnh hưởng lớn",
        ),
        t(
          "One point represents one pair from the same observation. Inspect direction, curvature, changing vertical spread and isolated points before calculating Pearson’s r. Pearson’s r summarizes linear association; a curved relationship can have small r, and a single distant point can pull an apparent trend. It measures neither a slope in business units nor a causal effect.",
          "Mỗi điểm biểu diễn một cặp số lấy từ cùng một quan sát. Trước khi tính r Pearson, nhìn chiều quan hệ, độ cong, mức phân tán dọc có thay đổi không và các điểm đứng riêng. r Pearson tóm tắt mức liên hệ tuyến tính; quan hệ cong có thể cho r nhỏ, còn một điểm xa có thể kéo xu hướng chung. r không phải độ dốc tính theo đơn vị kinh doanh và không đo tác động nhân quả.",
        ),
      ),
      h(
        t(
          "Hold the scales fixed while checking groups",
          "Giữ nguyên thang đo khi kiểm tra từng nhóm",
        ),
        t(
          "A pooled slope can reflect differences in group averages rather than changes within each group. Compare years or weather strata on common axes, report n and inspect whether groups overlap. Conditioning on a category is a diagnostic, not a guarantee that all confounding is removed. With few observations, a similar r need not imply similar evidence.",
          "Độ dốc của dữ liệu gộp có thể do bình quân giữa các nhóm khác nhau, chứ không phải do biến động trong mỗi nhóm. So theo năm hoặc theo thời tiết trên cùng trục, báo số ngày và xem vùng giá trị có chồng nhau không. Tách nhóm là cách kiểm tra, không bảo đảm đã loại mọi yếu tố gây nhiễu. Với ít điểm, hai hệ số r gần nhau chưa chắc có độ tin cậy tương tự.",
        ),
      ),
    ],
    evidence: [
      fig("mining-viz-rental-scatter"),
      h(
        t(
          "Real case: use the association to ask a better question",
          "Tình huống thực: từ liên hệ quan sát đến một câu hỏi tốt hơn",
        ),
        t(
          "In the 731 days, the normalized temperature index and rentals have a positive pooled Pearson correlation, about 0.63. Both year panels still show spread at similar temperatures. A team preparing for warm days should ask whether staffing, season, weekday and changes in the service affect the relationship rather than predicting an exact increase from r. The weather filter keeps axes unchanged so disappearing observations are not mistaken for a scale change.",
          "Trong 731 ngày, chỉ số nhiệt độ chuẩn hóa và lượt thuê có tương quan Pearson dương, khoảng 0,63 khi gộp hai năm. Trên cả hai đồ thị, cùng mức nhiệt vẫn có những ngày thuê nhiều hoặc ít khác nhau. Khi chuẩn bị cho ngày ấm, nên hỏi thêm về mùa, thứ trong tuần và thay đổi dịch vụ thay vì dùng r để dự đoán một mức tăng cụ thể. Bộ lọc thời tiết giữ nguyên trục để không nhầm số điểm giảm đi với đổi thang đo.",
        ),
      ),
      lab("scatter"),
    ],
    practice: t(
      "Filter to 2012 and weather code 3. Record n and compare the spread with all 2012 days. A manager says the filtered r proves what will happen during future light rain. Give two reasons not to make that claim.",
      "Lọc năm 2012 và mã thời tiết 3. Ghi số ngày rồi so độ phân tán với cả năm 2012. Một quản lý nói r sau lọc chứng minh nhu cầu sẽ đổi thế nào trong các ngày mưa nhẹ sau này. Nêu hai lý do không nên kết luận vậy.",
    ),
    answer: t(
      "The filter leaves only six days. This is a small historical group and the category also includes conditions other than light rain. The comparison is observational, with no control for season, service or day type; it cannot establish a causal effect or a reliable future forecast.",
      "Sau lọc chỉ còn sáu ngày. Đây là nhóm lịch sử rất nhỏ và mã thời tiết còn gồm điều kiện khác ngoài mưa nhẹ. Số liệu quan sát chưa kiểm soát mùa, lịch hoạt động hay loại ngày, nên không đo được tác động nhân quả hoặc cho dự báo đáng tin cậy.",
    ),
    reading: [weka(27), bike, bikeSource],
    question: {
      prompt: t(
        "Why keep the same axes when filtering a scatterplot by year?",
        "Vì sao nên giữ nguyên trục khi lọc đồ thị phân tán theo năm?",
      ),
      correct: 0,
      options: [
        t(
          "So visual differences reflect the observations, not automatic rescaling.",
          "Để khác biệt trên hình phản ánh dữ liệu, không phải đổi thang tự động.",
        ),
        t(
          "It makes the relationship causal.",
          "Để quan hệ trở thành nhân quả.",
        ),
        t(
          "It ensures each year has the same sample size.",
          "Để số quan sát mỗi năm bằng nhau.",
        ),
      ],
    },
  },
  {
    id: target("time-plots-concept").id,
    title: t(
      "A real low, a missing value and a new measurement rule",
      "Giá trị thấp thực, ngày thiếu và thay đổi cách đo là ba việc khác nhau",
    ),
    theory: [
      h(
        t(
          "Order on the date axis is part of the data",
          "Thứ tự và khoảng cách trên trục thời gian thuộc về dữ liệu",
        ),
        t(
          "Use a true date axis. A gap is not a zero and does not prove continuous change. Levels answer how much; differences give absolute change; percentage changes divide by a comparable nonzero baseline. A trailing average uses only current and previous observations, so it can monitor an ongoing process. A centered average uses future data and is retrospective. Note missing periods and compare calendar conditions before attributing an abrupt move.",
          "Dùng trục ngày đúng theo lịch. Khoảng trống không phải số 0 và không chứng minh đường biến động liên tục. Mức cho biết quy mô, chênh lệch cho biết lượng thay đổi, còn tỷ lệ thay đổi chia cho mức gốc có thể so sánh và khác 0. Bình quân trượt lùi chỉ dùng ngày hiện tại và các ngày trước, phù hợp theo dõi đang diễn ra. Bình quân giữa kỳ dùng cả dữ liệu tương lai nên chỉ dùng xem lại. Ghi rõ kỳ thiếu và đối chiếu điều kiện theo lịch trước khi giải thích một biến động đột ngột.",
        ),
      ),
    ],
    evidence: [
      fig("mining-viz-october-gap"),
      h(
        t(
          "Real case: audit a demand alert before reacting",
          "Tình huống thực: kiểm tra cảnh báo trước khi phản ứng",
        ),
        t(
          "The source records 4,459 rentals on 28 October, 22 on 29 October and 1,096 on 30 October 2012. A large observed change deserves a data coverage and operating check. The aggregate file does not report service closures or prove what caused the low. Hiding the 29th changes the question: the 28th-to-30th difference now spans two days and the 29th is unknown.",
          "Nguồn ghi 4.459 lượt ngày 28/10, 22 lượt ngày 29/10 và 1.096 lượt ngày 30/10/2012. Thay đổi lớn đã quan sát cần được kiểm tra độ phủ và tình trạng vận hành. Tệp tổng hợp không cho biết dịch vụ có ngừng hay không và không chứng minh nguyên nhân. Nếu ẩn ngày 29, câu hỏi đổi: chênh lệch từ ngày 28 đến 30 trải qua hai ngày, còn ngày 29 chưa biết.",
        ),
      ),
    ],
    practice: t(
      "Explain why an analyst must not replace the missing day with zero. For an alert published at the end of the 29th, would a centered three-day mean be available? What evidence would distinguish a real low from incomplete reporting?",
      "Giải thích vì sao không được điền 0 cho ngày thiếu. Nếu phát cảnh báo cuối ngày 29, đã có thể tính bình quân giữa kỳ ba ngày chưa? Cần bằng chứng gì để phân biệt số thấp thật với báo cáo chưa đủ?",
    ),
    answer: t(
      "Zero asserts measured no rentals; a missing point does not. A centered mean needs the 30th, so it is unavailable at the cutoff on the 29th. Compare raw counts with source coverage and incident logs, check every scheduled reporting interval, and retain the dated evidence.",
      "Số 0 khẳng định đã đo và không có lượt thuê; ngày thiếu không cho biết vậy. Bình quân giữa kỳ cần số ngày 30 nên chưa tính được ở ngày 29. Hãy đối chiếu số gốc với độ phủ nguồn và nhật ký sự cố, kiểm tra đủ các kỳ báo cáo dự kiến, rồi lưu bằng chứng theo thời điểm.",
    ),
    reading: [weka(27), bike, bikeSource],
  },
  {
    id: target("encoding-concept").id,
    title: t(
      "Do not let chart design change the claim",
      "Không để cách vẽ làm thay đổi kết luận",
    ),
    theory: [
      h(
        t("Length, position and scale", "Độ dài, vị trí và thang đo"),
        t(
          "A zero baseline is important when the viewer compares bar lengths. For a small difference around a high rate, positions on a clearly labelled dot scale can show detail without suggesting a ratio in lengths. A shared scale is necessary to compare magnitudes across panels doing the same job. A separate scale is appropriate when units change, provided the reader is told what changed.",
          "Khi người xem so độ dài cột, mốc 0 rất quan trọng. Muốn làm rõ chênh lệch nhỏ giữa các tỷ lệ cao, có thể dùng vị trí điểm trên trục ghi rõ phạm vi thay vì tạo ấn tượng về tỷ số độ dài. Các đồ thị có cùng nhiệm vụ so độ lớn cần dùng cùng thang đo. Khi đổi đơn vị, có thể dùng thang riêng nhưng phải ghi rõ đã đổi gì.",
        ),
      ),
      h(
        t("An average needs its denominator", "Số bình quân cần đi kèm mẫu số"),
        t(
          "A total combines a group’s size with its observed activity per unit; the mean divides by group size. Rank totals to describe workload, and rates or averages to compare intensity. Neither is sufficient if there are few observations or important differences in coverage. Use labels, position and group counts so the reader does not have to rely on color alone.",
          "Tổng số gộp quy mô nhóm với mức hoạt động mỗi đơn vị; bình quân chia tổng cho quy mô. Xếp theo tổng để mô tả khối lượng công việc, theo tỷ lệ hoặc bình quân để so cường độ. Cả hai đều chưa đủ nếu mẫu ít hoặc độ phủ khác nhau đáng kể. Dùng nhãn, vị trí và số quan sát để người xem không phải dựa riêng vào màu.",
        ),
      ),
    ],
    evidence: [
      fig("mining-viz-weather-denominator"),
      fig("mining-viz-weather-n"),
      h(
        t(
          "Real case: explain the chart to a service manager",
          "Tình huống thực: giải thích biểu đồ cho người quản lý dịch vụ",
        ),
        t(
          "Weather code 1 accounts for most rentals over the sample, partly because it is recorded on 463 days. Code 3 appears on only 21. The mean plot answers how many rentals were recorded on a typical observed day in the sense of an arithmetic average; it does not measure the effect of switching the weather while all other conditions stay fixed.",
          "Mã thời tiết 1 chiếm phần lớn lượt thuê trong mẫu, một phần vì có 463 ngày mang mã này. Mã 3 chỉ có 21 ngày. Đồ thị bình quân cho biết lượt thuê trung bình cộng trên một ngày quan sát theo từng nhóm; không cho biết nhu cầu sẽ đổi bao nhiêu nếu chỉ thay thời tiết còn mọi yếu tố khác giữ nguyên.",
        ),
      ),
    ],
    practice: t(
      "Choose which panel to bring to a meeting about total historical workload, and which to use for comparing average recorded rentals per day. What should you show beside the latter to avoid overinterpreting the small weather group?",
      "Chọn đồ thị cho buổi họp về tổng khối lượng đã phục vụ và đồ thị để so lượt thuê bình quân ngày. Nên trình bày kèm thông tin gì để không diễn giải quá mức nhóm thời tiết nhỏ?",
    ),
    answer: t(
      "Use totals for workload and daily means for intensity. Show the group counts (463, 247, 21 days) and the distributions or spread where feasible. Report the date range and known coverage. Do not infer that weather alone caused the differences.",
      "Dùng tổng để nói về khối lượng và bình quân ngày để so cường độ. Ghi số ngày từng nhóm (463, 247, 21), kèm phân bố hoặc độ phân tán khi có thể. Nêu giai đoạn và độ phủ đã biết. Không quy toàn bộ chênh lệch cho thời tiết.",
    ),
    reading: [weka(27), bike, bikeSource],
  },
];
