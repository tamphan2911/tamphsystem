import type { ReadingFigure } from "../lesson-figures/model";
import { accountingClinics } from "./accounting";
import { accountingRemaining } from "./accounting-remaining";
import { corporateClinics } from "./corporate";
import { corporateRemaining } from "./corporate-remaining";
import { crowdClinics } from "./crowdfunding";
import { crowdRemaining } from "./crowdfunding-remaining";
import { investmentClinics } from "./investment";
import { investmentRemaining } from "./investment-remaining";
import { miningClinics } from "./mining";
import { miningRemaining } from "./mining-remaining";
import type { Clinic } from "./model";

export const modelClinics: Readonly<Record<string, readonly Clinic[]>> = {
  "corporate-finance": [...corporateClinics, ...corporateRemaining],
  "principles-of-accounting": [...accountingClinics, ...accountingRemaining],
  "financial-investment": [...investmentClinics, ...investmentRemaining],
  "crowdfunding-and-crowd-markets": [...crowdClinics, ...crowdRemaining],
  "data-mining": [...miningClinics, ...miningRemaining],
};

export const clinicLesson = ({ module, lesson }: Clinic) =>
  module + "-" + lesson;

export function clinicOpening(course: string, { module }: Clinic) {
  return course === "data-mining"
    ? module + "-" + module.slice(course.length + 1) + "-brief"
    : module + "-introduction";
}

export const modelClinicFigures: Readonly<Record<string, ReadingFigure>> =
  Object.fromEntries(
    Object.values(modelClinics)
      .flat()
      .map((clinic) => [
        "clinic-" + clinic.key,
        {
          ...clinic.figure,
          inline: true,
          target: { id: clinicLesson(clinic) },
        },
      ]),
  );
