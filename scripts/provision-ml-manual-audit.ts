import type { Prisma } from "@prisma/client";
import { mlAuditPdf, mlAuditReadings, type MlAuditUnit } from "../packages/db/prisma/learning-content/uel/ml-audit-readings";
import { mlInheritedSections } from "../packages/db/prisma/learning-content/uel/ml-inherited";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const courseId = "machine-learning";
const units = Object.keys(mlAuditReadings) as MlAuditUnit[];
type Lang = 0 | 1;
type Addition = Parameters<typeof applyQualityAddition>[1];
const route = (suffix: string) => `/courses/${courseId}/sessions/${courseId}-${suffix}`;
const pair = (render: (lang: Lang) => string) => [render(0), render(1)] as const;
const core: Record<MlAuditUnit, string> = {
  learning: "protocol", linear: "gradient", logistic: "threshold-calibration",
  neighbors: "metric", bayes: "bayes-rule", svm: "margin", trees: "impurity", ensembles: "out-of-bag",
};

function prep(scope: readonly MlAuditUnit[], lang: Lang) {
  return [
    lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
    lang ? "Chạy ví dụ, đổi một đầu vào và đọc kết quả trước khi đối chiếu notebook lời giải. Bài kiểm tra có thể hỏi cách giải thích hoặc chọn phép đánh giá, không chỉ cú pháp." : "Run the example, change one input, and interpret the result before opening the solution. The assessment can test interpretation or choice of evaluation, not just syntax.",
    scope.map((unit) => `- [${mlAuditReadings[unit][0][lang]}](${route(unit + "-uel-machine-learning-" + unit + "-practice")})`).join("\n"),
  ].join("\n\n");
}

export function mlManualAuditAdditions() {
  const updates = new Map<string, Addition>();
  const add = (suffix: string, render: (lang: Lang) => string) => updates.set(courseId + "-" + suffix, { after: pair(render) });
  for (const unit of units) {
    const [label, focus] = mlAuditReadings[unit];
    add(`${unit}-${unit}-brief`, (lang) => [
      lang ? "## Tải tài liệu bổ sung trước khi thực hành" : "## Download the companion reference before practice",
      `[${label[lang]} (scikit-learn 1.7.2, PDF ${lang ? "tiếng Anh" : "in English"})](${mlAuditPdf(unit)})`,
      focus[lang],
    ].join("\n\n"));
    const topics = [...Object.keys(mlInheritedSections[unit]), core[unit]];
    for (const topic of topics) {
      const stem = `${unit}-${topic}`;
      for (const track of topic === core[unit] ? ["concept"] : ["concept", "worked"]) {
        add(`${stem}-${track}`, (lang) => [
          lang ? "## Từ lý thuyết đến notebook" : "## From the concept to the notebook",
          ...(track === "concept" ? [
            lang ? `[Đọc ví dụ có lời giải](${route(stem + "-worked")}) để xem đầu vào, quy tắc và đầu ra trước khi tự làm.` : `[Read the worked example](${route(stem + "-worked")}) to see inputs, the rule, and output before attempting the task.`,
          ] : []),
          lang ? `[Thực hành bằng Jupyter Notebook](${route(stem + "-practice")}). Dùng tệp thực hành ở trang đó và chỉ mở lời giải sau khi tự thử hoặc cần đối chiếu.` : `[Practice in Jupyter Notebook](${route(stem + "-practice")}). Use the starter on that page; open the expandable solution only after trying it or to check your result.`,
        ].join("\n\n"));
      }
    }
    add(unit + "-section-review-v1", (lang) => prep([unit], lang));
  }
  add("midterm-v1", (lang) => prep(units.slice(0, 6), lang));
  add("final-v1", (lang) => prep(units, lang));
  return updates;
}

export async function provisionMlManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${courseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = mlManualAuditAdditions();
  const scope = { module: { course: { id: courseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Machine Learning lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
