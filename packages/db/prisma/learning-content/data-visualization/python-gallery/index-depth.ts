import { independentPractice } from "../../reading-structure";
import { galleryPrefix, dataVisualizationId, visualBook } from "../model";
import { chartImage, galleryUnits, notebook } from "./curriculum";
import { p, type Pair } from "./model";

type GalleryKey = (typeof galleryUnits)[number]["key"];
type Choice = {
  featured: string;
  explanation: Pair;
  comparisons: readonly (readonly [
    question: Pair,
    recipe: string,
    caution: Pair,
  ])[];
  chapter: readonly [name: Pair, page: string];
  task: Pair;
  answer: Pair;
};

const selections = {
  amounts: {
    featured: "paired-dots",
    explanation: p(
      "Begin with what the numbers mean: counts describe throughput, percentages require denominators, and changes need a reference period. Position and length are not interchangeable. Use zero-based bars for comparing magnitude, but use paired dots when the task is to compare two rates on the same scale. If the question is about a running balance, a waterfall conveys the formula rather than independently ranking the inputs.",
      "Bắt đầu từ ý nghĩa của số: số đếm nói về khối lượng xử lý, tỷ lệ cần mẫu số, còn thay đổi phải có kỳ gốc. Vị trí và độ dài không thay thế nhau. Dùng cột bắt đầu từ 0 để so độ lớn; dùng hai điểm cùng thang khi so hai tỷ lệ. Nếu câu hỏi nói về số dư cộng dồn, biểu đồ thác nước thể hiện phép tính thay vì xếp hạng từng khoản riêng.",
    ),
    comparisons: [
      [
        p(
          "Which unit handled the most cases?",
          "Đơn vị nào xử lý nhiều hồ sơ nhất?",
        ),
        "ranked-bars",
        p("Same period; zero baseline", "Cùng kỳ; gốc 0"),
      ],
      [
        p("Which rate increased for each unit?", "Tỷ lệ đơn vị nào tăng?"),
        "paired-dots",
        p(
          "State denominators; compare percentage points",
          "Ghi mẫu số; so điểm phần trăm",
        ),
      ],
      [
        p(
          "How do inflows and outflows reach the balance?",
          "Dòng tiền vào, ra tạo số dư thế nào?",
        ),
        "waterfall",
        p(
          "Maintain signs and the opening control",
          "Giữ đúng dấu và đối chiếu số dư đầu",
        ),
      ],
    ],
    chapter: [
      p("Wilke §6.1: Bar plots", "Wilke mục 6.1: Biểu đồ thanh"),
      "visualizing-amounts.html#bar-plots",
    ],
    task: p(
      "Branch A improves from 70% to 80% on 25 records each period; B improves from 82% to 85% on 200 records each period. Which gallery view supports a direct rate-change comparison, and what should its labels make clear? The values are rounded display rates.",
      "Chi nhánh A tăng từ 70% lên 80% với 25 hồ sơ mỗi kỳ; B từ 82% lên 85% với 200 hồ sơ mỗi kỳ. Chọn bài trong thư viện để so thay đổi tỷ lệ trực tiếp và nêu nhãn phải ghi gì. Tỷ lệ đã được làm tròn để trình bày.",
    ),
    answer: p(
      "Choose paired dots on a shared scale and label the two periods and both denominators. The displayed changes are 10 and 3 percentage points; do not infer exact underlying counts from rounded rates, or conclude A handled more records.",
      "Chọn hai điểm trên cùng thang, ghi hai kỳ và các mẫu số. Theo số hiển thị, A tăng 10 và B tăng 3 điểm phần trăm. Không suy số hồ sơ chính xác từ tỷ lệ đã làm tròn hoặc kết luận A xử lý nhiều hơn.",
    ),
  },
  distributions: {
    featured: "ecdf",
    explanation: p(
      "Distinguish shape, exact threshold shares and comparisons among groups. Histogram and density views reveal where values concentrate, but their apparent shape depends on selected bins or smoothing. An empirical cumulative distribution function (ECDF) directly reports what fraction is at or below a chosen value, including ties. With small samples, show individual values as well as any smoothed violin; a peak is not an observation or a guarantee of a real subgroup.",
      "Phân biệt hình dạng, tỷ lệ đúng tại ngưỡng và phép so giữa nhóm. Histogram và đường mật độ cho thấy vùng tập trung, nhưng hình dạng phụ thuộc khoảng chia hoặc độ trơn. Hàm phân phối tích lũy thực nghiệm (ECDF) cho biết tỷ lệ không vượt một mức, kể cả các giá trị bằng ngưỡng. Mẫu nhỏ nên hiện từng điểm cùng đường violin đã làm trơn; một đỉnh không phải một quan sát hay bằng chứng chắc chắn có nhóm thật.",
    ),
    comparisons: [
      [
        p(
          "Where are observations concentrated?",
          "Quan sát tập trung ở vùng nào?",
        ),
        "density-histogram",
        p(
          "Use area for unequal bin widths",
          "Dùng diện tích nếu độ rộng khoảng khác nhau",
        ),
      ],
      [
        p(
          "What fraction is at most 20 minutes?",
          "Bao nhiêu phần không quá 20 phút?",
        ),
        "ecdf",
        p(
          "Declare the denominator and threshold boundary",
          "Nêu mẫu số và có tính đúng ngưỡng không",
        ),
      ],
      [
        p(
          "How should we compare a small set of groups?",
          "Nên so các nhóm mẫu nhỏ thế nào?",
        ),
        "box-and-strip",
        p("Show points; label sample size", "Giữ các điểm và ghi cỡ mẫu"),
      ],
    ],
    chapter: [
      p(
        "Wilke Chapter 8: ECDF and Q–Q plots",
        "Wilke chương 8: ECDF và đồ thị Q–Q",
      ),
      "ecdf-qq.html",
    ],
    task: p(
      "Two synthetic groups show recorded waits [10,20,20,35] and [5,21,30,40]. Pick a view and report the fraction at or below 20 minutes. Does the first value in the second list establish which group has the shorter typical wait?",
      "Hai nhóm giả lập có thời gian chờ [10,20,20,35] và [5,21,30,40]. Chọn cách vẽ và báo tỷ lệ không quá 20 phút. Giá trị đầu của nhóm hai có đủ nói nhóm nào thường chờ ngắn hơn không?",
    ),
    answer: p(
      "Use an ECDF at 20. The shares are 3/4 and 1/4; both values of 20 count. A sample minimum is not a typical wait; compare medians or the full shapes separately.",
      "Dùng ECDF tại 20. Tỷ lệ là 3/4 và 1/4; lấy cả hai quan sát bằng 20. Giá trị nhỏ nhất không đại diện thời gian chờ điển hình; hãy so trung vị hoặc toàn bộ phân bố.",
    ),
  },
  relationships: {
    featured: "scatter-groups",
    explanation: p(
      "For paired observations, name the unit first. A row per branch supports a different interpretation from a row per customer. Plot data by group when composition can change the apparent association. If you display an interval, label the statistic and what the interval describes. A confidence interval for a mean does not describe the range of most individual outcomes, and a fitted trend does not establish causation.",
      "Với dữ liệu theo cặp, trước hết nêu đơn vị quan sát. Một dòng mỗi chi nhánh và một dòng mỗi khách hàng cho cách diễn giải khác nhau. Vẽ tách nhóm khi cơ cấu có thể đổi mối liên hệ nhìn thấy. Nếu vẽ khoảng, ghi rõ đại lượng và khoảng nói về điều gì. Khoảng tin cậy cho trung bình không phải vùng chứa đa số quan sát; đường xu hướng chưa chứng minh nhân quả.",
    ),
    comparisons: [
      [
        p(
          "Compare composition within categories",
          "So cơ cấu bên trong từng nhóm",
        ),
        "proportion-stack",
        p("Keep raw denominators visible", "Giữ mẫu số gốc"),
      ],
      [
        p(
          "Check the paired relationship by group",
          "Xét mối liên hệ theo cặp trong từng nhóm",
        ),
        "scatter-groups",
        p(
          "Compare pooled and within-group slopes",
          "So độ dốc gộp với từng nhóm",
        ),
      ],
      [
        p("Compare estimate precision", "So mức chính xác của ước lượng"),
        "intervals",
        p(
          "Label interval target and method",
          "Ghi đại lượng và cách lập khoảng",
        ),
      ],
    ],
    chapter: [
      p("Wilke Chapter 12: Associations", "Wilke chương 12: Mối liên hệ"),
      "visualizing-associations.html",
    ],
    task: p(
      "A pooled scatterplot shows service time increasing with staffing. Within each branch type the slope is negative. Which gallery example should you use to communicate both findings, and what inference should you avoid?",
      "Biểu đồ phân tán gộp cho thấy thời gian phục vụ tăng theo biên chế. Trong từng loại chi nhánh, độ dốc âm. Chọn bài nào để truyền đạt cả hai và cần tránh kết luận gì?",
    ),
    answer: p(
      "Use grouped scatter with comparable scales and show both levels of analysis. The mix across branch types can account for a different pooled direction. Neither association alone proves that assigning additional staff changes service time.",
      "Dùng biểu đồ phân tán theo nhóm với cùng thang và trình bày cả hai cấp phân tích. Cơ cấu các loại chi nhánh có thể làm chiều ở tập gộp khác đi. Không quan hệ nào tự chứng minh việc bố trí thêm người làm thay đổi thời gian phục vụ.",
    ),
  },
  time: {
    featured: "calendar-gaps",
    explanation: p(
      "Time charts answer questions about sequence and change. Mark genuine zeros, missing periods and interventions separately, and use a real calendar for elapsed time. A trailing mean belongs to the end of its window and must not contain future periods. Rebasing answers a relative-change question, not which series has the highest level or the largest absolute gain.",
      "Biểu đồ thời gian trả lời câu hỏi về trình tự và thay đổi. Tách riêng số 0 thực, kỳ thiếu và mốc can thiệp; dùng lịch thực để đo thời gian. Trung bình trượt lùi gắn vào cuối cửa sổ và không lấy kỳ tương lai. Đổi gốc trả lời mức thay đổi tương đối, không nói chuỗi nào có mức cao nhất hay tăng tuyệt đối lớn nhất.",
    ),
    comparisons: [
      [
        p("Show which periods were observed", "Chỉ rõ kỳ nào có quan sát"),
        "calendar-gaps",
        p(
          "Leave a gap for missing; show real zero",
          "Để trống khi thiếu; hiện số 0 thực",
        ),
      ],
      [
        p(
          "See direction without daily noise",
          "Xem xu hướng bớt nhiễu theo ngày",
        ),
        "trailing-window",
        p(
          "State length, alignment and completeness",
          "Ghi độ dài, mốc gắn và điều kiện đủ kỳ",
        ),
      ],
      [
        p("Compare patterns across groups", "So xu hướng giữa các nhóm"),
        "small-multiples",
        p(
          "Use common scales for magnitude claims",
          "Dùng cùng thang nếu muốn so độ lớn",
        ),
      ],
    ],
    chapter: [
      p("Wilke Chapter 13: Time series", "Wilke chương 13: Chuỗi thời gian"),
      "time-series.html",
    ],
    task: p(
      "January has 20 cases, February is missing, March has 0 and April has 10. Choose the first chart and say whether March or April has a complete three-month trailing average. Use actual observations only.",
      "Tháng 1 có 20 hồ sơ, tháng 2 thiếu, tháng 3 bằng 0 và tháng 4 có 10. Chọn biểu đồ đầu tiên và nêu tháng 3 hay tháng 4 có trung bình trượt ba tháng đủ dữ liệu. Chỉ dùng quan sát thật.",
    ),
    answer: p(
      "Draw January, leave February empty, and plot March at zero and April at 10. Neither three-month window is complete because both include February. Replacing the gap with zero creates a value the report never recorded.",
      "Vẽ tháng 1, để trống tháng 2, hiện tháng 3 tại 0 và tháng 4 tại 10. Cả hai cửa sổ ba tháng đều thiếu tháng 2. Tự điền số 0 vào chỗ trống là tạo một giá trị báo cáo không ghi nhận.",
    ),
  },
} satisfies Record<GalleryKey, Choice>;

export function galleryIndexDepth(key: GalleryKey, lang: 0 | 1) {
  const choice = selections[key];
  const unit = galleryUnits.find((entry) => entry.key === key)!;
  const row = (values: string[]) => "| " + values.join(" | ") + " |";
  const recipe = (recipeKey: string) =>
    unit.recipes.find(({ key }) => key === recipeKey)!;
  const link = (recipeKey: string) =>
    `[${recipe(recipeKey).title[lang]}](/courses/${dataVisualizationId}/sessions/${galleryPrefix}${key}-${recipeKey})`;
  const matrix = [
    row(
      lang
        ? ["Câu hỏi", "Bài nên thử", "Điều cần kiểm tra"]
        : ["Question", "Recipe to try", "What to verify"],
    ),
    "| --- | --- | --- |",
    ...choice.comparisons.map(([question, id, caution]) =>
      row([question[lang], link(id), caution[lang]]),
    ),
  ].join("\n");
  const caption = recipe(choice.featured).title[lang];
  return [
    lang
      ? "## Chọn hình theo câu hỏi phân tích"
      : "## Choose a chart for the analytical question",
    choice.explanation[lang],
    matrix,
    `![${caption}](${chartImage(choice.featured, lang)})`,
    lang
      ? `**Hình mẫu:** ${link(choice.featured)} · [Tải notebook mẫu](${notebook(choice.featured, lang, false)}).`
      : `**Worked preview:** ${link(choice.featured)} · [Download the starter notebook](${notebook(choice.featured, lang, false)}).`,
    `${choice.chapter[0][lang]} · [Source](${visualBook.url + choice.chapter[1]})`,
    independentPractice([choice.task, choice.answer], lang),
  ].join("\n\n");
}
