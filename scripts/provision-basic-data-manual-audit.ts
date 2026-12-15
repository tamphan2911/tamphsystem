import type { Prisma } from "@prisma/client";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { labData, studioNumber } from "../packages/db/prisma/learning-content/studios/model";
import { dataAudit, dataAuditPdf, dataTheoryChecks, type DataAuditUnit } from "../packages/db/prisma/learning-content/uel/basic-data-manual-audit";
import { dataModels } from "../packages/db/prisma/learning-content/uel/basic-data-models";
import { dataStatistics } from "../packages/db/prisma/learning-content/uel/basic-data-statistics";
import { dataWorkflows } from "../packages/db/prisma/learning-content/uel/basic-data-workflows";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const courseId = "basic-data-analysis";
type Lang = 0 | 1;
const units = Object.keys(dataAudit) as DataAuditUnit[];
const records = [...dataStatistics, ...dataModels, ...dataWorkflows];
const route = (suffix: string) => `/courses/${courseId}/sessions/${courseId}-${suffix}`;
const solve = (body: string) => `::reading-answer\n\n${body}\n\n::end-reading-answer`;
type Render = (current: string, lang: Lang) => string;
const sectionPrep = (unit: DataAuditUnit, lang: Lang) =>
  `[${dataAudit[unit].title[lang]}](${route(unit + "-textbook-chapter-practice-v1")})`;
const sheet = (unit: DataAuditUnit, lang: Lang) => [
  lang ? "## Bản trích để tải trước khi học" : "## Download the assigned excerpt",
  `[${dataAudit[unit].title[lang]} (PDF ${lang ? "tiếng Anh" : "in English"})](${dataAuditPdf(unit)})`,
  units.indexOf(unit) < 4
    ? (lang ? "Đây là đoạn từ giáo trình chính của Illowsky và Dean; phiếu học tiếng Việt của khóa vẫn dùng được để ôn." : "This is from the primary Illowsky and Dean text; the original course notes remain available in both languages.")
    : (lang ? "Đây là đoạn bổ sung từ sách của Matthew A. North, không phải bản trích Witten et al. Đọc để hiểu khái niệm, không làm theo nút bấm của phần mềm cũ." : "This is a companion from Matthew A. North, not a Witten et al. excerpt. Read for the concept rather than reproducing the historical software interface."),
].join("\n\n");

const math: Record<DataAuditUnit, readonly [string, string]> = {
  overview: ["Coverage = 33 / (33 + 11) = 75%. The four out-of-scope rows do not enter the denominator. We still do not know outcomes for the 11 missing eligible records.", "Độ bao phủ = 33 / (33 + 11) = 75%. Bốn dòng ngoài phạm vi không vào mẫu số. Kết quả của 11 hồ sơ đủ điều kiện nhưng thiếu dữ liệu vẫn chưa biết."],
  probability: ["Expected cost = 0.90 × 25 + 0.10 × 200 = 42.5 thousand VND. Individual costs are still 25 or 200 thousand.", "Chi phí kỳ vọng = 0,90 × 25 + 0,10 × 200 = 42,5 nghìn đồng. Mỗi sự cố thực tế vẫn tốn 25 hoặc 200 nghìn."],
  inference: ["Standard error = 12/√64 = 1.5 minutes. The margin is 2.576 × 1.5 = 3.864 minutes; the full width is 7.728 minutes. That calculation assumes independent observations.", "Sai số chuẩn = 12/√64 = 1,5 phút. Biên là 2,576 × 1,5 = 3,864 phút; cả khoảng rộng 7,728 phút. Phép tính giả định các quan sát độc lập."],
  regression: ["Predicted minutes are 12 + 0.6 × 15 = 21. Residual = 27 − 21 = +6 minutes, so the line predicts too low. A residual on one route does not establish bias.", "Dự báo là 12 + 0,6 × 15 = 21 phút. Phần dư = 27 − 21 = +6 phút, nên đường hồi quy dự báo thấp. Một chuyến chưa chứng minh mô hình có sai lệch hệ thống."],
  classification: ["In 1,000 equivalent cases, 50 target cases yield 37.5 expected flags and 950 other cases yield 114. The target share among flags is 37.5/(37.5 + 114) ≈ 24.75%. Expected counts need not be whole numbers.", "Quy về 1.000 ca tương đương, 50 ca thuộc lớp đích tạo 37,5 cờ kỳ vọng và 950 ca khác tạo 114 cờ. Tỷ lệ lớp đích trong nhóm có cờ là 37,5/(37,5 + 114) ≈ 24,75%. Số đếm kỳ vọng không nhất thiết nguyên."],
  "classification-check": ["Cost = 6 × 1 + 4 × 3 = 18 units. This is not the number sent for review; that also requires the count of correctly flagged positives.", "Chi phí = 6 × 1 + 4 × 3 = 18 đơn vị. Đây không phải số ca cần xem; muốn tính số đó cần thêm số ca dương được gắn cờ đúng."],
  clustering: ["The scaled differences are 24/6 = 4 and 3. Distance = √(4² + 3²) = 5 comparison units; a different visit scale changes the first component.", "Chênh lệch sau đổi thang là 24/6 = 4 và 3. Khoảng cách = √(4² + 3²) = 5 đơn vị so sánh; đổi thang lượt khách làm thành phần đầu thay đổi."],
  weka: ["There are 120 − 14 = 106 in-scope records, of which 18 lack labels. This leaves 88 usable labeled records. Label coverage among eligible records is 88/106, not 88/120.", "Có 120 − 14 = 106 dòng thuộc phạm vi, trong đó 18 dòng thiếu nhãn, còn 88 dòng đủ nhãn dùng được. Tỷ lệ có nhãn trong phạm vi là 88/106, không phải 88/120."],
};

function dropdown(current: string, lang: Lang) {
  const heading = lang ? "## Hướng giải quyết" : "## Reasoned response";
  if (current.includes("::reading-answer") || !current.includes(heading + "\n\n")) return current;
  const [prompt, ...body] = current.split(heading + "\n\n");
  return prompt!.trimEnd() + "\n\n" + solve(body.join(heading + "\n\n").trim());
}

export function basicDataAuditUpdates() {
  const changes = new Map<string, Render>();
  const add = (suffix: string, render: Render) => changes.set(courseId + "-" + suffix, render);
  const append = (body: string, addition: string, lang: Lang) =>
    applyQualityAddition(body, { after: [addition, addition] }, lang);
  const linked = (suffix: string, lang: Lang) => lang
    ? `[Tự làm rồi mở lời giải](${route(suffix)}).`
    : `[Try the matching practice and open its solution](${route(suffix)}).`;
  for (const material of records) {
    const unit = material.key as DataAuditUnit;
    const item = dataAudit[unit];
    const studio = `${unit}-uel-basic-data-${unit}`;
    add(unit + "-textbook-introduction-v1", (body, lang) => append(body, [
      sheet(unit, lang),
      lang ? "## Lộ trình tự kiểm tra" : "## Check your understanding",
      linked(unit + "-textbook-chapter-practice-v1", lang),
      linked(unit + "-" + unit + "-decision-memo", lang),
    ].join("\n\n"), lang));
    for (const topic of material.topics) {
      const stem = unit + "-" + topic.key;
      add(stem + "-worked", (body, lang) => append(body, linked(stem + "-practice", lang), lang));
      add(stem + "-practice", dropdown);
    }
    add(studio + "-lab", (body, lang) => {
      if (unit === "probability") {
        const introduction = lang ? dataAudit.probability.labVi : dataAudit.probability.lab;
        if (!body.includes(introduction)) {
          const after = body.search(/^.*\*\*[^\n]+\*\*.*\*\*[^\n]+\*\*/m);
          if (after >= 0) {
            const head = lang ? "## Dự đoán chi phí kỳ vọng" : "## Predict expected cost";
            body = [head, introduction, body.slice(after)].join("\n\n");
          }
        }
      }
      return append(body, linked(studio + "-practice", lang), lang);
    });
    add(studio + "-practice", (body, lang) => {
      const value = labData(material.studio).scenarios[2]!.value;
      const expected = studioNumber(value, lang);
      const end = lang ? `**Kết quả theo cách hiển thị của mô hình: ${expected}.**` : `**Result in the model's display format: ${expected}.**`;
      return append(body, solve(math[unit][lang] + "\n\n" + end), lang);
    });
    add(unit + "-" + unit + "-decision-memo", (body, lang) => {
      if (unit === "classification") {
        const marker = lang ? "## Tiêu chí đối chiếu" : "## Review criteria";
        const base = body.split(marker)[0]!.split("::reading-answer")[0]!.split(lang ? "## Nhiệm vụ" : "## Deliverable")[0]!.trimEnd();
        const task = lang
          ? "Dựng bảng có/không cờ và bỏ/đến hẹn. Tính tỷ lệ bỏ hẹn chung, tỷ lệ bỏ hẹn trong nhóm có cờ và tỷ lệ bắt được lịch bỏ. Ghi mẫu số của từng tỷ lệ và nêu một việc cần kiểm tra trước lúc gọi nhắc."
          : "Build the flagged/unflagged by missed/kept table. Calculate the overall missed rate, the flagged missed rate, and recall. Write the denominator for each rate and name a check before prioritizing calls.";
        return [base, lang ? "## Nhiệm vụ" : "## Deliverable", task, solve(item.memo[1][lang])].join("\n\n");
      }
      return append(body, independentPractice(item.memo, lang), lang);
    });
    add(unit + "-section-review-v1", (body, lang) => append(body, [
      lang ? "## Luyện tập không tính điểm" : "## Ungraded practice",
      sectionPrep(unit, lang),
    ].join("\n\n"), lang));
  }
  for (const [suffix, practice] of Object.entries(dataTheoryChecks)) {
    add(suffix, (body, lang) => append(body, independentPractice(practice, lang), lang));
  }
  for (const [kind, scope] of [["midterm", units.slice(0, 6)], ["final", units]] as const) {
    add(kind + "-v1", (body, lang) => append(body, [
      lang ? "## Luyện tập không tính điểm" : "## Ungraded practice",
      scope.map((unit) => "- " + sectionPrep(unit, lang)).join("\n"),
    ].join("\n\n"), lang));
  }
  for (const [id, unit] of [["overview-watch-1Hg2JD2DYsI", "overview"], ["weka-watch-BO6XJSaFYzk", "weka"]] as const) {
    add(id, (body, lang) => append(body, [
      lang ? "## Nếu không mở được video" : "## If the video is unavailable",
      linked(unit + "-" + unit + "-decision-memo", lang),
    ].join("\n\n"), lang));
  }
  return changes;
}

export async function provisionBasicDataManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${courseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const changes = basicDataAuditUpdates();
  const scope = { module: { course: { id: courseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...changes.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== changes.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const render = changes.get(row.id)!;
    const content = render(row.content!, 0);
    const contentVi = render(row.contentVi!, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Foundations of Data Analysis lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
