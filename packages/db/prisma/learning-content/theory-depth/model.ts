import type { SessionType } from "@prisma/client";
import type { EconomicsModelKey } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { p, type FigureText } from "../lesson-figures/model";
import { readingSection, type Locale } from "../reading-structure";

type Note = readonly [heading: FigureText, explanation: FigureText, boundary: FigureText];
type Item = readonly [suffix: string, note: Note, visual?: {
  figure?: string;
  lab?: EconomicsModelKey;
  type?: "LESSON_INTRODUCTION" | "LESSON_EXPLORATION" | "LESSON_INTERACTIVE" | "LESSON_WORKSHOP" | "LESSON_VIDEO" | "PROJECT";
  id?: string;
}];

export type TheoryTarget = {
  courseId: string;
  moduleId: string;
  id: string;
  type: SessionType;
  note: Note;
  visual?: Item[2];
};

export const note = (
  heading: FigureText,
  en: string,
  vi: string,
  limitEn: string,
  limitVi: string,
): Note => [heading, p(en, vi), p(limitEn, limitVi)];

export function sectionDepth(courseId: string, key: string, items: readonly Item[]) {
  const moduleId = `${courseId}-${key}`;
  return items.map(([suffix, note, visual]): TheoryTarget => ({
    courseId,
    moduleId,
    id: visual?.id ?? `${moduleId}-${suffix}`,
    type: visual?.type ?? (suffix === "introduction" ? "LESSON_INTRODUCTION" : "LESSON_TEXT"),
    note,
    visual,
  }));
}

export function modelNote(en: string, vi: string, explanation: string, translated: string, limits: string, translatedLimits: string) {
  return note(p(en, vi), explanation, translated, limits, translatedLimits);
}

export function expandTheory(body: string, target: TheoryTarget, lang: Locale) {
  const [heading, explanation, boundary] = target.note;
  const appendix = [
    readingSection(heading, `${explanation[lang]}\n\n${boundary[lang]}`, lang),
    target.visual?.figure && `::reading-figure ${target.visual.figure}`,
    target.visual?.lab && `::economics-lab ${target.visual.lab}`,
  ].filter(Boolean).join("\n\n");
  if (target.type === "LESSON_INTRODUCTION") {
    const before = body.search(/^## (Worked example|Ví dụ có lời giải)\s*$/m);
    if (before >= 0) {
      return `${body.slice(0, before).trimEnd()}\n\n${appendix}\n\n${body.slice(before)}`;
    }
  }
  return `${appendix}\n\n${body}`;
}
