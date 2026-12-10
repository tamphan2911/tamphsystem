import type { MiningSection } from "../uel/data-mining-workshops";
import { p, type Passage, type TextbookSection } from "./model";

const doi = "https://doi.org/10.1016/B978-0-12-804291-5.";
export const miningChapter = (section: string, chapterId: string): Passage => [
  "Witten et al., 4e, " + section,
  doi + chapterId,
];
export const wekaLesson = (label: string, unit: string): Passage => [
  "University of Waikato, " + label,
  "https://ml.cms.waikato.ac.nz/weka/mooc/dataminingwithweka/transcripts/Transcript" +
    unit +
    ".txt",
];

export function miningSection(
  key: MiningSection,
  section: Omit<
    TextbookSection,
    "moduleId" | "introKey" | "practiceSource" | "concepts"
  > & {
    foundation: Omit<TextbookSection["concepts"][number], "after">;
  },
): TextbookSection {
  const { foundation, ...rest } = section;
  const introKey = key + "-brief";
  return {
    ...rest,
    moduleId: "data-mining-" + key,
    introKey,
    concepts: [{ ...foundation, after: introKey }],
    practiceSource: p(
      "The fourth edition does not have a separate exercise bank in each assigned chapter. Use the linked follow-up material below after trying the original questions above.",
      "Ấn bản thứ tư không có bộ bài tập riêng ở cuối từng chương được giao. Sau khi tự trả lời các câu trên, em có thể dùng các tài liệu tiếng Anh dưới đây để ôn thêm.",
    ),
  };
}

export const miningFoundations = [
  miningSection("workflow", {
    coreKeys: [
      "decision-concept",
      "grain-concept",
      "cutoff-concept",
      "evidence-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§1.1, 1.4, 2.1–2.2.",
      "Witten và cộng sự, ấn bản 4: mục 1.1, 1.4, 2.1–2.2.",
    ),
    map: p(
      "Distinguish discovery, prediction and action before choosing a target, observation unit and evidence cutoff. The lab compares a decision rule against a baseline. Read tables and basic descriptive statistics; no coding is required. Labs use a spreadsheet and [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html).",
      "Phân biệt khám phá dữ liệu, dự đoán và ra quyết định trước khi chọn biến đích, đơn vị quan sát và thời điểm chốt thông tin. Trong bài thực hành, em sẽ so sánh một quy tắc ra quyết định với phương án đơn giản làm mốc. Chỉ cần biết đọc bảng số liệu và nắm thống kê mô tả cơ bản, không cần lập trình. Bài thực hành dùng bảng tính và [Weka Explorer](https://ml.cms.waikato.ac.nz/weka/downloading.html).",
    ),
    foundation: {
      key: "task-output-and-decision",
      title: p(
        "What a data mining task returns",
        "Kết quả của từng bài toán khai phá dữ liệu",
      ),
      passage: miningChapter("§1.1, pp. 4–6", "00001-5"),
      focus: p(
        "Distinguish discovering a pattern from putting that pattern to use.",
        "Phân biệt phát hiện một quy luật trong dữ liệu với việc dùng quy luật đó để ra quyết định.",
      ),
      theory: [
        [
          p("Start with the expected output", "Bắt đầu từ kết quả cần tìm"),
          p(
            "Classification predicts a predefined category. Numeric prediction estimates an amount. Clustering groups records without a predefined target label. An association rule describes which items or events occur together. Choose by the output you need and the information available, not by the name of a tool.",
            "Phân loại dự đoán một nhóm đã được định nghĩa từ trước. Dự đoán số ước tính một đại lượng. Phân cụm gom các quan sát khi không có nhãn đích định sẵn. Luật kết hợp mô tả những mặt hàng hoặc sự kiện thường xuất hiện cùng nhau. Hãy chọn bài toán theo kết quả cần tìm và thông tin đang có, không chọn theo tên phần mềm.",
          ),
        ],
        [
          p(
            "Observation, target and decision",
            "Đơn vị quan sát, biến đích và quyết định",
          ),
          p(
            "The observation unit is what one prediction describes. The target is what you can later check for that unit. A decision rule uses the prediction and other evidence to choose an action under constraints. For instance, an order's return risk is a prediction; deciding which orders to review under a staffing cap is a separate rule.",
            "Đơn vị quan sát là đối tượng mà mỗi dự đoán nói đến. Biến đích là kết quả có thể kiểm tra sau này trên đúng đối tượng đó. Quy tắc ra quyết định dùng dự đoán cùng thông tin khác để chọn cách xử lý trong giới hạn thực tế. Chẳng hạn, nguy cơ trả hàng của một đơn là dự đoán; chọn đơn nào để kiểm tra khi nhân sự có hạn là một quy tắc riêng.",
          ),
        ],
        [
          p(
            "What predictive evidence cannot show",
            "Dự đoán tốt chưa chứng minh được tác động",
          ),
          p(
            "A model that identifies more later returns than a baseline on held-out data may be useful for prioritization. It does not show whether reviewing an order prevents a return. To answer the intervention question, compare credible outcomes with and without review rather than treating risk as an effect.",
            "Nếu trên dữ liệu chưa dùng để huấn luyện, mô hình nhận diện được nhiều đơn sẽ trả hơn phương án đối chứng, mô hình có thể hữu ích để xếp thứ tự ưu tiên. Kết quả đó không cho biết kiểm tra một đơn có ngăn được việc trả hàng hay không. Muốn biết tác động của việc kiểm tra, phải có cách so sánh đáng tin cậy giữa trường hợp có và không kiểm tra.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "Which task groups unlabelled orders by similarities? Does naming a group make that name a verified label?",
          "Bài toán nào gom nhóm các đơn chưa có nhãn? Việc đặt tên cho một nhóm có biến tên đó thành nhãn đã xác minh không?",
        ),
        p(
          "Clustering. The name describes the pattern under the chosen inputs and similarity rule; it is not independent evidence about the group.",
          "Đó là phân cụm. Tên nhóm chỉ mô tả đặc điểm quan sát được với tập biến và cách đo độ giống nhau đã chọn; nó không phải bằng chứng độc lập về nhóm.",
        ),
      ],
      [
        p(
          "One order has three lines. If the decision concerns the whole order, what should one model output represent?",
          "Một đơn có ba dòng hàng. Nếu quyết định áp dụng cho cả đơn, mỗi kết quả dự đoán phải đại diện cho đối tượng nào?",
        ),
        p(
          "One order. First combine line-level evidence with a documented rule so the order receives one prediction, not three votes.",
          "Một đơn hàng. Cần gộp thông tin từ các dòng theo quy tắc rõ ràng để một đơn nhận một dự đoán, thay vì được đếm thành ba dự đoán.",
        ),
      ],
      [
        p(
          "Does recovering more later returns at the same review capacity show that reviews prevent returns?",
          "Với cùng số đơn có thể kiểm tra, phát hiện được nhiều đơn sẽ trả hơn có chứng minh kiểm tra giúp ngăn trả hàng không?",
        ),
        p(
          "It shows better prioritization in that test, not a reduction caused by reviews. Measure the effect against a credible no-review comparison.",
          "Điều đó cho thấy việc ưu tiên tốt hơn trong lần kiểm tra mô hình, không cho thấy số đơn trả giảm do được kiểm tra. Muốn biết tác động, cần nhóm so sánh không kiểm tra phù hợp.",
        ),
      ],
    ],
    reviewLinks: [wekaLesson("Class 5.1: The data mining process", "5-1")],
  }),
  miningSection("preparation", {
    coreKeys: [
      "types-concept",
      "missing-outliers-concept",
      "scale-concept",
      "ordered-transform-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§2.2–2.4; see §8.5 for cleansing.",
      "Witten và cộng sự, ấn bản 4: mục 2.2–2.4; xem thêm mục 8.5 về làm sạch dữ liệu.",
    ),
    map: p(
      "Identify the meaning of each field and distinguish absence from faulty data before deciding how to clean or scale it. Then review how time-dependent transformations constrain which rows may be used.",
      "Xác định ý nghĩa của từng trường và phân biệt thiếu dữ liệu với dữ liệu sai trước khi làm sạch hay đổi thang đo. Sau đó, xem phép biến đổi theo thời gian được phép dùng những dòng nào.",
    ),
    foundation: {
      key: "data-value-states",
      title: p(
        "Measured zero, missing value and invalid value",
        "Giá trị bằng không, giá trị thiếu và giá trị không hợp lệ",
      ),
      passage: miningChapter("§8.5, Cleansing, beginning p. 316", "00008-8"),
      focus: p(
        "Read the opening of Cleansing and distinguish correcting a value from estimating a replacement.",
        "Đọc phần mở đầu về làm sạch dữ liệu và phân biệt sửa một giá trị sai với ước tính giá trị thay thế.",
      ),
      theory: [
        [
          p("Three different data states", "Ba trạng thái dữ liệu khác nhau"),
          p(
            "A measured zero is an observed value. A missing entry means that the intended measurement is not available. An invalid value is present but conflicts with an agreed rule or known source. A negative balance may be valid, while a negative duration may indicate a clock or parsing problem. Validity depends on the field definition.",
            "Số không có thể là kết quả đo thật. Giá trị thiếu cho biết không có kết quả cần đo. Giá trị không hợp lệ đã được ghi nhưng trái với quy tắc hoặc dữ liệu nguồn đáng tin cậy. Số dư âm có thể đúng, còn thời lượng âm có thể do sai đồng hồ hoặc lỗi đọc dữ liệu. Muốn đánh giá hợp lệ, phải biết trường đó biểu thị gì.",
          ),
        ],
        [
          p(
            "Cleaning is not imputation",
            "Sửa dữ liệu sai khác với điền dữ liệu thiếu",
          ),
          p(
            "Correct a value only when the source supports the correction. If it cannot be repaired, mark it unresolved and keep the reason. Imputation substitutes a rule-based estimate; it does not recover the original observation. A score computed after filling a gap is not automatically as reliable as a score using observed input.",
            "Chỉ sửa số khi có căn cứ từ nguồn. Nếu không xác minh được, hãy đánh dấu chưa xử lý và lưu lý do. Điền khuyết là thay ô thiếu bằng giá trị ước tính theo một quy tắc, không phải khôi phục quan sát thật. Điểm tính từ giá trị điền vào chưa chắc đáng tin bằng điểm dùng số liệu đã đo.",
          ),
        ],
        [
          p("Protect the evaluation boundary", "Giữ tập đánh giá tách biệt"),
          p(
            "Fit a median or scale on the training records and apply it unchanged to the evaluation records. Report how many values were missing and whether the missingness differs across time or groups. Even an honestly fitted rule can be misleading if failures to measure concentrate in a particular group.",
            "Tính trung vị hoặc thông số đổi thang trên tập huấn luyện rồi áp dụng nguyên quy tắc đó cho tập đánh giá. Báo số giá trị thiếu và xem tỷ lệ thiếu có khác theo thời gian hay theo nhóm không. Ngay cả quy tắc ước lượng đúng cách cũng có thể gây sai lệch nếu việc thiếu số liệu tập trung vào một nhóm nhất định.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "When may a blank be replaced by zero without introducing an assumption?",
          "Khi nào có thể thay ô trống bằng số không mà không tự thêm giả định?",
        ),
        p(
          "Only when the source contract or independently checked records establish that blank encodes an observed zero. Otherwise the value is unknown or not applicable.",
          "Chỉ khi quy ước của nguồn hoặc dữ liệu đã đối chiếu xác nhận ô trống biểu thị số không quan sát được. Nếu không, đó vẫn là giá trị chưa biết hoặc không áp dụng.",
        ),
      ],
      [
        p(
          "Why not refit the median on the later data before scoring it?",
          "Vì sao không tính lại trung vị trên tập dữ liệu kỳ sau trước khi chấm mô hình?",
        ),
        p(
          "That changes the rule using information from the sample meant to evaluate the frozen pipeline. Fit on allowed training records and record the defined update policy for a later release.",
          "Làm vậy dùng thông tin của chính tập đánh giá để thay đổi quy tắc cần kiểm tra. Hãy tính trên dữ liệu huấn luyện được phép và ghi rõ khi nào quy tắc mới được cập nhật.",
        ),
      ],
      [
        p(
          "A spreadsheet turns ID 0012 into 12. Is this just a display choice?",
          "Bảng tính đổi mã 0012 thành 12. Đây chỉ là thay đổi cách hiển thị phải không?",
        ),
        p(
          "Not if the stored key changed. A categorical identifier is not a quantity; losing leading zeros can break joins or merge distinct IDs. Import using the documented type.",
          "Không, nếu mã được lưu đã thay đổi. Mã định danh không phải đại lượng; mất số không đầu có thể làm nối bảng sai hoặc gộp hai mã khác nhau. Hãy nhập cột theo kiểu dữ liệu đã quy định.",
        ),
      ],
    ],
    reviewLinks: [wekaLesson("Class 1.5: Using a filter", "1-5")],
  }),
  miningSection("visualization", {
    coreKeys: [
      "distribution-concept",
      "scatter-concept",
      "time-plots-concept",
      "encoding-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §2.4, getting to know the data; NIST expands chart interpretation.",
      "Witten và cộng sự, ấn bản 4: mục 2.4, tìm hiểu dữ liệu; tài liệu NIST đi sâu vào cách đọc biểu đồ.",
    ),
    map: p(
      "Choose what the chart must show before setting axes, units or bins. Then compare distributions, paired measurements and time series without confusing the chart with a causal test.",
      "Xác định biểu đồ cần trả lời câu hỏi nào trước khi chọn trục, đơn vị hay khoảng chia. Sau đó, so sánh phân phối, hai đại lượng đo theo cặp và chuỗi theo thời gian mà không nhầm đồ thị với kiểm định quan hệ nhân quả.",
    ),
    foundation: {
      key: "chart-comparison-design",
      title: p(
        "Choosing a chart and a fair comparison",
        "Chọn biểu đồ và cách so sánh công bằng",
      ),
      passage: [
        "NIST/SEMATECH, §1.3.3.14, Histogram",
        "https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm",
      ],
      focus: p(
        "Read the two definitions of relative histogram and compare what the bar height means.",
        "Đọc hai cách chuẩn hóa biểu đồ tần số và đối chiếu ý nghĩa chiều cao cột.",
      ),
      theory: [
        [
          p(
            "Match the chart to the question",
            "Chọn dạng biểu đồ theo câu hỏi",
          ),
          p(
            "A histogram summarizes one quantitative variable over intervals; a bar chart compares categories. A scatterplot places two measurements from the same observation on its axes. A time plot orders measurements by date. If one observation is counted more than once, a readable chart can still answer the wrong question.",
            "Biểu đồ tần số theo khoảng mô tả một biến định lượng; biểu đồ cột so sánh các nhóm. Biểu đồ phân tán đặt hai giá trị đo trên cùng một quan sát lên hai trục. Đồ thị thời gian xếp số liệu theo ngày hoặc kỳ đo. Nếu một quan sát bị đếm nhiều lần, biểu đồ rõ ràng vẫn có thể trả lời sai câu hỏi.",
          ),
        ],
        [
          p("Height, area and denominator", "Chiều cao, diện tích và mẫu số"),
          p(
            "With equal-width bins, raw bar height can represent the count in a bin. With unequal-width bins, frequency density divides count by width so bar area represents count; dividing again by the total gives an area equal to the bin share. State which convention you use. Compare groups using common bin boundaries and units before interpreting shape.",
            "Khi các khoảng rộng bằng nhau, chiều cao cột có thể biểu thị số quan sát trong khoảng. Khi khoảng rộng khác nhau, lấy tần số chia cho độ rộng để diện tích cột biểu thị tần số; nếu chia tiếp cho tổng số quan sát, diện tích biểu thị tỷ trọng. Hãy ghi rõ đang dùng quy ước nào. Khi so nhóm, dùng cùng các điểm chia và cùng đơn vị rồi mới nhận xét hình dạng.",
          ),
        ],
        [
          p(
            "Check which records are visible",
            "Kiểm tra những quan sát xuất hiện trên biểu đồ",
          ),
          p(
            "A chart of complete records is not necessarily a chart of the whole population. Report exclusion rules and note gaps. If the pooled and grouped plots point in different directions, inspect the group mix and ranges; the plots alone do not determine why they differ.",
            "Biểu đồ dùng các dòng đủ dữ liệu chưa chắc đại diện cho toàn bộ tổng thể. Nêu quy tắc loại dòng và đánh dấu chỗ thiếu. Nếu biểu đồ gộp và các biểu đồ theo nhóm cho xu hướng khác nhau, hãy xem tỷ trọng và khoảng giá trị của từng nhóm; riêng hình vẽ chưa giải thích được nguyên nhân.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "Two unequal-width bins contain the same number of observations. Which has greater bar height on a frequency-density scale?",
          "Hai khoảng rộng khác nhau có cùng số quan sát. Khi trục đứng là mật độ tần số, cột nào cao hơn?",
        ),
        p(
          "The narrower bin. Equal counts mean equal areas, so the narrower bar must be taller.",
          "Khoảng hẹp hơn. Tần số bằng nhau nên diện tích hai cột bằng nhau; cột hẹp phải cao hơn.",
        ),
      ],
      [
        p(
          "A week is missing from a daily series. Is carrying a line across the gap evidence of a steady trend?",
          "Chuỗi số liệu ngày bị thiếu cả một tuần. Nối đường qua đoạn thiếu có chứng minh xu hướng diễn ra đều không?",
        ),
        p(
          "No. The line would interpolate without observations. Keep the gap visible and explain separately whether data were missing or activity was truly zero.",
          "Không. Đường nối chỉ là nội suy vì không có quan sát. Hãy để khoảng trống và ghi rõ dữ liệu bị thiếu hay hoạt động thực sự bằng không.",
        ),
      ],
      [
        p(
          "The pooled chart rises but each group is nearly flat. What should you check before reporting a relationship?",
          "Điểm trên biểu đồ gộp có xu hướng tăng nhưng trong từng nhóm lại gần như không đổi. Cần kiểm tra gì trước khi báo cáo mối liên hệ?",
        ),
        p(
          "Check group sizes, group centers and the ranges plotted on shared axes. A change in group mix can drive the pooled pattern even without the same within-group association.",
          "Kiểm tra số quan sát, vị trí điển hình và khoảng giá trị của từng nhóm trên cùng hệ trục. Cơ cấu nhóm có thể tạo ra xu hướng trên biểu đồ gộp dù bên trong các nhóm không có mối liên hệ tương tự.",
        ),
      ],
    ],
    reviewLinks: [wekaLesson("Class 1.6: Visualizing data", "1-6")],
  }),
];
