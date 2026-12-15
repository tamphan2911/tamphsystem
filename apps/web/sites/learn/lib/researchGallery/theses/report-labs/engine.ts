import { monthlyTest } from "./monthly";
import { alerts, memberships } from "./weekly";
import type { ReportTable } from "./data";

export type Result = { issuer:string; key:string; detail:string; score:number; reference?:number; code?:string };
const sum=(a:number[])=>a.reduce((s,x)=>s+x,0);
const day=(s:string)=>Date.parse(s)/86400000;
const close=(a:string,b:string)=>day(a)-day(b);
const recent=(a:string,b:string)=>close(a,b)>330&&close(a,b)<400;
const terms=(s:string)=>new Set(s.toLowerCase().split(/\s+/).filter(w=>!["công","ty","tnhh"].includes(w)));
function overlap(a:string,b:string){
  const x=terms(a), y=terms(b);
  return [...x].filter(w=>y.has(w)).length/new Set([...x,...y]).size;
}
export function analyse(id:number,table:ReportTable,mode:number){
  if([26,28,30].includes(id))return monthlyTest(id,table,mode);
  if(id===24)return alerts(table,mode);
  if(id===25)return memberships(table,mode);
  const [head,...data]=table;
  const rows=data.map(cells=>{
    const col=(k:string)=>cells[head!.indexOf(k)];
    const n=(k:string)=>Number(col(k));
    const s=(k:string)=>String(col(k)??"");
    const vector=(start:number)=>cells.slice(start).map(Number);
    const issuer=s("issuer"),year=s("end")||s("year");
    const key=year+(s("page")?" · p."+s("page"):"");
    return {s,n,vector,issuer,year,key};
  });
  const out:Result[]=[];
  const add=(r:typeof rows[number],score:number,detail:string,reference?:number,code?:string)=>{
    if(Number.isFinite(score))out.push({issuer:r.issuer,key:r.key,score,detail,reference,code});
  };
  const ranked=()=>out.sort((a,b)=>b.score-a.score);
  if(id===17||id===20){
    const cols=id===17?[["liquidity"],["operations","activity"],["interest","market","fx"]][mode]!
      :["flood","drought","disaster","climate","emissions","carbon","energy","transition"].slice(mode===1?4:0,mode===0?4:8);
    const avg=sum(rows.map(r=>r.n("length")))/rows.length;
    const df=cols.map(k=>rows.filter(r=>r.n(k)>0).length);
    for(const r of rows){
      const len=r.n("length");
      const score=sum(cols.map((k,j)=>{
        const f=r.n(k);
        return id===17?f*Math.log((rows.length+1)/(df[j]!+1))/Math.sqrt(len)
          :Math.log((rows.length+1)/(df[j]!+.5))*2.2*f/(f+1.2*(.25+.75*len/avg));
      }));
      if(score>0)add(r,score,cols.map(k=>r.n(k)).join(" / ")+" · L="+len);
    }
    return ranked();
  }
  if(id===19){
    let xx=0,xy=0;
    rows.slice(0,-1).forEach((r,i)=>{
      const next=rows[i+1]!,y=r.n("profit")/r.n("assets"),actual=next.n("profit")/next.n("assets");
      const z=100*sum(r.vector(6).slice(0,11))/r.n("length");
      if(i>=2)add(next,100*(y+z*xy/(xx+[.1,1,10][mode]!)),"z="+z.toFixed(2)+" · "+r.year,100*actual);
      xx+=z*z;xy+=z*(actual-y);
    });
    return out;
  }
  if(id===23){
    const q=rows.map((r,i)=>{
      const p=rows[i-1],first=r.n("days")<110;
      if(!first&&(!p||p.issuer!==r.issuer||Math.abs(close(r.year,p.year)-91)>13||
        Math.abs(r.n("days")-p.n("days")-close(r.year,p.year))>1))return null;
      return {row:r,c:r.n("ytdCfo")-(first?0:p!.n("ytdCfo")),profit:r.n("ytdProfit")-(first?0:p!.n("ytdProfit"))};
    });
    q.forEach((v,i)=>{
      if(!v||i<4)return;
      const w=q.slice(i-4,i+1);
      if(w.some((u,j)=>!u||u.row.issuer!==v.row.issuer||Math.abs(close(v.row.year,u.row.year)-91*(4-j))>15))return;
      const prev=w[3]!;
      if(prev.row.s("filed")>=v.row.s("filed"))return;
      add(v.row,w[0]!.c+mode*.25*(prev.profit-prev.c),prev.row.s("filed")+" · "+w[0]!.c,v.c);
    });
    return out;
  }
  for(const [i,r] of rows.entries()){
    const {n,s}=r;
    const prior=rows.slice(0,i).filter(p=>p.issuer===r.issuer);
    const p=prior.at(-1);
    if(id===18){
      const prev=prior.filter(t=>+t.year===+r.year-1);
      if(!prev.length)continue;
      const weights=r.vector(5).map((_,k)=>1+Math.log((prev.length+1)/(1+prev.filter(t=>t.vector(5)[k]!>0).length)));
      const tf=(t:typeof r)=>t.vector(5).map((x,k)=>x*weights[k]!);
      const a=tf(r);
      let best=-1,match="";
      for(const t of prev){
        if(!mode&&t.s("segment")!==s("segment"))continue;
        const b=tf(t),sim=sum(a.map((x,j)=>x*b[j]!))/(Math.hypot(...a)*Math.hypot(...b));
        if(sim>best){best=sim;match=t.year+" #"+t.s("segment");}
      }
      if(best>=0)add(r,best,"#"+s("segment")+" ↔ "+match);
    }
    if(id===21&&p&&recent(r.year,p.year)){
      const a=n("receivables")-p.n("receivables"),b=n("inventory")-p.n("inventory");
      add(r,200*[a,b,a+b][mode]!/(n("assets")+p.n("assets")),a.toFixed(2)+" / "+b.toFixed(2));
    }
    if(id===22){
      const [a,b]=mode===0?[n("cfo"),n("profit")]:[n(mode===1?"profit":"cfo"),n("assets")];
      if(!mode||b)add(r,mode?100*a/b:a-b,a+(mode?" / ":" − ")+b+" · "+s("accession"));
    }
    if(id===115){
      const cue=s("cue"),flag=cue.includes("ngoại trừ");
      if(flag||!mode)add(r,Number(flag),cue,undefined,flag?"qualified":cue.includes("trung thực và hợp lý")?"fair":"check");
    }
    if(id===116)for(const a of rows.slice(0,i)){
      const sim=mode&&s("alias")===a.s("alias")?1:overlap(s("legal"),a.s("legal"));
      add(r,sim,s("legal")+" ↔ "+a.s("legal")+" · "+a.key);
    }
    if(id===117&&s("section")==="emphasis"){
      const keys=["nợ ngắn hạn","vốn chủ sở hữu âm","khấu hao"];
      if(!mode||s("cues").includes(keys[mode-1]!))add(r,keys.filter(k=>s("cues").includes(k)).length,s("note")+" · "+s("cues"));
    }
    if(id===118){
      const total=n("liabilities")+n("equity");
      add(r,n("assets")/1000**mode-total,n("assets")+" / "+1000**mode+" − "+total);
    }
    if(id===119){
      const delta=n("comparative")-n("profit");
      add(r,delta,s("profit")+" → "+s("comparative")+" · "+s("nextAccession"),undefined,Math.abs(delta)>mode*.5?"check":"within");
    }
    if(id===120&&prior.length){
      const lags=prior.slice(-[1,3,5][mode]!).map(a=>close(a.s("filed"),a.year)).sort((a,b)=>a-b);
      add(r,(lags[Math.floor((lags.length-1)/2)]!+lags[Math.floor(lags.length/2)]!)/2,s("filed")+" · n="+lags.length,close(s("filed"),r.year));
    }
    if(id===121&&s("context")==="balance"){
      const parse=(key:string)=>Number(s(key).replaceAll(".","").replace(",","."));
      const a=parse("closing"),b=parse("opening");
      add(r,[a,b,a-b][mode]!,s("currency")+" · "+s("closing")+" / "+s("opening"));
    }
    if(id===122){
      const text=s("cues"),issue=/^\d{4}-\d{2}$/.test(s("context"));
      const value=mode?Number(text.includes("đảm bảo")):!issue?0:text.includes("không có")?-1:Number(text.includes("có tài sản đảm bảo"));
      add(r,value,s("context")+" · "+text,undefined,mode?value?"hit":"check":value<0?"unsecured":value?"secured":"check");
    }
    if(id===123&&r.year==="2024"){
      const axis=(t:typeof r)=>t.s("heading").includes("địa lý");
      const best=prior.filter(u=>u.year==="2023"&&(!mode||axis(r)===axis(u)))
        .map(u=>({u,score:overlap(s("heading"),u.s("heading"))})).sort((a,b)=>b.score-a.score)[0];
      add(r,best?.score??0,s("heading")+" ↔ "+(best?.u.key??"∅"),undefined,best?"pair":"check");
    }
    if(id===124){
      const role=s("cue").includes("không hưởng")?1:s("cue").includes("đăng ký")?2:3;
      const date=(t:typeof r)=>day(t.s("date").split("/").reverse().join("-"));
      const start=rows.find(t=>t.issuer===r.issuer&&t.s("event")===s("event"))!;
      if(!mode||mode===role)add(r,date(r)-date(start),s("date")+" · "+s("cue"),undefined,["","ex","record","pay"][role]);
    }
    if(id===125&&p&&r.year===p.year){
      const a=r.vector(6).slice(0,8*(mode+1)),b=p.vector(6);
      add(r,a.filter((v,j)=>v===b[j]).length/a.length,p.s("shaPrefix")+" ↔ "+s("shaPrefix"));
    }
    if(id===126&&n("number")){
      const score=[n("promise")+n("target")+n("byYear"),n("outstanding"),n("package")+n("limit")][mode]!;
      if(score)add(r,score,"# "+s("number")+" · L="+s("length"));
    }
  }
  return [21,116,125,126].includes(id)?ranked():out;
}
