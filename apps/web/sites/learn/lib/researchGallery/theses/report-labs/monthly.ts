import type { ReportTable } from "./data";
import type { Result } from "./engine";

function quantile(x:number[],p:number){
  const sorted=x.slice().sort((a,b)=>a-b),position=(x.length-1)*p,k=Math.floor(position);
  return sorted[k]!+(position-k)*(sorted[k+1]!-sorted[k]!);
}
export function monthlyTest(id:number,table:ReportTable,mode:number){
  const out:Result[]=[];
  const rows=table.slice(1),col=id===26?mode+2:id===28?mode+1:1;
  const levels=rows.map(r=>Number(r[col]));
  const feature=levels.map((x,i)=>{
    if(id===26)return x;
    if(id===30)return i?100*Math.abs(Math.log(x/levels[i-1]!)):NaN;
    if(i<11)return NaN;
    const window=levels.slice(i-11,i+1),mean=window.reduce((a,b)=>a+b)/12;
    return Math.sqrt(window.reduce((s,v)=>s+(v-mean)**2,0)/11);
  });
  for(let i=id===26?1:id===28?71:61;i<levels.length;i++){
    const key=String(rows[i]![0]), value=feature[i]!;
    if(id===26){
      const score=levels[i-1]!;
      out.push({issuer:["2Y","5Y","10Y"][mode]!,key,score,reference:value,detail:((score-value)*100).toFixed(2)+" bp"});
    }else if(id===28){
      if(i===levels.length-1)continue;
      const threshold=quantile(feature.slice(i-60,i),.8);
      out.push({issuer:["Mkt-RF","SMB","HML"][mode]!,key,score:value,reference:threshold,
        detail:"t+1: "+levels[i+1]+"%",code:value>threshold?"high":"normal"});
    }else{
      const score=quantile(feature.slice(i-60,i),[.90,.95,.99][mode]!);
      out.push({issuer:"USD/VND",key,score,reference:value,detail:levels[i-1]+" → "+levels[i],code:value>score?"breach":"within"});
    }
  }
  return out;
}
