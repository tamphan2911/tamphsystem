import { isDeepStrictEqual } from "node:util";
import { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  courseIntroductions,
  formatCourseIntroduction,
} from "../packages/db/prisma/learning-content/course-introductions";
import { structuredReading } from "../packages/db/prisma/learning-content/structured-readings";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { dataMiningModules } from "../packages/db/prisma/learning-content/uel/data-mining";
import { dataMiningBank } from "../packages/db/prisma/learning-content/uel/data-mining-bank";
import {
  miningReadings,
  naturalMiningVietnamese,
} from "../packages/db/prisma/learning-content/uel/data-mining-readings";
import {
  miningIntroduction,
  miningSynthesis,
  miningWorkshop,
  type MiningSection,
} from "../packages/db/prisma/learning-content/uel/data-mining-workshops";
import { recalculateProvisionedProgress } from "./provision-course-assessments";
import { renameReadingSectionHeadings } from "./provision-reading-headings";

const courseId = "data-mining";
const rollout = "data-mining-desktop-workshops-v1";
const json = (value: unknown) => value as Prisma.InputJsonValue;
const oldPreparation = [
  "Basic statistics, familiarity with tables, and introductory Python are recommended. Some notebook examples require local packages.",
  "Nên biết thống kê cơ bản, đọc bảng dữ liệu và Python nhập môn. Một số ví dụ notebook cần cài thư viện trên máy.",
] as const;
const stockIntroduction = {
  ...courseIntroductions[courseId],
  preparation: oldPreparation,
};

function withoutOldReading(body: string, href: string) {
  const sections = body.split(/(?=^## )/m);
  const lonely = sections.findIndex(
    (part) =>
      /^## (?:Further reading(?: \(English\))?|Đọc thêm(?: \(tiếng Anh\))?)\n\n/.test(
        part,
      ) &&
      part.trim().split("\n\n").length === 2 &&
      part.includes("(" + href + ")"),
  );
  return lonely < 0
    ? body
    : sections
        .filter((_, index) => index !== lonely)
        .join("")
        .trimEnd();
}

export async function provisionDataMiningRemaster(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: rollout } }))
    return;
  const course = await tx.course.findUnique({
    where: { id: courseId },
    select: {
      title: true,
      description: true,
      descriptionVi: true,
      updatedAt: true,
      modules: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        include: {
          sessions: {
            orderBy: [{ order: "asc" }, { id: "asc" }],
            include: {
              learnExercise: true,
              learnBank: { select: { id: true } },
            },
          },
        },
      },
    },
  });
  if (!course) return;
  const { outline, modules } = buildUelCourse(courseId, dataMiningModules);
  if (
    course.modules.length !== modules.length ||
    course.modules.some((section, index) => section.id !== modules[index]?.id)
  ) {
    console.warn(
      "Data Mining remaster skipped: instructor module structure differs.",
    );
    return;
  }
  const data: Prisma.CourseUpdateInput = {};
  for (const [field, locale] of [
    ["description", 0],
    ["descriptionVi", 1],
  ] as const) {
    if (
      [
        outline.description[locale],
        formatCourseIntroduction(stockIntroduction, locale),
      ].includes(course[field] ?? "")
    ) {
      data[field] = formatCourseIntroduction(
        courseIntroductions[courseId],
        locale,
      );
    }
  }
  if (Object.keys(data).length) {
    await tx.course.update({
      where: { id: courseId },
      data: { ...data, updatedAt: course.updatedAt },
    });
  }

  for (const [index, section] of course.modules.entries()) {
    const stock = modules[index]!;
    const key = stock.material.key as MiningSection;
    const initial = stock.sessions.find((item) => item.key === key + "-brief")!;
    const baselineCode = stock.sessions.find(
      (item) => item.type === "EXERCISE_CODING",
    )!;
    const lookup = (id: string, sessionKey: string) =>
      id === courseId + "-" + sessionKey ||
      id === section.id + "-" + sessionKey;
    const { key: _, ...workshop } = miningWorkshop(key);
    let order = 0;
    let hasWorkshop = false;
    for (const session of section.sessions) {
      const { id } = session;
      const patch: Prisma.SessionUpdateInput = {};
      if (lookup(id, initial.key)) {
        const original = {
          id,
          title: initial.title,
          content: initial.content,
          contentVi: initial.contentVi,
          module: {
            id: section.id,
            order: section.order,
            course: { id: courseId, title: course.title },
          },
        };
        const structured = structuredReading(
          original,
          section.id + "-" + initial.key,
        );
        const updated = structured
          ? { ...original, content: structured[0], contentVi: structured[1] }
          : original;
        const candidates = [
          [original.content, original.contentVi],
          [
            renameReadingSectionHeadings(updated, 0),
            renameReadingSectionHeadings(updated, 1),
          ],
        ];
        const href = stock.material.reading?.[1];
        if (
          candidates.some(
            ([en, vi]) =>
              [en, href && en ? withoutOldReading(en, href) : en].includes(
                session.content,
              ) &&
              [vi, href && vi ? withoutOldReading(vi, href) : vi].includes(
                session.contentVi,
              ),
          )
        ) {
          Object.assign(patch, miningIntroduction(key), {
            completionCheck: Prisma.DbNull,
          });
        }
      }
      const original = stock.sessions.find((item) => lookup(id, item.key));
      if (original && original !== initial && session.type === "LESSON_TEXT") {
        const row = {
          id,
          title: original.title,
          content: original.content,
          contentVi: original.contentVi,
          module: {
            id: section.id,
            order: section.order,
            course: { id: courseId, title: course.title },
          },
        };
        const structured = structuredReading(row, id);
        const revised = structured
          ? { ...row, content: structured[0], contentVi: structured[1] }
          : row;
        const enStock =
          session.content === row.content ||
          session.content === renameReadingSectionHeadings(revised, 0);
        const viStock =
          session.contentVi === row.contentVi ||
          session.contentVi === renameReadingSectionHeadings(revised, 1);
        if (viStock && session.contentVi) {
          const next = naturalMiningVietnamese(session.contentVi);
          if (next !== session.contentVi) patch.contentVi = next;
        }
        const reading = miningReadings[key + "-" + original.key];
        if (enStock && viStock && reading) {
          const [citation, url, use] = reading;
          for (const [field, lang] of [
            ["content", 0],
            ["contentVi", 1],
          ] as const) {
            if (!session[field]?.includes(url)) {
              const body =
                typeof patch[field] === "string"
                  ? patch[field]
                  : session[field];
              patch[field] =
                (body ?? "").trimEnd() +
                "\n\n## " +
                (lang ? "Đọc thêm (tiếng Anh)" : "Further reading") +
                "\n\n" +
                citation +
                ". [Source](" +
                url +
                "). " +
                use[lang];
            }
          }
        }
      }
      if (
        !hasWorkshop &&
        lookup(id, baselineCode.key) &&
        "initialCode" in baselineCode &&
        session.initialCode === baselineCode.initialCode &&
        session.content === baselineCode.content &&
        session.contentVi === baselineCode.contentVi &&
        "completionTests" in baselineCode &&
        isDeepStrictEqual(session.completionTests, baselineCode.completionTests)
      ) {
        Object.assign(patch, workshop, {
          type: "LESSON_WORKSHOP",
          initialCode: null,
          expectedOutput: null,
          codingLanguage: null,
          completionTests: Prisma.DbNull,
        });
        hasWorkshop = true;
      } else if (
        !session.assessmentKind &&
        (session.type === "EXERCISE_CODING" ||
          lookup(id, key + "-notebook") ||
          [session.content, session.contentVi].some((body) =>
            body?.includes("\x60\x60\x60python"),
          ))
      ) {
        patch.type = "LESSON_EXPLORATION";
        const prior = session.initialCode
          ? "\n\n\x60\x60\x60python\n" + session.initialCode + "\n\x60\x60\x60"
          : "";
        if (prior) {
          patch.content = [session.content ?? "", prior].join("");
          patch.contentVi = [session.contentVi ?? "", prior].join("");
        }
      }
      if (!hasWorkshop && session.assessmentKind) {
        await tx.session.create({
          data: {
            ...workshop,
            id: section.id + "-no-code-workshop-v1",
            moduleId: section.id,
            order: ++order,
          },
        });
        hasWorkshop = true;
      }
      if (key === "text" && session.assessmentKind === "SECTION_REVIEW") {
        const { key: synthesisKey, ...synthesis } = miningSynthesis;
        await tx.session.create({
          data: {
            ...synthesis,
            id: section.id + "-" + synthesisKey,
            moduleId: section.id,
            order: ++order,
          },
        });
      }
      await tx.session.update({
        where: { id },
        data: { ...patch, order: ++order },
      });

      if (
        !session.assessmentKind ||
        !session.learnExercise ||
        !session.learnBank
      )
        continue;
      const scope =
        session.assessmentKind === "SECTION_REVIEW"
          ? [stock]
          : session.assessmentKind === "FINAL"
            ? modules
            : modules.slice(0, index + 1);
      const legacy = buildBank(id, scope, session.assessmentKind);
      if (
        !isDeepStrictEqual(session.learnExercise.blueprint, legacy.blueprint)
      ) {
        console.warn("Data Mining remaster kept custom assessment: " + id);
        continue;
      }
      const bank = dataMiningBank(id, legacy.blueprint, scope);
      await tx.learnBankQuestion.createMany({
        data: bank.questions.map(
          ({ definition, definitionVi, ...question }) => ({
            ...question,
            bankId: session.learnBank!.id,
            definition: json(definition),
            definitionVi: json(definitionVi),
          }),
        ),
      });
      await tx.learnBankQuestion.updateMany({
        where: {
          bankId: session.learnBank.id,
          id: { in: legacy.questions.map(({ id: oldId }) => oldId) },
        },
        data: { poolKey: "data-mining-previous" },
      });
      await tx.learnExercise.update({
        where: { id: session.learnExercise.id },
        data: { blueprint: bank.blueprint },
      });
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: rollout } });
}
