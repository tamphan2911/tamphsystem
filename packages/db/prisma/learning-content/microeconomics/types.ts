export type LocalText = readonly [en: string, vi: string];

export type Concept = {
  key: string;
  title: LocalText;
  explanation: LocalText;
  worked: LocalText;
  practice: LocalText;
  check: { question: LocalText; choices: readonly LocalText[]; answer: number };
  figure?: string;
};

export function concept(
  key: string,
  title: LocalText,
  explanation: LocalText,
  worked: LocalText,
  practice: LocalText,
  question: LocalText,
  choices: readonly LocalText[],
  answer: number,
  figure?: string,
): Concept {
  return {
    key,
    title,
    explanation,
    worked,
    practice,
    check: { question, choices, answer },
    figure,
  };
}

export type ChapterContent = {
  key: string;
  title: LocalText;
  goals: LocalText;
  reference: readonly [label: string, url: string];
  concepts: readonly Concept[];
};

export const mit =
  "https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/pages";
export const openstax =
  "https://openstax.org/books/principles-microeconomics-3e/pages";
