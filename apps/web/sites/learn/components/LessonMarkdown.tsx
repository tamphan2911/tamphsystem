import React from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ReadingCodeBlock } from "./ReadingCodeBlock";
import { LessonCodeOutcome } from "./LessonCodeOutcome";
import type { LearnLanguage } from "../lib/language";
import {
  explicitConsole,
  outcomeFromNode,
  rehypeLessonOutcomes,
} from "../lib/lessonCodeOutcomes";
import { rehypeLearnCode } from "../lib/rehypeLearnCode";
import { isLessonPracticeFile } from "../lib/lessonDownloads";
import { learnMathRehype, learnMathRemark } from "../lib/learnMath";

export function LessonMarkdown({
  children,
  language = "en",
  scrollWideTables = false,
}: {
  children: string;
  language?: LearnLanguage;
  scrollWideTables?: boolean;
}) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={[[remarkGfm, { singleTilde: false }], learnMathRemark]}
      rehypePlugins={[learnMathRehype, rehypeLessonOutcomes, rehypeLearnCode]}
      components={{
        table: ({ node, children, ...props }) => {
          const header = node?.children.find(
            (child) => child.type === "element" && child.tagName === "thead",
          );
          const row = header?.type === "element"
            ? header.children.find(
                (child) => child.type === "element" && child.tagName === "tr",
              )
            : undefined;
          const columns = row?.type === "element"
            ? row.children.filter((child) => child.type === "element").length
            : 0;
          const table = <table {...props}>{children}</table>;
          if (!scrollWideTables || columns < 5) return table;
          return (
            <div
              className="learn-wide-table"
              tabIndex={0}
              role="region"
              aria-label={language === "vi" ? "Bảng số liệu" : "Data table"}
            >
              {table}
            </div>
          );
        },
        a: ({ href, title, children }) => {
          if (
            /^https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/?$/.test(
              href ?? "",
            )
          )
            return <>{children}</>;

          const sourceLabel =
            typeof children === "string" &&
            /^(?:Source|Nguồn(?: gốc)?)$/i.test(children.trim());
          return (
            <a
              href={href}
              title={title}
              lang={sourceLabel ? "en" : undefined}
              download={
                isLessonPracticeFile(href) ||
                /^\/course-materials\/further-reading\/[a-z0-9-]+\.pdf$/.test(
                  href ?? "",
                ) ||
                href ===
                  "/course-materials/basic-data-analysis/appointments.arff" ||
                undefined
              }
            >
              {sourceLabel ? "Source" : children}
            </a>
          );
        },
        pre: ({ children, node }) => {
          const consoleText = explicitConsole(node);
          if (consoleText !== undefined)
            return (
              <LessonCodeOutcome
                language={language}
                outcome={{
                  kind: "console",
                  output: consoleText.trimEnd(),
                  note: ["", ""],
                }}
              />
            );
          const outcome = outcomeFromNode(node);
          return (
            <div className="min-w-0 space-y-2">
              <ReadingCodeBlock>{children}</ReadingCodeBlock>
              {outcome && (
                <LessonCodeOutcome language={language} outcome={outcome} />
              )}
            </div>
          );
        },
      }}
    >
      {children}
    </Markdown>
  );
}
