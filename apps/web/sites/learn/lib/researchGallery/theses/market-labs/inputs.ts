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
import accessFits from "../reviewed/access-fits.json";
import strategyFits from "../reviewed/strategy-fits.json";
import corporateFits from "../reviewed/corporate-fits.json";
import assetFits from "../reviewed/asset-fits.json";
import accessTechFits from "../reviewed/accessTech-fits.json";
import linksFits from "../reviewed/links-fits.json";
import warningFits from "../reviewed/warning-fits.json";
import riskFits from "../reviewed/risk-fits.json";
import bankFits from "../reviewed/bank-fits.json";
import reviewed from "../reviewed/fits.json";
import regional from "../regional-studies/fits.json";
import capital from "./fits.json";
import series from "../series-labs/fits.json";
import country from "../country-labs/fits.json";
import bankManagement from "../bank-management-labs/fits.json";
import investment from "../investment-labs/fits.json";
import firm from "../firm-labs/fits.json";
import digital from "../digital-labs/fits.json";

const fits={...vietnamFits,...regional,...capital,...finance5,...finance4,...finance3,...finance2,...finance1,...investment,...bankManagement,...series,...country,...digital,...firm,...reviewed,...bankFits,...accessFits,...strategyFits,...corporateFits,...assetFits,...accessTechFits,...linksFits,...warningFits,...riskFits};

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
  const table=observationsFor(id);
  const evidence=id===291||id===319||id===294
    ? table.slice(1).map(row=>{
        const record=Object.fromEntries(table[0]!.map((key,j)=>[String(key),String(row[j])]));
        // Link only verified public editions: page offsets can differ from the archive.
        const source=study.sources.find(([name])=>name.startsWith(id===291||id===319
          ? record.bank+" · "+record.costSource?.slice(2)+" · PDF "
          : record.issuer+" · "+record.year+" · PDF "));
        if(source)record.sourceUrl=source[1];
        return record;
      })
    : undefined;
  return {id,l,initial,code:["import io","stream = io.StringIO("+data+")",prepare,...program].join("\n"),
    sklearn:sklearnIds.includes(id), count:table.length-1, evidence,
    sampleNote:id in warningFits||id in linksFits||id in accessTechFits||id in assetFits||id in corporateFits||id in strategyFits||id in accessFits||id in riskFits||id in bankFits||id in vietnamFits||id in regional||id in financeStudies||id in investment||id in bankManagement||id in series||id in country||id in firm?study.dataNote?.[l]:undefined, columns:study.columns[l],modes:study.modes[l],chart:study.chart,interpret:study.interpret[l]};
}
