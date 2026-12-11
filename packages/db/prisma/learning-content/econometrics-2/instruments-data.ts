import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const instrumentsChapter = advancedEconometricsBook.url + "07-instrumental_variables";
export const instrumentsKey = `${econometricsTwoId}-instrumental-variables`;
export const instrumentFigureId = `${instrumentsKey}-fuzzy-cutoff`;
export const instrumentCsv = "training-instrument-designs.csv";
export const trainingCutoff = 60;

function firm(design: "strong" | "weak" | "fuzzy", i: number, z: number, score: number, shift: number) {
  const switches = i >= 2 && i < (design === "weak" ? 3 : 6);
  const trained = Number(i < 2 || (switches && z === 1));
  const x = design === "fuzzy" ? score - trainingCutoff : 0;
  const gain = i < 2 ? 2 : i < 6 ? 6 : -2;
  return {
    design,
    score,
    offer: z,
    trained,
    orders: Number((14 + 2 * i + shift + 0.4 * x + trained * (gain + 0.2 * x)).toFixed(2)),
  };
}

export const instrumentRows = [
  ...(["strong", "weak"] as const).flatMap((design) =>
    [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((shift) =>
      [0, 1].flatMap((z) => Array.from({ length: 8 }, (_, i) => firm(design, i, z, trainingCutoff, shift))),
    ),
  ),
  ...Array.from({ length: 24 }, (_, j) => (j < 12 ? j - 12 : j - 11) / 2).flatMap((x) =>
    Array.from({ length: 8 }, (_, i) => firm("fuzzy", i, Number(x > 0), trainingCutoff + x, 0)),
  ),
].map((row, i) => ({ firm_id: `T${String(i + 1).padStart(3, "0")}`, ...row }));
