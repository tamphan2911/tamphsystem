import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { thesisCatalogs } from "./researchGallery/theses";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { marketInputs } from "./researchGallery/theses/market-labs/inputs";
import { marketPrograms } from "./researchGallery/theses/market-labs/programs";
import { observationsFor } from "./researchGallery/theses/report-labs/data";
import { reports } from "./researchGallery/theses/report-labs/studies";
import { reportNotebook } from "./researchGallery/theses/report-labs/notebook";

test("Each new market study uses the same estimator in the browser and both notebooks",()=>{
  const topics=thesisCatalogs.fintech.filter(g=>["markets","digital-assets","listed-firms","market-series","country-finance"].includes(g.slug)).flatMap(g=>g.topics).filter(t=>(t.id>=127&&t.id<=200&&t.id!==189)||(t.id>=51&&t.id<=100&&t.id!==69&&t.id!==75)||(t.id>=32&&t.id<=36)||t.id===29);
  assert.equal(topics.length,127);
  assert.equal(new Set(topics.map(t=>t.paper[2])).size,127);
  for(const t of topics){
    const source=primaryStudies[t.id]!;
    assert.equal(source.license,"by");
    assert(source.analysis?.every(p=>p.length>150));
    assert(katex.renderToString(reports[t.id]!.equation).includes("katex"));
    for(const l of [0,1] as const){
      const app=marketInputs(t.id,l)!;
      assert.equal(app.initial.length,app.modes.length);
      assert.equal(app.columns.length,4);
      assert(app.initial.every(rows=>rows.length&&rows.every(r=>r[0]&&r.slice(1).every(Number.isFinite))));
      assert(app.interpret.length>100);
      const notebook=reportNotebook(t,l).cells.map(cell=>(cell as {source:string}).source).join("\n");
      assert(notebook.includes(t.slug+".csv"));
      for(const step of marketPrograms[t.id]!){
        assert(app.code.includes(step));
        assert(notebook.includes(step));
      }
    }
  }
});

test("Country finance uses historical windows, correct units and observed country coverage",()=>{
  const topics = thesisCatalogs.fintech.find(g=>g.slug==="country-finance")!.topics.filter(t=>t.id!==189);
  assert.equal(topics.length,30);
  for(const t of topics){
    const [header,...rows]=observationsFor(t.id);
    assert(rows.every(row=>row.length===header!.length&&row.every(v=>v!==null&&v!=="")));
    for(const l of [0,1] as const){
      const lab=marketInputs(t.id,l)!;
      assert(lab.sampleNote);
      assert.equal(lab.initial.length,3);
      assert(lab.initial.some(a=>JSON.stringify(a)!==JSON.stringify(lab.initial[0])));
    }
  }
  assert(observationsFor(90).slice(1).every(row=>Number(row[1])<=2017));
  assert.equal(marketInputs(95,0)!.initial[0]!.length,17);
  assert(observationsFor(190).some(r=>Number(r[2])<0));
  assert.equal(observationsFor(199).slice(1).filter(r=>r[1]!==0).length,21);
  for(const id of [88,196])for(const group of marketInputs(id,0)!.initial)
    assert(group.every(r=>r[1]>=0&&r[1]<=1));
  const [, ,gdpA,debtA,gdpB,debtB]=observationsFor(194).find(r=>r[0]==="Austria"&&r[1]===2024)!;
  const austria=marketInputs(194,0)!.initial[2]!.find(r=>r[0]==="Austria")!;
  assert.equal(austria[2],100);
  assert(Math.abs(austria[3]-100*(Number(debtB)/Number(gdpB)-Number(debtA)/Number(gdpA)))<.000001);
});

test("Market series preserve publication order, gross dividend identity and event clocks",()=>{
  assert(observationsFor(177).slice(1).every(([vn,us])=>String(us)<String(vn)));
  for(const [i,row] of observationsFor(173).slice(1).entries()){
    const [,total,price]=marketInputs(173,0)!.initial[0]![i]!;
    assert(Math.abs(total-price-100*Number(row[4])/Number(row[2]))<.000002);
  }
  assert.deepEqual(observationsFor(184).filter(r=>r[2]===1).map(r=>r[1]),["2025-04-10","2025-11-19"]);
  for(const rows of marketInputs(74,0)!.initial)
    assert(rows.every(row=>row.slice(1).every(x=>Number(x)>=0&&Number(x)<=100)));
  assert(marketInputs(80,1)!.initial[0]!.every(r=>r[0].slice(0,7)>="2024-10"));
});

test("Listed-firm models retain exposure units and event boundaries",()=>{
  for (const rows of marketInputs(51,0)!.initial)
    assert(rows.every(r=>r[3]>=0&&r[3]<=100));
  for (const rows of marketInputs(68,0)!.initial)
    assert(rows.every(r=>[-1,0,1].includes(r[1])&&[-1,0,1].includes(r[2])&&r[3]<=100));
  const hedges=marketInputs(151,0)!.initial[0]!;
  assert.equal(hedges.find(r=>r[0]==="2023 USD")![1],0);
  assert.equal(hedges[3]![1],hedges[3]![2]);
  for(const r of observationsFor(155).slice(1))
    assert(String(r[3])<String(r[2])&&Number(r[5])>0);
  for(const rows of marketInputs(157,0)!.initial)
    assert(rows.every((r,i)=>r[1]>=r[2]&&r[1]<=r[3]&&(!i||r[1]>=rows[i-1]![1])));
  for(const rows of marketInputs(168,0)!.initial)
    assert(rows.every(r=>r[1]>=0&&r[1]<=2));
});

test("Capital extracts retain units, time order and unique bond-week observations",()=>{
  assert(observationsFor(127).slice(1).every(r=>String(r[5])<String(r[0])));
  assert.equal(observationsFor(129).find(row=>row[0]==="TCBL12625")![2],3);
  const pairs=observationsFor(137).slice(1).map(r=>r.slice(0,2).join());
  assert.equal(pairs.length,new Set(pairs).size);
});

test("Estimated survival, allocation and break probabilities respect their denominators",()=>{
  for(const rows of marketInputs(130,0)!.initial){
    assert.equal(rows[0]![1],100);
    rows.forEach((r,i)=>assert(!i||r[1]<=rows[i-1]![1]));
  }
  for(const rows of marketInputs(136,0)!.initial)
    assert(Math.abs(rows.reduce((s,r)=>s+r[1],rows[0]![2])-100)<.0001);
  for(const rows of marketInputs(138,0)!.initial)
    assert.equal(rows.reduce((s,r)=>s+r[3],0),100);
  assert.deepEqual(marketInputs(29,0)!.initial[0]![0],["VESAF / VMEEF",.517094,24.2,1]);
});

test("Digital asset studies preserve censoring and distinguish observed from inferred gaps",()=>{
  for(const mode of marketInputs(32,0)!.initial)
    mode.forEach((r,i)=>assert(!i||r[3]<=mode[i-1]![3]));
  for(const mode of marketInputs(143,0)!.initial){
    assert.equal(mode[0]![3],28);
    assert.equal(mode.at(-1)![3],25);
  }
  const [stamp,coinbase]=marketInputs(148,0)!.initial;
  assert(stamp!.some(r=>r[2]===100));
  assert(coinbase!.every(r=>r[2]===0));
  assert(observationsFor(144).slice(1).every(row=>![0,6].includes(new Date(String(row[0])+"Z").getUTCDay())));
});
