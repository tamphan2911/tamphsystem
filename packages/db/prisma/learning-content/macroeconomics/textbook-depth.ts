import { type ReadingFigure } from "../lesson-figures/model";
import { keyFor } from "./textbook-reading-depth-model";
import { macroOverviewReadings } from "./textbook-overview-depth";
import { macroMeasurementReadings } from "./textbook-measurement-depth";
import { macroSpendingReadings } from "./textbook-spending-depth";
import { macroFiscalReadings } from "./textbook-fiscal-depth";
import { macroMoneyReadings } from "./textbook-money-depth";
import { macroIslmReadings } from "./textbook-islm-depth";
import { macroOutcomeReadings } from "./textbook-outcomes-depth";
import { macroExternalReadings } from "./textbook-external-depth";
import { macroInheritedDepth } from "./inherited-depth-extensions";

export const macroTextbookReadings = {
  ...macroOverviewReadings,
  ...macroMeasurementReadings,
  ...macroSpendingReadings,
  ...macroFiscalReadings,
  ...macroMoneyReadings,
  ...macroIslmReadings,
  ...macroOutcomeReadings,
  ...macroExternalReadings,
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

export const macroInheritedFigures: Record<string, ReadingFigure> =
  Object.fromEntries(
    Object.entries(macroInheritedDepth).map(([key, plan]) => [
      `macro-inherited-depth-${key}`,
      {
        ...plan.figure,
        target: { id: `macroeconomics-1-${key}` },
        inline: true,
      },
    ]),
  );
