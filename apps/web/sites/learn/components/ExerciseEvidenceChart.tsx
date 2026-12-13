import type {
  PlotFrame,
  StudioVisual,
} from "@repo/db/prisma/learning-content/studios/visuals";
import type { ExerciseChart } from "../lib/exerciseChart";
import { LearnPlot } from "./LearnPlot";

const same = (text: string) => [text, text] as const;

export function ExerciseEvidenceChart({
  chart,
  vi,
}: {
  chart: ExerciseChart;
  vi: boolean;
}) {
  const { title, x, y, labels, series, kind, edges } = chart;
  const frame: PlotFrame =
    kind === "bars"
      ? {
          rects: series.flatMap(({ values }, tone) =>
            values.flatMap((value, i) => {
              if (value === null) return [];
              if (edges)
                return [[edges[i]!, edges[i + 1]!, 0, value, tone] as const];
              const width = 0.76 / series.length;
              const left = i - 0.38 + tone * width;
              return [
                [
                  left,
                  left + width * 0.9,
                  Math.min(0, value),
                  Math.max(0, value),
                  tone,
                ] as const,
              ];
            }),
          ),
        }
      : {
          lines: series.flatMap(({ values }, tone) =>
            values.flatMap((value, i) => {
              const before = values[i - 1];
              return value === null || before == null
                ? []
                : [
                    {
                      points: [
                        [i - 1, before],
                        [i, value],
                      ] as const,
                      tone,
                    },
                  ];
            }),
          ),
          points: series.flatMap(({ values }, tone) =>
            values.flatMap((value, i) =>
              value === null ? [] : [{ at: [i, value] as const, tone }],
            ),
          ),
        };
  const values = series.flatMap(({ values }) =>
    values.filter((v): v is number => v !== null),
  );
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const pad = (max - min) * 0.1 || 1;
  const data: StudioVisual = {
    kind: edges ? "bin-density" : kind === "bars" ? "bar-chart" : "time-series",
    title: same(title),
    purpose: same(""),
    axes: [same(x), same(y)],
    frames: [frame],
    xTicks: edges
      ? edges.map((edge) => [edge, same(String(edge))])
      : labels.map((label, i) => [i, same(label)]),
    xDomain: edges ? [edges[0]!, edges.at(-1)!] : [-0.5, labels.length - 0.5],
    yDomain: [min < 0 ? min - pad : 0, max + pad],
    legend: series.map(({ label }) => same(label)),
  };
  const fmt = new Intl.NumberFormat(vi ? "vi-VN" : "en-US", {
    maximumFractionDigits: 3,
  }).format;
  return (
    <figure className="min-w-0 space-y-3 rounded-md border border-learn-border px-3 py-3 sm:px-4">
      <figcaption className="font-semibold">{title}</figcaption>
      <LearnPlot
        data={data}
        lang={vi ? 1 : 0}
        format={fmt}
        showValues={false}
      />
      <details className="learn-reading min-w-0">
        <summary className="cursor-pointer text-sm text-learn-accent">
          {vi ? "Số liệu trong biểu đồ" : "Values in this chart"}
        </summary>
        <table aria-label={title + " · " + y}>
          <thead>
            <tr>
              <th scope="col">{x}</th>
              {series.map(({ label }) => (
                <th scope="col" key={label}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label, i) => (
              <tr key={i}>
                <th scope="row">{label}</th>
                {series.map((entry) => (
                  <td key={entry.label}>
                    {entry.values[i] == null
                      ? vi
                        ? "Thiếu"
                        : "Missing"
                      : fmt(entry.values[i]!)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
