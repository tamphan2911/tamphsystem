import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { PlotFrame, StudioVisual } from "../studios/visuals";

export type FigureText = Bilingual;
type Node = { label: FigureText; body: FigureText };
type Panel = {
  label?: FigureText;
  plot: StudioVisual;
};
type Format =
  | { kind: "plots"; panels: readonly Panel[] }
  | { kind: "flow"; steps: readonly Node[] }
  | { kind: "branches"; source: Node; branches: readonly Node[] }
  | {
      kind: "exchange";
      left: FigureText;
      right: FigureText;
      markets: readonly {
        name: FigureText;
        leftToRight: FigureText;
        rightToLeft: FigureText;
        payment: "left" | "right";
      }[];
    }
  | {
      kind: "dag";
      panels: readonly {
        label: FigureText;
        nodes: readonly { id: string; at: readonly [number, number]; label: FigureText }[];
        edges: readonly (readonly [from: string, to: string])[];
      }[];
    }
  | {
      kind: "matrix";
      corner: FigureText;
      columns: readonly FigureText[];
      rows: readonly {
        label: FigureText;
        cells: readonly FigureText[];
        tone?: "result";
      }[];
      highlightColumn?: number;
    };

type Target = { id: string } | { suffix: string };
export type ReadingFigure = {
  title: FigureText;
  caption: FigureText;
  target: Target;
  before?: FigureText;
  inline?: true;
} & Format;

export const p = (en: string, vi: string): FigureText => [en, vi];
export const node = (label: FigureText, body: FigureText): Node => ({
  label,
  body,
});
export const value = (text: string): FigureText => [text, text];

export function panel(
  axes: StudioVisual["axes"],
  frame: PlotFrame,
  options: Pick<
    StudioVisual,
    "xDomain" | "yDomain" | "xTicks" | "yTicks" | "legend" | "equalUnits"
  > = {},
  label?: FigureText,
  kind: StudioVisual["kind"] = "response-curve",
): Panel {
  return {
    label,
    plot: {
      ...options,
      kind,
      axes,
      frames: [frame],
      title: label ?? axes[1],
      purpose: p("", ""),
    },
  };
}
