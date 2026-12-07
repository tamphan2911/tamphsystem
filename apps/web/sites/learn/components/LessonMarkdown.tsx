import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ReadingCodeBlock } from "./ReadingCodeBlock";
import { rehypeLearnCode } from "../lib/rehypeLearnCode";

export function LessonMarkdown({ children }: { children: string }) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
      rehypePlugins={[rehypeLearnCode]}
      components={{
        a: ({ href, title, children }) => (
          <a
            href={href}
            title={title}
            download={
              /^\/course-materials\/further-reading\/[a-z0-9-]+\.pdf$/.test(
                href ?? "",
              ) || undefined
            }
          >
            {children}
          </a>
        ),
        pre: ({ children }) => <ReadingCodeBlock>{children}</ReadingCodeBlock>,
      }}
    >
      {children}
    </Markdown>
  );
}
