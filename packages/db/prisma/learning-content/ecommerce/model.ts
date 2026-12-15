import type { CourseLevel, LearnProgram } from "@prisma/client";
import type { Text } from "../coding-companions";
import type { ReadingPractice } from "../reading-structure";

export const p = (en: string, vi: string): Text => [en, vi];
export type Ref = readonly [Text, string];
export type CommerceUnit = {
  key: string;
  title: Text;
  outcome: Text;
  reading: Ref;
  readingFocus: Text;
  concepts: readonly { key: string; title: Text; theory: Text; figure?: string }[];
  orientation?: Text;
  example: Text;
  practice: ReadingPractice;
  transfer: ReadingPractice;
  sources?: readonly Ref[];
  lab?: string;
  decisions: readonly Decision[];
  assessment?: MetricAssessment;
};
export type MetricAssessment = {
  parameters: Text;
  prompt: Text;
  limitation: { right: Text; wrong: Text };
  compute: (scenario: number) => {
    inputs: readonly number[]; value: number; distractors: readonly [number, number, number];
    audit: { right: Text; wrong: Text };
  };
};
export type Decision = {
  case: Text;
  questions: readonly [Question, Question, Question];
};
export type Question = { ask: Text; right: Text; wrong: readonly [Text, Text, Text] };
export const q = (ask: Text, right: Text, ...wrong: Question["wrong"]): Question => ({ ask, right, wrong });
export type CommerceCourse = {
  id: string;
  title: Text;
  description: Text;
  icon: string;
  level: CourseLevel;
  programs: LearnProgram[];
  textbook: { title: string; author: string; edition: Text; url: string };
  units: CommerceUnit[];
  project?: Text;
};

export const publisher = "https://openstax.org/books/introduction-business/pages/";
export const introBusiness = {
  title: "Introduction to Business",
  author: "Lawrence J. Gitman et al. · OpenStax, Rice University",
  edition: p("2018 original edition · CC BY 4.0", "Ấn bản gốc năm 2018 · CC BY 4.0"),
  url: "https://openstax.org/details/books/introduction-business",
};

export const law = "https://congbao.chinhphu.vn/van-ban/luat-so-122-2025-qh15-468683/61714.htm";
export const decree = "https://vanban.chinhphu.vn/?docid=218747&pageid=27160&typegroupid=4";
export const oecd = "https://www.oecd.org/en/publications/2025/10/the-2025-oecd-definition-of-e-commerce-and-guidelines-for-interpretation_3e7e5a61.html";
export const moit = "https://moit.gov.vn/tin-tuc/cuc-thuong-mai-dien-tu-va-kinh-te-so-tong-ket-cong-tac-nam-2025-va-trien-khai-nhiem-vu-nam-2026.html";
export const moduleId = (c: string, u: string) => `${c}-${u}`;
export const commercePdf = (u: string) => `/course-materials/further-reading/commerce-${u}.pdf`;
export const commerceHref = (c: string, u: string, session: string) => `/courses/${c}/sessions/${moduleId(c, u)}-${session}`;

export const bilingual = [0, 1] as const;
