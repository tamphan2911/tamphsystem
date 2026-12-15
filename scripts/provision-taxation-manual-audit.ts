import type { Prisma } from "@prisma/client";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { otherTaxCheck, otherTaxWorkshop, taxOpeningChecks } from "../packages/db/prisma/learning-content/taxation-in-vietnam/audit-practice";
import { taxModuleId, taxUnits } from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
import { taxNote, taxCourseId as id } from "../packages/db/prisma/learning-content/taxation-in-vietnam/sources";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;

function preparation(units: readonly (typeof taxUnits)[number][], lang: Lang) {
  return [
    lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
    ...units.map(({ key, title }) => `- [${title[lang]}](/courses/${id}/sessions/${taxModuleId(key)}-practice)`),
  ].join("\n\n");
}

const workshop = (lang: Lang) => [
  otherTaxWorkshop(lang),
  independentPractice(otherTaxCheck, lang),
  lang ? "## Đối chiếu điều khoản và tải tài liệu" : "## Rules and downloadable notes",
  lang
    ? `- [Luật 57/2010/QH12](https://vanban.chinhphu.vn/?docid=98568&pageid=27160), Điều 6–7 và khoản 1 Điều 9; [Nghị quyết 579/2018/UBTVQH14, mục IV](https://datafiles.chinhphu.vn/cpp/files/vbpq/2018/10/579.signed.pdf#page=2).\n- [Luật 45/2009/QH12](https://vanban.chinhphu.vn/?docid=92487&pageid=27160), Điều 4–7; đối chiếu văn bản sửa đổi và hướng dẫn trước khi chọn giá và thuế suất.\n- [Luật 48/2010/QH12](https://vanban.chinhphu.vn/?docid=96038&pageid=27160), Điều 6–7 về căn cứ và bậc thuế; Điều 9–11 về miễn, giảm.\n- [Tải tài liệu do khóa học biên soạn (PDF)](${taxNote("other-taxes", lang)}).`
    : `- [Law 57/2010/QH12](https://vanban.chinhphu.vn/?docid=98568&pageid=27160), Arts. 6–7 and Art. 9(1); [Resolution 579/2018/UBTVQH14, row IV](https://datafiles.chinhphu.vn/cpp/files/vbpq/2018/10/579.signed.pdf#page=2).\n- [Law 45/2009/QH12](https://vanban.chinhphu.vn/?docid=92487&pageid=27160), Arts. 4–7; read with the amendments and implementing rules before selecting a value and rate.\n- [Law 48/2010/QH12](https://vanban.chinhphu.vn/?docid=96038&pageid=27160), Arts. 6–7 for the base and bands and Arts. 9–11 for relief.\n- [Download the original course notes (PDF)](${taxNote("other-taxes", lang)}).`,
].join("\n\n");

export function taxAuditAdditions() {
  const pair = (render: (lang: Lang) => string) => ({ after: [render(0), render(1)] as const });
  return new Map([
    ...Object.entries(taxOpeningChecks).map(([unit, check]) => [
      `${taxModuleId(unit)}-overview`, pair((lang) => independentPractice(check, lang, ["Check your starting point", "Tự kiểm tra trước khi học"])),
    ] as const),
    [`${taxModuleId("other-taxes")}-practice`, pair(workshop)],
    ...taxUnits.map((unit) => [`${taxModuleId(unit.key)}-review`, pair((lang) => preparation([unit], lang))] as const),
    [`${id}-midterm`, pair((lang) => preparation(taxUnits.slice(0, 6), lang))],
    [`${id}-final`, pair((lang) => preparation(taxUnits, lang))],
  ] as const);
}

export async function provisionTaxationManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = taxAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Taxation lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
