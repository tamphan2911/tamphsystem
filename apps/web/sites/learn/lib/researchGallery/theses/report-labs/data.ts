import risk from "../reviewed/302.json";
import efficiency from "../reviewed/299.json";
import mergers from "../reviewed/300.json";
import income from "../reviewed/301.json";
import flows from "../reviewed/94.json";
import networks from "../reviewed/282.json";
import employment from "../reviewed/285.json";
import { financeStudies } from "../finance-studies";
import bankPerformance from "../finance-studies/bank-performance/samples.json";
import { vietnamTables } from "../vietnam-studies/tables";
import regional from "../regional-studies/samples.json";
import series from "../series-labs/samples.json";
import country from "../country-labs/samples.json";
import bankManagement from "../bank-management-labs/samples.json";
import investment from "../investment-labs/samples.json";
import firm from "../firm-labs/samples.json";
import additional from "../firm-labs/additional.json";
import digital from "../digital-labs/samples.json";
import samples from "../market-labs/samples.json";
import monthly from "./monthly.json";
import weekly from "./weekly.json";
import observations from "./observations.json";
export type ReportTable = (string|number|null)[][];
export function observationsFor(id:number):ReportTable {
  if(id===302||id===303||id===304)return risk;
  if(id===299)return efficiency;
  if(id===300)return mergers;
  if(id===301)return income;
  if(id===94)return flows;
  if(id===282)return networks;
  if(id===285)return employment;
  const sourceId=financeStudies[id]?.sourceId;
  if(sourceId!==undefined) return observationsFor(sourceId);
  if(id in bankPerformance)return (bankPerformance as Record<number,ReportTable>)[id]!;
  if(vietnamTables[id])return vietnamTables[id];
  if(id in regional)return (regional as Record<number,ReportTable>)[id]!;
  if(id in series)return (series as Record<number,ReportTable>)[id]!;
  if(id in country)return (country as Record<number,ReportTable>)[id]!;
  if(id in bankManagement)return (bankManagement as Record<number,ReportTable>)[id]!;
  if(id in investment)return (investment as Record<number,ReportTable>)[id]!;
  if(id in firm)return (firm as Record<number,ReportTable>)[id]!;
  if(id in additional)return (additional as Record<number,ReportTable>)[id]!;
  if(id in digital)return (digital as Record<number,ReportTable>)[id]!;
  if(id in samples)return (samples as Record<number,ReportTable>)[id]!;
  if(id===26||id===28||id===30)return monthly[id];
  if(id===24||id===25)return [["issuer","week","sessions","valueIndex","returnPercent"],...weekly];
  const table=(observations as Record<number,ReportTable>)[id];
  if(!table)throw new RangeError("Unknown filing exercise");
  return table;
}
export function reportCsv(id:number) {
  return observationsFor(id).map(row=>row.map(value=>{
    const s=String(value??"");
    return /[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
  }).join(",")).join("\r\n")+"\r\n";
}
