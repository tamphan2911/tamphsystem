import { Prisma } from "@prisma/client";
import {
  addMicroReadingPractice,
  microShortReadingPractice,
} from "../packages/db/prisma/learning-content/microeconomics/short-reading-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "microeconomics";
const stock: Readonly<Record<string, string>> = {
  "foundations-margin":
    "b32ff69a010f83f536e732076eaffa78ff40249f0e0d32931db82fb43076ac85",
  "markets-surplus":
    "f570c88aeed70eaabfe577b2826fef597f57e3600ef477aab7645d568eb8c314",
  "competition-textbook-competition-output-and-shutdown-v1":
    "a467435eb35c78d61825dc043e09a75ff31aa091d37b5fbf40f5c4512d7fc70f",
  "review-external-cost":
    "6274d6e3036cf64b6be25a3b5e535c12b9e260b8850982dad70ca615659f5778",
  "consumer-preferences":
    "7ca2dd400885f51512b8817ec564a22e9d9d4ea2d22da13541eeaf13e37ce32c",
  "foundations-ppf":
    "80e4fcedcb482b3eea29bf54caf90e54d59590846cc3230f448af0f1fed04174",
  "markets-market-boundary":
    "b57770cebd243f15fdb31730cc002a434c4e465371880ad8335af833ba312e75",
  "markets-price-elasticity":
    "9edb846563cdf09fb1e7e3589f4ff17ec65affb44516cfa1e2a5c2608474c2b7",
};

export async function provisionMicroShortReadingPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => `${courseId}-${key}`) },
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
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = row.id.slice(courseId.length + 1);
    const exercise = microShortReadingPractice[key];
    if (
      !exercise ||
      row.type !==
        (key === "review-external-cost" ? "LESSON_WORKSHOP" : "LESSON_TEXT") ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
    )
      continue;
    const content = addMicroReadingPractice(row.content, exercise, 0);
    const contentVi = addMicroReadingPractice(row.contentVi, exercise, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: { content, contentVi },
    });
    revised += result.count;
  }
  return revised;
}
