import type { ReportTable } from "./report-labs/data";

export const balanceNames = {
  loan:["Loans","Dư nợ"], dep:["Deposits","Tiền gửi"], assets:["Assets","Tài sản"],
} as const;
export type Balance = keyof typeof balanceNames;
export type BankRow = {bank:string; year:number; type:string} & Record<Balance,number>;
export function bankPanel(table:ReportTable): BankRow[]{
  const [header,...observations]=table;
  if(header?.join()!=="bank,year,type,loan,dep,assets")throw Error("Bank panel schema changed");
  const seen=new Set<string>();
  return observations.map(([bank,year,type,loan,dep,assets])=>{
    if(typeof bank!=="string"||typeof type!=="string"||typeof year!=="number"||
       typeof loan!=="number"||typeof dep!=="number"||typeof assets!=="number"||
       !(loan>=0&&dep>0&&assets>0)||seen.has(bank+":"+year))throw Error("Invalid bank-year");
    seen.add(bank+":"+year);
    return {bank,year,type,loan,dep,assets};
  });
}

export function concentration(panel:BankRow[], key:Balance){
  const total=panel.reduce((s,r)=>s+r[key],0);
  if(!total)throw Error("No positive balances");
  const ranked=panel.map(r=>({...r,amount:r[key],share:100*r[key]/total})).sort((a,b)=>b.amount-a.amount||a.bank.localeCompare(b.bank));
  const n=ranked.length;
  const cr=(k:number)=>ranked.slice(0,k).reduce((s,r)=>s+r.share,0);
  // Descending order reverses the usual rank weights in the uncorrected Gini.
  const gini=ranked.reduce((s,r,i)=>s+(n-1-2*i)*r.share,0)/(100*n);
  const hhi=ranked.reduce((s,r)=>s+r.share**2,0);
  return {total,ranked,hhi,gini,cr3:cr(3),cr4:cr(4),cr5:cr(5),n};
}
export function bankSeries(rows:BankRow[], matched:boolean){
  const years=Array.from(new Set(rows.map(r=>r.year))).sort((a,b)=>a-b);
  const groups=years.map(year=>rows.filter(r=>r.year===year)).filter(group=>group.length>=15);
  const common=new Set(groups[0]!.map(r=>r.bank).filter(b=>groups.every(g=>g.some(r=>r.bank===b))));
  return groups.map(group=>{
    const banks=matched?group.filter(r=>common.has(r.bank)):group;
    return {year:group[0]!.year,banks,loan:concentration(banks,"loan"),dep:concentration(banks,"dep"),assets:concentration(banks,"assets")};
  });
}
