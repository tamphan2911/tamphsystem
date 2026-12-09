import type { Text } from "./types";

export const p = (en: string, vi: string): Text => [en, vi];
export type MiningMiniLab = {
  method: Text;
  inputs: Text;
  walkthrough: Text;
  task: Text;
  solution: Text;
};
