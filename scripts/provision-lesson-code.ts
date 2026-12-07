import type { Prisma } from "@prisma/client";

const brokenCsv = 'source = StringIO("amount\n120\n-20\n")';
const fixedCsv = 'source = StringIO("amount\\n120\\n-20\\n")';

export function repairCsvExample(content: string | null) {
  if (!content?.includes(brokenCsv)) return content;
  return content.replace(
    /(^|\n)(\x60{3}python[ \t]*\n)([\s\S]*?)(\n\x60{3})(?=\n|$)/g,
    (fence: string) => fence.replace(brokenCsv, fixedCsv),
  );
}

export async function provisionLessonCodeCorrections(
  tx: Prisma.TransactionClient,
) {
  const sessions = await tx.session.findMany({
    where: {
      type: "LESSON_TEXT",
      module: { courseId: "introduction-to-python-in-finance" },
      OR: [
        { content: { contains: brokenCsv } },
        { contentVi: { contains: brokenCsv } },
      ],
    },
    select: { id: true, content: true, contentVi: true },
  });
  for (const lesson of sessions) {
    const content = repairCsvExample(lesson.content);
    const contentVi = repairCsvExample(lesson.contentVi);
    if (content === lesson.content && contentVi === lesson.contentVi) continue;
    await tx.session.updateMany({
      where: lesson,
      data: { content, contentVi },
    });
  }
}
