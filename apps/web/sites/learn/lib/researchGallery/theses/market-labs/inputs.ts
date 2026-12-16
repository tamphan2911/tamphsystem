import { observationsFor, reportCsv } from "../report-labs/data";
import { marketPrograms, prepare, sklearnIds } from "./programs";
import { financeStudies } from "../finance-studies";
import { marketStudies } from "./studies";
import finance1 from "../finance-studies/bank-performance/fits.json";
import finance2 from "../finance-studies/corporate-decisions/fits.json";
import finance3 from "../finance-studies/equity-portfolios/fits.json";
import finance4 from "../finance-studies/market-structure/fits.json";
import finance5 from "../finance-studies/international-finance/fits.json";
import { vietnamFits } from "../vietnam-studies/programs";
import regional from "../regional-studies/fits.json";
import capital from "./fits.json";
import series from "../series-labs/fits.json";
import country from "../country-labs/fits.json";
import bankManagement from "../bank-management-labs/fits.json";
import investment from "../investment-labs/fits.json";
import firm from "../firm-labs/fits.json";
import digital from "../digital-labs/fits.json";

const fits={...vietnamFits,...regional,...capital,...finance5,...finance4,...finance3,...finance2,...finance1,...investment,...bankManagement,...series,...country,...digital,...firm};

export function marketInputs(id:number,l:0|1) {
  const study=marketStudies[id],program=marketPrograms[id];
  if(!study||!program)return null;
  const initial=fits[String(id) as keyof typeof fits].map(mode=>mode.map((row):[string,number,number,number]=>{
    const [label,value,reference,extra]=row;
    if(typeof label!=="string"||typeof value!=="number"||typeof reference!=="number"||typeof extra!=="number")
      throw new Error("Invalid saved fit for topic "+id);
    return [label,value,reference,extra];
  }));
  const data=JSON.stringify(reportCsv(id));
  return {id,l,initial,code:["import io","stream = io.StringIO("+data+")",prepare,...program].join("\n"),
    sklearn:sklearnIds.includes(id), count:observationsFor(id).length-1,
    sampleNote:id in vietnamFits||id in regional||id in financeStudies||id in investment||id in bankManagement||id in series||id in country||id in firm?study.dataNote?.[l]:undefined, columns:study.columns[l],modes:study.modes[l],chart:study.chart,interpret:study.interpret[l]};
}
