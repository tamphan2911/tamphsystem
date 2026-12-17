import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, LockKeyhole, Search } from "lucide-react";
import { fieldIds, isResearchField, researchFields, type ResearchField } from "../lib/researchGallery/fields";
import { directions, directionListHref, directionsRoot, selectDirections, type ResearchDirection } from "../lib/researchGallery/directions";
import { getThesis,topicHref } from "../lib/researchGallery/theses/published";
import { sections } from "../lib/researchGallery/directions/sections";
import { accessNames } from "../lib/researchGallery/directions/frames";

const link="learn-action inline-flex min-h-9 items-center gap-2 text-[14px] font-medium text-learn-accent hover:underline";
const heading="text-[20px] font-semibold leading-snug";
const input="learn-input w-full min-w-0 rounded-md px-3 text-[14px] min-h-10";
const action="learn-action inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-learn-accent px-4 text-[14px] font-medium text-white";
type Lang=0|1;

function replication(idea:ResearchDirection){
  const entry=getThesis(idea.slug,idea.section.field);
  return entry?.group.slug===idea.section.slug?topicHref(entry.topic,idea.section.field):undefined;
}

function IdeaRow({idea,l}:{idea:ResearchDirection;l:Lang}){
  return <li className="min-w-0 border-b border-learn-border">
    <Link data-direction={idea.slug} href={idea.href} prefetch={false}
      className="learn-action grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4 hover:bg-learn-hover">
      <div className="min-w-0">
        <h3 className="text-[16px] font-semibold leading-6">{idea.question[l]}</h3>
        <p className="mt-1 max-w-4xl text-[14px] leading-6 text-learn-muted">{idea.contribution[l]}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
          <span className="inline-flex items-center gap-1.5"><BookOpen size={14} aria-hidden/>{idea.papers.length} {l?"tài liệu":idea.papers.length===1?"reference":"references"}</span>
          {replication(idea)&&<strong className="text-learn-accent">{l?"Có dữ liệu, Jupyter và ứng dụng":"Data, notebook and lab"}</strong>}
          <span className="font-medium text-learn-accent">{accessNames[idea.population.access][l]}</span>
        </div>
      </div>
      <ArrowRight className="text-learn-accent" size={17} aria-hidden/>
    </Link>
  </li>;
}

export function DirectionLinks({l,field,query=""}:{l:Lang;field?:ResearchField;query?:string}){
  const items=selectDirections({field,query});
  return <section data-direction-links className="scroll-mt-20 border-b border-learn-border py-5">
    <div className="flex flex-wrap items-center justify-between gap-x-4">
      <h2 className={heading}>{l?"Hướng nghiên cứu từ công bố khoa học":"Publication-based research directions"} · {items.length}</h2>
      <Link className={link} href={directionListHref(field,query)}>{l?"Xem danh sách":"Browse directions"}<ArrowRight size={16} aria-hidden/></Link>
    </div>
    <p className="mb-3 text-[14px] leading-6 text-learn-muted">{l?
      "Mỗi hướng có câu hỏi, đóng góp dự kiến và phương pháp. Các hướng có dữ liệu thực hành được đánh dấu riêng.":
      "Each direction includes a question, potential contribution and method. Look for the data and lab label to find working studies."}</p>
    {query?<ul>{items.slice(0,3).map(idea=><IdeaRow key={idea.slug} idea={idea} l={l}/>)}</ul>:
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {(field?sections.filter(s=>s.field===field).map(s=>({key:s.slug,label:s.label,count:s.ideas.length,href:directionListHref(field,"",s.slug)})):
          fieldIds.map(id=>({key:id,label:researchFields[id].title,count:items.filter(i=>i.section.field===id).length,href:directionListHref(id)}))
        ).map(item=><Link key={item.key} className="learn-action flex min-h-11 items-center justify-between gap-3 rounded-md border border-learn-border bg-learn-panel px-3 py-2 text-[14px] font-medium hover:bg-learn-hover" href={item.href}>
          {item.label[l]}<span className="text-learn-accent">{item.count}</span>
        </Link>)}
      </div>}
  </section>;
}

export function DirectionCatalog({l,search}:{l:Lang;search:URLSearchParams}){
  const value=search.get("field")||"";
  const field=isResearchField(value)?value:undefined;
  const query=search.get("q")?.trim().slice(0,120)??"";
  const groups=sections.filter(s=>!field||s.field===field);
  const section=groups.find(g=>g.slug===search.get("section"))?.slug;
  const access=search.get("access")||"";
  const activeAccess=Object.hasOwn(accessNames,access)?access:"";
  const filtered=selectDirections({field,query,section,access:activeAccess});
  const tr=(en:string,vi:string)=>l?vi:en;
  return <article lang={l?"vi":"en"} data-direction-catalog className="mx-auto max-w-6xl pb-14 pt-6">
    <Link className={link} href="/use-cases"><ArrowLeft size={16} aria-hidden/>{tr("Research gallery","Thư viện nghiên cứu")}</Link>
    <h1 className="mt-3 text-[32px] font-semibold leading-tight sm:text-[40px]">{tr("Research directions","Hướng nghiên cứu")}</h1>
    <p className="mt-3 max-w-3xl text-[15px] leading-7 text-learn-muted">
      {tr("Questions for Vietnam inspired by the Tổng hợp công bố collection. Working studies are marked. The original proposals may require additional data.",
      "Gợi ý đề tài cho Việt Nam từ bộ Tổng hợp công bố. Các hướng có bài thực hành được đánh dấu riêng. Đề xuất ban đầu có thể cần thêm dữ liệu.")}
    </p>
    <nav className="mt-5 hidden flex-wrap gap-2 sm:flex" aria-label={tr("Research fields","Lĩnh vực nghiên cứu")}>
      {[undefined,...fieldIds].map(id=><Link key={id??"all"} href={directionListHref(id,query,"",activeAccess)}
        aria-current={id===field?"page":undefined}
        className="learn-action inline-flex min-h-10 items-center rounded-md border border-learn-border px-3 text-[14px] hover:bg-learn-hover aria-[current=page]:border-learn-accent aria-[current=page]:text-learn-accent">
        {id?researchFields[id].title[l]:tr("All fields","Tất cả lĩnh vực")} · {id?directions.filter(i=>i.section.field===id).length:directions.length}
      </Link>)}
    </nav>
    <form role="search" action={directionsRoot} className="my-4 grid items-end gap-3 border-y border-learn-border py-4 text-[14px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
      <label className="grid min-w-0 gap-1 sm:hidden">{tr("Field","Lĩnh vực")}
        <select className={input} name="field" key={field??"all"} defaultValue={field??""}>
          <option value="">{tr("All fields","Tất cả lĩnh vực")} · {directions.length}</option>
          {fieldIds.map(id=><option value={id} key={id}>{researchFields[id].title[l]} · {directions.filter(d=>d.section.field===id).length}</option>)}
        </select></label>
      <label className="grid min-w-0 gap-1">{tr("Topic, paper or DOI","Đề tài, bài báo hoặc DOI")}
        <input className={input} name="q" type="search" maxLength={120} defaultValue={query}/></label>
      <label className="grid min-w-0 gap-1">{tr("Section","Nhóm đề tài")}
        <select className={input} name="section" defaultValue={section??""}>
          <option value="">{tr("All sections","Tất cả nhóm")}</option>
          {groups.map(g=><option value={g.slug} key={g.slug}>{g.label[l]}</option>)}
        </select></label>
      <label className="grid min-w-0 gap-1">{tr("Data access","Tiếp cận dữ liệu")}
        <select className={input} name="access" defaultValue={activeAccess}>
          <option value="">{tr("All sources","Tất cả nguồn")}</option>
          {Object.entries(accessNames).map(([id,label])=><option key={id} value={id}>{label[l]}</option>)}
        </select></label>
      <button type="submit" className={action}><Search size={16} aria-hidden/>{tr("Search","Tìm kiếm")}</button>
    </form>
    <div className="flex flex-wrap items-center gap-x-4 text-[14px] text-learn-muted">
      <p>{filtered.length} {tr(filtered.length===1?"direction":"directions","hướng nghiên cứu")}</p>
      {(section||query||activeAccess)&&<Link href={directionListHref(field)} className={link}>{tr("Clear filters","Xóa bộ lọc")}</Link>}
    </div>
    {!filtered.length&&<p className="mt-6">{tr("No directions match these filters.","Không có đề tài phù hợp với bộ lọc.")}</p>}
    {groups.map(g=>{
      const items=filtered.filter(i=>i.section.slug===g.slug);
      return items.length?<section key={g.slug} id={g.slug} className="mt-7 scroll-mt-24">
        <p className="text-[14px] font-medium text-learn-accent">{researchFields[g.field].title[l]}</p>
        <h2 className={heading+" mt-1"}>{g.label[l]}</h2>
        <ul>{items.map(idea=><IdeaRow key={idea.slug} idea={idea} l={l}/>)}</ul>
      </section>:null;
    })}
  </article>;
}

export function DirectionDetail({idea,l,signed}:{idea:ResearchDirection;l:Lang;signed:boolean}){
  const {section,population,papers}=idea;
  const study=replication(idea);
  const tr=(en:string,vi:string)=>l?vi:en;
  const back=directionListHref(section.field,"",section.slug);
  const peers=directions.filter(i=>i.section.slug===section.slug&&i.slug!==idea.slug);
  return <article lang={l?"vi":"en"} data-direction-detail={idea.slug} className="mx-auto max-w-4xl space-y-6 break-words py-7 text-[15px] leading-7">
    <Link href={back} className={link}><ArrowLeft size={16} aria-hidden/>{researchFields[section.field].title[l]} · {section.label[l]}</Link>
    <header>
      <p className="text-[14px] font-medium text-learn-accent">{tr("Proposal","Đề xuất")} · {accessNames[population.access][l]}</p>
      <h1 className="mt-2 text-balance text-[29px] font-semibold leading-tight sm:text-[37px]">{idea.question[l]}</h1>
      <p className="mt-4 text-[16px] leading-7 text-learn-muted">{idea.contribution[l]}</p>
      {study&&<div className="mt-4 flex flex-wrap items-center gap-4">
        <Link className={action} data-study-link href={study}>{tr("Open study","Xem nghiên cứu")}<ArrowRight size={16}/></Link>
        <Link className={link} href={study+"/lab"}>{tr("Try the public lab","Mở ứng dụng thực hành")}<ArrowRight size={16}/></Link>
      </div>}
    </header>
    <section className="space-y-2 border-t border-learn-border pt-5">
      <h2 className={heading}>{study?tr("Data for the broader proposal","Dữ liệu để mở rộng nghiên cứu"):tr("Data needed","Dữ liệu cần có")}</h2>
      <p className="font-medium">{idea.records[l]}</p>
      <p>{population.scope[l]}</p>
      <div className="flex flex-wrap gap-x-4">
        {population.sources.map(([name,url])=><a className={link} key={url} href={url}>{name}<ExternalLink aria-hidden size={14}/></a>)}
      </div>
    </section>
    {signed?<section data-direction-method className="space-y-3 border-t border-learn-border pt-5">
      <h2 className={heading}>{tr("Method and checks","Phương pháp và cách kiểm tra")}</h2>
      <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-learn-accent">
        {idea.design[l].split(/(?<=[.!?]) +/).map(step=><li key={step}>{step}</li>)}
      </ol>
    </section>:<section className="space-y-3 border-y border-learn-border py-5">
      <h2 className={heading}>{tr("Research design","Thiết kế nghiên cứu")}</h2>
      <p>{study?tr("Sign in to read the full guide and download the data and Jupyter notebook. The lab is open to everyone.","Đăng nhập để đọc hướng dẫn đầy đủ, tải dữ liệu và sổ tay Jupyter. Bạn có thể dùng ứng dụng mà không cần đăng nhập."):tr("Sign in to see the proposed comparison, how to assess the result and what would weaken the interpretation. This proposal has no packaged dataset or lab.",
        "Đăng nhập để xem cách xây dựng nhóm so sánh, đánh giá kết quả và nhận biết khi nào cách giải thích không còn thuyết phục. Đề xuất này chưa có bộ dữ liệu và ứng dụng thực hành đi kèm.")}</p>
      <Link className={action} href={"/login?callbackUrl="+encodeURIComponent(study??idea.href)}><LockKeyhole size={16} aria-hidden/>{tr("Sign in to read the design","Đăng nhập để đọc phương pháp")}</Link>
    </section>}
    <section className="space-y-2">
      <h2 className={heading}>{tr("Source reading","Tài liệu gợi ý")} · {papers.length}</h2>
      <p className="text-[14px] leading-6 text-learn-muted">{tr("The papers suggest a research question. They do not establish its novelty or the proposed result in Vietnam.",
        "Các tài liệu gợi mở câu hỏi nghiên cứu, không khẳng định tính mới hay kết quả của đề xuất tại Việt Nam.")}</p>
      <ol className="divide-y divide-learn-border">
        {papers.map((p,i)=><li className="py-3" key={idea.references[i]}>
          <p className="font-medium">{p.title}</p>
          <p className="text-[14px] text-learn-muted">{[p.journal,p.year].filter(Boolean).join(" · ")}</p>
          {p.doi?<a className={link+" break-all"} href={"https://doi.org/"+p.doi}>DOI: {p.doi}<ExternalLink size={14} className="shrink-0" aria-hidden/></a>:
            <a className={link} href={"https://scholar.google.com/scholar?q="+encodeURIComponent('"'+p.title+'"')}>
              {tr("Search title · DOI unconfirmed","Tra cứu tiêu đề · Chưa xác nhận DOI")}<ExternalLink size={14} aria-hidden/>
            </a>}
        </li>)}
      </ol>
    </section>
    {peers.length>0&&<section className="border-t border-learn-border pt-5">
      <h2 className={heading}>{tr("In the same section","Cùng nhóm nghiên cứu")}</h2>
      <ul>{peers.map(p=><li key={p.slug}><Link className={link} href={p.href}>{p.question[l]}<ArrowRight className="shrink-0" size={15} aria-hidden/></Link></li>)}</ul>
    </section>}
  </article>;
}
