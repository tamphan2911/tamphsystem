import { Prisma } from "@prisma/client";
import { earlyConceptNotebooks } from "../packages/db/prisma/learning-content/python-finance-lessons/early-concept-notebooks";
import { foundationsNotebooks } from "../packages/db/prisma/learning-content/python-finance-lessons/foundations-notebooks";
import { notebookReadingBody } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

export const foundationReadings = {
  ...foundationsNotebooks,
  ...earlyConceptNotebooks,
};
type ReadingKey = keyof typeof foundationReadings;

// Original content identifies these lessons even when a fresh seed generates new IDs.
const stock: Record<ReadingKey, string> = {
  "setup-unit-summary":
    "4af37c8836c62155e024255808a69b97d4b0685edd98fcb6bb9603b86a7aaa2d",
  "numbers-unit-summary":
    "236dba834b05992318146024e43cd8838b71d562aedca0f89d3d7a2d55eb9d29",
  "control-unit-summary":
    "3e5ec365969fe35db5a6f46fe985dc9d28fec646d5430d699ce5aef9ac9754da",
  "functions-unit-summary":
    "d9152b8e8683d93aa1d26d23e839f5a5a46c42d986bf8b6e76dc8e876fe7a51c",
  "strings-unit-summary":
    "30044cbc83855c3dd93d891f041b00655c8155e58391236000875ef8e3aa58e2",
  "lists-unit-summary":
    "6c6d59ee9cb70288c866bb9bfbe9de10f24817d40f25b033a96bcda6ced6af7a",
  "files-unit-summary":
    "d6dd8b095c73eaac51d86791ee1c5bd0672b65bbe8fabdbb8e8aca2b7521d8d7",
  "tkinter-unit-summary":
    "a5ec52b82d71a6c9c551d37354970f0d08a7738c86636812a76a612f9977251f",
  "control-boolean-tests":
    "2dd6da53c74b2dc8c8be1c901fd9a7b87c9107a64b578f659f03bf13bd134ee8",
  "control-tiered-rules":
    "89d5e0a50ae93159e1bc901b526a3c5fd914d4f0721b25e758074e5389a66968",
  "strings-string-positions":
    "486aa45e8e248505d45a4e07565910d20d6f6c440f40c89ba6454de7cc93f4a5",
  "strings-normalize-and-inspect":
    "f18b7fba641cd7c38cb5e11788883479e6ab90e49f1571fd91272a1cc88a96be",
  "strings-parse-and-format":
    "83085dbecebbeacd8927c96e507586254640354cdfc1016b09f876c37a709710",
};
const readingByFingerprint = new Map(
  (Object.keys(stock) as ReadingKey[]).map((key) => [stock[key], key]),
);

const orientations = [
  [
    "Getting started with Python exercise",
    "Bài kiểm tra: Làm quen với Python",
    "Follow the assignments in order. Note which values are reused and which ones the program actually prints.",
    "Đọc lần lượt các phép gán. Chú ý giá trị nào được dùng lại và giá trị nào thực sự được in ra.",
  ],
  [
    "Data types, operators, and input exercise",
    "Bài kiểm tra: Kiểu dữ liệu, toán tử và nhập liệu",
    "Record the type and unit of each value before evaluating an expression. Watch for conversions before or after an operator.",
    "Xác định kiểu và đơn vị của từng giá trị trước khi tính biểu thức. Chú ý việc đổi kiểu xảy ra trước hay sau phép toán.",
  ],
  [
    "Conditions and loops exercise",
    "Bài kiểm tra: Cấu trúc điều kiện và vòng lặp",
    "Trace the branch and the updated state on each pass. Pay particular attention to inputs exactly on the threshold.",
    "Ở mỗi lượt, xác định nhánh chạy và giá trị vừa được cập nhật. Đọc kỹ những trường hợp đầu vào đúng bằng ngưỡng.",
  ],
  [
    "Reusable functions exercise",
    "Bài kiểm tra: Hàm có thể tái sử dụng",
    "Write down the arguments for each call and track the value returned to the caller. Distinguish a returned value from printed output.",
    "Ghi lại các đối số của từng lần gọi và theo dõi giá trị trả về. Phân biệt kết quả hàm trả cho chỗ gọi với nội dung được in ra.",
  ],
  [
    "Strings and transaction labels exercise",
    "Bài kiểm tra: Chuỗi và nhãn giao dịch",
    "Keep track of field positions, leading zeros, and the difference between changing an identifier and formatting a display.",
    "Chú ý vị trí từng trường và các số 0 ở đầu. Phân biệt sửa mã định danh với định dạng nội dung để hiển thị.",
  ],
  [
    "Lists and cash-flow series exercise",
    "Bài kiểm tra: Danh sách và chuỗi dòng tiền",
    "Track the list after each operation. Two entries with equal amounts may be separate transactions.",
    "Theo dõi danh sách sau từng thao tác. Hai khoản bằng nhau vẫn có thể là hai giao dịch riêng.",
  ],
  [
    "Reading and writing files exercise",
    "Bài kiểm tra: Đọc và ghi tệp",
    "Track what is read, skipped, appended, or replaced. Use the rows shown in each question; you do not need to download a file for this quiz.",
    "Theo dõi dòng nào được đọc, bị bỏ qua, được nối thêm hoặc bị thay thế. Dùng các dòng cho trong câu hỏi; bài này không cần tải tệp.",
  ],
  [
    "Designing a Tkinter interface exercise",
    "Bài kiểm tra: Thiết kế giao diện Tkinter",
    "Follow each event in order. Separate interface setup from the callback that runs on a click.",
    "Theo dõi từng sự kiện theo thứ tự. Phân biệt phần tạo giao diện với hàm xử lý được gọi khi bấm nút.",
  ],
] as const;

export async function provisionBeginnerPythonFoundationsNotebooks(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: beginnerPythonCourseId },
    resourceUrl: null,
  };
  const lessonScope = { ...scope, type: "LESSON_TEXT" } as const;
  const rows = await tx.session.findMany({
    where: lessonScope,
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  const changed = { readings: 0, orientations: 0 };
  for (const row of rows) {
    const key = readingByFingerprint.get(lessonContentFingerprint(row));
    if (!key) continue;
    const { completionCheck, ...before } = row;
    const result = await tx.session.updateMany({
      where: {
        ...lessonScope,
        ...before,
        completionCheck: { equals: completionCheck ?? Prisma.AnyNull },
      },
      data: {
        content: notebookReadingBody(foundationReadings[key], key, 0),
        contentVi: notebookReadingBody(foundationReadings[key], key, 1),
      },
    });
    changed.readings += result.count;
  }
  for (const [title, titleVi, en, vi] of orientations) {
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        title,
        titleVi,
        type: "EXERCISE_QUIZ",
        assessmentKind: null,
        content: null,
        contentVi: null,
        learnExercise: { isNot: null },
      },
      data: {
        content:
          "## Timed practice\n\nPredict what the code does before you choose an answer. " +
          en,
        contentVi:
          "## Luyện tập có giới hạn thời gian\n\nDự đoán mã sẽ làm gì trước khi chọn đáp án. " +
          vi,
      },
    });
    changed.orientations += result.count;
  }
  return changed;
}
