import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { learnMathRehype, learnMathRemark } from "../lib/learnMath";

export function LearnMathText({
  text,
  inline = false,
  table = false,
}: {
  text: string;
  inline?: boolean;
  table?: boolean;
}) {
  if (!table && !text.includes("$$")) return text;
  return (
    <Markdown
      skipHtml
      remarkPlugins={[remarkGfm, learnMathRemark]}
      rehypePlugins={[learnMathRehype]}
      components={{
        p: ({ children }) => (inline ? <>{children}</> : <p>{children}</p>),
      }}
    >
      {text}
    </Markdown>
  );
}
