import type { CommerceUnit, MetricAssessment, Ref } from "./model";
import type { Text } from "../coding-companions";
import type { ReadingPractice } from "../reading-structure";

export function specialist(
  key: string, title: Text, outcome: Text, orientation: Text, reading: Ref, readingFocus: Text,
  first: readonly [title: Text, theory: Text], second: readonly [title: Text, theory: Text],
  example: Text, practice: ReadingPractice, transfer: ReadingPractice, assessment: MetricAssessment,
  options: { sources?: readonly Ref[]; lab?: string } = {},
): CommerceUnit {
  return {
    key, title, outcome, orientation, reading, readingFocus,
    concepts: [
      { key: "concepts", title: first[0], theory: first[1], figure: specialistFigures[key] },
      { key: "decisions", title: second[0], theory: second[1] },
    ],
    example, practice, transfer, assessment, decisions: [], ...options,
  };
}

const specialistFigures: Record<string, string> = {
  "marketing-incrementality": "commerce-attribution-comparison",
  "storefront-payments": "commerce-payment-evidence",
  "operations-fulfillment": "commerce-fulfillment-flow",
  "operations-inventory": "commerce-inventory-position",
  "analytics-grain": "commerce-analytics-grain",
  "analytics-inference": "commerce-lift-interval",
};

export function metric(
  parameters: Text,
  prompt: Text,
  limitation: MetricAssessment["limitation"],
  compute: (scenario: number) => Omit<ReturnType<MetricAssessment["compute"]>, "audit">,
  audit: MetricAssessment["limitation"],
): MetricAssessment {
  return { parameters, prompt, limitation, compute: (scenario) => ({ ...compute(scenario), audit }) };
}

export const formatMetric = (value: number, l: 0 | 1) => new Intl.NumberFormat(l ? "vi-VN" : "en-US", { maximumFractionDigits: 3 }).format(value);
