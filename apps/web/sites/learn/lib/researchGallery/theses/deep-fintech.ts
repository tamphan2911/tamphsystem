import { bankingStudies } from "./deep-banking";
import { marketStudies } from "./deep-markets";
import { panelStudies } from "./deep-panels";
import type { DetailedThesis } from "./deep-model";

export const detailedFintech: Readonly<Partial<Record<string, DetailedThesis>>> = {
  ...bankingStudies, ...marketStudies, ...panelStudies,
};
