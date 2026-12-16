import {
  AlertThreshold,
  EvidenceReview,
  ResearchDesk,
  RuleTrace,
  SalesAudit,
  SavingsModel,
  TaxMarket,
} from "@/sites/learn/components/CaseLabs";
import { ReadingCodeBlock } from "@/sites/learn/components/ReadingCodeBlock";
import { reports } from "@/sites/learn/lib/researchGallery/theses/report-labs/studies";
import { prisma } from "@repo/db";
import { ResearchWorkspace } from "@/sites/learn/components/ResearchWorkspace";
import { DataLibrary } from "@/sites/learn/components/DataLibrary";
import { BankObservatory } from "@/sites/learn/components/BankObservatory";
import { bankPanel } from "@/sites/learn/lib/researchGallery/theses/concentration";
import { MarketLab } from "@/sites/learn/components/MarketLab";
import { marketInputs } from "@/sites/learn/lib/researchGallery/theses/market-labs/inputs";
import { observationsFor } from "@/sites/learn/lib/researchGallery/theses/report-labs/data";
import { ReportLab } from "@/sites/learn/components/ReportLab";
import { CreditLab } from "@/sites/learn/components/CreditLab";
import { creditStudies } from "@/sites/learn/lib/researchGallery/theses/credit-labs/studies";
import { auth } from "../../../../../auth";
import { CasePreview, ThesisPreview } from "@/sites/learn/components/CasePreview";
import { ResearchGallery, ResearchStudy } from "@/sites/learn/components/ResearchGallery";
import { ResearchPapers } from "@/sites/learn/components/ResearchPapers";
import { ThesisBrief, ThesisCatalog } from "@/sites/learn/components/FintechTheses";
import { ThesisLab } from "@/sites/learn/components/ThesisDeepStudy";
import { detailedFintech } from "@/sites/learn/lib/researchGallery/theses/deep-fintech";
import { translator, type LearnLanguage } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { learnCaseItems } from "@/sites/learn/lib/navigation";
import { rehypeLearnCode } from "@/sites/learn/lib/rehypeLearnCode";
import { getResearchTopic, researchTopicHref } from "@/sites/learn/lib/researchGallery";
import { isResearchField, researchFields } from "@/sites/learn/lib/researchGallery/fields";
import { countTheses, getThesis, relocatedThesis, relocatedThesisGroups, thesisCatalogs, thesisRootFor } from "@/sites/learn/lib/researchGallery/theses";
import { accessLabels, type Access } from "@/sites/learn/lib/researchGallery/theses/model";
import { noveltyLevels, type NoveltyLevel } from "@/sites/learn/lib/researchGallery/theses/novelty";
import { getStudyCase, type CaseSlug } from "@/sites/learn/lib/useCases";
import { paymentCode } from "@/sites/learn/lib/useCaseModels";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import Markdown from "react-markdown";

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ q?: string | string[]; group?: string | string[]; access?: string | string[]; novelty?: string | string[] }>;
};

function findRoute(slug: string[] = []) {
  const [field, topic] = slug;
  if(slug.length===1&&field==="ecommerce")permanentRedirect("/use-cases/business/theses?group=ecommerce");
  if(slug.length===1&&field==="workspace")return {kind:"workspace"} as const;
  if(slug.length===1&&field==="data-library")return {kind:"data-library"} as const;
  if (!slug.length) return { kind: "index" } as const;
  if (field && isResearchField(field)) {
    if (slug.length === 1 || (slug.length === 2 && topic === "theses")) return { kind: "theses", field } as const;
    if (slug.length === 4 && topic === "theses" && slug[2] && slug[3] === "lab") {
      const thesis = getThesis(slug[2], field);
      const study = detailedFintech[slug[2]];
      const report=thesis && reports[thesis.topic.id];
      if(thesis && report)return {kind:"report-lab", field, topic:thesis.topic, report} as const;
      if (field !== "fintech") notFound();
      const credit=thesis && creditStudies[thesis.topic.id];
      if (thesis && credit) return {kind:"credit-lab", topic:thesis.topic,credit} as const;
      if (thesis && study) return { kind: "thesis-lab", topic: thesis.topic, study } as const;
    }
    if (slug.length === 3 && topic === "theses" && slug[2]) {
      const thesis = getThesis(slug[2], field);
      if (thesis) return { kind: "thesis", field, ...thesis } as const;
      const moved = field === "fintech" ? relocatedThesis(slug[2]) : undefined;
      if (moved) permanentRedirect(`${thesisRootFor(moved)}/${slug[2]}`);
    }
    if (slug.length === 2 && topic) {
      if (topic === "examples") return { kind: "field", field } as const;
      if (topic === "papers") return { kind: "papers", field } as const;
      const study = getResearchTopic(field, topic);
      if (study) return { kind: "research", study } as const;
    }
  }
  if (slug.length === 1) {
    const item = learnCaseItems.find(entry => entry.slug === field);
    if (item) return { kind: "practice", item } as const;
  }
  notFound();
}

const caseWorkspaces = {
  "data-analysis": SalesAudit,
  "research-writing": ResearchDesk,
  "python-practice": PythonWorkspace,
  "academic-ai": EvidenceReview,
  "finance-modeling": SavingsModel,
  "economics-and-policy": TaxMarket,
  "predictive-modeling": AlertThreshold,
} satisfies Record<
  CaseSlug,
  (props: { language: LearnLanguage }) => React.ReactNode
>;

function PythonWorkspace({ language }: { language: LearnLanguage }) {
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h2 className="mb-3 text-[17px] font-semibold">
          {language === "vi" ? "Quy tắc bằng Python" : "The rule in Python"}
        </h2>
        <div className="learn-reading min-w-0 [&_pre]:max-w-full [&_pre]:overflow-x-auto">
          <Markdown
            skipHtml
            rehypePlugins={[rehypeLearnCode]}
            components={{
              pre: ({ children }) => (
                <ReadingCodeBlock>{children}</ReadingCodeBlock>
              ),
            }}
          >
            {`\`\`\`python\n${paymentCode}\`\`\``}
          </Markdown>
        </div>
      </div>
      <RuleTrace language={language} />
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const route = findRoute((await params).slug);
  const language = await getLearnLanguage();
  const lang = language === "vi" ? 1 : 0;
  if(route.kind==="workspace")return {title:lang?"Nghiên cứu của tôi":"My research",robots:{index:false}};
  if(route.kind==="data-library")return {title:lang?"Thư viện dữ liệu nghiên cứu":"Research data library"};
  if (route.kind === "report-lab") return {title:route.report.title[lang]+" | Learning Hub",description:route.topic.question[lang]};
  if (route.kind === "credit-lab") return {title:route.credit.title[lang]+" | Learning Hub", description:route.topic.question[lang]};
  if (route.kind === "thesis-lab") return { title: `${route.study.demo.title[lang]} | Learning Hub`, description: route.study.demo.status[lang] };
  if (route.kind === "theses" || route.kind === "thesis") {
    const field = researchFields[route.field].title[lang];
    const count = countTheses(route.field);
    const title = route.kind === "thesis" ? route.topic.title[lang] : lang ? `${count} đề tài khóa luận: ${field}` : `${count} ${field} thesis topics`;
    return { title: `${title} | Learning Hub`, description: route.kind === "thesis" ? route.topic.question[lang] : lang ? "Dữ liệu thật, bài báo đã công bố, phương pháp và sản phẩm web." : "Real data, published research, study designs and web app proposals." };
  }
  if (route.kind === "papers") {
    const title = researchFields[route.field].title[lang];
    return {
      title: `${lang ? "Bài báo xếp hạng cao" : "Ranked research papers"}: ${title} | Learning Hub`,
      description: lang
        ? "30 bài báo từ tạp chí hạng A hoặc A*, kèm gợi ý nghiên cứu tại Việt Nam."
        : "30 papers in A and A* journals with suggested research directions for Vietnam.",
    };
  }
  const study = route.kind === "practice" ? getStudyCase(route.item.slug) : undefined;
  const field = route.kind === "field" ? researchFields[route.field] : undefined;
  const research = route.kind === "research" ? route.study : undefined;
  return {
    title: `${research?.title[lang] ?? field?.title[lang] ?? study?.headline[lang] ?? (lang ? "Thư viện đề tài nghiên cứu" : "Research idea gallery")} | Learning Hub`,
    description: research?.idea[lang] ?? field?.description[lang] ?? study?.brief[lang],
  };
}

export default async function UseCasesPage({ params, searchParams }: Props) {
  const route = findRoute((await params).slug);
  const language = await getLearnLanguage();
  if (route.kind === "thesis-lab") return <ThesisLab topic={route.topic} study={route.study} language={language} />;
  const lang = language === "vi" ? 1 : 0;
  const queryParams=new URLSearchParams();
  for(const [key,value] of Object.entries(await searchParams)){
    if(typeof value==="string")queryParams.set(key,value);
    else if(Array.isArray(value))for(const item of value)queryParams.append(key,item);
  }
  if(route.kind==="workspace"){
    const userId=(await auth())?.user?.id;
    if(!userId)redirect("/login?callbackUrl="+encodeURIComponent("/use-cases/workspace"));
    return <ResearchWorkspace userId={userId} l={lang} selected={Number(queryParams.get("topic"))} compare={queryParams.getAll("compare")}/>;
  }
  if(route.kind==="data-library")return <DataLibrary l={lang} search={queryParams} signed={Boolean((await auth())?.user?.id)}/>;
  const inputs=route.kind==="report-lab"?marketInputs(route.topic.id,lang):null;
  if(route.kind==="report-lab")return <article lang={language} className="mx-auto min-w-0 max-w-6xl py-8" data-thesis-lab={route.topic.id}>
    <Link className="inline-flex items-center gap-2 text-[14px] text-learn-accent" href={thesisRootFor(route.field)+"/"+route.topic.slug}><ArrowLeft size={15}/>{lang?"Về đề tài":"Back to topic"}</Link>
    <h1 className="mb-3 mt-2 text-balance text-[30px] font-semibold leading-tight sm:text-[38px]">{route.topic.id===225?(lang?"Theo dõi mức độ tập trung ngân hàng":"Banking competition observatory"):route.report.title[lang]}</h1>
    <p className="mb-5 max-w-4xl text-[15px] leading-7 text-learn-muted">{route.topic.id===225?route.topic.question[lang]:route.report.procedure[lang]}</p>
    {route.topic.id===225&&<BankObservatory rows={bankPanel(observationsFor(225))} l={lang}/>}
    {route.topic.id===225&&<h2 className="mb-4 mt-8 text-[20px] font-semibold">{lang?"Đối chiếu bằng Python":"Cross-check in Python"}</h2>}
    {inputs?<MarketLab key={route.topic.id} {...inputs}/>:<ReportLab key={route.topic.id} id={route.topic.id} l={lang} table={observationsFor(route.topic.id)} modes={route.report.modes[lang]}/>}
  </article>;
  if(route.kind==="credit-lab")return <article lang={language} className="mx-auto min-w-0 max-w-6xl py-8" data-thesis-lab={route.topic.id}>
    <Link className="inline-flex items-center gap-2 text-[14px] text-learn-accent" href={thesisRootFor("fintech")+"/"+route.topic.slug}><ArrowLeft size={15}/>{lang?"Về đề tài":"Back to topic"}</Link>
    <h1 className="mb-4 mt-2 text-balance text-[30px] font-semibold leading-tight sm:text-[38px]">{route.credit.title[lang]}</h1>
    <CreditLab key={route.topic.id} id={route.topic.id} l={lang}/>
  </article>;
  if (route.kind === "thesis" || route.kind === "research" || route.kind === "practice") {
    const session = await auth();
    if (!(session?.user as { id?: string } | undefined)?.id) {
      if (route.kind === "thesis") return <ThesisPreview topic={route.topic} field={route.field} l={lang}
        hasLab={Boolean(reports[route.topic.id] || (route.field === "fintech" && (detailedFintech[route.topic.slug] || creditStudies[route.topic.id])))}/>;
      if (route.kind === "research") {
        const topic = route.study;
        return <CasePreview l={lang} title={topic.title} question={topic.question} summary={topic.idea}
          path={researchTopicHref(topic)} back={`/use-cases/${topic.field}/examples`}
          contents={["Sign in for the sources, research design, analysis steps, results or proposed deliverables, limitations and references.",
            "Đăng nhập để xem nguồn dữ liệu, thiết kế nghiên cứu, từng bước phân tích, kết quả hoặc sản phẩm dự kiến, giới hạn và tài liệu tham khảo."]}>
          <p>{topic.scope[lang]}</p>
        </CasePreview>;
      }
      const slug=route.item.slug;
      const study=getStudyCase(slug);
      const Workspace=caseWorkspaces[slug];
      return <>
        <CasePreview l={lang} title={study.headline} question={study.question} summary={study.brief}
          path={`/use-cases/${slug}`} back="/use-cases#practice" lab="#workspace"
          contents={["Sign in to check your reasoning, see the conclusion and explore further applications and related courses.",
            "Đăng nhập để đối chiếu cách lập luận, xem kết luận và tìm hiểu cách áp dụng vào các tình huống khác cùng học phần liên quan."]}/>
        <div id="workspace" className="scroll-mt-24 pb-12"><Workspace language={language}/></div>
      </>;
    }
  }
  if (route.kind === "thesis") return <ThesisBrief topic={route.topic} group={route.group} field={route.field} language={language} />;
  if (route.kind === "theses") {
    const { q, group, access, novelty } = await searchParams;
    const query = typeof q === "string" ? q.slice(0, 120).trim() : "";
    const filter = typeof access === "string" && Object.hasOwn(accessLabels, access) ? access as Access : undefined;
    const noveltyFilter = typeof novelty === "string" && Object.hasOwn(noveltyLevels, novelty) ? novelty as NoveltyLevel : undefined;
    const selectedGroup = typeof group === "string" ? group : undefined;
    if (route.field === "fintech" && selectedGroup && relocatedThesisGroups.some((slug) => slug === selectedGroup)) {
      const params = new URLSearchParams({ group: selectedGroup });
      if (query) params.set("q", query);
      if (filter) params.set("access", filter);
      if (noveltyFilter) params.set("novelty", noveltyFilter);
      permanentRedirect(`${thesisRootFor("business")}?${params}`);
    }
    const userId=(await auth())?.user?.id;
    const saved=userId?await prisma.learnThesisProject.findMany({where:{userId},select:{topicId:true}}):[];
    return <ThesisCatalog filters={queryParams} saved={userId?saved.map(p=>p.topicId):undefined} field={route.field} language={language} query={query} group={thesisCatalogs[route.field].some((item) => item.slug === selectedGroup) ? selectedGroup : undefined} access={filter} novelty={noveltyFilter} />;
  }
  if (route.kind === "papers") return <ResearchPapers field={route.field} language={language} />;
  if (route.kind === "index" || route.kind === "field") {
    const { q } = await searchParams;
    const query = typeof q === "string" ? q.slice(0, 120).trim() : "";
    return <ResearchGallery field={route.kind === "field" ? route.field : undefined} language={language} query={query} />;
  }
  if (route.kind === "research") return <ResearchStudy topic={route.study} language={language} />;

  const { item } = route;
  const t = translator(language);
  const l = (en: string, vi: string) => (language === "vi" ? vi : en);

  const study = getStudyCase(item.slug);
  const Workspace = caseWorkspaces[item.slug];
  const Icon = item.icon;
  return (
    <article
      lang={language}
      data-study-case={item.slug}
      className="mx-auto max-w-6xl pb-14 pt-5 sm:pt-8"
    >
      <nav
        aria-label={l("Case navigation", "Điều hướng tình huống")}
        className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]"
      >
        <Link
          href="/use-cases#practice"
          className="learn-action inline-flex min-h-9 items-center gap-2 rounded-md text-learn-muted hover:text-learn-accent"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {l("Interactive practice cases", "Tình huống thực hành tương tác")}
        </Link>
        <span className="inline-flex items-center gap-2 text-learn-accent">
          <Icon aria-hidden="true" className="size-4" />
          {t(item.title)}
        </span>
      </nav>
      <header className="mt-5 max-w-3xl">
        <h1 className="text-[31px] font-semibold leading-tight sm:text-[42px]">
          {study.headline[lang]}
        </h1>
        <p className="mt-3 text-[16px] leading-7 text-learn-muted">
          {study.brief[lang]}
        </p>
      </header>
      <div className="mt-5 border-l-2 border-learn-accent pl-4">
        <h2 className="text-[13px] font-semibold text-learn-accent">
          {l("Case question", "Câu hỏi tình huống")}
        </h2>
        <p className="mt-1 text-[15px] leading-6">{study.question[lang]}</p>
      </div>
      <div className="mt-6 min-w-0">
        <Workspace language={language} />
      </div>
      <details className="mt-5 rounded-lg border border-learn-border bg-learn-panel">
        <summary className="learn-action cursor-pointer rounded-lg px-4 py-3 text-[15px] font-semibold hover:bg-learn-hover">
          {l("Check your reasoning", "Đối chiếu lập luận")}
        </summary>
        <p className="border-t border-learn-border px-4 py-4 text-[15px] leading-7 text-learn-muted">
          {study.resolution[lang]}
        </p>
      </details>
      <section
        aria-labelledby="case-takeaway"
        className="mt-7 border-b border-learn-border pb-6"
      >
        <h2 id="case-takeaway" className="text-[20px] font-semibold">
          {l("What this shows", "Bài học từ tình huống")}
        </h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-7 text-learn-muted">
          {study.takeaway[lang]}
        </p>
        {study.reference && (
          <a
            href={study.reference.href}
            lang="en"
            className="learn-action mt-3 inline-flex items-start gap-2 rounded-sm text-[14px] leading-6 text-learn-accent hover:underline"
          >
            {study.reference.label}
            <ExternalLink
              aria-hidden="true"
              className="mt-1 size-3.5 shrink-0"
            />
          </a>
        )}
      </section>
      <section aria-labelledby="case-applications" className="mt-6">
        <h2 id="case-applications" className="text-[20px] font-semibold">
          {l("Where else you can use this", "Vận dụng vào tình huống khác")}
        </h2>
        <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {study.applications.map(({ title, body }) => (
            <li key={title[0]} className="border-l border-learn-border pl-4">
              <h3 className="text-[16px] font-semibold">{title[lang]}</h3>
              <p className="mt-1 text-[14px] leading-6 text-learn-muted">
                {body[lang]}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="case-courses"
        className="mt-7 border-t border-learn-border pt-6"
      >
        <h2 id="case-courses" className="text-[20px] font-semibold">
          {l("Learn the underlying skills", "Học những kỹ năng liên quan")}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {study.courses.map(({ id, label }) => (
            <li key={id} className="max-w-full">
              <Link
                href={`/courses/${id}`}
                className="learn-action inline-flex min-h-11 max-w-full items-center gap-2 rounded-md border border-learn-border px-3 py-2 text-[14px] leading-5 hover:bg-learn-hover hover:text-learn-accent"
              >
                <BookOpen
                  aria-hidden="true"
                  className="size-4 shrink-0 text-learn-accent"
                />
                <span className="min-w-0">{label[lang]}</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
