import { ArrowLeft, ArrowRight, ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LearnLanguage } from "../lib/language";
import { financeThesisCount, financeThesisGroups, filterTheses, paperHref, regions, thesisCount, thesisGroups, thesisRoot, topicHref } from "../lib/researchGallery/theses";
import type { Access, Topic } from "../lib/researchGallery/theses/model";

const accessLabels: Record<Access, readonly [string, string]> = {
  download: ["Download or API", "Tải dữ liệu hoặc dùng API"],
  account: ["Register or accept terms", "Đăng ký hoặc chấp nhận điều khoản"],
  assemble: ["Assemble from published records", "Tổng hợp từ hồ sơ công khai"],
};
const maxWidth = "mx-auto w-full max-w-6xl pb-14 pt-5 sm:pt-8";
const linkStyle = "learn-action inline-flex items-center gap-2 rounded-md font-medium text-learn-accent hover:underline";

export function FintechThesisLink({ language }: { language: LearnLanguage }) {
  const vi = language === "vi";
  return (
    <div className="mt-5 border-l-2 border-learn-accent pl-4">
      <Link href={thesisRoot} className={`${linkStyle} min-h-9 text-[16px]`}>
        {vi ? `${thesisCount} đề tài khóa luận dùng dữ liệu thật` : `${thesisCount} thesis topics using real data`}<ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p className="max-w-2xl text-[14px] leading-6 text-learn-muted">{vi ? "Dành cho khóa luận tài chính, ngân hàng và kinh doanh có mô hình dữ liệu và sản phẩm web." : "For finance, banking and business theses with an applied model and a web product."}</p>
    </div>
  );
}

export function FintechThesisCatalog({ language, query, group, vietnamOnly, financeOnly, unsupervisedOnly }: { language: LearnLanguage; query: string; group?: string; vietnamOnly: boolean; financeOnly: boolean; unsupervisedOnly: boolean }) {
  const l = language === "vi" ? 1 : 0;
  const groups = filterTheses(query, group, vietnamOnly, { financeOnly, unsupervisedOnly });
  const total = groups.reduce((sum, item) => sum + item.topics.length, 0);
  const availableGroups = financeOnly ? financeThesisGroups : thesisGroups;
  const collection = (finance: boolean) => {
    const p = new URLSearchParams();
    if (finance) p.set("focus", "finance");
    if (query) p.set("q", query);
    if (group && (!finance || financeThesisGroups.some((item) => item.slug === group))) p.set("group", group);
    if (vietnamOnly) p.set("market", "vn");
    if (unsupervisedOnly) p.set("method", "unsupervised");
    return p.size ? `${thesisRoot}?${p}` : thesisRoot;
  };
  return (
    <div className={maxWidth} lang={language}>
      <nav aria-label={l ? "Điều hướng FinTech" : "FinTech navigation"} className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
        <Link href="/use-cases" className={`${linkStyle} min-h-9`}><ArrowLeft size={16} aria-hidden="true" />{l ? "Thư viện nghiên cứu" : "Research gallery"}</Link>
        <Link href="/use-cases/fintech/examples" className={`${linkStyle} min-h-9`}>{l ? "Tình huống trước đây" : "Earlier use cases"}</Link>
        <Link href="/use-cases/fintech/papers" className={`${linkStyle} min-h-9`}>{l ? "Thư viện bài báo" : "Paper library"}</Link>
      </nav>
      <header className="border-b border-learn-border pb-5 pt-3">
        <h1 className="text-[32px] font-semibold leading-tight sm:text-[43px]">{l ? "Đề tài khóa luận FinTech" : "FinTech thesis topics"}</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-learn-muted">{l ? `${thesisCount} đề tài tài chính, ngân hàng và kinh doanh dùng dữ liệu thật. Mỗi đề tài có bài báo đã công bố, cách lấy dữ liệu, thiết kế kiểm định và đề xuất sản phẩm web. Không dùng Kaggle, khảo sát hoặc dữ liệu mô phỏng.` : `${thesisCount} finance, banking and business proposals using real data. Each includes a published paper, a data access route, an evaluation design and a web app specification. No Kaggle, survey responses or simulated data.`}</p>
      </header>
      <nav aria-label={l ? "Bộ đề tài" : "Thesis collections"} className="flex flex-wrap gap-2 border-b border-learn-border py-3 text-[14px]">
        <Link href={collection(false)} aria-current={!financeOnly ? "page" : undefined} className="learn-action rounded-md border border-learn-border px-3 py-2 font-medium hover:bg-learn-hover aria-[current=page]:bg-learn-raised aria-[current=page]:text-learn-accent">{l ? "Tất cả đề tài" : "All topics"}</Link>
        <Link href={collection(true)} aria-current={financeOnly ? "page" : undefined} className="learn-action rounded-md border border-learn-border px-3 py-2 font-medium hover:bg-learn-hover aria-[current=page]:bg-learn-raised aria-[current=page]:text-learn-accent">{l ? `Tài chính và ngân hàng: ${financeThesisCount} đề tài mới` : `Finance and banking: ${financeThesisCount} new topics`}</Link>
      </nav>
      <form action={thesisRoot} method="get" role="search" className="grid items-end gap-3 border-b border-learn-border py-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_auto_auto_auto]">
        {financeOnly && <input name="focus" value="finance" type="hidden" />}
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Từ khóa" : "Keywords"}<input name="q" type="search" maxLength={120} defaultValue={query} placeholder={l ? "Ví dụ: dự báo, NLP, tín dụng" : "e.g. forecasting, NLP, credit"} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]" /></label>
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Nhóm đề tài" : "Topic group"}<select name="group" defaultValue={group ?? ""} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]"><option value="">{l ? "Tất cả nhóm" : "All groups"}</option>{availableGroups.map((item) => <option key={item.slug} value={item.slug}>{item.label[l]}</option>)}</select></label>
        <label className="flex min-h-10 items-center gap-2 px-1 text-[14px]"><input name="market" value="vn" type="checkbox" defaultChecked={vietnamOnly} className="accent-learn-accent" />{l ? "Có dữ liệu Việt Nam" : "Includes Vietnam data"}</label>
        <label className="flex min-h-10 items-center gap-2 px-1 text-[14px]"><input name="method" value="unsupervised" type="checkbox" defaultChecked={unsupervisedOnly} className="accent-learn-accent" />{l ? "Học không giám sát" : "Unsupervised learning"}</label>
        <button type="submit" className="learn-action inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-learn-border bg-learn-raised px-3 text-[14px] font-medium hover:bg-learn-hover"><Search size={16} aria-hidden="true" />{l ? "Tìm đề tài" : "Find topics"}</button>
      </form>
      <div className="flex flex-wrap items-baseline gap-x-4 border-b border-learn-border py-3 text-[14px] text-learn-muted">
        <p>{total} {l ? "đề tài" : total === 1 ? "topic" : "topics"}</p>
        {(query || group || vietnamOnly || unsupervisedOnly) && <Link href={financeOnly ? `${thesisRoot}?focus=finance` : thesisRoot} className={linkStyle}>{l ? "Xóa bộ lọc" : "Clear filters"}</Link>}
      </div>
      {total === 0 && <p className="py-8 text-learn-muted">{l ? "Không tìm thấy đề tài phù hợp." : "No topics match these filters."}</p>}
      {groups.map((item) => (
        <section key={item.slug} aria-labelledby={`thesis-${item.slug}`} className="border-b border-learn-border py-5">
          <h2 id={`thesis-${item.slug}`} className="mb-2 text-[20px] font-semibold">{item.label[l]}</h2>
          <ul className="divide-y divide-learn-border">
            {item.topics.map((topic) => (
              <li key={topic.slug}>
                <Link data-thesis-topic={topic.id} href={topicHref(topic)} className="learn-action grid min-w-0 grid-cols-[2ch_minmax(0,1fr)_1rem] items-start gap-x-3 rounded-md px-1 py-3 hover:bg-learn-hover sm:grid-cols-[2ch_minmax(0,1fr)_10rem_1rem] sm:items-center">
                  <span className="text-[13px] tabular-nums text-learn-muted">{topic.id}</span>
                  <div className="min-w-0"><h3 className="break-words text-[15px] font-semibold">{topic.title[l]}</h3><p className="mt-0.5 break-words text-[13px] leading-5 text-learn-muted">{topic.method}</p></div>
                  <span className="col-start-2 row-start-2 text-[12px] leading-5 text-learn-muted sm:col-start-3 sm:row-start-1">{regions[topic.region]?.[l]}</span>
                  <ArrowRight size={16} aria-hidden="true" className="col-start-3 row-start-1 mt-0.5 text-learn-accent sm:col-start-4" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-t border-learn-border py-4"><h2 className="text-[19px] font-semibold">{title}</h2><div className="mt-1.5 min-w-0 space-y-2 break-words text-[15px] leading-7 text-learn-muted">{children}</div></section>;
}

export function FintechThesisBrief({ language, topic }: { language: LearnLanguage; topic: Topic }) {
  const l = language === "vi" ? 1 : 0;
  const group = thesisGroups.find((item) => item.topics.includes(topic))!;
  return (
    <article className={maxWidth} lang={language} data-thesis-brief={topic.id}>
      <Link href={`${thesisRoot}?group=${group.slug}${financeThesisGroups.some((item) => item.slug === group.slug) ? "&focus=finance" : ""}`} className={`${linkStyle} min-h-9 text-[14px]`}><ArrowLeft size={16} aria-hidden="true" />{l ? "Về nhóm đề tài" : "Back to topic group"}</Link>
      <header className="max-w-4xl pb-6 pt-3">
        <p className="text-[14px] font-medium text-learn-accent">{group.label[l]} · {regions[topic.region]?.[l]} · {l ? "Đề tài" : "Topic"} {topic.id}</p>
        <h1 className="mt-2 break-words text-[30px] font-semibold leading-tight sm:text-[40px]">{topic.title[l]}</h1>
        <p className="mt-3 text-[16px] leading-7 text-learn-muted">{topic.question[l]}</p>
      </header>
      <div className="max-w-4xl">
        <Section title={l ? "Dữ liệu thật và cách tiếp cận" : "Real data and access"}>
          <p>{topic.sample[l]}</p>
          <ul className="space-y-2">
            {topic.sources.map(({ name, href, access }) => <li key={href} className="flex flex-wrap items-baseline gap-x-2"><a href={href} className={`${linkStyle} min-w-0 break-words`}><span>{name}</span><ExternalLink size={14} aria-hidden="true" className="shrink-0" /></a><span className="rounded border border-learn-border px-1.5 text-[12px] leading-5">{accessLabels[access][l]}</span></li>)}
          </ul>
        </Section>
        <Section title={l ? "Mô hình và kiểm định" : "Method and evaluation"}><p className="font-medium text-learn-text">{topic.method}</p><p>{topic.design[l]}</p></Section>
        <Section title={l ? "Sản phẩm web đề xuất" : "Proposed web product"}><p>{topic.product[l]}</p></Section>
        <Section title={l ? "Bài báo đã công bố" : "Published research"}><p><a href={paperHref(topic.paper)} className={`${linkStyle} break-words`}><span lang="en">{topic.paper[0]}</span><ExternalLink size={14} aria-hidden="true" className="shrink-0" /></a></p><p className="text-[13px]">{topic.paper[1]}</p></Section>
        <Section title={l ? "Trước khi đăng ký đề tài" : "Before committing to the topic"}>
          <p>{l ? "Tải một mẫu thật và kiểm tra nhãn, giai đoạn, quy mô mẫu, quyền sử dụng và điều kiện công bố sản phẩm. Báo cáo kết quả ngoài mẫu cùng sai số mô hình mốc. Ứng dụng phải dùng đầu ra của mô hình và hiện thời điểm dữ liệu; không công khai hồ sơ cá nhân hoặc dữ liệu không được phép phân phối." : "Obtain a real sample and verify the target labels, coverage, sample size, usage terms and app publication rights. Report held-out results alongside baseline errors. The app must use the fitted model’s output and display the data vintage; do not disclose personal records or redistribute restricted source data."}</p>
        </Section>
      </div>
    </article>
  );
}
