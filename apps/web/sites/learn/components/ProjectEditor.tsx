"use client";
import {useState,useTransition} from "react";
import {useRouter} from "next/navigation";
import {updateStudy} from "../../../app/(subdomains)/learn/use-cases/actions";
import {draftFields,milestones,type Draft} from "../lib/researchGallery/theses/draft";
import {Download,Save,Trash2} from "lucide-react";

type Props={id:number;revision:number;initial:Draft;defaults:Draft;title:string;l:0|1};
export function ProjectEditor({id,revision,initial,defaults,title,l}:Props){
  const [draft,setDraft]=useState<Draft>({...defaults,...initial});
  const [version,setVersion]=useState(revision);
  const [message,setMessage]=useState("");
  const [busy,start]=useTransition();
  const [dirty,setDirty]=useState(false);
  const router=useRouter();
  const tr=(a:string,b:string)=>l?b:a;
  const done=draft.done??[];
  const inputKeys=Object.keys(draftFields) as (keyof typeof draftFields)[];
  const proposal=["# "+title,...inputKeys.filter(k=>k!=="notes").map(k=>"## "+draftFields[k][l]+"\n\n"+(draft[k]||""))].join("\n\n");
  const control="learn-action inline-flex min-h-10 items-center gap-2 rounded-md border border-learn-border px-3 hover:bg-learn-hover";
  function change(input:Draft){setDraft(d=>({...d,...input}));setMessage("");setDirty(true)}
  function submit(op:"save"|"remove"){
    if(op==="remove"&&!window.confirm(tr("Delete this project, including all notes?","Xóa đề tài này cùng toàn bộ ghi chú?")))return;
    start(async()=>{
      try{
        const result=await updateStudy(id,op,version,draft);
        if(result!=="ok"){
          setMessage(result==="conflict"?tr("Another version was saved. Export your draft and copy private notes before reloading.","Đã có phiên bản khác. Xuất đề cương và giữ lại ghi chú riêng trước khi tải lại."):tr("Could not save. Check your login and field lengths.","Không lưu được. Kiểm tra đăng nhập và độ dài nội dung."));return;
        }
        if(op==="remove"){router.replace("/use-cases/workspace");return;}
        setDirty(false);setVersion(v=>v+1);setMessage(tr("Saved","Đã lưu"));
      }catch{setMessage(tr("Save failed. Your draft remains here.","Lưu chưa thành công. Bản nháp vẫn còn trên trang."))}
    });
  }
  return <section className="min-w-0 space-y-4">
    <div className="flex flex-wrap items-center gap-3">
      <button className={control} disabled={busy} onClick={()=>submit("save")}><Save size={16}/>{tr("Save","Lưu")}</button>
      <a className={control} href={"data:text/markdown;charset=utf-8,"+encodeURIComponent(proposal)} download={"proposal-"+id+".md"}><Download size={16}/>{tr("Export proposal","Xuất đề cương")} · MD</a>
      <button className={control} disabled={busy} onClick={()=>submit("remove")} aria-label={tr("Delete project","Xóa đề tài")} title={tr("Delete project","Xóa đề tài")}><Trash2 size={16}/></button>
      <span role="status">{message||(dirty?tr("Unsaved","Chưa lưu"):"")}</span>
    </div>
    <fieldset disabled={busy} className="min-w-0 space-y-4">
      <legend className="mb-2 font-semibold">{tr("Milestones","Tiến độ")} · {done.length}/{milestones.length}</legend>
      <div className="flex flex-wrap gap-4">{milestones.map((m,i)=><label key={i} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={done.includes(i)} onChange={()=>change({done:done.includes(i)?done.filter(n=>n!==i):[...done,i]})}/>{m[l]}</label>)}</div>
      {inputKeys.map(k=><label className="grid min-w-0 gap-2 font-medium" key={k}>{draftFields[k][l]}
        <textarea maxLength={12000} rows={k==="question"?3:5} className="learn-input w-full min-w-0 rounded-md p-3 text-sm font-normal leading-6" value={draft[k]??""} onChange={e=>change({[k]:e.target.value})}/>
      </label>)}
    </fieldset>
    <button className={control} disabled={busy} onClick={()=>submit("save")}><Save size={16}/>{tr("Save","Lưu")}</button>
    <span role="status" className="ml-3">{message}</span>
  </section>;
}
