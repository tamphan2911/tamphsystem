import {
  lessonRows,
  p,
  type Concept,
  type ReviewItem,
  type TextbookSection,
  textbookMap,
} from "../textbook-path/model";
import { theory, check } from "../textbook-path/basic-data-statistics";
import { independentPractice, readingSection } from "../reading-structure";
import {
  statisticalChecks,
  statisticalFoundations,
} from "./statistical-foundations";

const reading = "https://www.econometrics-with-r.org/1-introduction.html";

export const economicData: readonly Concept[] = [
  theory(
    "define-the-empirical-question",
    "introduction",
    p(
      "From an economic question to a quantity you can estimate",
      "Từ câu hỏi kinh tế đến đại lượng có thể ước lượng",
    ),
    ["Hanck et al., Introduction to Econometrics with R, Ch. 1", reading],
    p(
      "Compare the uses of econometrics, especially prediction and policy evaluation.",
      "So sánh các mục đích của kinh tế lượng, nhất là dự đoán và đánh giá chính sách.",
    ),
    [
      "Econometrics connects a question to data",
      "Kinh tế lượng nối câu hỏi với dữ liệu",
      "Econometrics uses statistical methods to learn about economic relationships from observed data. First specify the population and period, the outcome with its unit, and the comparison of interest. The population quantity that answers the question is the estimand. An estimator is the rule that uses a sample to approximate it; an estimate is the particular value the rule returns.",
      "Kinh tế lượng dùng phương pháp thống kê để tìm hiểu các mối quan hệ kinh tế từ dữ liệu quan sát. Trước hết, xác định tổng thể và thời kỳ, kết quả cần đo kèm đơn vị, và phép so sánh cần làm. Đại lượng của tổng thể trả lời câu hỏi là đại lượng cần ước lượng. Phương pháp ước lượng quy định cách dùng mẫu để xấp xỉ đại lượng đó. Số thu được từ một mẫu cụ thể là giá trị ước lượng.",
    ],
    [
      "Description, prediction, and causation",
      "Mô tả, dự đoán và nhân quả",
      "A descriptive question asks how outcomes differ among observed groups. A predictive question asks how accurately available information forecasts an outcome on new observations. A causal question asks how the outcome would change if a specified action were changed while other relevant conditions were comparable. The comparison between observed groups is not automatically the comparison between alternative actions for the same population.",
      "Câu hỏi mô tả hỏi kết quả ở các nhóm đã quan sát khác nhau thế nào. Câu hỏi dự đoán hỏi thông tin hiện có giúp dự đoán kết quả của quan sát mới chính xác đến đâu. Câu hỏi nhân quả hỏi kết quả sẽ thay đổi thế nào nếu đổi một hành động cụ thể trong khi các điều kiện liên quan vẫn có thể so sánh. Chênh lệch giữa hai nhóm quan sát không mặc nhiên là chênh lệch giữa hai lựa chọn hành động trên cùng một tổng thể.",
    ],
    [
      "What the data alone cannot identify",
      "Điều không thể xác định chỉ từ phép so sánh",
      "If participation in training is voluntary, trainees and nontrainees may differ before training. A difference in later wages can reflect training, starting differences or both. The descriptive difference is still useful, but interpreting it as an effect requires a research design and assumptions that address the starting differences.",
      "Nếu người lao động tự chọn tham gia đào tạo, nhóm học và nhóm không học có thể đã khác nhau từ trước. Chênh lệch lương sau đó có thể do đào tạo, do khác biệt ban đầu hoặc do cả hai. Chênh lệch mô tả vẫn có ích, nhưng muốn gọi đó là tác động cần có thiết kế nghiên cứu và giả định xử lý được khác biệt ban đầu.",
    ],
  ),
  theory(
    "data-structures-and-identifiers",
    "introduction",
    p(
      "Cross sections, time series, and panels",
      "Dữ liệu chéo, chuỗi thời gian và dữ liệu bảng",
    ),
    [
      "Hanck et al., Introduction to Econometrics with R, Ch. 10",
      "https://www.econometrics-with-r.org/10-rwpd.html",
    ],
    p(
      "Identify what changes from row to row and whether a unit is observed repeatedly.",
      "Xác định điều gì thay đổi theo từng dòng và có đơn vị nào được quan sát nhiều lần không.",
    ),
    [
      "The observation unit and its key",
      "Đơn vị quan sát và khóa nhận diện",
      "The observation unit is what one row describes. In a firm-year table the unit is a firm in one year; both firm and year identify the row. A unique firm identifier is not by itself a unique row key in that table. If the same firm-year appears twice, inspect the source before deleting anything: the rows may represent separate branches or duplicated imports.",
      "Đơn vị quan sát là đối tượng mà một dòng mô tả. Trong bảng doanh nghiệp theo năm, một quan sát là một doanh nghiệp trong một năm; cần cả mã doanh nghiệp lẫn năm để xác định dòng. Chỉ mã doanh nghiệp chưa đủ làm khóa của bảng. Nếu cùng một doanh nghiệp xuất hiện hai lần trong một năm, hãy kiểm tra nguồn trước khi xóa: hai dòng có thể là hai chi nhánh hoặc là dữ liệu được nhập trùng.",
    ],
    [
      "Four arrangements of economic data",
      "Bốn cách tổ chức dữ liệu kinh tế",
      "A cross section observes multiple units in a common period. A time series follows one quantity through ordered periods. Repeated cross sections collect new samples at different times without necessarily following the same units. A panel follows identifiable units over time. A panel is unbalanced if not all units are observed in the same periods.",
      "Dữ liệu chéo quan sát nhiều đơn vị trong cùng một kỳ. Chuỗi thời gian theo dõi một đại lượng qua các kỳ có thứ tự. Dữ liệu chéo lặp lại thu thập mẫu ở nhiều thời điểm, không nhất thiết theo dõi cùng đơn vị. Dữ liệu bảng theo dõi các đơn vị có thể nhận diện qua thời gian. Bảng không cân bằng nếu các đơn vị không được quan sát ở cùng tập hợp thời điểm.",
    ],
    [
      "Why the arrangement matters",
      "Vì sao cách tổ chức dữ liệu quan trọng?",
      "A year-to-year change for the same firm requires linked records for that firm in both years. Two separate cross sections can compare annual group averages but cannot show that the same firms changed. Likewise, two observations from one firm may share conditions. Counting them as two independent firms can overstate how much independent evidence is available.",
      "Muốn đo thay đổi qua hai năm của cùng doanh nghiệp, cần ghép được hồ sơ của doanh nghiệp đó ở cả hai năm. Hai mẫu chéo riêng có thể dùng để so sánh bình quân giữa các năm, nhưng không cho biết chính những doanh nghiệp đó đã thay đổi. Hai dòng của cùng doanh nghiệp cũng có thể chịu điều kiện chung. Coi chúng như hai doanh nghiệp độc lập sẽ dễ đánh giá quá cao lượng bằng chứng độc lập.",
    ],
  ),
];

export const economicDataChecks: readonly ReviewItem[] = [
  check(
    "For wage growth per employee between two years, which fields identify one observation in an employee-year table?",
    "Để đo tăng lương của từng người qua hai năm, cần những trường nào để nhận diện một quan sát trong bảng nhân viên theo năm?",
    "Use employee ID and year together. Then require a record for the same employee in each of the two years; do not fill an absent record with zero pay.",
    "Dùng đồng thời mã nhân viên và năm. Sau đó cần một quan sát của cùng nhân viên ở mỗi năm; không điền lương bằng 0 cho hồ sơ không có.",
  ),
  check(
    "A new sample of stores is drawn each July, with no retained store identifiers. Can the data identify growth for the same store?",
    "Mỗi tháng 7 rút một mẫu cửa hàng mới và không giữ mã cửa hàng. Có đo được mức tăng của cùng một cửa hàng không?",
    "No. You have repeated cross sections. They can compare sample summaries between years, but cannot match the same store over time.",
    "Không. Đây là các mẫu chéo lặp lại. Có thể so sánh số liệu tóm tắt giữa các năm, nhưng không thể ghép hồ sơ của cùng cửa hàng qua thời gian.",
  ),
  check(
    "Training participants later earn more. What is the descriptive result, and what additional issue arises in a causal claim?",
    "Nhóm học đào tạo có thu nhập sau đó cao hơn. Kết quả mô tả là gì, và muốn kết luận nhân quả thì phải xét thêm điều gì?",
    "The two observed groups have different later earnings. To call that a training effect, rule out or address preexisting differences, such as prior experience affecting both enrollment and wages.",
    "Hai nhóm quan sát có thu nhập sau đào tạo khác nhau. Muốn gọi chênh lệch đó là tác động của đào tạo, cần xử lý khác biệt có từ trước, chẳng hạn kinh nghiệm ảnh hưởng cả việc tham gia lẫn mức lương.",
  ),
];

export const panelKeyLab = {
  title: p(
    "R lab: Compare records for the same firm",
    "Thực hành R: so sánh số liệu của cùng doanh nghiệp",
  ),
  lesson: [
    p(
      "Download [the R script](/course-materials/practice/econometrics/panel-keys.r) and run it in RStudio. Its fictional table records output in units produced per firm-year. The function checks the key, aligns rows between 2024 and 2025 by firm ID, and shows missing observations rather than replacing them with zero.",
      "Tải [tệp mã R](/course-materials/practice/econometrics/panel-keys-vi.r) và chạy trong RStudio. Bảng giả lập ghi số đơn vị sản phẩm của từng doanh nghiệp theo năm. Hàm kiểm tra khóa nhận diện, ghép dữ liệu 2024 và 2025 theo mã doanh nghiệp, rồi giữ ô thiếu thay vì điền 0.",
    ),
    p(
      "The output should show changes of 12 units for A and 6 for B, with an unknown change for C. Add a row for C in 2025 with output 58. Run the comparison again, then deliberately duplicate that new row and compare the result. Report the new change for C and why the duplicate was rejected.",
      "Kết quả ban đầu là A tăng 12 đơn vị, B tăng 6 đơn vị, còn mức thay đổi của C chưa xác định. Thêm dòng C năm 2025 có sản lượng 58 rồi chạy lại. Tiếp theo, thử thêm một bản sao của dòng vừa thêm và quan sát kết quả. Báo mức thay đổi của C và giải thích vì sao hàm từ chối dòng trùng.",
    ),
  ],
  solution: p(
    "Add `records <- rbind(records, data.frame(firm_id = 'C', year = 2025L, output = 58))`, then rerun `compare_years(records, 2024L, 2025L)`. C now increases by 8 units (58 − 50). Adding that row again produces a duplicate firm-year key: one firm cannot have two unresolved records for the same year at this table's unit of observation.",
    "Thêm `records <- rbind(records, data.frame(firm_id = 'C', year = 2025L, output = 58))` rồi chạy lại `compare_years(records, 2024L, 2025L)`. C tăng 8 đơn vị (58 − 50). Nếu thêm dòng đó lần nữa, khóa doanh nghiệp–năm bị trùng: ở cấp độ của bảng này, mỗi doanh nghiệp chỉ được có một dòng cho mỗi năm.",
  ),
};

export const economicDataSection: TextbookSection = {
  moduleId: "econometrics-review",
  introKey: "introduction",
  coreKeys: [],
  concepts: [...economicData, ...statisticalFoundations],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, §§1-1–1-4 and Math Refreshers B–C.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, mục 1-1 đến 1-4 và các phần ôn toán B–C.",
  ),
  map: p(
    "Define the empirical question and distinguish descriptive, predictive, and causal goals. Identify what each observation represents, then review summary measures, sampling variation and comparisons of means, proportions, and variances. In the lab, link firm records across years and keep missing observations visible.",
    "Xác định câu hỏi có thể nghiên cứu bằng dữ liệu và phân biệt mục đích mô tả, dự đoán, nhân quả. Xác định ý nghĩa của từng quan sát rồi ôn cách tóm tắt dữ liệu, sự dao động do lấy mẫu và cách so sánh trung bình, tỷ lệ, phương sai. Trong bài thực hành, ghép bản ghi theo doanh nghiệp giữa các năm và giữ rõ trường hợp thiếu dữ liệu.",
  ),
  review: [...economicDataChecks, ...statisticalChecks],
  reviewLinks: [
    [
      "Hanck et al. §2.3: probability review",
      "https://www.econometrics-with-r.org/2.3-exercises-2.html",
    ],
    [
      "Hanck et al. §3.8: statistical exercises",
      "https://www.econometrics-with-r.org/3.8-exercises-3.html",
    ],
  ],
  practiceSource: p(
    "In the companion, practice identifying moments of a distribution and interpreting a mean comparison. The book uses other datasets. For this module, prioritize the questions above about choosing a design and parameter, not repeating every calculation.",
    "Trong giáo trình bổ trợ, hãy chọn bài xác định các đặc trưng của phân phối và diễn giải phép so sánh trung bình. Sách dùng bộ dữ liệu khác. Với chương này, ưu tiên các câu ở trên về cách chọn thiết kế và tham số, không cần lặp lại mọi phép tính.",
  ),
};

export function economicDataRows() {
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p("Data and setup", "Dữ liệu và cách chuẩn bị"),
        panelKeyLab.lesson[0]![lang],
        lang,
      ),
      independentPractice([panelKeyLab.lesson[1]!, panelKeyLab.solution], lang),
    ].join("\n\n");
  const { texts, review } = lessonRows(economicDataSection);
  return {
    introduction: {
      key: economicDataSection.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Economic questions and data: chapter sequence",
      titleVi: "Câu hỏi kinh tế và dữ liệu: trình tự học",
      content: textbookMap(economicDataSection, 0),
      contentVi: textbookMap(economicDataSection, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "panel-keys-lab",
      type: "LESSON_WORKSHOP" as const,
      title: panelKeyLab.title[0],
      titleVi: panelKeyLab.title[1],
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 18,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
