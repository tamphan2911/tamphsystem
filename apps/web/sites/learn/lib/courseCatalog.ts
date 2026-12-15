import type { CourseLevel, LearnProgram } from "@repo/db";
import { programOrder, programs } from "../../../../../packages/db/prisma/learning-content/programs";
import type { LearnLanguage } from "./language";

export { programOrder, programs };

export type CatalogLayout = "grid" | "list";
export const catalogSorts = { recent: "Recently updated", title: "Title A–Z", program: "By program" } as const;
export type CatalogSort = keyof typeof catalogSorts;
export type CatalogPrograms = { program?: LearnProgram; sort?: CatalogSort };

export function catalogSort(value: unknown): CatalogSort {
  return typeof value === "string" && Object.hasOwn(catalogSorts, value) ? value as CatalogSort : "recent";
}

export function catalogProgram(value: unknown): LearnProgram | undefined {
  return programOrder.find((program) => programs[program].slug === value);
}

export function readCoursePrograms(form: FormData): LearnProgram[] | undefined {
  if (!form.has("programs-present")) return;
  const selected = form.getAll("program");
  if (selected.some((slug) => !catalogProgram(slug))) throw new Error("Select an available training program.");
  return programOrder.filter((program) => selected.includes(programs[program].slug));
}

const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{M}+/gu, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();

export function catalogMatches(course: { title: string; titleVi: string | null; description: string | null; descriptionVi: string | null; programs: LearnProgram[] }, query: string) {
  const phrase = normalize(query);
  if (!phrase) return !query.trim();
  const labels = course.programs.flatMap((id) => {
    const program = programs[id];
    return [program.en, program.vi, program.slug, ...program.aliases];
  });
  return [course.title, course.titleVi, course.description, course.descriptionVi, ...labels].some((text) => text && normalize(text).includes(phrase));
}

export function sortCatalog<T extends { title: string; titleVi: string | null; programs: LearnProgram[] }>(courses: T[], sort: CatalogSort, language: LearnLanguage) {
  if (sort === "recent") return courses;
  const title = (course: T) => (language === "vi" ? course.titleVi : null) || course.title;
  const priority = (course: T) => {
    const index = programOrder.findIndex((id) => course.programs.includes(id));
    return index === -1 ? programOrder.length : index;
  };
  const collator = new Intl.Collator(language, { numeric: true });
  return [...courses].sort((a, b) => (sort === "program" ? priority(a) - priority(b) : 0) || collator.compare(title(a), title(b)));
}

export function catalogLayout(value: unknown): CatalogLayout {
  return value === "list" ? "list" : "grid";
}

export function catalogHref(
  view: "all" | "mine",
  query: string,
  level?: CourseLevel,
  layout: CatalogLayout = "grid",
  { program, sort }: CatalogPrograms = {},
) {
  const params = new URLSearchParams();
  if (view === "mine") params.set("view", "mine");
  if (query) params.set("q", query);
  if (level) params.set("level", level);
  if (layout === "list") params.set("layout", layout);
  if (program) params.set("program", programs[program].slug);
  if (sort && sort !== "recent") params.set("sort", sort);
  return params.size ? `/courses?${params}` : "/courses";
}

export function splitCourseDescription(description?: string | null) {
  const text = description?.trim() ?? "";
  const boundary = /\r?\n[ \t]*\r?\n/.exec(text);
  return boundary
    ? {
        summary: text.slice(0, boundary.index),
        overview: text.slice(boundary.index + boundary[0].length).trim(),
      }
    : { summary: text, overview: "" };
}
