import { econometricsTwoId } from "./model";

export const replicationCapstoneId = `${econometricsTwoId}-policy-replication`;
export const replicationCsv = "dispatch-replication-panel.csv";
const calendarEffects = [0, 2, 1, 3, 6, 5, 8, 9, 11, 10];
const units = [
  ["A1", 4, 0, 1], ["A2", 4, 0, -1], ["A3", 4, 0, 0],
  ["B1", 7, 0, -1], ["B2", 7, 0, 1],
  ["C1", 0, 0, -1], ["C2", 0, 0, 1], ["N1", 0, 1, 0],
] as const;

export const replicationRows = units.flatMap(([depot, adoption, adjacent, offset]) =>
  calendarEffects.map((time, i) => {
    const period = i + 1;
    const exposed = Number(adjacent === 1 && period >= 7);
    const effect = adoption === 4 && period >= 4 ? period - 2 : adoption === 7 && period >= 7 ? 4 : 0;
    return {
      depot, period, adoption, adjacent, exposed,
      timely: 34 + adoption + offset + time + effect - 3 * exposed,
      manual: 18 + offset + time - 3 * exposed,
    };
  }),
);
