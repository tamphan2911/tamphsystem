import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { p } from "../textbook-path/model";
import { bookPassage, statisticsChapter, vietnamesePassage } from "./model";
import {
  studyDesignConcepts,
  studyDesignPractice,
} from "./study-design-lesson";

export const bookingCohortCsv =
  "/course-materials/practice/statistics/workshop-booking-cohort.csv";
const exercise = {
  prompt: p(
    "Prepare a short, defensible description of what happened to the bookings. Use a spreadsheet or work from the CSV by hand. The question is about bookings, not booked services.",
    "Viết phần mô tả ngắn có căn cứ về kết quả của các lượt đặt lịch. Có thể dùng bảng tính hoặc đọc tệp CSV rồi làm trên giấy. Câu hỏi xét lượt đặt lịch, không xét từng dịch vụ trong lượt đặt.",
  ),
  steps: [
    p(
      "Start with the booking ID as the unit. For each ID, check that the channel, waiting time, and closure flag do not conflict across its lines. Keep one row per booking after that check.",
      "Dùng mã lượt đặt làm đơn vị. Với từng mã, kiểm xem kênh, thời gian chờ và trạng thái xử lý có nhất quán giữa các dòng không. Sau khi kiểm, giữ một dòng cho mỗi lượt đặt.",
    ),
    p(
      "By channel, report the eligible booking count, count with known wait, observed mean wait in minutes, count with known closure, and count closed within 48 hours among known outcomes. Keep zero-minute waits and exclude only blanks from the mean.",
      "Theo từng kênh, báo số lượt đủ điều kiện, số có thời gian chờ, thời gian chờ trung bình tính bằng phút, số có trạng thái xử lý và số hoàn tất trong 48 giờ trong nhóm đã biết kết quả. Giữ trường hợp chờ 0 phút và chỉ loại ô trống khi tính trung bình.",
    ),
    p(
      "Use all eligible bookings to bound each channel's 48-hour closure rate: treat unknown outcomes first as not closed and then as closed. Explain whether the descriptive ordering changes across those two extremes.",
      "Dùng mọi lượt đủ điều kiện để tính hai cận của tỷ lệ hoàn tất trong 48 giờ theo kênh: trước hết coi lượt chưa biết kết quả là chưa hoàn tất, sau đó coi là đã hoàn tất. Giải thích thứ tự mô tả giữa hai kênh có đổi giữa hai giả định cực đoan không.",
    ),
    p(
      "Hand in the deduplicated table, a two-row channel summary with denominators, and two sentences: one describing the file and one explaining why it does not show the effect of switching channels.",
      "Nộp bảng đã gộp dòng trùng mã, bảng tóm tắt hai dòng theo kênh có ghi mẫu số, và hai câu: một câu mô tả tệp và một câu giải thích vì sao chưa thể kết luận tác động của việc đổi kênh.",
    ),
  ],
  answer: p(
    [
      "Four online bookings and five desk bookings remain after checking agreement within ID. Online waits known are 0, 4, and 7: mean 11/3 = 3.67 minutes. Desk waits known are 3, 6, 9, and 2: mean 20/4 = 5.00 minutes.",
      [
        "| Channel | Eligible | Known wait | Mean minutes | Known closure | Closed among known | Eligible rate bounds |",
        "| --- | ---: | ---: | ---: | ---: | ---: | --- |",
        "| Online | 4 | 3 | 3.67 | 4 | 3/4 = 75% | 75% to 75% |",
        "| Desk | 5 | 4 | 5.00 | 4 | 2/4 = 50% | 2/5 to 3/5 = 40% to 60% |",
      ].join("\n"),
      "Both desk bounds fall below 75% in this file; the ranking holds even if the lone unknown closure was on time. Zero wait at A01 is an observed value; the blanks at A03 and B03 are not zeros. Do not present either observed mean as the mean for all bookings without qualifying missingness.",
      "The file describes eligible bookings during this exercise's period. Channel was not randomly assigned, and for example complex requests may prefer the desk; the differences do not establish what switching a booking to online would do.",
    ].join("\n\n"),
    [
      "Sau khi kiểm các dòng cùng mã, còn bốn lượt trực tuyến và năm lượt tại quầy. Thời gian chờ trực tuyến đã biết là 0, 4 và 7: trung bình 11/3 = 3,67 phút. Tại quầy có các giá trị 3, 6, 9 và 2: trung bình 20/4 = 5,00 phút.",
      [
        "| Kênh | Đủ điều kiện | Có số phút chờ | Trung bình (phút) | Biết trạng thái | Hoàn tất trong số đã biết | Hai cận trên mọi lượt đủ điều kiện |",
        "| --- | ---: | ---: | ---: | ---: | ---: | --- |",
        "| Trực tuyến | 4 | 3 | 3,67 | 4 | 3/4 = 75% | 75% đến 75% |",
        "| Tại quầy | 5 | 4 | 5,00 | 4 | 2/4 = 50% | 2/5 đến 3/5 = 40% đến 60% |",
      ].join("\n"),
      "Cả hai cận tại quầy đều thấp hơn 75% trong tệp. Thứ tự không đổi ngay cả nếu lượt chưa biết kết quả đã hoàn tất đúng hạn. A01 chờ đúng 0 phút; ô trống ở A03 và B03 không phải 0. Không gọi trung bình của các lượt có dữ liệu là trung bình của mọi lượt nếu chưa nêu phần còn thiếu.",
      "Tệp mô tả các lượt đủ điều kiện trong kỳ của bài tập. Kênh không được phân công ngẫu nhiên; chẳng hạn hồ sơ phức tạp có thể ưu tiên đến quầy. Chênh lệch quan sát được chưa chứng minh chuyển một lượt sang trực tuyến sẽ có tác động gì.",
    ].join("\n\n"),
  ),
} as const;

const instructions = (lang: 0 | 1) =>
  [
    exercise.prompt[lang],
    exercise.steps
      .map((step, index) => `${index + 1}. ${step[lang]}`)
      .join("\n"),
  ].join("\n\n");
const attempt: ReadingPractice = [
  p(instructions(0), instructions(1)),
  exercise.answer,
];

const context = p(
  `[Download the original CSV](${bookingCohortCsv}). The export contains all eligible bookings at a fictional service center from Monday through Friday with a common 48-hour follow-up. There is one row per requested service. **wait_minutes** measures elapsed minutes to the start of service. **closed_within_48h** records whether the booking was fully closed within 48 hours of creation. Blank means the value was not recorded; all bookings have had the opportunity for the full follow-up. The channel was chosen by the customer, not assigned.`,
  `[Tải tệp CSV của bài tập](${bookingCohortCsv}). Tệp chứa mọi lượt đặt đủ điều kiện tại một trung tâm dịch vụ giả lập từ thứ Hai đến thứ Sáu, cùng theo dõi trong 48 giờ. Mỗi dòng là một dịch vụ trong lượt đặt. **wait_minutes** là số phút từ lúc bắt đầu chờ đến lúc được phục vụ. **closed_within_48h** cho biết lượt đặt có được xử lý xong trong 48 giờ kể từ khi tạo không. Ô trống nghĩa là chưa ghi nhận giá trị; tất cả lượt đã đủ 48 giờ để theo dõi. Khách tự chọn kênh, trung tâm không phân công.`,
);

const workshop = (lang: 0 | 1) =>
  [
    readingSection(
      p("Data and measurement rules", "Dữ liệu và cách đo"),
      context[lang],
      lang,
    ),
    independentPractice(attempt, lang),
  ].join("\n\n");

export const studyDesign = statisticsChapter({
  key: "data-and-study-design",
  title: p("Data and study design", "Dữ liệu và thiết kế nghiên cứu"),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 1, §§1.2–1.4. Section 1.1 is an optional preview.",
    "OpenIntro Statistics, ấn bản 4, chương 1, mục 1.2–1.4. Mục 1.1 là phần đọc trước không bắt buộc.",
  ),
  map: p(
    "Start with observational units and variable types. Then distinguish the population, frame and sample; compare random sampling designs; and separate observational evidence from randomized experiments. Use the booking file only after you can explain these distinctions.",
    "Bắt đầu từ đơn vị quan sát và loại biến. Sau đó phân biệt tổng thể, khung chọn mẫu và mẫu; so sánh các cách lấy mẫu ngẫu nhiên; rồi tách bằng chứng quan sát khỏi thí nghiệm phân công ngẫu nhiên. Chỉ làm bài tệp đặt lịch sau khi giải thích được các phân biệt này.",
  ),
  outcomes: [
    p(
      "Identify the unit, variables, valid denominators and missing values in a data file.",
      "Xác định đơn vị, biến, mẫu số phù hợp và giá trị còn thiếu trong tệp dữ liệu.",
    ),
    p(
      "Diagnose undercoverage and nonresponse, and choose a sampling design for a stated purpose.",
      "Nhận diện khung bỏ sót và trường hợp không phản hồi, rồi chọn cách lấy mẫu theo mục đích.",
    ),
    p(
      "Distinguish generalization and causal claims, including the role of random assignment.",
      "Phân biệt kết luận mở rộng ra tổng thể với kết luận nhân quả, kể cả vai trò của phân công ngẫu nhiên.",
    ),
  ],
  concepts: studyDesignConcepts,
  practice: studyDesignPractice,
  practiceSource: p(
    "For optional textbook practice, try 1.3–1.4 to identify the variables and study units, 1.23 and 1.27 to compare sampling strategies, and 1.29–1.31 to reason about assignment and controls. Exercises 1.35 and 1.39 review variable type and the limits of conclusions. The Vietnamese publisher draft is useful for the terms, but the numbering below refers to the English edition.",
    "Để luyện thêm trong giáo trình, thử câu 1.3–1.4 về biến và đơn vị nghiên cứu, 1.23 và 1.27 về cách lấy mẫu, rồi 1.29–1.31 về phân công và đối chứng. Câu 1.35 và 1.39 ôn loại biến và giới hạn kết luận. Có thể xem bản dịch nháp để đối chiếu thuật ngữ; các số câu ở đây theo bản tiếng Anh.",
  ),
  links: [
    bookPassage(21, "§1.2 exercises: data and variables"),
    bookPassage(34, "§1.3 exercises: sampling"),
    bookPassage(39, "§1.4 exercises: experiments"),
    bookPassage(40, "Chapter 1 review exercises"),
    vietnamesePassage(
      1,
      1,
      "OpenIntro: bản dịch tiếng Việt chương 1 (bản nháp)",
    ),
  ],
  workshop: {
    key: "workshop-booking-cohort",
    title: p(
      "Audit a booking export before comparing outcomes",
      "Kiểm tệp đặt lịch trước khi so kết quả",
    ),
    content: p(workshop(0), workshop(1)),
    minutes: 25,
  },
});
