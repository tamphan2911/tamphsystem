import { Prisma } from "@prisma/client";
import {
  guidedReadingBody,
  guidedReadings,
  type GuidedTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/guided-audit";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const stock: Record<GuidedTopic, string> = {
  "setup-guided-trace":
    "cc7dd8377a506b029d6254002886930aa631ad35dbc2038ccd63e373c517854d",
  "numbers-guided-trace":
    "e0ee52ab08492bde323183cba651c2e34a1dfc594043c0636d0f414c5e665758",
  "control-guided-trace":
    "bac811e8dbc6356ca0012846749af3f895dd51b33830d684b1eaa6b38e50bf22",
  "functions-guided-trace":
    "a751c12f9ad83c2d414a6cd12e5ca0cd4b84c111040e4166a6973788d221108d",
  "strings-guided-trace":
    "a065618892cc4f4511b4aa186736b0c75ecc3cbf01c0326ece3beda2fb310462",
  "lists-guided-trace":
    "b772fb3fed236cfb14b3efe62dc6abc4023e2dda1a58cdc3147fc5399f474085",
  "tkinter-guided-trace":
    "d703a680748229fbae7e1b5a7cb4c50eeaa4d089ceeb0666c71911ea24b9239c",
};

const explanations: Record<GuidedTopic, readonly [string, string]> = {
  "setup-guided-trace": [
    "First add 22 to 160 to get 182. Then subtract the positive withdrawal of 10. The print shows 172; it does not change the stored opening balance.",
    "Cộng 22 vào 160 được 182. Sau đó trừ khoản rút 10 đồng. Lệnh in hiện 172 và không thay đổi số dư đầu đã lưu.",
  ],
  "numbers-guided-trace": [
    "The trade is worth 4 × 97 = 388 cents. The fee is 1,164 divided by 100 rounded down, so the program prints 11. Rounding each share separately would give 8 cents.",
    "Giá trị giao dịch là 4 × 97 = 388 xu. Phí bằng 1.164 chia 100 rồi làm tròn xuống, nên chương trình in 11. Nếu làm tròn phí riêng trên từng cổ phiếu, tổng phí chỉ còn 8 xu.",
  ],
  "control-guided-trace": [
    "The request for 24 passes both comparisons, leaving 66 − 24 = 42. The variable next_request is never used, so it does not cause a second withdrawal.",
    "Khoản 24 đồng thỏa cả hai điều kiện, nên số dư còn 66 − 24 = 42. Chương trình không dùng biến next_request, vì vậy không có lần trừ thứ hai.",
  ],
  "functions-guided-trace": [
    "The caller passes 49 and a cap of 4. The fee before applying the cap is 49 // 10 = 4, so the function returns 4. The second amount is never passed into a call.",
    "Lần gọi truyền số tiền 49 đồng và mức phí tối đa 4 đồng. Phí trước khi áp mức tối đa là 49 // 10 = 4, nên hàm trả về 4. Số tiền thứ hai không được truyền vào hàm.",
  ],
  "strings-guided-trace": [
    "This check calculates a customer's total charge, not the amount credited in the example. It converts just the amount and fee, then adds 88 and 7 to get 95. The ID stays as text and is not printed.",
    "Câu này tính tổng số tiền khách phải trả, không tính số tiền thực nhận như ví dụ. Chương trình chỉ đổi số tiền và phí sang số nguyên, rồi cộng 88 và 7 được 95. Mã vẫn là chuỗi và không được in.",
  ],
  "lists-guided-trace": [
    "The list contains +11 and −14. Adding both signed values brings 36 to 47 and then 33. The single print is outside the loop, so only the last balance is printed.",
    "Danh sách có hai khoản +11 và −14. Cộng theo đúng dấu làm số dư từ 36 lên 47 rồi xuống 33. Lệnh in nằm ngoài vòng lặp nên chỉ hiện số dư cuối.",
  ],
  "tkinter-guided-trace": [
    "Three deposits of 12 add 36 to 116, so the function returns 152. This is a test of the calculation, not a test of a button or an interest model.",
    "Nộp 12 đồng mỗi kỳ trong ba kỳ thì tăng 36 đồng. Cộng với 116 được 152. Bài kiểm tra này chỉ kiểm tra phép tính, không kiểm tra nút bấm hay mô hình có lãi.",
  ],
};

export async function provisionBeginnerPythonGuided(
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
  let adjusted = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as GuidedTopic;
    if (lessonContentFingerprint(row) !== stock[key]) continue;
    const { completionCheck, ...before } = row;
    if (
      !completionCheck ||
      typeof completionCheck !== "object" ||
      Array.isArray(completionCheck)
    )
      continue;

    const [title, titleVi] = guidedReadings[key].title;
    const [explanation, explanationVi] = explanations[key];
    const changed = await tx.session.updateMany({
      where: {
        ...scope,
        ...before,
        completionCheck: { equals: completionCheck as Prisma.InputJsonObject },
      },
      data: {
        title,
        titleVi,
        content: guidedReadingBody(key, 0),
        contentVi: guidedReadingBody(key, 1),
        completionCheck: {
          ...completionCheck,
          explanation,
          explanationVi,
        } as Prisma.InputJsonObject,
      },
    });
    adjusted += changed.count;
  }
  return adjusted;
}
