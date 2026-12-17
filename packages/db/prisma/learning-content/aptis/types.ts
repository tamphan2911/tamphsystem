export type Choice = {
  prompt: string;
  options: string[];
  correct: number; // zero-based
  explanation: string;
};

export type ResponseTask = {
  prompt: string;
  model: string;
  review: string;
  words?: [number, number];
  prepSeconds?: number;
  speakSeconds?: number;
};

export type Block = {
  title: string;
  text?: string;
  images?: { src: string; alt: string }[];
  audio?: { plays: 1 | 2; prepSeconds?: number; lines: { voice: number; text: string }[] };
} & ({ questions: Choice[]; responses?: never } | { responses: ResponseTask[]; questions?: never });

export type Paper = {
  id: string;
  title: string;
  titleVi: string;
  minutes: number;
  blocks: Block[];
};

export type Skill = "core" | "reading" | "listening" | "writing" | "speaking";
