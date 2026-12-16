"use client";
import {Bookmark,BookmarkCheck} from "lucide-react";
import {useState,useTransition} from "react";
import {updateStudy} from "../../../app/(subdomains)/learn/use-cases/actions";
import Link from "next/link";
export function StudyBookmark({id,l,saved,signed,path}:{id:number;l:0|1;saved:boolean;signed:boolean;path:string}){
  const [added,setAdded]=useState(false);
  const [failed,setFailed]=useState(false);
  const [pending,start]=useTransition();
  const title=saved||added?(l?"Mở đề tài đã lưu":"Open saved project"):(l?"Lưu đề tài":"Save topic");
  const style="learn-action inline-flex size-10 shrink-0 items-center justify-center rounded-md text-learn-accent hover:bg-learn-hover";
  if(!signed)return <Link href={"/login?callbackUrl="+encodeURIComponent(path)} title={title} aria-label={title} className={style}><Bookmark size={18}/></Link>;
  if(saved||added)return <Link className={style} href={"/use-cases/workspace?topic="+id} title={title} aria-label={title}><BookmarkCheck size={19}/></Link>;
  return <span><button title={title} aria-label={title} className={style} disabled={pending} onClick={()=>start(async()=>{
    try{
      const result=await updateStudy(id,"add");
      if(result==="login"){window.location.assign("/login?callbackUrl="+encodeURIComponent(path));return;}
      setAdded(result==="ok");setFailed(result!=="ok");
    }catch{setFailed(true)}
  })}><Bookmark size={18}/></button>{failed&&<span role="alert" className="text-xs">{l?"Thử lại":"Retry"}</span>}</span>;
}
