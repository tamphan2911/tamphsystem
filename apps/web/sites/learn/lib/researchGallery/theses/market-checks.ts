import type { DemoResult } from "./demo-calculations";

const mean = (x:number[])=>x.reduce((s,v)=>s+v,0)/x.length;
const variance = (x:number[])=>{const m=mean(x);return mean(x.map(v=>(v-m)**2));};

export function hedgeTest(rows:DemoResult[],window:number) {
  const changes=rows.slice(1).map((r,i)=>({
    key:r.key, b:r.values[0]!-rows[i]!.values[0]!, w:r.values[1]!-rows[i]!.values[1]!,
  }));
  const stamp=(key:string)=>Number(key.slice(0,4))*12+Number(key.slice(5));
  if(rows.some((r,i)=>!/^\d{4}-(0[1-9]|1[0-2])$/.test(r.key) || (i>0 && stamp(r.key)!==stamp(rows[i-1]!.key)+1))) return null;
  const scores=changes.slice(window).flatMap((r,i)=>{
    const train=changes.slice(i,i+window);
    const w=train.map(t=>t.w), center=mean(w), v=variance(w);
    if(v<1e-10) return [];
    const beta=mean(train.map(t=>(t.w-center)*t.b))/v;
    return [{...r,beta,rolling:r.b-beta*r.w,unit:r.b-r.w}];
  });
  const base=variance(scores.map(s=>s.b));
  const reduction=(key:"unit"|"rolling")=>scores.length>=2 && base>1e-10 ? 100*(1-variance(scores.map(s=>s[key]))/base) : null;
  return {scores,unit:reduction("unit"),rolling:reduction("rolling")};
}

// A single release date is one fold, regardless of the number of auctions it contains.
export function auctionTest(rows:DemoResult[]) {
  const dated=rows.map(r=>({...r,date:r.key.slice(0,10),size:Math.log(r.values[0]!)}));
  if (dated.some(r=>!/^\d{4}-\d\d-\d\d:.+/.test(r.key) || !Number.isFinite(Date.parse(r.date)) ||
    new Date(r.date).toISOString().slice(0,10)!==r.date)) return null;
  const out=dated.flatMap(r=>{
    const train=dated.filter(t=>t.date<r.date);
    const n=train.length;
    const rate=train.filter(t=>t.flag).length/n;
    if(n<20 || rate===0 || rate===1 || new Set(train.map(t=>t.date)).size<5) return [];
    const size=train.map(t=>t.size), center=mean(size), scale=Math.sqrt(variance(size));
    if(scale<1e-8) return [];
    const z=(v:number)=>(v-center)/scale;
    const sigmoid=(v:number)=>1/(1+Math.exp(-v));
    // Newton steps on summed negative log likelihood plus slope² / 2. No intercept penalty.
    let a=Math.log(rate/(1-rate)), b=0;
    for(let i=0;i<20;i++){
      let ga=0,gb=b,aa=0,ab=0,bb=1;
      for(const t of train){
        const x=z(t.size),p=sigmoid(a+b*x),err=p-Number(t.flag),w=p*(1-p);
        ga+=err; gb+=err*x; aa+=w; ab+=w*x; bb+=w*x*x;
      }
      const det=aa*bb-ab*ab;
      if(det<1e-10) return [];
      const da=(ga*bb-gb*ab)/det,db=(gb*aa-ga*ab)/det;
      a-=da;b-=db;
      if(Math.max(Math.abs(da),Math.abs(db))<1e-8) break;
      if(i===19) return [];
    }
    return [{key:r.key, actual:Number(r.flag), prior:rate, estimate:sigmoid(a+b*z(r.size))}];
  });
  const brier=(key:"estimate"|"prior")=>out.length?mean(out.map(t=>(t.actual-t[key])**2)):null;
  return {out,model:brier("estimate"),prior:brier("prior")};
}

export function filingAudit(rows:DemoResult[],factor:number,tolerance:number) {
  return rows.map(row=>{
    const reference=row.values[0]!, candidate=row.values[1]!;
    const delta=candidate*factor-reference;
    const reason: "match" | "sign" | "unit" | "value" = Math.abs(delta)<=tolerance ? "match" :
      Math.sign(reference)*Math.sign(candidate)<0 ? "sign" :
      [1e-6,.001,1,1000,1e6].some(f=>Math.abs(candidate*f-reference)<=tolerance) ? "unit" : "value";
    return {key:row.key,delta,reason};
  });
}
