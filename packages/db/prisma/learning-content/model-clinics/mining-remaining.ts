import { node, p, panel, value as v } from "../lesson-figures/model";
import { irWeightingChapter } from "../uel/ir-companion";
import { choice, multi, section as s, source, type Clinic } from "./model";

const weka = (page: number, en: string, vi: string) =>
  source(
    p(en, vi),
    "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf#page=" +
      page,
  );
const population = source(
  p(
    "World Bank: Viet Nam total population (SP.POP.TOTL)",
    "World Bank: Tổng dân số Việt Nam (SP.POP.TOTL)",
  ),
  "https://api.worldbank.org/v2/country/VNM/indicator/SP.POP.TOTL?format=json",
);
const snapshot = source(
  p(
    "Download the five-year population snapshot (CSV)",
    "Tải tệp dân số đã lưu cho năm năm (CSV)",
  ),
  "/course-materials/practice/data-mining/vietnam-population-wdi-2020-24.csv",
);
const pts = [
  [2020, 98.079191],
  [2021, 98.935098],
  [2022, 99.680655],
  [2023, 100.352192],
  [2024, 100.987686],
] as const;

export const miningRemaining = [
  {
    key: "missingness-dictionary",
    module: "data-mining-preparation",
    lesson: "missing-outliers-concept",
    title: p(
      "Distinguish a real zero, missing data and an invalid code",
      "Phân biệt số 0 thực, giá trị thiếu và mã không hợp lệ",
    ),
    opening: p(
      "Write a data dictionary before replacing values. Quantify how treating a missing observation as zero changes a mean.",
      "Lập từ điển dữ liệu trước khi thay giá trị. Tính mức thay đổi trung bình khi coi một quan sát thiếu là số 0.",
    ),
    theory: [
      s(
        p(
          "A stored token is not its meaning",
          "Ký hiệu lưu trong tệp chưa nói lên ý nghĩa",
        ),
        p(
          "A true zero is a recorded measurement. A blank can mean missing, not applicable, or a collection failure; a sentinel such as −99 may be a documented code, not an unusually small observation. Use the field definition and source documentation to classify these states. A valid but extreme measurement should not be deleted merely because it is unusual.",
          "Số 0 thực là một giá trị đã đo. Ô trống có thể nghĩa là thiếu, không áp dụng hoặc thu thập thất bại; giá trị như −99 có thể chỉ là mã quy ước, không phải số đo nhỏ bất thường. Dựa vào định nghĩa trường và tài liệu nguồn để phân loại. Không xóa quan sát cực đoan nhưng hợp lệ chỉ vì nó khác số đông.",
        ),
      ),
      s(
        p(
          "Report the denominator and preserve the original",
          "Nêu rõ mẫu số và giữ dữ liệu gốc",
        ),
        p(
          "Parsing a documented sentinel into missing comes before calculating summaries or training. Report observed and missing counts, and check whether missingness differs by group or date. Any imputation rule used for prediction must be learned only from the training data and then applied unchanged; a simple complete-case mean describes observed rows, not necessarily the full population.",
          "Chuyển mã quy ước thành giá trị thiếu trước khi tính thống kê hoặc huấn luyện. Báo cáo số dòng quan sát được và số dòng thiếu; kiểm tra dữ liệu thiếu có tập trung theo nhóm hay thời điểm không. Nếu điền khuyết để dự báo, chỉ học quy tắc từ tập huấn luyện rồi áp dụng nguyên trạng. Trung bình của các dòng có dữ liệu mô tả phần quan sát được, không nhất thiết đại diện cả tổng thể.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "A source dictionary for waiting time",
        "Từ điển dữ liệu thời gian chờ",
      ),
      caption: p(
        "Simulated appointment export, minutes per visit.",
        "Dữ liệu lịch hẹn giả lập, đơn vị phút mỗi lượt.",
      ),
      corner: p("Stored token", "Giá trị lưu"),
      columns: [
        p("Interpretation", "Ý nghĩa"),
        p("Use in observed mean?", "Tính vào trung bình quan sát?"),
      ],
      rows: [
        {
          label: v("0"),
          cells: [
            p("Observed no wait", "Quan sát thấy không phải chờ"),
            p("Yes", "Có"),
          ],
        },
        {
          label: v("12"),
          cells: [p("Recorded wait", "Thời gian chờ đã đo"), p("Yes", "Có")],
        },
        {
          label: v("−99"),
          cells: [
            p("Device did not capture it", "Thiết bị không ghi được"),
            p("No", "Không"),
          ],
        },
        {
          label: v("—"),
          cells: [
            p("Not applicable: remote visit", "Không áp dụng: hẹn từ xa"),
            p("No", "Không"),
          ],
        },
      ],
    },
    worked: p(
      "For on-site values 0, 12, 18 and a −99 failure code, the observed mean is (0 + 12 + 18)/3 = 10 minutes, with 3/4 coverage. Replacing the failure with 0 gives 7.5, a different claim. An inapplicable remote visit does not enter the on-site denominator.",
      "Với các lượt tại chỗ có 0, 12, 18 và mã lỗi −99, trung bình quan sát là (0 + 12 + 18)/3 = 10 phút, có dữ liệu cho 3/4 lượt. Điền 0 vào lượt lỗi cho ra 7,5, hàm ý khác. Lượt từ xa không thuộc mẫu số của lượt tại chỗ.",
    ),
    task: p(
      "A second branch reports 0, 8, 10, −99, −99. Compute the observed mean and coverage. What additional check matters before comparing branches?",
      "Chi nhánh thứ hai có 0, 8, 10, −99, −99. Tính trung bình quan sát và tỷ lệ có dữ liệu. Cần kiểm tra thêm gì trước khi so chi nhánh?",
    ),
    solution: p(
      "Mean is 6 minutes and coverage 3/5 = 60%. Compare missingness patterns, such as whether failures concentrate at busy times, before inferring that the branch genuinely has shorter waits.",
      "Trung bình 6 phút, tỷ lệ có dữ liệu 3/5 = 60%. Xem dữ liệu thiếu có tập trung vào giờ đông khách hay không trước khi kết luận chi nhánh thực sự chờ ít hơn.",
    ),
    sources: [
      weka(
        23,
        "Weka appendix §2.2.1–2.2.3: files and filters",
        "Phụ lục Weka §2.2.1–2.2.3: Tệp và bộ lọc",
      ),
    ],
    check: choice(
      p(
        "Documentation identifies −99 as an invalid measurement code. What should you do before calculating a mean?",
        "Tài liệu xác định −99 là mã đo không hợp lệ. Làm gì trước khi tính trung bình?",
      ),
      2,
      p("Treat it as the smallest wait.", "Coi đó là thời gian chờ nhỏ nhất."),
      p("Always replace it with zero.", "Luôn thay bằng 0."),
      p(
        "Mark it missing and keep genuine zeros.",
        "Đổi thành giá trị thiếu, giữ số 0 thực.",
      ),
    ),
    applied: multi(
      p(
        "Which checks help interpret an observed average when readings are missing?",
        "Kiểm tra nào giúp diễn giải trung bình quan sát khi có giá trị thiếu?",
      ),
      [0, 3],
      p("Report the observed count.", "Báo cáo số quan sát có dữ liệu."),
      p("Erase all outliers automatically.", "Tự động xóa mọi ngoại lệ."),
      p(
        "Fit an imputation rule on the test data.",
        "Học quy tắc điền khuyết từ tập kiểm tra.",
      ),
      p(
        "Compare missing rates by relevant group or date.",
        "So tỷ lệ thiếu theo nhóm hoặc theo ngày có liên quan.",
      ),
    ),
  },
  {
    key: "chart-level-growth",
    module: "data-mining-visualization",
    lesson: "time-plots-concept",
    title: p(
      "Show the difference between a rising level and a slowing growth rate",
      "Phân biệt mức vẫn tăng với tốc độ tăng đang chậm lại",
    ),
    opening: p(
      "Plot Vietnam's population as levels and annual growth. Label units, keep the time axis honest and explain what a missing year would change.",
      "Vẽ dân số Việt Nam ở dạng mức và tốc độ tăng năm. Ghi đơn vị, giữ trục thời gian đúng và giải thích việc thiếu một năm ảnh hưởng ra sao.",
    ),
    theory: [
      s(
        p(
          "Level, change and rate are different quantities",
          "Mức, lượng tăng và tốc độ tăng là các đại lượng khác nhau",
        ),
        p(
          "A level records the size at a date. An absolute change subtracts the previous level. A relative growth rate divides that change by the previous level. A positive but smaller growth rate can raise the level every year while producing a falling growth line. Use separate panels with labeled units instead of making two unrelated scales appear directly comparable.",
          "Mức là quy mô tại một thời điểm. Lượng tăng tuyệt đối lấy mức hiện tại trừ mức trước. Tốc độ tăng lấy chênh lệch đó chia cho mức trước. Tốc độ còn dương nhưng giảm vẫn làm quy mô tăng mỗi năm, trong khi đường tốc độ đi xuống. Dùng hai đồ thị có đơn vị rõ, thay vì tạo cảm giác hai thang đo khác nhau có thể so trực tiếp.",
        ),
      ),
      s(
        p(
          "Time scale and missing intervals",
          "Thang thời gian và khoảng thiếu dữ liệu",
        ),
        p(
          "Preserve the spacing of calendar dates and show missing observations explicitly. A percentage change between 2020 and 2022 is a two-year change, not the 2022 one-year rate. A line chart need not start at zero if the range and units are clear, but use comparable scales for panels meant to compare magnitudes.",
          "Giữ khoảng cách theo lịch và thể hiện rõ quan sát bị thiếu. Tỷ lệ thay đổi từ 2020 đến 2022 là thay đổi hai năm, không phải tốc độ riêng năm 2022. Đồ thị đường không buộc bắt đầu từ 0 nếu ghi rõ phạm vi và đơn vị; các đồ thị dùng để so độ lớn nên có thang đo tương thích.",
        ),
      ),
    ],
    figure: {
      kind: "plots",
      title: p(
        "Vietnam population level and annual growth",
        "Mức dân số và tốc độ tăng dân số Việt Nam",
      ),
      caption: p(
        "World Development Indicators, SP.POP.TOTL, retrieved 13 December 2026; historical estimates can be revised. Rates use the preceding year.",
        "World Development Indicators, mã SP.POP.TOTL, truy xuất 13/12/2026; số ước tính có thể được điều chỉnh. Tốc độ tính so với năm ngay trước.",
      ),
      panels: [
        panel(
          [p("Year", "Năm"), p("Millions of people", "Triệu người")],
          { lines: [{ points: pts, tone: 0 }] },
          { xTicks: pts.map(([yr]) => [yr, v(String(yr))]) },
          p("Level", "Mức dân số"),
        ),
        panel(
          [
            p("Year", "Năm"),
            p("Annual growth (%)", "Tăng so với năm trước (%)"),
          ],
          {
            lines: [
              {
                points: pts
                  .slice(1)
                  .map(
                    ([yr, val], i) =>
                      [yr, 100 * (val / pts[i]![1] - 1)] as const,
                  ),
                tone: 1,
              },
            ],
          },
          { xTicks: pts.slice(1).map(([yr]) => [yr, v(String(yr))]) },
          p("Growth", "Tốc độ tăng"),
        ),
      ],
    },
    worked: p(
      "Vietnam's population estimate rises from about 98.08 million in 2020 to 100.99 million in 2024. Growth from 2020 to 2021 is about 0.87%; from 2023 to 2024 it is about 0.63%. On the growth panel the line falls over this sample, but the level still rises.",
      "Dân số ước tính của Việt Nam tăng từ khoảng 98,08 triệu năm 2020 lên 100,99 triệu năm 2024. Tốc độ 2021 so với 2020 khoảng 0,87%; tốc độ 2024 so với 2023 khoảng 0,63%. Đường tốc độ đi xuống trong mẫu nhưng mức dân số vẫn tăng.",
    ),
    task: p(
      "Hide the 2021 value. Is the percentage change from 2020 to 2022 still the correct one-year growth rate for 2022? Explain how to label it and what to leave blank.",
      "Ẩn số liệu 2021. Phần trăm thay đổi từ 2020 đến 2022 có còn là tốc độ tăng một năm của 2022 không? Giải thích nên ghi nhãn thế nào và để trống điểm nào.",
    ),
    solution: p(
      "No. Label it a two-year change (about 1.63%). Without the 2021 level, the year-on-year rates for both 2021 and 2022 cannot be calculated from the displayed data; flag both as missing.",
      "Không. Ghi đây là mức thay đổi trong hai năm (khoảng 1,63%). Thiếu mức năm 2021 thì không thể tính từ dữ liệu đang có tốc độ năm 2021 so với 2020 hoặc năm 2022 so với 2021; đánh dấu thiếu cả hai.",
    ),
    sources: [
      population,
      snapshot,
      weka(
        27,
        "Weka appendix §2.2.8: visualization",
        "Phụ lục Weka §2.2.8: Trực quan hóa",
      ),
    ],
    check: choice(
      p(
        "A level rises by 4% and then by 2%. What happens to the level in the second period?",
        "Một đại lượng tăng 4% rồi tăng 2%. Mức của đại lượng trong kỳ thứ hai ra sao?",
      ),
      0,
      p("It still rises.", "Vẫn tăng."),
      p("It falls.", "Giảm."),
      p("It is unchanged.", "Không đổi."),
    ),
    applied: multi(
      p(
        "Which choices make a chart showing levels and growth easier to interpret correctly?",
        "Lựa chọn nào giúp đọc đúng đồ thị về mức và tốc độ tăng?",
      ),
      [1, 2],
      p(
        "Use a single unlabeled axis for both.",
        "Dùng một trục không nhãn cho cả hai.",
      ),
      p(
        "Show units and the previous period used for growth.",
        "Ghi đơn vị và kỳ gốc để tính tốc độ.",
      ),
      p("Flag missing dates.", "Đánh dấu các năm thiếu dữ liệu."),
      p(
        "Fill any missing rate with zero by default.",
        "Tự điền 0 cho mọi tốc độ bị thiếu.",
      ),
    ),
  },
  {
    key: "pca-directions",
    module: "data-mining-features",
    lesson: "pca-concept",
    title: p(
      "Interpret PCA as a new coordinate system, not a best-variable list",
      "Hiểu PCA là đổi hệ trục, không phải danh sách biến tốt nhất",
    ),
    opening: p(
      "Work through level and contrast directions for two correlated standardized features. Separate explained variance from outcome relevance.",
      "Tính hướng phản ánh mức chung và hướng phản ánh chênh lệch của hai biến chuẩn hóa tương quan. Phân biệt phương sai giữ lại với mức liên quan đến kết quả.",
    ),
    theory: [
      s(
        p(
          "New directions in feature space",
          "Các hướng mới trong không gian biến",
        ),
        p(
          "PCA projects centered observations onto orthogonal directions ranked by sample variance. The first principal component maximizes projected variance in the fitted data; subsequent directions explain remaining variance under orthogonality. Loadings are direction coefficients, while a score is an observation's coordinate on that direction. Standardization changes the question to variability measured in each variable's standard deviations.",
          "PCA chiếu các quan sát đã trừ trung bình lên các hướng vuông góc, xếp theo phương sai mẫu. Thành phần chính đầu tối đa hóa phương sai sau khi chiếu trên dữ liệu dùng để ước lượng; các hướng sau khai thác phần biến thiên còn lại với điều kiện vuông góc nhau. Hệ số tải xác định hướng, điểm thành phần là tọa độ từng quan sát trên hướng đó. Chuẩn hóa khiến mỗi biến được đo theo độ lệch chuẩn của chính nó.",
        ),
      ),
      s(
        p(
          "Explained variance is not predictive value",
          "Giải thích nhiều phương sai chưa chắc dự báo tốt",
        ),
        p(
          "PCA does not use outcome labels. A low-variance contrast can still be useful for prediction or interpretation. Estimate centering, scales and directions on training rows alone and reuse them on held-out rows. The signs of a component and all its scores may flip without changing the explained variance.",
          "PCA không dùng nhãn kết quả. Một hướng chênh lệch có phương sai thấp vẫn có thể quan trọng cho dự báo hoặc diễn giải. Chỉ dùng tập huấn luyện để ước lượng trung bình, độ lệch chuẩn và hướng; áp dụng lại đúng các đại lượng đó cho tập giữ riêng. Dấu của cả hướng và điểm chiếu có thể đảo cùng nhau mà tỷ lệ phương sai giải thích không đổi.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Two components of two standardized inputs",
        "Hai thành phần của hai biến đã chuẩn hóa",
      ),
      caption: p(
        "Assumed correlation 0.8. Both original variables have unit variance. Signs are one valid convention.",
        "Giả định tương quan 0,8. Hai biến gốc có phương sai bằng 1. Dấu trong bảng là một quy ước hợp lệ.",
      ),
      corner: p("Direction", "Hướng"),
      columns: [
        p("Score", "Điểm chiếu"),
        p("Variance", "Phương sai"),
        p("Share", "Tỷ lệ"),
      ],
      rows: [
        {
          label: p("Common level", "Mức chung"),
          cells: [v("(z₁ + z₂) / √2"), p("1.8", "1,8"), v("90%")],
        },
        {
          label: p("Contrast", "Chênh lệch"),
          cells: [v("(z₁ − z₂) / √2"), p("0.2", "0,2"), v("10%")],
        },
      ],
    },
    worked: p(
      "With z₁ = z₂ = 1, the common score is √2 and the contrast is zero. For two standardized variables, their sum direction has variance (1 + 1 + 2 × 0.8)/2 = 1.8, out of 2. If fraud or errors are associated with disagreement between the fields, the retained 90% need not preserve that signal.",
      "Với z₁ = z₂ = 1, điểm mức chung là √2, điểm chênh lệch bằng 0. Với hai biến chuẩn hóa, phương sai hướng tổng là (1 + 1 + 2 × 0,8)/2 = 1,8 trên tổng 2. Nếu sai lệch hai biến gắn với gian lận hoặc lỗi, giữ 90% phương sai chưa chắc giữ được tín hiệu đó.",
    ),
    task: p(
      "A held-out row has z₁ = 1 and z₂ = −1 using training means and scales. Compute both scores. What will happen if only the first is retained?",
      "Một dòng trong tập giữ riêng có z₁ = 1 và z₂ = −1 theo trung bình và độ lệch chuẩn học từ tập huấn luyện. Tính hai điểm chiếu. Chỉ giữ thành phần đầu thì mất thông tin gì?",
    ),
    solution: p(
      "Common score is 0 and contrast is √2. Keeping only the common score makes this disagreement invisible and gives the same retained coordinate as a row with both z scores zero.",
      "Điểm mức chung bằng 0, điểm chênh lệch bằng √2. Chỉ giữ điểm mức chung sẽ che mất khác biệt; dòng này có cùng tọa độ được giữ lại như một dòng có cả hai giá trị z bằng 0.",
    ),
    sources: [
      source(
        p(
          "Witten et al. §8.3: projecting features",
          "Witten và cộng sự §8.3: Phép chiếu biến",
        ),
        "https://doi.org/10.1016/B978-0-12-804291-5.00008-8",
      ),
      weka(
        27,
        "Weka appendix: attribute selection",
        "Phụ lục Weka: Chọn thuộc tính",
      ),
    ],
    check: choice(
      p(
        "A principal-component score for one row is what?",
        "Điểm thành phần chính của một dòng là gì?",
      ),
      1,
      p("The row’s target label", "Nhãn kết quả của dòng"),
      p(
        "The row’s coordinate in a new direction",
        "Tọa độ của dòng theo một hướng mới",
      ),
      p("The most frequent original value", "Giá trị gốc phổ biến nhất"),
    ),
    applied: multi(
      p(
        "Which statements about training PCA are correct?",
        "Phát biểu nào đúng khi ước lượng PCA?",
      ),
      [0, 2],
      p(
        "Directions can be reused on held-out rows.",
        "Có thể áp dụng lại các hướng cho dòng giữ riêng.",
      ),
      p(
        "Largest variance guarantees highest prediction usefulness.",
        "Phương sai lớn nhất bảo đảm dự báo tốt nhất.",
      ),
      p(
        "Scaling can change the fitted directions.",
        "Thay cách chuẩn hóa có thể làm đổi hướng ước lượng.",
      ),
      p(
        "PCA directly optimizes classification accuracy using labels.",
        "PCA trực tiếp tối ưu độ chính xác phân loại bằng nhãn.",
      ),
    ),
  },
  {
    key: "linkage-bridge",
    module: "data-mining-similarity",
    lesson: "hierarchy-concept",
    title: p(
      "Show why hierarchical clusters depend on the linkage rule",
      "Giải thích vì sao cụm phân cấp phụ thuộc quy tắc nối cụm",
    ),
    opening: p(
      "Compute the next merge using single, complete and average linkage on the same four points. Explain chaining before interpreting the clusters.",
      "Tính lần gộp kế tiếp theo liên kết đơn, toàn phần và trung bình trên cùng bốn điểm. Giải thích hiện tượng nối chuỗi trước khi diễn giải cụm.",
    ),
    theory: [
      s(
        p(
          "Distance between rows is not distance between clusters",
          "Khoảng cách giữa hai dòng khác khoảng cách giữa hai cụm",
        ),
        p(
          "Agglomerative clustering starts with each row alone and repeatedly joins a pair of clusters. Single linkage uses the smallest distance across the two groups; complete linkage uses the largest; average linkage uses the average across all cross-group pairs. Using the same input distance does not make these cluster distances equivalent.",
          "Phân cụm phân cấp từ dưới lên bắt đầu với mỗi dòng là một cụm, rồi liên tục gộp hai cụm. Liên kết đơn lấy khoảng cách nhỏ nhất giữa các cặp khác cụm; liên kết toàn phần lấy lớn nhất; liên kết trung bình lấy bình quân tất cả các cặp khác cụm. Dùng cùng thước đo giữa các dòng không khiến ba khoảng cách cụm bằng nhau.",
        ),
      ),
      s(
        p(
          "A dendrogram records merge thresholds",
          "Cây phân cụm ghi lại ngưỡng gộp",
        ),
        p(
          "The horizontal order of leaves is not itself a distance scale. Read merge heights against the chosen linkage and cut height. Single linkage can connect distant endpoints through intermediate points; complete linkage limits the greatest cross-distance at a merge. Inspect scaling and unit choices before giving cluster membership a substantive interpretation.",
          "Thứ tự lá theo chiều ngang không tự nó là thang khoảng cách. Đọc độ cao gộp theo phương pháp liên kết và mức cắt cây. Liên kết đơn có thể nối hai đầu xa thông qua các điểm trung gian; liên kết toàn phần kiểm tra cặp cách xa nhất khi gộp. Kiểm tra đơn vị và cách chuẩn hóa trước khi gán ý nghĩa cho nhóm.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Next merge after A and B join",
        "Lần gộp tiếp theo sau khi A và B đã chung cụm",
      ),
      caption: p(
        "Points A=0, B=1, C=3, D=5.25, absolute distances on one axis.",
        "Các điểm A=0, B=1, C=3, D=5,25; dùng khoảng cách tuyệt đối trên một trục.",
      ),
      corner: p("Candidate pair", "Cặp ứng viên"),
      columns: [
        p("Single", "Đơn"),
        p("Complete", "Toàn phần"),
        p("Average", "Trung bình"),
      ],
      rows: [
        { label: v("{A,B} vs C"), cells: [v("2"), v("3"), p("2.50", "2,50")] },
        {
          label: v("C vs D"),
          cells: [p("2.25", "2,25"), p("2.25", "2,25"), p("2.25", "2,25")],
        },
      ],
    },
    worked: p(
      "A and B merge first at distance 1. Single linkage joins C to {A,B} next because 2 < 2.25. Complete and average linkage instead join C with D because 2.25 is below 3 and 2.50. The omitted {A,B}–D pair has a minimum of 4.25 and cannot beat either candidate.",
      "A và B gộp trước ở khoảng cách 1. Liên kết đơn chọn C vào {A,B} vì 2 < 2,25. Liên kết toàn phần và trung bình ghép C với D vì 2,25 nhỏ hơn 3 và 2,50. Cặp {A,B}–D không ghi trong bảng có khoảng cách nhỏ nhất 4,25 nên không thể được chọn trước.",
    ),
    task: p(
      "With single linkage, cut the tree at height 2.1. List the clusters, then ask whether the most distant points in the larger cluster are only 2.1 apart.",
      "Dùng liên kết đơn và cắt cây tại mức 2,1. Liệt kê các cụm. Hai điểm xa nhau nhất trong cụm lớn có cách nhau không quá 2,1 không?",
    ),
    solution: p(
      "The clusters are {A,B,C} and {D}. A and C are distance 3 apart: a chain of sufficiently close links does not ensure every pair is close.",
      "Hai cụm là {A,B,C} và {D}. A cách C một đoạn 3: chuỗi các mắt xích đủ gần không bảo đảm mọi cặp trong cụm đều gần.",
    ),
    sources: [
      source(
        p("Witten et al. §4.8: clustering", "Witten và cộng sự §4.8: Phân cụm"),
        "https://doi.org/10.1016/B978-0-12-804291-5.00004-0",
      ),
      weka(26, "Weka appendix: clustering", "Phụ lục Weka: Phân cụm"),
    ],
    check: choice(
      p(
        "Which pairwise distance does complete linkage use?",
        "Liên kết toàn phần lấy khoảng cách nào giữa hai cụm?",
      ),
      2,
      p("The smallest across the groups", "Nhỏ nhất giữa hai cụm"),
      p("Always the median", "Luôn lấy trung vị"),
      p("The largest across the groups", "Lớn nhất giữa hai cụm"),
    ),
    applied: multi(
      p(
        "What can change the reported hierarchical clusters for the same rows?",
        "Điều gì có thể làm đổi cụm phân cấp dù giữ nguyên các dòng?",
      ),
      [1, 3],
      p("Changing chart colors only", "Chỉ đổi màu đồ thị"),
      p("Changing the linkage method", "Đổi phương pháp liên kết"),
      p("Renaming the plot title only", "Chỉ đổi tên đồ thị"),
      p("Choosing a different cut height", "Chọn độ cao cắt cây khác"),
    ),
  },
  {
    key: "public-data-coverage",
    module: "data-mining-web",
    lesson: "coverage-concept",
    title: p(
      "Check that a public API extract covers the requested years",
      "Kiểm tra dữ liệu API công khai có đủ các năm cần dùng",
    ),
    opening: p(
      "Use World Bank metadata to distinguish returned rows, requested coverage, and distinct country–indicator–year keys.",
      "Dùng siêu dữ liệu World Bank để phân biệt số dòng được trả, phạm vi năm cần lấy và khóa quốc gia–chỉ tiêu–năm không trùng.",
    ),
    theory: [
      s(
        p(
          "Page size is not dataset size",
          "Kích thước một trang không phải kích thước tập dữ liệu",
        ),
        p(
          "A public data endpoint may return a page of records plus metadata that describes the full query. Compare total records and page count with the requested date range and verify the unique record key after assembling the pages. An observation with a null value can be present as a record yet not provide a measurement. A missing year is different from a genuine value of zero.",
          "API dữ liệu công khai có thể trả một trang bản ghi kèm thông tin về toàn bộ truy vấn. So tổng số bản ghi và số trang với khoảng năm cần lấy rồi kiểm tra khóa duy nhất sau khi ghép các trang. Một quan sát với giá trị trống có bản ghi nhưng không có số đo. Năm thiếu số liệu khác với năm có giá trị thực bằng 0.",
        ),
      ),
      s(
        p(
          "Save provenance before cleaning",
          "Lưu thông tin nguồn trước khi làm sạch",
        ),
        p(
          "Record the official endpoint, indicator, date range, retrieval date, and the source's revision timestamp if available. Verify units against the data dictionary. Keep a dated snapshot or an approved file so a later revision is not confused with a processing change. Use the official public feed rather than collecting private or restricted material.",
          "Ghi địa chỉ nguồn chính thức, mã chỉ tiêu, khoảng ngày, ngày tải và mốc cập nhật của nguồn nếu có. Đối chiếu đơn vị với từ điển dữ liệu. Giữ bản dữ liệu theo ngày hoặc tệp đã được phép dùng để không nhầm lần chỉnh số liệu sau này với thay đổi cách xử lý. Dùng nguồn công khai chính thức, không lấy dữ liệu riêng tư hay bị hạn chế.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p(
        "An auditable public-data extract",
        "Quy trình lấy dữ liệu công khai có thể kiểm tra lại",
      ),
      caption: p(
        "Coverage checks follow the request; cleaning starts after the source and key have been recorded.",
        "Kiểm tra độ phủ sau khi xác định truy vấn; chỉ làm sạch sau khi ghi nguồn và khóa.",
      ),
      steps: [
        node(
          p("Define the query", "Xác định truy vấn"),
          p(
            "VNM, SP.POP.TOTL, 2020–2024 inclusive.",
            "VNM, SP.POP.TOTL, từ 2020 đến hết 2024.",
          ),
        ),
        node(
          p("Read metadata", "Đọc siêu dữ liệu"),
          p(
            "Check pages and record totals.",
            "Kiểm tra số trang và tổng bản ghi.",
          ),
        ),
        node(
          p("Check the keys", "Kiểm tra khóa"),
          p(
            "Compare observed years and nulls with expected years.",
            "Đối chiếu năm có mặt và giá trị trống với danh sách năm cần lấy.",
          ),
        ),
      ],
    },
    worked: p(
      "The World Bank series shows 98,079,191 for Viet Nam in 2020 and 100,987,686 in 2024 in the 13 December 2026 snapshot. A 2020–2024 extract should have five distinct year keys. With a page size of two, the five records occupy three pages; obtaining only the first page is not evidence of three unreported years.",
      "Chuỗi World Bank ghi 98.079.191 người năm 2020 và 100.987.686 người năm 2024 trong lần truy xuất 13/12/2026. Tệp 2020–2024 phải có năm khóa năm không trùng. Nếu mỗi trang chứa hai bản ghi, năm bản ghi cần ba trang; chỉ lấy trang đầu không có nghĩa ba năm còn lại không được công bố.",
    ),
    task: p(
      "Your combined file has five rows but its years are 2020, 2021, 2022, 2022, 2024. Name the two problems and say whether you can infer that 2023 population was zero.",
      "Tệp ghép có năm dòng nhưng các năm là 2020, 2021, 2022, 2022, 2024. Nêu hai vấn đề và cho biết có suy ra dân số 2023 bằng 0 không.",
    ),
    solution: p(
      "The 2022 key is duplicated and 2023 is absent. Check raw page records or a dated source snapshot for the missing year and verify the 2022 duplicates before resolving them. An absent key does not imply zero population.",
      "Khóa 2022 bị trùng, khóa 2023 vắng mặt. Kiểm tra dữ liệu trang gốc hoặc bản chụp theo ngày để tìm năm thiếu và xác minh hai dòng 2022 trước khi xử lý. Vắng khóa không có nghĩa dân số bằng 0.",
    ),
    sources: [
      population,
      snapshot,
      source(
        p(
          "World Bank: official API request structure",
          "World Bank: Cấu trúc truy vấn API chính thức",
        ),
        "https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures",
      ),
    ],
    check: choice(
      p(
        "What does a returned record with a null value tell you?",
        "Một bản ghi trả về có giá trị trống cho biết gì?",
      ),
      0,
      p(
        "The record exists, but its measurement is missing.",
        "Có bản ghi nhưng thiếu số đo.",
      ),
      p("The true measurement is zero.", "Số đo thực bằng 0."),
      p(
        "The request returned no records at all.",
        "Truy vấn hoàn toàn không trả bản ghi.",
      ),
    ),
    applied: multi(
      p(
        "What makes a public data extract reproducible?",
        "Thông tin nào giúp tái lập việc lấy dữ liệu công khai?",
      ),
      [0, 3],
      p(
        "Saved indicator, scope and retrieval date",
        "Mã chỉ tiêu, phạm vi và ngày lấy",
      ),
      p("Only a screenshot of the first returned row", "Chỉ ảnh dòng đầu tiên"),
      p(
        "Filling missing years with zero without a note",
        "Điền năm thiếu bằng 0 mà không ghi chú",
      ),
      p(
        "Checks for pagination, duplicate keys and missing years",
        "Kiểm tra phân trang, khóa trùng và năm thiếu",
      ),
    ),
  },
  {
    key: "vietnamese-text-features",
    module: "data-mining-text",
    lesson: "weights-concept",
    title: p(
      "Tokenize Vietnamese before interpreting word weights",
      "Tách từ tiếng Việt trước khi diễn giải trọng số",
    ),
    opening: p(
      "Compare a whitespace representation with meaningful Vietnamese terms. Build TF–IDF from the training corpus only and recognize what it cannot measure.",
      "So biểu diễn theo dấu cách với cách nhận dạng từ tiếng Việt có nghĩa. Tính TF–IDF chỉ từ tập huấn luyện và nhận ra phần chỉ tiêu này không đo được.",
    ),
    theory: [
      s(
        p(
          "A token is a modeling choice, not inevitably a word",
          "Token do ta chọn, không mặc nhiên là một từ",
        ),
        p(
          "Spaces in Vietnamese can separate syllables within a multi-syllable word. The compound 'lãi suất' can be kept as one term or represented as a two-token phrase; splitting alone makes 'lãi' match uses about profit as well as interest. Preserve diacritics when they distinguish meaning; normalize Unicode consistently. Annotate a few examples to check what the pipeline actually produces.",
          "Trong tiếng Việt, dấu cách cũng ngăn các tiếng trong một từ nhiều tiếng. Có thể giữ 'lãi suất' thành một đặc trưng hoặc biểu diễn dưới dạng cụm hai token; nếu chỉ tách theo dấu cách, 'lãi' có thể khớp cả ngữ cảnh lợi nhuận lẫn tiền lãi. Giữ dấu khi chúng phân biệt nghĩa và chuẩn hóa Unicode nhất quán. Ghi mẫu một số câu để kiểm tra quy trình thật sự cho ra gì.",
        ),
      ),
      s(
        p(
          "Frequency within a document versus across documents",
          "Phân biệt số lần trong một văn bản với số văn bản có từ",
        ),
        p(
          "Term frequency counts occurrences in one document under a specified convention. Document frequency counts distinct training documents containing the term. For this example use raw counts and IDF = ln(N/df), where N is the number of training documents. Some software smooths or normalizes weights differently. Fit vocabulary and IDF on training only, then reuse them on validation or test data. A large weight is not a causal or sentiment label.",
          "Tần số từ đếm số lần xuất hiện trong một văn bản theo quy ước đã chọn. Tần số văn bản đếm số văn bản huấn luyện khác nhau chứa từ. Ví dụ dùng số đếm thô và IDF = ln(N/df), với N là số văn bản huấn luyện. Một số phần mềm làm trơn hoặc chuẩn hóa theo cách khác. Chỉ học từ vựng và IDF từ dữ liệu huấn luyện rồi dùng lại trên tập kiểm định hoặc kiểm tra. Trọng số lớn không phải nhãn cảm xúc hay bằng chứng nhân quả.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Counts for two terms in three training documents",
        "Số lần xuất hiện của hai từ trong ba văn bản huấn luyện",
      ),
      caption: p(
        "Synthetic Vietnamese snippets: A 'lãi suất, lãi suất, phí'; B 'phí mở hồ sơ'; C 'phí trả trước'.",
        "Mẩu câu tiếng Việt giả lập: A 'lãi suất, lãi suất, phí'; B 'phí mở hồ sơ'; C 'phí trả trước'.",
      ),
      corner: p("Term", "Từ"),
      columns: [v("A"), v("B"), v("C"), v("df")],
      rows: [
        { label: v("lãi suất"), cells: [v("2"), v("0"), v("0"), v("1")] },
        { label: v("phí"), cells: [v("1"), v("1"), v("1"), v("3")] },
      ],
    },
    worked: p(
      "In A, 'lãi suất' weighs 2 × ln(3/1) ≈ 2.20. The word 'phí' occurs in every training document: under this unsmoothed convention its weight is ln(3/3) = 0. This does not imply fees are irrelevant to a business decision; the term simply does not distinguish this tiny corpus.",
      "Trong A, trọng số 'lãi suất' là 2 × ln(3/1) ≈ 2,20. Từ 'phí' có trong cả ba văn bản huấn luyện nên theo công thức không làm trơn, trọng số ln(3/3) = 0. Không vì thế mà phí không quan trọng với quyết định kinh doanh; từ chỉ không phân biệt được ba văn bản trong mẫu nhỏ này.",
    ),
    task: p(
      "A test message also contains 'lãi suất' and introduces the unseen term 'tất toán'. Should its words change training IDF? Explain what happens to 'tất toán' under a fixed vocabulary.",
      "Văn bản kiểm tra cũng có 'lãi suất' và thêm từ 'tất toán' chưa gặp. Hai từ đó có làm đổi IDF đã học không? Giải thích cách xử lý 'tất toán' khi danh sách từ cố định.",
    ),
    solution: p(
      "No. Apply the saved IDF without recalculation. 'Tất toán' has no learned feature column, so it is ignored here or mapped to a predesigned unknown feature, according to the saved preprocessing rules.",
      "Không. Dùng IDF đã lưu, không tính lại. 'Tất toán' chưa có cột đặc trưng đã học nên trong mô hình này bị bỏ qua hoặc ánh xạ vào đặc trưng từ lạ nếu quy trình đã định nghĩa trước.",
    ),
    sources: [
      source(
        p(
          "Stanford IR textbook: TF–IDF weighting",
          "Giáo trình Stanford IR: Trọng số TF–IDF",
        ),
        irWeightingChapter,
      ),
      source(
        p(
          "Vu et al.: VnCoreNLP and Vietnamese word segmentation",
          "Vu và cộng sự: VnCoreNLP và tách từ tiếng Việt",
        ),
        "https://aclanthology.org/N18-5012/",
      ),
      weka(
        31,
        "Weka appendix: string conversion",
        "Phụ lục Weka: Chuyển đổi dữ liệu chuỗi",
      ),
    ],
    check: choice(
      p(
        "A term occurs four times in one document and in no other documents. What is its df?",
        "Một từ xuất hiện bốn lần trong một văn bản và không có ở văn bản nào khác. df bằng bao nhiêu?",
      ),
      1,
      v("4"),
      v("1"),
      v("0"),
    ),
    applied: multi(
      p(
        "Which steps avoid misinterpreting Vietnamese text features?",
        "Bước nào giúp tránh diễn giải sai đặc trưng văn bản tiếng Việt?",
      ),
      [0, 2],
      p(
        "Verify compound words on sample text.",
        "Kiểm tra từ nhiều tiếng trên văn bản mẫu.",
      ),
      p(
        "Remove diacritics automatically regardless of meaning.",
        "Luôn bỏ dấu bất kể nghĩa thay đổi.",
      ),
      p(
        "Reuse training vocabulary and IDF at test time.",
        "Dùng lại từ vựng và IDF của tập huấn luyện khi kiểm tra.",
      ),
      p(
        "Use test-document counts to update the training weight.",
        "Dùng số đếm của tập kiểm tra để cập nhật trọng số huấn luyện.",
      ),
    ),
  },
] satisfies readonly Clinic[];
