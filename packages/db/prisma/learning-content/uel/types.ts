import type { CourseLevel } from "@prisma/client";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { Studio } from "../studios/model";
import type { EconomicsSession } from "../economics-sessions";

export type Text = Bilingual;

export type Outline = {
  id: string;
  source: number;
  title: Text;
  level: CourseLevel;
  description: Text;
  prerequisite: Text;
  icon: string;
  chapters: readonly (readonly [key: string, title: Text, topics: Text])[];
};

export type Topic = {
  key: string;
  title: Text;
  definition: Text;
  mechanism: Text;
  example: Text;
  boundary: Text;
  boundaryHeading?: Text;
  decision: Text;
  distractor: Text;
  transfer: Text;
  resolution: Text;
  evidence: Text;
};

export const concept = (
  key: string,
  title: Text,
  definition: Text,
  mechanism: Text,
  example: Text,
  boundary: Text,
  decision: Text,
  distractor: Text,
  transfer: Text,
  resolution: Text,
  evidence: Text,
): Topic => ({
  key,
  title,
  definition,
  mechanism,
  example,
  boundary,
  decision,
  distractor,
  transfer,
  resolution,
  evidence,
});

export type LocalLab = {
  title: Text;
  setup: Text;
  task: Text;
  expected: Text;
  language: "python" | "r";
  code: string;
};

export type ModuleMaterial = {
  key: string;
  topics: readonly Topic[];
  studio: Studio;
  samples: (index: number) => readonly [number, number, number];
  r?: string;
  case: readonly [situation: Text, decision: Text, evidence: Text];
  reading?: readonly [title: string, href: string, focus: Text];
  video?: {
    title: Text;
    credit: string;
    id: string;
    minutes: number;
    focus: Text;
    summary: Text;
  };
  localLab?: LocalLab;
  localLabs?: readonly (LocalLab & { key: string })[];
  structuredReadings?: boolean;
  workshops?: readonly EconomicsSession[];
};
