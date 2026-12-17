import assert from "node:assert/strict";
import test from "node:test";
import {getThesis as publishedStudy,thesisCatalogs as published} from "./researchGallery/theses/published";
import {reviews} from "./researchGallery/theses/reviewed";
import {marketInputs} from "./researchGallery/theses/market-labs/inputs";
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

test("Only reviewed studies are reachable from the publication catalog",()=>{
  const topics=Object.values(published).flatMap(groups=>groups.flatMap(g=>g.topics));
  assert.deepEqual(topics.map(t=>t.id).sort((a,b)=>a-b),[94,282,285,287,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326]);
  for(const {topic,field} of catalogEntries){
    const entry=publishedStudy(topic.slug,field);
    const study=reviews[topic.id];
    if(!study){assert.equal(entry,undefined);continue;}
    assert.deepEqual(entry?.topic.title,study.title);
    assert.deepEqual(entry?.topic.novelty.rationale,study.novelty);
    for(const l of [0,1] as const){
      assert(study.example[l]&&study.contribution[l]&&study.extension[l]);
      const lab=marketInputs(topic.id,l)!;
      assert.equal(lab.initial.length,study.modes[l].length);
      assert(lab.initial.every(rows=>rows.length>0));
      assert(lab.initial[0]!.some(row=>lab.initial.every(mode=>mode.some(r=>r[0]===row[0]))));
    }
  }
});

test("Replication panels retain source keys, observed years and Vietnamese coverage",()=>{
  for(const groups of Object.values(published))for(const {topics} of groups)for(const topic of topics){
    const [, ...rows]=dataTable(topic)!;
    if(topic.id===323){
      assert.equal(rows.length,102839);
      assert.equal(new Set(rows.map(r=>r[0])).size,8342);
      for(const mode of marketInputs(323,0)!.initial)assert(mode.every(([,a,b,n])=>a<=n&&b<=n));
      continue;
    }
    if(topic.id===324){
      assert.equal(rows.length,20685);
      assert.equal(new Set(rows.map(r=>r[0])).size,707);
      assert.deepEqual(new Set(rows.map(r=>r[2])),new Set(["HNX","HOSE"]));
      assert.equal(rows.filter(r=>r[8]!=="NA").length,18236);
      const modes=marketInputs(324,0)!.initial;
      for(const mode of modes)assert.deepEqual(mode.map(r=>r[3]),modes[0]!.map(r=>r[3]));
      continue;
    }
    if(topic.id===325){
      assert.equal(rows.length,1320);
      assert.equal(rows.filter(r=>r[0]==="test").length,320);
      for(const mode of marketInputs(325,0)!.initial)assert.deepEqual(mode.map(r=>r[3]),[63,35,60,162]);
      continue;
    }
    if(topic.id===326){
      assert.equal(rows.length,16767);
      assert.equal(rows.reduce<number>((n,r)=>n+Number(r[5]),0),469301);
      assert.equal(rows.reduce<number>((n,r)=>n+Number(r[6]),0),8301);
      assert(rows.every(r=>Number(r[6])<=Number(r[5])));
      continue;
    }
    if(topic.id===320){
      assert.equal(rows.length,322);
      assert.equal(new Set(rows.map(r=>r[0])).size,27);
      assert.equal(rows.filter(r=>r[7]==="launch").length,4);
      assert.equal(rows.filter(r=>r[8]!=="NA").length,9);
      for(const mode of marketInputs(320,0)!.initial)assert.equal(mode.length,4);
      continue;
    }
    if(topic.id===321){
      assert.equal(rows.length,5182);
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      assert.equal(new Set(rows.map(r=>r[2])).size,10);
      assert(rows.every(r=>r[3]==="NA"?r[2]===2.06:Number(r[2])<Number(r[3])));
      assert.deepEqual(marketInputs(321,0)!.initial[0]!.map(r=>r[3]),[48,48,48,48,48,48,47,47,48,48,48,48]);
      continue;
    }
    if(topic.id===319){
      assert.equal(rows.length,140);
      assert.equal(new Set(rows.map(r=>r[0])).size,17);
      assert.equal(getLibrary().byTopic.get(319),getLibrary().byTopic.get(291));
      continue;
    }
    if(topic.id===322){
      assert.equal(rows.length,66824);
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      assert.equal(new Set(rows.map(r=>r[1])).size,12);
      assert(rows.every(r=>Number(r[3])<=Number(r[4])));
      for(const mode of marketInputs(322,0)!.initial)assert(mode.every(r=>Math.abs(r[1]+r[2]-r[3])<.000002));
      continue;
    }
    if(topic.id>=315&&topic.id<=318){
      const id=topic.id;
      assert.equal(rows.length,[4820,3109,5996,320][id-315]);
      assert.equal(new Set(rows.map(r=>r.slice(0,id===316?1:2).join(":"))).size,rows.length);
      if(id===315)assert(rows.every(r=>Number(r[3])>=26&&[0,1].includes(Number(r[6]))));
      if(id===316)assert(rows.some(r=>r[3]==="NA"&&r[2]!=="NA"));
      if(id===317)assert.equal(rows.filter(r=>r[3]==="NA").length,102);
      if(id===318){
        assert.equal(new Set(rows.map(r=>r[0])).size,23);
        assert(rows.every(r=>Number(r[6])>=Number(r[7])));
        assert(rows.every(r=>!["HDB","BVB","TNB"].includes(String(r[0]))));
      }
      for(const mode of marketInputs(id,0)!.initial){
        if(id===315||id===316)assert(mode.every(r=>Math.abs(r[1]-r[2]-r[3])<0.000002));
        if(id===317)assert(mode.every(r=>r[3]>=0&&r[3]<=100));
      }
      continue;
    }
    if(topic.id>=311&&topic.id<=314){
      assert.equal(rows.length,7978);
      assert.equal(getLibrary().byTopic.get(topic.id),getLibrary().byTopic.get(311));
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      assert.equal(rows.filter(r=>r[3]==="matched").length,7248);
      assert.equal(rows.filter(r=>r[3]==="missing").length,251);
      assert(rows.every(r=>r[3]==="matched"||r.slice(5).every(v=>v==="NA")));
      assert(rows.some(r=>r[0]==="ROS"&&r[1]===2022&&r[3]==="missing"));
      for(const venue of ["HOSE","HNX"]){
        assert.equal(new Set(rows.filter(r=>r[2]===venue).map(r=>r[1])).size,12);
      }
      for(const mode of marketInputs(topic.id,0)!.initial){
        assert(mode.some(r=>r[0]==="All 2022"));
        if(topic.id===313)assert(mode.every(r=>Math.abs(r[1]-r[2]-r[3])<0.000002));
      }
      continue;
    }
    if(topic.id>=307&&topic.id<=310){
      const geo=topic.id===307||topic.id===309;
      assert.equal(rows.length,geo?6070:7758);
      assert.equal(getLibrary().byTopic.get(topic.id),getLibrary().byTopic.get(geo?307:308));
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      const vn=rows.filter(r=>r.at(-1)==="VN");
      assert.equal(vn.length,geo?356:430);
      if(geo){
        assert(vn.every(r=>r.slice(6,10).every(x=>x==="NA")));
        assert(rows.filter(r=>r.at(-1)==="US").every(r=>Number(r[7])>0&&Number(r[7])<=1&&Number(r[8])<=1));
      }else assert(vn.every(r=>r[5]==="NA"));
      continue;
    }
    if(topic.id===305||topic.id===306){
      const deposits=topic.id===305;
      assert.equal(rows.length,deposits?8051:14786);
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      const vn=rows.filter(r=>deposits?r[9]==="VN":r[2]==="Vietnam");
      assert.equal(vn.length,deposits?434:161);
      if(deposits)assert(vn.every(r=>r[7]==="NA"&&r[8]==="NA"));
      else{
        assert(rows.every(r=>Number(r[6])>=0&&Number(r[6])<=1));
        assert(marketInputs(306,0)!.initial.every(m=>m.every(r=>r[1]<=r[2])));
      }
      continue;
    }
    if(topic.id>=302&&topic.id<=304){
      const vn=rows.filter(r=>r[13]==="VN");
      assert.equal(vn.length,419);
      assert.equal(new Set(vn.map(r=>r[0])).size,40);
      assert.equal(rows.length,8041);
      assert.equal(new Set(rows.map(r=>[r[0],r[1],r[13]].join(":"))).size,rows.length);
      assert(vn.every(r=>r[7]!==r[8]&&Number(r[7])>=0&&r.slice(9,13).every(x=>x==="NA")));
      assert.equal(getLibrary().byTopic.get(topic.id),getLibrary().byTopic.get(302));
      continue;
    }
    if(topic.id===299){
      assert.equal(rows.length,431);
      assert.equal(new Set(rows.map(r=>r[0])).size,41);
      assert.equal(new Set(rows.map(r=>r[1])).size,18);
      assert.equal(new Set(rows.map(r=>r.slice(0,2).join(":"))).size,rows.length);
      assert(rows.every(r=>Number(r[5])>1.5*Number(r[6])&&r[0]!=="HDB"));
      continue;
    }
    if(topic.id===300){
      const events=new Map<string,Set<string>>();
      for(const row of rows){
        const k=row.slice(0,4).join(":");
        const dates=events.get(k)??new Set<string>();
        dates.add(row[5]+":"+row[7]);
        assert(row[2]!==row[4]&&row[3]!==row[4]);
        events.set(k,dates);
      }
      assert.equal(events.size,843);
      assert.equal(rows.length,8430);
      assert(events.has("VN:2012:SHB:HBB"));
      assert([...events.values()].every(s=>s.size===10));
      continue;
    }
    if(topic.id===301){
      assert.equal(rows.filter(r=>r[8]==="US").length,3770);
      const vn=rows.filter(r=>r[8]==="VN");
      assert.equal(vn.length,610);
      assert(vn.every(r=>r[6]==="NA"&&r[7]==="NA"));
      assert.equal(new Set(rows.map(r=>[r[8],r[0],r[1]].join(":"))).size,rows.length);
      continue;
    }
    const country=topic.id<287;
    const units=new Map<string,Set<number>>();
    for(const row of rows){
      const key=country?String(row[0]):row.at(-1)+":"+row[0];
      const years=units.get(key)??new Set<number>();
      assert(!years.has(Number(row[1])),key);
      years.add(Number(row[1]));
      units.set(key,years);
      assert(row.slice(1,country?row.length:-1).every(x=>x!==null&&x!==""&&Number.isFinite(Number(x))));
    }
    if(country){
      assert(units.size>=140&&units.has("VNM"));
      assert(Array.from(units.values()).every(years=>years.size>=15));
    }else{
      assert.equal(rows.filter(r=>r.at(-1)==="HV").length,585);
      assert.equal(rows.filter(r=>r.at(-1)==="Q4").length,186);
      assert.equal(Array.from(units.keys()).filter(k=>k.startsWith("HV:")).length,43);
      assert.equal(Array.from(units.keys()).filter(k=>k.startsWith("Q4:")).length,27);
    }
  }
});
