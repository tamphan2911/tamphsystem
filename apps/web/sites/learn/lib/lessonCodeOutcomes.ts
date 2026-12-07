import { createHash } from "node:crypto";
import recorded from "@repo/db/prisma/learning-content/code-outcomes.json";
import type { HighlightedCode } from "./learnSyntax";

type Element = Extract<
  HighlightedCode["children"][number],
  { type: "element" }
>;
type Node = HighlightedCode["children"][number];

export type LessonCodeOutcome = {
  kind: "console" | "error" | "none" | "visual";
  output?: string;
  error?: string;
  warning?: string;
  input?: string;
  note: readonly [string, string];
  runtime?: string;
  figures?: readonly string[];
};

// The snapshot shape and bilingual notes are checked in lessonCodeOutcomes.test.ts.
const known = recorded as unknown as Readonly<
  Record<string, LessonCodeOutcome>
>;

export function codeOutcomeKey(language: string, code: string) {
  language = language.toLowerCase();
  return createHash("sha256")
    .update(
      `${language === "py" ? "python" : language}\n${code.replace(/\r\n/g, "\n").trimEnd()}`,
    )
    .digest("hex");
}

export function verifiedLessonOutcome(language: string, code: string) {
  return known[codeOutcomeKey(language, code)];
}

function text(node: Node): string {
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(text).join("");
  return "";
}

function block(node?: Node) {
  if (node?.type !== "element" || node.tagName !== "pre") return;
  const child = node.children.find(
    (item) => item.type === "element" && item.tagName === "code",
  );
  if (child?.type !== "element") return;
  const classes = child.properties.className;
  const language = Array.isArray(classes)
    ? classes
        .map(String)
        .find((name) => name.startsWith("language-"))
        ?.slice(9)
    : undefined;
  return { node, language, source: text(child) };
}

export function outcomeFromNode(node?: Element) {
  const key = node?.properties.dataLearnOutcome;
  return typeof key === "string" && Object.hasOwn(known, key)
    ? known[key]
    : undefined;
}

export function explicitConsole(node?: Element) {
  const entry = block(node);
  return entry?.language === "console" ? entry.source : undefined;
}

export function rehypeLessonOutcomes() {
  return (tree: HighlightedCode) => {
    function annotate(parent: HighlightedCode | Element) {
      const children = parent.children;
      for (let index = 0; index < children.length; index++) {
        const node = children[index];
        if (node?.type !== "element") continue;
        const code = block(node);
        if (!code?.language || !["python", "py", "r"].includes(code.language)) {
          annotate(node);
          continue;
        }
        const key = codeOutcomeKey(code.language, code.source);
        const outcome = known[key];
        if (!outcome) continue;
        node.properties.dataLearnOutcome = key;
        // Retire an adjacent legacy output block only when it exactly matches.
        if (!outcome.output) continue;
        let end = index + 1;
        while (children[end]?.type === "text" && !text(children[end]!).trim())
          end++;
        const label = children[end];
        if (
          label?.type === "element" &&
          label.tagName === "p" &&
          /^(?:Output|Kết quả(?: in)?):$/i.test(text(label).trim())
        ) {
          end++;
          while (children[end]?.type === "text" && !text(children[end]!).trim())
            end++;
        }
        const next = block(children[end]);
        if (
          next?.language === "text" &&
          next.source.trimEnd() === outcome.output
        )
          children.splice(index + 1, end - index);
      }
    }
    annotate(tree);
  };
}
