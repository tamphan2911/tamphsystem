import type { Text } from "./types";

export type ModelCase = {
  title: Text;
  task: Text;
  explanation: Text;
  limitation: Text;
  reading: readonly [title: Text, source: string];
  solution: string;
  examples: readonly (readonly [input: unknown, expected: unknown])[];
  mistakes: readonly (readonly [expression: string, explanation: Text])[];
};

export const statisticalLearningPdf =
  "https://websites.umich.edu/~yuekai/datasci415/assets/pdf/ISLP_website.pdf";
export const machineLearningTextbook = {
  author:
    "Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, Jonathan Taylor",
  title: "An Introduction to Statistical Learning: with Applications in Python",
  edition: ["2023 Python edition", "Ấn bản Python năm 2023"],
  url: "https://www.statlearning.com/resources-python",
} as const;
