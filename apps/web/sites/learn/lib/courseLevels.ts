import type { CourseLevel } from "@repo/db";

export const courseLevels = ["BASIC", "INTERMEDIATE", "ADVANCED"] as const;
export const courseLevelLabels: Record<CourseLevel, string> = {
  BASIC: "Basic",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

export function isCourseLevel(value: unknown): value is CourseLevel {
  return typeof value === "string" && Object.hasOwn(courseLevelLabels, value);
}
