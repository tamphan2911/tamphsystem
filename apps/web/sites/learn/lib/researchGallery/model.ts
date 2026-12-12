import type { LocalText, ResearchField } from "./fields";

export type Resource = { title: string; href: string };
export type Paper = {
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi: string;
  setting: LocalText;
  takeaway: LocalText;
  role: "Vietnam evidence" | "International benchmark";
};

export type Access = "public" | "request" | "collect" | "license";
export type DataSource = Resource & { access: Access; use: LocalText };

type Output =
  | { status: "proposal"; deliverable: LocalText }
  | {
      status: "worked";
      result: LocalText;
      table: {
        columns: readonly LocalText[];
        rows: readonly (readonly LocalText[])[];
      };
    };

export type Topic = {
  slug: string;
  subfield: LocalText;
  title: LocalText;
  idea: LocalText;
  question: LocalText;
  objective: LocalText;
  scope: LocalText;
  sources: readonly [DataSource, ...DataSource[]];
  model: LocalText;
  steps: readonly [LocalText, LocalText, ...LocalText[]];
  output: Output;
  conclusion: LocalText;
  limit: LocalText;
  papers: readonly [Paper, ...Paper[]];
  replication?: readonly Resource[];
};

export type ResearchTopic = Topic & { field: ResearchField };

export const proposal = (deliverable: LocalText): Output => ({
  status: "proposal",
  deliverable,
});
