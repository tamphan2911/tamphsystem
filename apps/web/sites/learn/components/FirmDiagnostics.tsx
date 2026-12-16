type Row = [string, number, number, number];
type Props = {
  id: number;
  rows: Row[];
  mode: number;
  l: 0 | 1;
};

export function FirmDiagnostics({ id, rows, mode, l }: Props) {
  if (!rows.length) return null;
  const tr = (en: string, vi: string) => l ? vi : en;
  const fmt = (x: number) => x.toLocaleString(l ? "vi-VN" : "en-US", { maximumFractionDigits: 3 });
  const mean = (f: (r: Row) => number) => rows.reduce((sum, r) => sum + f(r), 0) / rows.length;
  const fraction = (test: (r: Row) => boolean) => fmt(100 * mean(r => +test(r))) + "%";

  if (id === 56 || id === 68) {
    const transition = id === 56;
    const labels = transition ? Array.from({length:mode+2},(_,i)=>String(i+1)) : ["-1","0","1"];
    const cells = labels.map(a => labels.map(b => transition
      ? rows.find(r => r[0] === a+" → "+b)?.[2] ?? 0
      : rows.filter(r => String(r[2]) === a && String(r[1]) === b).length));
    return <div className="overflow-x-auto">
      <table className="w-full text-center tabular-nums">
        <caption className="pb-3 text-left font-semibold">{transition
          ? tr("Transitions by origin and destination", "Số lần chuyển từ nhóm đầu sang nhóm cuối")
          : tr("Actual vs predicted funding direction", "Chiều vay ròng thực tế và dự báo")}</caption>
        <thead><tr><th scope="col" className="p-2">{transition ? tr("From / to","Từ / đến") : tr("Actual / fit","Thực tế / dự báo")}</th>
          {labels.map(b => <th scope="col" key={b}>{b}</th>)}</tr></thead>
        <tbody>{cells.map((row,i) => {
          const n = row.reduce((sum,v) => sum+v,0);
          return <tr key={i}><th scope="row" className="p-2">{labels[i]}</th>
            {row.map((v,j) => <td className="border border-learn-border p-2" key={j}
              style={{backgroundColor:"color-mix(in srgb, var(--learn-accent) "+(n ? 28*v/n : 0)+"%, transparent)"}}>
              {n ? v+" ("+fmt(100*v/n)+"%)" : "N/A"}
            </td>)}</tr>;
        })}</tbody>
      </table>
    </div>;
  }
  const error = (r: Row) => Math.abs(r[1]-r[2]);
  const loss = (value: number, actual: number, q: number) => (actual-value)*(q-Number(actual<value));
  function metrics(): [string,string][] {
    switch (id) {
      case 51: return [[tr("Closer than sector","Gần hơn mốc ngành"),fraction(r=>r[1]<r[2])],[tr("Mean leading weight","Trọng số chính bình quân"),fmt(mean(r=>r[3]))+"%"]];
      case 52: return [[tr("Larger distance in 2025","Khoảng cách tăng năm 2025"),fraction(r=>r[2]>r[1])]];
      case 53: return [["LOF > 1",fraction(r=>r[1]>1)],["|z| > 2",fraction(r=>Math.abs(r[2])>2)]];
      case 55: case 165: return [["Brier",fmt(mean(r=>((r[1]-r[2])/100)**2))],[tr("Observed rate","Tỷ lệ thực tế"),fmt(mean(r=>r[2]))+"%"]];
      case 57: case 160: return [1,2].map(j=>["Brier · "+(j===1?tr("Trees","Cây"):"Logit"),fmt(mean(r=>((j===1?r[1]:r[2])/100-r[3])**2))]);
      case 60: return [[tr("False matches","Nhận nhầm"),String(rows.filter(r=>r[1]&&!r[2]).length)],[tr("Missed spans","Bỏ sót"),String(rows.filter(r=>!r[1]&&r[2]).length)]];
      case 62: return [[tr("Correct relations","Quan hệ đúng"),fraction(r=>+(r[3]>=.5)===r[2])]];
      case 63: case 164: {
        const q=(id===63?[.25,.5,.75]:[.5,.75,.9])[mode]!;
        return [[tr("Quantile loss","Tổn thất phân vị"),fmt(mean(r=>loss(r[1],r[2],q)))],[tr("Reference loss","Tổn thất mốc"),fmt(mean(r=>loss(r[3],r[2],q)))]];
      }
      case 64: return [[tr("Break quarters","Quý đổi mức"),rows.filter(r=>r[3]).map(r=>r[0]).join(", ")||tr("None","Không có")]];
      case 65: return [[tr("Inside interval","Trong khoảng"),fraction(r=>error(r)<=r[3])],[tr("Above interval","Vượt cận trên"),fraction(r=>r[2]>r[1]+r[3])]];
      case 67: case 152: case 155: case 156: case 159: case 163: case 168:
        return [["MAE",fmt(mean(error))],[tr("Reference MAE","MAE mốc"),fmt(mean(r=>Math.abs(r[3]-r[2])))]];
      case 151: return [[tr("Residual / gross sensitivity","Độ nhạy còn lại / gộp"),fmt(100*mean(r=>r[1])/mean(r=>r[2]))+"%"]];
      case 157: return [[tr("Widest bound (pp)","Khoảng cận rộng nhất (đ %)"),fmt(Math.max(...rows.map(r=>r[3]-r[2])))]];
      case 167: return [["MAE",fmt(mean(error))],[tr("Zero-return MAE","MAE khi dự báo bằng 0"),fmt(mean(r=>Math.abs(r[2])))]];
      default: return [];
    }
  }
  const entries=metrics();
  return entries.length ? <dl className="flex flex-wrap gap-x-8 gap-y-2 border-y border-learn-border py-3">
    {entries.map(([label,value])=><div key={label}>
      <dt className="text-xs text-learn-muted">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>)}
  </dl> : null;
}
