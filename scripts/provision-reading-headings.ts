import type { Prisma } from "@prisma/client";
import { readingProseLines } from "../packages/db/prisma/learning-content/reading-depth";
import {
  multiplierComparison,
  multiplierSetup,
} from "../packages/db/prisma/learning-content/reading-variation-labels";
import type { Locale } from "../packages/db/prisma/learning-content/reading-structure";
import {
  lessonVariationHeading,
  type ReadingRow,
} from "../packages/db/prisma/learning-content/structured-readings";
import { readingSelect } from "./provision-structured-readings";

const legacy = [
  ["## What changes?", "## Điều gì thay đổi?"],
  ["## What is changing?", "## Đại lượng nào thay đổi?"],
  [
    "## What changes if households save more?",
    "## Nếu hộ gia đình tiết kiệm nhiều hơn thì sao?",
  ],
] as const;
const sampleId = "macroeconomics-1-expenditure-multiplier";

export function renameReadingSectionHeadings(lesson: ReadingRow, lang: Locale) {
  const body = lang ? lesson.contentVi : lesson.content;
  if (!body) return body;
  const names = new Map<string, string>([
    [legacy[0][lang], lessonVariationHeading(lesson)[lang]],
  ]);
  if (lesson.id === sampleId) {
    names.set(legacy[1][lang], multiplierSetup[lang]);
    names.set(legacy[2][lang], multiplierComparison[lang]);
  }
  const prose = readingProseLines(body);
  return body
    .split("\n")
    .map((line, i) => {
      const heading = prose[i]?.trimEnd();
      const label = heading ? names.get(heading) : undefined;
      return label ? "## " + label + line.slice(heading!.length) : line;
    })
    .join("\n");
}

export async function provisionReadingHeadings(tx: Prisma.TransactionClient) {
  const rows = await tx.session.findMany({
    where: {
      type: "LESSON_TEXT",
      OR: [
        { content: { contains: legacy[0][0] } },
        { contentVi: { contains: legacy[0][1] } },
        { id: sampleId },
      ],
    },
    select: readingSelect,
  });
  let renamed = 0;
  for (const row of rows) {
    const content = renameReadingSectionHeadings(row, 0);
    const contentVi = renameReadingSectionHeadings(row, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: {
        id: row.id,
        type: "LESSON_TEXT",
        content: row.content,
        contentVi: row.contentVi,
      },
      data: { content, contentVi },
    });
    renamed += result.count;
  }
  if (renamed) console.info(`Reading headings: ${renamed} readings renamed.`);
  return renamed;
}
