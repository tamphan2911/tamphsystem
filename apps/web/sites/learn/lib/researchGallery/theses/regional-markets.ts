import wdi from "./asean-wdi.json";
import variance from "./spot-rv.json";
import { ridge } from "./deposit-model";

const mean = (x: number[]) => x.reduce((s, v) => s + v, 0) / x.length;
const median = (x: number[]) => {
  const sorted = [...x].sort((a,b) => a-b);
  return (sorted[Math.floor(x.length/2)]! + sorted[Math.floor((x.length-1)/2)]!) / 2;
};

// World Bank WDI, vintage 2026-11-11, CC BY 4.0. ISO3, year, FS.AST.PRVT.GD.ZS, NY.GDP.MKTP.KD.ZG.
// Values rounded to four places. A change is undefined if either endpoint is missing.
const records = wdi as [string,number,number|null,number|null][];
export const countries = [...new Set(records.map(r=>r[0]))];
export const changes = records.map(([iso, year, credit, growth],i) => {
  const prev = records[i-1];
  const valid = prev && prev[0]===iso && prev[1]===year-1;
  const dx = valid && credit!=null && prev[2]!=null ? credit-prev[2] : null;
  const dy = valid && growth!=null && prev[3]!=null ? growth-prev[3] : null;
  return {iso,year,credit,growth,dx,dy,gap:dx!=null && dy!=null ? dx-dy : null};
});
export function peerGap(iso:string, year:number) {
  const row = changes.find(r=>r.iso===iso && r.year===year)!;
  const peers = changes.filter(r=>r.iso!==iso && r.year===year && r.gap!=null).map(r=>r.gap!);
  const center = peers.length>=4 ? median(peers) : null;
  const scale = center===null ? null : 1.4826*median(peers.map(v=>Math.abs(v-center)));
  return {...row,n:peers.length,center,score:row.gap!=null && center!=null && scale ? (row.gap-center)/scale : null};
}

// Derived statistics only. Binance spot monthly 5m files, Jan-Jun 2025, UTC.
// One row per day: date and sum over all 288 bars of (100 ln(close/open))^2 by pair.
export const assets = ["BTC","ETH","SOL"] as const;
export const daily = (variance as [string,number,number,number][]).map(([day,...rv])=>({day,rv}));
export function harForecasts(asset:number, window:number, series=daily) {
  const examples = series.slice(22).map(({day,rv},i)=>{
    const history=series.slice(i,i+22);
    const recent = (n:number) => mean(history.slice(-n).map(r=>r.rv[asset]!));
    const external=mean(history[21]!.rv.filter((_,j)=>j!==asset));
    return {day,actual:rv[asset]!,x:[recent(1),recent(5),recent(22),external]};
  });
  // All windows are evaluated from the same date to make comparisons paired.
  return examples.slice(90).map((test,i)=>{
    const train=examples.slice(i+90-window,i+90);
    const forecast=(k:number)=>Math.max(1e-6,ridge(train,test,k,1).prediction);
    return {...test,prior:test.x[0]!,har:forecast(3),cross:forecast(4)};
  });
}
export function volLoss(tests:ReturnType<typeof harForecasts>,model:"prior"|"har"|"cross") {
  const losses=tests.map(t=>t.actual/t[model]);
  return {mae:mean(tests.map(t=>Math.abs(t.actual-t[model]))),qlike:mean(losses.map(v=>v-Math.log(v)-1))};
}
