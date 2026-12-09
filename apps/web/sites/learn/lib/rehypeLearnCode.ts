import { visit } from "unist-util-visit";
import { highlightLearnCode, type HighlightedCode } from "./learnSyntax";

export function rehypeLearnCode() {
  return (tree: HighlightedCode) => {
    visit(tree, "element", (element) => {
      if (element.tagName !== "pre") return;
      const code = element.children.find(
        (child) => child.type === "element" && child.tagName === "code",
      );
      if (code?.type !== "element") return;

      const classes = code.properties.className;
      if (!Array.isArray(classes)) return;
      const language = classes
        .map((name) =>
          String(name)
            .toLowerCase()
            .replace(/^language-/, ""),
        )
        .find(
          (name) =>
            name === "python" ||
            name === "py" ||
            name === "r" ||
            name === "sql",
        );
      if (!language || !code.children.every((child) => child.type === "text"))
        return;

      const source = code.children.map(({ value }) => value).join("");
      const highlighted = highlightLearnCode(source, language);
      if (highlighted)
        code.children = highlighted.children.filter(
          (child) => child.type === "text" || child.type === "element",
        );
    });
  };
}
