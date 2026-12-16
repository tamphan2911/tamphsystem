import assert from "node:assert/strict";
import test from "node:test";
import { annualModels, bankRows, codes, commercial, performance, systemTest, trainingPanel, withinEffect } from "./researchGallery/theses/bank-system";
import { filterTheses, thesisCatalogs } from "./researchGallery/theses";
import { primaryStudies } from "./researchGallery/theses/primary-studies";
import { auctionTest, filingAudit, hedgeTest } from "./researchGallery/theses/market-checks";
import { daily, countries, changes, harForecasts, peerGap, volLoss } from "./researchGallery/theses/regional-markets";
import { panelStudies } from "./researchGallery/theses/deep-panels";
import { bridge, firmSample, peerTests, profiles } from "./researchGallery/theses/firm-peers";

const panel = trainingPanel(false);
test("Vietnam archive: coverage and bank + year effects agree with an independent dummy-variable regression", () => {
  assert.deepEqual([bankRows.length, commercial.length, codes.length, panel.length], [667,650,44,551]);
  assert.equal(new Set(panel.map(r => r.bank)).size, 43);
  assert.equal(withinEffect(panel)?.toFixed(8), "0.52037899");
  const trimmed = trainingPanel(true);
  assert.equal(trimmed.length, 549);
  assert.equal(withinEffect(trimmed)?.toFixed(8), "0.97761351");
  assert.equal(withinEffect(panel.slice(0,10)), null);
});

test("Annual backtest matches standardized Ridge(alpha=10) with pooled and excluded-bank training", () => {
  for (const exclude of [false,true]) {
    const scored = systemTest(panel, exclude, 2015);
    assert.equal(scored.length,238);
    assert.equal(performance(scored,"cost")?.banks,32);
    assert.deepEqual(annualModels.map(m => performance(scored,m)?.mae.toFixed(5)), exclude
      ? ["11.61936","10.67399","10.50321","10.57505"]
      : ["11.61936","10.29686","10.10536","10.21803"]);
  }
  const last = systemTest(panel,false,2022);
  const revised = systemTest(panel.map(r => r.target===2022 ? {...r,actual:0} : r),false,2022);
  assert.deepEqual(last.map(r=>r.predictions), revised.map(r=>r.predictions));
  assert.equal(performance([],"core"),null);
});

const sample = firmSample(panelStudies["listed-firm-roe-components"].demo.sample);
const points = profiles(sample)!.points;
test("DuPont attribution adds to the ROE gap and reverses with the comparison", () => {
  assert.equal(points.length,8);
  const from=points[7]!, to=points[3]!;
  assert.equal((to.roe-from.roe).toFixed(4),"15.6445");
  const changes=bridge(from,to), reverse=bridge(to,from);
  assert(Math.abs(changes.reduce((s,x)=>s+x,0)-(to.roe-from.roe))<1e-9);
  assert(changes.every((x,i)=>Math.abs(x+reverse[i]!)<1e-9));
  assert.equal(profiles(sample+"\nHPG_2021,1,2,3,4"),null);
  assert.equal(profiles(sample.replace("profit","cost")),null);
  assert.equal(profiles(sample.replace("HPG_2021","ABC_2021"))?.openings,3);
});

test("Peer training respects chronology and issuer holdout", () => {
  const tests=peerTests(points,2,true);
  assert.equal(tests.length,2);
  for (const t of tests) {
    assert.equal(t.year,2024);
    assert(t.nearest.every(n=>!n.key.startsWith(t.ticker+"_") && Number(n.key.slice(-4))<t.year));
  }
  assert.equal(peerTests(points,5,true).length,0);
  assert.equal(peerTests(points,1,false).length,4);
});

test("Only screened topics appear under Q1 and all expanded research questions are explicit",()=>{
  const reviewed=filterTheses("fintech","Q1").flatMap(g=>g.topics);
  assert.equal(reviewed.length,179);
  assert.equal(new Set(reviewed.map(t=>t.paper[2].toLowerCase())).size,reviewed.length);
  assert.deepEqual(reviewed.map(t=>t.id).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,...Array.from({length:150},(_,i)=>51+i)]);
  for(const topic of reviewed){
    const source=primaryStudies[topic.id]!;
    assert.equal(new URL(source.journal.rank).protocol,"https:");
    assert.equal(new URL(source.journal.access).protocol,"https:");
    assert.notEqual(source.paper[2],topic.backgroundPaper?.[2]);
  }
  for(const topic of thesisCatalogs.fintech.flatMap(g=>g.topics).filter(t=>t.id>100)){
    assert(topic.question.every(q=>q.endsWith("?") && !q.includes("proposed model") && !q.includes("mô hình đề xuất")));
  }
});

test("WDI scores leave Vietnam out of its own comparison and never replace absent observations",()=>{
  assert.equal(countries.length,11);
  assert.equal(changes.length,341);
  const v=peerGap("VNM",2020);
  assert.equal(v.n,9);
  assert.equal(v.score?.toFixed(3),"-0.574");
  assert.equal(peerGap("VNM",2023).score,null);
  assert.equal(peerGap("IDN",1995).score,null);
});

test("HAR windows share test dates and use only past asset observations",()=>{
  assert.equal(daily.length,181);
  const tests=harForecasts(0,60);
  assert.equal(tests.length,69);
  assert.equal(volLoss(tests,"har").qlike.toFixed(3),"0.212");
  assert.equal(volLoss(tests,"prior").mae.toFixed(3),"1.609");
  const update=daily.map<typeof daily[number]>((r,i)=>i===180?{...r,rv:[100,100,100]}:r);
  assert.deepEqual(tests.map(t=>t.cross),harForecasts(0,60,update).map(t=>t.cross));
  assert.deepEqual(harForecasts(1,30).map(t=>t.day),harForecasts(2,90).map(t=>t.day));
});

test("Auction model excludes same-day results, filing checks respect units and hedges require a complete calendar",()=>{
  const rounds=Array.from({length:24},(_,i)=>({
    key:"2025-01-0"+(1+Math.floor(i/4))+":"+i,values:[100+i,50],value:50,secondary:null,flag:i%2===0,
  }));
  const baseline=auctionTest(rounds)!.out;
  assert.equal(baseline.length,4);
  assert.deepEqual(baseline.map(t=>t.estimate),auctionTest(rounds.map((r,i)=>i>=20?{...r,flag:false}:r))!.out.map(t=>t.estimate));
  assert.equal(auctionTest(rounds.slice(0,3))!.model,null);
  const fields=[{...rounds[0]!,values:[1000,1]}];
  assert.equal(filingAudit(fields,1,0)[0]!.reason,"unit");
  assert.equal(filingAudit(fields,1000,0)[0]!.reason,"match");
  const prices=rounds.slice(0,9).map((r,i)=>({...r,key:"2025-0"+(i+1),values:[2*i*i+3,i*i]}));
  assert.equal(hedgeTest(prices,4)?.rolling,100);
  assert.equal(hedgeTest(prices.filter((_,i)=>i!==3),4),null);
});
