import { Download } from "lucide-react";
import type { LearnLanguage } from "../lib/language";

type Bilingual = readonly [string, string];

type Reading = {
  recipe?: string;
  label: Bilingual;
  href?: string;
  source: string;
};

export function TextbookExcerpts({
  book,
  readings,
  language,
  headingId,
  headingText,
}: {
  book: {
    kind: "excerpt" | "guide" | "online";
    author: string;
    title: string;
    details: Bilingual;
  };
  readings: readonly Reading[];
  language: LearnLanguage;
  headingId?: string;
  headingText?: Bilingual;
}) {
  if (!readings.length) return null;
  const vi = language === "vi";
  const index = vi ? 1 : 0;
  const guide = book.kind === "guide";
  const online = book.kind === "online";
  const id =
    headingId ??
    (online
      ? "assigned-textbook"
      : guide
        ? "support-materials"
        : "textbook-excerpts");
  const heading =
    headingText?.[index] ??
    (online
      ? [
          "Assigned textbook reading (English)",
          "Phần đọc trong giáo trình (tiếng Anh)",
        ][index]
      : guide
        ? ["Support materials", "Tài liệu hỗ trợ"][index]
        : ["Textbook excerpts", "Trích đoạn giáo trình"][index]);
  const downloadLabel = guide
    ? ["Download practice PDF", "Tải PDF thực hành"][index]
    : ["Download PDF (English)", "Tải PDF (tiếng Anh)"][index];
  const sourceLabel = vi ? "Nguồn (tiếng Anh)" : "Source (English)";

  return (
    <section aria-labelledby={id} className="border-t border-learn-border pt-4">
      <h2 id={id} className="scroll-mt-24 text-[17px] font-semibold">
        {heading}
      </h2>
      <p className="mt-1.5 text-[13px] leading-5 text-learn-muted">
        {guide &&
          (vi
            ? "Bài thực hành do Learning Hub biên soạn. Đọc kèm giáo trình của "
            : "Original Learning Hub practice guides. Read alongside ")}
        {book.author}, <cite>{book.title}</cite>, {book.details[index]}
      </p>
      <ul
        className={
          guide && readings.length > 1
            ? "mt-2 grid gap-x-5 sm:grid-cols-2 [&>li]:border-t [&>li]:border-learn-border"
            : "mt-2 divide-y divide-learn-border"
        }
      >
        {readings.map(({ recipe, label, href, source }) => {
          const title = recipe ? `${recipe} ${label[index]}` : label[index];
          return (
            <li key={href ?? source} className="py-2">
              <p className="text-[14px] font-medium leading-5">{title}</p>
              <div className="flex flex-wrap items-center gap-x-3 text-[13px]">
                {href && (
                  <a
                    href={href}
                    download
                    aria-label={`${downloadLabel}: ${title}`}
                    className="learn-action inline-flex min-h-9 items-center gap-1.5 rounded-sm font-medium text-learn-accent hover:underline"
                  >
                    <Download
                      aria-hidden="true"
                      className="size-3.5 shrink-0"
                    />
                    {downloadLabel}
                  </a>
                )}
                <a
                  href={source}
                  lang="en"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${sourceLabel}: ${label[index]}`}
                  className="learn-action inline-flex min-h-9 items-center rounded-sm text-learn-muted hover:text-learn-accent hover:underline"
                >
                  {vi ? "Nguồn" : "Source"}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
