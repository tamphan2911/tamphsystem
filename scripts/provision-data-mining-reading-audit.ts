import type { Prisma } from "@prisma/client";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const publisher =
  "https://www.cambridge.org/highereducation/books/introduction-to-information-retrieval/669D108D20F556C5C30957D63B5AB65C/";
const appendix =
  "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf";
const replacements = [
  {
    id: "data-mining-text-weights-concept",
    stock: "79742174212529d85ace808aa3df62aab35be41b11b8553631dd48b8e044f58e",
    before:
      "https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html",
    after:
      publisher +
      "scoring-term-weighting-and-the-vector-space-model/A070D07ACCDBF9934E8B5A4CE38E6258",
  },
  {
    id: "data-mining-text-uel-mining-text-code",
    stock: "c2b30a14d1191ebcb1594b3093facc332e464e4a3feb4e860e5d03dd353bf3d8",
    before:
      "https://nlp.stanford.edu/IR-book/html/htmledition/phrase-queries-1.html",
    after:
      publisher +
      "the-term-vocabulary-and-postings-lists/ED26D3C6F7EBDC3E0FB53B160874AB72",
  },
  {
    id: "data-mining-generalization-uel-mining-generalization-code",
    stock: "f3ebfbcd7b89db4c60283ffa01f7a1fbd767593f8f4886a7ad59b0fe5e17fa12",
    before: appendix + "#page=19",
    after: appendix + "#page=21",
  },
  {
    id: "data-mining-preparation-uel-mining-preparation-code",
    stock: "c952193a54c140c206f613099d6fe3a65227da0850ce7df5e9c439a856411431",
    before: appendix + "#page=29",
    after: appendix + "#page=30",
  },
];

export async function provisionDataMiningReadingAudit(
  tx: Prisma.TransactionClient,
) {
  const marker = "data-mining-reading-link-audit-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const rows = await tx.session.findMany({
    where: {
      id: { in: replacements.map(({ id }) => id) },
      module: { courseId: "data-mining" },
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
  if (!rows.length) return;
  for (const row of rows) {
    const change = replacements.find(({ id }) => id === row.id);
    if (!change || lessonContentFingerprint(row) !== change.stock) continue;
    if (
      !row.content?.includes(change.before) ||
      !row.contentVi?.includes(change.before)
    )
      continue;
    await tx.session.update({
      where: { id: row.id },
      data: {
        content: row.content.replace(change.before, change.after),
        contentVi: row.contentVi.replace(change.before, change.after),
      },
    });
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
}
