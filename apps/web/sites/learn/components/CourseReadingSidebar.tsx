import React from "react";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import type { CourseReadings } from "../lib/courseReadings";
import type { LearnLanguage } from "../lib/language";

export function CourseReadingSidebar({
  readings: { book, groups },
  language,
}: {
  readings: CourseReadings;
  language: LearnLanguage;
}) {
  if (!book && !groups.length) return null;
  const vi = language === "vi";
  const index = vi ? 1 : 0;

  return (
    <section
      aria-labelledby="support-materials"
      className="min-w-0 border-t border-learn-border px-5 pb-4 pt-4"
    >
      <h2
        id="support-materials"
        className="scroll-mt-24 text-[17px] font-semibold"
      >
        {vi ? "Giáo trình và tài liệu đọc" : "Textbook and readings"}
      </h2>
      {book && (
        <div
          id="main-textbook"
          className="mt-2 scroll-mt-24 text-[13px] leading-5 text-learn-muted [overflow-wrap:anywhere]"
        >
          <cite className="block font-medium not-italic text-learn-text">
            {book.title}
          </cite>
          <p>
            {book.author}
            {book.edition && ` · ${book.edition[index]}`}
          </p>
          {(book.accessNote || book.optionalPublisherAccess) && (
            <p className="mt-1">
              {book.accessNote?.[index] ?? (vi
                ? "Giáo trình dùng để đọc thêm. Trang sách có thể yêu cầu đăng nhập hoặc mua quyền truy cập."
                : "Optional reading. The publisher may require sign-in or paid access.")}
            </p>
          )}
          <a
            href={book.url}
            target="_blank"
            rel="noreferrer"
            className="learn-action inline-flex min-h-9 items-center gap-1 rounded-sm font-medium text-learn-accent hover:underline"
          >
            {book.listingLabel?.[index] ?? (book.directPdf
              ? vi ? "Tải giáo trình từ nhà xuất bản (PDF tiếng Anh)" : "Download the publisher's textbook (English PDF)"
              : vi ? "Xem giáo trình (tiếng Anh)" : "View textbook (English)")}
            {book.directPdf
              ? <Download aria-hidden="true" className="size-3.5 shrink-0" />
              : <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />}
          </a>
        </div>
      )}
      {groups.map(({ id, title, detail, items }) => (
        <details
          id={id}
          key={id}
          className="group scroll-mt-24 border-t border-learn-border"
        >
          <summary className="learn-action grid min-h-10 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 rounded-sm py-2 text-[13px] font-semibold leading-5 hover:text-learn-accent [&::-webkit-details-marker]:hidden">
            <span>{title[index]}</span>
            <span className="text-[12px] font-normal tabular-nums text-learn-muted">
              {items.length}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 text-learn-muted group-open:rotate-180"
            />
          </summary>
          {detail && (
            <p className="mb-1 text-[12px] leading-5 text-learn-muted">
              {detail}
            </p>
          )}
          <ul className="divide-y divide-learn-border [overflow-wrap:anywhere]">
            {items.map(({ label, pdf, source }) => {
              const href = typeof pdf === "string" ? pdf : pdf?.[index];
              const pdfLabel = vi
                ? typeof pdf === "string"
                  ? "Tải PDF (tiếng Anh)"
                  : "Tải PDF (tiếng Việt)"
                : "Download PDF";
              const itemTitle = label[index];
              return (
                <li
                  key={href ?? source}
                  className="py-1.5 text-[13px] leading-5"
                >
                  {href ? (
                    <>
                      <p className="font-medium">{itemTitle}</p>
                      <div className="flex flex-wrap items-center gap-x-3">
                        <a
                          href={href}
                          download
                          aria-label={`${pdfLabel}: ${itemTitle}`}
                          className="learn-action inline-flex min-h-8 items-center gap-1.5 rounded-sm font-medium text-learn-accent hover:underline"
                        >
                          <Download
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          />
                          {pdfLabel}
                        </a>
                        {source && (
                          <a
                            href={source}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${vi ? "Nguồn (tiếng Anh)" : "Source"}: ${itemTitle}`}
                            className="learn-action inline-flex min-h-8 items-center rounded-sm text-learn-muted hover:text-learn-accent hover:underline"
                          >
                            {vi ? "Nguồn" : "Source"}
                          </a>
                        )}
                      </div>
                    </>
                  ) : (
                    <a
                      href={source}
                      target="_blank"
                      rel="noreferrer"
                      className="learn-action inline-flex min-h-8 items-center gap-1.5 rounded-sm font-medium text-learn-accent hover:underline"
                    >
                      <span>
                        {itemTitle}
                        {vi && (
                          <span className="font-normal text-learn-muted">
                            {" "}
                            (tiếng Anh)
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                      />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </section>
  );
}
