import { openingFoundations } from "./section-opening-foundations";
import { openingFirms } from "./section-opening-firms";
import { openingStrategy } from "./section-opening-strategy";
import type { CampusSection } from "./campus-cases";
import type { OpeningLesson } from "./section-opening-model";

export const microOpeningPlans = {
  ...openingFoundations,
  ...openingFirms,
  ...openingStrategy,
} satisfies Record<CampusSection, OpeningLesson>;
