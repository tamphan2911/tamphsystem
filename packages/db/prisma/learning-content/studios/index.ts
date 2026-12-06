import { scienceStudios } from "./data-science";
import { macroStudios, microStudios } from "./economics";
import { financeStudios } from "./python-finance";
import { researchStudios } from "./research";
import { labData, studioSessions } from "./model";
import { studioVideos } from "./videos";
import { completedUELCourses } from "../uel";

export const studiocurricula = {
  finance: financeStudios,
  science: scienceStudios,
  micro: microStudios,
  macro: macroStudios,
  research: researchStudios,
} as const;

const catalogue = Object.values(studiocurricula).flatMap((sections) =>
  sections.flatMap((section) => [...section]),
);
const labs = new Map(
  [
    ...catalogue,
    ...completedUELCourses.flatMap(({ materials }) =>
      materials.map(({ studio }) => studio),
    ),
  ].map((item) => [item.id, item]),
);

export function studyLab(key: string) {
  const item = labs.get(key);
  return item ? labData(item) : undefined;
}

export const studyLabCatalog = [...labs.values()];

export function studioBlock(item: Parameters<typeof studioSessions>[0]) {
  const sessions = studioSessions(item);
  return [sessions[0]!, ...(studioVideos[item.id] ?? []), ...sessions.slice(1)];
}
