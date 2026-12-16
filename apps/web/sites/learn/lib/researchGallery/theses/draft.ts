export const draftFields={
  question:["Research question","Câu hỏi nghiên cứu"],
  objective:["Objectives and scope","Mục tiêu và phạm vi"],
  literature:["Literature, references and research gap","Tài liệu, trích dẫn và khoảng trống"],
  data:["Data inventory, access and versions","Danh mục dữ liệu, quyền sử dụng và phiên bản"],
  model:["Methods and hypotheses","Phương pháp và giả thuyết"],
  experiments:["Experiments, code locations and results","Thử nghiệm, vị trí mã và kết quả"],
  conclusion:["Findings, limitations and next steps","Kết quả, giới hạn và bước tiếp theo"],
  notes:["Private notes","Ghi chú riêng"],
} as const;
export const milestones=[["Proposal","Đề cương"],["Literature","Tổng quan"],["Data audit","Kiểm tra dữ liệu"],["Estimation","Ước lượng"],["Validation","Kiểm định"],["Report","Báo cáo"]] as const;
export type Draft=Partial<Record<keyof typeof draftFields,string>>&{done?:number[]};
export function parseDraft(raw:unknown):Draft|null{
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return null;
  const draft:Draft={};
  for(const [k,value] of Object.entries(raw)){
    if(k==="done"){
      if(!Array.isArray(value)||value.length>milestones.length||!value.every(x=>Number.isInteger(x)&&x>=0&&x<milestones.length))return null;
      draft.done=[...new Set<number>(value)];
    }else if(Object.hasOwn(draftFields,k)&&typeof value==="string"&&value.length<=12000&&!value.includes("\0")){
      draft[k as keyof typeof draftFields]=value;
    }else return null;
  }
  return draft;
}
