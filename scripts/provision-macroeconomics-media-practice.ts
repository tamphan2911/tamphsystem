import { Prisma } from "@prisma/client";
import {
  addMacroVideoNotes,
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

const priorCompanions: Record<keyof typeof stock, string> = {
  "expenditure-watch-aSY8XPGChAU":
    "1bf34117fe0af9fdf13bfd5d2fa282f4605cbb50b2a98443473d80c5e35c68af",
  "inflation-watch-H_LHFs_Htak":
    "3ee040e9f2ba4c89d45b3c9a243720bd5485450d3b9942498ea923f2d5e23d24",
  "islm-watch-pzQnc_0eZA8":
    "71b59f9301783b270da4373119dc3f487f53fff50292eec90aed383bbfa75af5",
  "measurement-watch-L42W602ok04":
    "0f79ee614d91348017b60b0806b3b402cf4fcfdd922c18a8135525e27fe1da6e",
  "money-study-studios-v1-watch-q59tZKP0HME":
    "4aa104cbcb41a79c468cc7886c686f7ac4617047d38d487a65fd48ac49ed4dc9",
  "money-watch-F7r7l1VG-Tw":
    "c1a1ac83826034690cd21f0148d745dbc3ff27b19970dcc25c22607d71a76fd5",
  "open-study-studios-v1-watch-GJjfCPGt7lg":
    "199d370f7f12564a5230a96d91086ece413d7f0342b4ad7a00b64f0f1dfc8a07",
};

export async function provisionMacroeconomicsMediaPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId },
    type: "LESSON_VIDEO",
    resourceUrl: null,
    transcriptUrlVi: null,
    completionTests: { equals: Prisma.AnyNull },
    expectedOutput: null,
  } as const;
  const targets = new Map(
    (Object.keys(stock) as (keyof typeof stock)[]).map((suffix) => [
      courseId + "-" + suffix,
      { original: stock[suffix], prior: priorCompanions[suffix] },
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
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = row.id.split("-watch-")[1] as MacroMediaKey;
    const target = targets.get(row.id);
    if (
      !row.content ||
      !row.contentVi ||
      row.estimatedMinutes === null ||
      row.videoUrl !== `https://www.youtube.com/watch?v=${key}` ||
      !target
    )
      continue;
    const fingerprint = lessonContentFingerprint({ ...row, completionCheck });
    const updated = macroVideoAlternative(key);
    const hadCompanion =
      fingerprint === target.prior &&
      row.transcriptUrl ===
        (completionCheck === null ? null : updated.transcriptUrl);
    const isOriginal =
      completionCheck === null &&
      row.transcriptUrl === null &&
      target.original.includes(fingerprint);
    if (!hadCompanion && !isOriginal) continue;
    const build = hadCompanion ? addMacroVideoNotes : macroVideoBody;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: { equals: completionCheck ?? Prisma.AnyNull },
      },
      data: {
        ...updated,
        content: build(key, row.content, 0),
        contentVi: build(key, row.contentVi, 1),
        estimatedMinutes: row.estimatedMinutes + (hadCompanion ? 0 : 4),
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Macroeconomics I: ${revised} video companions revised.`);
  return revised;
}
