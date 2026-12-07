import { pair, topic } from "../studios/model";
import type { VisualPlan } from "../studios/visuals";
import { concept, type Text, type ModuleMaterial } from "./types";

type Inputs = ReturnType<ModuleMaterial["samples"]>;
type Metric = {
  name: Text;
  definition: Text;
  labels: readonly [Text, Text, Text, Text];
  rule: Text;
  interpretation: Text;
  examples: readonly [Inputs, Inputs, Inputs];
  calculate: (...inputs: Inputs) => number;
  samples: ModuleMaterial["samples"];
  python?: string;
  visual?: VisualPlan;
};

export const p = pair;

export function decisionTopic(
  key: string,
  title: Text,
  definition: Text,
  mechanism: Text,
  example: Text,
  boundary: Text,
  scenario: Text,
  action: Text,
  mistake: Text,
  evidence: Text,
) {
  return concept(
    key,
    title,
    definition,
    mechanism,
    example,
    boundary,
    action,
    mistake,
    scenario,
    p(`${action[0]} ${evidence[0]}`, `${action[1]} ${evidence[1]}`),
    evidence,
  );
}

export function moduleBuilder(family: string) {
  return (
    key: string,
    topics: ModuleMaterial["topics"],
    cases: ModuleMaterial["case"],
    metric: Metric,
    extras: Pick<
      ModuleMaterial,
      "reading" | "video" | "localLabs" | "structuredReadings" | "workshops"
    > = {},
  ): ModuleMaterial => {
    const [baseline, controlled, independent] = metric.examples;
    const [a, b, c, result] = metric.labels;
    return {
      key,
      topics,
      case: cases,
      samples: metric.samples,
      ...extras,
      studio: {
        ...topic(
          `uel-${family}-${key}`,
          metric.name,
          metric.definition,
          [a[0], b[0], c[0], result[0]],
          [a[1], b[1], c[1], result[1]],
          metric.rule,
          [
            [p("Reference case", "Trường hợp chuẩn"), baseline],
            [p("Change one input", "Đổi một đầu vào"), controlled],
            [p("Independent case", "Tình huống tự luyện"), independent],
          ],
          metric.interpretation,
          metric.calculate,
          metric.python,
        ),
        visual: metric.visual,
      },
    };
  };
}
