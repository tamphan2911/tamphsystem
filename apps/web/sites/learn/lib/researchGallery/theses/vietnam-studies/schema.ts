import type {Group,Paper,Topic} from "../model";
import type {MarketStudy} from "../market-labs/studies";
import type {LocalText} from "../../fields";

export type VietnamStudy=MarketStudy & {
  id:number; slug:string; question:LocalText; method:string; analysis:LocalText; paper:Paper;
  background:Paper; dataNote:LocalText; objective:LocalText; protocol:LocalText;
  report:LocalText; product:LocalText; comparison:LocalText;
};

export function defineGroup(slug:string,label:LocalText,records:VietnamStudy[]):Group{
  const topics=records.map((s):Topic=>({
    id:s.id,slug:s.slug,region:s.id===298?"VN + Global":"VN",title:s.title,question:s.question,
    sample:s.objective,paper:s.background,evidence:s.analysis,method:s.method,design:s.report,
    sources:s.sources.map(([name,href])=>({name,href,access:href.includes("dataverse.harvard")?"download":"assemble"})),
    product:s.product,novelty:{level:"extension",rationale:s.comparison},
  }));
  return {slug,label,topics};
}
