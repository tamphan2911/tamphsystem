import { memo, type ReactNode } from "react";
import { splitExercisePrompt } from "../lib/exercisePrompt";
import { highlightLearnCode, type HighlightedCode } from "../lib/learnSyntax";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

function renderToken(
  node: HighlightedCode["children"][number],
  index: number,
): ReactNode {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return null;
  const classes = node.properties.className;
  return (
    <span
      key={index}
      className={Array.isArray(classes) ? classes.join(" ") : undefined}
    >
      {node.children.map(renderToken)}
    </span>
  );
}

export const ExercisePrompt = memo(function ExercisePrompt({
  prompt,
  translation,
}: {
  prompt: string;
  translation?: string;
}) {
  const parts = splitExercisePrompt(translation ?? prompt);
  if (translation && !parts.some(({ kind }) => kind === "code")) {
    const originalCode = splitExercisePrompt(prompt).filter(
      ({ kind }) => kind === "code",
    );
    parts.push(...originalCode);
  }

  return (
    <div className="mb-4 grid min-w-0 gap-3">
      {parts.map((part, index) => {
        if (part.kind === "text") {
          if (/^\|\s*(Session|Phiên)\s*\|/m.test(part.text))
            return (
              <div key={index} className="learn-reading min-w-0">
                <Markdown
                  skipHtml
                  remarkPlugins={[remarkGfm]}
                  allowedElements={[
                    "p",
                    "table",
                    "thead",
                    "tbody",
                    "tr",
                    "th",
                    "td",
                  ]}
                >
                  {part.text}
                </Markdown>
              </div>
            );
          return (
            <p
              key={index}
              className="whitespace-pre-wrap break-words font-medium"
            >
              {part.text}
            </p>
          );
        }
        const code = highlightLearnCode(part.text, part.language);
        return (
          <div key={index} className="learn-code-block min-w-0">
            <pre
              className="overflow-x-auto p-3 text-[14px] leading-relaxed focus-visible:outline-learn-accent sm:p-4"
              tabIndex={0}
            >
              <code className={`language-${part.language}`}>
                {code ? code.children.map(renderToken) : part.text}
              </code>
            </pre>
          </div>
        );
      })}
    </div>
  );
});
