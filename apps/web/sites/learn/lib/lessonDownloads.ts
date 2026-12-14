const practiceFile =
  /^\/course-materials\/practice\/[a-z0-9-]+\/[a-z0-9-]+\.(?:arff|csv|ipynb|json|jsonl|parquet|py|r|rds|tsv|txt|xls|xlsx)$/;
const webSourceDownload =
  /^\/course-materials\/practice\/web-design-and-security\/(?:[a-z0-9-]+\.(?:html|css|mjs)|semantic-route\.svg|directory-notices(?:-empty)?\.xml)\.txt$/;
const webCapstoneDownload =
  /^\/course-materials\/practice\/web-design-and-security\/directory-capstone-(?:starter|solution)-(?:en|vi)\.zip$/;
const sqlPracticeFile =
  /^\/course-materials\/practice\/sql\/(?:[a-z0-9-]+-(?:starter|solution)|settlement-plans)-(?:en|vi)\.sql$/;
const savingsProjectFile =
  /^\/course-materials\/python-finance\/savings-capstone\/(?:(?:vi\/)?(?:reference\/)?savings_(?:app|core)\.py|test_savings\.py|acceptance_cases\.csv)$/;
const rFinanceFigure =
  /^\/course-materials\/practice\/r-finance\/(?:series|viz)-[a-z0-9-]+\.png$/;
const dataVizGalleryFigure =
  /^\/course-materials\/practice\/data-visualization\/gallery-[a-z0-9-]+-(?:en|vi)\.webp$/;
const desktopSetupFigure =
  /^\/course-materials\/desktop-setup\/[a-z0-9-]+\.webp$/;

export function isLessonPracticeFile(path?: string) {
  return (
    !!path &&
    (practiceFile.test(path) ||
      webSourceDownload.test(path) ||
      webCapstoneDownload.test(path) ||
      sqlPracticeFile.test(path) ||
      savingsProjectFile.test(path))
  );
}

export function isLessonPracticeFigure(path: string) {
  return (
    rFinanceFigure.test(path) ||
    dataVizGalleryFigure.test(path) ||
    desktopSetupFigure.test(path)
  );
}
