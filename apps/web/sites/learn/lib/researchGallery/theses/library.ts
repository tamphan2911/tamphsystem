import { createHash } from "node:crypto";
import { topicHref } from "./index";
import { catalogWithStudies as thesisCatalogs } from "./reviewed/catalog";
import { fieldIds } from "../fields";
import { reports } from "./report-labs/studies";
import { observationsFor,type ReportTable } from "./report-labs/data";
import { creditStudies } from "./credit-labs/studies";
import { source } from "./credit-labs/data";
import { marketStudies } from "./market-labs/studies";
import { detailedFintech } from "./deep-fintech";
import { samplePanel } from "./deposit-panel";
import type { Topic } from "./model";

const periods=["date","year","quarter","week","utc","month","fy","end","period","expiry","posted","exDate","session"];
const missing=(v:unknown)=>v==null||v==="";
export function profile(table:ReportTable){
  const [head,...rows]=table;
  if(!head?.length||rows.some(r=>r.length!==head.length))throw Error("Inconsistent data dictionary");
  const fields=head.map((k,j)=>{
    const values=rows.map(row=>row[j]).filter(v=>!missing(v));
    const unique=new Set(values);
    const numeric=values.length>0&&values.every(v=>Number.isFinite(Number(v)));
    const ordered=Array.from(unique).sort(numeric?(a,b)=>Number(a)-Number(b):undefined);
    const range=ordered.length&&(numeric||periods.includes(String(k)))?[ordered[0],ordered.at(-1)]:undefined;
    return {name:String(k),missing:rows.length-values.length,unique:unique.size,numeric,range};
  });
  const time=periods.map(p=>fields.find(v=>v.name===p)).find(v=>v?.range);
  const fingerprint=createHash("sha256").update(JSON.stringify(table)).digest("hex").slice(0,12);
  return {fingerprint,fields,rows:rows.length,time,missing:fields.reduce((s,f)=>s+f.missing,0)};
}

export function dataTable(topic:Topic):ReportTable|undefined{
  const {id}=topic;
  if(reports[id])return observationsFor(id);
  if(creditStudies[id]){
    const sample=source(id);
    return [sample.columns,...sample.data];
  }
  const demo=detailedFintech[topic.slug]?.demo;
  const csv=demo?.kind==="deposit-forecast"?samplePanel("later"):demo?.sample;
  // Small, repo-authored numeric examples use the same plain format as parseDemoTable.
  return csv?.trim().split(/\r?\n/).map(row=>row.split(","));
}
export const hasFiles=(id:number)=>Boolean(reports[id]||creditStudies[id]);
export const catalogEntries=fieldIds.flatMap(field=>thesisCatalogs[field].flatMap(group=>
  group.topics.map(topic=>({field,group:group.slug,topic,path:topicHref(topic,field)}))));
export function buildLibrary(){
  const assets=new Map<string,{info:ReturnType<typeof profile>;uses:typeof catalogEntries}>();
  const byTopic=new Map<number,string>();
  for(const item of catalogEntries){
    const table=dataTable(item.topic);
    if(!table)continue;
    const info=profile(table);
    const entry=assets.get(info.fingerprint)??{info,uses:[]};
    entry.uses.push(item);
    assets.set(info.fingerprint,entry);
    byTopic.set(item.topic.id,info.fingerprint);
  }
  return {assets,byTopic};
}
let library:ReturnType<typeof buildLibrary>|undefined;
export const getLibrary=()=>library??=buildLibrary();
export function provenance(t:Topic,l:0|1){
  const s=marketStudies[t.id],d=detailedFintech[t.slug]?.demo;
  return {note:reports[t.id]?.dataNote?.[l]??d?.status[l]??t.sample[l],
    links:s?.sources??(d?[[d.source.title[l],d.source.href] as const]:t.sources.map(v=>[v.name,v.href] as const))};
}
const regionalNotes:Record<string,[string,string]>={
  buyers_mn:["Online buyers (millions)","Số người mua trực tuyến (triệu người)"],
  spend_usd:["Annual spending per buyer (USD)","Mức chi mỗi người mua trong năm (USD)"],
  mobile:["Mobile subscriptions per 100 people","Thuê bao di động trên 100 dân"],
  broadband:["Fixed broadband subscriptions per 100 people","Thuê bao băng rộng cố định trên 100 dân"],
  servers:["Secure Internet servers per million people","Máy chủ Internet bảo mật trên một triệu dân"],
  users:["Internet users (% of population)","Người dùng Internet (% dân số)"],
  industry:["Manufacturing value added (% of GDP)","Giá trị gia tăng ngành chế biến, chế tạo (% GDP)"],
  tourism:["International arrivals","Lượt khách quốc tế đến"],
  export:["Goods and services exports (% of GDP)","Xuất khẩu hàng hóa và dịch vụ (% GDP)"],
  imports:["Goods and services imports (% of GDP)","Nhập khẩu hàng hóa và dịch vụ (% GDP)"],
  income:["GDP per capita (constant 2015 USD)","GDP bình quân đầu người (USD theo giá năm 2015)"],
  growth:["Annual real GDP per capita growth (%)","Tăng trưởng GDP thực bình quân đầu người hằng năm (%)"],
  employment:["Employment in industry (% of total, ILO estimate)","Việc làm trong công nghiệp (% tổng việc làm, ước tính của ILO)"],
};
export function describeField(id:number,name:string){
  const definitions: Record<string,[string,string]>={
    "299:staff":["Employees","Số nhân viên"],"299:fixed":["Fixed assets (VND million)","Tài sản cố định (triệu đồng)"],
    "300:year":["Merger year","Năm sáp nhập"],"300:buyer":["Surviving bank","Ngân hàng nhận sáp nhập"],
    "300:target":["Absorbed bank","Ngân hàng bị sáp nhập"],"300:peer":["Matched comparison bank","Ngân hàng đối chứng"],
    "300:match":["Nearest-neighbor order","Thứ tự gần nhất"],"300:distance":["Standardized Euclidean distance","Khoảng cách Euclid chuẩn hóa"],
    "300:offset":["Years relative to deal","Số năm so với năm sáp nhập"],
    "300:credit":["VN performing loans / US net loans and leases","Dư nợ trừ nợ xấu (VN) / cho vay và cho thuê ròng (Mỹ)"],
    "300:expense":["VN operating costs / US noninterest expense","Chi phí hoạt động (VN) / ngoài lãi (Mỹ)"],
    "300:peerCredit":["Peer credit, same basis","Dư nợ đối chứng, cùng cách tính"],
    "300:peerAssets":["Peer assets","Tài sản đối chứng"],"300:peerExpense":["Peer costs","Chi phí đối chứng"],
    "301:interestNet":["Net interest income","Thu nhập lãi thuần"],"301:netProfit":["Net income after tax","Lợi nhuận sau thuế"],
    "301:otherRevenue":["Noninterest income","Thu nhập ngoài lãi"],"301:depositFees":["US deposit account charges","Phí tài khoản tiền gửi tại Mỹ"],
    "301:trading":["US trading revenue","Thu nhập kinh doanh giao dịch tại Mỹ"],
    "305:fundingExpense":["Total interest expense","Tổng chi phí lãi"],
    "305:domDep":["Domestic deposits, US only","Tiền gửi trong nước, chỉ có ở Mỹ"],
    "305:domInterest":["Domestic deposit interest expense","Chi phí lãi tiền gửi trong nước"],
    "306:mfi":["MIX institution ID","Mã tổ chức trên MIX"],
    "306:endMonth":["Fiscal closing month","Tháng kết thúc năm tài chính"],
    "306:country":["Reporting country","Quốc gia báo cáo"],
    "306:active":["Active borrowers at closing","Số khách hàng còn dư nợ cuối kỳ"],
    "306:newClients":["New borrowers during year; NA if unavailable","Người vay mới trong năm; NA nếu thiếu"],
    "306:par30":["Portfolio at risk over 30 days, fraction","Tỷ trọng dư nợ có rủi ro trên 30 ngày, dạng thập phân"],
    "94:usdFDImn":["Net inward FDI (current USD million)","FDI ròng vào (triệu USD hiện hành)"],
    "94:usdGDPmn":["GDP (current USD million)","GDP (triệu USD hiện hành)"],
    "94:credit":["Private credit / GDP (%)","Tín dụng tư nhân / GDP (%)"],
    "282:trade":["Trade / GDP (%)","Tổng kim ngạch xuất nhập khẩu / GDP (%)"],
    "285:industry":["Industry including construction / GDP (%)","Công nghiệp gồm xây dựng / GDP (%)"],
    "285:manufacturing":regionalNotes.industry!,
    "289:dep":["HV deposits or Q4 funding (VND million)","Tiền gửi HV hoặc huy động Q4 (triệu đồng)"],
  };
  const selected=definitions[id+":"+name];
  if(selected)return selected;
  if(id>=323&&id<=326){
    const variables:Record<number,Record<string,[string,string]>>={
      323:{
        cert:["FDIC certificate","Mã FDIC"],
        size:["Log assets (USD thousands)","Log tài sản (nghìn USD)"],
        capital:["Equity/assets (%)","Vốn chủ/tài sản (%)"],
        bad:["Noncurrent loans (%)","Tỷ lệ nợ có vấn đề (%)"],
        earn:["Net income/assets (%)","Lãi ròng/tài sản (%)"],
        fund:["Deposits/assets (%)","Tiền gửi/tài sản (%)"],
        failure:["FDIC failure in window","Đổ vỡ trong kỳ"],
      },
      324:{
        q:["Signal quarter","Quý tín hiệu"],
        venue:["Reference exchange","Sàn đối chiếu"],
        momentum:["Quarter return (%)","Lợi suất quý (%)"],
        vol:["Daily volatility (%)","Biến động ngày (%)"],
        volume:["Log(1 + median value)","Log(1 + trung vị giá trị giao dịch)"],
        traded:["Live sessions","Số phiên giao dịch"],
        entry:["Next open observed","Có giá mở quý sau"],
        ret:["Next quarter gross return (%)","Lợi suất gộp quý sau (%)"],
      },
      325:{
        split:["Sample partition","Tập dữ liệu"],
        idx:["Passage index","Chỉ số đoạn"],
        action:["Commitment/action","Cam kết hoặc hành động"],
        specific:["Specific disclosure","Thông tin cụ thể"],
        words:["Word count","Số từ"],
        dates:["Year references","Số lần nêu năm"],
        quantity:["Quantities","Đại lượng"],
        intent:["Intent markers","Từ chỉ ý định"],
        scope:["Scope markers","Từ chỉ phạm vi"],
        change:["Change markers","Từ chỉ thay đổi"],
        past:["Past markers","Dấu hiệu quá khứ"],
        future:["Future markers","Dấu hiệu tương lai"],
      },
      326:{
        state:["Project location","Địa bàn dự án"],
        size:["Approval band (0–3)","Bậc khoản vay (0–3)"],
        term:["Term band (0–2)","Bậc kỳ hạn (0–2)"],
        jobs:["Jobs band (0–2)","Bậc việc làm (0–2)"],
        n:["Funded loans","Số khoản giải ngân"],
        charged:["Three-year charge-offs","Số khoản ghi giảm trong ba năm"],
      },
    };
    const variable=variables[id]?.[name];
    if(variable)return variable;
  }
  if(id===320||id===321){
    const measures:Record<string,[string,string]>={
      scale:["Log assets (VND bn)","Log tài sản (tỷ đồng)"],loanRatio:["Gross loans/assets (%)","Dư nợ/tài sản (%)"],
      depositRatio:["Customer deposits/assets (%)","Tiền gửi khách hàng/tài sản (%)"],reserveRatio:["Provisions/loans (%)","Dự phòng/dư nợ (%)"],
      platform:["Service partner","Đối tác"],evidence:["Notice category","Loại thông báo"],notice:["Source URL","Đường dẫn nguồn"],
      state:["State abbreviation","Mã bang"],quarter:["Calendar quarter","Quý"],low:["Debt/income lower edge","Cận dưới nợ/thu nhập"],
      high:["Debt/income upper edge (NA: open)","Cận trên nợ/thu nhập (NA: không giới hạn)"],
      fintech:["2022Q4 FinTech share (%)","Thị phần FinTech quý IV/2022 (%)"],ceiling:["High rate ceiling flag","Chỉ báo trần lãi suất cao"],
    };
    if(measures[name])return measures[name];
  }
  if(id===322){
    const pix:Record<string,[string,string]>={
      city:["IBGE municipality code","Mã địa phương IBGE"],state:["IBGE state code","Mã bang IBGE"],
      payers:["Distinct individual payers","Số cá nhân thanh toán"],payments:["Payments by individuals","Số lượt cá nhân thanh toán"],
      receivers:["Distinct legal-entity recipients","Số pháp nhân nhận tiền"],
    };
    if(pix[name])return pix[name];
  }
  if(id>=315&&id<=318){
    const market:Record<string,[string,string]>={
      venue:["Archive exchange","Sàn trong kho dữ liệu"],weeks:["Outcome weeks","Số tuần đo kết quả"],
      skew:["Negative conditional skew","Độ lệch âm có điều kiện"],duvol:["Down/up volatility","Biến động giảm so với tăng"],
      crash:["Crash next year","Sụt mạnh năm sau"],priorSkew:["Earlier negative skew","Độ lệch âm trước đó"],
      priorCrash:["Earlier crash","Sụt mạnh trước đó"],priorStale:["Earlier zero return fraction","Tỷ lệ lợi suất bằng 0 trước đó"],
      priorVol:["Earlier residual volatility","Biến động phần dư trước đó"],items:["Distinct linked news URLs","Số đường dẫn tin khác nhau"],
      env:["Environmental tags","Tin có nhãn môi trường"],social:["Social tags","Tin có nhãn xã hội"],gov:["Governance tags","Tin có nhãn quản trị"],
      HNXINDEX:["HNX log return (%)","Lợi suất log HNX (%)"],VNINDEX:["VN-Index log return (%)","Lợi suất log VN-Index (%)"],
      NASDAQCOM:["Nasdaq Composite log return (%)","Lợi suất log Nasdaq Composite (%)"],ret:["Next December return (%)","Lợi suất đến tháng 12 sau (%)"],
      group:["Published disclosure group","Nhóm công bố theo bài báo"],bad:["NPL ratio (%)","Tỷ lệ nợ xấu (%)"],
      capital:["Equity / assets (%)","Vốn chủ / tài sản (%)"],size:["Log assets","Log tài sản"],
      storms:["Distinct tracks ≥34 kt","Số cơn từ 34 hải lý/giờ"],severe:["Distinct tracks ≥64 kt","Số cơn từ 64 hải lý/giờ"],
    };
    if(market[name])return market[name];
  }
  if(id>=311&&id<=314){
    const header:Record<string,[string,string]>={
      firm:["Trading code","Mã giao dịch"],venue:["Quote archive, not listing history","Sàn theo kho giá, không phải lịch sử niêm yết"],
      status:["Statement match status","Kết quả ghép báo cáo"],sector:["ICB group (snapshot)","Nhóm ICB tại thời điểm trích xuất"],
      cash:["Cash and equivalents / assets (%)","Tiền và tương đương tiền / tài sản (%)"],
      inventory:["Inventory / assets (%)","Tồn kho / tài sản (%)"],sales:["Net revenue / assets (%)","Doanh thu thuần / tài sản (%)"],
      short:["Short borrowing and leases / assets (%)","Vay và thuê tài chính ngắn hạn / tài sản (%)"],
      payFlow:["Payables cash adjustment / assets (%)","Điều chỉnh dòng tiền do phải trả / tài sản (%)"],
      ocf:["Operating cash flow / assets (%)","Dòng tiền kinh doanh / tài sản (%)"],
      capex:["Fixed asset purchases / assets (%)","Chi mua tài sản cố định / tài sản (%)"],
      netDebtFlow:["Net borrowing flow / assets (%)","Dòng tiền vay ròng / tài sản (%)"],
      days:["Short-term receivables / net revenue × 365","Phải thu ngắn hạn / doanh thu thuần × 365"],
      share:["Short share of borrowing and leases (%)","Tỷ trọng ngắn hạn trong vay và thuê tài chính (%)"],
    };
    if(header[name])return header[name];
  }
  if(id===308||id===310){
    if(name==="staff")return definitions["299:staff"];
    if(name==="payroll")return ["Personnel costs","Chi phí nhân viên"];
    if(definitions["301:"+name])return definitions["301:"+name];
  }
  if(id===307||id===309){
    const local:Record<string,[string,string]>={
      offices:["Offices (US: positive deposits)","Điểm giao dịch (Mỹ: có tiền gửi)"],
      states:["States with deposits","Số bang có tiền gửi"],
      hhi:["State deposit share HHI","HHI tiền gửi theo bang"],
      commonRisk:["Correlation-weighted concentration","Mức tập trung điều chỉnh theo tương quan"],
      entry:["Exposure to new county competitors","Mức tiếp xúc với đối thủ mới theo hạt"],
      yieldPct:["Net interest / assets in VN; loan income / loans in US (%)","Lãi thuần trên tài sản ở VN; thu từ cho vay trên dư nợ ở Mỹ (%)"],
    };
    if(local[name])return local[name];
  }
  if(id>=302&&id<=304&&name==="netProfit")return definitions["301:netProfit"];
  return (id>=275&&id<=286?regionalNotes[name]:undefined)??fieldNotes[name];
}
export const fieldNotes:Record<string,[string,string]>={
  provision:["Reported LLP (VN), credit loss expense (US)","Dự phòng công bố (VN), chi phí dự phòng tín dụng (Mỹ)"],
  stockSales:["FDIC capital stock sales","Phát hành cổ phần theo FDIC"],
  retained:["Annual retained earnings","Lợi nhuận giữ lại trong năm"],
  tierOne:["Tier 1 risk-based ratio (%)","Tỷ lệ vốn cấp 1 theo rủi ro (%)"],
  writeOff:["Gross loan and lease charge-offs","Giá trị xóa nợ cho vay và cho thuê trước thu hồi"],
  market:["Reporting market","Thị trường báo cáo"],bank:["Bank identifier","Mã ngân hàng"],year:["Observation year","Năm quan sát"],date:["Observation date","Ngày quan sát"],
  type:["Source classification","Phân loại theo nguồn"],ticker:["Trading symbol","Mã chứng khoán"],issuer:["Reporting issuer","Tổ chức phát hành"],
  country:["Economy code","Mã nền kinh tế"],quarter:["Quarter of observation","Quý quan sát"],firm:["Company code","Mã doanh nghiệp"],
  loan:["Outstanding loans","Dư nợ cho vay"],dep:["Deposit balance","Số dư tiền gửi"],assets:["Total assets","Tổng tài sản"],
  ebit:["Earnings before interest and taxes","Lợi nhuận trước lãi vay và thuế"],cash:["Cash balance","Số dư tiền"],volume:["Trading volume","Khối lượng giao dịch"],
  vnd:["VND per US dollar","Số đồng trên một USD"],claims_usd_m:["Cross-border claims · USD million","Khoản phải thu xuyên biên giới · triệu USD"],
  shortDebt:["Short-term borrowing","Vay ngắn hạn"],npl:["Non-performing loans","Nợ xấu"],equity:["Book equity","Vốn chủ sở hữu"],
  hml:["High minus low portfolio","Danh mục giá trị cao trừ thấp"],smb:["Small minus big portfolio","Danh mục quy mô nhỏ trừ lớn"],
  life:["Life premiums / GDP (%)","Phí nhân thọ / GDP (%)"],nonlife:["Non-life premiums / GDP (%)","Phí phi nhân thọ / GDP (%)"],
  close:["Closing quote","Giá đóng cửa"],industry:["Industry classification","Phân ngành"],fdi:["Net inward FDI / GDP (%)","FDI ròng vào / GDP (%)"],
  reserves_usd:["Reserves in USD","Dự trữ tính bằng USD"],months:["Months of import cover","Số tháng nhập khẩu được bảo đảm"],
};
