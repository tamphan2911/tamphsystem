import { type ReadingFigure } from "../lesson-figures/model";
import { keyFor } from "./textbook-reading-depth-model";
import { macroOverviewReadings } from "./textbook-overview-depth";
import { macroMeasurementReadings } from "./textbook-measurement-depth";
import { macroSpendingReadings } from "./textbook-spending-depth";

export const macroTextbookReadings = {
  ...macroOverviewReadings,
  ...macroMeasurementReadings,
  ...macroSpendingReadings,
};

export const macroTextbookFigures: Record<string, ReadingFigure> =
  Object.fromEntries(
    Object.entries(macroTextbookReadings).map(([key, plan]) => [
      keyFor(key),
      {
        ...plan.illustration,
        target: { id: `macroeconomics-1-${key}` },
        inline: true,
      },
    ]),
  );
