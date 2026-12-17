import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FlaskConical,
  Search,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { learnCaseItems, learnResearchFieldItems } from "../lib/navigation";
import { getStudyCase } from "../lib/useCases";
import { researchFieldHref } from "../lib/researchGallery";
import {
  fieldIds,
  researchFields,
  type ResearchField,
} from "../lib/researchGallery/fields";
import type { Access, ResearchTopic } from "../lib/researchGallery/model";
import { rankedPapersHref } from "../lib/researchGallery/rankedPapers";
import { filterTheses,topicHref } from "../lib/researchGallery/theses/published";
import { reviews } from "../lib/researchGallery/theses/reviewed";
import { DirectionLinks } from "./ResearchDirections";
import { ThesisLinks } from "./FintechTheses";
import type { LearnLanguage } from "../lib/language";

const l = (lang: number, en: string, vi: string) => (lang ? vi : en);
const labels = {
  public: ["Public source", "Nguồn công khai"],
  request: ["Request access", "Cần xin quyền truy cập"],
  collect: ["Collect data", "Cần thu thập dữ liệu"],
  license: ["Licensed data", "Dữ liệu cần giấy phép"],
} satisfies Record<Access, [string, string]>;
const reading = "max-w-3xl text-[15px] leading-7 text-learn-muted";
const badge =
  "rounded-md border border-learn-border px-2 py-0.5 text-[12px] font-medium leading-5 text-learn-muted";
const sectionTitle = "text-[20px] font-semibold leading-snug";
const catalog = "/use-cases";
const querySuffix = (query: string) =>
  query ? `?q=${encodeURIComponent(query)}` : "";

function Stage({ topic, lang }: { topic: ResearchTopic; lang: 0 | 1 }) {
  return (
    <span
      className={
        topic.output.status === "worked"
          ? `${badge} bg-learn-raised !text-learn-accent`
          : badge
      }
    >
      {topic.output.status === "worked"
        ? l(lang, "Worked example", "Bài có kết quả")
        : l(lang, "Research proposal", "Đề cương gợi ý")}
    </span>
  );
}

function selectedTopics(field:ResearchField|undefined,query:string) {
  return (field?[field]:fieldIds).flatMap(id=>filterTheses(id,query).flatMap(group=>
    group.topics.map(topic=>({...topic,field:id,subfield:group.label}))));
}

function TopicList({ topics, lang }: { topics: ReturnType<typeof selectedTopics>; lang: 0 | 1 }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {topics.map((topic) => (
        <li key={topic.slug} className="min-w-0">
          <Link
            href={topicHref(topic,topic.field)}
            className="learn-action group flex h-full flex-col rounded-lg border border-learn-border bg-learn-panel p-4 transition-colors hover:bg-learn-hover sm:p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium text-learn-accent">
                {topic.subfield[lang]}
              </span>
              <span className={badge}>{l(lang,"Research extension","Mở rộng nghiên cứu")}</span>
            </div>
            <h3 className="mt-2.5 text-[19px] font-semibold leading-snug group-hover:text-learn-accent">
              {topic.title[lang]}
            </h3>
            <p className="mb-4 mt-2 flex-1 text-[14px] leading-6 text-learn-muted">
              {topic.question[lang]}
            </p>
            <div className="flex items-start justify-between gap-2 border-t border-learn-border pt-3 text-[13px] leading-5 text-learn-muted">
              <div className="min-w-0">
                <p lang="en">
                  {topic.paper[1]}
                </p>
                <p className="mt-1">
                  {reviews[topic.id]!.method[lang]}
                </p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-learn-accent"
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ResearchGallery({
  field,
  language,
  query,
}: {
  field?: ResearchField;
  language: LearnLanguage;
  query: string;
}) {
  const lang = language === "vi" ? 1 : 0;
  const topics = selectedTopics(field, query);
  const activeField = field && researchFields[field];
  return (
    <div
      lang={language}
      className="mx-auto w-full max-w-6xl pb-14 pt-5 sm:pt-8"
    >
      <header className="border-b border-learn-border pb-6">
        <Link
          href={field ? catalog : "#research-fields"}
          className="learn-action inline-flex items-center gap-2 rounded-md text-[13px] font-medium text-learn-accent hover:underline"
        >
          {field ? (
            <ArrowLeft aria-hidden="true" className="size-4" />
          ) : (
            <FlaskConical aria-hidden="true" className="size-4" />
          )}
          {field
            ? l(lang, "Research idea gallery", "Thư viện đề tài nghiên cứu")
            : l(
                lang,
                "Vietnam market research",
                "Nghiên cứu thị trường Việt Nam",
              )}
        </Link>
        <h1 className="mt-2 text-[32px] font-semibold leading-tight sm:text-[43px]">
          {activeField
            ? activeField.title[lang]
            : l(lang, "Research idea gallery", "Thư viện đề tài nghiên cứu")}
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-7 text-learn-muted">
          {activeField
            ? activeField.description[lang]
            : l(
                lang,
                "Explore Vietnam-focused ideas for a thesis or research project, with published evidence, data sources and a plan for analysis.",
                "Khám phá đề tài về Việt Nam cho khóa luận hoặc dự án nghiên cứu, kèm bài báo đã công bố, nguồn dữ liệu và kế hoạch phân tích.",
              )}
        </p>
        {field ? (
          <Link href={rankedPapersHref(field)} className="learn-action mt-4 inline-flex min-h-10 items-center gap-2 rounded-md border border-learn-border bg-learn-panel px-3 text-[14px] font-medium text-learn-accent hover:bg-learn-hover">
            <BookOpen aria-hidden="true" className="size-4 shrink-0" />
            {l(lang, "30 ranked research papers", "30 bài báo từ tạp chí xếp hạng cao")}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        ) : (
          <a href="#ranked-papers" className="learn-action mt-4 inline-flex min-h-10 items-center gap-2 rounded-md border border-learn-border bg-learn-panel px-3 text-[14px] font-medium text-learn-accent hover:bg-learn-hover">
            <BookOpen aria-hidden="true" className="size-4 shrink-0" />
            {l(lang, "120 ranked research papers", "120 bài báo từ tạp chí xếp hạng cao")}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        )}
        <ThesisLinks language={language} field={field} />
      </header>
      {!query&&<DirectionLinks l={lang} field={field}/>}
      {!field && (
        <section id="ranked-papers" aria-labelledby="ranked-papers-heading" className="scroll-mt-24 border-b border-learn-border py-5">
          <h2 id="ranked-papers-heading" className={sectionTitle}>
            {l(lang, "Research papers by field", "Bài báo theo lĩnh vực")}
          </h2>
          <p className="mt-1 text-[14px] leading-6 text-learn-muted">
            {l(lang, "30 papers per field in ABDC A or A* journals, each with a Vietnam research direction.", "Mỗi lĩnh vực có 30 bài báo từ tạp chí hạng A hoặc A* theo ABDC, kèm gợi ý nghiên cứu tại Việt Nam.")}
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {fieldIds.map((id) => (
              <li key={id} className="min-w-0">
                <Link href={rankedPapersHref(id)} className="learn-action flex min-h-10 items-center justify-between gap-2 rounded-md border border-learn-border bg-learn-panel px-3 py-2 text-[14px] font-medium hover:bg-learn-hover hover:text-learn-accent">
                  {researchFields[id].title[lang]}
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-learn-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div
        id="research-fields"
        className="scroll-mt-24 border-b border-learn-border py-4"
      >
        <div className="flex flex-wrap items-start gap-x-6 gap-y-3 lg:items-center lg:justify-between">
          <nav
            aria-label={l(lang, "Research fields", "Lĩnh vực nghiên cứu")}
            className="flex flex-wrap gap-2"
          >
            {[undefined, ...fieldIds].map((id) => (
              <Link
                key={id ?? "all"}
                href={
                  (id ? `${researchFieldHref(id)}/examples` : catalog) + querySuffix(query)
                }
                aria-current={id === field ? "page" : undefined}
                className={`learn-action inline-flex min-h-10 items-center rounded-md border px-3 text-[14px] font-medium ${id === field ? "border-learn-accent bg-learn-raised text-learn-accent" : "border-learn-border text-learn-muted hover:bg-learn-hover hover:text-learn-text"}`}
              >
                {id
                  ? researchFields[id].title[lang]
                  : l(lang, "All fields", "Tất cả lĩnh vực")}
              </Link>
            ))}
          </nav>
          <form
            method="get"
            action={field ? `/use-cases/${field}/examples` : catalog}
            role="search"
            className="flex w-full gap-2 sm:w-auto"
          >
            <label className="flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-md border border-learn-border bg-learn-panel px-3 focus-within:border-learn-accent">
              <Search
                aria-hidden="true"
                className="size-4 shrink-0 text-learn-muted"
              />
              <span className="sr-only">
                {l(lang, "Search research topics", "Tìm đề tài nghiên cứu")}
              </span>
              <input
                name="q"
                type="search"
                maxLength={120}
                defaultValue={query}
                placeholder={l(
                  lang,
                  "Search topics or papers",
                  "Tìm đề tài hoặc bài báo",
                )}
                className="min-w-0 w-full bg-transparent py-2 text-[14px] outline-none placeholder:text-learn-muted sm:w-52"
              />
            </label>
            <button
              type="submit"
              className="learn-action rounded-md border border-learn-border bg-learn-raised px-3 text-[14px] font-medium hover:bg-learn-hover"
            >
              {l(lang, "Search", "Tìm")}
            </button>
          </form>
        </div>
      </div>
      {query&&<DirectionLinks l={lang} field={field} query={query}/>}
      {query && (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[14px] text-learn-muted">
          <p>
            {l(
              lang,
              `${topics.length} matching studies with files`,
              `${topics.length} nghiên cứu có tệp thực hành phù hợp`,
            )}
          </p>
          <Link
            href={field ? `${researchFieldHref(field)}/examples` : catalog}
            className="learn-action rounded-sm text-learn-accent hover:underline"
          >
            {l(lang, "Clear search", "Xóa tìm kiếm")}
          </Link>
        </div>
      )}
      {topics.length === 0 && (
        <p className="mt-8 text-[15px] text-learn-muted">
          {l(
            lang,
            "No working studies match this search.",
            "Không có nghiên cứu kèm tệp thực hành phù hợp.",
          )}
        </p>
      )}
      {(field ? [field] : fieldIds).map((id) => {
        const entries = topics.filter((topic) => topic.field === id);
        const Icon =
          learnResearchFieldItems.find((item) => item.slug === id)?.icon ??
          FlaskConical;
        if (!entries.length) return null;
        return (
          <section key={id} className="mt-7" aria-labelledby={`field-${id}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h2
                id={`field-${id}`}
                className={`flex items-center gap-2.5 ${sectionTitle}`}
              >
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-learn-accent"
                />
                {field
                  ? l(lang, "Topics", "Đề tài")
                  : researchFields[id].title[lang]}
              </h2>
              {!field && (
                <Link
                  href={`${researchFieldHref(id)}/examples` + querySuffix(query)}
                  className="learn-action inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-learn-accent hover:underline"
                >
                  {l(lang, "Browse field", "Xem lĩnh vực")}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              )}
            </div>
            <TopicList topics={entries} lang={lang} />
          </section>
        );
      })}
      {!field && !query && (
        <section
          id="practice"
          className="mt-9 border-t border-learn-border pt-6"
          aria-labelledby="practice-title"
        >
          <h2 id="practice-title" className={sectionTitle}>
            {l(
              lang,
              "Interactive practice cases",
              "Tình huống thực hành tương tác",
            )}
          </h2>
          <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
            {learnCaseItems.map(({ slug, href, icon: Icon }) => (
              <li key={slug} className="border-b border-learn-border">
                <Link
                  href={href}
                  className="learn-action flex min-h-11 items-center gap-2 rounded-md py-2 text-[14px] hover:text-learn-accent"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-learn-accent"
                  />
                  <span className="flex-1">
                    {getStudyCase(slug).headline[lang]}
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function StudySection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-b border-learn-border pb-6"
    >
      <h2 id={`${id}-title`} className={`mb-3 ${sectionTitle}`}>
        {heading}
      </h2>
      {children}
    </section>
  );
}

export function ResearchStudy({
  topic,
  language,
}: {
  topic: ResearchTopic;
  language: LearnLanguage;
}) {
  const lang = language === "vi" ? 1 : 0;
  const title = researchFields[topic.field].title[lang];
  const output = topic.output;
  const sections = [
    ["question", l(lang, "Question & objective", "Câu hỏi & mục tiêu")],
    ["data", l(lang, "Data & access", "Dữ liệu & cách tiếp cận")],
    ["method", l(lang, "Model & workflow", "Mô hình & quy trình")],
    ["results", l(lang, "Results & conclusion", "Kết quả & kết luận")],
    ["papers", l(lang, "Published research", "Nghiên cứu đã công bố")],
  ] as const;

  return (
    <article
      lang={language}
      data-research-topic={topic.slug}
      className="mx-auto w-full max-w-6xl pb-12 pt-5 sm:pt-8"
    >
      <nav
        aria-label={l(lang, "Research navigation", "Điều hướng đề tài")}
        className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]"
      >
        <Link
          href={catalog}
          className="learn-action inline-flex items-center gap-2 rounded-md text-learn-muted hover:text-learn-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {l(lang, "Research idea gallery", "Thư viện đề tài")}
        </Link>
        <span aria-hidden="true" className="text-learn-muted">
          /
        </span>
        <Link
          href={researchFieldHref(topic.field)}
          className="learn-action rounded-sm text-learn-accent hover:underline"
        >
          {title}
        </Link>
      </nav>
      <header className="mt-5 border-b border-learn-border pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[14px] font-medium text-learn-accent">
            {topic.subfield[lang]}
          </span>
          <Stage topic={topic} lang={lang} />
        </div>
        <h1 className="mt-2.5 max-w-4xl text-[32px] font-semibold leading-tight sm:text-[42px]">
          {topic.title[lang]}
        </h1>
        <p className="mt-3 max-w-3xl text-[16px] leading-7 text-learn-muted">
          {topic.idea[lang]}
        </p>
      </header>
      <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-10">
        <aside className="min-w-0 lg:order-2">
          <nav
            aria-label={l(lang, "On this page", "Trong trang này")}
            className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:grid lg:border-l lg:border-learn-border lg:pl-4"
          >
            {sections.map(([id, heading]) => (
              <a
                key={id}
                href={`#${id}`}
                className="learn-action rounded-md border border-learn-border px-2.5 py-1.5 text-[13px] text-learn-muted hover:bg-learn-hover hover:text-learn-accent lg:border-transparent"
              >
                {heading}
              </a>
            ))}
          </nav>
        </aside>
        <div className="grid min-w-0 grid-cols-1 gap-6">
          <StudySection id="question" heading={sections[0][1]}>
            <p className="mb-2 text-[17px] font-medium leading-7">
              {topic.question[lang]}
            </p>
            <p className={reading}>{topic.objective[lang]}</p>
          </StudySection>
          <StudySection id="data" heading={sections[1][1]}>
            <p className={reading}>{topic.scope[lang]}</p>
            <ul className="mt-3 grid gap-3">
              {topic.sources.map((source) => (
                <li
                  key={source.href}
                  className="border-l-2 border-learn-border pl-3"
                >
                  <span className={badge}>{labels[source.access][lang]}</span>
                  <a
                    href={source.href}
                    className="learn-action mt-1 flex w-fit max-w-full items-start gap-2 rounded-sm text-[14px] leading-6 text-learn-accent hover:underline"
                  >
                    {source.title}
                    <ExternalLink
                      aria-hidden="true"
                      className="mt-1 size-3.5 shrink-0"
                    />
                  </a>
                  <p className="text-[14px] leading-6 text-learn-muted">
                    {source.use[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </StudySection>
          <StudySection id="method" heading={sections[2][1]}>
            <p className={reading}>{topic.model[lang]}</p>
            <ol className="mt-2 list-decimal space-y-2 pl-5 text-[15px] leading-7 text-learn-muted">
              {topic.steps.map((step) => (
                <li key={step[0]}>{step[lang]}</li>
              ))}
            </ol>
            {topic.replication && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {topic.replication.map((resource) => {
                  const local = resource.href.startsWith("/");
                  const Icon = local ? Download : ExternalLink;
                  return (
                    <li key={resource.href}>
                      <a
                        href={resource.href}
                        download={local || undefined}
                        className="learn-action inline-flex items-center gap-2 rounded-md border border-learn-border bg-learn-raised px-3 py-2 text-[14px] text-learn-accent hover:bg-learn-hover"
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                        {resource.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </StudySection>
          <StudySection id="results" heading={sections[3][1]}>
            {output.status === "worked" ? (
              <>
                <p className="text-[15px] leading-7">{output.result[lang]}</p>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={l(lang, "Results table", "Bảng kết quả")}
                  className="learn-action mt-4 max-w-full overflow-x-auto rounded-md border border-learn-border"
                >
                  <table className="w-full min-w-[310px] table-fixed text-left text-[13px] sm:text-[14px]">
                    <thead className="bg-learn-raised">
                      <tr>
                        {output.table.columns.map((column) => (
                          <th
                            scope="col"
                            key={column[0]}
                            className="break-words px-2 py-2 sm:px-3"
                          >
                            {column[lang]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {output.table.rows.map(([group, ...cells]) => (
                        <tr
                          key={group![0]}
                          className="border-t border-learn-border"
                        >
                          <th
                            scope="row"
                            className="break-words px-2 py-2 font-medium sm:px-3"
                          >
                            {group![lang]}
                          </th>
                          {cells.map((cell, index) => (
                            <td
                              key={index}
                              className="px-2 py-2 tabular-nums sm:px-3"
                            >
                              {cell[lang]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="border-l-2 border-learn-accent pl-3">
                <h3 className="text-[15px] font-semibold">
                  {l(
                    lang,
                    "Planned output · No results estimated",
                    "Đầu ra dự kiến · Chưa ước lượng kết quả",
                  )}
                </h3>
                <p className={reading}>{output.deliverable[lang]}</p>
              </div>
            )}
            <h3 className="mb-1 mt-4 text-[16px] font-semibold">
              {output.status === "worked"
                ? l(lang, "Conclusion", "Kết luận")
                : l(
                    lang,
                    "How to interpret the results",
                    "Cách diễn giải kết quả",
                  )}
            </h3>
            <p className={reading}>{topic.conclusion[lang]}</p>
            <h3 className="mb-1 mt-3 text-[16px] font-semibold">
              {l(lang, "Limitations", "Giới hạn")}
            </h3>
            <p className={reading}>{topic.limit[lang]}</p>
          </StudySection>
          <StudySection id="papers" heading={sections[4][1]}>
            <ul className="grid gap-5">
              {topic.papers.map((paper) => (
                <li
                  key={paper.doi}
                  className="border-l-2 border-learn-border pl-3"
                >
                  <span className={badge}>
                    {paper.role === "Vietnam evidence"
                      ? l(lang, "Vietnam evidence", "Bằng chứng từ Việt Nam")
                      : l(
                          lang,
                          "International benchmark",
                          "Nghiên cứu quốc tế để tham chiếu",
                        )}
                  </span>
                  <a
                    href={`https://doi.org/${paper.doi}`}
                    lang="en"
                    className="learn-action mt-1 flex w-fit max-w-full items-start gap-2 rounded-sm text-[15px] font-semibold leading-6 text-learn-accent hover:underline"
                  >
                    {paper.title}
                    <ExternalLink
                      aria-hidden="true"
                      className="mt-1 size-3.5 shrink-0"
                    />
                  </a>
                  <p className="text-[13px] leading-6 text-learn-muted">
                    {paper.authors} · <em lang="en">{paper.journal}</em> ·{" "}
                    {paper.year} · {paper.setting[lang]}
                  </p>
                  <p className="mt-1 text-[14px] leading-6 text-learn-muted">
                    {paper.takeaway[lang]}
                  </p>
                </li>
              ))}
            </ul>
          </StudySection>
        </div>
      </div>
    </article>
  );
}
