import { independentPractice, readingSection } from "../reading-structure";
import { p } from "../textbook-path/model";
import { bookPassage, statisticsChapter, vietnamesePassage } from "./model";
import { summarizeConcepts, summarizePractice } from "./summarize-concepts";

export const serviceTimesCsv =
  "/course-materials/practice/statistics/workshop-service-times.csv";
const source = p(
  `[Download the workshop CSV](${serviceTimesCsv}). Each row is one completed service case in the same fictional one-week audit. **wait_minutes** is the number of elapsed minutes from joining the queue to being served, with no missing values or duplicated cases. Online and desk users chose their channel. For this worksheet, both channels follow the same target: begin service in **8 minutes or less**.`,
  `[Tải tệp CSV của bài tập](${serviceTimesCsv}). Mỗi dòng là một hồ sơ đã được phục vụ trong cùng một tuần kiểm tra giả lập. **wait_minutes** là số phút từ lúc vào hàng chờ đến lúc được phục vụ, không thiếu giá trị và không trùng hồ sơ. Người dùng tự chọn kênh trực tuyến hay tại quầy. Bài này dùng cùng chuẩn cho hai kênh: bắt đầu phục vụ trong **không quá 8 phút**.`,
);
const task = p(
  "1. Draw two dot plots on the same minutes axis, or draw histograms with identical four-minute bins starting at 4. For example, [4, 8) includes 4 but excludes 8. Describe both distributions.\n2. Report the mean, median and IQR for each channel. For six ordered values, take Q1 as the median of the lower three and Q3 as the median of the upper three. Explain why the mean and median give different channel rankings.\n3. Make a 2×2 count table for channel and meeting the eight-minute target. Report the proportion meeting the target **within each channel**, and the share online **among all cases that met the target**.\n4. Submit the graph, the two summaries and a three-sentence interpretation. Treat the 28-minute value as observed; discuss how you would verify it instead of removing it.",
  "1. Vẽ hai biểu đồ chấm trên cùng trục phút, hoặc hai biểu đồ tần số với khoảng rộng bốn phút bắt đầu từ 4. Chẳng hạn [4, 8) gồm 4 nhưng không gồm 8. Mô tả hai phân phối.\n2. Tính trung bình, trung vị và IQR của từng kênh. Với sáu giá trị đã sắp xếp, lấy Q1 là trung vị của ba giá trị đầu và Q3 là trung vị của ba giá trị cuối. Giải thích vì sao trung bình và trung vị xếp hai kênh theo thứ tự khác nhau.\n3. Lập bảng chéo 2×2 theo kênh và đạt chuẩn tám phút. Tính tỷ lệ đạt **trong từng kênh**, rồi tỷ lệ dùng kênh trực tuyến **trong số mọi hồ sơ đạt chuẩn**.\n4. Nộp biểu đồ, hai phần tóm tắt và ba câu diễn giải. Giữ quan sát 28 phút; giải thích sẽ xác minh thế nào thay vì xóa.",
);
const solution = p(
  [
    "Online waits are 4, 5, 5, 6, 7, 28; desk waits are 6, 7, 7, 8, 9, 10. On common histogram bins, the online counts are five in [4, 8) and one in [28, 32), with intervening bins empty. Desk has three in [4, 8) and three in [8, 12). Online shows a long upper tail driven by a single wait.",
    "Online mean = 55/6 = 9.17 minutes and median = 5.5; quartiles are 5 and 7, so IQR = 2. Desk mean = 47/6 = 7.83 minutes and median = 7.5; quartiles are 7 and 9, so IQR = 2. The 28-minute wait raises online's mean above the desk mean even though online has the lower median.",
    [
      "| Channel | At most 8 min | Over 8 min | Total |",
      "| --- | ---: | ---: | ---: |",
      "| Online | 5 | 1 | 6 |",
      "| Desk | 4 | 2 | 6 |",
      "| Total | 9 | 3 | 12 |",
    ].join("\n"),
    "Online meets the target in 5/6 cases (83.3%), versus 4/6 (66.7%) at the desk. Among the nine cases meeting the target, 5/9 (55.6%) were online. The 28-minute wait is outside the online upper fence of 10 minutes; inspect queue timestamps and any interruption. This small audit describes completed cases, not all arriving cases or the effect of moving someone to another channel.",
  ].join("\n\n"),
  [
    "Kênh trực tuyến có các thời lượng 4, 5, 5, 6, 7, 28; tại quầy có 6, 7, 7, 8, 9, 10. Dùng cùng khoảng lớp, trực tuyến có năm lượt trong [4, 8) và một lượt trong [28, 32), giữa hai khoảng không có lượt nào. Tại quầy có ba lượt trong [4, 8) và ba lượt trong [8, 12). Một lượt chờ lâu làm kênh trực tuyến có đuôi phải dài.",
    "Trực tuyến: trung bình 55/6 = 9,17 phút, trung vị 5,5; Q1 = 5 và Q3 = 7 nên IQR = 2. Tại quầy: trung bình 47/6 = 7,83 phút, trung vị 7,5; Q1 = 7 và Q3 = 9 nên IQR = 2. Lượt 28 phút đẩy trung bình trực tuyến lên cao hơn tại quầy dù trung vị trực tuyến thấp hơn.",
    [
      "| Kênh | Không quá 8 phút | Trên 8 phút | Tổng |",
      "| --- | ---: | ---: | ---: |",
      "| Trực tuyến | 5 | 1 | 6 |",
      "| Tại quầy | 4 | 2 | 6 |",
      "| Tổng | 9 | 3 | 12 |",
    ].join("\n"),
    "Trực tuyến đạt 5/6 (83,3%); tại quầy đạt 4/6 (66,7%). Trong chín hồ sơ đạt chuẩn, 5/9 (55,6%) đến từ kênh trực tuyến. Lượt 28 phút vượt rào trên 10 phút của nhóm trực tuyến; hãy kiểm các mốc giờ và sự gián đoạn nếu có. Đợt kiểm tra nhỏ này chỉ mô tả hồ sơ đã được phục vụ, không đại diện mọi lượt đến và chưa cho biết tác động của việc chuyển kênh.",
  ].join("\n\n"),
);

const workshop = (locale: 0 | 1) =>
  [
    readingSection(
      p("Service time data", "Dữ liệu thời gian chờ"),
      source[locale],
      locale,
    ),
    independentPractice([task, solution], locale),
  ].join("\n\n");

export const summarizingData = statisticsChapter({
  key: "summarizing-data",
  title: p("Summarizing and comparing data", "Tóm tắt và so sánh dữ liệu"),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 2, §§2.1–2.3.",
    "OpenIntro Statistics, ấn bản 4, chương 2, mục 2.1–2.3.",
  ),
  map: p(
    "Begin with paired numerical values, then describe the distribution of one variable and choose summaries that fit its shape. Next compare grouped and categorical data. Finish with a short preview of how randomization can put an observed gap in context.",
    "Bắt đầu với cặp giá trị định lượng, rồi mô tả phân phối của một biến và chọn số tóm tắt theo hình dạng. Tiếp theo, so dữ liệu theo nhóm và dữ liệu phân loại. Cuối phần, xem trước cách ngẫu nhiên hóa giúp đánh giá chênh lệch đã quan sát.",
  ),
  outcomes: [
    p(
      "Describe shape, center, spread, associations and unusual observations using appropriate graphs.",
      "Dùng biểu đồ phù hợp để mô tả hình dạng, vị trí, độ phân tán, liên hệ và điểm khác thường.",
    ),
    p(
      "Choose and interpret a measure of center and spread, including when a resistant summary is useful.",
      "Chọn và diễn giải chỉ tiêu vị trí, độ phân tán, kể cả khi cần chỉ tiêu ít nhạy với giá trị cực đoan.",
    ),
    p(
      "Read proportions by the stated denominator and distinguish descriptive differences from causal claims.",
      "Đọc tỷ lệ theo đúng mẫu số và phân biệt chênh lệch mô tả với kết luận nhân quả.",
    ),
  ],
  concepts: summarizeConcepts,
  practice: summarizePractice,
  practiceSource: p(
    "Try exercises 2.10, 2.12–2.13 and 2.16 for shape, center and graph choice. Use 2.21–2.24 for categorical charts and denominators. Chapter exercises 2.27 and 2.33 revisit the effect of individual observations and comparisons of displays. The optional Vietnamese translation is a draft.",
    "Thử câu 2.10, 2.12–2.13 và 2.16 về hình dạng, vị trí và chọn biểu đồ; câu 2.21–2.24 về biểu đồ phân loại và mẫu số. Câu cuối chương 2.27 và 2.33 ôn ảnh hưởng của từng quan sát và so cách biểu diễn. Bản tiếng Việt dẫn bên dưới là bản nháp.",
  ),
  links: [
    bookPassage(65, "§2.1 exercises: numerical data"),
    bookPassage(79, "§2.2 exercises: categorical data"),
    bookPassage(87, "Chapter 2 review exercises"),
    vietnamesePassage(
      2,
      1,
      "OpenIntro: bản dịch tiếng Việt chương 2 (bản nháp)",
    ),
  ],
  workshop: {
    key: "workshop-service-times",
    title: p(
      "Compare service waits with a shared threshold",
      "So thời gian chờ theo cùng một chuẩn",
    ),
    content: p(workshop(0), workshop(1)),
    minutes: 25,
  },
});
