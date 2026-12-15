import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { LearnLanguage } from "../lib/language";
import type { LocalText } from "../lib/researchGallery/fields";
import { paperHref, topicHref, type Topic } from "../lib/researchGallery/theses/model";
import type { DetailedThesis, ReportPart } from "../lib/researchGallery/theses/deep-model";
import { ThesisResearchDemo } from "./ThesisResearchDemo";
import { DepositExhibit } from "./DepositExhibits";
import { BankSystemLab } from "./BankSystemLab";
import { FirmPeerLab } from "./FirmPeerLab";
import { noveltyLevels } from "../lib/researchGallery/theses/novelty";
import { primaryStudies } from "../lib/researchGallery/theses/primary-studies";

const guide = [
  ["proxy", ["Proxy paper: evidence and limits", "Bài báo tham chiếu: bằng chứng và giới hạn"]],
  ["novelty", ["Novelty and contribution", "Mức độ mới và đóng góp"]],
  ["vietnam", ["Vietnam data and feasibility", "Dữ liệu Việt Nam và tính khả thi"]],
  ["replication", ["Replication workflow", "Quy trình tái lập"]],
  ["extension", ["Research extension", "Mở rộng nghiên cứu"]],
  ["application", ["Web application", "Ứng dụng web"]],
] as const satisfies readonly [Exclude<keyof DetailedThesis, "demo">, LocalText][];
const link = "learn-action inline-flex max-w-full items-center gap-2 font-medium text-learn-accent hover:underline";

function Parts({ parts, l }: { parts: readonly ReportPart[]; l: 0 | 1 }) {
  return <div className="space-y-5">{parts.map(({ title, body, references, exhibit }) => <div key={title[0]}>
    <h3 className="text-[16px] font-semibold">{title[l]}</h3>
    <p className="mt-1 text-[15px] leading-7 text-learn-muted">{body[l]}</p>
    {references && <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
      {references.map(reference => <a className={link} key={reference.href} href={reference.href}>{reference.title[l]}<ExternalLink size={13} aria-hidden className="shrink-0"/></a>)}
    </div>}
    {exhibit && <DepositExhibit exhibit={exhibit} l={l}/>}
  </div>)}</div>;
}

export function ThesisDeepStudy({ topic, study, language }: { topic: Topic; study: DetailedThesis; language: LearnLanguage }) {
  const l = language === "vi" ? 1 : 0;
  const advanced = study.demo.kind === "deposit-forecast";
  const primary = primaryStudies[topic.id];
  return <div className={advanced ? "grid gap-x-9 lg:grid-cols-[minmax(0,1fr)_14rem]" : undefined}>
    <nav aria-label={l ? "Nội dung đề tài" : "Thesis contents"} className={`mb-5 flex flex-wrap gap-x-4 gap-y-1 border-y border-learn-border py-3 text-[13px] ${advanced ? "lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:flex-col lg:self-start" : ""}`}>
      {advanced && <Link className={`${link} mb-2 min-h-10 rounded-md bg-learn-hover px-3 text-[14px]`} href={`${topicHref(topic)}/lab`}>{l ? "Thực hành dự báo" : "Open forecast lab"}<ArrowRight size={16}/></Link>}
      {guide.map(([key, label], i) => <a key={key} href={`#study-${key}`} className={`${link} min-h-8`}>{advanced && <span className="text-learn-muted">0{i+1}</span>}{label[l]}</a>)}
    </nav>
    <div className={advanced ? "min-w-0 border-t border-learn-border lg:col-start-1 lg:row-start-1" : undefined}>
    {guide.map(([key, label], i) => <section key={key} id={`study-${key}`} aria-labelledby={`study-${key}-heading`} className="scroll-mt-24 border-b border-learn-border py-5">
      <h2 id={`study-${key}-heading`} className="mb-3 text-[20px] font-semibold">{i + 1}. {label[l]}</h2>
      {key === "proxy" && <p className="mb-3 break-words text-[14px]"><a href={paperHref(topic.paper)} className={link}><span lang="en">{topic.paper[0]}</span><ExternalLink aria-hidden="true" size={14} className="shrink-0" /></a> <span className="text-learn-muted">· {topic.paper[1]}</span></p>}
      {key === "proxy" && primary && <div className="mb-4 space-y-3">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
          <a className={link} href={primary.journal.rank}>Scopus CiteScore 2025 · {primary.journal.score} · Q1 · {primary.journal.subject[l]} <ExternalLink size={13}/></a>
          <a className={link} href={primary.journal.access}>{l ? "Tạp chí truy cập mở toàn phần" : "Fully open-access journal"} <ExternalLink size={13}/></a>
          <a className={link} href={`https://creativecommons.org/licenses/${primary.license}/4.0/`}>{l ? "Bài báo" : "Article"} · CC {primary.license.toUpperCase()} 4.0 <ExternalLink size={13}/></a>
        </div>
        {primary.analysis && <p className="text-[15px] leading-7 text-learn-muted">{primary.analysis[l]}</p>}
        {topic.backgroundPaper && <>
          <h3 className="font-semibold">{l ? "Tài liệu nền và giới hạn áp dụng" : "Background and transfer limits"}</h3>
          <a href={paperHref(topic.backgroundPaper)} className={link}><span lang="en">{topic.backgroundPaper[0]} · {topic.backgroundPaper[1]}</span><ExternalLink size={13} className="shrink-0"/></a>
        </>}
      </div>}
      <Parts parts={study[key]} l={l} />
      {key === "novelty" && <p data-novelty={topic.novelty.level} className="mt-3 text-[14px] font-medium text-learn-accent">{noveltyLevels[topic.novelty.level].label[l]}</p>}
      {key === "vietnam" && <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[14px]">
        {[study.demo.source, ...topic.sources.map((source) => ({ title: [source.name, source.name] as const, href: source.href }))].map(({ title, href }) => <li key={href}><a href={href} className={link}>{title[l]}<ExternalLink aria-hidden="true" size={14} className="shrink-0" /></a></li>)}
      </ul>}
      {key === "application" && <Link href={`${topicHref(topic)}/lab`} className={`${link} mt-4 min-h-10 rounded-md border border-learn-border px-3 text-[14px]`}>{l ? "Mở ứng dụng thực hành" : "Open the working app"}<ArrowRight aria-hidden="true" size={16} /></Link>}
    </section>)}
    </div>
  </div>;
}

export function ThesisLab({ topic, study, language }: { topic: Topic; study: DetailedThesis; language: LearnLanguage }) {
  const l = language === "vi" ? 1 : 0;
  const advanced = study.demo.kind === "deposit-forecast";
  return <article lang={language} data-thesis-lab={topic.id} className={`mx-auto w-full pb-14 pt-6 sm:pt-8 ${advanced ? "max-w-6xl" : "max-w-5xl"}`}>
    <Link href={`${topicHref(topic)}#study-application`} className={`${link} min-h-9 text-[14px]`}><ArrowLeft aria-hidden="true" size={16} />{l ? "Về hướng dẫn đề tài" : "Back to the study guide"}</Link>
    <header className="pb-4 pt-2"><h1 className="text-balance text-[30px] font-semibold leading-tight sm:text-[38px]">{study.demo.title[l]}</h1></header>
    {study.demo.kind === "deposit-forecast" ? <BankSystemLab l={l}/> :
      study.demo.kind === "dupont" ? <FirmPeerLab demo={study.demo} l={l}/> : <ThesisResearchDemo demo={study.demo} language={language} />}
  </article>;
}
