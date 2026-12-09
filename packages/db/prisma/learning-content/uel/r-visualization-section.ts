import { bilingual } from "../economics-sessions";
import { readingBody, readingSection } from "../reading-structure";
import { codingInstructions } from "./r-foundations-coding";
import {
  vizData,
  vizDownload,
  vizExample,
  vizExamples,
} from "./r-visualization-examples";
import { vizLessons } from "./r-visualization-lessons";
import {
  vizReading,
  vizReadingTopics,
  vizRecipe,
  vizReferences,
  vizTopics,
} from "./r-visualization-topics";
import { vizWorkshops } from "./r-visualization-workshops";
import type { Text } from "./types";

export const rVisualizationModuleId = "financial-software-r-r-charts";

export const rVisualizationReadingBook = {
  kind: "excerpt",
  author: "Winston Chang",
  title: "R Graphics Cookbook",
  details: ["2nd ed. · CC BY 4.0", "ấn bản 2 · CC BY 4.0"],
} as const;

const visualizationSessions = { ...vizWorkshops, ...vizLessons };

export const rVisualizationReadings = vizReadingTopics.map(vizReading);

export function rVisualizationReadingsForSession(sessionId: string) {
  const prefix = `${rVisualizationModuleId}-`;
  if (!sessionId.startsWith(prefix)) return [];
  const key = sessionId.slice(prefix.length);
  if (!key.endsWith("-worked") || !Object.hasOwn(visualizationSessions, key))
    return [];
  return [vizReading(visualizationSessions[key]!.topic)];
}

export function withoutLegacyVisualizationReferences(
  body: string,
  lang: 0 | 1,
) {
  const memoReferences = readingSection(
    ["Reading references", "Tài liệu đọc"],
    vizReadingTopics.map((topic) => vizRecipe(topic, lang)).join("\n"),
    lang,
  );
  return [
    memoReferences,
    ...vizReadingTopics.map((topic) => vizReferences(topic, lang)),
  ].reduce((content, block) => content.replace(block, "").trim(), body);
}

export const rVisualizationReview: Text = [
  "This timed review uses new inputs. Rehearse choosing a display, calculating its underlying quantity, and interpreting units. Review histogram boundaries and observed-day counts, common-date price indices, date-matched returns and what association does not prove, and denominators for group rates. Enter the requested quantity and round only at the end.",
  "Bài ôn có giới hạn thời gian với dữ liệu mới. Luyện chọn cách biểu diễn, tính đại lượng cơ sở và diễn giải đơn vị. Ôn ranh giới histogram và số ngày quan sát, chỉ số giá cùng ngày gốc, lợi suất ghép ngày và giới hạn của liên hệ, cùng mẫu số tỷ lệ nhóm. Nhập đúng đại lượng yêu cầu và chỉ làm tròn ở bước cuối.",
];

export const rVisualizationIntroduction = {
  type: "LESSON_INTRODUCTION" as const,
  title: "Introduction: Visualization in R",
  titleVi: "Giới thiệu: Trực quan hóa trong R",
  estimatedMinutes: 8,
  content: `## Riverbank’s reporting brief

The committee wants to compare relative performance, see how frequently losses crossed a threshold, and understand the portfolio’s relationship to its benchmark. The monitoring desk also wants to compare limit breaches across teams with different numbers of eligible days. You will build a chart for each question, verify its numbers in R, and write down what the figure cannot establish.

## Learning outcomes

1. Draw a histogram with explicit bin boundaries and distinguish missing days from zero returns.
2. Rebase two price series at a common observed date and explain a spread in percentage points.
3. Check same-date pairs, label influential observations, and distinguish correlation from a fitted slope.
4. Compare groups using a consistent scale, disclosed denominators and labels that do not rely on color.

## Practice datasets and tools

- ${vizDownload("returns", 0)}: 12 trading dates with portfolio and benchmark returns in percent.
- ${vizDownload("prices", 0)}: seven dates with two adjusted prices in thousand VND per unit.
- ${vizDownload("breaches", 0)}: monitored days and limit breaches for two desks over two months.

These three teaching datasets are synthetic. NA means “unobserved”, not zero. The examples work in base R on your computer; each session identifies the exact download, units and commands. Browser checks have their own inputs. The optional English cookbook excerpts show ggplot2 alternatives; they are available on the course overview and beside the relevant worked examples.`,
  contentVi: `## Yêu cầu báo cáo của Riverbank

Hội đồng muốn so hiệu quả tương đối, xem tần suất lỗ chạm ngưỡng và hiểu mối liên hệ của danh mục với chuẩn so sánh. Bộ phận giám sát cũng muốn so ngày vượt hạn mức giữa các nhóm có số ngày theo dõi khác nhau. Bạn sẽ vẽ biểu đồ cho từng câu hỏi, đối chiếu số liệu bằng R và nêu rõ điều hình không chứng minh được.

## Kết quả học tập

1. Vẽ histogram với ranh giới khoảng rõ ràng và phân biệt ngày thiếu với lợi suất 0.
2. Quy hai chuỗi giá về cùng ngày gốc có quan sát và diễn giải chênh lệch theo điểm phần trăm.
3. Kiểm tra cặp cùng ngày, gắn nhãn điểm có ảnh hưởng và phân biệt tương quan với hệ số góc.
4. So nhóm trên cùng thang đo, công khai mẫu số và dùng nhãn không phụ thuộc màu.

## Dữ liệu và công cụ thực hành

- ${vizDownload("returns", 1)}: 12 ngày giao dịch có lợi suất danh mục và chuẩn theo phần trăm.
- ${vizDownload("prices", 1)}: bảy ngày có hai giá đã điều chỉnh, đơn vị nghìn đồng mỗi đơn vị tài sản.
- ${vizDownload("breaches", 1)}: ngày theo dõi và ngày vượt hạn mức của hai bộ phận trong hai tháng.

Ba tệp dùng dữ liệu giả lập. NA nghĩa là “chưa quan sát”, không phải 0. Ví dụ chạy bằng R cơ bản trên máy; mỗi bài có đủ tệp, đơn vị và lệnh cần dùng. Bài kiểm tra trên web dùng dữ liệu riêng. Bạn có thể xem cách vẽ bằng ggplot2 trong các trích đoạn tiếng Anh ở trang khóa học hoặc ở bài ví dụ tương ứng.`,
};

const figureText: Record<string, Text> = {
  histogram: [
    "Return distribution with five equal-width bins and a dashed loss threshold at −1%.",
    "Phân phối lợi suất với năm khoảng bằng nhau và đường đứt ở ngưỡng lỗ −1%.",
  ],
  paths: [
    "Bond and equity indexed to April 13; the equity line visibly breaks at the missing April 15 price.",
    "Chỉ số trái phiếu và cổ phiếu lấy 13/4 làm gốc; đường cổ phiếu đứt tại giá thiếu ngày 15/4.",
  ],
  scatter: [
    "Benchmark versus portfolio for 11 matched dates, with April 21 marked below the fitted line.",
    "Lợi suất chuẩn và danh mục của 11 cặp cùng ngày; ngày 21/4 được đánh dấu dưới đường ước lượng.",
  ],
  groups: [
    "Two groups of bars with breached and monitored days written as fractions above each bar.",
    "Hai cụm cột có số ngày vượt trên số ngày theo dõi ghi thành phân số phía trên từng cột.",
  ],
};

export function rVisualizationLesson(key: string) {
  const entry = visualizationSessions[key];
  if (!entry) throw new Error(`Missing R visualization lesson: ${key}`);
  const { definition, method } = vizTopics[entry.topic];
  const example = vizExamples[entry.example];
  const [title, titleVi] = entry.title;
  const memo = key === "r-charts-decision-memo";
  const body = bilingual((lang) =>
    readingBody(
      {
        concept: `${entry.context[lang]}\n\n${definition[lang]}`,
        method: method[lang],
        worked: [
          vizData(example.file, lang),
          vizExample(entry.example),
          entry.interpretation[lang],
        ].join("\n\n"),
        visual:
          "figure" in example
            ? `![${figureText[example.figure]![lang]}](/course-materials/practice/r-finance/viz-${example.figure}.png)\n\n*${figureText[example.figure]![lang]}*`
            : undefined,
        variation: entry.variation[lang],
        practice: [
          memo
            ? bilingual((locale) =>
                [
                  vizData("returns", locale),
                  vizData("prices", locale),
                  locale
                    ? "Dùng lại công thức 100 × giá cuối / giá gốc cho chỉ số và ghép ngày trước khi tính tương quan. Đếm riêng ngày thiếu và dùng mẫu số là số ngày quan sát."
                    : "For the index use 100 × closing price / baseline price. Match dates before computing correlation. Count missing days separately and use the observed count for the loss frequency.",
                  entry.task[locale],
                ].join("\n\n"),
              )
            : entry.task,
          entry.solution,
        ],
      },
      lang,
    ),
  );
  return {
    title,
    titleVi,
    estimatedMinutes: entry.minutes,
    ...codingInstructions(body, entry.check),
  };
}
