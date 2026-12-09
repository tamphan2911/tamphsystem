import type { Pluggable } from "unified";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// Single dollars remain ordinary currency and R syntax in existing material.
export const learnMathRemark: Pluggable = [
  remarkMath,
  { singleDollarTextMath: false },
];
export const learnMathRehype: Pluggable = [
  rehypeKatex,
  { trust: false, output: "htmlAndMathml", maxExpand: 500, maxSize: 12 },
];
