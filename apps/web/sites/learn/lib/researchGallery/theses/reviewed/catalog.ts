import type { Group,Topic } from "../model";
import { thesisCatalogs } from "../index";
import { primaryStudies } from "../primary-studies";
import { reviews } from "./index";

function study(id:number,slug:string,region:string):Topic{
  const s=reviews[id]!, primary=primaryStudies[id]!;
  return {id,slug,region,title:s.title,question:s.question,method:s.method[0],sample:s.dataNote,
    design:s.procedure,product:s.product,paper:primary.paper,evidence:primary.analysis,
    sources:s.sources.map(([name,href])=>({name,href,access:"download"})),
    novelty:{level:"potential",rationale:s.novelty}};
}

const productivity:Group={
  slug:"bank-efficiency",label:["Bank productivity and efficiency","Năng suất và hiệu quả ngân hàng"],
  topics:[study(299,"frontiers","VN"),study(300,"mergers","VN + Global"),study(301,"disruptions","VN + Global")],
};

const risk:Group={
  slug:"risk",label:["Capital, credit and stability","Vốn, tín dụng và ổn định ngân hàng"],
  topics:[study(302,"liquidity","VN + Global"),study(303,"buffers","VN + Global"),study(304,"cycles","VN + Global"),
    study(305,"discipline","VN + Global"),study(306,"microfinance","VN + Global")],
};

// Keep the historical idea archive independent of the replication library.
export const catalogWithStudies={
  ...thesisCatalogs,
  "finance-banking":[...thesisCatalogs["finance-banking"],productivity,risk],
};
