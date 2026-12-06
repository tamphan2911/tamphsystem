import type { CourseLevel } from "@repo/db";

export type CatalogLayout = "grid" | "list";

export function catalogLayout(value: unknown): CatalogLayout {
  return value === "list" ? "list" : "grid";
}

export function catalogHref(
  view: "all" | "mine",
  query: string,
  level?: CourseLevel,
  layout: CatalogLayout = "grid",
) {
  const params = new URLSearchParams();
  if (view === "mine") params.set("view", "mine");
  if (query) params.set("q", query);
  if (level) params.set("level", level);
  if (layout === "list") params.set("layout", layout);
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
