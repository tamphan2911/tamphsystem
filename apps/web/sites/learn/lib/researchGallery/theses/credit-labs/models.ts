import { ridge } from "../deposit-model";
import { panelSpec, pooled, source, splitYear } from "./data";

export type Result={key:string; n:number; observed:number; baseline:number; estimate:number; detail:number; group:string};
type Fields = Record<string,number>;
const pct=(a:number,b:number)=>b>0?100*a/b:NaN;
const dataset=source(8);
const banks=dataset.data.map(r=>({
  bank:String(r[0]), year:Number(r[1]), group:String(r[2]),
  v:Object.fromEntries(dataset.columns.slice(3).map((c,i)=>[c,r[i+3]??NaN])) as Fields,
}));
const index=new Map(banks.map(r=>[r.bank+r.year,r.v]));
function metrics(bank:string,year:number):Fields{
  const v=index.get(bank+year);
  if(!v||!(v.assets!>0&&v.deposits!<=v.assets!&&v.loans!>0&&v.loans!<=v.assets!))return {};
  const old=index.get(bank+(year-1));
  const before=old && old.assets!>0 && old.loans!>0 && old.loans!<=old.assets! && old.deposits!<=old.assets! ? old : undefined;
  const prev=(name:string)=>before?.[name]??NaN;
  const llpShare=pct(v.llp!,v.loans!),nplShare=pct(v.npl!,v.loans!);
  return {...v,llpShare,nplShare,capital:pct(v.equity!,v.assets!),funding:pct(v.deposits!,v.assets!),
    cost:pct(v.expense!,v.deposits!),liquidShare:pct(v.liquid!,v.assets!),mix:pct(v.noninterest!,v.income!),
    loanGrowth:pct(v.loans!,prev("loans"))-100, marginChange:v.nim!-prev("nim"),
    reserveChange:llpShare-pct(prev("llp"),prev("loans")), badChange:nplShare-pct(prev("npl"),prev("loans")),
    roaMove:Math.abs(v.roa!-prev("roa")),feeChange:pct(v.noninterest!-prev("noninterest"),prev("assets"))};
}
const years=banks.map(r=>({...r,m:metrics(r.bank,r.year),next:metrics(r.bank,r.year+1)}));

function forecast(id:number,penalty:number,year:number,exclude:boolean):Result[]{
  const spec=panelSpec[id]!;
  const panel=years.flatMap(r=>{
    const x=[spec.target,...spec.predictors].map(k=>r.m[k]!);
    const actual=r.next[spec.target]!;
    if(![...x,actual].every(Number.isFinite))return [];
    return [{...r,x,actual}];
  });
  return panel.filter(t=>t.year>=year-1).flatMap(t=>{
    const train=panel.filter(r=>r.year<t.year&&(!exclude||t.bank!==r.bank));
    if(train.length<40)return [];
    const estimate=ridge(train,t,t.x.length,penalty).prediction;
    return [{key:t.bank+" "+(t.year+1),n:train.length,observed:t.actual,baseline:t.x[0]!,estimate,detail:t.m[spec.focus]!,group:t.group}];
  });
}

function binomial(id:number,strength:number,counts?:number[][]):Result[]{
  const rows=counts??source(id).data as number[][];
  const cut=splitYear[id]!;
  const train=rows.filter(r=>r[0]!<cut),test=rows.filter(r=>r[0]!>=cut);
  if(!train.length)return [];
  const count=(rs:number[][],i:number)=>rs.reduce((s,v)=>s+v[v.length-i]!,0);
  const prior=count(train,1)/count(train,2);
  const rate=(rs:number[][])=>(count(rs,1)+strength*prior)/(count(rs,2)+strength);
  return test.map(r=>{
    const base=train.filter(t=>id===4 ? true : id===5 ? t[2]===r[2]&&t[3]===r[3] : id===6 ? t[2]===r[2] : t[1]===r[1]);
    const full=base.filter(t=>id===4?t[2]===r[2]:id===5?t[1]===r[1]:id===6?t[1]===r[1]&&t[3]===r[3]:t[2]===r[2]);
    return {key:r.slice(0,-2).join(" / "),n:r.at(-2)!,observed:pct(r.at(-1)!,r.at(-2)!),baseline:100*rate(base),estimate:100*rate(full),detail:count(full,2),group:String(id===6?r[0]:r[1])};
  });
}

function exits(id:number,counts:number[][]):Result[]{
  let survivor=1,cif=0,naive=1;
  return counts.map(r=>{
    const [m,n,d,p]=r as [number,number,number,number,number];
    const hazard=(id===2?d:p)/n;
    cif+=survivor*hazard;
    survivor*=1-(d+p)/n;
    naive*=1-hazard;
    return {key:String(m),n,observed:100*hazard,baseline:100*(1-naive),estimate:100*cif,detail:100*survivor,group:""};
  });
}

function concentration(id:number,remove:boolean):Result[]{
  return source(id).data.flatMap(raw=>{
    const [cert,ci,con,re,ag,total,roa,ncl,next]=raw as number[];
    const buckets=[ci!,con!,ag!,total!-ci!-con!-ag!-re!,...(remove?[]:[re!])];
    const scale=buckets.reduce((s,v)=>s+v,0);
    if(!scale||(id===114&&next==null))return [];
    const hhi=buckets.reduce((s,v)=>s+(v/scale)**2,0);
    const all=(buckets.slice(0,4).reduce((s,v)=>s+v*v,0)+re!**2)/total!**2;
    return [{key:String(cert),n:scale,baseline:all,estimate:hhi,observed:id===104?roa!:next!-ncl!,detail:1/hhi,group:hhi>=.5?"high":"low"}];
  });
}

function frontier(year:number,omit:boolean):Result[]{
  const sample=years.filter(r=>r.year===year&&r.m.opex!>0&&r.m.npl!>=0&&r.m.loans!>r.m.npl!);
  const gross=(r:typeof sample[number])=>r.m.loans!/r.m.opex!;
  const net=(r:typeof sample[number])=>(r.m.loans!-r.m.npl!)/r.m.opex!;
  const excluded=omit?[...sample].sort((a,b)=>net(b)-net(a))[0]:undefined;
  const peers=sample.filter(r=>r!==excluded);
  const a=Math.max(...peers.map(gross)),b=Math.max(...peers.map(net));
  return peers.map(r=>({key:r.bank,n:peers.length,observed:net(r),baseline:pct(gross(r),a),estimate:pct(net(r),b),detail:r.m.opex!,group:r.group}));
}
function transition(year:number,cut:number,growing:boolean):Result[]{
  const band=(x:number)=>x<cut?0:x<cut+3?1:2;
  const sample=years.filter(r=>r.year>=year-1&&Number.isFinite(r.m.capital)&&Number.isFinite(r.next.capital)
    &&(!growing||r.next.assets!>r.m.assets!));
  return [0,1,2].flatMap(start=>{
    const cohort=sample.filter(r=>band(r.m.capital!)===start);
    return cohort.length?[{key:String(start),n:cohort.length,observed:pct(cohort.filter(r=>band(r.next.capital!)===1).length,cohort.length),
      baseline:pct(cohort.filter(r=>band(r.next.capital!)===0).length,cohort.length),
      estimate:pct(cohort.filter(r=>band(r.next.capital!)===2).length,cohort.length),detail:cut,group:""}]:[];
  });
}

export function analyze(id:number,parameter:number,year:number,option:boolean,counts?:number[][]):Result[]{
  if(pooled(id))return binomial(id,parameter,counts);
  switch(id){
    case 2:case 3:return exits(id,counts??[]);
    case 104:case 114:return concentration(id,option);
    case 106:return frontier(year,option);
    case 108:return transition(year,parameter,option);
    default:return forecast(id,parameter,year,option);
  }
}

export function loss(rows:Result[],model:"baseline"|"estimate",binary:boolean){
  const n=rows.reduce((s,r)=>s+(binary?r.n:1),0);
  if(!n)return null;
  return rows.reduce((s,r)=>{
    const p=r[model]/100,q=r.observed/100;
    return s+(binary?r.n*(q*(1-p)**2+(1-q)*p**2):Math.abs(r.observed-r[model]));
  },0)/n;
}
