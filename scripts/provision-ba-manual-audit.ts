import type { Prisma } from "@prisma/client";
import { baAudit, baAuditDownload, baOpeningCheck, type BAAuditUnit } from "../packages/db/prisma/learning-content/business-analysis/manual-audit";
import { baCourseId } from "../packages/db/prisma/learning-content/business-analysis/model";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Lang = 0 | 1;
type Addition = Parameters<typeof applyQualityAddition>[1];
const units = Object.keys(baAudit) as BAAuditUnit[];
const pair = (render: (lang: Lang) => string) => [render(0), render(1)] as const;
const link = (suffix: string) => `/courses/${baCourseId}/sessions/${baCourseId}-${suffix}`;

const prep = (scope: readonly BAAuditUnit[], lang: Lang) => [
  lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
  scope.map((unit) => `- [${baAudit[unit].label[lang]}](${link(unit + "-textbook-chapter-practice-v1")})`).join("\n"),
].join("\n\n");

const kickoffTable = pair((lang) => lang ? [
  "| Kết quả cần làm rõ | Bằng chứng phù hợp | Điều chưa thể kết luận |",
  "| --- | --- | --- |",
  "| Nhân viên có đủ dữ liệu để xử lý | Quan sát thao tác và so hồ sơ thực tế | Chưa biết quy tắc có được phê duyệt |",
  "| Một cách làm đáp ứng điều kiện đề ra | Thử đúng phiên bản, kiểm cả ca sát ngưỡng | Chưa chắc hiệu quả ở mọi đơn vị |",
  "| Có thể triển khai | Kiểm điều kiện bắt buộc và xác nhận người có quyền quyết | Chưa chứng minh lợi ích sau triển khai |",
].join("\n") : [
  "| Claim to establish | Suitable evidence | What it does not establish |",
  "| --- | --- | --- |",
  "| Staff have what they need to process work | Observation and matching records | The rule was formally authorized |",
  "| A design meets an agreed condition | Tests against the correct version, including boundaries | It will work in every operating unit |",
  "| It is appropriate to release | Mandatory checks and a decision from the accountable owner | Benefits after rollout |",
].join("\n"));

export function baManualAuditAdditions() {
  const updates = new Map<string, Addition>();
  const set = (suffix: string, addition: Addition) => updates.set(baCourseId + "-" + suffix, addition);
  for (const unit of units) {
    const { first, second, reading, focus } = baAudit[unit];
    const examples = [first, second].map(([slug]) => `${unit}-textbook-${slug}-v1`);
    set(unit + "-introduction", {
      after: pair((lang) => [
        lang ? "## Đọc trước khi làm ví dụ" : "## Read before working the examples",
        `[${reading[lang]} (PDF ${lang ? "tiếng Anh" : "in English"})](${baAuditDownload(unit)})`,
        focus[lang],
        lang ? "## Trình tự học và tự kiểm tra" : "## Study sequence and self-check",
        lang
          ? `1. [Đọc khái niệm thứ nhất](${link(examples[0]!)}), làm bài tự kiểm tra.\n2. [Đọc khái niệm thứ hai](${link(examples[1]!)}), viết rõ điều cần xác minh.\n3. [Luyện tập cả chương](${link(unit + "-textbook-chapter-practice-v1")}) trước khi mở bài ôn có bấm giờ.`
          : `1. [Read the first concept](${link(examples[0]!)}), then do its self-check.\n2. [Read the second concept](${link(examples[1]!)}), stating what would have to be verified.\n3. [Practice the chapter](${link(unit + "-textbook-chapter-practice-v1")}) before opening the timed review.`,
        ...(unit === "profession" ? [kickoffTable[lang]] : []),
      ].join("\n\n")),
      practice: baOpeningCheck[unit],
    });
    for (const [slug, practice] of [first, second]) set(`${unit}-textbook-${slug}-v1`, { practice });
    set(unit + "-review", { after: pair((lang) => prep([unit], lang)) });
  }
  set("midterm", { after: pair((lang) => prep(units.slice(0, 6), lang)) });
  set("final", { after: pair((lang) => prep(units, lang)) });
  set("requirements-capstone", { after: pair((lang) => [
    lang ? "## Diễn tập trước khi thực hiện" : "## Rehearse before starting",
    lang
      ? `[Thử đánh giá một tình huống khác](${link("validation-rehearse-a-capstone-decision-with-an-unrelated-sample")}). Bài luyện dùng quy trình và dữ liệu khác, không giải bài nộp cuối khóa.`
      : `[Try a release recommendation on a different case](${link("validation-rehearse-a-capstone-decision-with-an-unrelated-sample")}). The rehearsal uses independent data and does not solve the graded submission.`,
  ].join("\n\n")) });
  return updates;
}

export async function provisionBAManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${baCourseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + baCourseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = baManualAuditAdditions();
  const scope = { module: { course: { id: baCourseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...updates.keys()] } },
    select: { id: true, content: true, contentVi: true, type: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = updates.get(row.id)!;
    if (addition.practice && row.type !== "LESSON_TEXT" && row.type !== "LESSON_INTRODUCTION") {
      throw new Error("Cannot add an ungraded solution to " + row.id);
    }
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Business Analysis lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
