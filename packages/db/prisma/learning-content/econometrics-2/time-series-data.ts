import { econometricsTwoId } from "./model";

export const timeSeriesKey = `${econometricsTwoId}-applied-time-series`;
export const timeSeriesFigureId = `${timeSeriesKey}-rolling-origin`;
export const timeSeriesCsv = "monthly-demand-time-series.csv";
export const forecastStart = 81;
export const regimeStart = 113;
export const periods = 144;
export const timeSeriesReadings = {
  time: "https://www.econometrics-with-r.org/14.2-tsdasc.html",
  trends: "https://www.econometrics-with-r.org/14.7-nit.html",
  breaks: "https://www.econometrics-with-r.org/14.8-niib.html",
  autoregression: "https://www.econometrics-with-r.org/14.3-autoregressions.html",
  rolling: "https://otexts.com/fpp3/tscv.html",
  adl: "https://www.econometrics-with-r.org/14.5-apatadlm.html",
  dynamic: "https://www.econometrics-with-r.org/15.2-dynamic-causal-effects.html",
  hac: "https://www.econometrics-with-r.org/15.4-hac-standard-errors.html",
};

let state = 81723;
function draw() {
  state = (Math.imul(1664525, state) + 1013904223) >>> 0;
  return (state / 2 ** 32 - 0.5) * Math.sqrt(12);
}
const rounded = (value: number) => Number(value.toFixed(6));
let demand = 0;
let signalLag = 0;
let shock = 0;
const scheduled = [0, 0];
const reactive = [0, 0];

export const timeSeriesRows = Array.from({ length: periods }, (_, i) => {
  const period = i + 1;
  const signal = draw();
  const change = period >= regimeStart;
  demand = (change ? 1.2 + 0.35 * demand - 0.6 * signalLag : 0.65 * demand + 0.95 * signalLag) + 0.5 * draw();
  signalLag = signal;
  shock = 0.7 * shock + 0.9 * draw();
  const independent = draw();
  const simultaneous = independent + 0.8 * shock;
  const outcome = (x: number, history: number[]) => {
    const y = 12 + 1.3 * x + 0.8 * history[0]! - 0.35 * history[1]! + shock;
    history.unshift(x);
    history.pop();
    return rounded(y);
  };
  return {
    period,
    month: `${2013 + Math.floor(i / 12)}-${String(i % 12 + 1).padStart(2, "0")}`,
    demand_change: rounded(demand),
    released_signal: rounded(signal),
    scheduled_input: rounded(independent),
    reactive_input: rounded(simultaneous),
    output_scheduled: outcome(independent, scheduled),
    output_reactive: outcome(simultaneous, reactive),
  };
});
