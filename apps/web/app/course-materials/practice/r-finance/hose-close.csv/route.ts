import { marketCsv } from "@repo/db/prisma/learning-content/market-snapshots";

export const dynamic = "force-static";

export function GET() {
  return new Response(marketCsv(), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="hose-close.csv"',
    },
  });
}
