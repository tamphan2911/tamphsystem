import type {
  PlotFrame,
  StudioVisual,
} from "@repo/db/prisma/learning-content/studios/visuals";
import { useId } from "react";

const tones = [
  "var(--learn-code-call)",
  "var(--learn-accent)",
  "var(--learn-success)",
];

function visiblePoints(frame: PlotFrame) {
  return [
    ...(frame.lines ?? []).flatMap(({ points }) => points),
    ...(frame.points ?? []).map(({ at }) => at),
    ...(frame.rects ?? []).flatMap(([x0, x1, y0, y1]) => [
      [x0, y0],
      [x1, y1],
    ]),
  ];
}

function extent(points: readonly (readonly number[])[], axis: 0 | 1) {
  const values = points.map((point) => point[axis]!);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const margin = (max - min) * 0.06 || Math.abs(max) * 0.05 || 1;
  return [min - margin, max + margin] as const;
}

function numericTicks(domain: readonly [number, number]) {
  const [min, max] = domain;
  const interval = (max - min) / 4;
  const power = 10 ** Math.floor(Math.log10(interval));
  const step =
    ([1, 2, 2.5, 5, 10].find((multiple) => multiple * power >= interval) ??
      10) * power;
  const first = Math.ceil(min / step);
  const last = Math.floor(max / step);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) =>
    Number(((first + index) * step).toPrecision(10)),
  );
}

export function LearnPlot({
  data,
  active = 0,
  lang,
  format,
  focus,
  showValues = true,
}: {
  data: StudioVisual;
  active?: number;
  lang: 0 | 1;
  format: (value: number) => string;
  focus?: readonly [number, number];
  showValues?: boolean;
}) {
  const clipId = useId();
  const frame = data.frames[active]!;
  const all = data.frames.flatMap(visiblePoints);
  const [x0, x1] = focus ?? data.xDomain ?? extent(all, 0);
  const [y0, y1] = data.yDomain ?? extent(all, 1);
  const hidden = focus
    ? (frame.points?.filter(({ at }) => at[0] < x0 || at[0] > x1).length ?? 0)
    : 0;
  const strip = data.kind === "interval" || data.kind === "dot-strip";
  const pointLegend =
    data.kind === "scatter" || data.kind === "coordinate-diagram";
  const plotWidth = data.equalUnits
    ? 270
    : data.kind === "timeline"
      ? 400
      : 458;
  const plotHeight = data.equalUnits
    ? 270
    : strip
      ? 92
      : data.kind === "timeline"
        ? 156
        : 210;
  const left = data.kind === "timeline" ? 105 : 68;
  const top = 15;
  const bottom = top + plotHeight;
  const right = left + plotWidth;
  const x = (value: number) => left + ((value - x0) / (x1 - x0)) * plotWidth;
  const y = (value: number) => bottom - ((value - y0) / (y1 - y0)) * plotHeight;
  const xTicks =
    data.xTicks?.map(([value, label]) => [value, label[lang]] as const) ??
    numericTicks([x0, x1]).map((value) => [value, format(value)] as const);
  const yTicks =
    data.yTicks?.map(([value, label]) => [value, label[lang]] as const) ??
    numericTicks([y0, y1]).map((value) => [value, format(value)] as const);
  const marks =
    data.kind === "stacked-bar"
      ? (frame.rects ?? []).map(([a, b, lower, upper, tone = 0]) => ({
          label: [
            data.xTicks?.find(
              ([position]) => Math.abs(position - (a + b) / 2) < 1e-8,
            )?.[1][lang],
            data.legend?.[tone]?.[lang],
          ]
            .filter(Boolean)
            .join(" · "),
          first: `${format(upper - lower)}%`,
          second: "",
        }))
      : data.kind === "bar-chart" ||
          data.kind === "waterfall" ||
          data.kind === "timeline" ||
          data.kind === "bin-density"
        ? (frame.rects ?? []).map(([start, end, bottom, top], index) => ({
            label:
              data.kind === "bar-chart" || data.kind === "waterfall"
                ? (data.xTicks?.[index]?.[1][lang] ?? "")
                : data.kind === "timeline"
                  ? (data.yTicks?.[index]?.[1][lang] ?? "")
                  : lang
                    ? "Lớp quan sát"
                    : "Observed bin",
            first:
              data.kind === "bin-density"
                ? `${format(start)} to ${format(end)}`
                : data.kind === "timeline"
                  ? format(start)
                  : format(data.kind === "bar-chart" ? top : bottom),
            second:
              data.kind === "bar-chart"
                ? ""
                : data.kind === "timeline"
                  ? format(end)
                  : format(top),
          }))
        : (frame.points ?? []).map(({ at: [a, b], tone }, index) => ({
            label:
              data.kind === "ecdf" || data.kind === "scatter"
                ? (data.legend?.[tone]?.[lang] ?? "")
                : data.kind === "interval"
                  ? ([
                      lang ? "Cận dưới" : "Lower bound",
                      lang ? "Cận trên" : "Upper bound",
                      lang ? "Ước lượng" : "Estimate",
                    ][index] ?? "")
                  : data.kind === "time-series" && data.legend
                    ? [
                        data.xTicks?.find(([value]) => value === a)?.[1][lang],
                        data.legend[tone]?.[lang],
                      ]
                        .filter(Boolean)
                        .join(" · ")
                    : (data.xTicks?.find(([value]) => value === a)?.[1][lang] ??
                      data.legend?.[tone]?.[lang] ??
                      ""),
            first:
              data.kind === "ecdf"
                ? lang
                  ? `${format(b)}% không quá ${format(a)} phút`
                  : `${format(b)}% at or below ${format(a)} minutes`
                : data.kind === "categorical-dot"
                  ? `${format(b)}%`
                  : format(a),
            second:
              strip || data.kind === "categorical-dot" || data.kind === "ecdf"
                ? ""
                : format(b),
          }));
  return (
    <div className="space-y-3">
      {hidden > 0 && (
        <p className="text-[13px] text-learn-muted">
          {lang
            ? `Số quan sát ngoài khung hiển thị: ${hidden}.`
            : `Observations outside this view: ${hidden}.`}
        </p>
      )}
      {!strip && (
        <p className="text-[13px] leading-5 text-learn-muted">
          {data.axes[1][lang]}
        </p>
      )}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${right + 20} ${bottom + 36}`}
        className={`mx-auto block w-full ${data.equalUnits ? "max-w-md" : "max-w-3xl"}`}
      >
        <defs>
          {data.kind === "stacked-bar" && (
            <>
              <pattern
                id={`${clipId}-stripe`}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
              >
                <rect width="6" height="6" fill={tones[1]} fillOpacity="0.4" />
                <path
                  d="M -1 1L 1 -1 M 0 6L 6 0 M 5 7L 7 5"
                  stroke={tones[1]}
                  strokeWidth="1.25"
                />
              </pattern>
              <pattern
                id={`${clipId}-dot`}
                width="5"
                height="5"
                patternUnits="userSpaceOnUse"
              >
                <rect width="5" height="5" fill={tones[2]} fillOpacity="0.36" />
                <circle cx="2.5" cy="2.5" r="1.2" fill={tones[2]} />
              </pattern>
            </>
          )}
          <clipPath id={clipId}>
            <rect
              x={left - 5}
              y={top - 5}
              width={plotWidth + 10}
              height={plotHeight + 10}
            />
          </clipPath>
        </defs>
        {yTicks.map(([value, label]) => (
          <g key={value}>
            <line
              x1={left}
              x2={right}
              y1={y(value)}
              y2={y(value)}
              stroke="var(--learn-border)"
            />
            <text
              x={left - 8}
              y={y(value) + 4}
              textAnchor="end"
              className="fill-learn-muted"
              fontSize={data.yTicks ? 13 : 15}
            >
              {label}
            </text>
          </g>
        ))}
        {xTicks.map(([value, label]) => (
          <g key={value}>
            {!data.xTicks && (
              <line
                x1={x(value)}
                x2={x(value)}
                y1={top}
                y2={bottom}
                stroke="var(--learn-border)"
              />
            )}
            <text
              x={x(value)}
              y={bottom + 23}
              textAnchor={
                value === x1 ? "end" : value === x0 ? "start" : "middle"
              }
              className="fill-learn-muted"
              fontSize={data.xTicks ? 13 : 15}
            >
              {label}
            </text>
          </g>
        ))}
        {y0 < 0 && y1 > 0 && (
          <line
            x1={left}
            x2={right}
            y1={y(0)}
            y2={y(0)}
            stroke="var(--learn-muted)"
            strokeDasharray={strip ? undefined : "3 4"}
            opacity={0.7}
          />
        )}
        {!data.xTicks && x0 < 0 && x1 > 0 && (
          <line
            y1={top}
            y2={bottom}
            x1={x(0)}
            x2={x(0)}
            stroke="var(--learn-muted)"
            strokeDasharray="3 4"
            opacity={0.7}
          />
        )}
        <path
          d={`M ${left} ${top} V ${bottom} H ${right}`}
          stroke="var(--learn-muted)"
          fill="none"
        />
        <g clipPath={`url(#${clipId})`}>
          {frame.rects?.map(([a, b, c, d, tone = 0], index) => (
            <rect
              key={index}
              x={x(a)}
              y={y(Math.max(c, d))}
              width={x(b) - x(a)}
              height={Math.max(0.8, Math.abs(y(c) - y(d)))}
              fill={
                data.kind === "stacked-bar" && tone
                  ? `url(#${clipId}-${tone === 1 ? "stripe" : "dot"})`
                  : tones[tone]
              }
              fillOpacity={data.kind === "stacked-bar" && tone ? 1 : 0.4}
              stroke={tones[tone]}
              strokeWidth={1.7}
            />
          ))}
          {frame.lines?.map(({ points, tone, dashed }, index) => (
            <polyline
              key={index}
              points={points.map(([a, b]) => `${x(a)},${y(b)}`).join(" ")}
              fill="none"
              stroke={tones[tone]}
              strokeWidth={data.kind === "interval" ? 5 : 3}
              strokeDasharray={dashed ? "6 5" : undefined}
              strokeLinejoin="round"
            />
          ))}
          {frame.points?.map(({ at: [a, b], tone }, index) =>
            tone === 1 ? (
              <rect
                key={index}
                x={x(a) - 4}
                y={y(b) - 4}
                width={8}
                height={8}
                transform={`rotate(45 ${x(a)} ${y(b)})`}
                fill={tones[tone]}
                stroke="var(--learn-bg)"
              />
            ) : (
              <circle
                key={index}
                cx={x(a)}
                cy={y(b)}
                r={4.5}
                fill={tone === 2 ? "var(--learn-panel)" : tones[tone]}
                stroke={tone === 2 ? tones[tone] : "var(--learn-bg)"}
                strokeWidth={tone === 2 ? 2.5 : 1}
              />
            ),
          )}
        </g>
      </svg>
      <p className="text-center text-[13px] leading-5 text-learn-muted">
        {data.axes[0][lang]}
      </p>
      {data.legend && (
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-learn-muted">
          {data.legend.map((item, index) => (
            <li key={item[0]} className="flex min-w-0 items-center gap-2">
              {data.kind === "stacked-bar" ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 15 12"
                  className="h-3 w-4 shrink-0"
                >
                  <rect
                    x="1"
                    y="1"
                    width="13"
                    height="10"
                    rx="1"
                    fill={
                      index
                        ? `url(#${clipId}-${index === 1 ? "stripe" : "dot"})`
                        : tones[0]
                    }
                    fillOpacity={index ? 1 : 0.4}
                    stroke={tones[index]}
                  />
                </svg>
              ) : (
                <span
                  aria-hidden="true"
                  className={
                    pointLegend && frame.points?.length
                      ? `size-2.5 shrink-0 border-2 ${index === 1 ? "rotate-45" : "rounded-full"}`
                      : "w-4 shrink-0 border-t-2"
                  }
                  style={{
                    borderColor: tones[index],
                    backgroundColor:
                      pointLegend && frame.points?.length && index !== 2
                        ? tones[index]
                        : undefined,
                    borderStyle:
                      data.kind !== "waterfall" &&
                      !pointLegend &&
                      frame.lines?.some(
                        (line) => line.tone === index && line.dashed,
                      )
                        ? "dashed"
                        : "solid",
                  }}
                />
              )}
              {item[lang]}
            </li>
          ))}
        </ul>
      )}
      {showValues && marks.length > 0 && (
        <details className="border-t border-learn-border pt-2">
          <summary className="cursor-pointer rounded-sm py-2 text-[14px] font-medium text-learn-accent">
            {lang ? "Số liệu của hình" : "Values in this figure"}
          </summary>
          <ul className="space-y-2 text-[14px] leading-5 tabular-nums text-learn-muted">
            {marks.map(({ label, first, second }, index) => (
              <li key={index}>
                {label && (
                  <strong className="text-learn-text">{label}: </strong>
                )}
                {first}
                {second &&
                  (data.kind === "waterfall" || data.kind === "timeline"
                    ? ` → ${second}`
                    : data.kind === "bin-density"
                      ? ` → ${second}`
                      : `, ${second}`)}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
