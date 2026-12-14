import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { PrismaClient } from "@prisma/client";
import type { Root, RootContent } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { withCodingLessonSupport } from "../packages/db/prisma/learning-content/coding-lesson-support";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import { withInvestmentRemaster } from "../packages/db/prisma/learning-content/financial-investment/remaster";
import { financialInvestmentId } from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  rVisualizationModuleId,
  withoutLegacyVisualizationReferences,
} from "../packages/db/prisma/learning-content/uel/r-visualization-section";
import {
  lessonQuality,
  localResource,
  type Signal,
} from "./learn-quality-metrics";

const markdown = unified().use(remarkParse).use(remarkGfm);
const publicDir = resolve("apps/web/public");
const teaching = new Set([
  "LESSON_TEXT",
  "LESSON_INTRODUCTION",
  "LESSON_EXPLORATION",
]);
const courseId = process.argv
  .find((arg) => arg.startsWith("--course="))
  ?.slice(9);
const details = process.argv.includes("--sessions");
const db = new PrismaClient();

function visit(
  nodes: (Root | RootContent)[],
  fn: (node: Root | RootContent) => void,
) {
  for (const node of nodes) {
    fn(node);
    if ("children" in node) visit(node.children as RootContent[], fn);
  }
}

function measure(body: string | null) {
  const fields = {
    words: 0,
    prose: 0,
    headings: 0,
    visual: 0,
    answers: 0,
    runnableBlocks: 0,
    links: new Set<string>(),
  };
  for (const block of readingBlocks(body)) {
    if (block.kind === "directive") {
      fields.visual++;
      continue;
    }
    if (block.kind === "answer") fields.answers++;
    visit([markdown.parse(block.content) as Root], (node) => {
      if ("url" in node && typeof node.url === "string")
        fields.links.add(node.url);
      if (block.kind === "answer") return;
      if (node.type === "text")
        fields.words +=
          node.value.match(/\p{L}[\p{L}\p{M}'’-]*/gu)?.length ?? 0;
      if (node.type === "paragraph") fields.prose++;
      if (node.type === "heading") fields.headings++;
      if (
        node.type === "table" ||
        node.type === "image" ||
        node.type === "imageReference"
      )
        fields.visual++;
      if (node.type === "code") fields.runnableBlocks++;
    });
  }
  return fields;
}

async function audit() {
  const courses = await db.course.findMany({
    where: { isPublished: true, ...(courseId ? { id: courseId } : {}) },
    orderBy: { id: "asc" },
    select: {
      id: true,
      title: true,
      modules: {
        orderBy: { order: "asc" },
        select: {
          id: true,
          sessions: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              title: true,
              titleVi: true,
              type: true,
              assessmentKind: true,
              content: true,
              contentVi: true,
              initialCode: true,
              resourceUrl: true,
            },
          },
        },
      },
    },
  });
  if (!courses.length)
    throw new Error("No matching published courses in this database.");
  const findings = courses.map(({ id, title, modules }) => {
    const library = courseReadingsWithNotes(
      id,
      modules.map((module) => module.id),
      title,
    );
    const missing = new Map<string, Set<string>>();
    const check = (url: string, owner: string) => {
      const resource = localResource(url);
      if (resource && !existsSync(resolve(publicDir, "." + resource))) {
        if (!missing.has(resource)) missing.set(resource, new Set());
        missing.get(resource)!.add(owner);
      }
    };
    for (const group of library.groups) {
      for (const { pdf, source } of group.items) {
        for (const file of typeof pdf === "string" ? [pdf] : (pdf ?? []))
          check(file, "sidebar:" + group.id);
        if (source) check(source, "sidebar:" + group.id);
      }
    }
    const rows = modules.flatMap((module) =>
      module.sessions.map((row) => {
        const langBody = (lang: 0 | 1) => {
          const original = lang ? row.contentVi : row.content;
          const base =
            original && id === financialInvestmentId
              ? withInvestmentRemaster(module.id, row.id, original, lang)
              : original;
          const localized =
            module.id === rVisualizationModuleId && base
              ? withoutLegacyVisualizationReferences(base, lang)
              : withAuditedEconomicsReading(id, module.id, row.id, base, lang);
          return withCodingLessonSupport(
            id,
            module.id,
            row.id,
            row.initialCode,
            localized,
            lang,
          );
        };
        const en = measure(langBody(0));
        const vi = measure(langBody(1));
        for (const link of new Set([
          ...en.links,
          ...vi.links,
          ...(row.resourceUrl ? [row.resourceUrl] : []),
        ]))
          check(link, row.id);
        const counted = teaching.has(row.type) && !row.assessmentKind;
        const signals = lessonQuality({
          counted,
          en,
          vi,
          hasEnTitle: !!row.title.trim(),
          hasViTitle: !!row.titleVi?.trim(),
          hasEnContent: !!row.content?.trim(),
          hasViContent: !!row.contentVi?.trim(),
          isIntro: row.type === "LESSON_INTRODUCTION",
        });
        return {
          id: row.id,
          type: row.type,
          counted,
          words: [en.words, vi.words],
          hasVisual: en.visual > 0 && vi.visual > 0,
          visual: [en.visual, vi.visual],
          headings: [en.headings, vi.headings],
          answerPanels: [en.answers, vi.answers],
          pdf: [...new Set([...en.links, ...vi.links])].filter((url) =>
            /\.pdf(?:$|[?#])/i.test(url),
          ),
          signals,
        };
      }),
    );
    const counts: Partial<Record<Signal, number>> = {};
    for (const { signals } of rows)
      for (const flag of signals) counts[flag] = (counts[flag] ?? 0) + 1;
    return {
      id,
      sessions: rows.length,
      proseLessons: rows.filter((r) => r.counted).length,
      withVisualInBothLanguages: rows.filter((r) => r.counted && r.hasVisual)
        .length,
      mainTextbook: library.book?.title ?? null,
      sidebarPdfGroups: library.groups
        .filter(({ items }) => items.some(({ pdf }) => pdf))
        .map(({ id }) => id),
      sessionsWithInlinePdf: rows.filter((r) => r.pdf.length).length,
      missingLocalResources: Object.fromEntries(
        [...missing].map(([key, owners]) => [key, [...owners]]),
      ),
      signals: counts,
      ...(details ? { rows } : {}),
    };
  });
  console.log(JSON.stringify(findings, null, 2));
}

audit()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
