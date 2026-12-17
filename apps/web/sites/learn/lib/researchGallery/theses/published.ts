import { fieldIds, type ResearchField } from "../fields";
import { filterTheses as search } from "./index";
import { catalogWithStudies as archive } from "./reviewed/catalog";
import type { Access, Group } from "./model";
import type { NoveltyLevel } from "./novelty";
import { publishedTopic } from "./reviewed";

export { paperHref, regions, thesisRootFor, topicHref } from "./index";
export const thesisCatalogs = Object.fromEntries<Group[]>(fieldIds.map(field=>[
  field,archive[field].map(group=>({...group,topics:group.topics.flatMap(publishedTopic)}))
    .filter(group=>group.topics.length)
])) as Record<ResearchField,Group[]>;
export const countTheses = (field:ResearchField) =>
  thesisCatalogs[field].reduce((count,group)=>count+group.topics.length,0);
export function getThesis(slug:string,field:ResearchField="fintech"){
  for(const group of thesisCatalogs[field]){
    const topic=group.topics.find(t=>t.slug===slug);
    if(topic)return {topic,group};
  }
}
export function filterTheses(field:ResearchField,query:string,group?:string,access?:Access,novelty?:NoveltyLevel){
  return search(field,query,group,access,novelty,thesisCatalogs);
}
