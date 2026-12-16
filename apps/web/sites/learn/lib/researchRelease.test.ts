import assert from "node:assert/strict";
import test from "node:test";
import {parseDraft} from "./researchGallery/theses/draft";
import {fitsPlan,planning} from "./researchGallery/theses/planning";
import {isPublicLearnPath} from "./publicRoutes";
import {pilot,readingSet} from "./researchGallery/theses/researchDesign";
import {lenses} from "./researchGallery/theses/lenses";
import {getLibrary,profile,catalogEntries,dataTable} from "./researchGallery/theses/library";

test("A content version covers exact observations and missingness, not topic names",()=>{
  assert.notEqual(profile([["a"],[1]]).fingerprint,profile([["a"],[2]]).fingerprint);
  assert.equal(profile([["a"],[0],[null],[""]]).missing,2);
  const {assets,byTopic}=getLibrary();
  assert.equal(byTopic.get(265),byTopic.get(266));
  assert.equal(assets.get(byTopic.get(225)!)!.info.rows,627);
  for(const {topic,field} of catalogEntries){
    if(!["finance-banking","fintech"].includes(field)&&topic.id<275)continue;
    const file=dataTable(topic);
    if(topic.id===31){assert.equal(file,undefined);continue;}
    const resource=assets.get(byTopic.get(topic.id)!);
    assert(resource&&file);
    assert.equal(resource.info.rows,file.length-1);
    assert.equal(!resource.info.rows,[2,3,113].includes(topic.id));
    assert(resource.uses.some(u=>u.topic.slug===topic.slug));
  }
});

test("Thesis lenses have unique scope, distinct studies and reproducible results",()=>{
  const ids=lenses.flatMap(s=>s.ids);
  assert.equal(ids.length,new Set(ids).size);
  for(const {topic,field} of catalogEntries){
    if(field!=="finance-banking"&&field!=="fintech"&&topic.id<275)continue;
    const review=readingSet(topic)!;
    assert.equal(new Set([topic.paper[2],...review.related.map(e=>e.topic.paper[2])]).size,3);
    for(const l of [0,1] as const){
      assert(review.lens.mechanism[l].length>80);
      const p=pilot(topic,l)!;
      assert.equal(!p.rows.length,[2,3,31,113].includes(topic.id));
      for(const row of p.rows){
        assert.equal(row.length,p.head.length);
        assert(row.every(x=>x!==undefined&&(typeof x!=="number"||Number.isFinite(x))));
      }
    }
  }
});

test("Public labs match the regional field, with a real pilot in each language",()=>{
  const additions=catalogEntries.filter(e=>e.topic.id>=275&&e.topic.id<=286);
  assert.equal(additions.length,12);
  for(const {field,topic} of additions){
    const lab=(f:string)=>"/use-cases/"+f+"/theses/"+topic.slug+"/lab";
    assert(isPublicLearnPath(lab(field)));
    assert(!isPublicLearnPath(lab(field==="business"?"economics":"business")));
    assert(!isPublicLearnPath("/api/learn/theses/"+topic.slug+"/data.csv"));
    assert.equal(planning(topic).ready,"pilot");
    const en=pilot(topic,0)!.rows,vi=pilot(topic,1)!.rows;
    assert.equal(en.length,3);
    assert.deepEqual(en.map(row=>row.slice(1)),vi.map(row=>row.slice(1)));
    assert(en.every(row=>row.slice(1).every(Number.isFinite)));
  }
});

test("Filter by the upper time estimate and distinguish templates from samples",()=>{
  for(const id of [2,3,31,113,275,286]){
    const t=catalogEntries.find(e=>e.topic.id===id)!.topic;
    const {ready,code,method,weeks}=planning(t);
    assert.equal(ready,id===31?"external":id<275?"permission":"pilot");
    const params=new URLSearchParams({ready,method:String(method),code:String(code),weeks:String(weeks+4)});
    assert(fitsPlan(t,params));
    params.set("weeks",String(weeks+3));
    assert(!fitsPlan(t,params));
    assert.equal(fitsPlan(t,new URLSearchParams("ready=pilot")),id>=275);
  }
});

test("Project drafts reject owner fields, unknown steps, invalid text and oversized notes",()=>{
  assert.deepEqual(parseDraft({question:"Câu hỏi",done:[2,2,0]}),{question:"Câu hỏi",done:[2,0]});
  for(const bad of [[],{userId:"x"},{done:[-1]},{done:[6]},{done:[1.5]},{notes:"x".repeat(12001)},{model:"x\0y"}]){
    assert.equal(parseDraft(bad),null);
  }
});
