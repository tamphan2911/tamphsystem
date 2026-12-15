import type { ReportTable } from "./data";
import type { Result } from "./engine";

function split(table:ReportTable){
  const panel=new Map<string,ReportTable>();
  for(const row of table.slice(1)){
    const key=String(row[0]);
    if(!panel.has(key))panel.set(key,[]);
    panel.get(key)!.push(row);
  }
  return panel;
}
export function alerts(table:ReportTable,mode:number){
  const out:Result[]=[];
  for(const [issuer,rows] of split(table)){
    for(let i=12;i<rows.length-1;i++){
      const t=rows[i]!,next=rows[i+1]!;
      if(Date.parse(String(next[1]))-Date.parse(String(t[1]))!==7*86400000)continue;
      const sample=rows.slice(i-12,i).map(r=>Number(r[3])).sort((a,b)=>a-b);
      const k=(sample.length-1)*(mode+1)/10,j=Math.floor(k);
      const threshold=sample[j]!+(sample[j+1]!-sample[j]!)*(k-j);
      const score=Number(Number(t[3])<threshold),reference=Number(Number(next[3])<threshold);
      out.push({issuer,key:String(next[1]),detail:String(t[3])+" → "+next[3]+" · q="+threshold.toFixed(2),
        score,reference,code:score?reference?"tp":"fp":reference?"fn":"tn"});
    }
  }
  return out;
}

export function coMovement(table:ReportTable,mode:number){
  const panel=split(table),symbols=[...panel.keys()];
  const centered=[...panel.values()].map(rows=>{
    const x=(mode===2?rows:rows.slice(mode*25,mode*25+25)).map(row=>Number(row[4]));
    const mean=x.reduce((a,b)=>a+b)/x.length;
    const norm=Math.hypot(...x.map(a=>a-mean));
    return x.map(a=>(a-mean)/norm);
  });
  const matrix=centered.map((x,i)=>centered.map((y,j)=>i===j?1:.9*x.reduce((a,b,k)=>a+b*y[k]!,0)));
  const groups=symbols.map((_,i)=>[i]);
  while(groups.length>4){
    let best=Infinity,left=0,right=1;
    for(const [i,a] of groups.entries())for(let j=i+1;j<groups.length;j++){
      const b=groups[j]!;
      let distance=0;
      for(const u of a)for(const v of b)distance+=Math.sqrt(2*(1-matrix[u]![v]!));
      distance/=a.length*b.length;
      if(distance<best){best=distance;left=i;right=j;}
    }
    groups[left]!.push(...groups.splice(right,1)[0]!);
  }
  return {symbols,matrix,groups};
}
export function memberships(table:ReportTable,mode:number):Result[]{
  const {groups,symbols}=coMovement(table,mode);
  return symbols.map((issuer,i)=>{
    const group=groups.findIndex(g=>g.includes(i));
    return {issuer,key:"C"+(group+1),detail:groups[group]!.map(j=>symbols[j]).join(" · "),score:group+1};
  });
}
