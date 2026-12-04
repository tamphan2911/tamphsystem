"use client";

import { useTheme } from "next-themes";
import { TurnstileField } from "@/sites/shared/components/TurnstileField";

export function LearnTurnstileField(props: {
  siteKey?: string;
  resetKey?: number;
}) {
  const { resolvedTheme } = useTheme();
  return (
    <TurnstileField
      {...props}
      theme={resolvedTheme === "light" ? "light" : "dark"}
    />
  );
}
