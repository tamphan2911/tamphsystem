import assert from "node:assert/strict";
import test from "node:test";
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
    if(!["finance-banking","fintech"].includes(field))continue;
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
    if(field!=="finance-banking"&&field!=="fintech")continue;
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
