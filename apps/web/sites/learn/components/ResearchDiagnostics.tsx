"use client";

import { useState } from "react";

type Row = [string,number,number,number];
type Metric = [string,string];
type Props = { id:number; rows:Row[]; l:0|1; columns:string[];
  comparison?:{mode:number; labels:string[]; results:Row[][]};
};

export function ResearchDiagnostics({id,rows,l,columns,comparison}:Props) {
  const [focus,setFocus]=useState("");
  if(!rows.length)return null;
  const tr=(en:string,vi:string)=>l?vi:en;
  const fmt=(n:number)=>n.toLocaleString(l?"vi-VN":"en-US",{maximumFractionDigits:comparison?6:3});
  const mean=(f:(r:Row)=>number)=>rows.reduce((n,r)=>n+f(r),0)/rows.length;
  const share=(test:(r:Row)=>boolean)=>fmt(100*mean(r=>Number(test(r))))+"%";
  const count=(test:(r:Row)=>boolean)=>String(rows.filter(test).length);
  const peak=(f:(r:Row)=>number)=>rows.reduce((a,r)=>f(r)>f(a)?r:a);
  const gap=(r:Row)=>Math.abs(r[1]-r[2]);
  const avg=(j:1|2|3):Metric=>[tr("Mean: ","TB: ")+columns[j],fmt(mean(r=>r[j]))];
  const groups=()=>Array.from(new Set(rows.map(r=>r[3]))).sort((a,b)=>a-b).map((v):Metric=>[columns[3]+" "+v,count(r=>r[3]===v)]);
  const loss=():Metric[]=>[avg(1),avg(2),[tr("Lower model error","Mô hình có sai số thấp hơn"),share(r=>r[1]<r[2])]];
  const error=(obs:2|3):Metric[]=>{
    const other=obs===2?3:2;
    return ([1,other] as const).map((j):Metric=>["MAE · "+columns[j],fmt(mean(r=>Math.abs(r[j]-r[obs])))]);
  };
  function metrics():Metric[]{
    switch(id){
      case 71:return [avg(3),[tr("Positive follow-through","Tăng sau đó"),share(r=>r[3]>0)]];
      case 72:case 78:return [[tr("Positive scores","Điểm dương"),count(r=>r[1]>0)],avg(2)];
      case 73:case 79:case 81:case 84:case 172:case 181:case 183:return error(2);
      case 74:return [[tr("Largest tail gap","Chênh lệch đuôi lớn nhất"),peak(gap)[0]],avg(3)];
      case 76:return [avg(1),[tr("Matching signs","Cùng dấu"),share(r=>r[1]*r[2]>0)]];
      case 77:case 80:case 83:case 88:case 89:case 191:case 198:return groups();
      case 82:case 86:case 87:case 90:case 92:case 93:case 94:case 98:case 100:
      case 176:case 185:case 192:case 197:return loss();
      case 85:return [[tr("Wider later","Phân tán tăng"),share(r=>r[1]>r[2])],[tr("Adjusted p < 0.05","p hiệu chỉnh < 0,05"),count(r=>r[3]<.05)]];
      case 91:return [[tr("Average USD gap (pp)","Lệch USD bình quân (đ.%)"),fmt(mean(gap))],[tr("Changed groups","Đã đổi nhóm"),count(r=>r[3]>0)]];
      case 95:return [[tr("Largest reset probability","Xác suất đổi cao nhất"),peak(r=>r[1])[0]],avg(1)];
      case 96:return [...loss(),avg(3)];
      case 97:return [[tr("Domestic majority","Trong nước chiếm đa số"),count(r=>r[1]>50)],[tr("Most balanced","Cân bằng nhất"),peak(r=>r[3])[0]]];
      case 99:return [avg(1),avg(2),[tr("Identical symbols","Trùng chuỗi ký hiệu"),count(r=>r[1]===0)]];
      case 169:return [[tr("Detected breaks","Số điểm gãy"),count(r=>r[3]>0)],avg(2)];
      case 170:return [[tr("Largest slope gap","Hệ số lệch nhiều nhất"),peak(gap)[0]],avg(3)];
      case 171:return [[tr("Above null P95","Vượt P95 giả thuyết không"),count(r=>r[1]>r[2])],avg(1)];
      case 173:return [[tr("Mean dividend effect (pp)","Tác động cổ tức TB (đ.%)"),fmt(mean(r=>r[1]-r[2]))],[tr("Largest difference","Chênh lệch lớn nhất"),peak(gap)[0]]];
      case 174:return [[tr("Mean combined variance","Phương sai gộp TB"),fmt(mean(r=>r[1]+r[2]+r[3]))],avg(3)];
      case 175:return [[tr("Highest isolation score","Điểm cô lập cao nhất"),peak(r=>r[1])[0]],avg(3)];
      case 177:return ([1,3] as const).map(j=>["Brier · "+columns[j],fmt(mean(r=>((r[j]-r[2])/100)**2))]);
      case 178:return [[tr("Fit MAE (pp)","MAE ước lượng (đ.%)"),fmt(mean(r=>Math.abs(r[2]-r[3])))],avg(1),avg(2)];
      case 179:return [[tr("Best split","Mốc chia tốt nhất"),peak(r=>r[1])[0]],avg(2),avg(3)];
      case 180:return [avg(1),avg(2),avg(3)];
      case 182:return [[tr("Largest absolute FPCA loss","Mức lỗ FPCA lớn nhất theo trị tuyệt đối"),peak(r=>Math.abs(r[1]))[0]],avg(3)];
      case 184:return [[tr("Unrecovered sessions","Phiên chưa phục hồi"),count(r=>r[3]===1)],[tr("Range above band","Biên độ vượt dải"),share(r=>r[2]>r[1])]];
      case 186:return error(3);
      case 187:return [[tr("Forecast MAE","MAE dự báo"),fmt(mean(r=>Math.abs(r[1]-r[3])))],[tr("Below peer median","Dưới trung vị nhóm"),count(r=>r[3]<r[2])]];
      case 188:return [[tr("Break year","Năm gãy"),String(rows[0]![3])],[tr("Mean not regained","Chưa về bình quân"),count(r=>r[1]===2020-r[3])],[tr("Peak not regained","Chưa về đỉnh"),count(r=>r[2]===2020-r[3])]];
      case 190:return [[tr("Largest absolute contrast","Chênh lệch chuẩn hóa lớn nhất"),peak(r=>Math.abs(r[1]))[0]],[tr("Net debt withdrawals","Số quý rút vốn nợ ròng"),count(r=>r[3]<0)]];
      case 193:return [[tr("Above frontier","Trên biên"),count(r=>r[1]>r[2])],avg(3)];
      case 194:return [[tr("Largest absolute revision","Điều chỉnh lớn nhất"),peak(r=>Math.abs(r[3]))[0]],avg(3)];
      case 195:return [[tr("Largest residual (pp)","Phần dư lớn nhất (đ.%)"),peak(gap)[0]],[tr("Absolute z above 3","Trị tuyệt đối z trên 3"),count(r=>Math.abs(r[3])>3)]];
      case 196:return [[tr("Ever linked to Vietnam","Từng cùng nhóm Việt Nam"),count(r=>r[1]>0)],[tr("Most frequent peer","Cùng nhóm nhiều nhất theo tỷ lệ"),peak(r=>r[1])[0]]];
      case 199:return ["2Y","10Y"].flatMap(tenor=>{
        const last=rows.filter(r=>r[0].startsWith(tenor)).sort((a,b)=>b[3]-a[3])[0];
        return last?[[tenor+" · "+columns[1],fmt(last[1])] as Metric]:[];
      });
      case 200:return [[tr("Break probability above 90%","Xác suất gãy trên 90%"),count(r=>r[1]>90)],[tr("Declining life share","Tỷ trọng nhân thọ giảm"),count(r=>r[2]<0)]];
      case 201:return [[tr("Panel slope","Hệ số toàn mẫu"),fmt(rows[0]![3])],[tr("Negative contributions","Số năm đóng góp âm"),count(r=>r[1]<0)],[tr("Largest contribution","Năm đóng góp lớn nhất"),peak(r=>r[1])[0]]];
      case 202:return [[tr("Mean absolute gap (bp)","Chênh tuyệt đối TB (đcb)"),fmt(100*mean(gap))],[tr("Largest gap","Cặp lệch nhiều nhất"),peak(gap)[0]]];
      case 203:return [[tr("Mean coupon gap (bp)","Chênh lãi TB (đcb)"),fmt(100*mean(r=>r[1]-r[2]))],[tr("Distinct senior issues","Số lô đối chứng riêng biệt"),String(new Set(rows.map(r=>r[0].split(" / ")[1])).size)],avg(3)];
      case 204:return [[tr("Rank changes","Số lần đổi hạng"),count(r=>r[3]!==0)],[tr("Largest coverage gap","Chênh bao phủ lớn nhất"),peak(gap)[0]]];
      case 205:return [avg(3),[tr("Years with Q1 below other quarters","Số năm quý I thấp hơn các quý còn lại"),count(r=>r[3]<0)],[tr("Largest seasonal gap","Năm lệch nhiều nhất"),peak(gap)[0]]];
      case 206:return [[tr("Offerings","Đợt chào bán"),String(new Set(rows.map(r=>r[0].split(" ")[0])).size)],[tr("Largest peer gap (pp)","Chênh lớn nhất (đ.%)"),fmt(gap(peak(gap)))],[tr("Metric / comparison set","Chỉ tiêu / nhóm so sánh"),peak(gap)[0]]];
      case 207:return [[tr("Coupon MAE (pp)","Sai số tuyệt đối TB (đ.%)"),fmt(mean(gap))],[tr("Largest miss","Lô lệch nhiều nhất"),peak(gap)[0]],[tr("Secured issues","Tỷ lệ có bảo đảm"),share(r=>r[0].endsWith(" S"))]];
      case 208:return [...error(3),[tr("Forecast closer to payment","Tỷ lệ dự báo sát hơn mức giữ nguyên"),share(r=>Math.abs(r[1]-r[3])<Math.abs(r[2]-r[3]))]];
      case 225:return [avg(1),avg(2),[tr("Years with more concentrated lending","Số năm tín dụng tập trung hơn"),count(r=>r[1]>r[2])],avg(3)];
      case 226:return [avg(1),avg(2),[tr("High-NPL group grew more slowly","Nhóm nợ xấu cao tăng chậm hơn"),share(r=>r[1]<r[2])]];
      case 227:return [avg(3),[tr("Branch expanders led","Nhóm mở rộng mạng lưới dẫn đầu"),share(r=>r[1]>r[2])]];
      case 228:return [avg(1),avg(2),[tr("Higher-pay group led","Nhóm chi phí nhân sự cao dẫn đầu"),share(r=>r[1]>r[2])]];
      case 229:case 273:return [avg(1),avg(2),avg(3),[tr("Offsetting effects","Hai phần trái dấu"),share(r=>r[1]*r[2]<0)]];
      case 230:return [avg(3),[tr("Years with a positive capital slope","Số năm có hệ số vốn dương"),count(r=>r[3]>0)]];
      case 231:return [avg(1),avg(2),[tr("Largest group difference","Năm hai nhóm chênh lệch nhất"),peak(gap)[0]]];
      case 232:return [avg(1),avg(2),[tr("Retention above base","Tỷ lệ duy trì cao hơn mức nền"),share(r=>r[1]>r[2])]];
      case 233:case 238:case 239:case 243:case 244:case 261:case 268:
        return [...loss(),[tr("Mean error reduction","Mức giảm sai số bình quân"),fmt(mean(r=>r[2]-r[1]))]];
      case 234:return [avg(3),[tr("Largest rank shift","Thay đổi thứ hạng lớn nhất"),fmt(gap(peak(gap)))],[tr("Year and bank","Năm và ngân hàng"),peak(gap)[0]]];
      case 235:return [avg(3),[tr("Both sides converged","Cả hai nhóm cùng tiến về mốc"),share(r=>r[1]>0&&r[2]>0)]];
      case 236:return [avg(1),avg(2),[tr("Firm-quarters","Số quan sát doanh nghiệp theo quý"),fmt(rows.reduce((n,r)=>n+r[3],0))]];
      case 237:return [avg(1),avg(2),[tr("Slope per 10 pp of tangibility","Hệ số khi tỷ trọng tài sản cố định tăng 10 đ.%"),fmt(mean(r=>r[3])/10)]];
      case 240:return [avg(3),[tr("Mean narrowing in days","Mức thu hẹp bình quân (ngày)"),fmt(mean(r=>r[2]-r[1]))]];
      case 241:return [avg(1),avg(2),[tr("High-debt payout increases less frequent","Nhóm nợ cao ít tăng cổ tức hơn"),share(r=>r[1]<r[2])]];
      case 242:return [avg(1),avg(2),[tr("Opposite slope signs","Hai hệ số trái dấu"),share(r=>r[1]*r[2]<0)]];
      case 245:return [avg(1),avg(2),[tr("Below full exposure","Tỷ lệ kỳ giảm tỷ trọng cổ phiếu"),share(r=>r[3]<1)]];
      case 246:return [avg(1),avg(2),[tr("Total breaches","Tổng số lần vượt ngưỡng"),fmt(rows.reduce((n,r)=>n+r[3],0))]];
      case 247:return [avg(3),[tr("Block beta improved error","Hệ số theo khối cho sai số thấp hơn"),share(r=>r[3]<0)]];
      case 248:return [avg(1),avg(2),[tr("Relative momentum led","Động lượng tương đối vượt trội"),share(r=>r[1]>r[2])],avg(3)];
      case 249:return [avg(3),[tr("High minus low return","Lợi suất nhóm cao trừ nhóm thấp"),fmt(mean(r=>r[1]-r[2]))]];
      case 250:case 251:return [avg(1),avg(2),avg(3),[tr("Lower risk than equal weights","Rủi ro thấp hơn danh mục đều trọng số"),share(r=>r[1]<r[2])]];
      case 252:return [[tr("Deepest drawdown","Mã giảm sâu nhất từ đỉnh"),peak(r=>r[1])[0]],[tr("Longest spell (sessions)","Chuỗi dưới đỉnh dài nhất (phiên)"),fmt(peak(r=>r[3])[3])],[tr("Deeper than index","Giảm sâu hơn chỉ số"),share(r=>r[1]>r[2])]];
      case 253:return [avg(1),avg(2),[tr("Ratios straddle one","Hai tỷ số ở hai phía mốc 1"),share(r=>(r[1]-1)*(r[2]-1)<0)]];
      case 254:return [avg(1),avg(2),[tr("Both curvatures negative","Hai hệ số bậc hai cùng âm"),share(r=>r[1]<0&&r[2]<0)]];
      case 255:return [avg(1),avg(3),[tr("Mean PC1 + PC2 (%)","Tỷ trọng bình quân PC1 + PC2 (%)"),fmt(mean(r=>r[1]+r[3]))]];
      case 256:return [avg(1),avg(2),[tr("Higher volume on breaks","Khối lượng cao hơn khi phá biên"),share(r=>r[1]>r[2])]];
      case 257:return [avg(3),[tr("Net buys followed by higher returns","Lợi suất sau mua ròng cao hơn sau bán ròng"),share(r=>r[1]>r[2])]];
      case 258:return [avg(3),[tr("Larger moves at high volume","Biến động lớn hơn khi khối lượng cao"),share(r=>r[1]>r[2])]];
      case 259:return [avg(1),avg(2),[tr("Mean migration (pp)","Mức dịch chuyển bình quân (đ.%)"),fmt(mean(r=>r[1]-r[2]))]];
      case 260:return [avg(1),avg(2),[tr("Steep minus flat (bp)","Dốc trừ phẳng (đcb)"),fmt(mean(r=>r[1]-r[2]))]];
      case 262:return [avg(1),avg(2),[tr("Belly above interpolated yield","Lợi suất giữa cao hơn mức nội suy"),share(r=>r[3]>0)]];
      case 263:return [avg(1),avg(2),[tr("Leaders retained more often","Nhóm dẫn đầu có tỷ lệ duy trì cao hơn"),share(r=>r[1]>r[2])]];
      case 264:return [avg(1),avg(2),[tr("Wide spreads narrowed","Chênh lệch lớn thu hẹp"),share(r=>r[1]>0)]];
      case 265:return [avg(1),avg(2),[tr("Sign reversals","Số mã đổi dấu hệ số"),count(r=>r[1]*r[2]<0)]];
      case 266:return [avg(3),[tr("Mean return difference (pp)","Chênh lệch lợi suất bình quân (đ.%)"),fmt(mean(r=>r[1]-r[2]))]];
      case 267:return [[tr("Raw difference (pp)","Chênh lệch gốc (đ.%)"),fmt(mean(r=>r[1]-r[2]))],avg(3),[tr("Reversals after adjustment","Số lần đổi dấu sau điều chỉnh"),count(r=>(r[1]-r[2])*r[3]<0)]];
      case 269:return [avg(1),avg(2),[tr("Smallest tail sample","Cỡ mẫu đuôi nhỏ nhất"),fmt(peak(r=>-r[3])[3])]];
      case 270:return [[tr("Borrowers with rising concentration","Số bên vay có mức tập trung tăng"),count(r=>r[1]>r[2])],[tr("Increased in both years","Tăng trong cả hai năm"),count(r=>r[1]>r[3]&&r[3]>r[2])]];
      case 271:return [avg(3),[tr("Years above regional median","Số năm trên trung vị khu vực"),count(r=>r[1]>r[2])]];
      case 272:return [avg(1),avg(2),[tr("Less volatile than peer median","Ít biến động hơn trung vị nhóm"),share(r=>r[1]<r[2])]];
      case 275:return [[tr("Largest increase in spending proxy","Mức tăng chi tiêu ước tính cao nhất"),peak(r=>r[3])[0]],[tr("Buyer contribution exceeds spending contribution","Tỷ lệ kỳ có đóng góp từ số người mua lớn hơn từ mức chi"),share(r=>r[1]>r[2])]];
      case 276:return [[tr("Vietnam above median","Tỷ lệ kỳ Việt Nam cao hơn trung vị"),share(r=>r[1]>r[2])],avg(3)];
      case 277:return [[tr("Mean absolute residual (pp)","Độ lệch tuyệt đối trung bình (đ.%)"),fmt(mean(gap))],[tr("Largest absolute residual","Năm có độ lệch tuyệt đối lớn nhất"),peak(gap)[0]]];
      case 278:case 286:return loss();
      case 279:return [avg(3),[tr("Stronger gains after high FDI","Tỷ lệ nước có mức tăng cao hơn sau kỳ FDI cao"),share(r=>r[1]>r[2])]];
      case 280:return [[tr("Largest shock above prior median","Mức vượt trung vị trước cú sốc lớn nhất"),peak(r=>r[1]-r[2])[0]],avg(2)];
      case 281:return [[tr("Recent gap above 2020 gap","Tỷ lệ nước có chênh lệch tăng so với năm 2020"),share(r=>r[2]>r[1])],avg(2)];
      case 282:return loss();
      case 283:return [[tr("Largest log dispersion","Năm có độ phân tán log lớn nhất"),peak(r=>r[3])[0]],[tr("Vietnam grows faster than median","Tỷ lệ kỳ Việt Nam tăng nhanh hơn trung vị"),share(r=>r[1]>r[2])]];
      case 284:return [[tr("Opposite correlation signs","Số nước có hai hệ số tương quan trái dấu"),count(r=>r[1]*r[2]<0)],avg(3)];
      case 285:return [avg(3),[tr("Largest disagreement","Bất đồng cao nhất"),peak(r=>r[3])[0]]];
      case 287:case 288:case 291:return loss();
      case 289:return [[tr("Years with lower relative growth","Tỷ lệ năm tăng chậm hơn đối chứng"),share(r=>r[1]<r[2])],avg(3)];
      case 290:return [[tr("Largest absolute gap","Chênh lệch lớn nhất"),peak(gap)[0]],[tr("Post-merger ratios above control","Số tỷ lệ cao hơn đối chứng sau sáp nhập"),count(r=>!r[0].includes("-")&&r[3]>0)]];
      case 292:return [...loss(),[tr("Positive slowdown slope","Hệ số thu chậm dương"),count(r=>r[3]>0)]];
      case 293:return [[tr("Opposite signs","Hai dấu trái nhau"),share(r=>r[1]*r[2]<0)],avg(1),avg(2)];
      case 294:return [[tr("Above or at cutoff","Đạt ngưỡng"),share(r=>r[3]===1)],...([1,2] as const).map((j):Metric=>["Brier · "+columns[j],fmt(mean(r=>(r[j]/100-r[3])**2))])];
      case 295:return [...loss(),avg(3)];
      case 296:return [...loss(),avg(3)];
      case 297:return [[tr("Largest event gap","Chênh lệch sự kiện lớn nhất"),peak(r=>Math.abs(r[1]))[0]],[tr("Larger than placebo in magnitude","Độ lớn vượt mốc giả"),share(r=>Math.abs(r[1])>Math.abs(r[2]))]];
      case 299:return [[tr("Rank changed","Có đổi hạng"),share(r=>r[3]!==0)],[tr("Largest rank movement","Đổi hạng nhiều nhất"),peak(r=>Math.abs(r[3]))[0]]];
      case 300:return [[tr("Largest post-deal gap","Chênh lệch lớn nhất sau sáp nhập"),rows.some(r=>r[0].includes("+"))?peak(r=>r[0].includes("+")?Math.abs(r[3]):-1)[0]:tr("No post-deal rows","Không có năm sau sáp nhập")],[tr("Negative post-deal gaps","Số chênh lệch âm sau sáp nhập"),count(r=>r[0].includes("+")&&r[3]<0)]];
      case 307:return [[tr("Forecast improved","Dự báo tốt hơn"),share(r=>r[1]<r[2])],[tr("Largest forecast difference","Chênh dự báo lớn nhất"),peak(gap)[0]]];
      case 308:return [[tr("Offset below half","Bù đắp dưới một nửa"),share(r=>r[1]<50)],[tr("Highest co-decline","Tỷ lệ cùng giảm cao nhất"),peak(r=>r[3])[0]]];
      case 309:return [[tr("Lower yield and higher risk","Lợi suất giảm, rủi ro tăng"),count(r=>r[1]<0&&r[2]>0)],[tr("Lead as large as response","Biến động trước lớn ít nhất bằng sau"),count(r=>Math.abs(r[3])>=Math.abs(r[2]))]];
      case 323:return [[tr("More failures found","Phát hiện thêm vụ"),count(r=>r[1]>r[2])],[tr("Most events","Nhiều sự kiện nhất"),peak(r=>r[3])[0]]];
      case 324:return [[tr("Years above benchmark","Năm vượt đối chứng"),count(r=>r[1]>r[2])],[tr("Most missing quotes","Thiếu giá nhiều nhất"),peak(r=>r[3])[0]]];
      case 325:return [[tr("True positives","Dương tính đúng"),String(rows.find(r=>r[0]==="A1 S1")?.[1])],[tr("Most false alerts","Báo động giả nhiều nhất"),peak(r=>r[0]==="A1 S1"?-1:r[1])[0]]];
      case 326:return [[tr("Lower loss with jobs","Mất mát thấp hơn khi thêm việc làm"),count(r=>r[1]<r[2])],[tr("Highest event rate","Tần suất cao nhất"),peak(r=>r[3])[0]]];
      case 320:return [[tr("Higher loan share vs peers","Tỷ trọng cho vay tăng tương đối"),count(r=>r[1]>0)],[tr("Largest prior imbalance","Lệch lớn nhất từ trước"),peak(r=>Math.abs(r[3]))[0]]];
      case 321:return [[tr("Negative adjusted slopes","Hệ số điều chỉnh âm"),count(r=>r[1]<0)],[tr("Largest adjustment","Điều chỉnh lớn nhất"),peak(gap)[0]]];
      case 319:return [[tr("Lower error with deployment evidence","Sai số giảm khi thêm bằng chứng vận hành"),count(r=>r[1]<r[2])],[tr("Largest cost error gap","Lệch sai số chi phí lớn nhất"),peak(gap)[0]]];
      case 322:return [[tr("Reach up, frequency down","Số người tăng, tần suất giảm"),count(r=>r[1]>0&&r[2]<0)],[tr("Largest volume response","Phản ứng số lượt lớn nhất"),peak(r=>Math.abs(r[3]))[0]]];
      case 315:return [[tr("Lower Brier loss","Điểm Brier giảm"),share(r=>r[3]<0)],[tr("Largest loss difference","Chênh lệch điểm lớn nhất"),peak(gap)[0]]];
      case 316:return [[tr("Earlier close has stronger correlation","Tương quan mạnh hơn khi ghép phiên trước"),count(r=>r[1]>r[2])],[tr("Largest clock gap","Chênh lệch do giờ giao dịch lớn nhất"),peak(gap)[0]]];
      case 317:return [[tr("Above equal weight","Vượt danh mục đều"),share(r=>r[1]>r[2])],[tr("Most unresolved weight","Tỷ trọng thiếu giá cao nhất"),peak(r=>r[3])[0]]];
      case 318:return [[tr("Opposite signs across horizons","Hai kỳ trái dấu"),count(r=>r[1]*r[2]<0)],[tr("Largest prior association","Liên hệ trước bão mạnh nhất"),peak(r=>Math.abs(r[3]))[0]]];
      case 311:return [[tr("Investment lower at both horizons","Đầu tư giảm ở cả hai kỳ"),count(r=>r[1]<0&&r[2]<0)],[tr("Lower investment and net borrowing","Đầu tư và vay ròng cùng giảm"),count(r=>r[1]<0&&r[3]<0)]];
      case 312:return [[tr("Positive offset then reversal","Bù đắp rồi đảo chiều"),count(r=>r[1]>0&&r[2]<0)],[tr("Prior association as large","Liên hệ trước đó mạnh tương đương"),count(r=>Math.abs(r[3])>=Math.abs(r[1]))]];
      case 313:return [[tr("Peer model improves forecast","Thêm nhóm ngành giúp dự báo tốt hơn"),share(r=>r[3]<0)],[tr("Largest error gap","Chênh lệch sai số lớn nhất"),peak(gap)[0]]];
      case 314:return [[tr("Cash declines as investment rises","Tiền giảm khi đầu tư tăng"),count(r=>r[1]>0&&r[2]<0)],[tr("Higher net repayment","Trả nợ ròng tăng"),count(r=>r[3]>0)]];
      case 310:return [[tr("Reverse at least as large","Chiều ngược có độ lớn không nhỏ hơn"),count(r=>Math.abs(r[2])>=Math.abs(r[1]))],[tr("Largest timing gap","Chênh lệch hai chiều lớn nhất"),peak(gap)[0]]];
      case 305:return [[tr("Rising relative cost and weaker growth","Chi phí tương đối tăng, tăng trưởng thấp hơn"),count(r=>r[1]>0&&r[3]<0)],[tr("Larger lead than response","Mức biến động trước lớn hơn sau"),count(r=>Math.abs(r[2])>Math.abs(r[1]))]];
      case 306:return [[tr("Bounds include zero","Khoảng chứa 0"),count(r=>r[1]<=0&&r[2]>=0)],[tr("Most uncertain comparison","Khoảng rộng nhất"),peak(gap)[0]]];
      case 302:return [[tr("First slope larger","Hệ số thứ nhất lớn hơn"),count(r=>r[1]>r[2])],[tr("Largest absolute gap","Chênh lệch lớn nhất"),peak(gap)[0]]];
      case 303:case 304:return [[tr("Lower forecast error","Sai số dự báo thấp hơn"),share(r=>r[1]<r[2])],[tr("Largest error difference","Chênh lệch sai số lớn nhất"),peak(gap)[0]]];
      case 301:return [[tr("Slope sign reversals","Số lần hệ số đổi dấu"),count(r=>r[1]*r[2]<0)],[tr("Largest slope change","Hệ số thay đổi nhiều nhất"),peak(r=>Math.abs(r[3]))[0]]];
      case 298:return [[tr("Largest omission range","Biên độ bỏ từng nước lớn nhất"),peak(r=>r[3])[0]],[tr("P75 above P25","P75 cao hơn P25"),count(r=>r[2]>r[1])]];
      case 274:return [[tr("First year above median","Năm đầu vượt trung vị"),rows.find(r=>r[1]>r[2])?.[0]??tr("None","Không có")],[tr("Mean penetration gap (pp)","Chênh lệch tỷ lệ phí bình quân (đ.%)"),fmt(mean(r=>r[1]-r[2]))]];
      default:return [];
    }
  }
  const entries=metrics();
  if(!entries.length)return null;
  const scatter=(id>=225&&id<=326)||[77,78,80,83,88,91,93,94,96,97,99,175,180,191,193,195,196,198,202,203,204,206,207,208].includes(id);
  const common=id===285?rows.filter(row=>comparison?.results.every(mode=>mode.some(r=>r[0]===row[0])))
    .reduce<Row|undefined>((last,r)=>!last||r[0]>last[0]?r:last,undefined):undefined;
  const selected=rows.find(r=>r[0]===focus)??common??rows.find(r=>/^VN(M)?( |$)/.test(r[0]))??rows[0]!;
  const scale=(j:1|2|3)=>{
    const lo=Math.min(...rows.map(r=>r[j])), hi=Math.max(...rows.map(r=>r[j]));
    return (r:Row)=>hi===lo ? .5 : (r[j]-lo)/(hi-lo);
  };
  const xKey=id===207?3:1, yKey=id===207?1:id===208?3:2;
  const x=scale(xKey),y=scale(yKey);
  return <section data-diagnostics={id} className="space-y-4">
    <dl className="flex flex-wrap gap-x-8 gap-y-2 border-y border-learn-border py-3">
      {entries.map(([label,value])=><div key={label}>
        <dt className="text-xs text-learn-muted">{label}</dt>
        <dd className="font-semibold tabular-nums">{value}</dd>
      </div>)}
    </dl>
    {scatter&&<div className="grid items-center gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="min-w-0 text-xs text-learn-muted">
        {id===207&&<div className="mb-2 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-learn-accent"/>{tr("Secured","Có bảo đảm")}</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 bg-teal-600"/>{tr("Unsecured","Không có bảo đảm")}</span>
        </div>}
        <div>{columns[yKey]} ↑ · {fmt(Math.min(...rows.map(r=>r[yKey])))} … {fmt(Math.max(...rows.map(r=>r[yKey])))}</div>
        <div className="relative my-2 h-44 border-b border-l border-learn-border">
          {rows.map(r=><button type="button" key={r[0]} title={r[0]+" · "+fmt(r[xKey])+" / "+fmt(r[yKey])}
            aria-label={r[0]} aria-pressed={r===selected} onClick={()=>setFocus(r[0])}
            tabIndex={-1} className={"absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 border border-learn-border opacity-60 hover:opacity-100 aria-pressed:z-10 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-learn-text "+
              (id===207&&r[0].endsWith(" U")?"bg-teal-600":"rounded-full bg-learn-accent")}
            style={{left:(4+92*x(r))+"%",top:(95-90*y(r))+"%"}}/>)}
        </div>
        <div className="flex justify-between"><span>{fmt(Math.min(...rows.map(r=>r[xKey])))}</span><span>{columns[xKey]} →</span><span>{fmt(Math.max(...rows.map(r=>r[xKey])))}</span></div>
      </div>
      <div className="min-w-0">
        <select aria-label={columns[0]} value={selected[0]} className="mb-3 w-full rounded-md border border-learn-border bg-learn-raised p-2" onChange={e=>setFocus(e.target.value)}>
          {rows.map(r=><option key={r[0]} value={r[0]}>{r[0]}</option>)}
        </select>
        <dl className="space-y-2 text-[13px] tabular-nums">{([1,2,3] as const).map(j=><div className="flex justify-between gap-2" key={j}><dt>{columns[j]}</dt><dd className="font-semibold">{fmt(selected[j])}</dd></div>)}</dl>
      </div>
    </div>}
    {comparison&&<div className="overflow-x-auto" data-sensitivity={id}>
      <table className="w-full text-left text-[13px] tabular-nums">
        <caption className="pb-2 text-left font-semibold">{tr("Compare settings","So sánh các chế độ")} · {selected[0]}</caption>
        <thead><tr className="border-b border-learn-border">
          <th scope="col" className="p-2">{tr("Setting","Chế độ")}</th>
          {columns.slice(1).map(c=><th key={c} scope="col" className="p-2 text-right">{c}</th>)}
        </tr></thead>
        <tbody>{comparison.labels.map((label,i)=>{
          // Longer forecast horizons may not have an outcome for the selected cohort.
          const match=comparison.results[i]?.find(r=>r[0]===selected[0]);
          return <tr key={label} aria-current={i===comparison.mode} className="border-b border-learn-border aria-[current=true]:bg-learn-hover aria-[current=true]:text-learn-accent">
            <th scope="row" className="p-2 font-medium">{label}</th>
            {match?([1,2,3] as const).map(j=><td key={j} className="p-2 text-right">{fmt(match[j])}</td>):
              <td colSpan={3} className="p-2 text-right text-learn-muted">{tr("No matching observation","Không có quan sát tương ứng")}</td>}
          </tr>;
        })}</tbody>
      </table>
    </div>}
  </section>;
}
