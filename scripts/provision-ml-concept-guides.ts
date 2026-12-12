import { Prisma } from "@prisma/client";
import { guideMachineLearningConcept } from "../packages/db/prisma/learning-content/uel/ml-concept-guides";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "machine-learning-";
const stock: Readonly<Record<string, readonly [string, string, string]>> = {
  "neighbors-vote": [
    "76f942be40a58d51708af9e241b370e39e4336ab83ef0d96b1824e67566c1102",
    "c36f29c4d1296b8fe1708e5f79150c3b95ed0592d92b023425c53d4851941bc5",
    "18f3ffba66ac8ad3103a128f5095352144d8c449eff5b29cf5f215a93908f480",
  ],
  "svm-svm-evaluation": [
    "4cbf265a1bc8da29d4d1088cc8145d70807c2250fd8a1636036434de4692d9ed",
    "bd8e0f3f18aa828661a961e28c4bfdca9ed884ab8709f15913904c7bd4636cf1",
    "938422ef9990c6b7b0863b760dd17e4bd54ed705e05f4b168c5b34343f769650",
  ],
  "trees-tree-interpretation": [
    "5f5eeb988a2cd6e1d4e41326a6335acee8dcadee248a7ca976a27fd310891774",
    "884d8fe8893db38c012718a4da6104289882c534be23a27fbdfff1a722294b6a",
    "b712462a7fe1c531da73f29416bbd55dc622f14bcd27a1251fcc64fe00d80ccc",
  ],
};

const tracks = ["concept", "worked", "practice"] as const;

export async function provisionMlConceptGuides(tx: Prisma.TransactionClient) {
  const scope = {
    module: { course: { id: "machine-learning", isPublished: true } },
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: {
        in: Object.keys(stock).flatMap((stem) =>
          tracks.map((track) => `${prefix}${stem}-${track}`),
        ),
      },
    },
    select: {
      id: true,
      moduleId: true,
      type: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  let revised = 0;
  for (const [stem, fingerprints] of Object.entries(stock)) {
    const [concept, worked, practice] = tracks.map((track) =>
      byId.get(`${prefix}${stem}-${track}`),
    );
    if (
      !concept?.content ||
      !concept.contentVi ||
      !worked ||
      !practice ||
      concept.type !== "LESSON_TEXT" ||
      [worked, practice].some(
        (row) =>
          row.type !== "LESSON_WORKSHOP" || row.moduleId !== concept.moduleId,
      ) ||
      [concept, worked, practice].some(
        (row, i) => lessonContentFingerprint(row) !== fingerprints[i],
      )
    )
      continue;
    const content = guideMachineLearningConcept(concept.content, stem, 0);
    const contentVi = guideMachineLearningConcept(concept.contentVi, stem, 1);
    if (content === concept.content || contentVi === concept.contentVi)
      continue;
    const { completionCheck, ...row } = concept;
    const { count } = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: { content, contentVi },
    });
    revised += count;
  }
  return revised;
}
