import { independentPractice } from "../reading-structure";
import type { Text } from "./types";

const files = "/course-materials/practice/data-mining/text-phrases";
export const textPracticeTask: Text = [
  "Use the practice notebook. Add a fourth note, 'not refund refund'. First predict its counts for the token 'refund' and the phrase 'not refund'. Write code to find both counts by name, not by column position. Add assertions; then explain why counting the two occurrences of 'refund' does not mean there are two instances of the phrase.",
  "Mở notebook thực hành và thêm ghi chú thứ tư: 'not refund refund'. Trước hết, dự đoán số lần xuất hiện của từ 'refund' và cụm 'not refund'. Viết mã tìm hai số đếm theo tên đặc trưng, không dựa vào vị trí cột. Thêm lệnh kiểm tra bằng assert rồi giải thích vì sao từ 'refund' xuất hiện hai lần nhưng cụm 'not refund' không nhất thiết xuất hiện hai lần.",
];
export const textPracticeAnswer: Text = [
  "The fourth note contains 'refund' twice but 'not refund' once. Its other adjacent pair is 'refund refund'. Find each feature's column using the fitted vectorizer's vocabulary. Keep the two vectorizers separate because they index different features.",
  "Ghi chú thứ tư có hai từ 'refund' nhưng chỉ có một cụm 'not refund'. Cặp từ liền nhau còn lại là 'refund refund'. Tra vị trí cột theo từ điển của bộ mã hóa. Dùng hai bộ mã hóa riêng vì chúng lập chỉ mục cho hai nhóm đặc trưng khác nhau.",
];

export function textPracticeBody(body: string, lang: 0 | 1) {
  const locale = lang ? "vi" : "en";
  const oldSetup = lang
    ? "Tạo notebook Python, dán mã vào một ô rồi chạy. Cuối cùng, khởi động lại kernel và chạy lại mọi ô để kiểm tra. Dữ liệu mô phỏng đã nằm trong mã; không cần tải thêm."
    : "Create a Python notebook, paste the example into a code cell, then run it. Restart the kernel and run all cells to check your result. The synthetic data is included in the code; there is nothing else to download.";
  const newSetup = lang
    ? "Bạn có thể đọc đoạn mã bên dưới hoặc mở notebook để chạy từng ô. Dữ liệu mô phỏng đã có trong notebook; không cần tệp dữ liệu riêng."
    : "Read the code below or open the notebook and run its cells. The notebook includes the synthetic data; no separate dataset is needed.";
  const oldHeading = lang
    ? "\n\n## Kiểm tra kết quả\n\n"
    : "\n\n## Expected result\n\n";
  const index = body.indexOf(oldHeading);
  if (index < 0)
    throw new Error("Missing worked result in the stock text lesson");
  const worked = body.slice(0, index).replace(oldSetup, newSetup);
  const result = body.slice(index + oldHeading.length);
  const link = lang
    ? "Tải notebook thực hành"
    : "Download the practice notebook";
  const solution = lang
    ? "Tải notebook lời giải"
    : "Download the solution notebook";
  const solutionLink = `[${solution}](${files}-solution-${locale}.ipynb)`;
  const answers: Text = [
    [result, textPracticeAnswer[0], solutionLink].join("\n\n"),
    [result, textPracticeAnswer[1], solutionLink].join("\n\n"),
  ];
  return (
    worked +
    `\n\n[${link}](${files}-${locale}.ipynb)\n\n` +
    independentPractice([textPracticeTask, answers], lang)
  );
}
