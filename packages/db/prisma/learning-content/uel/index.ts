import { dataMiningModules } from "./data-mining";
import { dataModels } from "./basic-data-models";
import { dataStatistics } from "./basic-data-statistics";
import { dataWorkflows } from "./basic-data-workflows";
import { financeRModules } from "./finance-r";
import { financePythonModules } from "./finance-python";
import { machineLearningModules } from "./machine-learning";
import { moduleLessons } from "./lessons";
import { outlineFor } from "./outlines";
import { appliedRByKey } from "./r-applied";
import {
  appliedBody,
  appliedCoding,
  appliedCompletion,
  appliedSlug,
} from "./r-applied/model";
import { rFoundationsLesson } from "./r-foundations-section";
import { rFoundationsExplorations } from "./r-foundations-explorations";
import {
  rReturnsExplorations,
  rReturnsIntroduction,
  rReturnsLesson,
} from "./r-returns-section";
import { rSectionIntroduction } from "./r-section-introductions";
import { rSeriesIntroduction, rSeriesLesson } from "./r-series-section";
import {
  rVisualizationIntroduction,
  rVisualizationLesson,
} from "./r-visualization-section";
import type { ModuleMaterial, Outline } from "./types";

// Only courses with completed chapter materials belong in this registry.
export const completedUELCourses: readonly {
  id: string;
  materials: readonly ModuleMaterial[];
}[] = [
  { id: "data-mining", materials: dataMiningModules },
  { id: "financial-software-r", materials: financeRModules },
  { id: "financial-software-python", materials: financePythonModules },
  { id: "machine-learning", materials: machineLearningModules },
  {
    id: "basic-data-analysis",
    materials: [...dataStatistics, ...dataModels, ...dataWorkflows],
  },
];

export function buildUelCourse(
  id: string,
  materials: readonly ModuleMaterial[],
  { legacy = false } = {},
) {
  const outline: Outline = outlineFor(id);
  if (materials.length !== outline.chapters.length)
    throw new Error(`Unfinished chapter materials for ${id}`);
  const modules = outline.chapters.map(([key, title], index) => {
    const material = materials[index];
    if (material?.key !== key || material.topics.length < 4)
      throw new Error(`Missing learning objectives for ${id}/${key}`);
    const extras =
      legacy || id !== "financial-software-r"
        ? []
        : key === "r-basics"
          ? rFoundationsExplorations
          : key === "r-structures"
            ? rReturnsExplorations
            : [];
    const sessions = moduleLessons(outline, material, index).map((session) => {
      if (legacy || id !== "financial-software-r") return session;
      const applied = appliedRByKey.get(key);
      if (applied) {
        const slug = appliedSlug(applied, session.key);
        const lesson = applied.lessons[slug]!;
        const content = appliedBody(applied, slug, 0);
        const contentVi = appliedBody(applied, slug, 1);
        const common = {
          key: session.key,
          type: session.type,
          title: lesson.title[0],
          titleVi: lesson.title[1],
          estimatedMinutes:
            lesson.minutes ?? (slug.endsWith("-concept") ? 19 : 21),
        };
        if (slug === "brief")
          return {
            key: session.key,
            ...rSectionIntroduction(outline, material, index),
            content,
            contentVi,
            estimatedMinutes: 12,
          };
        if (session.type === "LESSON_VIDEO")
          return {
            ...session,
            ...common,
            content: session.content + "\n\n" + content,
            contentVi: session.contentVi + "\n\n" + contentVi,
            estimatedMinutes: (session.estimatedMinutes ?? 10) + 12,
          };
        if (session.type === "EXERCISE_CODING")
          return { ...common, ...appliedCoding(applied) };
        return {
          ...common,
          content,
          contentVi,
          completionCheck: appliedCompletion(applied, slug),
        };
      }
      if (session.key === `${key}-brief`)
        return {
          key: session.key,
          ...(key === "r-structures"
            ? rReturnsIntroduction
            : key === "r-charts"
              ? rVisualizationIntroduction
              : key === "r-series"
                ? rSeriesIntroduction
                : rSectionIntroduction(outline, material, index)),
        };
      if (key === "r-structures")
        return {
          key: session.key,
          type: session.type,
          ...rReturnsLesson(session.key),
        };
      if (key === "r-charts")
        return {
          key: session.key,
          type: session.type,
          ...rVisualizationLesson(session.key),
        };
      if (key === "r-series")
        return {
          key: session.key,
          type: session.type,
          ...rSeriesLesson(session.key),
        };
      if (key !== "r-basics") return session;
      return {
        key: session.key,
        title: session.title,
        type: session.type,
        ...rFoundationsLesson(session.key),
      };
    });
    return {
      id: `${id}-${key}`,
      title: title[0],
      titleVi: title[1],
      sessions: sessions.flatMap((session) => [
        session,
        ...extras
          .filter(({ anchor }) => anchor === session.key)
          .map(({ session: extra }) => extra),
      ]),
      material,
    };
  });
  const sessionCount = modules.reduce(
    (sum, m) => sum + m.sessions.length + 1,
    2,
  );
  if (sessionCount < 150)
    throw new Error(`Not enough sessions to publish ${id}: ${sessionCount}`);
  return { outline, modules, sessionCount };
}
