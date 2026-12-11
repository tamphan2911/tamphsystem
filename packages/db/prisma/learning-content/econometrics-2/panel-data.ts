import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const panelChapter = advancedEconometricsBook.url + "08-panel_data";
export const causalPanelKey = `${econometricsTwoId}-causal-panel-data`;
export const panelFigureId = `${causalPanelKey}-pooled-and-residualized`;
export const panelCsv = "warehouse-staffing-panel.csv";

const differences = [-2, -1, 0, 0, 1, 2];
const timing = [-1, -1, 0, 0, 1, 1];
const independentShift = [1, -1, 0, 0, -1, 1];

export const panelRows = differences.flatMap((capacity, i) => {
  const direction = i % 2 === 0 ? -1 : 1;
  return differences.map((season, t) => {
    const demand = direction * (timing[t]! + independentShift[t]!);
    const hours = 10 + 2 * capacity + season + demand - direction * independentShift[t]!;
    const orders = 50 + 5 * capacity + 3 * season + 2 * hours;
    return {
      warehouse: `W${i + 1}`,
      period: t + 1,
      extra_hours: hours,
      demand_index: demand,
      orders_base: orders,
      orders_busy: orders + 3 * demand,
    };
  });
});
