import { Prisma } from "@prisma/client";
import { withAnalyticsFoundation } from "../packages/db/prisma/learning-content/large-scale-data-analytics/foundations";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";
import {
  analyticsCourseId,
  analyticsSequence,
} from "./provision-large-scale-data-analytics";

// Released bilingual content, metadata and checks before the foundation edits.
const released: Record<string, string> = {
  "trustworthy-baseline-counts-before-scaling":
    "2ea5397d29b0bb53fe7c82f33552f5eaab1103c1de1b6df1e02f2b2616ff8c4b",
  "trustworthy-baseline-freeze-dispatch-cohort-before-revising":
    "381bef8b4f2fa67b386970ae8b3623bb0609b95058f98750195f0a1d4cc31a5a",
  "local-and-distributed-storage-blocks-and-spark-tasks":
    "5696af0a66e53d17349e7f6a739e2cba8f21ef3240bed85f1eea38e8c7b7a2f8",
  "local-and-distributed-explain-before-running":
    "e022fc2afe41008b67294911bba311fada8f35bcc10cdc559b4d977a43d374f2",
  "local-and-distributed-trace-a-retried-spark-task":
    "30f48db34015dd26eeaec286960a7bcc2e8c4ac65b1348db65330b286b716de6",
  "local-and-distributed-combine-counts-not-rates":
    "956eaaf01a3d78fc3358b309b4e8ade11297d74555db6a046c1e6d5542f30d23",
  "ingestion-and-storage-classify-nested-scan-records":
    "30f783fb197b0876fa9bfe58071f9de9ab1a6354a536b4223cedfa6accf14398",
  "ingestion-and-storage-commit-batch-and-ledger-together":
    "08dae05f5c0c54b1e307cf863930ca98dc06c29296de2eccd1405fddc58480a8",
  "ingestion-and-storage-project-columns-prune-partitions":
    "215ce9d1bc1a4348653aa14f0efdca4689918e21512d4a8125d0e9a6dd2eb166",
  "dataframe-transforms-protect-shipment-grain":
    "81227ec9315419d7c18b4ff4c74a2e558f30730ab000784432fbf27e51cf2080",
  "dataframe-transforms-compare-row-and-clock-windows":
    "d52075ee51689d98859df8d5766abad1f28fe84131e585121d4406a1b2dddd8c",
  "sql-and-exploration-sql-and-dataframe-parity":
    "a51ad861e564b0262df5fbc7aed2d7666fa5a12f670994042bf6f21c09a233b2",
  "sql-and-exploration-explore-the-paired-sample":
    "aabd9616fca5755aa2b1c91213dd9a70b59c1f0d963895c884d97ec0770a5749",
  "sql-and-exploration-draw-and-weight-a-stratified-followup-sample":
    "5a07a43ac018eafd229e154ffec932e9b7ab95ea50851f2c3a3f75c2cc629cac",
  "reproducible-report-repeatable-shipment-report":
    "84d17bb87ab2c58e62725e9a3d1fa036ddeed626a447cb434b662b3fe422ef13",
  "reproducible-report-publish-complete-report-versions":
    "d02ec672d1105aaa12d11770db3965ab536ae0dea016dc86e4e22be6f840fcaa",
};

export async function provisionAnalyticsFoundations(
  tx: Prisma.TransactionClient,
) {
  const module = { courseId: analyticsCourseId };
  const targets = new Map(
    analyticsSequence.flatMap(({ key, lessons }) =>
      lessons.flatMap((lesson) => {
        const suffix = `${key}-${lesson.key}`;
        const id: string = `${analyticsCourseId}-${suffix}`;
        const fingerprint = released[suffix];
        return fingerprint ? [[id, { lesson, fingerprint }] as const] : [];
      }),
    ),
  );
  const rows = await tx.session.findMany({
    where: { module, id: { in: [...targets.keys()] } },
    select: {
      id: true,
      type: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let updated = 0;
  for (const { completionCheck, ...row } of rows) {
    const target = targets.get(row.id);
    if (
      !target ||
      row.type !== target.lesson.type ||
      lessonContentFingerprint({ ...row, completionCheck }) !==
        target.fingerprint
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        module,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: withAnalyticsFoundation(
          target.lesson.key,
          target.lesson.content,
          0,
        ),
        contentVi: withAnalyticsFoundation(
          target.lesson.key,
          target.lesson.contentVi,
          1,
        ),
      },
    });
    updated += count;
  }
  return updated;
}
