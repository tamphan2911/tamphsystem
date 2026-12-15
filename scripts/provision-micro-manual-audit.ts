import type { Prisma } from "@prisma/client";
import * as models from "../packages/db/prisma/learning-content/microeconomics/calculations";
import { microLabChecks, microReadingChecks } from "../packages/db/prisma/learning-content/microeconomics/manual-audit-checks";
import { workedSteps } from "../packages/db/prisma/learning-content/worked-solutions";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const courseId = "microeconomics";
const sections = {
  foundations: ["micro-budget-time", models.frontier, "Scarcity and production choices", "Khan hiếm và lựa chọn sản xuất"],
  markets: ["micro-elastic-revenue", models.elastic, "Market equilibrium and elasticity", "Cân bằng thị trường và độ co giãn"],
  consumer: ["micro-budget-slack", models.choices, "Budgets and consumer choice", "Ngân sách và lựa chọn tiêu dùng"],
  production: ["micro-marginal-product", models.inputMix, "Production and input choice", "Sản xuất và lựa chọn đầu vào"],
  costs: ["micro-avoidable-cost", models.cost, "Costs, revenues, and profit", "Chi phí, doanh thu và lợi nhuận"],
  competition: ["micro-price-taking", models.firmChoice, "Price taking and shutdown", "Chấp nhận giá và ngừng sản xuất"],
  monopoly: ["micro-monopoly-repricing", models.monopoly, "Market power and regulation", "Quyền lực thị trường và điều tiết"],
  imperfect: ["micro-best-response", models.duopoly, "Strategic choice and differentiation", "Lựa chọn chiến lược và khác biệt hóa"],
  factors: ["micro-labor-mrp", models.labor, "Labor, land, and capital", "Lao động, đất đai và vốn"],
  review: ["micro-externality", models.rent, "Welfare and policy evidence", "Phúc lợi và bằng chứng chính sách"],
} as const;
type Unit = keyof typeof sections;
type Lang = 0 | 1;
type Addition = Parameters<typeof applyQualityAddition>[1];
const order = Object.keys(sections) as Unit[];
const pair = (render: (lang: Lang) => string) => [render(0), render(1)] as const;

function hasCase(body: string, given: string) {
  return body.includes(given) || (given.includes("tại lượng độc quyền không điều tiết so với lượng hiệu quả") &&
    body.includes(given.replace("tại lượng độc quyền không điều tiết so với lượng hiệu quả", "tại sản lượng độc quyền không điều tiết so với sản lượng đạt hiệu quả")));
}

function preparation(scope: readonly Unit[], lang: Lang) {
  return [
    lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
    lang ? "Ghi rõ giả định, đơn vị và lý do chọn mô hình trước khi mở lời giải." : "Write down your assumptions, units, and choice of model before opening solutions.",
    scope.map((unit) => `- [${sections[unit][lang ? 3 : 2]}](/courses/${courseId}/sessions/${courseId}-${unit}-textbook-chapter-practice-v1)`).join("\n"),
  ].join("\n\n");
}

export function microManualAuditAdditions() {
  const additions = new Map<string, { addition: Addition; given?: readonly [string, string] }>();
  const add = (suffix: string, addition: Addition, given?: readonly [string, string]) =>
    additions.set(`${courseId}-${suffix}`, { addition, given });
  for (const [index, unit] of order.entries()) {
    const [lab, model] = sections[unit];
    add(`${unit}-study-studios-v1-${lab}-lab`, { practice: microLabChecks[lab] });
    if (unit !== "review") {
      const exercise = model.caseAt(28 + index);
      add(`${unit}-new-calculation-practice`, {
        after: pair((lang) => [
          "::reading-answer",
          workedSteps(model, exercise, lang, "worked"),
          "::end-reading-answer",
        ].join("\n\n")),
      }, exercise.given);
    }
    add(`${unit}-section-review-v1`, { after: pair((lang) => preparation([unit], lang)) });
  }
  for (const [suffix, practice] of Object.entries(microReadingChecks)) add(suffix, { practice });
  add("midterm-v1", { after: pair((lang) => preparation(order.slice(0, 7), lang)) });
  add("final-v1", { after: pair((lang) => preparation(order, lang)) });
  return additions;
}

export async function provisionMicroManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${courseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = microManualAuditAdditions();
  const scope = { module: { course: { id: courseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } },
    select: { id: true, content: true, contentVi: true, assessmentKind: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const { addition, given } = additions.get(row.id)!;
    const { content: en, contentVi: vi } = row;
    if (given && (!hasCase(en!, given[0]) || !hasCase(vi!, given[1]))) {
      console.warn("Skipped an edited Microeconomics calculation case; verify the solution separately:", row.id);
      continue;
    }
    if (row.assessmentKind && (given || addition.practice || addition.after?.some((body) => body.includes("::reading-answer")))) {
      throw new Error("Cannot append a worked solution to a graded Microeconomics session: " + row.id);
    }
    const content = applyQualityAddition(en!, addition, 0);
    const contentVi = applyQualityAddition(vi!, addition, 1);
    if (content === en && contentVi === vi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Microeconomics lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
