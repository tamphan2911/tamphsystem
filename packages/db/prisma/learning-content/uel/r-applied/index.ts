import { derivatives } from "./derivatives";
import { indicators } from "./indicators";
import type { AppliedSection } from "./model";
import { portfolios } from "./portfolios";
import { prediction } from "./prediction";
import { pricing } from "./pricing";
import { risk } from "./risk";
import { volatility } from "./volatility";

export const appliedRSections = [
  risk,
  pricing,
  volatility,
  portfolios,
  derivatives,
  indicators,
  prediction,
] as const;

export const appliedRByKey = new Map<string, AppliedSection>(
  appliedRSections.map((section) => [section.key, section]),
);
