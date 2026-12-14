export type Signal =
  | "missing-en"
  | "missing-vi"
  | "short-en"
  | "short-vi"
  | "undivided"
  | "answer-count-mismatch";
type Measure = {
  words: number;
  headings: number;
  answers: number;
  runnableBlocks: number;
};

export function lessonQuality(row: {
  counted: boolean;
  en: Measure;
  vi: Measure;
  hasEnTitle: boolean;
  hasViTitle: boolean;
  hasEnContent: boolean;
  hasViContent: boolean;
  isIntro: boolean;
}) {
  const flags: Signal[] = [];
  if (row.counted) {
    const sparse = (part: Measure) =>
      part.words < 140 && !part.answers && !part.runnableBlocks;
    if (!row.hasEnContent || !row.hasEnTitle) flags.push("missing-en");
    else if (sparse(row.en)) flags.push("short-en");
    if (!row.hasViContent || !row.hasViTitle) flags.push("missing-vi");
    else if (sparse(row.vi)) flags.push("short-vi");
    if (row.isIntro && (row.en.headings < 2 || row.vi.headings < 2))
      flags.push("undivided");
  }
  if (row.en.answers !== row.vi.answers) flags.push("answer-count-mismatch");
  return flags;
}

export function localResource(url: string) {
  if (!url.startsWith("/course-materials/")) return;
  try {
    const path = decodeURIComponent(url.split(/[?#]/, 1)[0]!);
    if (path.includes("\\") || path.split("/").includes("..")) return;
    return path;
  } catch {
    return;
  }
}
