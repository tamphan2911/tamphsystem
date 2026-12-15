import Link from "next/link";
import katex from "katex";
import { ArrowRight, Download } from "lucide-react";
import { paperHref, topicHref, type Topic } from "../lib/researchGallery/theses/model";
import { primaryStudies } from "../lib/researchGallery/theses/primary-studies";
import { creditStudies } from "../lib/researchGallery/theses/credit-labs/studies";
import { dictionary } from "../lib/researchGallery/theses/credit-labs/dictionary";
import { design } from "../lib/researchGallery/theses/credit-labs/design";
import { panelSpec, restricted, source } from "../lib/researchGallery/theses/credit-labs/data";
import { noveltyLevels } from "../lib/researchGallery/theses/novelty";

const link="inline-flex max-w-full items-center gap-2 text-learn-accent hover:underline";
const button="learn-action "+link+" rounded-md border border-learn-border px-3 py-2 text-[14px] font-medium hover:bg-learn-hover";
const section="space-y-3 border-t border-learn-border py-6";
const heading="text-[20px] font-semibold text-learn-text";
export function CreditGuide({topic,l}:{topic:Topic;l:0|1}){
  const id=topic.id, study=creditStudies[id]!, paper=primaryStudies[id]!, plan=design(id);
  const tr=(a:string,b:string)=>l?b:a;
  const path="/api/learn/theses/"+topic.slug+"/";
  const spec=panelSpec[id];
  return <div data-credit-guide className="min-w-0 text-[15px] leading-7 text-learn-muted">
    <section className={section} id="study-proxy">
      <h2 className={heading}>1. {tr("Evidence and transfer limits","Bằng chứng và giới hạn áp dụng")}</h2>
      <p><a className={link+" font-medium"} href={paperHref(paper.paper)}>{paper.paper[0]}</a> · {paper.paper[1]}</p>
      <div className="flex flex-wrap gap-x-4 text-[13px]">
        <a className={link} href={paper.journal.rank}>Scopus CiteScore 2025 · Q1 · {paper.journal.subject[l]} {paper.journal.score}</a>
        <a className={link} href={paper.journal.access}>{tr("Open-access journal","Tạp chí truy cập mở")}</a>
        <a className={link} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </div>
      <p>{paper.analysis![l]}</p>
    </section>
    <section className={section}>
      <h2 className={heading}>2. {tr("Research contribution","Đóng góp dự kiến")}</h2>
      <p className="text-learn-accent">{noveltyLevels[topic.novelty.level].label[l]}</p>
      {spec&&<p>{spec.rationale[l]}</p>}
      <p>{study.design[l]}</p>
    </section>
    <section className={section}>
      <h2 className={heading}>3. {tr("Data and replication files","Dữ liệu và tệp thực hành")}</h2>
      <h3 className="font-semibold text-learn-text">{plan.source}</h3>
      <p>{plan.sample[l]}</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-[14px]"><tbody>
        {[...dictionary(id,l),[tr("File columns","Cột dữ liệu"),source(id).columns.join(", ")],[tr("Default settings","Thiết lập ban đầu"),plan.settings],
          [tr("Study dataset","Dữ liệu cho khóa luận"),topic.sample[l]]].map(([a,b])=><tr className="border-t border-learn-border" key={a}><th className="w-1/4 py-2 pr-4 align-top font-medium text-learn-text">{a}</th><td className="py-2">{b}</td></tr>)}
      </tbody></table></div>
      <div className="flex flex-wrap gap-3">
        <a href={path+"data.csv"} className={button}><Download size={16}/>{restricted(id)?tr("Empty CSV template","Biểu mẫu CSV trống"):tr("Study data","Dữ liệu thực hành")+" · CSV"}</a>
        <a href={path+(l?"vi":"en")+".ipynb"} className={button}><Download size={16}/>Jupyter · {l?"VI":"EN"}</a>
      </div>
      <p>{tr("Keep both files in one directory. Open the notebook in Jupyter and run from the first cell. The notebook reproduces the lab benchmark, not the entire published paper.",
      "Đặt hai tệp trong cùng thư mục. Mở sổ tay bằng Jupyter rồi chạy lần lượt từ ô đầu tiên. Sổ tay tái lập mô hình thực hành, không tái lập toàn bộ bài báo.")}</p>
      <div className="flex flex-wrap gap-x-4 text-[14px]">
        {topic.sources.map(s=><a key={s.href} className={link} href={s.href}>{s.name}</a>)}
        {[104,114].includes(id)&&<a className={link} href="https://api.fdic.gov/banks/docs/">FDIC BankFind API</a>}
        {id===8&&<a className={link} href="https://doi.org/10.7910/DVN/RIWA3B">Harvard Dataverse</a>}
      </div>
    </section>
    <section className={section}>
      <h2 className={heading}>4. {plan.method[l]}</h2>
      <p>{plan.recipe[l]}</p>
      <div className="max-w-full overflow-x-auto rounded-md bg-learn-hover px-3 text-learn-text" dangerouslySetInnerHTML={{__html:katex.renderToString(plan.formula,{displayMode:true,trust:false})}}/>
      <p>{plan.read[l]}</p>
    </section>
    <section className={section}>
      <h2 className={heading}>5. {tr("Extend and report","Mở rộng và trình bày kết quả")}</h2>
      <p className="font-medium text-learn-text">{tr("Proposed extension","Mô hình mở rộng đề xuất")}: {topic.method}</p>
      <p>{topic.design[l]}</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>{tr("Report coverage before and after each exclusion. Tabulate missing outcomes separately from observed zeros.","Lập bảng số quan sát trước và sau từng bước loại mẫu. Tách riêng kết quả chưa biết và kết quả bằng không.")}</li>
        <li>{tr("Plot the two estimates on identical observations. Explain the largest disagreement and test whether the original ordering survives the sensitivity check.","Vẽ hai kết quả trên cùng mẫu. Giải thích trường hợp chênh lệch lớn nhất và kiểm tra thứ hạng có đổi khi thay giả định không.")}</li>
        <li>{tr("Separate evidence from the lab and evidence needed for Vietnam. State what result would contradict your mechanism before proposing an application.","Phân biệt kết quả thực hành với bằng chứng còn cần cho Việt Nam. Nêu kết quả có thể bác bỏ cơ chế trước khi đề xuất ứng dụng.")}</li>
      </ol>
    </section>
    <section id="study-application" className={section+" scroll-mt-24"}>
      <h2 className={heading}>6. {study.title[l]}</h2>
      <Link className={button} href={topicHref(topic)+"/lab"}>{tr("Open the model lab","Mở ứng dụng thực hành")}<ArrowRight size={16}/></Link>
      <p>{tr("Proposed full product","Sản phẩm đầy đủ đề xuất")}: {topic.product[l]}</p>
    </section>
  </div>;
}
