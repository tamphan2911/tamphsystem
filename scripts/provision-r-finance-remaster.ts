import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import {
  rFinanceCodeTask,
  rFinanceCodeTests,
  rFinanceCourseId,
  rFinanceIntro,
} from "../packages/db/prisma/learning-content/uel/r-finance-remaster";
import { rFinanceReview } from "../packages/db/prisma/learning-content/uel/r-finance-review";
import {
  remasterRProse,
  rFinanceWorkedIntro,
} from "../packages/db/prisma/learning-content/uel/r-finance-wording";

const version = "r-finance-textbook-and-code-v1";

function applySubmission(body: string, task: string, lang: 0 | 1) {
  // Remove the retired starter's instructions without losing later supplements.
  const oldHeading = lang ? "Kiểm tra nhanh bằng R" : "Quick check in R";
  const remaining = body.replace(
    new RegExp(
      `^## ${oldHeading}[^\\S\\n]*\\n[\\s\\S]*?(?=^## |(?![\\s\\S]))`,
      "m",
    ),
    "",
  );
  return `${task}\n\n${remaining.trim()}`.trim();
}

function assessmentInstructions(body: string, lang: 0 | 1) {
  const retired = [
    [
      "The review records your responses in the timed question form. Use R for numerical work before entering the requested result.",
      "Use R for numerical work and enter the requested result in the timed form.",
    ],
    [
      "Bài ôn có giới hạn thời gian. Với câu hỏi tính toán, hãy chạy R trước rồi nhập kết quả theo yêu cầu của đề.",
      "Dùng R để tính rồi nhập kết quả theo yêu cầu vào bài làm.",
      "Nhập đúng đại lượng yêu cầu và chỉ làm tròn ở bước cuối.",
    ],
  ];
  for (const old of retired[lang]!) body = body.replace(old, "");
  const note = lang
    ? "Trong bài có câu hỏi đọc mã R, tìm lỗi hoặc chọn cách xử lý dữ liệu. Bạn không cần nhập kết quả tính tay. Để luyện viết mã, hãy làm bài nộp trong trình soạn thảo R của từng chương."
    : "This assessment asks you to read R code, diagnose mistakes or choose a way to handle the data. There are no numerical responses to enter. Use the R editor in each section to practice writing and submitting code.";
  return `${note}\n\n${body.trim()}`.trim();
}

export async function provisionRFinanceRemaster(tx: Prisma.TransactionClient) {
  if (await tx.learnProvisioning.findUnique({ where: { key: version } })) {
    const tests = rFinanceCodeTests("r-structures")!;
    // Upgrade only the unmodified first release, wherever it was installed.
    const previous = tests.completionTests.map((test) =>
      test.input === "5,4,-5"
        ? { input: "5,4,0", expectedOutput: "9.2" }
        : test,
    );
    await tx.session.updateMany({
      where: {
        moduleId: `${rFinanceCourseId}-r-structures`,
        type: "EXERCISE_CODING",
        initialCode: tests.initialCode,
        completionTests: { equals: previous },
      },
      data: { completionTests: tests.completionTests },
    });
    return;
  }
  if (
    !(await tx.course.findUnique({
      where: { id: rFinanceCourseId },
      select: { id: true },
    }))
  )
    return;

  const { modules } = buildUelCourse(rFinanceCourseId, financeRModules);
  const sessions = await tx.session.findMany({
    where: { module: { courseId: rFinanceCourseId } },
    include: { learnExercise: true, learnBank: { select: { id: true } } },
  });
  const byId = new Map(sessions.map((session) => [session.id, session]));
  const polish = (session: (typeof sessions)[number], lang: 0 | 1) =>
    remasterRProse((lang ? session.contentVi : session.content) ?? "", lang);

  for (const { id, material, sessions: stock } of modules) {
    const key = material.key;
    const sessionFor = (slug: string) =>
      byId.get(`${id}-${slug}`) ?? byId.get(`${rFinanceCourseId}-${slug}`);
    const intro = sessionFor(`${key}-brief`);
    if (intro) {
      await tx.session.update({
        where: { id: intro.id },
        data: {
          content: rFinanceIntro(
            rFinanceWorkedIntro(polish(intro, 0), key, 0),
            key,
            0,
          ),
          contentVi: rFinanceIntro(
            rFinanceWorkedIntro(polish(intro, 1), key, 1),
            key,
            1,
          ),
        },
      });
    }
    const exercise = stock.find(({ type }) => type === "EXERCISE_CODING");
    const coding = exercise && sessionFor(exercise.key);
    const tests = rFinanceCodeTests(key);
    if (coding && exercise && tests && "initialCode" in exercise) {
      const canonical =
        exercise.initialCode === coding.initialCode &&
        JSON.stringify(
          exercise.completionTests?.map(({ input, expectedOutput }) => [
            input,
            expectedOutput,
          ]),
        ) ===
          JSON.stringify(
            Array.isArray(coding.completionTests)
              ? coding.completionTests.map((test) =>
                  test && typeof test === "object" && !Array.isArray(test)
                    ? [test.input, test.expectedOutput]
                    : test,
                )
              : undefined,
          );
      if (canonical && !coding.expectedOutput) {
        await tx.session.update({
          where: { id: coding.id },
          data: {
            content: applySubmission(
              polish(coding, 0),
              rFinanceCodeTask(key, 0)!,
              0,
            ),
            contentVi: applySubmission(
              polish(coding, 1),
              rFinanceCodeTask(key, 1)!,
              1,
            ),
            initialCode: tests.initialCode,
            completionTests: tests.completionTests,
          },
        });
      } else {
        console.warn(
          `R remaster kept a customized coding exercise: ${coding.id}`,
        );
      }
    }
    for (const session of sessions) {
      if (
        session.moduleId !== id ||
        session.id === intro?.id ||
        session.id === coding?.id ||
        session.assessmentKind
      )
        continue;
      const contentVi = session.contentVi && polish(session, 1);
      if (contentVi !== session.contentVi)
        await tx.session.update({
          where: { id: session.id },
          data: { contentVi },
        });
    }
  }

  for (const session of sessions) {
    if (!session.assessmentKind || !session.learnBank || !session.learnExercise)
      continue;
    if (!validRules(session.learnExercise.blueprint))
      throw new Error(`Invalid rules: ${session.id}`);
    const { blueprint, questions } = rFinanceReview(
      session.id,
      session.learnExercise.blueprint,
    );
    await tx.learnBankQuestion.createMany({
      data: questions.map(({ definition, definitionVi, ...question }) => ({
        ...question,
        bankId: session.learnBank!.id,
        definition: definition as Prisma.InputJsonValue,
        definitionVi: definitionVi as Prisma.InputJsonValue,
      })),
      skipDuplicates: true,
    });
    await tx.learnExercise.update({
      where: { id: session.learnExercise.id },
      data: { blueprint },
    });
    await tx.session.update({
      where: { id: session.id },
      data: {
        content: assessmentInstructions(polish(session, 0), 0),
        contentVi: assessmentInstructions(polish(session, 1), 1),
      },
    });
  }
  await validateCourseAssessments(tx, rFinanceCourseId);
  await tx.learnProvisioning.create({ data: { key: version } });
}
