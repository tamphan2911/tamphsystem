import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { isPublicLearnPath } from "./publicRoutes";
import { filterTheses, getThesis, thesisCatalogs, topicHref } from "./researchGallery/theses";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { marketInputs } from "./researchGallery/theses/market-labs/inputs";
import { marketPrograms } from "./researchGallery/theses/market-labs/programs";
import { marketStudies } from "./researchGallery/theses/market-labs/studies";
import { reportCsv } from "./researchGallery/theses/report-labs/data";
import { reportNotebook } from "./researchGallery/theses/report-labs/notebook";

const field = "finance-banking";
const fit = (id:number)=>marketInputs(id,0)!.initial;

test("Finance research labs stay in their field and match the bilingual notebook estimators",()=>{
  const reviewed = filterTheses(field,"Q1").flatMap(g=>g.topics);
  assert.equal(reviewed.length,4);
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
