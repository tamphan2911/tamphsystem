import type { ReactNode } from "react";
import { LearnHeader } from "./LearnHeader";

export function LearnAuthFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-[#090611] font-[var(--font-geist-sans)] text-white scheme-dark">
      <LearnHeader />
      {children}
    </div>
  );
}
