import data from "./bike-data.json";
import { p, panel, value } from "../lesson-figures/model";

type RideDay = readonly [
  date: string,
  temp: number,
  weather: number,
  workday: number,
  count: number,
];
export const bikeDays = data.rows as unknown as readonly RideDay[];
export const bikeCitation = data.source;
export const bikeCsv =
  "/course-materials/practice/data-mining/bike-sharing-daily-2011-12.csv";
export const weatherLabels = [
  p("Clear or partly cloudy", "Quang hoặc ít mây"),
  p("Mist/cloudy", "Sương hoặc nhiều mây"),
  p("Light rain or snow group", "Nhóm mưa nhẹ hoặc tuyết"),
] as const;

export function filteredBike(year: "all" | "2011" | "2012") {
  return year === "all"
    ? bikeDays
    : bikeDays.filter(([date]) => date.startsWith(year));
}

export function histogram(
  rows: readonly RideDay[],
  width: 500 | 1000 | 2000,
  density: boolean,
) {
  const counts = Array.from({ length: 10000 / width }, () => 0);
  for (const row of rows) {
    const index = Math.floor(row[4] / width);
    if (row[4] < 0 || index >= counts.length)
      throw new Error("Rentals outside the chart domain");
    counts[index]!++;
  }
  return counts.map((count, index) => ({
    low: index * width,
    high: (index + 1) * width,
    count,
    height: density ? (100 * count * 1000) / (rows.length * width) : count,
  }));
}

const rentalTicks = [0, 2000, 4000, 6000, 8000, 10000].map(
  (n) => [n, value(String(n))] as const,
);
const rentalAxis = p("Rentals per observed day", "Lượt thuê trong mỗi ngày");
export function histogramPlot(
  year: "all" | "2011" | "2012",
  width: 500 | 1000 | 2000,
  density: boolean,
) {
  const rows = filteredBike(year);
  const bins = histogram(rows, width, density);
  const allHeights = (["all", "2011", "2012"] as const)
    .flatMap((group) => histogram(filteredBike(group), width, density))
    .map((bin) => bin.height);
  return {
    bins,
    n: rows.length,
    plot: panel(
      [
        rentalAxis,
        density
          ? p("% of days per 1,000 rentals", "% số ngày trên mỗi 1.000 lượt")
          : p("Observed days", "Số ngày quan sát"),
      ],
      { rects: bins.map(({ low, high, height }) => [low, high, 0, height, 0]) },
      {
        xDomain: [0, 10000],
        xTicks: rentalTicks,
        yDomain: [0, Math.ceil(Math.max(...allHeights) * 1.08)],
      },
      p("Distribution of daily bike rentals", "Phân bố lượt thuê xe theo ngày"),
      "bin-density",
    ).plot,
  };
}

export function scatterPlot(
  year: "all" | "2011" | "2012",
  weather: 0 | 1 | 2 | 3,
) {
  const rows = filteredBike(year).filter(
    (row) => !weather || row[2] === weather,
  );
  const xMean = rows.reduce((sum, row) => sum + row[1], 0) / rows.length;
  const yMean = rows.reduce((sum, row) => sum + row[4], 0) / rows.length;
  const cross = rows.reduce(
    (sum, row) => sum + (row[1] - xMean) * (row[4] - yMean),
    0,
  );
  const sx = rows.reduce((sum, row) => sum + (row[1] - xMean) ** 2, 0);
  const sy = rows.reduce((sum, row) => sum + (row[4] - yMean) ** 2, 0);
  const r = sx > 0 && sy > 0 ? cross / Math.sqrt(sx * sy) : null;
  return {
    n: rows.length,
    r,
    plot: panel(
      [
        p("Normalized temperature index", "Chỉ số nhiệt độ chuẩn hóa"),
        rentalAxis,
      ],
      {
        points: rows.map((row) => ({ at: [row[1], row[4]], tone: row[2] - 1 })),
      },
      {
        xDomain: [0, 1],
        yDomain: [0, 10000],
        yTicks: rentalTicks,
        legend: weatherLabels,
      },
      p("Temperature and bike rentals", "Nhiệt độ và lượt thuê xe"),
      "scatter",
    ).plot,
  };
}

export const bikeWeather = weatherLabels.map((label, i) => {
  const rows = bikeDays.filter((r) => r[2] === i + 1);
  const sum = rows.reduce((acc, r) => acc + r[4], 0);
  return { label, days: rows.length, sum, mean: sum / rows.length };
});

export const bikeOctober = bikeDays.filter(([date]) =>
  date.startsWith("2012-10-"),
);
