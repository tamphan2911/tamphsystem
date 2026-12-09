const tickers = ["VNM", "FPT", "VIC"] as const;

// Historical unadjusted closing prices in VND per share, not intraday quotes.
export const rHoseClose = {
  id: "r-hose-close",
  courseId: "financial-software-r",
  tickers,
  sources: Object.fromEntries(
    tickers.map((ticker) => [
      ticker,
      `https://web.stockbiz.vn/Stocks/${ticker}/HistoricalQuotes.aspx`,
    ]),
  ),
  rows: [
    ["2026-11-27", 52500, 44600, 235000],
    ["2026-11-30", 54000, 46300, 230000],
    ["2026-12-01", 54000, 45600, 237000],
    ["2026-12-02", 54300, 45100, 237700],
    ["2026-12-03", 55200, 45600, 236000],
    ["2026-12-04", 54500, 46800, 236000],
    ["2026-12-07", 55300, 47250, 237500],
    ["2026-12-08", 54900, 47850, 238500],
  ] as const satisfies readonly (readonly [string, number, number, number])[],
};

export const marketSnapshots = [rHoseClose];

export function marketClose(vnd: number) {
  return (Math.round(vnd / 100) / 10).toFixed(1);
}

export function marketCsv() {
  return [
    "date,ticker,close_thousand_vnd",
    ...rHoseClose.rows.flatMap(([date, ...prices]) =>
      tickers.map((ticker, i) =>
        [date, ticker, marketClose(prices[i]!)].join(","),
      ),
    ),
    "",
  ].join("\n");
}

export function marketExpiry(date: string) {
  const [year, month, day] = date.split("-").map(Number) as [
    number,
    number,
    number,
  ];
  const end = new Date(Date.UTC(year, month + 2 + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month + 2, Math.min(day, end)))
    .toISOString()
    .slice(0, 10);
}

export function marketFreshness(courseId: string, now = new Date()) {
  const snapshots = marketSnapshots.filter(
    (snapshot) => snapshot.courseId === courseId,
  );
  const dates = snapshots.map(({ rows }) => rows.at(-1)![0]).sort();
  const oldest = dates[0];
  if (!oldest) return null;
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const today = `${parts.year}-${parts.month}-${parts.day}`;
  const expires = marketExpiry(oldest);
  return { asOf: oldest, expires, stale: today >= expires, snapshots };
}

export function marketRefreshPrompt(
  courseId: string,
  title: string,
  status: NonNullable<ReturnType<typeof marketFreshness>>,
) {
  return [
    `Refresh Vietnam market data for Learning Hub course "${title}" (${courseId}). The oldest current snapshot ends on ${status.asOf}.`,
    ...status.snapshots.map(
      (s) =>
        `- ${s.id}: ${s.tickers.join(", ")}. Sources: ${Object.values(s.sources).join(", ")}.`,
    ),
    "Use the latest completed HOSE trading sessions from a verified, redistributable source. Record the last trading date and price convention. Keep stock prices to one decimal in thousand VND and distinguish hypothetical positions and simulations from observed quotes.",
    "Update the shared snapshot, downloads, examples, figures, worked calculations, R/Python outputs, practice, exercises, question banks and grading keys in both languages. Check the effects of corporate actions, preserve instructor edits and frozen attempts, and keep the assessment blueprint and rotation capacity.",
    "Verify calculations and downloads, then commit and push to main.",
  ].join("\n");
}
