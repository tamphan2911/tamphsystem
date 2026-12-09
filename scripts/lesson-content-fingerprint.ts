import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";

export function lessonContentFingerprint(row: {
  content: string | null;
  contentVi: string | null;
  title: string;
  titleVi: string | null;
  estimatedMinutes: number | null;
  completionCheck: Prisma.JsonValue;
}) {
  const fields = [
    row.content,
    row.contentVi,
    row.title,
    row.titleVi,
    row.estimatedMinutes,
    row.completionCheck,
  ];
  return createHash("sha256")
    .update(
      JSON.stringify(fields, (_, value: unknown) =>
        value && typeof value === "object" && !Array.isArray(value)
          ? Object.fromEntries(
              Object.entries(value).sort(([a], [b]) => a.localeCompare(b)),
            )
          : value,
      ),
    )
    .digest("hex");
}
