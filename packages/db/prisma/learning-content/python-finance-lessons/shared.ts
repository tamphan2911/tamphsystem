import type { Prisma, SessionType } from "@prisma/client";

type SessionFields = Omit<
  Prisma.SessionUncheckedCreateInput,
  "id" | "moduleId" | "order"
>;

export type Lesson = SessionFields & { key: string };
export type ModulePlan = readonly (Lesson | "overview" | "lab" | "exercise")[];
export const materials = "/course-materials/python-finance";

export function reading(
  key: string,
  title: string,
  content: string,
  type: SessionType = "LESSON_TEXT",
): Lesson {
  return { key, title, type, content: content.trim() };
}

export function document(
  key: string,
  title: string,
  content: string,
  resourceUrl?: string,
): Lesson {
  return { ...reading(key, title, content, "LESSON_DOCUMENT"), resourceUrl };
}

export function video(
  key: string,
  title: string,
  videoUrl: string,
  content: string,
): Lesson {
  return { ...reading(key, title, content, "LESSON_VIDEO"), videoUrl };
}

export function lab(
  key: string,
  title: string,
  content: string,
  initialCode: string,
  expectedOutput: string,
): Lesson {
  return {
    ...reading(key, title, content, "EXERCISE_CODING"),
    codingLanguage: "python",
    initialCode,
    expectedOutput,
  };
}

export const py = (source: string) =>
  "\n```python\n" + source.trim() + "\n```\n";
export const output = (text: string) => "\n```text\n" + text.trim() + "\n```\n";
