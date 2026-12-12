import { crowdCourseId } from "./model";
import {
  readingOutcomesPrediction,
  thresholdSource,
} from "./outcomes-prediction";
import {
  predictionMarketSource,
  readingPlatformMechanisms,
} from "./platform-mechanisms";
import { platformCaseSources, readingPlatformCases } from "./platform-cases";

const link = (label: string, url: string) => `[${label}](${url})`;
const replacement = (before: string, after: string) => ({ before, after });

export const crowdReadingSources = [
  {
    moduleId: `${crowdCourseId}-platforms-and-matching`,
    lesson: readingPlatformMechanisms,
    changes: [
      "Prediction Markets (English)",
      "Prediction Markets (tiếng Anh)",
    ].map((label) =>
      replacement(
        link("Prediction Markets", predictionMarketSource),
        link(
          label,
          "https://www.aeaweb.org/articles?id=10.1257/0895330041371321",
        ),
      ),
    ),
  },
  {
    moduleId: `${crowdCourseId}-outcomes-and-network-evidence`,
    lesson: readingOutcomesPrediction,
    changes: [
      "Thresholds and the confusion matrix",
      "Ngưỡng và ma trận nhầm lẫn",
    ].map((label, lang) =>
      replacement(
        link(label, thresholdSource),
        link(
          `${label} (${lang ? "tiếng Anh" : "English"})`,
          `${thresholdSource}?hl=en`,
        ),
      ),
    ),
  },
  {
    moduleId: `${crowdCourseId}-platforms-and-matching`,
    lesson: readingPlatformCases,
    changes: [
      replacement(
        `${link("Source", platformCaseSources[0])} and ${link("Source", platformCaseSources[1])}: Locate the reward campaign's funding rule in the first document and the partner net-billing explanation in the second.`,
        `${link("Kickstarter: All-or-nothing funding", platformCaseSources[0])}: Identify when a pledge is collected. ${link("Kiva: Repayment reporting", "https://partners-docs.kiva.org/docs/overview/report_payments/")}: Read Process and the first paragraph of Additional information. Identify what the partner checks before finalizing the report and which ID connects a repayment record to a loan. Reporting actual repayments is a separate task from transferring the net cash illustrated below with hypothetical numbers.`,
      ),
      replacement(
        `${link("Source", platformCaseSources[0])} và ${link("Source", platformCaseSources[1])}: Tìm quy tắc huy động cho phần thưởng trong tài liệu thứ nhất và phần bù trừ của đối tác trong tài liệu thứ hai (tiếng Anh).`,
        `${link("Kickstarter: Quy tắc chỉ thu tiền khi đạt mục tiêu (tiếng Anh)", platformCaseSources[0])}: Xác định khi nào nền tảng thu tiền đã cam kết. ${link("Kiva: Báo cáo trả nợ (tiếng Anh)", "https://partners-docs.kiva.org/docs/overview/report_payments/")}: Đọc mục Process và đoạn đầu mục Additional information. Xác định đối tác làm gì trước khi chốt báo cáo và dùng mã nào để nối giao dịch với khoản vay. Báo cáo số thực thu khác với việc chuyển tiền ròng, sẽ được minh họa bên dưới bằng số liệu giả định.`,
      ),
    ],
  },
] as const;

export function applyCrowdReadingSource(
  source: (typeof crowdReadingSources)[number],
  lang: 0 | 1,
  body: string,
) {
  const { before, after } = source.changes[lang]!;
  if (!body.includes(before))
    throw new Error(`Missing stock reading: ${source.lesson.key}`);
  return body.replace(before, after);
}
