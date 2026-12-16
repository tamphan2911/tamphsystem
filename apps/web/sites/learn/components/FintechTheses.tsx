import { ArrowLeft, ArrowRight, ExternalLink, Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LearnLanguage } from "../lib/language";
import { countTheses, filterTheses, paperHref, regions, thesisCatalogs, thesisRootFor, topicHref } from "../lib/researchGallery/theses";
import { fieldIds, researchFields, type ResearchField } from "../lib/researchGallery/fields";
import { accessLabels, topicAccess, type Access, type Group, type Topic } from "../lib/researchGallery/theses/model";
import { noveltyLevels, type NoveltyLevel } from "../lib/researchGallery/theses/novelty";
import { StudyBookmark } from "./StudyBookmark";
import { fitsPlan,planLabels,levels,readiness } from "../lib/researchGallery/theses/planning";
import { StudyCourses } from "./StudyCourses";
import { StudyDesign } from "./StudyDesign";
import { ReportGuide } from "./ReportGuide";
import { reports } from "../lib/researchGallery/theses/report-labs/studies";
import { CreditGuide } from "./CreditGuide";
import { creditStudies } from "../lib/researchGallery/theses/credit-labs/studies";
import { detailedFintech } from "../lib/researchGallery/theses/deep-fintech";
import { ThesisDeepStudy } from "./ThesisDeepStudy";
import { studyFrame } from "../lib/researchGallery/theses/fintech-scope";
import { primaryStudies } from "../lib/researchGallery/theses/primary-studies";
const maxWidth = "mx-auto w-full max-w-6xl pb-14 pt-5 sm:pt-8";
const linkStyle = "learn-action inline-flex items-center gap-2 rounded-md font-medium text-learn-accent hover:underline";

export function ThesisLinks({ language, field }: { language: LearnLanguage; field?: ResearchField }) {
  const l = language === "vi" ? 1 : 0;
  return (
    <nav aria-label={l ? "Đề tài khóa luận theo ngành" : "Thesis topics by field"} className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-l-2 border-learn-accent pl-4">
      <Link className={linkStyle} href="/use-cases/business/theses?group=ecommerce">{l?"Thương mại điện tử":"E-commerce"}</Link>
      <Link className={linkStyle} href="/use-cases/workspace">{l?"Nghiên cứu của tôi":"My research"}</Link>
      <Link className={linkStyle} href="/use-cases/data-library">{l?"Thư viện dữ liệu":"Data library"}</Link>
      {(field ? [field] : fieldIds).map((id) => <Link key={id} href={thesisRootFor(id)} className={`${linkStyle} min-h-9 text-[14px]`}>{researchFields[id].title[l]} · {countTheses(id)} {l ? "đề tài" : "topics"}<ArrowRight size={14} aria-hidden="true" /></Link>)}
    </nav>
  );
}

function AccessTag({ access, l }: { access: Access; l: 0 | 1 }) {
  return <span data-data-access={access} className="inline-block max-w-full rounded border border-learn-border bg-learn-raised px-1.5 py-0.5 text-[12px] font-medium leading-4 text-learn-text">{accessLabels[access][l]}</span>;
}

function NoveltyTag({ level, l }: { level: NoveltyLevel; l: 0 | 1 }) {
  return <span data-novelty={level} className="inline-block max-w-full rounded border border-learn-border px-1.5 py-0.5 text-[12px] font-medium leading-4 text-learn-accent">{noveltyLevels[level].label[l]}</span>;
}

const noveltyNotice = [
  "These are provisional assessments of the proposal, not claims of originality. Check recent studies before settling on a topic.",
  "Mức này đánh giá hướng đề xuất, chưa khẳng định đề tài là mới. Cần đọc các nghiên cứu gần đây trước khi chốt đề tài.",
] as const;

export function ThesisCatalog({ field, language, query, group, access, novelty,filters=new URLSearchParams(),saved }: { filters?:URLSearchParams;saved?:number[];field: ResearchField; language: LearnLanguage; query: string; group?: string; access?: Access; novelty?: NoveltyLevel }) {
  const l = language === "vi" ? 1 : 0;
  const groups = filterTheses(field, query, group, access, novelty)
    .map(g=>({...g,topics:g.topics.filter(t=>fitsPlan(t,filters))})).filter(g=>g.topics.length);
  const advanced=["ready","method","code","weeks"].some(k=>filters.get(k));
  const total = groups.reduce((sum, item) => sum + item.topics.length, 0);
  const root = thesisRootFor(field);
  const title = researchFields[field].title[l];
  const count = countTheses(field);
  const topics = thesisCatalogs[field].flatMap(({ topics }) => topics);
  const availableAccess = new Set(topics.map(topicAccess));
  const availableNovelty = new Set(topics.map((topic) => topic.novelty.level));
  return (
    <div className={maxWidth} lang={language}>
      <nav aria-label={l ? "Điều hướng đề tài" : "Thesis navigation"} className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
        <Link href="/use-cases" className={`${linkStyle} min-h-9`}><ArrowLeft size={16} aria-hidden="true" />{l ? "Thư viện nghiên cứu" : "Research gallery"}</Link>
        <Link href="/use-cases/workspace" className={linkStyle}>{l?"Nghiên cứu của tôi":"My research"}{saved?.length?" · "+saved.length:""}</Link>
        <Link href="/use-cases/data-library" className={linkStyle}>{l?"Thư viện dữ liệu":"Data library"}</Link>
        <Link href={`/use-cases/${field}/examples`} className={`${linkStyle} min-h-9`}>{l ? "Tình huống nghiên cứu" : "Research cases"}</Link>
        <Link href={`/use-cases/${field}/papers`} className={`${linkStyle} min-h-9`}>{l ? "Thư viện bài báo" : "Paper library"}</Link>
      </nav>
      <header className="border-b border-learn-border pb-5 pt-3">
        <h1 className="text-[32px] font-semibold leading-tight sm:text-[43px]">{l ? `Đề tài khóa luận: ${title}` : `${title} thesis topics`}</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-7 text-learn-muted">{l ? `${count} đề tài dùng dữ liệu thật, ưu tiên ứng dụng tại Việt Nam. Mỗi đề tài có bài báo tham khảo, nguồn dữ liệu, cách đánh giá và đề xuất ứng dụng web.` : `${count} real-data proposals, with Vietnam applications prioritized. Each brief includes a published reference, a data route, an evaluation design, and a web app.`}</p>
        {field === "fintech" && <p className="mt-3 text-[14px] text-learn-muted">
          <Link href={root + "?q=Q1"} className={linkStyle}>{l ? "Nghiên cứu có bài báo Q1 truy cập mở" : "Studies with Q1 open-access papers"} <ArrowRight size={14}/></Link>
          {" · "}{l ? "Theo ngành trong Scopus CiteScore 2025. Các đề xuất còn lại chỉ có tài liệu nền." : "By subject in Scopus CiteScore 2025. Other proposals have background reading only."}
        </p>}
      </header>
      <form action={root} method="get" role="search" className="grid items-end gap-3 border-b border-learn-border py-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))_auto]">
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Từ khóa" : "Keywords"}<input name="q" type="search" maxLength={120} defaultValue={query} placeholder={l ? "Ví dụ: dự báo, NLP, tín dụng" : "e.g. forecasting, NLP, credit"} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]" /></label>
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Nhóm đề tài" : "Topic group"}<select name="group" defaultValue={group ?? ""} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]"><option value="">{l ? "Tất cả nhóm" : "All groups"}</option>{thesisCatalogs[field].map((item) => <option key={item.slug} value={item.slug}>{item.label[l]}</option>)}</select></label>
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Khả năng tiếp cận dữ liệu" : "Data availability"}<select name="access" defaultValue={access ?? ""} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]"><option value="">{l ? "Mọi hình thức" : "Any access type"}</option>{(Object.keys(accessLabels) as Access[]).filter((key) => availableAccess.has(key)).map((key) => <option key={key} value={key}>{accessLabels[key][l]}</option>)}</select></label>
        <label className="grid min-w-0 gap-1 text-[13px] font-medium">{l ? "Mức độ mới" : "Novelty level"}<select name="novelty" defaultValue={novelty ?? ""} className="learn-input min-h-10 w-full min-w-0 rounded-md px-3 text-[14px]"><option value="">{l ? "Mọi mức" : "Any novelty level"}</option>{(Object.keys(noveltyLevels) as NoveltyLevel[]).filter((key) => availableNovelty.has(key)).map((key) => <option key={key} value={key}>{noveltyLevels[key].label[l]}</option>)}</select></label>
        <button type="submit" className="learn-action inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-learn-border bg-learn-raised px-3 text-[14px] font-medium hover:bg-learn-hover"><Search size={16} aria-hidden="true" />{l ? "Tìm đề tài" : "Find topics"}</button>
        <details open={advanced} className="col-span-full text-sm">
          <summary className="cursor-pointer text-learn-accent">{l?"Điều kiện thực hiện và thời gian":"Feasibility and time"}</summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["ready","method","code","weeks"].map((name,i)=><label key={name} className="grid gap-1">
              {(l?["Dữ liệu","Phương pháp","Lập trình","Thời gian tối đa"]:["Readiness","Method difficulty","Coding difficulty","Time budget"])[i]}
              <select name={name} className="learn-input min-h-10 min-w-0 rounded-md px-2" defaultValue={filters.get(name)??""}>
                <option value="">{l?"Tất cả":"Any"}</option>
                {i===0?Object.entries(readiness).map(([k,t])=><option key={k} value={k}>{t[l]}</option>):i===3?[12,16,20,24].map(n=><option key={n} value={n}>{n} {l?"tuần":"weeks"}</option>):levels.map((t,j)=><option key={j} value={j}>{t[l]}</option>)}
              </select>
            </label>)}
          </div>
          <p className="mt-3 text-learn-muted">{l?"Ước tính theo độ phức tạp của phương pháp, khối lượng lập trình và việc thu thập dữ liệu. Chưa tính thời gian chờ cấp quyền. Không đảm bảo khả năng công bố.":"Planning estimates use method complexity, coding and collection effort. Approval delays are extra. Publication is not guaranteed."}</p>
        </details>
      </form>
      <div className="flex flex-wrap items-baseline gap-x-4 border-b border-learn-border py-3 text-[14px] text-learn-muted">
        <p>{total} {l ? "đề tài" : total === 1 ? "topic" : "topics"}</p>
        {(advanced || query || group || access || novelty) && <Link href={root} className={linkStyle}>{l ? "Xóa bộ lọc" : "Clear filters"}</Link>}
        <details className="min-w-0 sm:ml-auto">
          <summary className="learn-action cursor-pointer rounded-sm font-medium text-learn-accent">{l ? "Cách đánh giá mức độ mới" : "How novelty is rated"}</summary>
          <dl className="mt-2 max-w-2xl space-y-2 leading-6">{Object.values(noveltyLevels).map(({ label, definition }) => <div key={label[0]}><dt className="font-semibold text-learn-text">{label[l]}</dt><dd>{definition[l]}</dd></div>)}</dl>
          <p className="mt-2 max-w-2xl leading-6">{noveltyNotice[l]}</p>
        </details>
      </div>
      {total === 0 && <p className="py-8 text-learn-muted">{l ? "Không tìm thấy đề tài phù hợp." : "No topics match these filters."}</p>}
      {groups.map((item) => (
        <section key={item.slug} aria-labelledby={`thesis-${item.slug}`} className="border-b border-learn-border py-5">
          <h2 id={`thesis-${item.slug}`} className="mb-2 text-[20px] font-semibold">{item.label[l]}</h2>
          <ul className="divide-y divide-learn-border">
            {item.topics.map((topic) => (
              <li key={topic.slug} className="grid grid-cols-[minmax(0,1fr)_auto] items-center">
                <Link data-thesis-topic={topic.id} href={topicHref(topic, field)} className="learn-action grid min-w-0 grid-cols-[3ch_minmax(0,1fr)_1rem] items-start gap-x-3 rounded-md px-1 py-2.5 hover:bg-learn-hover sm:grid-cols-[3ch_minmax(0,1fr)_11rem_1rem] sm:items-center">
                  <span className="text-[13px] tabular-nums text-learn-muted">{topic.id}</span>
                  <div className="min-w-0"><h3 className="break-words text-[15px] font-semibold">{topic.title[l]}</h3>
                    <p className="mt-0.5 break-words text-[13px] leading-5 text-learn-muted">{topic.method}</p>
                    {(field === "fintech" || reports[topic.id]) && <div className="mt-1 flex flex-wrap gap-x-3 text-[12px] font-medium text-learn-accent">
                      <span>{studyFrame(topic.id)?.label[l]}</span>
                      {primaryStudies[topic.id] && <span>CiteScore Q1 · {l ? "Truy cập mở" : "Open access"}</span>}
                      {(detailedFintech[topic.slug] || creditStudies[topic.id] || reports[topic.id]) && <span>{l ? "Hướng dẫn và ứng dụng thực hành" : "Research guide and working app"}</span>}
                    </div>}
                    <p className="mt-1 text-xs leading-5 text-learn-muted">{planLabels(topic,l).slice(0,4).map(([name,value],i)=>i===1||i===2?name+": "+value:value).join(" · ")}</p>
                  </div>
                  <div className="col-start-2 row-start-2 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-[12px] leading-5 text-learn-muted sm:col-start-3 sm:row-start-1 sm:pt-0"><span>{regions[topic.region]?.[l]}</span><AccessTag access={topicAccess(topic)} l={l} /><NoveltyTag level={topic.novelty.level} l={l} /></div>
                  <ArrowRight size={16} aria-hidden="true" className="col-start-3 row-start-1 mt-0.5 text-learn-accent sm:col-start-4" />
                </Link>
                <StudyBookmark id={topic.id} l={l} signed={!!saved} saved={!!saved?.includes(topic.id)} path={root+"?q="+topic.id}/>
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

export function ThesisBrief({ field, group, language, topic }: { field: ResearchField; group: Group; language: LearnLanguage; topic: Topic }) {
  const l = language === "vi" ? 1 : 0;
  const study = field === "fintech" ? detailedFintech[topic.slug] : undefined;
  const scope = field === "fintech" ? studyFrame(topic.id) : undefined;
  return (
    <article className={maxWidth} lang={language} data-thesis-brief={topic.id}>
      <Link href={`${thesisRootFor(field)}?group=${group.slug}`} className={`${linkStyle} min-h-9 text-[14px]`}><ArrowLeft size={16} aria-hidden="true" />{l ? "Về nhóm đề tài" : "Back to topic group"}</Link>
      <header className="max-w-4xl pb-6 pt-3">
        <p className="text-[14px] font-medium text-learn-accent">{group.label[l]} · {regions[topic.region]?.[l]} · {l ? "Đề tài" : "Topic"} {topic.id}</p>
        <h1 className="mt-2 break-words text-[30px] font-semibold leading-tight sm:text-[40px]">{topic.title[l]}</h1>
        <p className="mt-3 text-[16px] leading-7 text-learn-muted">{topic.question[l]}</p>
        {(reports[topic.id]||study||creditStudies[topic.id])&&<Link href={"/use-cases/data-library?topic="+topic.id} className={linkStyle+" mt-3 text-sm"}>{l?"Dữ liệu và từ điển biến":"Dataset and dictionary"}</Link>}
        {scope && <div className="mt-4 border-l-2 border-learn-accent pl-4 text-[14px] leading-6">
          <strong>{l ? "Tổng thể nghiên cứu đề xuất" : "Proposed research population"} · {scope.label[l]}</strong>
          <p className="mt-1 text-learn-muted">{scope.design[l]}</p>
        </div>}
      </header>
      <div className={study?.demo.kind === "deposit-forecast" ? "w-full" : "max-w-4xl"}>
        <details className="border-t border-learn-border py-4"><summary className="cursor-pointer font-medium">{l?"Đánh giá khả thi dự kiến":"Feasibility estimate"}</summary>
          <dl>{planLabels(topic,l).map(([k,v])=><div key={k} className="grid gap-1 py-1 sm:grid-cols-2"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </details>
        <StudyCourses topic={topic} group={group.slug} l={l}/>
        <StudyDesign topic={topic} l={l}/>
        {reports[topic.id] ? <ReportGuide topic={topic} field={field} l={l}/> : field==="fintech" && creditStudies[topic.id] ? <CreditGuide topic={topic} l={l}/> : study ? <ThesisDeepStudy topic={topic} study={study} language={language} /> : <>
        <Section title={l ? "Mức độ mới của đề tài" : "Proposed novelty"}>
          <NoveltyTag level={topic.novelty.level} l={l} />
          <p>{topic.novelty.rationale[l]}</p>
          <p className="text-[13px] leading-6">{noveltyNotice[l]}</p>
        </Section>
        <Section title={l ? "Dữ liệu thật và cách tiếp cận" : "Real data and access"}>
          <AccessTag access={topicAccess(topic)} l={l} />
          <p>{topic.sample[l]}</p>
          <ul className="space-y-2">
            {topic.sources.map(({ name, href, access }) => <li key={href} className="flex flex-wrap items-baseline gap-x-2"><a href={href} className={`${linkStyle} min-w-0 break-words`}><span>{name}</span><ExternalLink size={14} aria-hidden="true" className="shrink-0" /></a><span className="rounded border border-learn-border px-1.5 text-[12px] leading-5">{accessLabels[access][l]}</span></li>)}
          </ul>
        </Section>
        <Section title={l ? "Mô hình và kiểm định" : "Method and evaluation"}><p className="font-medium text-learn-text">{topic.method}</p><p>{topic.design[l]}</p></Section>
        <Section title={l ? "Sản phẩm web đề xuất" : "Proposed web product"}><p>{topic.product[l]}</p></Section>
        <Section title={field === "fintech" && !primaryStudies[topic.id]
          ? (l ? "Tài liệu nền · chưa xác minh Q1 và truy cập mở" : "Background reading · Q1 and open access not verified")
          : (l ? "Bài báo đã công bố" : "Published research")}><p><a href={paperHref(topic.paper)} className={`${linkStyle} break-words`}><span lang="en">{topic.paper[0]}</span><ExternalLink size={14} aria-hidden="true" className="shrink-0" /></a></p><p className="text-[13px]">{topic.paper[1]}</p>{topic.evidence && <p>{topic.evidence[l]}</p>}</Section>
        </>}
        <Section title={l ? "Trước khi đăng ký đề tài" : "Before committing to the topic"}>
          <p>{l ? "Tải một mẫu thật và kiểm tra nhãn, giai đoạn, quy mô mẫu, quyền sử dụng và điều kiện công bố sản phẩm. Báo cáo kết quả ngoài mẫu cùng sai số mô hình mốc. Ứng dụng phải dùng đầu ra của mô hình và hiện thời điểm dữ liệu; không công khai hồ sơ cá nhân hoặc dữ liệu không được phép phân phối." : "Obtain a real sample and verify the target labels, coverage, sample size, usage terms and app publication rights. Report held-out results alongside baseline errors. The app must use the fitted model’s output and display the data vintage; do not disclose personal records or redistribute restricted source data."}</p>
        </Section>
      </div>
    </article>
  );
}
