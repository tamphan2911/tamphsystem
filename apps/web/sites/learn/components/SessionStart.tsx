"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveProgress } from "../lib/progressClient";

export function SessionStart({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  useEffect(() => {
    let active = true;
    void saveProgress(sessionId, { action: "start" })
      .then(() => {
        if (active) router.refresh();
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [router, sessionId]);
  return null;
}
