import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { thesisCatalogs } from "./researchGallery/theses";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { reports } from "./researchGallery/theses/report-labs/studies";
import { observationsFor, reportCsv } from "./researchGallery/theses/report-labs/data";
import { analyse } from "./researchGallery/theses/report-labs/engine";
import { coMovement } from "./researchGallery/theses/report-labs/weekly";
import { reportNotebook } from "./researchGallery/theses/report-labs/notebook";

const run=(id:number,mode=0)=>analyse(id,observationsFor(id),mode);
test("Each reporting benchmark has a paper, citation-ready data, math and runnable specifications",()=>{
  const topics=thesisCatalogs.fintech.find(g=>g.slug==="reporting")!.topics.filter(t=>t.id!==16);
  assert.equal(topics.length,19);
  assert.equal(new Set(topics.map(t=>t.paper[2])).size,topics.length);
  for(const topic of topics){
    const id=topic.id, exercise=reports[id]!,source=primaryStudies[id]!;
    assert(source.analysis?.every(s=>s.length>150));
    assert.equal(source.license,"by");
    assert.equal(topic.paper[2],source.paper[2]);
    assert(katex.renderToString(exercise.equation).includes("math"));
    const data=observationsFor(id);
    assert(data.every(row=>row.length===data[0]!.length));
    assert.equal(reportCsv(id).trim().split("\r\n").length,data.length);
    assert.equal(exercise.modes[0].length,exercise.modes[1].length);
    for(const lang of [0,1] as const){
      const note=JSON.stringify(reportNotebook(topic,lang));
      assert(note.includes(topic.slug+".csv")&&note.includes(exercise.title[lang]));
    }
    exercise.modes[0].forEach((_,mode)=>{
      const rows=run(id,mode);
      assert(rows.length && rows.every(r=>Number.isFinite(r.score)),String(id));
    });
  }
});
test("Lag, seasonal and tone benchmarks never use future outcomes in their estimates",()=>{
  assert.equal(run(120)[0]!.score,34);
  assert.equal(run(120)[0]!.reference,37);
  assert.equal(run(23)[0]!.score,8363);
  assert.equal(run(23)[0]!.reference,14488);
  const changed=structuredClone(observationsFor(19));
  changed[4]![4]=0;
  assert.equal(analyse(19,changed,0)[0]!.score,run(19)[0]!.score);
  assert.notEqual(analyse(19,changed,0)[0]!.reference,run(19)[0]!.reference);
});
test("Financial records respect scale, locale, missing dates, context and negation",()=>{
  assert.equal(run(119).filter(r=>r.code==="check").length,1);
  assert.equal(run(119,1).filter(r=>r.code==="check").length,0);
  assert.deepEqual(run(121).map(r=>r.score),[336561.71,101.8,107.64]);
  assert.deepEqual(run(122).map(r=>r.score),[-1,-1,0,0,0]);
  assert.deepEqual(run(124).filter(r=>r.issuer==="SSI").map(r=>r.score),[0,1,25]);
  assert(!run(124,2).some(r=>r.issuer==="CTG"));
  assert(run(125,2).every(r=>r.score>=0&&r.score<=1));
  assert.equal(run(115,1).length,2);
});
test("Monthly forecasts and regime thresholds use complete calendars without future observations",()=>{
  for(const [id,count] of [[26,323],[28,252],[30,191]] as const){
    const data=structuredClone(observationsFor(id));
    const rows=run(id);
    assert.equal(rows.length,count);
    const dates=data.slice(1).map(row=>Date.parse(String(row[0])));
    assert(dates.every((d,i)=>!i||(d-dates[i-1]!)/86400000<36));
    for(const mode of [0,1,2])assert(run(id,mode).every(r=>Number.isFinite(r.reference)));
  }
  const data=structuredClone(observationsFor(30));
  data[62]![1]=20000;
  assert.equal(analyse(30,data,0)[0]!.score,run(30)[0]!.score);
  assert.notEqual(analyse(30,data,0)[0]!.reference,run(30)[0]!.reference);
  assert.equal(run(26)[0]!.score,4.606102);
});
test("Market alerts use only previous data and clusters include every symbol exactly once",()=>{
  const weekly=observationsFor(24);
  assert.equal(weekly.length,1001);
  const updated=structuredClone(weekly);
  updated[14]![3]=1;
  const a=analyse(24,weekly,0)[0]!,b=analyse(24,updated,0)[0]!;
  assert.equal(a.score,b.score);
  assert.notEqual(a.reference,b.reference);
  for(const m of [0,1,2]){
    const {symbols,matrix,groups}=coMovement(weekly,m);
    assert.equal(symbols.length,20);
    assert.equal(groups.length,4);
    assert.equal(groups.flat().length,20);
    assert.equal(new Set(groups.flat()).size,20);
    assert(matrix.every((row,i)=>row[i]===1&&row.every((v,j)=>Math.abs(v)<=1&&matrix[j]![i]===v)));
  }
});
