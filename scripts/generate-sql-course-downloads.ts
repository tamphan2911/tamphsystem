import { mkdirSync, writeFileSync } from "node:fs";
import { aggregateDownload } from "../packages/db/prisma/learning-content/sql/aggregate-lab";
import { sqlAuditCases, sqlAuditDownload, sqlAuditFile } from "../packages/db/prisma/learning-content/sql/audit-cases";
import { queryDownload } from "../packages/db/prisma/learning-content/sql/query-lab";
import { joinDownload } from "../packages/db/prisma/learning-content/sql/join-lab";
import { periodDownload } from "../packages/db/prisma/learning-content/sql/period-lab";
import { planDownload } from "../packages/db/prisma/learning-content/sql/plan-workshop";
import { reconciliationDownload } from "../packages/db/prisma/learning-content/sql/reconciliation-data";
import { viewDownload } from "../packages/db/prisma/learning-content/sql/view-lab";
import { windowDownload } from "../packages/db/prisma/learning-content/sql/window-lab";
import {
  importCsv,
  importDownload,
} from "../packages/db/prisma/learning-content/sql/import-lab";

const target = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
mkdirSync(target, { recursive: true });
for (const [name, generate] of [
  ["filter-posted", queryDownload],
  ["filter-import", importDownload],
  ["branch-join", joinDownload],
  ["payment-coverage", aggregateDownload],
  ["reporting-month", periodDownload],
  ["ledger-window", windowDownload],
  ["daily-settlement", viewDownload],
] as const)
  for (const mode of ["starter", "solution"] as const)
    for (const [i, locale] of ["en", "vi"].entries())
      writeFileSync(
        new URL(`${name}-${mode}-${locale}.sql`, target),
        generate(mode, i === 0 ? 0 : 1),
      );
writeFileSync(new URL("import-batch.csv", target), importCsv());
for (const kind of [
  "calibration-starter",
  "calibration-solution",
  "project-starter",
] as const)
  for (const [i, locale] of ["en", "vi"].entries())
    writeFileSync(
      new URL(`close-${kind}-${locale}.sql`, target),
      reconciliationDownload(kind, i === 0 ? 0 : 1),
    );
for (const [i, locale] of ["en", "vi"].entries())
  writeFileSync(
    new URL(`settlement-plans-${locale}.sql`, target),
    planDownload(i === 0 ? 0 : 1),
  );

for (const [key, item] of Object.entries(sqlAuditCases))
  for (const lang of [0, 1] as const)
    for (const solved of [false, true])
      writeFileSync(
        new URL(sqlAuditDownload(key, lang, solved).split("/").at(-1)!, target),
        sqlAuditFile(item, lang, solved),
      );
