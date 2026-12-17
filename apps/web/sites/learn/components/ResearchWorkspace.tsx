import Link from "next/link";
import {prisma} from "@repo/db";
import {publishedTopic,reviews} from "../lib/researchGallery/theses/reviewed";
import {catalogEntries} from "../lib/researchGallery/theses/library";
import {parseDraft,milestones} from "../lib/researchGallery/theses/draft";
import {planLabels} from "../lib/researchGallery/theses/planning";
import {noveltyLevels} from "../lib/researchGallery/theses/novelty";
import {accessLabels,paperHref,topicAccess} from "../lib/researchGallery/theses/model";
import {ProjectEditor} from "./ProjectEditor";

const root="/use-cases/workspace";
const link="text-learn-accent hover:underline";
type Props={l:0|1;userId:string;selected:number;compare:string[]};
export async function ResearchWorkspace({l,userId,selected,compare}:Props){
  const tr=(a:string,b:string)=>l?b:a;
  const projects=await prisma.learnThesisProject.findMany({where:{userId},orderBy:{updatedAt:"desc"}});
  const items=projects.flatMap(p=>{
    const entry=catalogEntries.find(e=>e.topic.id===p.topicId);
    return entry?[{...entry,topic:publishedTopic(entry.topic)[0]??entry.topic,revision:p.revision,draft:parseDraft(p.draft)??{},date:p.updatedAt}]:[];
  });
  const edit=items.find(t=>t.topic.id===selected);
  const chosen=items.filter(i=>compare.includes(String(i.topic.id))).slice(0,4);
  const dimensions=chosen.map(({topic:t})=>[
    [tr("Question","Câu hỏi"),t.question[l]],
    [tr("Novelty","Mức độ mới"),noveltyLevels[t.novelty.level].label[l]],
    [tr("Source access","Tiếp cận nguồn"),accessLabels[topicAccess(t)][l]],
    ...planLabels(t,l),[tr("Model","Mô hình"),t.method],[tr("Sources","Nguồn"),t.sources.map(s=>s.name).join(", ")],
  ]);
  const active=edit?.topic;
  return <main className="mx-auto max-w-6xl space-y-6 py-7" data-workspace>
    <nav className="flex flex-wrap gap-5 text-sm">
      <Link className={link} href="/use-cases">{tr("Research gallery","Thư viện nghiên cứu")}</Link>
      <Link className={link} href="/use-cases/data-library">{tr("Data library","Thư viện dữ liệu")}</Link>
      <Link className={link} href={root}>{tr("Saved projects","Đề tài đã lưu")} · {items.length}</Link>
    </nav>
    <h1 className="text-[28px] font-semibold">{active?.title[l]??tr("My research","Nghiên cứu của tôi")}</h1>
    {edit&&active?<div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <ProjectEditor key={active.id} l={l} id={active.id} title={active.title[l]} initial={edit.draft} revision={edit.revision} defaults={{
        question:active.question[l],objective:active.sample[l],literature:[active.paper,active.backgroundPaper].flatMap(p=>p?[p[0]+" · "+p[1]+"\n"+paperHref(p)]:[]).join("\n\n"),
        data:active.sources.map(s=>s.name+"\n"+s.href).join("\n\n"),model:active.method+"\n"+active.design[l],
      }}/>
      <aside className="space-y-4 break-words text-sm">{reviews[active.id]?<Link className={link} href={edit.path}>{tr("Open study guide","Mở hướng dẫn")}</Link>:<p>{tr("Archived topic. Your notes are still editable.","Đề tài đã lưu trữ. Bạn vẫn có thể chỉnh sửa ghi chú.")}</p>}
        <p>{active.novelty.rationale[l]}</p>
        <p>{tr("Saved","Đã lưu")}: {edit.date.toLocaleDateString(l?"vi-VN":"en-US")}</p>
        <p>{tr("Private notes are excluded from the proposal. Store links to authorized files, not borrower records.","Ghi chú riêng không xuất hiện trong đề cương. Chỉ lưu liên kết đến tệp được phép, không lưu hồ sơ người vay.")}</p>
      </aside>
    </div>:<>
      {!items.length?<p>{tr("No saved topics yet.","Bạn chưa lưu đề tài nào.")} <Link className={link} href="/use-cases/finance-banking/theses">{tr("Browse topics","Xem đề tài")}</Link></p>:<form action={root}>
        <ul className="divide-y divide-learn-border border-y border-learn-border">{items.map(({topic:t,draft})=><li key={t.id} className="flex items-center gap-4 py-4">
          <input aria-label={t.title[l]} type="checkbox" name="compare" value={t.id} defaultChecked={compare.includes(String(t.id))}/>
          <Link className={link+" grow"} href={root+"?topic="+t.id}>{t.title[l]}</Link>
          <span>{draft.done?.length??0}/{milestones.length}</span>
        </li>)}</ul>
        <button className="mt-4 rounded-md bg-learn-accent px-4 py-2 text-white">{tr("Compare 2–4 topics","So sánh 2–4 đề tài")}</button>
      </form>}
      {compare.length>0&&(chosen.length<2||compare.length>4?<p role="alert">{tr("Select two to four saved topics.","Chọn từ hai đến bốn đề tài đã lưu.")}</p>:<div className="overflow-auto">
        <table className="w-full text-left text-sm"><thead><tr><th>{tr("Criteria","Tiêu chí")}</th>{chosen.map(i=><th key={i.topic.id} className="min-w-52 p-3">{i.topic.title[l]}</th>)}</tr></thead>
          <tbody>{dimensions[0]!.map(([name],i)=><tr key={name} className="border-t border-learn-border align-top"><th className="py-3">{name}</th>{dimensions.map((d,j)=><td key={j} className="p-3">{d[i]![1]}</td>)}</tr>)}</tbody>
        </table></div>)}
    </>}
  </main>;
}
