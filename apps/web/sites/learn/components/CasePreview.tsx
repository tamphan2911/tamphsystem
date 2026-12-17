import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import type { ReactNode } from "react";
import type { LocalText } from "../lib/researchGallery/fields";
import { accessLabels, topicAccess, topicHref, type Topic } from "../lib/researchGallery/theses/model";
import type { ResearchField } from "../lib/researchGallery/fields";
import { creditStudies } from "../lib/researchGallery/theses/credit-labs/studies";
import { design } from "../lib/researchGallery/theses/credit-labs/design";
import { restricted } from "../lib/researchGallery/theses/credit-labs/data";
import { reviews } from "../lib/researchGallery/theses/reviewed";
import { studyFrame } from "../lib/researchGallery/theses/fintech-scope";

type PreviewProps = {
  l: 0 | 1; title: LocalText; summary: LocalText; question: LocalText;
  path: string; back: string; contents: LocalText; lab?: string; children?: ReactNode;
};

export function CasePreview({l,title,summary,question,path,back,contents,lab,children}:PreviewProps) {
  const action="learn-action inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-learn-border px-4 py-2 text-[15px] font-medium";
  return <article lang={l?"vi":"en"} data-case-preview className="mx-auto max-w-4xl space-y-6 py-6 sm:py-10">
    <Link href={back} className="inline-flex min-h-9 items-center gap-2 text-[14px] text-learn-accent hover:underline"><ArrowLeft size={16}/>{l?"Về danh sách":"Back to list"}</Link>
    <header>
      <h1 className="text-balance text-[30px] font-semibold leading-tight sm:text-[40px]">{title[l]}</h1>
      <p className="mt-4 text-[17px] leading-7">{question[l]}</p>
    </header>
    <div className="space-y-3 border-y border-learn-border py-5 text-[15px] leading-7 text-learn-muted">
      <p>{summary[l]}</p>
      {children}
    </div>
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold"><LockKeyhole size={18}/>{l?"Nội dung sau khi đăng nhập":"Inside the full guide"}</h2>
      <p className="text-[15px] leading-7 text-learn-muted">{contents[l]}</p>
      <div className="flex flex-wrap gap-3">
        <Link href={"/login?callbackUrl="+encodeURIComponent(path)} className={action+" bg-learn-accent text-white"}>{l?"Đăng nhập để đọc tiếp":"Sign in to read the full guide"}<ArrowRight size={16}/></Link>
        {lab && <Link href={lab} className={action+" hover:bg-learn-hover"}>{l?"Dùng thử ứng dụng không cần đăng nhập":"Try the app without signing in"}<ArrowRight size={16}/></Link>}
      </div>
    </section>
  </article>;
}

export function ThesisPreview({topic,field,l,hasLab}:{topic:Topic;field:ResearchField;l:0|1;hasLab:boolean}){
  const path=topicHref(topic,field);
  const lab=field==="fintech"&&creditStudies[topic.id]?design(topic.id):null;
  const review=reviews[topic.id];
  const scope=!review&&field==="fintech"?studyFrame(topic.id):undefined;
  return <CasePreview l={l} title={topic.title} summary={topic.sample} question={topic.question} path={path}
    back={"/use-cases/"+field+"/theses"} lab={hasLab?path+"/lab":undefined}
    contents={hasLab ? [
      "Sign in to examine the published evidence, judge what could be new in Vietnam, and work through the data definitions, replication, validation and research extension. The interactive app is open to everyone.",
      "Đăng nhập để xem bài báo gốc và giới hạn của kết quả, đánh giá hướng đóng góp tại Việt Nam, tìm hiểu cách xây dựng biến, tái lập, kiểm định và mở rộng nghiên cứu. Bạn có thể dùng thử ứng dụng ngay.",
    ] : [
      "Sign in for the proposed contribution, published reference, data sources, evaluation design and a plan for the web application.",
      "Đăng nhập để xem hướng đóng góp, bài báo tham khảo, nguồn dữ liệu, cách kiểm định và đề xuất xây dựng ứng dụng web.",
    ]}>
    <p className="text-learn-text">{scope && <>{scope.label[l]} · </>}{accessLabels[topicAccess(topic)][l]}</p>
    <p><strong>{l?"Phương pháp đề xuất":"Proposed method"}:</strong> {review?.method[l]??topic.method}</p>
    {lab?<p><strong>{l?"Ứng dụng thực hành":"Working lab"}:</strong> {lab.method[l]} · {lab.source}. {restricted(topic.id)?
        (l?"Cần số liệu tổng hợp được cấp quyền. Tệp được xử lý tại trình duyệt.":"Requires authorized aggregate counts. Files stay in your browser."):
        (l?"Đăng nhập để tải dữ liệu và sổ tay Jupyter.":"Sign in for the dataset and Jupyter notebook.")}</p>:<p>{topic.product[l]}</p>}
  </CasePreview>;
}
