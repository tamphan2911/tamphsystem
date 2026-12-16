import assert from "node:assert/strict";
import test from "node:test";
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
