import { PrismaClient } from "@prisma/client";
import { sectionOpenings } from "../packages/db/prisma/learning-content/section-openings";
import { openingNotesPath } from "../packages/db/prisma/learning-content/section-openings/model";
import { theoryTargets } from "../packages/db/prisma/learning-content/theory-depth";
import {
  depthReadingPath,
  type TheoryTarget,
} from "../packages/db/prisma/learning-content/theory-depth/model";

const p = (en: string, vi: string) => [en, vi] as const;
const existing = new Map<string, TheoryTarget[]>();
for (const target of theoryTargets) {
  const list = existing.get(target.moduleId) ?? [];
  list.push(target);
  existing.set(target.moduleId, list);
}

async function main() {
  const url = process.env.LEARN_READING_CATALOG_DATABASE_URL;
  if (!url || new URL(url).hostname !== "127.0.0.1")
    throw new Error("Use a seeded local catalog only.");
  const db = url ? new PrismaClient({ datasourceUrl: url }) : null;
  const metadata = new Map<
    string,
    { title: readonly [string, string]; course: readonly [string, string] }
  >();
  const subsections = new Map<string, readonly [string, string][]>();
  const unitSubsections = new Map<
    string,
    Array<{
      title: readonly [string, string];
      content: readonly [string, string];
      detail?: readonly [string, string];
    }>
  >();
  const clean = (value: string) =>
    value
      .replace(/\[(.*?)\]\([^)]*\)/g, "$1")
      .replace(/\*\*|\x60/g, "")
      .trim();
  const lead = (content: string | null) =>
    (content ?? "")
      .split(/\r?\n\r?\n/)
      .map((text) => text.trim())
      .filter(
        (text) =>
          /^[\p{L}]/u.test(text) &&
          text.length >= 130 &&
          text.length < 950 &&
          !/\b(Read more|Read this|Temporarily|Further reference|download|Tải xuống|Đọc thêm)\b/i.test(
            text,
          ),
      )
      .map(clean);
  try {
    if (db) {
      const courses = await db.course.findMany({
        where: { isPublished: true },
        select: {
          title: true,
          titleVi: true,
          modules: {
            select: {
              id: true,
              title: true,
              titleVi: true,
              sessions: {
                orderBy: { order: "asc" },
                where: { type: "LESSON_TEXT", assessmentKind: null },
                select: {
                  id: true,
                  title: true,
                  titleVi: true,
                  content: true,
                  contentVi: true,
                },
              },
            },
          },
        },
      });
      for (const course of courses)
        for (const unit of course.modules) {
          metadata.set(unit.id, {
            title: p(unit.title, unit.titleVi ?? unit.title),
            course: p(course.title, course.titleVi ?? course.title),
          });
          for (const session of unit.sessions) {
            const en = lead(session.content),
              vi = lead(session.contentVi);
            if (en.length && vi.length) {
              const paragraphs = en
                .slice(0, 2)
                .flatMap((paragraph, index) =>
                  vi[index] ? [p(paragraph, vi[index]!)] : [],
                );
              subsections.set(session.id, paragraphs);
              const rows = unitSubsections.get(unit.id) ?? [];
              if (
                !/practice|solution|workshop|worked|introduction|brief/.test(
                  session.id,
                )
              )
                rows.push({
                  title: p(session.title, session.titleVi ?? session.title),
                  content: paragraphs[0]!,
                  detail: paragraphs[1],
                });
              unitSubsections.set(unit.id, rows);
            }
          }
        }
    }
  } finally {
    await db?.$disconnect();
  }
  const fallback = (id: string) =>
    id
      .split("-")
      .map((word) => word[0]?.toUpperCase() + word.slice(1))
      .join(" ");
  const labels = (
    course: string,
    unit: string,
    title: readonly [string, string],
  ) =>
    metadata.get(unit) ?? {
      title,
      course: p(fallback(course), fallback(course)),
    };
  const otherConcepts = (unit: string, authoredHeading?: string) => {
    const concepts = (existing.get(unit) ?? [])
      .filter(
        (item) =>
          item.type === "LESSON_TEXT" &&
          !item.visual?.openingReading &&
          item.note[0][0] !== authoredHeading,
      )
      .slice(0, 5)
      .map(({ id, note: [title, content, boundary] }) => ({
        title,
        content,
        boundary,
        detail: subsections
          .get(id)
          ?.find((pair) => pair[0] !== content[0] && pair[0] !== boundary[0]),
      }));
    return concepts.length >= 3
      ? concepts
      : [...concepts, ...(unitSubsections.get(unit) ?? []).slice(0, 4)];
  };

  const files = [
    ...Object.entries(sectionOpenings).flatMap(([course, units]) =>
      Object.entries(units)
        .filter(([, plan]) => !plan.readings?.length)
        .flatMap(([key, plan]) => {
          const unit = course + "-" + key;
          return [0, 1].map((lang) => ({
            lang,
            path: openingNotesPath(course, key, lang as 0 | 1),
            ...labels(course, unit, plan.title),
            reading: plan.title,
            objective: plan.objective,
            theory: plan.theory,
            comparison: plan.comparison,
            example: plan.example,
            practice: plan.practice,
            next: plan.next,
            reference: plan.reference,
            concepts: otherConcepts(unit, plan.theory[0]?.[0][0]).slice(0, 3),
          }));
        }),
    ),
    ...theoryTargets
      .filter((t) => t.visual?.openingReading)
      .flatMap((t) => {
        const { title, example, check, reference } = t.visual!.openingReading!;
        const [heading, concept, boundary] = t.note;
        return [0, 1].map((lang) => ({
          lang,
          path: depthReadingPath(t, lang as 0 | 1),
          ...labels(t.courseId, t.moduleId, title),
          reading: title,
          theory: [[heading, concept]],
          boundary,
          example,
          practice: [check],
          concepts: otherConcepts(t.moduleId, heading[0]),
          reference: { name: reference[0], url: reference[1] },
        }));
      }),
  ];
  if (files.length !== new Set(files.map(({ path }) => path)).size)
    throw new Error("Duplicate PDF paths");
  console.log(JSON.stringify(files));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
