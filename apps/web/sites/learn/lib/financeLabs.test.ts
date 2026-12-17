import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import katex from "katex";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MarketLab } from "../components/MarketLab";
import { isPublicLearnPath } from "./publicRoutes";
import { filterTheses, getThesis, thesisCatalogs, topicHref } from "./researchGallery/theses";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { marketInputs } from "./researchGallery/theses/market-labs/inputs";
import { marketPrograms } from "./researchGallery/theses/market-labs/programs";
import { marketStudies } from "./researchGallery/theses/market-labs/studies";
import { bankPanel,bankSeries } from "./researchGallery/theses/concentration";
import { observationsFor,reportCsv } from "./researchGallery/theses/report-labs/data";
import { reportNotebook } from "./researchGallery/theses/report-labs/notebook";

const field = "finance-banking";
const fit = (id:number)=>marketInputs(id,0)!.initial;

test("Finance research labs stay in their field and match the bilingual notebook estimators",()=>{
  const reviewed = filterTheses(field,"Q1").flatMap(g=>g.topics);
  assert.equal(reviewed.length,70);
  const papers = new Set(thesisCatalogs.fintech.flatMap(g=>g.topics.map(t=>t.paper[2])));
  for(const t of reviewed){
    assert(!papers.has(t.paper[2]));
    papers.add(t.paper[2]);
    assert.equal(primaryStudies[t.id]?.license,"by");
    assert(!t.question[0].includes("proposed model"));
    assert.equal(getThesis(t.slug,field)?.topic,t);
    assert(!getThesis(t.slug));
    const path=topicHref(t,field);
    assert(isPublicLearnPath(path+"/lab"));
    assert(!isPublicLearnPath(path+"/lab/data.csv"));
    assert(!isPublicLearnPath(path.replace(field,"business")+"/lab"));
    assert(reportCsv(t.id).split("\r\n").length>5);
    for(const l of [0,1] as const){
      const study=marketStudies[t.id]!;
      const lab=marketInputs(t.id,l)!;
      assert(!JSON.stringify([study,t]).includes("undefined"));
      assert(katex.renderToString(study.equation).includes("katex"));
      assert.equal(lab.initial.length,3);
      assert.equal(new Set(lab.initial.map(r=>JSON.stringify(r))).size,3);
      assert(lab.initial.flat().every(r=>r[0]&&r.slice(1).every(Number.isFinite)));
      const cells=reportNotebook(t,l).cells.map(c=>(c as {source:string}).source).join("\n");
      assert(cells.includes(t.slug+".csv")&&cells.includes(study.procedure[l]));
      for(const step of marketPrograms[t.id]!){
        assert(lab.code.includes(step)&&cells.includes(step));
      }
    }
  }
});

function prepareRender(t:TestContext){
  // The root tsx runner uses the classic JSX transform outside Next.js.
  const previous=Object.getOwnPropertyDescriptor(globalThis,"React");
  Object.assign(globalThis,{React});
  t.after(()=>{
    if(previous) Object.defineProperty(globalThis,"React",previous);
    else Reflect.deleteProperty(globalThis,"React");
  });
}

test("Vietnam labs compare the same observation across modes and keep missing horizons explicit",t=>{
  prepareRender(t);
  for(let id=287;id<=298;id++){
    const modes=fit(id);
    for(const rows of modes)assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);
    for(const l of [0,1] as const){
      const app=marketInputs(id,l)!;
      const html=renderToStaticMarkup(React.createElement(MarketLab,app));
      assert(html.includes('data-sensitivity="'+id+'"'));
      assert(html.includes(l?"So sánh các chế độ":"Compare settings"));
      assert.equal(html.includes('data-evidence="'+id+'"'),id===291||id===294);
      if(app.evidence){
        assert.equal(app.evidence.length,app.count);
        assert(html.includes(l?"Đối chiếu báo cáo":"Report evidence"));
      }
    }
  }
  const app=marketInputs(289,0)!;
  const html=renderToStaticMarkup(React.createElement(MarketLab,{...app,initial:app.initial.map(rows=>rows.slice().reverse())}));
  assert.equal(html.split("No matching observation").length-1,2);
});

test("Bank validation keeps reporting panels apart and does not impute merger costs",()=>{
  for(const id of [287,289]){
    const rows=observationsFor(id).slice(1);
    assert.equal(new Set(rows.map(r=>[r.at(-1),r[0],r[1]].join("/"))).size,771);
    assert.equal(rows.filter(r=>r.at(-1)==="Q4").length,186);
    for(const mode of fit(id))assert(mode.some(r=>r[0].startsWith("Q4 ")));
  }
  const deals=observationsFor(290).slice(1);
  assert.equal(deals.find(r=>r[0]==="MSB"&&r[1]===2016)?.[3],81464+72948+675955);
  assert.equal(deals.find(r=>r[0]==="MSB"&&r[1]===2017)?.[3],130880+35179+640331);
  for(const mode of fit(290)){
    assert.equal(mode.filter(r=>r[0].startsWith("BIDV NPL")).length,4);
    assert(!mode.some(r=>r[0].startsWith("BIDV Cost")));
  }
});

test("Digital disclosures have unique bank-years and reproduce both expense ratios",()=>{
  const data=observationsFor(291).slice(1);
  assert.equal(data.length,140);
  assert.equal(new Set(data.map(r=>r[0]+":"+r[1])).size,data.length);
  assert.equal(new Set(data.map(r=>r[0])).size,17);
  assert.equal(data.filter(r=>r[3]===1).length,100);
  assert(data.every(r=>r[17]&&r[18]&&r[17]!==r[18]));
  const bank=marketInputs(291,0)!.evidence!;
  assert(bank.find(r=>r.bank==="TCB"&&r.year==="2024")?.sourceUrl?.endsWith("#page=150"));
  assert(!bank.find(r=>r.bank==="TCB"&&r.year==="2023")?.sourceUrl);
  assert.equal(data.filter(r=>r[10]!=="HV").length,20);
  for(const r of data){
    assert(Number(r[2])>0);
    assert(r.slice(3,8).every(v=>v===0||v===1));
    assert.equal(r[10],Number(r[1])<2022?"HV":"AR"+(Number(r[1])+1));
    assert(Math.abs(100*Number(r[13])/Number(r[14])-Number(r[8]))<1e-6);
    assert(Math.abs(100*Number(r[15])/Number(r[16])-Number(r[9]))<1e-6);
  }
  for(const rows of fit(291)){
    assert.equal(rows.length,17);
    assert(rows.every(r=>r[1]>=0&&r[2]>=0&&r[3]>=0&&r[3]<=100));
  }
  assert.equal(fit(291)[0]!.filter(r=>r[1]<r[2]).length,5);
});

test("Corporate panels separate exchange cohorts and refit the pooled sample",()=>{
  for(const id of [292,293,295]){
    const rows=observationsFor(id).slice(1);
    const firms=new Map<string,string>();
    for(const row of rows){
      const ticker=String(row[0]),exchange=String(row.at(-1));
      assert.equal(firms.get(ticker)??exchange,exchange);
      firms.set(ticker,exchange);
    }
    assert.equal(new Set(rows.map(r=>r[0]+":"+r[id===292?2:1])).size,rows.length);
    assert(new Set(firms.values()).size===2);
    for(const mode of fit(id))for(const group of ["All","HOSE","HNX"]){
      assert(mode.some(r=>r[0]===group+" 2024"));
    }
  }
});

test("Censored receivables never enter retention estimates",()=>{
  const data=observationsFor(294).slice(1);
  const eligible=data.filter(r=>Number(r[5])>0&&Number(r[6])>0);
  assert.equal(eligible.length,166);
  const notes=marketInputs(294,1)!.evidence!;
  for(const [issuer,archive,online] of [["PAN","111","110"],["DIG","90","89"]]){
    assert(notes.find(r=>r.issuer===issuer&&r.pdfPage===archive)?.sourceUrl?.endsWith("#page="+online));
  }
  assert.equal(data.length-eligible.length,38);
  assert.equal(new Set(data.map(r=>[r[0],r[1],r[2]].join(":"))).size,data.length);
  assert(data.every(r=>r[4]===Number(r[3]!==r[8])));
  const switches=eligible.filter(r=>r[4]===1);
  assert.equal(switches.length,35);
  assert.equal(new Set(switches.map(r=>r[0]+":"+r[2])).size,8);
  for(const [issuer,year,opening,closing] of [
    ["SAB",2017,405682889005,60734014976],["PAN",2024,9305966034,10699529914],
    ["DIG",2021,14371262363,9882818010],["PVT",2024,434827156344,545879688436],
  ]){
    const lines=data.filter(r=>r[0]===issuer&&r[2]===year);
    assert.equal(lines.reduce((s,r)=>s+(Number(r[5])||0),0),opening);
    assert.equal(lines.reduce((s,r)=>s+(Number(r[6])||0),0),closing);
  }
  const pvt=data.filter(r=>r[0]==="PVT"&&r[2]===2025);
  assert.equal(pvt.length,8);
  assert(pvt.every(r=>r[3]==="Deloitte"&&r[4]===0));
  assert.equal(pvt.reduce((s,r)=>s+Number(r[5]),0),545879688436);
  assert.equal(pvt.reduce((s,r)=>s+(Number(r[6])||0),0),629714642089);
  for(const [mode,rows] of fit(294).entries()){
    assert.equal(rows.length,eligible.length);
    for(const [label,p,base,hit] of rows){
      const r=eligible.find(x=>[x[0],x[1],x[2]].join(" ")===label)!;
      const peers=eligible.filter(x=>x[0]!==r[0]);
      const retained=(x:typeof r)=>Number(x[6])/Number(x[5])>=[.5,.9,1][mode]!;
      const rate=(a:typeof peers)=>100*(1+a.filter(retained).length)/(2+a.length);
      assert.equal(Number(retained(r)),hit);
      assert(Math.abs(rate(peers)-base)<1e-6);
      assert(Math.abs(rate(peers.filter(x=>x[4]===r[4]))-p)<1e-6);
    }
  }
});

test("Climate outcomes, portfolio contrasts and local projection horizons reconcile",()=>{
  const disclosures=observationsFor(296).slice(1);
  assert.equal(disclosures.length,4246);
  assert.equal(new Set(disclosures.map(r=>r[0]+":"+r[1])).size,4246);
  for(const [mode,rows] of fit(296).entries()){
    assert.equal(rows.length,10);
    for(const [label,,,rate] of rows){
      const [exchange,year]=label.split(" ");
      const cohort=disclosures.filter(r=>String(r[1])===year&&r[8]===exchange);
      const events=cohort.filter(r=>Number(r[6])>=[2.5,3,3.2][mode]!);
      assert(Math.abs(rate-100*events.length/cohort.length)<1e-6);
    }
  }
  const prices=observationsFor(297).slice(1);
  assert.equal(prices.length,13*8*105);
  assert.equal(new Set(prices.map(r=>r.slice(0,3).join("/"))).size,prices.length);
  assert.equal(new Set(prices.map(r=>r[6])).size,8);
  for(const rows of fit(297)){
    for(const group of ["EPC","GEN","THERM"]){
      const sector=rows.filter(r=>r[0].startsWith(group+" "));
      assert.equal(sector.length,8);
      for(const row of sector){
        const others=sector.filter(r=>r!==row);
        assert(Math.abs(row[3]-others.reduce((sum,r)=>sum+r[1],0)/7)<.000002);
      }
    }
  }
  const exposure=observationsFor(298).slice(1);
  assert.equal(exposure.filter(r=>Number(r[2])>=34).length,168);
  assert.equal(exposure.filter(r=>r[0]==="VNM").length,21);
  assert.equal(exposure.filter(r=>r[13]==="NA").length,3);
  for(const r of exposure){
    assert.equal(r[2],Math.max(...r.slice(13).filter(v=>v!=="NA").map(Number)));
  }
  for(const rows of fit(298)){
    for(const sample of ["Full","Three","One"]){
      assert.deepEqual(rows.filter(r=>r[0].startsWith(sample+" ")).map(r=>r[0].split(" ")[1]),["t-1","t","t+1","t+2","t+3"]);
    }
    assert(rows.every(r=>r[3]>=0));
  }
});

test("Seasonal borrowing offset and offer denominators reconcile with underlying amounts",()=>{
  const [cash,net,debt]=fit(205);
  assert.equal(cash!.length,6);
  for(const [i,r] of cash!.entries()){
    assert(Math.abs(r[1]-r[2]-r[3])<.000002);
    assert(Math.abs(r[3]-debt![i]![3]-net![i]![3])<.000002);
  }
  const deals=fit(206);
  const gmd=deals[0]!.find(r=>r[0].startsWith("GMD 2024 Cash"))!;
  assert(Math.abs(gmd[3]-100*3014.130484/13546.02517)<1e-6);
  assert(Math.abs(gmd[1]-100*(3964.31676-1471.6763)/13546.02517)<1e-6);
  for(const [i,rows] of deals.entries()){
    assert.equal(rows.length,15);
    for(const [label] of rows){
      const peers=label.split(" / ")[1]!.split("+");
      assert.equal(new Set(peers).size,i+1);
      assert(!peers.some(p=>["GMD","VSC","NKG"].includes(p)));
    }
  }
});

test("Bond tranches and dividend forecasts reproduce worked errors on matched samples",()=>{
  const bonds=fit(207)[0]!;
  assert.equal(bonds.length,23);
  assert.equal(bonds.filter(r=>r[0].endsWith(" RE S")).length,8);
  assert(!bonds.some(r=>r[0].endsWith(" RE U")));
  assert(Math.abs(bonds.reduce((s,r)=>s+Math.abs(r[1]-r[2]),0)/23-.69158)<.00001);
  const payments=fit(208);
  const obs=payments[0]!;
  assert.equal(obs.length,107);
  for(const rows of payments){
    assert.deepEqual(rows.map(([k,,b,y])=>[k,b,y]),obs.map(([k,,b,y])=>[k,b,y]));
    assert(rows.every(r=>r[1]>=0));
  }
  const mae=(j:1|2)=>obs.reduce((s,r)=>s+Math.abs(r[j]-r[3]),0)/obs.length;
  assert(Math.abs(mae(1)-2.11908)<.00001 && Math.abs(mae(2)-1.92013)<.00001);
});

test("Bank returns decompose exactly and concentration uses percentage shares",()=>{
  for(const [,roa,leverage,total] of fit(229).flat())assert(Math.abs(roa+leverage-total)<.000002);
  for(const [i,rows] of fit(225).entries())for(const [,x,y,n] of rows){
    const ceiling=i===2?100:10000;
    assert(x>0&&y>0&&x<=ceiling&&y<=ceiling&&n>=15);
  }
});

test("Bank observatory matches Python and separates coverage from concentration",()=>{
  const panel=bankPanel(observationsFor(225));
  const [deposit,assets,top]=fit(225);
  for(const [i,s] of bankSeries(panel,false).entries()){
    assert.equal(s.year.toString(),deposit![i]![0]);
    assert(Math.abs(s.loan.hhi-deposit![i]![1])<1e-6);
    assert(Math.abs(s.dep.hhi-deposit![i]![2])<1e-6);
    assert(Math.abs(s.assets.hhi-assets![i]![2])<1e-6);
    assert(Math.abs(s.loan.cr4-top![i]![1])<1e-6);
    assert(s.loan.cr3<=s.loan.cr4 && s.loan.cr4<=s.loan.cr5 && s.loan.gini>=0 && s.loan.gini<1);
  }
  const stable=bankSeries(panel,true);
  assert(stable.every(s=>s.banks.length===13));
  assert.equal(stable.find(s=>s.loan.hhi<s.dep.hhi)?.year,2020);
  assert.equal(bankSeries(panel,false).find(s=>s.loan.hhi<s.dep.hhi)?.year,2021);
});

test("Finance charts summarize the selected results and distinguish sums from differences",t=>{
  prepareRender(t);
  for(const l of [0,1] as const){
    for(let id=225;id<=274;id++){
      const app=marketInputs(id,l)!;
      const html=renderToStaticMarkup(React.createElement(MarketLab,app));
      assert(html.includes('data-diagnostics="'+id+'"'));
      assert(!/NaN|undefined|Infinity/.test(html));
      const caption=html.split("<figcaption")[1]!.split("</figcaption>")[0]!;
      const additive=id===229||id===273;
      if(app.chart==="line")assert.equal(html.match(/<polyline/g)?.length,additive?3:2);
      assert(caption.includes(additive?(l?"Tổng hai phần":"Sum of signed"):(l?"Chênh lệch":"Difference")));
      assert(caption.includes(app.modes[0]!));
    }
  }
});

test("Loss, portfolio and trading measures respect model bounds",()=>{
  for(const [,a,b,rate] of fit(244).flat()){
    assert(a>=0 && a<=1 && b>=0 && b<=1 && rate>=0 && rate<=100);
  }
  for(const [,risk,equal,weight] of fit(250).flat()){
    assert(risk>=0 && equal>=0 && weight>0 && weight<=100);
  }
  for(const [,first,,second] of fit(255).flat()){
    assert(second>=0 && first>=second && first+second<=100.000001);
  }
});

test("BIS concentration uses borrower-specific coverage and reserve contributions add up",()=>{
  const [hhi,largest,three]=fit(270);
  const vn=hhi!.find(r=>r[0]==="VN")!;
  assert(Math.abs(vn[1]-17.423637)<1e-6);
  for(const [i,r] of hhi!.entries()){
    assert.equal(r[0],largest![i]![0]);
    assert.equal(r[0],three![i]![0]);
    for(const col of [1,2,3] as const){
      assert(r[col]<=largest![i]![col] && largest![i]![col]<=three![i]![col] && three![i]![col]<=100.000001);
    }
  }
  for(const [,reserve,imports,change] of fit(273).flat()){
    assert(Math.abs(reserve+imports-change)<.000002);
  }
});

test("Combine insurance segments by country before taking the regional median",()=>{
  const [life,other,total]=fit(274);
  for(const [i,r] of total!.entries()){
    assert(Math.abs(r[1]-life![i]![1]-other![i]![1])<.000002);
  }
  assert(total!.some((r,i)=>Math.abs(r[2]-life![i]![2]-other![i]![2])>.01));
});

test("Funding bridge and within-bank slopes exhaust asset growth",()=>{
  const modes=fit(201);
  for(const [i,r] of modes[0]!.entries()){
    assert(Math.abs(modes.reduce((a,m)=>a+m[i]![1],0)-r[2])<.000002);
    assert(Math.abs(modes.reduce((a,m)=>a+m[i]![3],0)-1)<.000002);
  }
});

test("Deposit scope, tenor mismatch and ACB reserve perimeter remain explicit",()=>{
  const tcb=fit(202)[0]!.find(r=>r[0].startsWith("TCB /"))!;
  assert(Math.abs(tcb[1]-200*13775447/(454660779+533392350+50619678+72210834))<1e-6);
  const pairs=fit(203);
  assert.deepEqual(pairs.map(rows=>rows.length),[5,9,11]);
  assert(pairs.flat().every(([label])=>label.slice(0,3)===label.split(" / ")[1]!.slice(0,3)));
  const lpb=pairs[0]!.find(r=>r[0].startsWith("LPBL"))!;
  assert(Math.abs(100*(lpb[1]-lpb[2])-220)<1e-6&&lpb[3]===4);
  const acb=fit(204)[0]!.find(r=>r[0]==="ACB 2024")!;
  assert(Math.abs(acb[1]-100*6622080/8649634)<1e-6);
  assert(Math.abs(acb[2]-acb[1]-100*117476/8649634)<1e-6);
});
