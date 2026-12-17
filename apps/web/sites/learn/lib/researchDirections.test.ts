import assert from "node:assert/strict";
import test from "node:test";
import {isPublicLearnPath} from "./publicRoutes";
import {fieldIds} from "./researchGallery/fields";
import {directions,directionListHref,selectDirections} from "./researchGallery/directions";
import {sections} from "./researchGallery/directions/sections";
import {publications} from "./researchGallery/directions/publications";

test("Publication index accounts for every Summary record and the author-only paper once",()=>{
  const headers=new Set([44,70,114,165,197,239,289,303,335,347,360,366,383,411]);
  const expected=Array.from({length:370},(_,i)=>44+i).filter(n=>!headers.has(n));
  const papers=Object.values(publications);
  assert.equal(papers.length,240);
  assert.deepEqual(papers.flatMap(p=>p.rows).sort((a,b)=>a-b),expected);
  assert.deepEqual(papers.filter(p=>!p.rows.length).map(p=>p.doi),["10.21511/ppm.24(2).2026.47"]);
  const dois=papers.flatMap(p=>p.doi?[p.doi.toLowerCase()]:[]);
  assert.equal(new Set(dois).size,dois.length);
  assert(dois.every(d=>/^10\.\d{4,9}\/\S+$/.test(d)));
  assert.equal(publications[349]?.doi,"10.1080/23311975.2023.2182621");
  assert.notEqual(publications[77]?.doi,publications[349]?.doi);
  assert.deepEqual(publications[132]?.rows,[132,400]);
});

test("Every direction has a unique path, source reading and EN/VI design",()=>{
  assert.equal(directions.length,55);
  assert.equal(sections.length,16);
  assert.equal(new Set(directions.map(d=>d.href)).size,directions.length);
  assert.deepEqual(directions.flatMap(d=>d.references).sort((a,b)=>a-b),Object.keys(publications).map(Number));
  for(const d of directions){
    assert(d.papers.length&&d.papers.every(p=>p.title&&p.year));
    assert(isPublicLearnPath(d.href));
    assert(!isPublicLearnPath(d.href+"/lab"));
    for(const part of [d.question,d.records,d.contribution,d.design,d.population.scope]){
      assert(part[0]&&part[1]);
      assert.notEqual(part[0],part[1]);
    }
    assert(selectDirections({section:d.section.slug,field:d.section.field,access:d.population.access}).includes(d));
  }
  for(const field of fieldIds)assert(selectDirections({field}).length);
  assert(!isPublicLearnPath("/use-cases/unknown/directions/prices"));
});

test("Directions are searchable by unaccented Vietnamese, paper titles and corrected DOI",()=>{
  assert.deepEqual(selectDirections({query:"khan hiem nuoc"}).map(d=>d.slug),["water"]);
  assert.deepEqual(selectDirections({query:"10.32508/stdjelm.v5i3.770"}).map(d=>d.slug),["cash"]);
  assert.deepEqual(selectDirections({query:"furan acids"}).map(d=>d.slug),["spices"]);
  assert.equal(selectDirections({field:"business",section:"risk"}).length,0);
  assert.equal(directionListHref("fintech","lãi & phí"),"/use-cases/directions?field=fintech&q=l%C3%A3i+%26+ph%C3%AD");
});
