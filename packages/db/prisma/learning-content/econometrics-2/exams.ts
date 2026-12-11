import { composeAssessment } from "../assessment-banks";
import { randomizationPool } from "./randomization-review";
import { graphsPool } from "./graphs-review";
import { overlapPool } from "./overlap-review";
import { discontinuityPool } from "./discontinuity-review";
import { instrumentsPool } from "./instruments-review";
import { panelPool } from "./panel-review";
import { didPool } from "./did-review";
import { staggeredPool } from "./staggered-review";
import { syntheticPool } from "./synthetic-review";
import { timeSeriesPool } from "./time-series-review";
import { econometricsTwoId } from "./model";

const pools = [randomizationPool, graphsPool, overlapPool, discontinuityPool, instrumentsPool, panelPool, didPool, staggeredPool, syntheticPool, timeSeriesPool];
const midtermCount = 7;
export const econometricsTwoFinalScope = pools.map(({ id }) => id);
export const econometricsTwoMidtermScope = econometricsTwoFinalScope.slice(0, midtermCount);
export const econometricsTwoExamId = (kind: "MIDTERM" | "FINAL") => `${econometricsTwoId}-${kind.toLowerCase()}`;

export function econometricsTwoExam(kind: "MIDTERM" | "FINAL") {
  const modules = (kind === "MIDTERM" ? pools.slice(0, midtermCount) : pools).map((pool, moduleIndex) => {
    const slotCounts = new Map<string, number>();
    const questions = pool.questions.filter(({ kind: format, difficulty }) => {
      if (moduleIndex >= midtermCount) return true;
      // Split within each format and difficulty so the two exams never reuse an item.
      const key = `${format}:${difficulty}`;
      const index = slotCounts.get(key) ?? 0;
      slotCounts.set(key, index + 1);
      return index % 2 === (kind === "MIDTERM" ? 0 : 1);
    });
    return { ...pool, questions };
  });
  return composeAssessment(econometricsTwoExamId(kind), modules, kind);
}
