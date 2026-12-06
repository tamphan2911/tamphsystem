import {
  docSearchQuery,
  learnDocs,
  searchLearnDocs,
} from "@/sites/learn/lib/docs";
import { localized, translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { learnDocItems } from "@/sites/learn/lib/navigation";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ q?: string | string[] }>;
};

function findArticle(slug?: string[]) {
  if (!slug?.length) return undefined;
  const item =
    slug.length === 1 && learnDocItems.find((doc) => doc.slug === slug[0]);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findArticle((await params).slug);
  const language = await getLearnLanguage();
  return {
    title: `${translator(language)(item?.title ?? "Docs")} | Learning Hub`,
    description: item && learnDocs[item.slug].description[language],
  };
}

export default async function LearnDocsPage({ params, searchParams }: Props) {
  const item = findArticle((await params).slug);
  const language = await getLearnLanguage();
  const t = translator(language);
  const l = (en: string, vi: string) => localized(language, en, vi);
  const doc = item && learnDocs[item.slug];
  const query = item ? "" : docSearchQuery((await searchParams).q);
  const results = query
    ? searchLearnDocs(query, language)
    : learnDocItems.map((entry) => ({
        item: entry,
        doc: learnDocs[entry.slug],
        sections: [],
      }));
  const dateFormat = new Intl.DateTimeFormat(
    language === "vi" ? "vi-VN" : "en",
    {
      dateStyle: "long",
      timeZone: "Asia/Ho_Chi_Minh",
    },
  );

  return (
    <div
      lang={language}
      className="grid min-w-0 gap-7 pb-14 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8 lg:gap-10"
    >
      <nav
        aria-label={t("Docs")}
        className="border-b border-learn-border pb-3 md:sticky md:top-24 md:self-start md:border-b-0 md:border-r md:pb-0 md:pr-4"
      >
        <Link
          href="/docs"
          aria-current={!item && !query ? "page" : undefined}
          className="learn-action mb-2 flex min-h-10 items-center gap-2 rounded-md px-3 text-[15px] font-semibold hover:bg-learn-hover"
        >
          <BookOpen
            aria-hidden="true"
            className="size-4 shrink-0 text-learn-accent"
          />
          {t("Docs")}
        </Link>
        <ul className="grid grid-cols-2 gap-1 md:grid-cols-1">
          {learnDocItems.map(({ href, title, icon: Icon, slug }) => (
            <li key={slug}>
              <Link
                href={href}
                aria-current={slug === item?.slug ? "page" : undefined}
                className="learn-action flex h-full min-h-10 items-center gap-2 rounded-md px-3 py-2 text-[14px] leading-5 text-learn-muted hover:bg-learn-hover hover:text-learn-text aria-[current=page]:bg-learn-hover aria-[current=page]:font-semibold aria-[current=page]:text-learn-text"
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-learn-accent"
                />
                {t(title)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="min-w-0">
        <header className="max-w-3xl border-b border-learn-border pb-6">
          <h1 className="text-[28px] font-semibold leading-tight sm:text-[34px]">
            {item
              ? t(item.title)
              : l("Learning Hub Docs", "Tài liệu Learning Hub")}
          </h1>
          <p className="mt-3 text-[15px] leading-6 text-learn-muted">
            {doc?.description[language] ??
              l(
                "Find help with accounts, enrollment, lessons, and assessments.",
                "Tìm hướng dẫn về tài khoản, ghi danh, bài học và bài đánh giá.",
              )}
          </p>
          <form
            action="/docs"
            role="search"
            className="mt-5 flex max-w-lg items-stretch gap-2"
          >
            <label htmlFor="learn-docs-query" className="sr-only">
              {l("Search docs", "Tìm tài liệu")}
            </label>
            <input
              key={query}
              id="learn-docs-query"
              name="q"
              type="search"
              defaultValue={query}
              maxLength={100}
              placeholder={l("Search docs", "Tìm tài liệu")}
              className="learn-input min-h-11 w-full rounded-md px-3 text-[15px]"
            />
            <button
              type="submit"
              title={l("Search docs", "Tìm tài liệu")}
              aria-label={l("Search docs", "Tìm tài liệu")}
              className="learn-action grid size-11 shrink-0 place-items-center rounded-md border border-learn-border bg-learn-panel text-learn-text hover:bg-learn-hover"
            >
              <Search aria-hidden="true" className="size-5" />
            </button>
          </form>
        </header>

        {doc ? (
          <div className="mt-6 grid min-w-0 gap-7 xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-8">
            <nav
              aria-labelledby="learn-docs-contents"
              className="min-w-0 border-l border-learn-border pl-4 xl:sticky xl:top-24 xl:col-start-2 xl:row-start-1 xl:self-start"
            >
              <h2
                id="learn-docs-contents"
                className="text-[14px] font-semibold"
              >
                {l("On this page", "Trên trang này")}
              </h2>
              <ul className="mt-2 space-y-1 text-[14px] leading-5 text-learn-muted">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="learn-action inline-block py-1 hover:text-learn-accent hover:underline"
                    >
                      {section.title[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <article className="min-w-0 max-w-3xl space-y-8 xl:col-start-1 xl:row-start-1">
              {doc.sections.map((section) => (
                <section
                  id={section.id}
                  key={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-24"
                >
                  {section.date && (
                    <time
                      dateTime={section.date}
                      className="text-[13px] text-learn-muted"
                    >
                      {dateFormat.format(new Date(section.date))}
                    </time>
                  )}
                  <h2
                    id={`${section.id}-title`}
                    className="mb-3 text-[20px] font-semibold leading-snug"
                  >
                    {section.title[language]}
                  </h2>
                  <div className="learn-reading">
                    <Markdown
                      components={{
                        a: ({ href, children }) =>
                          href?.startsWith("/") ? (
                            <Link href={href}>{children}</Link>
                          ) : (
                            <a href={href}>{children}</a>
                          ),
                      }}
                    >
                      {section.body[language]}
                    </Markdown>
                  </div>
                </section>
              ))}
              <nav
                aria-label={l("Related docs", "Tài liệu liên quan")}
                className="border-t border-learn-border pt-5"
              >
                <h2 className="text-[15px] font-semibold">
                  {l("Continue reading", "Đọc tiếp")}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                  {learnDocItems
                    .filter((entry) => entry.slug !== item?.slug)
                    .map((entry) => (
                      <li key={entry.slug}>
                        <Link
                          href={entry.href}
                          className="learn-action inline-flex items-center gap-2 text-[14px] text-learn-accent hover:underline"
                        >
                          {t(entry.title)}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          />
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            </article>
          </div>
        ) : (
          <section
            aria-labelledby="learn-docs-results"
            className="mt-6 max-w-3xl"
          >
            <h2
              id="learn-docs-results"
              className="break-words text-[18px] font-semibold"
            >
              {query
                ? l(`Search results for “${query}”`, `Kết quả tìm “${query}”`)
                : l("Browse documentation", "Duyệt tài liệu")}
            </h2>
            {results.length ? (
              <ul className="mt-3 divide-y divide-learn-border border-y border-learn-border">
                {results.map(({ item: entry, doc: result, sections }) => (
                  <li key={entry.slug} className="py-2">
                    <Link
                      href={entry.href}
                      className="learn-action flex items-start gap-3 rounded-md px-3 py-3 hover:bg-learn-hover"
                    >
                      <entry.icon
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-learn-accent"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-semibold">
                          {t(entry.title)}
                        </span>
                        <span className="mt-1 block text-[14px] leading-6 text-learn-muted">
                          {result.description[language]}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-learn-muted"
                      />
                    </Link>
                    {sections.length > 0 && (
                      <ul className="mb-2 ml-11 space-y-1 pr-3 text-[14px] leading-6">
                        {sections.map((section) => (
                          <li key={section.id}>
                            <Link
                              href={`${entry.href}#${section.id}`}
                              className="text-learn-accent hover:underline"
                            >
                              {section.title[language]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] leading-7 text-learn-muted">
                {l(
                  "No matching docs. Try fewer words or ",
                  "Không tìm thấy tài liệu phù hợp. Hãy thử ít từ hơn hoặc ",
                )}
                <Link href="/docs" className="text-learn-accent underline">
                  {l("browse all docs", "xem tất cả tài liệu")}
                </Link>
                .
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
