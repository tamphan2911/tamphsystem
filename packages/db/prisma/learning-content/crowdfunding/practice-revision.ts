import type { t } from "./model";

type Text = ReturnType<typeof t>;
type Rewrite = { before: Text; after: Text };
export type PracticeRevision = Rewrite & { key: string; answer?: Rewrite };

export function rewriteCrowdPractice(
  body: string,
  revision: PracticeRevision,
  lang: 0 | 1,
) {
  const edits = [revision, ...(revision.answer ? [revision.answer] : [])];
  return edits.reduce((content, { before, after }) => {
    if (content.split(before[lang]).length !== 2)
      throw new Error(`Expected one stock practice passage: ${revision.key}`);
    return content.replace(before[lang], () => after[lang]);
  }, body);
}
