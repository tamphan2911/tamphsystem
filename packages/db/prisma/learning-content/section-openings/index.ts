import { macroOneOpenings } from "./macro-one";
import { macroOnePolicyOpenings } from "./macro-one-policy";
import { macroTwoOpenings } from "./macro-two";
import { macroTwoOutcomeOpenings } from "./macro-two-outcomes";
import { statisticsOpenings } from "./statistics";
import { statisticsInferenceOpenings } from "./statistics-inference";
import { econometricsOneOpenings } from "./econometrics-one";
import { econometricsTwoOpenings } from "./econometrics-two";
import { econometricsTwoPanelOpenings } from "./econometrics-two-panel";
import { accountingOpenings } from "./accounting";
import { corporateOpenings } from "./corporate-finance";
import type { Opening } from "./model";
import { p } from "./model";

const statistics = Object.fromEntries(
  Object.entries({ ...statisticsOpenings, ...statisticsInferenceOpenings }).map(
    ([key, plan], i) => {
      const [section, label, labelVi] = [
        ["1.2", "Data basics", "Kiến thức cơ bản về dữ liệu"],
        ["2.1", "Examining numerical data", "Khảo sát dữ liệu định lượng"],
        ["3.1", "Defining probability", "Định nghĩa xác suất"],
        ["4.1", "Normal distribution", "Phân phối chuẩn"],
        [
          "5.1",
          "Point estimates and sampling variability",
          "Ước lượng điểm và biến động do lấy mẫu",
        ],
        ["6.1", "Inference for one proportion", "Suy diễn cho một tỷ lệ"],
        [
          "7.1",
          "One-sample means and Student's t",
          "Trung bình một mẫu và phân phối t",
        ],
        [
          "8.1",
          "Fitting a line, residuals, and correlation",
          "Khớp đường, phần dư và tương quan",
        ],
      ][i]!;
      return [
        key,
        {
          ...plan,
          readings: [
            {
              label: p(
                `OpenIntro §${section}: ${label} (English PDF excerpt)`,
                `OpenIntro mục ${section}: ${labelVi} (trích đoạn PDF tiếng Anh)`,
              ),
              path: `/course-materials/further-reading/opening-stats-${key}.pdf`,
              focus: plan.objective,
            },
          ],
        },
      ];
    },
  ),
);

export const sectionOpenings: Readonly<
  Record<string, Readonly<Record<string, Opening>>>
> = {
  "macroeconomics-1": { ...macroOneOpenings, ...macroOnePolicyOpenings },
  "macroeconomics-2": { ...macroTwoOpenings, ...macroTwoOutcomeOpenings },
  statistics,
  econometrics: econometricsOneOpenings,
  "econometrics-2": {
    ...econometricsTwoOpenings,
    ...econometricsTwoPanelOpenings,
  },
  "principles-of-accounting": accountingOpenings,
  "corporate-finance": corporateOpenings,
};
