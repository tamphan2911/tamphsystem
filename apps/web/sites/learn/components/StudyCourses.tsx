import {prisma} from "@repo/db";
import Link from "next/link";
import {courseFor,skills,matchesLesson,lessonSkills} from "../lib/researchGallery/theses/learningPaths";
import {thesisCatalogs,topicHref} from "../lib/researchGallery/theses/published";
import {fieldIds} from "../lib/researchGallery/fields";
import type {Topic} from "../lib/researchGallery/theses/model";

export async function StudyCourses({topic,group,l}:{topic:Topic;group:string;l:0|1}){
  const path=skills(group,topic);
  const courses=await prisma.course.findMany({
    where:{id:{in:path.map(courseFor)},isPublished:true},
    select:{id:true,title:true,titleVi:true,modules:{orderBy:{order:"asc"},select:{sessions:{
      where:{assessmentKind:null,type:{in:["LESSON_TEXT","LESSON_EXPLORATION","LESSON_WORKSHOP","LESSON_INTERACTIVE"]}},
      orderBy:{order:"asc"},select:{title:true,titleVi:true,id:true},
    }}}},
  });
  if(!courses.length)return null;
  return <section className="border-t border-learn-border py-5">
    <h2 className="text-lg font-semibold">{l?"Lộ trình học cho đề tài":"Research learning path"}</h2>
    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">{path.map(s=>{
      const c=courses.find(v=>v.id===courseFor(s));
      if(!c)return null;
      const lesson=c.modules.flatMap(m=>m.sessions).find(item=>matchesLesson(s,item.title));
      const root="/courses/"+c.id;
      return <li key={s}><Link className="text-learn-accent hover:underline" href={root+"#curriculum"}>{l&&c.titleVi||c.title}</Link>
        {lesson&&<> · <Link className="hover:underline" href={root+"/sessions/"+lesson.id}>{l&&lesson.titleVi||lesson.title}</Link></>}</li>;
    })}</ol>
  </section>;
}
export function SessionResearch({course,title,l}:{course:string;title:string;l:0|1}){
  const tags=lessonSkills(course,title);
  if(!tags.length)return null;
  const words=new Set(title.toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3&&!["with","from","into","this","what","when","using","that","your","about","which"].includes(w)));
  const topics=fieldIds.flatMap(field=>thesisCatalogs[field].flatMap(g=>g.topics.filter(t=>skills(g.slug,t).some(v=>tags.includes(v))).map(t=>{
    const text=(t.title[0]+" "+t.method+" "+t.question[0]).toLowerCase();
    return {field,t,score:[...words].filter(w=>text.includes(w)).length};
  }))).filter(t=>t.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
  if(!topics.length)return null;
  return <aside className="mt-6 border-t border-learn-border pt-4 text-sm">
    <h2 className="mb-2 font-semibold">{l?"Áp dụng trong nghiên cứu":"Apply this in research"}</h2>
    {topics.map(({t,field})=><Link className="block py-1 text-learn-accent hover:underline" key={t.id} href={topicHref(t,field)}>{t.title[l]}</Link>)}
  </aside>;
}
