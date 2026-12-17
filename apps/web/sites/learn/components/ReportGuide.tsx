import { reviews } from "../lib/researchGallery/theses/reviewed";
import { marketInputs } from "../lib/researchGallery/theses/market-labs/inputs";
import { vietnamStudies } from "../lib/researchGallery/theses/vietnam-studies";
import { ConcentrationGuide } from "./ConcentrationGuide";
import Link from "next/link";
import type { ResearchField } from "../lib/researchGallery/fields";
import { marketStudies } from "../lib/researchGallery/theses/market-labs/studies";
import katex from "katex";
import { ArrowRight, Download } from "lucide-react";
import { paperHref, topicHref, type Topic } from "../lib/researchGallery/theses/model";
import { primaryStudies } from "../lib/researchGallery/theses/primary-studies";
import { reports } from "../lib/researchGallery/theses/report-labs/studies";
import { observationsFor } from "../lib/researchGallery/theses/report-labs/data";
import { noveltyLevels } from "../lib/researchGallery/theses/novelty";

const link="inline-flex max-w-full items-center gap-2 text-learn-accent hover:underline";
const button="learn-action "+link+" rounded-md border border-learn-border px-3 py-2 text-[14px] font-medium hover:bg-learn-hover";
const section="space-y-3 border-t border-learn-border py-6";
const heading="text-[20px] font-semibold text-learn-text";
const filings: Record<number,string[]> = {
  115:["https://owa.hnx.vn/ftp/cims/2025/3_W6/000000014711865_250331__HBC__BCTC_Rieng__VN.pdf#page=7","https://drh.vn/Uploads/FinancialReport/20250331%20-%20DRH%20-%20BCTC%20HOP%20NHAT%20KIEM%20TOAN%20%20NAM%202024%20Song%20Ngu.pdf#page=5"],
  117:["https://www.vietnamairlines.com/content/dam/legacy-site-assets/FilesDownload/AboutUs/Investor-Relations/Bao-Cao-Thuong-Nien/BCTN-2023/CHUONG%201-10-2024-06-8-04.pdf#page=85","https://cdn.24hmoney.vn/medialib/Crawler/2023/2023-12/2023-12-11/20231211_20231211-HVN-BCTN-2022-P2.pdf#page=43"],
};
export function ReportGuide({topic,field="fintech",l}:{topic:Topic;field?:ResearchField;l:0|1}){
  const id=topic.id,p=reports[id]!,paper=primaryStudies[id]!,table=observationsFor(id);
  const tr=(a:string,b:string)=>l?b:a;
  const path="/api/learn/theses/"+topic.slug+"/";
  const review=reviews[id];
  if(review){
    const app=marketInputs(id,l)!;
    const [name,url,en,vi]=review.comparison;
    const reference=review.reference??(id===287?"Q4 2022 +2":id===285?"2021":app.initial[0]!.at(-1)![0]);
    const shown=app.initial.map(rows=>rows.find(row=>row[0]===reference));
    const number=(x:number)=>x.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:6});
    return <div data-report-guide={id} className="min-w-0 break-words text-[15px] leading-7">
      <section className={section} id="study-proxy">
        <h2 className={heading}>1. {tr("Mechanism and rival explanation","Cơ chế và cách giải thích khác")}</h2>
        <p>{review.mechanism[l]}</p>
        <h3 className="font-semibold">{tr("Evidence and limits","Bằng chứng và giới hạn")}</h3>
        <p><a className={link} href={paperHref(paper.paper)}>{paper.paper[0]}</a> · {paper.paper[1]}</p>
        <p>{paper.analysis?.[l]}</p>
        <p><a className={link} href={url}>{name}</a> · {tr(en,vi)}</p>
        <a className={link+" text-sm"} href={paper.journal.rank}>Scopus CiteScore 2025 · {paper.journal.subject[l]}</a>
        <aside className="space-y-1 border-l-2 border-learn-accent pl-4">
          <h3 className="font-semibold">{tr("Work through one Vietnamese observation","Đọc số liệu Việt Nam từng bước")}</h3>
          <p>{review.example[l]}</p>
        </aside>
      </section>
      <section className={section}>
        <h2 className={heading}>2. {tr("Novelty assessment","Đánh giá tính mới")}</h2>
        <p><a className={link} href={review.precedent[1]}>{review.precedent[0]}</a> · {tr(review.precedent[2],review.precedent[3])}</p>
        <p>{review.novelty[l]}</p>
        <h3 className="font-semibold">{tr("Expected contribution","Đóng góp kỳ vọng")}</h3>
        <p>{review.contribution[l]}</p>
        <p className="text-sm text-learn-muted">{tr("Before claiming priority, check recent papers using the same outcome, sample and benchmark. Record the closest competing result.","Trước khi khẳng định tính mới, tìm các bài gần đây dùng cùng biến kết quả, mẫu và mô hình đối chứng. Ghi lại kết quả gần nhất với đề xuất.")}</p>
      </section>
      <section className={section}>
        <h2 className={heading}>3. {tr("Replication data","Dữ liệu tái lập")}</h2>
        <p>{review.dataNote[l]}</p>
        <p>{tr("These files reproduce the Learn analysis, not the original authors’ estimates.","Các tệp này tái lập phân tích trên Learn, không phải kết quả gốc của nhóm tác giả.")}</p>
        <div className="flex flex-wrap gap-3">
          <a className={button} href={path+"data.csv"}><Download size={16}/>CSV · {number(table.length-1)}</a>
          <a className={button} href={path+(l?"vi":"en")+".ipynb"}><Download size={16}/>Jupyter · {l?"VI":"EN"}</a>
          <Link className={button} href={"/use-cases/data-library?topic="+id}>{tr("Variable dictionary","Từ điển biến")}</Link>
        </div>
        <ul className="text-sm">{review.sources.map(([label,href])=><li key={href}><a className={link} href={href}>{label}</a></li>)}</ul>
      </section>
      <section className={section}>
        <h2 className={heading}>4. {review.method[l]}</h2>
        <p>{review.notation[l]}</p>
        <div className="max-w-full overflow-x-auto rounded-md bg-learn-raised px-3" dangerouslySetInnerHTML={{__html:katex.renderToString(review.equation,{displayMode:true})}}/>
        <p>{review.procedure[l]}</p>
        <h3 className="font-semibold">{tr("Which result would support the claim?","Kết quả nào ủng hộ giả thuyết?")}</h3>
        <div className="max-w-full overflow-x-auto rounded-md bg-learn-raised px-3" dangerouslySetInnerHTML={{__html:katex.renderToString(review.contrast[0],{displayMode:true})}}/>
        <p>{tr(review.contrast[1],review.contrast[2])}</p>
      </section>
      <section className={section}>
        <h2 className={heading}>5. {tr("Results and sensitivity","Kết quả và độ nhạy")}</h2>
        <p>{review.interpret[l]}</p>
        <div className="overflow-auto"><table className="w-full text-left text-sm tabular-nums">
          <caption className="pb-2 text-left">{app.columns[0]} · {reference}</caption>
          <thead><tr>{[tr("Setting","Thiết lập"),...app.columns.slice(1)].map(c=><th key={c} className="p-2">{c}</th>)}</tr></thead>
          <tbody>{shown.map((r,i)=><tr key={i} className="border-t border-learn-border"><th className="p-2">{app.modes[i]}</th>
            {r?r.slice(1).map((v,j)=><td key={j} className="p-2">{number(Number(v))}</td>):<td colSpan={3}>{tr("Outside coverage","Ngoài phạm vi")}</td>}
          </tr>)}</tbody>
        </table></div>
      </section>
      <section className={section}>
        <h2 className={heading}>6. {tr("Falsification and extension","Kiểm tra phản chứng và mở rộng")}</h2>
        <p>{review.extension[l]}</p>
        <h3 className="font-semibold">{tr("What to report","Cách trình bày kết quả")}</h3>
        <p>{review.report[l]}</p>
      </section>
      <section className={section}>
        <h2 className={heading}>7. {tr("Model laboratory","Thực hành với mô hình")}</h2>
        <p>{review.product[l]}</p>
        <Link className={button} href={topicHref(topic,field)+"/lab"}>{tr("Open lab","Mở ứng dụng")}<ArrowRight size={16}/></Link>
      </section>
    </div>;
  }
  const study=marketStudies[id];
  const research=vietnamStudies[id];
  const sec=[18,19,21,22,23,118,119,120].includes(id);
  const forecast=[19,23,120].includes(id);
  const market=id===24||id===25;
  const source=market?tr("VCI · 20 actively traded Vietnamese shares, 2025. All 249 observed sessions have positive prices and volumes for these symbols. This selection misses thinly traded shares. Sum daily close × volume in Friday-ending weeks and rebase the first week to 100. This is not official traded value. Weekly percentage changes use the last observed close. Omit the base and incomplete final week.",
    "VCI · 20 cổ phiếu Việt Nam có giá và khối lượng dương trong 249 phiên quan sát năm 2025. Cách chọn này bỏ sót cổ phiếu ít giao dịch. Cộng giá đóng cửa nhân khối lượng theo tuần kết thúc thứ Sáu, lấy tuần đầu bằng 100. Không dùng chỉ số này thay giá trị giao dịch chính thức. Lợi suất phần trăm tính từ giá cuối tuần. Bỏ tuần gốc và tuần cuối chưa đủ dữ liệu."):sec?tr("SEC EDGAR filings · USD millions for financial facts. Match CIK, fiscal period, form and accession. The extract does not cover all issuers.",
    "Báo cáo nộp cho SEC EDGAR · chỉ tiêu tài chính tính bằng triệu USD. Ghép theo CIK, kỳ tài chính, loại và mã hồ sơ. Mẫu không bao gồm toàn thị trường."):
    tr("Vietnamese annual reports, 2023–24, with selected audit and historical records. Pages are PDF positions, not printed numbers. Only counts, signatures, short cues and figures are included. Verify wording in the original filing.",
      "Báo cáo thường niên Việt Nam 2023–2024 và một số hồ sơ kiểm toán, báo cáo kỳ trước. Số trang tính theo tệp PDF, không theo số in. Mẫu chỉ gồm tần suất, mã băm, cụm từ ngắn và số liệu. Cần đọc lại bản gốc.");
  return <div data-report-guide={id} className="min-w-0 text-[15px] leading-7 text-learn-muted">
    <section className={section} id="study-proxy">
      <h2 className={heading}>1. {tr("What the paper establishes","Bằng chứng từ bài báo")}</h2>
      <p><a className={link+" font-medium"} href={paperHref(paper.paper)}>{paper.paper[0]}</a> · {paper.paper[1]}</p>
      <div className="flex flex-wrap gap-x-4 text-[13px]">
        <a className={link} href={paper.journal.rank}>Scopus CiteScore 2025 · Q1 · {paper.journal.subject[l]} {paper.journal.score}</a>
        <a className={link} href={paper.journal.access}>{tr("Open-access journal","Tạp chí truy cập mở")}</a>
        <a className={link} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </div>
      <p>{paper.analysis![l]}</p>
      {id===225&&<ConcentrationGuide l={l}/>}
    </section>
    <section className={section}>
      <h2 className={heading}>2. {tr("Research contribution","Đóng góp dự kiến")}</h2>
      <p className="font-medium text-learn-accent">{noveltyLevels[topic.novelty.level].label[l]}</p>
      <p>{topic.novelty.rationale[l]}</p>
      <p>{topic.sample[l]}</p>
    </section>
    <section className={section}>
      <h2 className={heading}>3. {tr("Replication data","Dữ liệu thực hành")}</h2>
      <p>{p.dataNote?.[l]??source}</p>
      {study&&!research&&<div className="flex flex-wrap gap-x-4">{study.sources.map(([name,url])=><a className={link} key={url} href={url}>{name}</a>)}</div>}
      {sec&&<a className={link} href="https://www.sec.gov/search-filings/edgar-application-programming-interfaces">SEC · Company Facts / EDGAR</a>}
      {[18,19].includes(id)&&<div className="flex flex-wrap gap-3">
        {[["2020-09-26","0000320193-20-000096"],["2021-09-25","0000320193-21-000105"],["2022-09-24","0000320193-22-000108"],["2023-09-30","0000320193-23-000106"],["2024-09-28","0000320193-24-000123"],["2025-09-27","0000320193-25-000079"]].map(([end,acc])=>
          <a key={end} className={link} href={"https://www.sec.gov/Archives/edgar/data/320193/"+acc!.replaceAll("-","")+"/aapl-"+end!.replaceAll("-","")+".htm"}>Apple {end} · 1A</a>)}
      </div>}
      {filings[id]?.map((href,i)=><a key={href} href={href} className={link+" mr-4"}>{id===115?["HBC","DRH"][i]:"HVN "+(2023-i)} · PDF</a>)}
      {[17,20,126].includes(id)&&<p>{tr("Selected pages with Vietnamese keyword hits, not a random sample. L counts whitespace-separated tokens. Exclude image-only pages pending OCR. For green credit, a number on the same page need not describe the target.",
       "Mẫu chọn theo từ khóa tiếng Việt, không lấy ngẫu nhiên. L đếm cụm ký tự ngăn bằng khoảng trắng. Trang ảnh chưa nhận dạng được không được tính. Con số cùng trang chưa chắc mô tả mục tiêu tín dụng xanh.")}</p>}
      <dl className="divide-y divide-learn-border border-y border-learn-border">
        {[[tr("Input records","Số dòng đầu vào"),String(table.length-1)],[tr("Fields","Tên cột"),table[0]!.join(", ")],
          [tr("Specifications","Chế độ"),p.modes[l].join(" · ")]].map(([a,b])=><div className="grid gap-1 py-2 sm:grid-cols-[10rem_1fr]" key={a}><dt className="font-medium text-learn-text">{a}</dt><dd className="break-words">{b}</dd></div>)}
      </dl>
      <div className="flex flex-wrap gap-3">
        <a href={path+"data.csv"} className={button}><Download size={16}/>{tr("Prepared dataset","Dữ liệu thực hành")} · CSV</a>
        <a href={path+(l?"vi":"en")+".ipynb"} className={button}><Download size={16}/>Jupyter · {l?"VI":"EN"}</a>
      </div>
      <div className="flex flex-wrap gap-x-4 text-[14px]">{topic.sources.map(s=><a key={s.href} className={link} href={s.href}>{s.name}</a>)}</div>
    </section>
    <section className={section}>
      <h2 className={heading}>4. {study?tr("Estimate the model","Ước lượng mô hình"):tr("Reproduce the benchmark","Tái lập phương pháp đối chứng")}</h2>
      <p>{study?tr("Run the CSV and notebook together, then compare the first row with the app in the same mode. The model tests the question in the documented sample, not every specification in the paper.","Đặt tệp CSV cùng thư mục với sổ tay. Chạy lần lượt rồi so dòng đầu với ứng dụng ở cùng chế độ. Mô hình kiểm tra câu hỏi trên mẫu đã mô tả, không tái lập mọi ước lượng trong bài báo."):tr("Keep the CSV and notebook together. Run the cells in order. Match the first output to the app before changing mode. This implements the teaching benchmark, not every model from the article.",
       "Đặt CSV và sổ tay trong cùng thư mục. Chạy lần lượt các ô lệnh. Đối chiếu kết quả đầu với ứng dụng trước khi đổi chế độ. Bài thực hành triển khai phương pháp đối chứng, không phải toàn bộ mô hình của bài báo.")}</p>
      <div className="overflow-x-auto bg-learn-raised px-3 text-learn-text" dangerouslySetInnerHTML={{__html:katex.renderToString(p.equation,{displayMode:true})}}/>
      <p>{p.procedure[l]}</p>
      {study&&<div className="border-l-2 border-learn-accent pl-4">
        <h3 className="font-semibold text-learn-text">{tr("Reading the results","Cách đọc kết quả")}</h3>
        <p>{study.columns[l].join(" · ")}</p>
        <p>{study.interpret[l]}</p>
      </div>}
      {!study&&<p>{topic.design[l]}</p>}
    </section>
    <section className={section}>
      <h2 className={heading}>5. {tr("Extend the study","Mở rộng nghiên cứu")}</h2>
      <p className="text-learn-text">{topic.method}</p>
      <p>{p.extension[l]}</p>
      {research&&<><p>{research.protocol[l]}</p><h3 className="font-semibold text-learn-text">{tr("Tables, figures and conclusions","Bảng, đồ thị và kết luận")}</h3></>}
      <p>{study?topic.design[l]:p.dataNote?tr("Record the first and last test date, units and number of usable windows. Plot the benchmark and held-out values, then compare losses against an alternative using exactly those dates.","Ghi ngày đầu và cuối tập thử, đơn vị và số cửa sổ đủ dữ liệu. Vẽ kết quả đối chứng cùng số thực tế, sau đó so sai số với phương pháp khác trên đúng các ngày đó."):market?tr("Include a table of weekly coverage and a separate test for shortened weeks. Show how the conclusion changes if the least liquid securities are missing. Label return-based results as descriptive until corporate actions have been reconciled.",
        "Lập bảng độ phủ từng tuần và kiểm tra riêng tuần ít phiên. Nêu ảnh hưởng của việc thiếu mã kém thanh khoản nhất. Chỉ mô tả kết quả theo lợi suất khi chưa đối chiếu các sự kiện doanh nghiệp."):forecast?tr("Tabulate forecasts by cutoff date, showing the observation window, baseline, estimate and realised value. Plot paired errors. Report when the more complex model loses and avoid explanations that rely on future information.",
        "Lập bảng theo ngày dự báo với cửa sổ quan sát, dự báo đối chứng, dự báo mới và giá trị thực. Vẽ sai số từng cặp. Nêu trường hợp mô hình phức tạp kém hơn và không giải thích bằng thông tin chưa có lúc dự báo."):
        tr("Build a result table with issuer, period, evidence location, output and independent review. Present one false alert and one missed item. Separate errors caused by source coverage from those caused by the model before recommending a deployment threshold.",
          "Lập bảng gồm doanh nghiệp, kỳ, vị trí bằng chứng, kết quả và ý kiến kiểm tra độc lập. Trình bày một cảnh báo nhầm và một trường hợp bỏ sót. Tách lỗi thiếu dữ liệu nguồn khỏi lỗi mô hình trước khi đề xuất ngưỡng sử dụng.")}</p>
    </section>
    <section id="study-application" className={section+" scroll-mt-24"}>
      <h2 className={heading}>6. {p.title[l]}</h2>
      <Link className={button} href={topicHref(topic,field)+"/lab"}>{study?tr("Run the model","Chạy mô hình"):tr("Open the benchmark","Mở ứng dụng thực hành")}<ArrowRight size={16}/></Link>
      <p>{tr("Proposed full product","Sản phẩm đầy đủ đề xuất")}: {topic.product[l]}</p>
    </section>
  </div>;
}
