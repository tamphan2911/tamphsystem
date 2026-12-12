import { crowdCourseId } from "./model";
import {
  readingOutcomesPrediction,
  thresholdSource,
} from "./outcomes-prediction";
import {
  predictionMarketSource,
  readingPlatformMechanisms,
} from "./platform-mechanisms";

export const crowdReadingSources = [
  {
    moduleId: `${crowdCourseId}-platforms-and-matching`,
    lesson: readingPlatformMechanisms,
    from: predictionMarketSource,
    to: "https://www.aeaweb.org/articles?id=10.1257/0895330041371321",
    label: ["Prediction Markets (English)", "Prediction Markets (tiếng Anh)"],
    previousLabel: ["Prediction Markets", "Prediction Markets"],
  },
  {
    moduleId: `${crowdCourseId}-outcomes-and-network-evidence`,
    lesson: readingOutcomesPrediction,
    from: thresholdSource,
    to: `${thresholdSource}?hl=en`,
    label: [
      "Thresholds and the confusion matrix (English)",
      "Ngưỡng và ma trận nhầm lẫn (tiếng Anh)",
    ],
    previousLabel: [
      "Thresholds and the confusion matrix",
      "Ngưỡng và ma trận nhầm lẫn",
    ],
  },
] as const;
