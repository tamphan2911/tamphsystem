import type {Topic} from "./model";

const paths={
  sample:["statistics",/sampl|distribution|descriptive|variation|variance/i],
  regression:["econometrics",/multiple regression|regression model|coefficient|residual|least squares/i],
  panel:["econometrics-2",/panel|fixed effect|difference.in.difference/i],
  code:["financial-software-python",/pandas|dataframe|time series|return|series/i],
  test:["machine-learning",/validat|out.of.sample|train|leakage|test set/i],
  mining:["data-mining",/cluster|distance|classification|association rules| text/i],
  accounting:["principles-of-accounting",/balance sheet|income statement|cash flow|receivable/i],
  firm:["corporate-finance",/leverage|capital structure|working capital|financing/i],
  investment:["financial-investment",/portfolio|risk|variance|return/i],
  bond:["securities-analysis",/bond|yield|duration/i],
  stock:["vietnam-securities-markets",/trad|order|exchange|liquidity/i],
  macro:["macroeconomics-2",/monetary|inflation|exchange rate|balance of payments|trade/i],
  design:["research-methods-finance-banking",/hypoth|question|research design|literature/i],
  chart:["data-visualization",/time series|scatter|distribution|uncertainty/i],
  commerce:["ecommerce-analytics-and-experimentation",/experiment|cohort|conversion|retention|metric/i],
} as const;
export type Skill=keyof typeof paths;
export function skills(group:string,t:Topic):Skill[]{
  const core:Record<string,Skill>={
    credit:"regression",reporting:"accounting",markets:"stock","digital-assets":"investment","listed-firms":"firm",
    "market-series":"investment","country-finance":"macro","bank-management":"accounting","bank-performance":"panel",
    "investment-financing":"firm","corporate-decisions":"firm","equity-portfolios":"investment",
    "market-structure":"stock","international-finance":"macro","business-apps":"commerce",payments:"commerce",
    "vietnam-business":"regression","economic-development":"macro","labor-trade":"macro",ecommerce:"commerce",
    "climate-markets":"investment",
    "corporate-evidence":"accounting",
    "banking-evidence":"panel",
    "business-environment":"firm","economic-transformation":"macro",
  };
  const domain=/bond|yield curve|auction/i.test(t.title[0])?"bond":core[group]??"design";
  const method:Skill=/cluster|distance|extract|text|classif|segment|topic model/i.test(t.method)?"mining":
    /forecast|predict|tree|boost|forest|neural|LSTM|alert/i.test(t.method+" "+t.title[0])?"test":
    /panel|fixed effect/i.test(t.method)?"panel":/regress|slope|model/i.test(t.method)?"regression":"chart";
  return [...new Set<Skill>(["sample",domain,method,"code","design"])];
}
export const courseFor=(skill:Skill)=>paths[skill][0];
export const matchesLesson=(skill:Skill,title:string)=>paths[skill][1].test(title);
export function lessonSkills(course:string,title:string){
  return (Object.keys(paths) as Skill[]).filter(s=>courseFor(s)===course&&matchesLesson(s,title));
}
