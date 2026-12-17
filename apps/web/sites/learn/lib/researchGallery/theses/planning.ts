import {reviews} from "./reviewed";
import {topicAccess,type Topic} from "./model";
import {restricted} from "./credit-labs/data";
import {creditStudies} from "./credit-labs/studies";
import {reports} from "./report-labs/studies";
import {detailedFintech} from "./deep-fintech";

export const levels=[["Basic","Cơ bản"],["Intermediate","Trung cấp"],["Advanced","Nâng cao"]] as const;
export const readiness={
  pilot:["Replication data","Dữ liệu tái lập"],external:["External data","Tải từ nguồn"],permission:["Permission required","Cần cấp quyền"],collect:["Collect data","Cần thu thập"],
} as const;

export function planning(t:Topic){
  const access=topicAccess(t);
  const ready=restricted(t.id)?"permission":t.id===31?"external":
    reports[t.id]||creditStudies[t.id]||detailedFintech[t.slug]?"pilot":access==="restricted"?"permission":"collect";
  const advanced=/boost|forest|GARCH|copula|survival|deep|autoencoder|neural|LSTM|CNN|transformer|bert|embedding|bayes|quantile|isolation|spatial|regime|state.space|causal|kernel|GMM|ensemble|difference.in.difference/i.test(t.method);
  const intro=/ratio|share|concentration|decomposition|reconciliation|rank|dispersion|comparison|difference of means|drawdown/i.test(t.method);
  const method=reviews[t.id]||advanced?2:intro?0:1;
  const code=/transformer|LSTM|graph neural|CNN|embedding|deep|OCR|scrap|vision|language model|text mining/i.test(t.method)?2:method===0?0:1;
  const weeks=6+2*method+2*code+(ready==="pilot"?0:ready==="permission"?6:4)+(access==="assemble"?2:0);
  return {ready,method,code,weeks} as const;
}
export function planLabels(t:Topic,l:0|1){
  const p=planning(t);
  const tr=(a:string,b:string)=>l?b:a;
  return [
    [tr("Data readiness","Dữ liệu"),readiness[p.ready][l]],
    [tr("Method","Phương pháp"),levels[p.method]![l]],
    [tr("Programming","Lập trình"),levels[p.code]![l]],
    [tr("Estimated duration","Thời gian dự kiến"),p.weeks+"–"+(p.weeks+4)+tr(" weeks"," tuần")],
    [tr("Suggested level","Cấp học gợi ý"),p.method===2?tr("Advanced undergraduate / graduate","Đại học nâng cao / sau đại học"):tr("Undergraduate","Đại học")],
    [tr("Vietnam application","Khả năng áp dụng tại Việt Nam"),t.region==="VN"?tr("Domestic design","Thiết kế trong nước"):t.region==="VN + Global"?tr("Cross-market comparison","So sánh nhiều thị trường"):tr("Validate local transfer","Cần kiểm tra khi chuyển sang Việt Nam")],
    [tr("Publication pathway","Hướng công bố"),t.novelty.level==="benchmark"?tr("Replication with independent data","Tái lập trên dữ liệu độc lập"):tr("Test the proposed contribution","Kiểm định đóng góp đề xuất")],
  ] as const;
}
export function fitsPlan(t:Topic,params:URLSearchParams){
  const p=planning(t);
  return (!params.get("ready")||p.ready===params.get("ready"))&&
    (!params.get("method")||p.method===Number(params.get("method")))&&
    (!params.get("code")||p.code===Number(params.get("code")))&&
    (!params.get("weeks")||p.weeks+4<=Number(params.get("weeks")));
}
