import docs from "./uel/python-finance-excerpts.json";
import py4e from "./python-finance-lessons/textbook-excerpts.json";
import type { Text } from "./coding-companions";

export const masterclassId = "bc783908-9b23-4c03-af46-46f6af2c7d4a";
export const masterclassBook = "https://jakevdp.github.io/PythonDataScienceHandbook/";
export const legacyScienceIds = {
  welcome: "26126b76-05cb-4d16-85a5-ca3d32379d6b",
  video: "a65aa86a-e329-4662-a822-8f1bdc1cef2d",
  hello: "57d09394-4987-4bca-9141-43b9587e37c1",
} as const;

export const masterclassSections = [
  { key: "profile", id: "a5ef3113-4e2a-47de-bccc-a8b721d0e21e", total: 39, opening: legacyScienceIds.welcome, video: "Z1Yd7upQsXY" },
  { key: "numpy", id: "9cdba306-b2ce-424c-81a6-a1e602023086", total: 35, opening: "python-data-science-numpy-guided-trace", video: null },
  { key: "pandas", id: "a8725f71-63e3-4039-8e93-3340cab11ce2", total: 37, opening: "python-data-science-pandas-guided-trace", video: "qy0fDqoMJx8" },
  { key: "audit", id: "ef0fe0a2-7b2b-4026-b128-89552f55350a", total: 52, opening: "python-data-science-audit-guided-trace", video: "9H6muyZjms0" },
] as const;
export type ScienceSection = typeof masterclassSections[number]["key"];

type Reading = { label: Text; source: string; href: string };
function textbook(id: string): Reading {
  const row = py4e.excerpts.find(({ slug }) => slug === `py4e-${id}`)!;
  return { label: [row.label[0]!, row.label[1]!], source: row.online, href: `/course-materials/further-reading/${row.slug}.pdf` };
}
function technical(id: string): Reading {
  const row = docs.excerpts.find((item) => item.id === id)!;
  return { label: [row.label[0]!, row.label[1]!], source: row.source, href: `/course-materials/further-reading/python-docs-${id}.pdf` };
}

export const scienceDownloads = {
  program: textbook("programs"),
  functions: textbook("functions"),
  values: textbook("values"),
  conditions: textbook("conditions"),
  lists: textbook("lists"),
  preparation: {
    label: ["North: Collating and cleaning source data (pp. 26–28)", "North: Ghép và làm sạch dữ liệu nguồn (tr. 26–28)"],
    href: "/course-materials/further-reading/data-mining-north-preparation.pdf",
    source: "https://docs.rapidminer.com/2026.0/resources/pdf/DataMiningForTheMasses.pdf#page=38",
  } satisfies Reading,
  broadcast: technical("broadcasting"),
  merge: technical("merge-keys"),
  plot: technical("line-plot"),
};
export const scienceTextbookFor = (path: string) => masterclassBook + path + ".html";

export const scienceOnline = {
  notebook: ["01.01-help-and-documentation", ["Ch. 1: Finding help in IPython", "Chương 1: Tra cứu trợ giúp trong IPython"]],
  arrays: ["02.02-the-basics-of-numpy-arrays", ["Ch. 2: Array attributes, indexing and shape", "Chương 2: Thuộc tính, chỉ số và hình dạng mảng"]],
  aggregates: ["02.04-computation-on-arrays-aggregates", ["Ch. 2: Aggregations and axes", "Chương 2: Phép tổng hợp và trục"]],
  broadcast: ["02.05-computation-on-arrays-broadcasting", ["Ch. 2: Broadcasting", "Chương 2: Broadcasting"]],
  masks: ["02.06-boolean-arrays-and-masks", ["Ch. 2: Comparisons and Boolean masks", "Chương 2: So sánh và mặt nạ Boolean"]],
  missing: ["03.04-missing-values", ["Ch. 3: Handling missing data", "Chương 3: Xử lý dữ liệu thiếu"]],
  join: ["03.07-merge-and-join", ["Ch. 3: Merge and join", "Chương 3: Ghép bảng theo khóa"]],
  grouping: ["03.08-aggregation-and-grouping", ["Ch. 3: Grouping and aggregation", "Chương 3: Chia nhóm và tổng hợp"]],
  pivot: ["03.09-pivot-tables", ["Ch. 3: Pivot tables", "Chương 3: Bảng xoay"]],
  lines: ["04.01-simple-line-plots", ["Ch. 4: Simple line plots", "Chương 4: Biểu đồ đường cơ bản"]],
  histogram: ["04.05-histograms-and-binnings", ["Ch. 4: Histograms and bins", "Chương 4: Histogram và khoảng chia"]],
} satisfies Record<string, readonly [string, Text]>;
type TopicSource = [keyof typeof scienceOnline, (keyof typeof scienceDownloads)?];

export const scienceTopicSources: Record<string, TopicSource> = {
  grain: ["join", "preparation"], parse: ["missing", "values"], constraints: ["masks", "conditions"],
  "signed-gap": ["aggregates", "values"], coverage: ["grouping"], quantiles: ["aggregates", "lists"],
  shape: ["arrays"], axis: ["aggregates"], "mask-boundary": ["masks"], broadcast: ["broadcast", "broadcast"],
  clipping: ["masks"], "nan-mean": ["missing"], "group-count": ["grouping"], "join-fanout": ["join", "merge"],
  "weighted-groups": ["grouping"], pivot: ["pivot"], "unique-keys": ["join", "merge"], "derived-margin": ["grouping"],
  drift: ["lines", "plot"], "event-grain": ["grouping"], flows: ["aggregates"], resolution: ["grouping"],
  "missing-envelope": ["missing"], "outlier-impact": ["histogram"], "version-delta": ["join"],
  "relative-magnitude": ["masks", "conditions"], "privacy-cells": ["pivot"],
};

export const scienceOpeningReadings = {
  profile: { online: "notebook", downloads: ["program", "preparation"] },
  numpy: { online: "arrays", downloads: ["broadcast"] },
  pandas: { online: "grouping", downloads: ["merge"] },
  audit: { online: "lines", downloads: ["plot"] },
} satisfies Record<ScienceSection, { online: keyof typeof scienceOnline; downloads: (keyof typeof scienceDownloads)[] }>;
