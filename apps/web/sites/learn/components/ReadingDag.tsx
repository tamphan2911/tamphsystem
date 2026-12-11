import type { ReadingFigure } from "@repo/db/prisma/learning-content/lesson-figures/model";
import { useId } from "react";

type Dag = Extract<ReadingFigure, { kind: "dag" }>;

export function ReadingDag({
  panels,
  lang,
}: {
  panels: Dag["panels"];
  lang: 0 | 1;
}) {
  const id = useId();
  return (
    <div className="mt-4 grid min-w-0 gap-5 lg:grid-cols-3">
      {panels.map(({ label, nodes, edges }, panel) => {
        const byId = new Map(nodes.map((node) => [node.id, node]));
        const arrow = `${id}-${panel}`;
        return (
          <section
            key={label[0]}
            className="min-w-0 border-t border-learn-border pt-3"
          >
            <h3 className="text-[14px] font-semibold">{label[lang]}</h3>
            <svg
              aria-hidden="true"
              viewBox="0 0 210 144"
              className="mx-auto block w-full max-w-56"
            >
              <defs>
                <marker
                  id={arrow}
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M0 0 L10 5 L0 10 Z" fill="var(--learn-accent)" />
                </marker>
              </defs>
              {edges.map(([from, to]) => {
                const [x, y] = byId.get(from)!.at;
                const [a, b] = byId.get(to)!.at;
                const length = Math.hypot(a - x, b - y);
                const dx = (a - x) / length;
                const dy = (b - y) / length;
                return (
                  <line
                    key={from + to}
                    x1={x + dx * 14}
                    y1={y + dy * 14}
                    x2={a - dx * 16}
                    y2={b - dy * 16}
                    stroke="var(--learn-accent)"
                    strokeWidth="2"
                    markerEnd={`url(#${arrow})`}
                  />
                );
              })}
              {nodes.map(({ id: key, at: [x, y] }) => (
                <g key={key}>
                  <circle
                    cx={x}
                    cy={y}
                    r="13"
                    fill="var(--learn-raised)"
                    stroke="var(--learn-border)"
                  />
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    fill="var(--learn-text)"
                    fontSize="14"
                  >
                    {key}
                  </text>
                </g>
              ))}
            </svg>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 text-[13px] leading-5 text-learn-muted">
              {nodes.map((n) => (
                <div key={n.id} className="contents">
                  <dt className="font-semibold text-learn-text">{n.id}</dt>
                  <dd>{n.label[lang]}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[13px] leading-5 text-learn-muted">
              {lang ? "Các mũi tên: " : "Directed edges: "}
              {edges.map(([a, b]) => `${a} → ${b}`).join(", ")}
            </p>
          </section>
        );
      })}
    </div>
  );
}
