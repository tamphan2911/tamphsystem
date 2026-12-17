import Link from "next/link";
import {Download} from "lucide-react";
import {publishedTopic,reviews} from "../lib/researchGallery/theses/reviewed";
import {getLibrary,catalogEntries,describeField,hasFiles,provenance} from "../lib/researchGallery/theses/library";
import {fieldIds,researchFields} from "../lib/researchGallery/fields";

const root="/use-cases/data-library";
const link="inline-flex items-center gap-2 text-learn-accent hover:underline";
const input="learn-input min-h-10 min-w-0 rounded-md px-3";
export function DataLibrary({l,search,signed}:{l:0|1;search:URLSearchParams;signed:boolean}){
  const {assets,byTopic}=getLibrary();
  const tr=(a:string,b:string)=>l?b:a;
  const id=Number(search.get("topic"));
  const field=search.get("field")||"";
  const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
  const q=search.get("q")?.trim().slice(0,100)||"";
  const matches=catalogEntries.flatMap(e=>publishedTopic(e.topic).map(topic=>({...e,topic}))).filter(e=>(!field||field===e.field)&&(!id||e.topic.id===id)).filter(({topic:t})=>{
    const info=assets.get(byTopic.get(t.id)??"")?.info;
    const text=normalize([t.id,...t.title,...t.sources.map(s=>s.name),info?.fingerprint,...(info?.fields.map(v=>v.name)??[])].join(" "));
    return normalize(q).split(/\s+/).every(w=>text.includes(w));
  });
  const unique=Array.from(new Map(matches.map(e=>[byTopic.get(e.topic.id)??e.topic.slug,e])).values());
  const page=Math.max(1,Math.min(Math.ceil(unique.length/20),Math.floor(Number(search.get("page")))||1));
  const url=(p:number)=>root+"?"+new URLSearchParams({q,field,page:String(p)});
  return <main className="mx-auto max-w-6xl space-y-5 py-7" data-library>
    <Link className={link} href="/use-cases">{tr("Research gallery","Thư viện nghiên cứu")}</Link>
    <h1 className="text-[32px] font-semibold">{tr("Research data library","Thư viện dữ liệu nghiên cứu")}</h1>
    <p className="text-learn-muted">{tr("Content IDs identify exact snapshots. Counts refer to included observations, not full source populations. Blanks count only missing cells in the prepared file.","Mã phiên bản xác định nội dung từng tệp. Số dòng chỉ tính các quan sát trong mẫu. Số ô trống không bao gồm bản ghi đã bị loại trước khi lập tệp.")}</p>
    <form action={root} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
      <input className={input} name="q" type="search" aria-label={tr("Find data","Tìm dữ liệu")} placeholder={tr("Topic, field name, source or version","Đề tài, tên cột, nguồn hoặc phiên bản")} defaultValue={q}/>
      <select name="field" aria-label={tr("Field","Ngành")} defaultValue={field} className={input}><option value="">{tr("All fields","Tất cả ngành")}</option>{fieldIds.map(f=><option key={f} value={f}>{researchFields[f].title[l]}</option>)}</select>
      <button className="rounded-md bg-learn-accent px-5 py-2 font-medium text-white">{tr("Search","Tìm kiếm")}</button>
    </form>
    <div className="flex flex-wrap gap-4 text-sm"><b>{unique.length} {tr("sources","nguồn")} · {matches.length} {tr("topics","đề tài")}</b><Link className={link} href={root}>{tr("Reset","Đặt lại")}</Link></div>
    <div className="divide-y divide-learn-border border-y border-learn-border">{unique.slice((page-1)*20,page*20).map(({topic:t,path})=>{
      const asset=assets.get(byTopic.get(t.id)??"");
      const info=asset?.info;
      const {links,note}=provenance(t,l);
      return <details key={t.id} open={id===t.id} className="py-4">
        <summary className="cursor-pointer font-medium">{t.title[l]}
          <span className="mt-1 block text-sm font-normal text-learn-muted">
            {info?(info.rows?tr("Pilot","Mẫu")+" · "+info.rows+" "+tr("rows","dòng")+" · "+info.fields.length+" "+tr("fields","cột")+" · "+info.missing+" "+tr("blank cells","ô trống"):tr("Empty template · permission required","Mẫu trống · cần cấp quyền")):tr("External archive","Kho ngoài")}
            {info?.time?.range&&" · "+info.time.range.join(" → ")} {info&&" · #"+info.fingerprint}
          </span>
        </summary>
        <div className="mt-4 space-y-3 break-words text-sm leading-6">
          <Link className={link} href={path}>{tr("Study guide","Hướng dẫn nghiên cứu")}</Link>
          {!signed?<div><Link className={link} href={"/login?callbackUrl="+encodeURIComponent(root+"?topic="+t.id)}>{tr("Sign in for details and available files","Đăng nhập để xem chi tiết và tải tệp hiện có")}</Link></div>:<>
            <p>{note}</p>
            <div className="flex flex-wrap gap-x-4">{links.map(([name,url])=><a key={url+name} href={url} className={link}>{name}</a>)}</div>
            {info&&<div className="max-h-72 overflow-auto"><table className="w-full min-w-[440px] text-left tabular-nums">
              <thead className="sticky top-0 bg-learn-panel"><tr>{[tr("Column","Cột"),tr("Description / type","Ý nghĩa / loại"),tr("Distinct","Số giá trị"),tr("Missing","Thiếu"),tr("Range","Khoảng")].map(v=><th key={v} className="py-2">{v}</th>)}</tr></thead>
              <tbody>{info.fields.map(f=><tr key={f.name} className="border-t border-learn-border"><th className="pr-2">{f.name}</th><td>{describeField(t.id,f.name)?.[l]??(!info.rows?"—":f.numeric?tr("Numeric","Số"):tr("Text / identifier","Văn bản / mã"))}</td><td>{f.unique}</td><td>{f.missing}</td><td>{f.range?.join(" … ")}</td></tr>)}</tbody>
            </table></div>}
            {asset?.uses.filter(u=>reviews[u.topic.id]).map(u=><div className="flex flex-wrap gap-x-4" key={u.topic.id}>
              <Link href={u.path} className={link}>{reviews[u.topic.id]!.title[l]}</Link>
              {hasFiles(u.topic.id)?["data.csv",l?"vi.ipynb":"en.ipynb"].map(f=><a key={f} className={link} href={"/api/learn/theses/"+u.topic.slug+"/"+f}><Download size={15}/>{f}</a>):<Link href={u.path+"/lab"} className={link}>{tr("Open lab sample","Mở mẫu thực hành")}</Link>}
            </div>)}
          </>}
        </div>
      </details>;
    })}</div>
    <div className="flex gap-6">{page>1&&<Link className={link} href={url(page-1)}>{tr("Previous","Trước")}</Link>}{page*20<unique.length&&<Link className={link} href={url(page+1)}>{tr("Next","Tiếp")}</Link>}</div>
  </main>;
}
