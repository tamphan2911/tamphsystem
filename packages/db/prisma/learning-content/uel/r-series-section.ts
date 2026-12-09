import { bilingual } from "../economics-sessions";
import { readingBody, readingSection } from "../reading-structure";
import { codingInstructions } from "./r-foundations-coding";
import { rExample } from "./r-foundations-format";
import {
  seriesDownloads,
  seriesExample,
  seriesExamples,
} from "./r-series-examples";
import { seriesLessons } from "./r-series-lessons";
import { seriesTopics } from "./r-series-topics";
import { seriesWorkshops } from "./r-series-workshops";
import type { Text } from "./types";

export const rSeriesModuleId = "financial-software-r-r-series";
export const rSeriesLessons = { ...seriesLessons, ...seriesWorkshops };
const allFiles = ["calendar", "quotes", "balances"] as const;
const intro: Text = [
  "A time series is a record ordered by observation time. Riverbank has two separate questions. First, audit closing quotes on the trading calendar: an unscheduled weekend, an absent close and a corrected quote are not the same thing. Then forecast a regular monthly treasury balance. Align lags by month, decide whether to model levels or changes, diagnose residual dependence, and compare predictions to simple baselines on later dates. Neither file describes a real trading desk.",
  "Chuỗi thời gian là dãy dữ liệu theo thứ tự quan sát. Riverbank có hai câu hỏi riêng. Trước tiên đối soát giá đóng cửa theo lịch phiên: cuối tuần không có lịch, giá thiếu và giá hiệu chỉnh là ba tình huống khác nhau. Sau đó dự báo số dư ngân quỹ theo tháng. Ghép độ trễ đúng tháng, chọn mô hình theo mức hay thay đổi, chẩn đoán phụ thuộc phần dư rồi so dự báo với chuẩn đơn giản trên các ngày sau. Các tệp không mô tả bộ phận giao dịch thật.",
];
const introResult: Text = [
  "The monthly balances 85, 84.112 and 82.957 (billion VND) give changes 84.112 − 85 = −0.888 and 82.957 − 84.112 = −1.155. Attach them to February and March, respectively. In March's regression row, −0.888 can be a predictor and −1.155 the response. Reversing them would use a future change to predict February.",
  "Ba số dư tháng là 85; 84,112 và 82,957 (tỷ đồng), cho thay đổi 84,112 − 85 = −0,888 và 82,957 − 84,112 = −1,155. Gắn chúng lần lượt vào tháng 2 và tháng 3. Trong dòng hồi quy tháng 3, −0,888 có thể là biến giải thích và −1,155 là biến phản hồi. Đảo lại sẽ dùng thay đổi tương lai để dự báo tháng 2.",
];
const introBody = bilingual((lang) =>
  [
    readingSection(
      ["Riverbank’s two time series", "Hai chuỗi thời gian của Riverbank"],
      intro[lang],
      lang,
    ),
    readingSection(
      ["Learning outcomes", "Kết quả học tập"],
      lang
        ? "1. Kiểm lịch và phiên bản, giữ kỳ thiếu, không rò rỉ thông tin tương lai.\n2. Tính thay đổi mức, tăng trưởng và độ trễ; diễn giải tính dừng và gãy cấu trúc.\n3. Dự báo một bước, phân biệt phần dư huấn luyện và sai số kiểm tra.\n4. So sánh dự báo ARIMA và chuẩn trên cùng kỳ hạn, mốc gốc và biến đích."
        : "1. Audit the calendar and revisions, keep missing periods, and avoid future information.\n2. Compute level changes, growth and lags; interpret stationarity and structural breaks.\n3. Forecast one step ahead and distinguish training residuals from holdout errors.\n4. Compare ARIMA and baseline forecasts at identical horizons, origins and targets.",
      lang,
    ),
    readingSection(
      [
        "Worked example: Attach changes to months",
        "Ví dụ: Gắn thay đổi đúng tháng",
      ],
      [
        seriesDownloads(allFiles, lang),
        seriesExample("orientation"),
        introResult[lang],
      ].join("\n\n"),
      lang,
    ),
    lang
      ? "Thử dùng bốn thay vì ba mức đầu. Thay đổi thêm cho tháng 4 là −2,076 tỷ đồng; giá trị trễ dùng dự báo tháng đó là −1,155. Không cần hoàn thành phần học trước để chạy ví dụ."
      : "Try using the first four levels instead of three. The added April change is −2.076 billion VND; its available lag is −1.155. No earlier section is required to run this example.",
  ].join("\n\n"),
);

export const rSeriesIntroduction = {
  type: "LESSON_INTRODUCTION" as const,
  title: "Introduction: Time-series regression",
  titleVi: "Giới thiệu: Hồi quy chuỗi thời gian",
  estimatedMinutes: 10,
  content: introBody[0],
  contentVi: introBody[1],
};

const figureText: Record<string, Text> = {
  "calendar-gap": [
    "Daily close on the trading calendar. The line breaks at the scheduled session with no quote on April 15.",
    "Giá đóng cửa theo lịch phiên. Đường đứt tại phiên 15/4 có lịch nhưng thiếu giá.",
  ],
  "balances-and-changes": [
    "Monthly balance levels above and aligned first differences below, on separately labeled axes.",
    "Mức số dư tháng ở trên và sai phân bậc một đã căn theo tháng ở dưới, mỗi hình có trục riêng.",
  ],
  "residual-acf": [
    "On identical axes, the ACF of the monthly changes shows stronger short-lag association than the fitted AR(1) residuals.",
    "Trên cùng thang đo, ACF của thay đổi theo tháng có liên hệ trễ ngắn mạnh hơn phần dư AR(1) đã khớp.",
  ],
  "forecast-errors": [
    "Absolute monthly errors for all 12 common holdout targets, comparing the last-level, drift and ARIMA forecasts.",
    "Sai số tuyệt đối theo từng tháng trên 12 tháng đích chung, so dự báo mức cuối, có trôi và ARIMA.",
  ],
};

function workedExample(key: string, lang: 0 | 1) {
  if (key === "r-series-brief")
    return [
      seriesDownloads(allFiles, lang),
      seriesExample("orientation"),
      introResult[lang],
    ].join("\n\n");
  const lesson = rSeriesLessons[key]!;
  const { files } = seriesExamples[lesson.example];
  return [
    seriesDownloads(files, lang),
    seriesExample(lesson.example),
    lesson.result[lang],
  ].join("\n\n");
}

export function rSeriesLesson(key: string) {
  const lesson = rSeriesLessons[key];
  if (!lesson) throw new Error(`Missing R time-series lesson: ${key}`);
  const topic = seriesTopics[lesson.topic];
  const example = seriesExamples[lesson.example];
  const lab = key === "uel-finance-r-r-series-lab";
  const body = bilingual((lang) =>
    readingBody(
      {
        concept: [
          lesson.context[lang],
          topic.concept[lang],
          lab ? "::study-lab uel-finance-r-r-series" : "",
        ]
          .filter(Boolean)
          .join("\n\n"),
        method: topic.steps[lang],
        worked: workedExample(key, lang),
        visual:
          "figure" in example
            ? `![${figureText[example.figure]![lang]}](/course-materials/practice/r-finance/series-${example.figure}.png)\n\n*${figureText[example.figure]![lang]}*`
            : undefined,
        variation: lesson.contrast[lang],
        practice: [lesson.task, lesson.solution],
        further: readingSection(
          ["Further reading", "Đọc thêm"],
          `${topic.source.title} (${lang ? "tiếng Anh" : "English"}). [Source](${topic.source.url})`,
          lang,
        ),
      },
      lang,
    ),
  );
  return {
    title: lesson.title[0],
    titleVi: lesson.title[1],
    estimatedMinutes: lesson.minutes,
    ...codingInstructions(body, lesson.check),
  };
}

export function rSeriesSupplement(key: string, lang: 0 | 1) {
  return readingSection(
    ["Additional worked example and files", "Ví dụ có lời giải và tệp bổ sung"],
    key === "r-series-brief"
      ? workedExample(key, lang)
      : [
          seriesTopics[rSeriesLessons[key]!.topic].concept[lang],
          workedExample(key, lang),
        ].join("\n\n"),
    lang,
  );
}

const scoreExample = rExample(
  'errors <- c(-3, 1, 2)\ncat(round(mean(abs(errors)), 3), round(sqrt(mean(errors^2)), 3), "\\n")',
  "2 2.16",
);

export const rSeriesReview = bilingual((lang) =>
  [
    lang
      ? "Bài ôn có giới hạn thời gian và dùng câu hỏi rút từ ngân hàng. Trước khi bắt đầu, ôn cách nhận diện phiên thiếu, căn độ trễ, phân biệt mức với thay đổi và so dự báo theo cùng thông tin tại mốc gốc."
      : "This timed review draws from the question bank. Before starting, rehearse identifying missing periods, aligning lags, distinguishing levels from changes, and comparing forecasts with the same information at each origin.",
    readingSection(
      ["Prepare before starting", "Chuẩn bị trước khi làm bài"],
      [
        seriesDownloads(allFiles, lang),
        lang
          ? "Ví dụ ôn tập: ba sai số thực tế trừ dự báo là −3, 1 và 2 tỷ đồng. Sai số tuyệt đối trung bình là (3 + 1 + 2)/3 = 2; căn sai số bình phương trung bình là √((9 + 1 + 4)/3) ≈ 2,16 tỷ. Trung bình có dấu bằng 0 nhưng không có nghĩa dự báo đúng. Đối chiếu với mã dưới, rồi áp dụng logic cho bài mới."
          : "Review example: three actual-minus-forecast errors are −3, 1 and 2 billion VND. Mean absolute error is (3 + 1 + 2)/3 = 2; root mean squared error is √((9 + 1 + 4)/3) ≈ 2.16 billion. The signed mean is zero, but the forecasts are not exact. Check with the code below before applying the method to new questions.",
        scoreExample,
      ].join("\n\n"),
      lang,
    ),
  ].join("\n\n"),
);
