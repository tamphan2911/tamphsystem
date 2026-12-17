import { researchFields, type ResearchField } from "../fields";
import { frames } from "./frames";
import { publications } from "./publications";
import { sections } from "./sections";

export const directionsRoot = "/use-cases/directions";
export const directions = sections.flatMap(({ideas,...section}) =>
  ideas.map(idea=>({
    ...idea, section, population:frames[idea.frame],
    papers:idea.references.map(id=>publications[id]!),
    href:"/use-cases/"+section.field+"/directions/"+idea.slug,
  }))
);

export type ResearchDirection = typeof directions[number];

const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d")
  .replace(/[^a-z0-9]+/g," ").trim();

export function selectDirections({field,section,access,query=""}:{
  field?:ResearchField; section?:string; access?:string; query?:string;
}={}){
  const words=normalize(query).split(" ").filter(Boolean);
  return directions.filter(d=>{
    if((field&&field!==d.section.field)||(section&&section!==d.section.slug)||(access&&access!==d.population.access))return false;
    if(!words.length)return true;
    const text=normalize([...researchFields[d.section.field].title,...d.section.label,...d.question,...d.records,...d.contribution,
      ...d.papers.flatMap(p=>[p.title,p.journal,p.year,p.doi])].join(" "));
    return words.every(w=>text.includes(w));
  });
}

export function directionListHref(field?:ResearchField,query="",section="",access=""){
  const search=new URLSearchParams();
  if(field)search.set("field",field);
  if(section)search.set("section",section);
  if(query)search.set("q",query);
  if(access)search.set("access",access);
  return directionsRoot+(search.size?"?"+search:"");
}
