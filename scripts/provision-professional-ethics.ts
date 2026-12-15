import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import { assessmentContent, assessmentPlacement, assessmentTitle, validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { ethicsAssessment } from "../packages/db/prisma/learning-content/professional-ethics/assessments";
import { ethicsGroup, ethicsOpening, ethicsPractice, ethicsProject, ethicsSections, ethicsTheory, ethicsWorkshop } from "../packages/db/prisma/learning-content/professional-ethics/curriculum";
import { ethicsCapstoneId, ethicsId, ethicsLessonHref, ethicsModuleId, ethicsSessionId, ethicsTitle, p } from "../packages/db/prisma/learning-content/professional-ethics/model";
import type { Text } from "../packages/db/prisma/learning-content/coding-companions";

const release = `learn-content:${ethicsId}:bffh066-v1`;
const json = (value: unknown) => value as Prisma.InputJsonValue;
export const ethicsDescription = p(
  "Make defensible professional decisions in banking, finance and fintech. Study integrity and conflicts before moving to privacy and AI, consumer conduct, market integrity, e-money, and incident response. Use Vietnamese regulations and international standards in fictional cases, then write a code of conduct and a testable compliance program. No coding is required.",
  "Học cách ra quyết định có căn cứ trong ngân hàng, tài chính và fintech. Bắt đầu từ liêm chính và xung đột lợi ích, rồi học quyền riêng tư và AI, bảo vệ người tiêu dùng, liêm chính thị trường, tiền điện tử và xử lý sự cố. Vận dụng pháp luật Việt Nam và chuẩn mực quốc tế vào tình huống giả định, sau đó soạn bộ quy tắc ứng xử và chương trình tuân thủ có thể kiểm tra. Không cần lập trình.",
);

export function buildEthicsModules() {
  const teaching = ethicsSections.map((s, i) => {
    const section = { id: ethicsModuleId(s.key), title: s.title[0], titleVi: s.title[1], order: i + 1 };
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [];
    const add = (key: string, type: Prisma.SessionCreateWithoutModuleInput["type"], title: Text, minutes: number, render: (l: 0 | 1) => string) => {
      sessions.push({ id: ethicsSessionId(s.key, key), order: sessions.length + 1, type, title: title[0], titleVi: title[1], content: render(0), contentVi: render(1), estimatedMinutes: minutes });
    };
    add("introduction", "LESSON_INTRODUCTION", p(`Section introduction: ${s.title[0]}`, `Giới thiệu phần: ${s.title[1]}`), 8, (l) => ethicsOpening(s, l));
    for (const topic of s.lessons) add(topic.key, "LESSON_TEXT", topic.title, 17, (l) => ethicsTheory(s, topic, l));
    add("workshop", "LESSON_WORKSHOP", s.workshop.title, 26, (l) => ethicsWorkshop(s, l));
    if (s.key === "conduct") add("group-presentation", "LESSON_EXPLORATION", p("Group presentation: defend a launch decision", "Thuyết trình nhóm: bảo vệ quyết định phát hành"), 38, (l) => ethicsGroup[l]);
    add("practice", "LESSON_EXPLORATION", p("Chapter practice with explained solutions", "Luyện tập cuối chương có lời giải"), 23, (l) => ethicsPractice(s, l));
    return { ...section, sessions };
  });
  const placement = assessmentPlacement(teaching);
  if (!placement) throw new Error("BFFH066 teaching sequence is incomplete.");
  return teaching.map(({ sessions, ...module }, i) => {
    const addAssessment = (kind: LearnAssessmentKind, session: string, covered: typeof teaching) => {
      const label = assessmentTitle(kind, module);
      const core = assessmentContent(covered, kind, placement.midtermPercent);
      const bank = ethicsAssessment(session, kind, covered.map(({ id }) => id.slice(ethicsId.length + 1)));
      const instructions = p(
        kind === "SECTION_REVIEW" ? "Use the ungraded practice first. On multiple-choice questions select both supported statements." : "This is a 60-minute timed assessment. Start with the shorter questions, then justify written decisions using the stated evidence. Written answers follow Learn’s grading workflow; the separate project is graded by an instructor.",
        kind === "SECTION_REVIEW" ? "Làm bài luyện không tính điểm trước. Với câu nhiều lựa chọn, chọn cả hai nhận định có căn cứ." : "Bài thi tính giờ 60 phút. Làm câu ngắn trước, sau đó giải thích quyết định tự luận bằng dữ kiện đã cho. Bài viết đi qua quy trình chấm trên Learn; đồ án riêng do giảng viên chấm.",
      );
      const prep = (l: 0 | 1) => covered.map(({ title, titleVi, id }) => `- [${l ? titleVi : title}](${ethicsLessonHref(id.slice(ethicsId.length + 1), "practice")})`).join("\n");
      sessions.push({
        id: session, order: sessions.length + 1, type: "EXERCISE_QUIZ", assessmentKind: kind, ...label,
        content: [core.content, instructions[0], prep(0)].join("\n\n"),
        contentVi: [core.contentVi, instructions[1], prep(1)].join("\n\n"),
        learnExercise: { create: { seconds: bank.seconds, blueprint: json(bank.blueprint) } },
        learnBank: { create: { title: label.title, titleVi: label.titleVi, questions: { createMany: { data: bank.questions.map(({ definition, definitionVi, ...q }) => ({ ...q, definition: json(definition), definitionVi: json(definitionVi) })) } } } },
      });
    };
    addAssessment("SECTION_REVIEW", `${module.id}-review`, [teaching[i]!]);
    if (module.id === placement.midtermModuleId) addAssessment("MIDTERM", `${ethicsId}-midterm`, teaching.slice(0, i + 1));
    if (module.id === placement.finalModuleId) {
      addAssessment("FINAL", `${ethicsId}-final`, teaching);
      sessions.push({ id: ethicsCapstoneId, order: sessions.length + 1, type: "PROJECT", title: "Capstone: code of conduct and compliance program", titleVi: "Đồ án: Bộ quy tắc ứng xử và chương trình tuân thủ", content: ethicsProject[0], contentVi: ethicsProject[1], estimatedMinutes: 150 });
    }
    return { ...module, sessions: { create: sessions } };
  });
}

export async function provisionProfessionalEthics(tx: Prisma.TransactionClient, authorId?: string) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + ethicsId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: release } })) return false;
  // Avoid replacing an independently created course or a previously managed draft.
  if (await tx.course.findFirst({ where: { OR: [{ id: ethicsId }, { title: ethicsTitle[0] }, { titleVi: ethicsTitle[1] }] }, select: { id: true } })) return false;
  await tx.course.create({ data: {
    id: ethicsId, authorId, isPublished: false, title: ethicsTitle[0], titleVi: ethicsTitle[1], level: "INTERMEDIATE", learnIcon: "regulation",
    description: ethicsDescription[0], descriptionVi: ethicsDescription[1], modules: { create: buildEthicsModules() },
    enrollmentCodes: { create: { label: "Default enrollment code", code: createEnrollmentCode() } },
  } });
  await validateCourseAssessments(tx, ethicsId);
  await tx.course.update({ where: { id: ethicsId }, data: { isPublished: true } });
  await tx.learnProvisioning.create({ data: { key: release } });
  return true;
}
