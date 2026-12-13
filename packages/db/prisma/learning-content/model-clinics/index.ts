import type { ReadingFigure } from "../lesson-figures/model";
import { accountingClinics } from "./accounting";
import { corporateClinics } from "./corporate";
import { crowdClinics } from "./crowdfunding";
import { investmentClinics } from "./investment";
import { miningClinics } from "./mining";
import type { Clinic } from "./model";

export const modelClinics: Readonly<Record<string, readonly Clinic[]>> = {
  "corporate-finance": corporateClinics,
  "principles-of-accounting": accountingClinics,
  "financial-investment": investmentClinics,
  "crowdfunding-and-crowd-markets": crowdClinics,
  "data-mining": miningClinics,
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
