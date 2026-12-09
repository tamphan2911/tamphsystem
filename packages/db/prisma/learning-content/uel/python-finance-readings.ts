import manifest from "./python-finance-readings.json";

export const pythonFinanceCourseId = "financial-software-python";

export const pythonFinanceReadingBook = {
  kind: "guide",
  author: manifest.book.author,
  title: manifest.book.title,
  details: ["1st ed.", "ấn bản 1"],
} as const;

export const pythonFinanceReadings = manifest.guides.map((guide) => ({
  moduleId: `${pythonFinanceCourseId}-${guide.module}`,
  sessions: guide.sessions,
  label: [guide.title.en, guide.title.vi] as const,
  href: `/course-materials/further-reading/python-finance-${guide.slug}.pdf`,
  source: new URL(guide.references[0]!.path, manifest.book.url).href,
}));

export function pythonFinanceReadingsForSession(
  moduleId: string,
  sessionId: string,
) {
  const prefix = `${moduleId}-`;
  if (!sessionId.startsWith(prefix)) return [];
  const key = sessionId.slice(prefix.length);
  return pythonFinanceReadings.filter(
    (reading) => reading.moduleId === moduleId && reading.sessions.includes(key),
  );
}
