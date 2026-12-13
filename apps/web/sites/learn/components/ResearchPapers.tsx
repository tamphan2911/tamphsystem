import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { LearnLanguage } from "../lib/language";
import {
  fieldIds,
  researchFields,
  type ResearchField,
} from "../lib/researchGallery/fields";
import {
  isVietnamPaper,
  journalRanking,
  rankedPapers,
  rankedPapersHref,
  studySettings,
} from "../lib/researchGallery/rankedPapers";

const pill = "learn-action inline-flex min-h-10 items-center rounded-md border border-learn-border px-3 text-[14px] hover:bg-learn-hover hover:text-learn-accent";

export function ResearchPapers({
  field,
  language,
}: {
  field: ResearchField;
  language: LearnLanguage;
}) {
  const lang = language === "vi" ? 1 : 0;
  const l = (en: string, vi: string) => (lang ? vi : en);
  const groups = rankedPapers[field];
  const papers = groups.flatMap((group) => group.papers);
  const vietnam = papers.filter(isVietnamPaper).length;
  const topRank = papers.filter((paper) => paper.rank === "A*").length;
  const title = researchFields[field].title[lang];

  return (
    <article lang={language} className="mx-auto w-full max-w-6xl pb-14 pt-5 sm:pt-8">
      <header className="border-b border-learn-border pb-6">
        <Link
          href={`/use-cases/${field}`}
          className="learn-action inline-flex items-center gap-2 rounded-sm text-[14px] font-medium text-learn-accent hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {title}
        </Link>
        <h1 className="mt-2 text-[30px] font-semibold leading-tight sm:text-[40px]">
          {l("Ranked research papers", "Bài báo từ tạp chí xếp hạng cao")}
        </h1>
        <p className="mt-3 text-[15px] font-medium leading-6 text-learn-text">
          {l(
            `${papers.length} papers · ${vietnam} focus on or include Vietnam · ${topRank} A* · ${papers.length - topRank} A`,
            `${papers.length} bài báo · ${vietnam} bài nghiên cứu về hoặc có Việt Nam trong mẫu · ${topRank} A* · ${papers.length - topRank} A`,
          )}
        </p>
        <p className="mt-2 max-w-3xl text-[15px] leading-7 text-learn-muted">
          {l(
            "Each article anchors a different research question. The Vietnam directions are proposals, not findings reported by the papers.",
            "Mỗi bài báo gợi mở một câu hỏi nghiên cứu riêng. Các hướng áp dụng tại Việt Nam là gợi ý để phát triển đề tài, không phải kết luận của bài báo.",
          )}{" "}
          <a href={journalRanking.url} className="learn-action rounded-sm text-learn-accent underline underline-offset-4">
            {l(`ABDC ${journalRanking.edition} journal rankings`, `Bảng xếp hạng tạp chí ABDC ${journalRanking.edition}`)}
          </a>
        </p>
      </header>

      <nav aria-label={l("Papers by field", "Bài báo theo lĩnh vực")} className="mt-4 flex flex-wrap gap-2">
        {fieldIds.map((id) => (
          <Link
            key={id}
            href={rankedPapersHref(id)}
            aria-current={id === field ? "page" : undefined}
            className={`${pill} ${id === field ? "!border-learn-accent bg-learn-raised text-learn-accent" : "text-learn-muted"}`}
          >
            {researchFields[id].title[lang]}
          </Link>
        ))}
      </nav>
      <nav aria-label={l("Topics in this reading list", "Chủ đề trong danh mục")} className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-learn-border py-2">
        {groups.map(({ label }, index) => (
          <a key={label[0]} href={`#papers-${index + 1}`} className="learn-action inline-flex min-h-9 items-center rounded-sm text-[14px] text-learn-accent hover:underline">
            {label[lang]}
          </a>
        ))}
      </nav>

      {groups.map(({ label, papers: entries }, index) => (
        <section key={label[0]} id={`papers-${index + 1}`} aria-labelledby={`papers-heading-${index + 1}`} className="mt-7 scroll-mt-24">
          <h2 id={`papers-heading-${index + 1}`} className="text-[21px] font-semibold leading-snug">{label[lang]}</h2>
          <ul className="mt-3 divide-y divide-learn-border border-y border-learn-border">
            {entries.map((paper) => (
              <li key={paper.doi} className="min-w-0 py-4" data-ranked-paper>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="rounded-md border border-learn-border bg-learn-raised px-2 py-0.5 text-[12px] font-semibold text-learn-accent">
                    ABDC {paper.rank}
                  </span>
                  <span className="text-[13px] text-learn-muted">{studySettings[paper.setting][lang]}</span>
                </div>
                <h3 className="mt-2 text-[17px] font-semibold leading-6">{paper.direction[lang]}</h3>
                <a
                  lang="en"
                  href={`https://doi.org/${paper.doi}`}
                  className="learn-action mt-1 inline-flex max-w-full items-start gap-1.5 rounded-sm text-[15px] leading-6 text-learn-accent hover:underline"
                >
                  <span className="min-w-0 break-words">{paper.title}</span>
                  <ExternalLink aria-hidden="true" className="mt-1 size-3.5 shrink-0" />
                </a>
                <p className="mt-1 break-words text-[13px] leading-5 text-learn-muted">
                  <span lang="en">{paper.authors.join(", ")} · <cite>{paper.journal}</cite></span>{" "}
                  ({paper.onlineYear
                    ? l(`online ${paper.onlineYear}; issue ${paper.year}`, `trực tuyến ${paper.onlineYear}; số tạp chí ${paper.year}`)
                    : paper.year})
                </p>
                {paper.evidence && (
                  <p className="mt-1 text-[13px] leading-5 text-learn-muted">
                    <span className="font-medium">{l("Evidence:", "Nguồn dữ liệu và phương pháp:")}</span>{" "}
                    {paper.evidence[lang]}
                  </p>
                )}
                <p className="mt-2 max-w-4xl text-[14px] leading-6">
                  <span className="font-semibold">{l("Vietnam research direction:", "Gợi ý nghiên cứu tại Việt Nam:")}</span>{" "}
                  {paper.vietnamPrompt[lang]}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
