import { bi, type LocalText } from "../fields";

export type ReportPart = { title: LocalText; body: LocalText };
export const part = (en: string, vi: string, text: string, vietnamese: string): ReportPart => ({ title: bi(en, vi), body: bi(text, vietnamese) });
export type Demo = {
  title: LocalText;
  kind: "growth" | "reconcile" | "ratio" | "variance" | "dupont" | "spread" | "divergence";
  columns: readonly LocalText[];
  sample?: string;
  source: { title: LocalText; href: string };
  status: LocalText;
  result: LocalText;
  unit: LocalText;
};
export type DetailedThesis = {
  proxy: readonly ReportPart[];
  novelty: readonly ReportPart[];
  vietnam: readonly ReportPart[];
  replication: readonly ReportPart[];
  extension: readonly ReportPart[];
  application: readonly ReportPart[];
  demo: Demo;
};
