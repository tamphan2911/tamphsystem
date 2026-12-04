import type { ReactNode } from "react";
import { LearnHeader } from "./LearnHeader";

export function LearnAuthFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <LearnHeader />
      {children}
    </div>
  );
}
