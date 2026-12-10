import { outlineFor } from "../uel/outlines";
import { canvas } from "./canvas";
import { credit } from "./credit";
import { discovery } from "./discovery";
import { economics } from "./economics";
import { ecosystem } from "./ecosystem";
import { funding } from "./funding";
import { governance } from "./governance";
import { fintechCourseId } from "./model";
import { monitoring } from "./monitoring";

const authored = {
  ecosystem,
  competition: governance,
  discovery,
  canvas,
  economics,
  funding,
  underwriting: credit,
  risk: monitoring,
};

// This is the editorial order, not a publishable curriculum.
export const fintechDraft = outlineFor(fintechCourseId).chapters.map(
  ([key, title]) => {
    if (!Object.hasOwn(authored, key))
      throw new Error(`Missing draft section: ${key}`);
    return { key, title, lessons: authored[key as keyof typeof authored] };
  },
);
