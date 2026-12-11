import type { Prisma } from "@prisma/client";
import { boundaryBasicsReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/boundary-audit-basics";
import { boundaryDataReadings } from "../packages/db/prisma/learning-content/python-finance-lessons/boundary-audit-data";
import { notebookReadingBody } from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-reading";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

export const boundaryReadings = {
  ...boundaryBasicsReadings,
  ...boundaryDataReadings,
};
export type BoundaryTopic = keyof typeof boundaryReadings;

const prefix = "python-finance-";
const stock: Record<BoundaryTopic, string> = {
  "setup-boundary-review":
    "d451d17b52c48cb9de67e893bf08f00edf0a2736240cefe587f3f858fad39a94",
  "numbers-boundary-review":
    "0168cfcbeb436a87396665b7462bf5b29346850715b2d60bd9ef894d0636496a",
  "control-boundary-review":
    "d3c196dec2b9a1bf22aeed7558894585ad65a6a5a918613579f44f9c40b172f8",
  "functions-boundary-review":
    "9dcfdf544a584b8721480619d6c3d0ad1d1564d0932d757d6ce023e28c904e18",
  "strings-boundary-review":
    "fef1b7113dae6584e375c359665b25bd11d46a87eb7112901a0dc2f504dfeabd",
  "lists-boundary-review":
    "c7f98c803a5563b97d3f500610aee2232150c756c92766d02acda0374b083582",
  "files-boundary-review":
    "2df37bfb19994a84f1ce28847405521a90d7222fef94ba49954a9b1a1f914876",
  "tkinter-boundary-review":
    "424b3e4bb9b6ce5c78bb508dc74363af43723c04f2820723fa2cdac3a508329d",
};

const explanations: Record<BoundaryTopic, readonly [string, string]> = {
  "setup-boundary-review": [
    "The balance before the fee is 170 + 24 - 12 = 182. A positive withdrawal triggers the fee of 3, so the program prints 179.",
    "Số dư trước khi trừ phí là 170 + 24 - 12 = 182 đồng. Vì có rút tiền nên trừ thêm 3 đồng phí; chương trình in 179.",
  ],
  "numbers-boundary-review": [
    "The gross amount is 666 cents. The commission is 33 after floor division. The order is filled, so add the 5-cent charge: 666 + 33 + 5 = 704.",
    "Giá trị giao dịch là 666 xu. Phí theo tỷ lệ sau khi làm tròn xuống là 33 xu. Vì lệnh đã khớp nên cộng thêm phí cố định: 666 + 33 + 5 = 704.",
  ],
  "control-boundary-review": [
    "The first request matches the full balance and passes <=, leaving zero. The second request for 17 is then compared with zero and rejected.",
    "Đề nghị đầu đúng bằng số dư và thỏa dấu <=, nên số dư về 0. Khoản 17 đồng sau đó được so với số dư 0 và bị từ chối.",
  ],
  "functions-boundary-review": [
    "The two calls return min(6, 6) and min(3, 6). Each cap applies separately, so their sum is 9, not a total capped at 6.",
    "Hai lần gọi trả về min(6, 6) và min(3, 6). Mức tối đa áp riêng từng lần, nên tổng phí là 9 đồng, không phải 6 đồng.",
  ],
  "strings-boundary-review": [
    "04d gives a minimum width; the five digits of 10015 remain. That ID does not start with zero, so subtract both the 9-cent fee and the 2-cent extra charge: 104 - 9 - 2 = 93.",
    "04d chỉ quy định độ rộng tối thiểu, nên 10015 vẫn đủ năm chữ số. Mã không bắt đầu bằng 0, vì vậy trừ cả phí 9 xu và phí thêm 2 xu: 104 - 9 - 2 = 93.",
  ],
  "lists-boundary-review": [
    "The path is [42, 26, 39]. min selects 26, which occurs after the withdrawal, not after the last transaction.",
    "Dãy số dư là [42, 26, 39]. Giá trị nhỏ nhất 26 xuất hiện sau khoản rút, không phải sau giao dịch cuối.",
  ],
  "files-boundary-review": [
    "The first TX-005 amount is not an integer, so the code rejects it without reserving the ID. The later correction for 1,200 cents is the first valid TX-005 and is posted.",
    "Dòng TX-005 đầu có số tiền không hợp lệ, nên bị loại và mã chưa được ghi sổ. Dòng sửa thành 1.200 xu là dòng TX-005 hợp lệ đầu tiên, nên được ghi.",
  ],
  "tkinter-boundary-review": [
    "The balances after the five periods are 147, 162, 177, 192, and 208. In the last period the deposit brings 192 to 206, then 206 // 100 adds 2.",
    "Số dư sau năm kỳ lần lượt là 147, 162, 177, 192 và 208. Ở kỳ cuối, nộp thêm 14 vào 192 được 206, rồi cộng 206 // 100 = 2 đơn vị lãi.",
  ],
};

export async function provisionBeginnerPythonBoundaries(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_TEXT",
    module: { courseId: beginnerPythonCourseId },
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => prefix + key) },
    },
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
  let updated = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as BoundaryTopic;
    if (lessonContentFingerprint(row) !== stock[key]) continue;
    const { completionCheck, ...previous } = row;
    if (
      !completionCheck ||
      typeof completionCheck !== "object" ||
      Array.isArray(completionCheck)
    )
      continue;
    const topic = boundaryReadings[key];
    const [title, titleVi] = topic.title;
    const [explanation, explanationVi] = explanations[key];
    const saved = await tx.session.updateMany({
      where: {
        ...scope,
        ...previous,
        completionCheck: { equals: completionCheck as Prisma.InputJsonObject },
      },
      data: {
        title,
        titleVi,
        content: notebookReadingBody(topic, key, 0),
        contentVi: notebookReadingBody(topic, key, 1),
        completionCheck: {
          ...completionCheck,
          explanation,
          explanationVi,
        } as Prisma.InputJsonObject,
      },
    });
    updated += saved.count;
  }
  return updated;
}
