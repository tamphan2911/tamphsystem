import { Download } from "lucide-react";
import type { vizReading } from "@repo/db/prisma/learning-content/uel/r-visualization-topics";
import type { LearnLanguage } from "../lib/language";

export function TextbookExcerpts({
  readings,
  language,
}: {
  readings: readonly ReturnType<typeof vizReading>[];
  language: LearnLanguage;
}) {
  if (!readings.length) return null;
  const vi = language === "vi";
  const downloadLabel = vi ? "Tải PDF (tiếng Anh)" : "Download PDF (English)";

  return (
    <section
      aria-labelledby="textbook-excerpts"
      className="border-t border-learn-border pt-4"
    >
      <h2 id="textbook-excerpts" className="text-[17px] font-semibold">
        {vi ? "Trích đoạn giáo trình" : "Textbook excerpts"}
      </h2>
      <p className="mt-1.5 text-[13px] leading-5 text-learn-muted">
        Winston Chang, <cite>R Graphics Cookbook</cite>, {vi ? "ấn bản 2" : "2nd ed."} · CC BY 4.0
      </p>
      <ul className="mt-2 divide-y divide-learn-border">
        {readings.map(({ recipe, label, href, source }) => {
          const title = `${recipe} ${label[vi ? 1 : 0]}`;
          return (
            <li key={href} className="py-2">
              <p className="text-[14px] font-medium leading-5">{title}</p>
              <div className="flex flex-wrap items-center gap-x-3 text-[13px]">
                <a
                  href={href}
                  download
                  aria-label={`${downloadLabel}: ${title}`}
                  className="learn-action inline-flex min-h-9 items-center gap-1.5 rounded-sm font-medium text-learn-accent hover:underline"
                >
                  <Download aria-hidden="true" className="size-3.5 shrink-0" />
                  {downloadLabel}
                </a>
                <a
                  href={source}
                  lang="en"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Source: ${label[0]}`}
                  className="learn-action inline-flex min-h-9 items-center rounded-sm text-learn-muted hover:text-learn-accent hover:underline"
                >
                  Source
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
