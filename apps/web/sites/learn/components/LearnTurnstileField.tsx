"use client";

import { useLearnTheme } from "./LearnThemeToggle";
import { TurnstileField } from "@/sites/shared/components/TurnstileField";

export function LearnTurnstileField(props: {
  siteKey?: string;
  resetKey?: number;
}) {
  const theme = useLearnTheme();
  return <TurnstileField {...props} theme={theme} />;
}
