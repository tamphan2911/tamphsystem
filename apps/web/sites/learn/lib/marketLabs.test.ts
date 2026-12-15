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
  const topics=thesisCatalogs.fintech.filter(g=>["markets","digital-assets"].includes(g.slug)).flatMap(g=>g.topics).filter(t=>(t.id>=127&&t.id<=148)||(t.id>=32&&t.id<=36)||t.id===29);
  assert.equal(topics.length,28);
  assert.equal(new Set(topics.map(t=>t.paper[2])).size,28);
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
