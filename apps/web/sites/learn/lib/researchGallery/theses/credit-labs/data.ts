import cc from "./cc.json";
import hm from "./hm.json";
import fdic from "./fdic.json";
import sba from "./sba.json";
import sector from "./sector.json";
import vn from "./vn.json";
import { bi, type LocalText } from "../../fields";

type Dataset = {columns:string[]; data:(string|number|null)[][]};
const survival = {columns:["month","risk","delinquent","prepaid","censored"],data:[]};
const renewal = {columns:["split","band","shock","n","events"],data:[]};
export const restricted = (id:number) => [2,3,113].includes(id);
export const pooled = (id:number) => [1,4,5,6,113].includes(id);
export const source = (id:number):Dataset => {
  switch(id){
    case 1:return cc;
    case 2:case 3:return survival;
    case 4:return hm;
    case 5:return sba;
    case 6:return fdic;
    case 104:case 114:return sector;
    case 113:return renewal;
    default:return vn;
  }
};
export const panelSpec:Partial<Record<number,{
  target:string; predictors:string[]; label:LocalText; focus:string; rationale:LocalText
}>> = {
  8:{ target:"llpShare", predictors:["nplShare","loanGrowth","capital"], label:bi("Provisions / loans (%)","Dự phòng / dư nợ (%)"), focus:"nplShare",
    rationale:bi("Credit deterioration raises expected loss before the loan leaves the balance sheet.","Chất lượng tín dụng giảm có thể làm tăng tổn thất dự kiến trước khi khoản vay được xử lý.") },
  101:{ target:"nim", predictors:["cost","loanGrowth","marginChange"], label:bi("Published NIM (%)","NIM công bố (%)"), focus:"marginChange",
    rationale:bi("When liabilities reprice faster than assets, an increase in funding cost compresses the margin before rates on loans adjust.","Khi nợ phải trả được điều chỉnh lãi trước tài sản, chi phí huy động tăng làm biên lãi giảm trước khi lãi cho vay thay đổi.") },
  102:{ target:"cost", predictors:["funding","loanGrowth","capital"], label:bi("Interest expense / deposits (%)","Chi phí lãi / tiền gửi (%)"), focus:"funding",
    rationale:bi("Deposits fund lending, but expensive wholesale funding also enters the numerator. A higher proxy may therefore reflect a smaller deposit base.","Tiền gửi tài trợ cho vay nhưng chi phí vốn bán buôn cũng nằm ở tử số. Tỷ lệ tăng có thể do tiền gửi giảm.") },
  103:{ target:"reserveChange", predictors:["nplShare","llpShare","loanGrowth"], label:bi("Provision ratio change (pp)","Thay đổi tỷ lệ dự phòng (điểm %)"), focus:"llpShare",
    rationale:bi("An unexpected reserve build is the difference between observed and predicted change. Large positive errors are a reason to read the notes, not proof of misreporting.","Mức trích lập bất thường được đo bằng chênh lệch giữa thay đổi thực tế và dự báo. Sai lệch dương lớn là lý do kiểm tra thuyết minh, không phải bằng chứng sai phạm.") },
  105:{ target:"liquidShare", predictors:["loanGrowth","capital","funding"], label:bi("Liquid assets / assets (%)","Tài sản thanh khoản / tổng tài sản (%)"), focus:"loanGrowth",
    rationale:bi("Funding new loans by drawing down liquid holdings can leave a bank more exposed to withdrawals. A growing denominator can also lower the ratio mechanically.","Dùng tài sản thanh khoản để tăng cho vay có thể làm ngân hàng khó đáp ứng yêu cầu rút tiền. Tỷ lệ cũng giảm khi mẫu số tăng dù số dư không đổi.") },
  107:{ target:"roaMove", predictors:["mix","nplShare","capital"], label:bi("Absolute ROA change (pp)","Độ lớn thay đổi ROA (điểm %)"), focus:"mix",
    rationale:bi("Income diversification stabilizes earnings only when the additional streams do not move closely together. Absolute change measures instability in either direction.","Đa dạng thu nhập chỉ giúp ổn định nếu các nguồn thu không biến động quá đồng chiều. Trị tuyệt đối đo độ bất ổn theo cả hai hướng.") },
  109:{ target:"nplShare", predictors:["badChange","llpShare","loanGrowth"], label:bi("NPL / loans (%)","Nợ xấu / dư nợ (%)"), focus:"badChange",
    rationale:bi("Both write-offs and borrower recovery can reduce the stock of problem loans. A migration study must also retain reclassifications and loan sales.","Xử lý nợ và khách hàng phục hồi đều có thể làm giảm nợ xấu. Nghiên cứu chuyển nhóm phải theo dõi cả phân loại lại và bán nợ.") },
  110:{ target:"loanGrowth", predictors:["funding","capital","nplShare"], label:bi("Loan growth (%)","Tăng trưởng dư nợ (%)"), focus:"capital",
    rationale:bi("Banks can finance loan growth through deposit inflows or by using capital capacity. The same growth rate need not imply the same funding constraint.","Ngân hàng có thể tăng cho vay nhờ huy động thêm hoặc sử dụng dư địa vốn. Cùng mức tăng trưởng không có nghĩa cùng giới hạn nguồn vốn.") },
  111:{ target:"marginChange", predictors:["gap","cost","funding"], label:bi("NIM change (pp)","Thay đổi NIM (điểm %)"), focus:"gap",
    rationale:bi("A cumulative gap nets positions across buckets. Opposite exposures can cancel even when the timing of interest resets is very different.","Chênh lệch lũy kế bù trừ giữa các kỳ hạn. Các vị thế trái dấu có thể triệt tiêu dù thời điểm điều chỉnh lãi rất khác nhau.") },
  112:{ target:"feeChange", predictors:["mix","loanGrowth","roa"], label:bi("Noninterest change / opening assets (%)","Thay đổi thu ngoài lãi / tài sản đầu kỳ (%)"), focus:"mix",
    rationale:bi("A large one-time distribution payment can create a drop next year without any loss of customers. Opening assets provide a stable scale when revenues cross zero.","Khoản phí phân phối một lần có thể làm năm sau giảm thu dù không mất khách. Tài sản đầu kỳ là mẫu số thích hợp khi thu nhập đổi dấu.") },
};

export const splitYear: Record<number,number>={1:4,4:2024,5:2018,6:2015,113:1};
export function csv(id:number){
  const {columns,data}=source(id);
  return [columns,...data].map(r=>r.join(",")).join("\n")+"\n";
}

// Only aggregate counts are accepted for private studies. No identifiers, balances or free text.
export function parseCounts(id:number,raw:string){
  if(!restricted(id)||raw.length>100000) return null;
  const [head,...rows]=raw.trim().replace(/^\uFEFF/,"").split(/\r?\n/);
  if(head!==source(id).columns.join(",") || !rows.length || rows.length>1500) return null;
  const data:number[][]=[];
  const seen=new Set<string>();
  let next:number|undefined;
  for(const line of rows){
    if(!/^\d{1,9}(,\d{1,9}){4}$/.test(line)) return null;
    const [a,b,c,d,e]=line.split(",").map(Number) as [number,number,number,number,number];
    if(id===113){
      const key=[a,b,c].join(",");
      if(a>1||c>1||d<10||e>d||seen.has(key))return null;
      seen.add(key);
    }else{
      if(a!==data.length+1||b<=0||c+d+e>b||(next!==undefined&&b!==next))return null;
      next=b-c-d-e;
    }
    data.push([a,b,c,d,e]);
  }
  if(id===113&&![0,1].every(split=>data.some(r=>r[0]===split)))return null;
  return data;
}
