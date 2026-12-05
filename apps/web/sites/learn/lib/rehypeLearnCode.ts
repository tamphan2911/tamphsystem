import { refractor } from "refractor/core";
import python from "refractor/python";
import r from "refractor/r";
import { visit } from "unist-util-visit";

type Root = ReturnType<typeof refractor.highlight>;

refractor.register(python);
refractor.register(r);

export function rehypeLearnCode() {
  return (tree: Root) => {
    visit(tree, "element", (element) => {
      if (element.tagName !== "pre") return;
      const code = element.children.find(
        (child) => child.type === "element" && child.tagName === "code",
      );
      if (code?.type !== "element") return;

      const classes = code.properties.className;
      if (!Array.isArray(classes)) return;
      const language = classes
        .map((name) => String(name).toLowerCase())
        .find((name) =>
          ["language-python", "language-py", "language-r"].includes(name),
        );
      if (!language || !code.children.every((child) => child.type === "text"))
        return;

      const source = code.children.map(({ value }) => value).join("");
      if (source.length > 50_000) return;
      code.children = refractor
        .highlight(source, language.slice("language-".length))
        .children.filter(
          (child) => child.type === "text" || child.type === "element",
        );
    });
  };
}
