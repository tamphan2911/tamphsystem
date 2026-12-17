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

const strategy:Group={
  slug:"competition",label:["Bank strategy and competition","Chiến lược và cạnh tranh ngân hàng"],
  topics:[study(307,"geography","VN + Global"),study(308,"fee-income","VN + Global"),
    study(309,"market-power","VN + Global"),study(310,"human-capital","VN + Global")],
};

const corporate:Group={
  slug:"corporate",label:["Corporate funding and liquidity","Tài trợ doanh nghiệp và thanh khoản"],
  topics:[study(311,"maturity","VN"),study(312,"supplier-credit","VN"),
    study(313,"receivables","VN"),study(314,"cash","VN")],
};

const markets:Group={
  slug:"asset-pricing",label:["Markets and sustainable investment","Thị trường và đầu tư bền vững"],
  topics:[study(315,"crashes","VN"),study(316,"contagion","VN + Global"),
    study(317,"esg-frontier","VN"),study(318,"climate-loans","VN")],
};

const digitalAccess:Group={
  slug:"digital-banks",label:["Digital banking and competition","Ngân hàng số và cạnh tranh"],
  topics:[study(319,"technology","VN"),study(320,"partnerships","VN"),study(321,"platform-credit","US"),study(322,"inclusion","Brazil")],
};

const g323:Group={
  slug:"early-warning",label:["Financial prediction and model risk","Dự báo tài chính và rủi ro mô hình"],
  topics:[study(323,"failure","US"),study(324,"trading","VN"),study(325,"text-risk","Global"),study(326,"msme","US")],
};

// Keep the historical idea archive independent of the replication library.
export const catalogWithStudies={
  ...thesisCatalogs,
  fintech:[...thesisCatalogs.fintech,digitalAccess,g323],
  "finance-banking":[...thesisCatalogs["finance-banking"],productivity,risk,strategy,corporate,markets],
};
