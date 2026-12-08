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
  if (!item) return;
  const data = labData(item);
  if (key !== "uel-finance-r-r-basics") return data;
  const scenarios = ["Phí 2 nghìn đồng", "Phí 4 nghìn đồng", "Tài khoản khác"];
  const fields = [
    "Số dư đầu kỳ (nghìn đồng)",
    "Lãi suất một kỳ (%)",
    "Phí cuối kỳ (nghìn đồng)",
  ];
  return {
    ...data,
    metric: [data.metric[0], "Số dư cuối kỳ (nghìn đồng)"] as const,
    rule: [
      data.rule[0],
      "Tính lãi trên số dư đầu kỳ, cộng lãi rồi trừ phí cuối kỳ.",
    ] as const,
    scenarios: data.scenarios.map(({ label, inputs, value }, index) => ({
      label: [label[0], scenarios[index]!] as const,
      inputs: inputs.map(([name, amount], i): (typeof inputs)[number] => [
        [name[0], fields[i]!],
        amount,
      ]),
      value,
    })),
  };
}

export const studyLabCatalog = [...labs.values()];

export function studioBlock(item: Parameters<typeof studioSessions>[0]) {
  const sessions = studioSessions(item);
  return [sessions[0]!, ...(studioVideos[item.id] ?? []), ...sessions.slice(1)];
}
