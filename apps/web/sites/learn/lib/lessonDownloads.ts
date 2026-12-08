const practiceFile =
  /^\/course-materials\/practice\/[a-z0-9-]+\/[a-z0-9-]+\.(?:arff|csv|json|jsonl|parquet|rds|tsv|txt|xls|xlsx)$/;

export function isLessonPracticeFile(path?: string) {
  return !!path && practiceFile.test(path);
}
