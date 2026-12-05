import type { Prisma } from "@prisma/client";
import { PASS_SCORE } from "../apps/web/sites/learn/lib/exerciseRules";
import { pythonFinance } from "../packages/db/prisma/learning-content/python-finance";

const checks = [
  [
    "setup-first-program",
    "Does assigning a value to a variable display that value in the console?",
    "Việc gán giá trị cho một biến có tự hiển thị giá trị đó trong bảng điều khiển không?",
    false,
  ],
  [
    "numbers-type-choices",
    "Should a transaction ID with leading zeros be kept as a string?",
    "Có nên giữ mã giao dịch có số 0 ở đầu dưới dạng chuỗi không?",
    true,
  ],
  [
    "control-if-else",
    "With the example balance of 150, does a request for exactly 150 pass the condition?",
    "Với số dư 150 trong ví dụ, yêu cầu rút đúng 150 có thỏa điều kiện không?",
    true,
  ],
  [
    "functions-define-and-call",
    "Does printing a result from inside a function return that result to the caller?",
    "In kết quả bên trong hàm có trả kết quả đó về nơi gọi hàm không?",
    false,
  ],
  [
    "strings-string-positions",
    "Is the element at the ending index included in a Python slice?",
    "Phép cắt chuỗi trong Python có lấy ký tự ở chỉ số kết thúc không?",
    false,
  ],
  [
    "lists-slicing-and-sorting",
    "Does sorted() leave the order of the original list unchanged?",
    "Hàm sorted() có giữ nguyên thứ tự của danh sách ban đầu không?",
    true,
  ],
  [
    "files-sample-ledger",
    "Does a negative amount in the sample ledger represent a cash outflow?",
    "Số tiền âm trong sổ giao dịch mẫu có biểu thị dòng tiền ra không?",
    true,
  ],
  [
    "tkinter-desktop-and-events",
    "Is a button callback invoked when the user clicks the button?",
    "Hàm xử lý của nút có được gọi khi người dùng nhấp vào nút không?",
    true,
  ],
  [
    "control-conditional-walkthrough",
    "Does an else branch run when its if condition is true?",
    "Nhánh else có chạy khi điều kiện if tương ứng đúng không?",
    false,
    "conditionals",
  ],
  [
    "control-loop-walkthrough",
    "Does a for loop run its body when the list it iterates over is empty?",
    "Vòng lặp for có chạy phần thân khi danh sách được duyệt rỗng không?",
    false,
    "for_loops",
  ],
  [
    "files-csv-walkthrough",
    "Can a quoted CSV field contain a comma without splitting into two fields?",
    "Một trường CSV được đặt trong dấu ngoặc kép có thể chứa dấu phẩy mà không bị tách thành hai trường không?",
    true,
    "reading_and_writing_csvs",
  ],
] as const;

export async function provisionLearningCompletion(
  tx: Prisma.TransactionClient,
) {
  const key = "learning-session-completion-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;

  await tx.$executeRaw`
    INSERT INTO "LearnSessionProgress" ("userId", "sessionId", "startedAt")
    SELECT a."userId", e."sessionId", MIN(a."startedAt")
    FROM "LearnExerciseAttempt" a
    JOIN "LearnExercise" e ON e.id = a."exerciseId"
    GROUP BY a."userId", e."sessionId"
    ON CONFLICT ("userId", "sessionId") DO NOTHING
  `;
  await tx.$executeRaw`
    UPDATE "SessionCompletion" AS completion
    SET method = 'TIMED_EXERCISE'::"LearnCompletionMethod"
    FROM "LearnExercise" AS e
    WHERE completion.method = 'LEGACY'
      AND completion."sessionId" = e."sessionId"
      AND EXISTS (
        SELECT 1 FROM "LearnExerciseAttempt" AS a
        WHERE a."exerciseId" = e.id AND a."userId" = completion."userId"
          AND a."submittedAt" = completion."completedAt" AND a.score >= ${PASS_SCORE}
      )
  `;

  if (
    !(await tx.course.findUnique({
      where: { id: pythonFinance.id },
      select: { id: true },
    }))
  )
    return;
  for (const [key, prompt, promptVi, correct, transcript] of checks) {
    const id = `python-finance-${key}`;
    const session = await tx.session.findUnique({
      where: { id },
      select: {
        completionCheck: true,
        transcriptUrl: true,
        transcriptUrlVi: true,
        type: true,
      },
    });
    if (
      !session ||
      !["LESSON_TEXT", "LESSON_DOCUMENT", "LESSON_VIDEO"].includes(session.type)
    )
      continue;
    const completionCheck = !session.completionCheck
      ? {
          prompt,
          promptVi,
          options: ["Yes", "No"],
          optionsVi: ["Có", "Không"],
          correct: correct ? 0 : 1,
        }
      : undefined;
    const transcriptUrl =
      transcript &&
      session.type === "LESSON_VIDEO" &&
      !session.transcriptUrl &&
      !session.transcriptUrlVi
        ? `https://cdn.cs50.net/python/2024/x/shorts/${transcript}/lang/en/${transcript}.txt`
        : undefined;
    if (completionCheck || transcriptUrl) {
      await tx.session.update({
        where: { id },
        data: { completionCheck, transcriptUrl },
      });
    }
  }
  await tx.learnProvisioning.create({ data: { key } });
}
