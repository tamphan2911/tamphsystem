import type { Prisma } from "@prisma/client";
import { readingFigures } from "../packages/db/prisma/learning-content/reading-enrichment";
import { studyLabCatalog } from "../packages/db/prisma/learning-content/studios";
import {
  studioActivityPrompt,
  studioActivityTitle,
  type Studio,
} from "../packages/db/prisma/learning-content/studios/model";

const catalog = new Map(studyLabCatalog.map((studio) => [studio.id, studio]));
const priorDeflatorPrompts = [
  "In this separate example, change the GDP deflator, not the consumer price index, while nominal output stays fixed. Why does real output fall even though the amount recorded in money does not?",
  "Trong ví dụ riêng này, đổi chỉ số giảm phát GDP, không đổi chỉ số giá tiêu dùng, khi sản lượng danh nghĩa cố định. Vì sao sản lượng thực giảm dù số tiền ghi nhận không đổi?",
] as const;
const deflatorWording = [
  [
    [
      "This one-good economy makes 60 units at the highlighted quantity. The base price is 2 per unit. The lines show how any quantity would be valued at the base and current prices.",
      "This one-good economy makes 60 units. The base price is 2 per unit. The table values the same 60 units at the base and current prices.",
    ],
    [
      "Explain why the real-value line and its value at 60 stay put.",
      "Explain why real output stays at 120.",
    ],
  ],
  [
    [
      "Nền kinh tế một hàng hóa sản xuất 60 đơn vị tại lượng đánh dấu. Giá gốc bằng 2 mỗi đơn vị. Hai đường cho biết giá trị của từng lượng theo giá gốc và hiện hành.",
      "Nền kinh tế một hàng hóa sản xuất 60 đơn vị. Giá gốc bằng 2 mỗi đơn vị. Bảng định giá cùng 60 đơn vị theo giá gốc và giá hiện hành.",
    ],
    [
      "Giải thích vì sao đường giá trị thực và giá trị tại 60 không đổi.",
      "Giải thích vì sao sản lượng thực vẫn bằng 120.",
    ],
  ],
] as const;

function removeDuplicate(s: Studio, content: string, language: 0 | 1) {
  const marker = `::study-lab ${s.id}`;
  const uel = language
    ? "## Khám phá ví dụ có lời giải\n\nDự đoán chiều thay đổi giữa trường hợp chuẩn và trường hợp đổi một đầu vào. Giữ nguyên công thức và kiểm tra các giá trị trước khi làm bài thực hành tiếp theo."
    : "## Explore the worked example\n\nPredict the direction of change between the reference case and the one-input change. Keep the formula fixed and check the values before trying the next lab.";
  const older = language
    ? `## Khám phá trên biểu đồ\n\nVới tình huống “${s.examples[0][0][1]}”, xác định trước yếu tố quyết định kết quả. Sau đó chọn “${s.examples[1][0][1]}” và đối chiếu với dự đoán.`
    : `## Explore the figure\n\nFirst identify the factor that determines the result in “${s.examples[0][0][0]}”. Then select “${s.examples[1][0][0]}” and compare the outcome with your prediction.`;
  return content
    .replace(`\n\n${uel}\n\n${marker}`, "")
    .replace(`\n\n${older}\n\n${marker}`, "");
}

export function reviseLessonVisual(
  title: string | null,
  content: string | null,
  language: 0 | 1,
) {
  if (!content) return { title, content };
  const studio = catalog.get(
    /^::study-lab ([a-z0-9-]+)$/m.exec(content)?.[1] ?? "",
  );
  if (studio) {
    const legacy = studioActivityPrompt(studio, language, true);
    if (content.includes(legacy)) {
      if (title === studioActivityTitle(studio, language, true)) {
        title = studioActivityTitle(studio, language);
      }
      content = content.replace(legacy, studioActivityPrompt(studio, language));
    } else {
      content = removeDuplicate(studio, content, language);
    }
  }
  if (content.includes("::economics-lab deflator")) {
    content = content.replace(
      priorDeflatorPrompts[language],
      readingFigures["macro-measurement-prices"]![1][language],
    );
    for (const [from, to] of deflatorWording[language])
      content = content.replace(from, to);
  }
  return { title, content };
}

export async function provisionLessonVisuals(tx: Prisma.TransactionClient) {
  const marker = "purpose-built-lesson-visuals-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const criteria = ["::study-lab ", "::economics-lab deflator"];
  const lessons = await tx.session.findMany({
    where: {
      OR: criteria.flatMap((contains) => [
        { content: { contains } },
        { contentVi: { contains } },
      ]),
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
    },
  });
  if (!lessons.length) return;
  for (const lesson of lessons) {
    const en = reviseLessonVisual(lesson.title, lesson.content, 0);
    const vi = reviseLessonVisual(lesson.titleVi, lesson.contentVi, 1);
    if (
      en.title === lesson.title &&
      vi.title === lesson.titleVi &&
      en.content === lesson.content &&
      vi.content === lesson.contentVi
    )
      continue;
    await tx.session.updateMany({
      where: lesson,
      data: {
        title: en.title ?? lesson.title,
        titleVi: vi.title,
        content: en.content,
        contentVi: vi.content,
      },
    });
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
}
