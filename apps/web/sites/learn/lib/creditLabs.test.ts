import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import { thesisCatalogs } from "./researchGallery/theses";
import { analyze, loss } from "./researchGallery/theses/credit-labs/models";
import { csv, panelSpec, parseCounts, pooled, restricted, source } from "./researchGallery/theses/credit-labs/data";
import { design } from "./researchGallery/theses/credit-labs/design";
import { creditStudies } from "./researchGallery/theses/credit-labs/studies";
import { notebook } from "./researchGallery/theses/credit-labs/notebook";
import { primaryStudies } from "./researchGallery/theses/primary-studies";

const topics=thesisCatalogs.fintech.find(g=>g.slug==="credit")!.topics.filter(t=>t.id!==7);
test("Each additional credit study links a separate paper, model, EN/VI notebook and matching source schema",()=>{
  assert.equal(topics.length,21);
  assert.equal(new Set(topics.map(t=>t.paper[2])).size,21);
  for (const topic of topics){
    const {id}=topic;
    assert(creditStudies[id] && primaryStudies[id]);
    katex.renderToString(design(id).formula,{throwOnError:true});
    const en=notebook(topic,0),vi=notebook(topic,1);
    assert.notEqual(JSON.stringify(en.cells),JSON.stringify(vi.cells));
    for (const book of [en,vi]){
      assert(book.cells.length>=8);
      assert(JSON.stringify(book).includes(topic.slug+".csv"));
    }
    assert.equal(csv(id).trim().split("\n").length,1+source(id).data.length);
    if(restricted(id)){
      assert.equal(source(id).data.length,0);
      continue;
    }
    const rows=analyze(id,pooled(id)?50:id===108?8:10,id===106?2021:2015,false);
    assert(rows.length>0);
    assert(rows.every(r=>[r.estimate,r.baseline,r.observed,r.detail].every(Number.isFinite)),topic.slug);
    if(panelSpec[id])assert(rows.every(r=>r.n>=40));
  }
});

test("Count files reject duplicate keys, unsafe text, missing months and changing cohort totals",()=>{
  const a=csv(2)+"1,20,2,3,1\n2,14,1,2,0";
  assert(!parseCounts(2,a.replace("2,14","2,13")));
  assert(!parseCounts(3,a.replace("2,14","3,14")));
  assert(!parseCounts(113,csv(113)+"0,0,1,10,1\n0,0,1,10,1\n1,0,1,14,6"));
  assert(!parseCounts(113,csv(113)+"0,1,1,9,2\n1,1,1,60,8"));
  assert(!parseCounts(113,csv(113)+"0,hello,1,50,2\n1,1,1,60,8"));
  const d=parseCounts(2,a)!;
  const x=analyze(2,0,0,false,d),y=analyze(3,0,0,false,d);
  for(const [i,r] of x.entries()){
    assert(Math.abs(r.estimate+y[i]!.estimate+r.detail-100)<1e-8);
    assert(r.estimate<=r.baseline+1e-8);
  }
});

test("Independent Python benchmarks for credit cohorts and bank panels",()=>{
  assert.equal(loss(analyze(1,50,0,false),"estimate",true)?.toFixed(4),"0.1417");
  assert.equal(loss(analyze(103,10,2015,false),"estimate",false)?.toFixed(4),"0.2526");
  for(const r of analyze(108,8,2015,false))assert(Math.abs(r.observed+r.estimate+r.baseline-100)<1e-8);
  assert.equal(analyze(104,0,0,false).length,434);
  assert.equal(analyze(114,0,0,false).length,418);
  assert.equal(Math.max(...analyze(106,0,2021,false).map(r=>r.estimate)),100);
});
