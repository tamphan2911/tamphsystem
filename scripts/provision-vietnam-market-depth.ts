import type { Prisma } from "@prisma/client";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { institutionsIssuanceReview } from "../packages/db/prisma/learning-content/vietnam-securities-markets/institutions-issuance-review";
import { regulationProductsReview } from "../packages/db/prisma/learning-content/vietnam-securities-markets/regulation-products-review";
import {
  securitiesLaw2026,
  vietnamMarketCourseId as courseId,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import type { MarketAddition } from "../packages/db/prisma/learning-content/vietnam-securities-markets/review-lesson";
import { tradingWorkshopsReview } from "../packages/db/prisma/learning-content/vietnam-securities-markets/trading-workshops-review";

export const marketDepthRelease = {
  ...institutionsIssuanceReview,
  ...regulationProductsReview,
  ...tradingWorkshopsReview,
};

export const marketDepthKey =
  "learn-content:" + courseId + ":full-teaching-review-v2";
const retiredLaw =
  "https://ssc.gov.vn/webcenter/portal/ssc/pages_r/l/chitit?dDocName=APPSSCGOVVN1620160384";

export function reviseMarketDepthBody(id: string, body: string, lang: 0 | 1) {
  const key = id.slice(courseId.length + 1);
  if (!id.startsWith(courseId + "-")) return body;
  if (key === "regulation-introduction" || key === "regulation-hierarchy") {
    body = body
      .replace(
        "- SSC: consolidated Securities Law · [Source](" + retiredLaw + ")",
        "- Official Gazette: consolidated Securities Law · [Source](" +
          securitiesLaw2026 +
          ")",
      )
      .replace(
        "The course uses consolidated Law text 24,",
        "The course uses consolidated Securities Law 102/VBHN-VPQH,",
      )
      .replace(
        "Khóa sử dụng Văn bản hợp nhất Luật số 24,",
        "Khóa sử dụng Luật Chứng khoán hợp nhất số 102/VBHN-VPQH,",
      );
  }
  const addition = (marketDepthRelease as Record<string, MarketAddition>)[key];
  if (!addition || !Object.hasOwn(marketDepthRelease, key)) return body;
  const suffix = [
    addition.after[lang],
    addition.practice &&
      independentPractice(addition.practice, lang, [
        "Independent practice",
        "Tự luyện tập",
      ]),
  ]
    .filter(Boolean)
    .join("\n\n");
  return body.includes(suffix) ? body : body.trimEnd() + "\n\n" + suffix;
}

export async function provisionVietnamMarketDepth(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marketDepthKey } }))
    return 0;
  const targets = [
    ...Object.keys(marketDepthRelease),
    "regulation-introduction",
  ].map((id) => courseId + "-" + id);
  const where = { module: { courseId }, assessmentKind: null };
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: targets } },
    select: { id: true, content: true, contentVi: true },
  });
  if (
    rows.length !== targets.length ||
    rows.some((row) => !row.content || !row.contentVi)
  )
    return 0;
  let changed = 0;
  for (const row of rows) {
    const content = reviseMarketDepthBody(row.id, row.content!, 0);
    const contentVi = reviseMarketDepthBody(row.id, row.contentVi!, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: { ...where, ...row },
      data: { content, contentVi },
    });
    if (result.count !== 1)
      throw new Error(
        "Market lesson changed during depth provisioning: " + row.id,
      );
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key: marketDepthKey } });
  return changed;
}
