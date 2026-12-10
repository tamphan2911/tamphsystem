const assets = "/course-materials/desktop-setup";

export const desktopImage = (file: string, en: string, vi: string) =>
  [en, vi].map((alt) => {
    const url = `${assets}/${file}.webp`;
    return `[![${alt}](${url})](${url})\n\n*${alt}*`;
  }) as [string, string];

export type DesktopGuide = {
  key: string;
  title: string;
  titleVi: string;
  content: string;
  contentVi: string;
  estimatedMinutes: number;
};

export function desktopGuide(
  key: string,
  title: [string, string],
  minutes: number,
  content: string,
  contentVi: string,
): DesktopGuide {
  return {
    key,
    title: title[0],
    titleVi: title[1],
    estimatedMinutes: minutes,
    content: content.trim(),
    contentVi: contentVi.trim(),
  };
}
