import { createHash } from "node:crypto";
import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import { assessmentContent, assessmentPlacement, assessmentTitle, validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { hasRotationCapacity, isProgressive, slotKey, type BankQuestion, type Rule } from "../apps/web/sites/learn/lib/exerciseRules";
import { independentPractice } from "../packages/db/prisma/learning-content/reading-structure";
import { commerceFoundations } from "../packages/db/prisma/learning-content/ecommerce/foundations";
import { bilingual, commerceHref, commercePdf, moduleId, p, type CommerceCourse, type CommerceUnit } from "../packages/db/prisma/learning-content/ecommerce/model";
import type { Text } from "../packages/db/prisma/learning-content/coding-companions";

export const releasedCommerceCourses = [commerceFoundations] as const;
const json = (value: unknown) => value as Prisma.InputJsonValue;
const body = (...pieces: Array<string | undefined>) => pieces.filter(Boolean).join("\n\n");

export function commerceBank(course: CommerceCourse, units: CommerceUnit[], kind: LearnAssessmentKind, sessionId: string) {
  const group = (unit: CommerceUnit, difficulty: Rule["difficulty"]): Rule => ({
    poolKey: moduleId(course.id, unit.key), difficulty, kind: difficulty === "EASY" ? "SINGLE_CHOICE" : "MULTIPLE_CHOICE",
    count: kind === "SECTION_REVIEW" ? (difficulty === "EASY" ? 2 : 3) : 1, points: difficulty === "EASY" ? 1 : difficulty === "MEDIUM" ? 2 : 3,
  });
  // Each slot tests one unit. Books and practice use separate cases from the timed bank.
  const blueprint = (["EASY", "MEDIUM", "HARD"] as const).flatMap((difficulty) => units.map((unit) => group(unit, difficulty)));
  const questions = blueprint.flatMap((rule): BankQuestion[] => {
    const unit = units.find(({ key }) => moduleId(course.id, key) === rule.poolKey)!;
    if (unit.decisions.length < 2) throw new Error(`Add independent assessment contexts for ${unit.key}.`);
    return unit.decisions.flatMap((item, i) => {
      const combinations = rule.difficulty === "EASY"
        ? item.questions.flatMap((_, a) => [0, 1, 2, 3].map((rotation) => ({ a, b: -1, rotation })))
        : [[0, 1], [0, 2], [1, 2], [1, 0], [2, 1], [2, 0]].flatMap(([a, b], pair) => [0, 1, 2].map((alternative) => ({ a: a!, b: b!, rotation: pair * 3 + alternative })));
      return combinations.map(({ a, b, rotation }): BankQuestion => {
        const first = item.questions[a]!;
        const second = item.questions[b];
        const context = second ? (rule.difficulty === "HARD"
          ? p("For each question, select the fully supported answer. Both answers must be correct.", "Với mỗi câu dưới đây, chọn đáp án có đủ căn cứ. Cần chọn đúng cả hai.")
          : p("Select two answers, one for each question.", "Chọn hai đáp án, mỗi câu một đáp án.")) : undefined;
        const prompt = (l: 0 | 1) => body(item.case[l], context?.[l], second ? `1. ${first.ask[l]}\n2. ${second.ask[l]}` : first.ask[l]);
        const opts = second
          ? [first.right, first.wrong[(rotation + (rule.difficulty === "HARD" ? 1 : 0)) % 3]!, second.right, second.wrong[(rotation + 1) % 3]!]
          : [first.right, ...first.wrong];
        const shift = (i + a + rotation) % 4;
        const ordered = [...opts.slice(shift), ...opts.slice(0, shift)];
        const correct = (second ? [0, 2] : [0]).map((index) => (index + 4 - shift) % 4).sort((x, y) => x - y);
        const definition = (l: 0 | 1) => ({ correct, options: ordered.map((option, n) => {
          const question = second ? ((n + shift) % 4 < 2 ? "1. " : "2. ") : "";
          return question + option[l];
        }) });
        return { id: createHash("sha256").update(`${sessionId}:${slotKey(rule)}:${i}:${a}:${b}:${rotation}`).digest("hex").slice(0, 32), kind: rule.kind, difficulty: rule.difficulty, poolKey: rule.poolKey, prompt: prompt(0), promptVi: prompt(1), definition: definition(0), definitionVi: definition(1) };
      });
    });
  });
  if (!isProgressive(blueprint) || !hasRotationCapacity(blueprint, questions)) throw new Error(`Insufficient assessment rotation for ${sessionId}`);
  return { blueprint, questions, seconds: 60 * (kind === "SECTION_REVIEW" ? 15 : kind === "MIDTERM" ? 45 : 60) };
}

export function buildCommerceModules(course: CommerceCourse) {
  const modules = course.units.map((unit, i) => {
    const id = moduleId(course.id, unit.key);
    const href = (leaf: string) => commerceHref(course.id, unit.key, leaf);
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [];
    const add = (key: string, type: Prisma.SessionCreateWithoutModuleInput["type"], title: Text, minutes: number, render: (l: 0 | 1) => string) => {
      sessions.push({ id: `${id}-${key}`, title: title[0], titleVi: title[1], order: sessions.length + 1, type, content: render(0), contentVi: render(1), estimatedMinutes: minutes });
    };
    add("introduction", "LESSON_INTRODUCTION", p(`Section introduction: ${unit.title[0]}`, `Giới thiệu phần: ${unit.title[1]}`), 8, (l) => body(
      l ? "## Sau phần này, bạn có thể" : "## Learning outcomes", unit.outcome[l],
      l ? "## Trình tự học" : "## Study sequence",
      [...unit.concepts.map((lesson) => [lesson.title[l], href(lesson.key)]), [l ? "Ví dụ và bài luyện" : "Worked example and practice", href("workshop")], [l ? "Bài luyện vận dụng" : "Transfer practice", href("practice")], [l ? "Ôn tập tính điểm" : "Section review", href("review")]].map(([name, link], index) => `${index + 1}. [${name}](${link})`).join("\n"),
      l ? "## Giáo trình: đọc trước khi làm bài" : "## Assigned textbook reading",
      `[${unit.reading[0][l]} (${l ? "tải PDF tiếng Anh" : "download English PDF"})](${commercePdf(unit.key)}) · [${l ? "Nguồn" : "Source"}](${unit.reading[1]}). ${unit.readingFocus[l]}`,
      l ? "## Chuẩn bị" : "## Preparation",
      l ? "Ghi lại định nghĩa bằng lời của bạn và nêu một điều kiện để vận dụng. Số liệu bài tập là giả định trừ khi có dẫn nguồn cụ thể." : "Write the main definition in your own words and record one condition for applying it. Exercise data are synthetic unless a source is named.",
    ));
    for (const concept of unit.concepts) add(concept.key, "LESSON_TEXT", concept.title, 17, (l) => body(
      l ? "## Khái niệm và cách vận dụng" : "## Definition and application", concept.theory[l], concept.figure ? `::reading-figure ${concept.figure}` : undefined,
      unit.sources?.length ? body(l ? "## Tài liệu đối chiếu" : "## Primary references", unit.sources.map(([label, url]) => `- [${label[l]}](${url})`).join("\n")) : undefined,
      `[${l ? "Đọc ví dụ và tự làm một tình huống" : "Read the worked example and try a separate case"}](${href("workshop")})`,
    ));
    add("workshop", "LESSON_WORKSHOP", p("Worked example and independent practice", "Ví dụ có hướng dẫn và bài tự làm"), 25, (l) => body(
      l ? "## Phân tích ví dụ" : "## Worked example", unit.example[l],
      independentPractice(unit.practice, l, p("Practice before opening the solution", "Tự làm trước khi mở lời giải")),
    ));
    add("practice", "LESSON_EXPLORATION", p("Apply and check your work", "Vận dụng và tự kiểm tra"), 18, (l) => body(
      independentPractice(unit.transfer, l, p("Try a different case", "Thử một tình huống khác")),
      `[${l ? "Về phần đọc giáo trình và ghi chú" : "Return to the reading assignment and notes"}](${href("introduction")})`,
    ));
    return { id, title: unit.title[0], titleVi: unit.title[1], order: i + 1, sessions };
  });
  const placement = assessmentPlacement(modules);
  if (!placement) throw new Error(`Missing assessment sequence for ${course.id}`);
  return modules.map(({ sessions, ...module }, i) => {
    function add(kind: LearnAssessmentKind, id: string, units: CommerceUnit[]) {
      const label = assessmentTitle(kind, module);
      const core = assessmentContent(units.map(({ title }) => ({ title: title[0], titleVi: title[1] })), kind, placement?.midtermPercent);
      const guide = bilingual.map((l) => units.map((unit) => `- [${unit.title[l]}](${commerceHref(course.id, unit.key, "practice")})`).join("\n"));
      const { questions, blueprint, seconds } = commerceBank(course, units, kind, id);
      sessions.push({ id, ...label, type: "EXERCISE_QUIZ", assessmentKind: kind, order: sessions.length + 1, content: body(core.content, guide[0]), contentVi: body(core.contentVi, guide[1]), learnExercise: { create: { blueprint: json(blueprint), seconds } }, learnBank: { create: { title: label.title, titleVi: label.titleVi, questions: { createMany: { data: questions.map((question) => ({ ...question, definition: json(question.definition), definitionVi: json(question.definitionVi) })) } } } } });
    }
    add("SECTION_REVIEW", `${module.id}-review`, [course.units[i]!]);
    if (module.id === placement.midtermModuleId) add("MIDTERM", `${course.id}-midterm`, course.units.slice(0, i + 1));
    if (module.id === placement.finalModuleId) add("FINAL", `${course.id}-final`, course.units);
    return { ...module, sessions: { create: sessions } };
  });
}

export async function provisionEcommerce(tx: Prisma.TransactionClient, authorId?: string) {
  if (!authorId) return;
  for (const course of releasedCommerceCourses) {
    const key = `learn-content:${course.id}:v1`;
    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;
    if (await tx.course.findUnique({ where: { id: course.id }, select: { id: true } })) continue;
    const description = (l: 0 | 1) => body(course.description[l], l ? "### Kết quả học tập" : "### Learning outcomes", course.units.map(({ outcome }) => `- ${outcome[l]}`).join("\n"));
    await tx.course.create({ data: { id: course.id, authorId, title: course.title[0], titleVi: course.title[1], description: description(0), descriptionVi: description(1), level: course.level, learnIcon: course.icon, programs: course.programs, modules: { create: buildCommerceModules(course) }, enrollmentCodes: { create: { label: "Default enrollment code", code: createEnrollmentCode() } } } });
    await validateCourseAssessments(tx, course.id);
    await tx.course.update({ where: { id: course.id }, data: { isPublished: true } });
    await tx.learnProvisioning.create({ data: { key } });
  }
}
