import { mkdirSync, writeFileSync } from "node:fs";
import { queryDownload } from "../packages/db/prisma/learning-content/sql/query-lab";

const target = new URL(
  "../apps/web/public/course-materials/practice/sql/",
  import.meta.url,
);
mkdirSync(target, { recursive: true });
for (const mode of ["starter", "solution"] as const)
  for (const [i, locale] of ["en", "vi"].entries())
    writeFileSync(
      new URL(`filter-posted-${mode}-${locale}.sql`, target),
      queryDownload(mode, i === 0 ? 0 : 1),
    );
