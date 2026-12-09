import { Prisma } from "@prisma/client";
import {
  macroVideoAlternative,
  macroVideoBody,
  type MacroMediaKey,
} from "../packages/db/prisma/learning-content/macroeconomics/media-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock = {
  "expenditure-watch-aSY8XPGChAU": [
    "446a3eeecae5c52b7623822ffd1c71d2185cfcbb029ae3676edcf1032a025d22",
    "54379fbe289eedf2717a88a631aae5494e47ebd582d2981bbc6817a0d72d80b4",
  ],
  "inflation-watch-H_LHFs_Htak": [
    "2739038f456bc47724f8f569b9fd5bc1051d5fa19a46246a34e4230cbccd2c89",
  ],
  "islm-watch-pzQnc_0eZA8": [
    "f1d0719d827aeeff8a034d5e4e8bcd3b0ba850c1a909d89f9f1d39a1b674956b",
  ],
  "measurement-watch-L42W602ok04": [
    "9de3c50459d9c2781349f9a48743cdf23be503fcf32fc27556ea6155ac83eb4b",
  ],
  "money-study-studios-v1-watch-q59tZKP0HME": [
    "371ba459abd662e4b44a9881ac8099ab4319bd4d112066ba93f9bc4367ac36ec",
  ],
  "money-watch-F7r7l1VG-Tw": [
    "fbdb0f6f0c1840a725ceffbac634e29e9e768dbb62bdb571a744d562a21cb7f1",
  ],
  "open-study-studios-v1-watch-GJjfCPGt7lg": [
    "045b36ba116d9162aaf625e07dee44e7d413718252da0b8b7661d00de59590ae",
  ],
};

export async function provisionMacroeconomicsMediaPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId }, type: "LESSON_VIDEO" } as const;
  const targets = new Map(
    Object.entries(stock).map(([suffix, hashes]) => [
      courseId + "-" + suffix,
      hashes,
    ]),
  );
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...targets.keys()] } },
    select: {
      id: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      content: true,
      contentVi: true,
      completionCheck: true,
      videoUrl: true,
      transcriptUrl: true,
      transcriptUrlVi: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = row.id.split("-watch-")[1] as MacroMediaKey;
    if (
      !row.content ||
      !row.contentVi ||
      row.estimatedMinutes === null ||
      row.transcriptUrl ||
      row.transcriptUrlVi ||
      completionCheck !== null ||
      row.videoUrl !== `https://www.youtube.com/watch?v=${key}` ||
      !targets
        .get(row.id)
        ?.includes(lessonContentFingerprint({ ...row, completionCheck }))
    )
      continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row, completionCheck: { equals: Prisma.AnyNull } },
      data: {
        ...macroVideoAlternative(key),
        content: macroVideoBody(key, row.content, 0),
        contentVi: macroVideoBody(key, row.contentVi, 1),
        estimatedMinutes: row.estimatedMinutes + 4,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Macroeconomics I: ${revised} video companions revised.`);
  return revised;
}
