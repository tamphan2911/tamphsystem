import { openingNotesPath } from "@repo/db/prisma/learning-content/section-openings/model";
import { sectionOpenings } from "@repo/db/prisma/learning-content/section-openings";
import { theoryTargets } from "@repo/db/prisma/learning-content/theory-depth";
import { depthReadingPath } from "@repo/db/prisma/learning-content/theory-depth/model";

export function originalCourseNotes(
  courseId: string,
  moduleIds: readonly string[],
) {
  const openings = Object.entries(sectionOpenings[courseId] ?? {})
    .filter(
      ([key, plan]) =>
        !plan.readings?.length && moduleIds.includes(courseId + "-" + key),
    )
    .map(([key, plan]) => ({
      label: plan.title,
      pdf: [
        openingNotesPath(courseId, key, 0),
        openingNotesPath(courseId, key, 1),
      ] as const,
    }));
  const byModule = new Map(
    theoryTargets
      .filter(
        (entry) => entry.courseId === courseId && entry.visual?.openingReading,
      )
      .map((entry) => [entry.moduleId, entry]),
  );
  return [
    ...openings,
    ...moduleIds.flatMap((id) => {
      const item = byModule.get(id);
      return item?.visual?.openingReading
        ? [
            {
              label: item.visual.openingReading.title,
              pdf: [
                depthReadingPath(item, 0),
                depthReadingPath(item, 1),
              ] as const,
            },
          ]
        : [];
    }),
  ];
}
