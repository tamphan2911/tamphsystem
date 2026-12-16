import Link from "next/link";
import {readingSet,pilot} from "../lib/researchGallery/theses/researchDesign";
import {paperHref,type Topic} from "../lib/researchGallery/theses/model";
import {getLibrary} from "../lib/researchGallery/theses/library";

export function StudyDesign({topic:t,l}:{topic:Topic;l:0|1}){
  const review=readingSet(t);
  if(!review)return null;
  const {lens,related}=review;
  const result=pilot(t,l);
  const version=getLibrary().byTopic.get(t.id);
  const tr=(en:string,vi:string)=>l?vi:en;
  const link="font-medium text-learn-accent hover:underline";
  const h="pt-2 text-[17px] font-semibold text-learn-text";
  return <section className="space-y-3 border-t border-learn-border py-5 text-[15px] leading-7 text-learn-muted" data-design={t.id}>
    <h2 className="text-xl font-semibold text-learn-text">{lens.label[l]}</h2>
    <p>{lens.mechanism[l]}</p>
    <h3 className={h}>{tr("Research gap and proposed test","Khoảng trống và hướng kiểm định")}</h3>
    <p>{t.novelty.rationale[l]}</p>
    <p>{lens.stress[l]}</p>
    <details open className="border-y border-learn-border py-3">
      <summary className="cursor-pointer font-semibold text-learn-text">{tr("Compare the literature","Đối chiếu tài liệu nghiên cứu")}</summary>
      {t.backgroundPaper&&<p className="mt-3">{tr("Background","Tài liệu nền")}: <a href={paperHref(t.backgroundPaper)} className={link}>{t.backgroundPaper[0]}</a> · {t.backgroundPaper[1]}</p>}
      {related.map(({topic:u,path})=><div key={u.id} className="mt-4 border-l-2 border-learn-border pl-4">
        <a href={paperHref(u.paper)} className={link}>{u.paper[0]}</a>
        <p className="text-xs">{u.paper[1]}</p>
        <p className="mt-2">{u.evidence?.[l]}</p>
        <Link href={path} className={link+" text-sm"}>{tr("Compare design","So sánh thiết kế")}: {u.title[l]}</Link>
      </div>)}
      <p className="mt-3">{tr("For each study, record its unit, identification strategy and outcome. Explain which assumption must hold in Vietnam before transferring a finding. A similar result on another population is not an independent replication here.","Với từng bài, ghi rõ đơn vị phân tích, cách nhận diện tác động và biến kết quả. Nêu giả định cần thỏa mãn ở Việt Nam trước khi vận dụng. Kết quả giống nhau ở tổng thể khác chưa phải là kiểm chứng độc lập trên mẫu này.")}</p>
    </details>
    {result&&<>
      <h3 className={h}>{result.rows.length?tr("Pilot results","Kết quả trên mẫu thực hành"):tr("Input required before estimation","Dữ liệu cần có trước khi ước lượng")}</h3>
      <p>{result.title}{version&&<Link className={link} href={"/use-cases/data-library?topic="+t.id}> · #{version}</Link>}</p>
      {result.rows.length>0&&<div className="overflow-x-auto"><table className="w-full min-w-[460px] text-left text-sm tabular-nums">
        <thead><tr>{result.head.map((c,i)=><th key={i} className="p-2">{c}</th>)}</tr></thead>
        <tbody>{result.rows.map((r,i)=><tr key={i} className="border-t border-learn-border">{r.map((x,j)=><td key={j} className="max-w-72 break-words p-2">{typeof x==="number"?x.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:5}):x??"–"}</td>)}</tr>)}</tbody>
      </table></div>}
      {result.note&&<p>{result.note}</p>}
    </>}
    <h3 className={h}>{tr("What would change the conclusion?","Khi nào cần thay đổi kết luận?")}</h3>
    <p>{tr("Report the direction, magnitude and observation window, then repeat the test above. If the result reverses, narrow the claim to the original sample and report both estimates. Name the additional evidence required before recommending a decision.","Nêu chiều, độ lớn và kỳ quan sát, sau đó thực hiện kiểm tra độ vững ở trên. Nếu kết quả đảo chiều, thu hẹp kết luận về mẫu gốc và trình bày cả hai ước lượng. Chỉ rõ bằng chứng còn thiếu trước khi đưa ra khuyến nghị.")}</p>
  </section>;
}
