import type { Prisma } from "@prisma/client";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import {
  sqlSectionWorkshops,
  sqlWorkshopBody,
  sqlWorkshopPdf,
  type SqlSectionWorkshop,
} from "../packages/db/prisma/learning-content/sql/section-workshops";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export async function provisionSqlSectionWorkshops(
  tx: Prisma.TransactionClient,
) {
  const courseId = sqlCourse.id;
  const key = "learn-content:sql:section-workshops-v2";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const units = Object.keys(sqlSectionWorkshops) as SqlSectionWorkshop[];
  const where = { module: { courseId }, assessmentKind: null };
  const found = await tx.session.findMany({
    where: {
      ...where,
      id: { in: units.map((unit) => `${courseId}-${unit}-introduction`) },
    },
    select: { id: true, content: true, contentVi: true },
  });
  if (
    found.length !== units.length ||
    found.some(({ content, contentVi }) => !content || !contentVi)
  )
    return 0;
  for (const row of found) {
    const unit = row.id.slice(
      courseId.length + 1,
      -"-introduction".length,
    ) as SqlSectionWorkshop;
    const localized = (lang: 0 | 1) => {
      const heading = lang
        ? "## Tài liệu đọc và bài mẫu"
        : "## Study notes and worked query";
      const label = lang
        ? "Tải tài liệu do khóa học biên soạn (PDF tiếng Việt)"
        : "Download original course notes (English PDF)";
      return [
        heading,
        `[${label}](${sqlWorkshopPdf(unit, lang)})`,
        unit !== "query-foundations" &&
          sqlWorkshopBody(sqlSectionWorkshops[unit], lang),
      ]
        .filter(Boolean)
        .join("\n\n");
    };
    const addition = { after: [localized(0), localized(1)] as const };
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    const result = await tx.session.updateMany({
      where: { ...where, ...row },
      data: { content, contentVi },
    });
    if (result.count !== 1)
      throw new Error("SQL opening changed during provisioning: " + row.id);
  }
  await tx.learnProvisioning.create({ data: { key } });
  return found.length;
}
