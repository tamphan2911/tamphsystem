import type { ProgressCommand, ProgressResponse } from "./completionRules";

export async function saveProgress(
  sessionId: string,
  command: ProgressCommand,
  keepalive = false,
): Promise<ProgressResponse> {
  const response = await fetch(
    `/api/learn/progress/${encodeURIComponent(sessionId)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(command),
      keepalive,
    },
  );
  const data = await response.json();
  if (!response.ok)
    throw new Error(
      data.error || "Could not save session progress. Try again.",
    );
  return data;
}
