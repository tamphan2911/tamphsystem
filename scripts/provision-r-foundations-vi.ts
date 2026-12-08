import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import {
  rFoundationsReview,
  rFoundationsReviewTitleVi,
} from "../packages/db/prisma/learning-content/uel/r-foundations-section";

const courseId = "financial-software-r";
const moduleId = `${courseId}-r-basics`;
const reviewId = `${moduleId}-section-review-v1`;
const revision = "r-foundations-vi-v3";

// Compare against the shipped text so a redeploy preserves instructor edits.
const previousVi: Record<string, string> = {
  "r-basics-brief":
    "7d08644264b2bb06720945027ed1c802b493f8fa4afa37b1ba870d9aa0e5da85",
  "objects-concept":
    "3d987c53be6c003d97e9671f8dd84fff0300262abfec92ed2eababb4903714b2",
  "objects-worked":
    "ffaf12bad70ff7fbbf07ec68718e8efa0c69acba2290e279b75034c17dabd45b",
  "objects-practice":
    "ec9c12c7cc52996e3b419c7600bf9ffcf6b0f1a1fb5dc4f57d9437029de5ada6",
  "uel-finance-r-r-basics-reading":
    "33b4fa7bcc7b3101d62ec9d4aa6aab0b9fb3efbcbadad4a7a72ce9d302b2df06",
  "uel-finance-r-r-basics-lab":
    "80047e49e385f83940b0808a34712471121461167b87528d0b4582fae4fed4d4",
  "import-concept":
    "2c02298af5399fe81532288fc46f167643f4eb1b45c92560cb9976feceb74987",
  "import-worked":
    "3b14da19a2dba09539f7cf38cc764c73674c57d674ed7898529e964bee260471",
  "import-practice":
    "33fd72c47350aaad549bfa60a3a694bb594bf7665103dee3ddb023fcd74392c0",
  "probability-concept":
    "4e27d1ab4b12feed1f1046d1af08d76aa440326adf0c2129a84e99e145d3814e",
  "probability-worked":
    "c8af2e06122fb31eb7b81f0d93651ac1ba3052e0a13a56bbce559909af45df88",
  "probability-practice":
    "0fb3d5f8c3d345b61879b1b56172b97c1bdb7fa3986df3c7bd484e0a8a340fe0",
  "uel-finance-r-r-basics-practice":
    "6c119a505be29a01e6d27311b42b1eaeabcd6125d4b57b8968d2144d38cf6f30",
  "r-basics-r-trace":
    "94c64c3992602ed50ce39c41c3468bf3f75f7cb26b00f7059458dc3fed29aa8d",
  "r-basics-r-code":
    "5bcffb6241f181fdec0ccc397957d6c275fe084606ea76d47c886ef5765750db",
  "first-plots-concept":
    "ce7f5d2dab14867d971df0eeafbe32ba924587829cca84ad36a0213b5f2bd171",
  "first-plots-worked":
    "f86e77e44f25c341c491baf8d697a0ca9106744a44c6bce8eb8fcc9147f856ba",
  "first-plots-practice":
    "6eda0f506f5f3ba65d91d24935face376b4a2d1f817ed4d87a16052a7ab189f9",
  "r-basics-decision-memo":
    "bc3b711cd6a1601d0d2c4da6e915ae58a5d1574930a8bc851260e9d23b7aadb6",
};
const previousIntroEn =
  "86849a525bb7bb5f41e62a8fd29c6552f9e04553ae1aa04511f460a7c6798f75";
const previousReviewVi =
  "0608dec4573f22b44b6c46dd1007347e3739f4e69eb68597e87c9e2ed3748ef6";

function fingerprint(...fields: (string | null)[]) {
  return createHash("sha256").update(JSON.stringify(fields)).digest("hex");
}

export async function provisionRFoundationsVi(tx: Prisma.TransactionClient) {
  if (await tx.learnProvisioning.findUnique({ where: { key: revision } }))
    return;
  const rows = await tx.session.findMany({
    where: { moduleId },
    select: { id: true, titleVi: true, content: true, contentVi: true },
  });
  if (!rows.length) return;
  const current = new Map(rows.map((row) => [row.id, row]));
  const { modules } = buildUelCourse(courseId, financeRModules);
  const foundations = modules[0]!;
  for (const lesson of foundations.sessions) {
    const row = current.get(`${moduleId}-${lesson.key}`);
    if (!row) continue;
    const viMatches =
      fingerprint(row.titleVi, row.contentVi) === previousVi[lesson.key];
    const replaceIntroEn =
      lesson.type === "LESSON_INTRODUCTION" &&
      fingerprint(row.content) === previousIntroEn;
    if (viMatches)
      await tx.session.updateMany({
        where: { id: row.id, titleVi: row.titleVi, contentVi: row.contentVi },
        data: { titleVi: lesson.titleVi, contentVi: lesson.contentVi },
      });
    if (replaceIntroEn)
      await tx.session.updateMany({
        where: { id: row.id, content: row.content },
        data: { content: lesson.content },
      });
  }

  const review = current.get(reviewId);
  const originalReview = assessmentContent([foundations], "SECTION_REVIEW");
  if (
    review &&
    (fingerprint(review.titleVi, review.contentVi) === previousReviewVi ||
      (review.titleVi ===
        assessmentTitle("SECTION_REVIEW", foundations).titleVi &&
        review.contentVi === originalReview.contentVi))
  )
    await tx.session.updateMany({
      where: {
        id: reviewId,
        titleVi: review.titleVi,
        contentVi: review.contentVi,
      },
      data: {
        titleVi: rFoundationsReviewTitleVi,
        contentVi: rFoundationsReview[1],
      },
    });

  await localizeReviewBank(tx, foundations);
  await tx.learnProvisioning.create({ data: { key: revision } });
}

async function localizeReviewBank(
  tx: Prisma.TransactionClient,
  foundations: ReturnType<typeof buildUelCourse>["modules"][number],
) {
  const bank = await tx.learnTestBank.findUnique({
    where: { sessionId: reviewId },
    select: {
      id: true,
      titleVi: true,
      questions: { select: { id: true, promptVi: true, definitionVi: true } },
    },
  });
  if (!bank) return;
  const source = buildBank(reviewId, [foundations], "SECTION_REVIEW", {
    localizeFoundations: false,
  });
  const revised = buildBank(reviewId, [foundations], "SECTION_REVIEW");
  const prior = new Map(
    source.questions.map((question) => [question.id, question]),
  );
  const saved = new Map(
    bank.questions.map((question) => [question.id, question]),
  );
  for (const question of revised.questions) {
    const previous = prior.get(question.id);
    const row = saved.get(question.id);
    if (
      !row ||
      !previous ||
      row.promptVi !== previous.promptVi ||
      !isDeepStrictEqual(row.definitionVi, previous.definitionVi) ||
      !question.definitionVi
    )
      continue;
    await tx.learnBankQuestion.updateMany({
      where: {
        id: row.id,
        bankId: bank.id,
        promptVi: row.promptVi,
        definitionVi: { equals: previous.definitionVi! },
      },
      data: {
        promptVi: question.promptVi,
        definitionVi: question.definitionVi,
      },
    });
  }
  const oldTitle = `Ngân hàng câu hỏi: ${assessmentTitle("SECTION_REVIEW", foundations).titleVi}`;
  if (bank.titleVi === oldTitle)
    await tx.learnTestBank.updateMany({
      where: { id: bank.id, titleVi: oldTitle },
      data: { titleVi: `Ngân hàng câu hỏi: ${rFoundationsReviewTitleVi}` },
    });
}
