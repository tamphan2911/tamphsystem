import type { LocalText, ResearchField } from "./fields";
export { rankedPapers } from "./rankedPapersData";

export const journalRanking = {
  edition: 2025,
  url: "https://abdc.edu.au/abdc-journal-quality-list/",
} as const;

export const studySettings = {
  VN: ["Vietnam", "Việt Nam"],
  "VN policy": ["Vietnam-focused policy analysis", "Phân tích chính sách về Việt Nam"],
  "VN+TH": ["Vietnam and Thailand", "Việt Nam và Thái Lan"],
  "VN+World": ["International sample including Vietnam", "Mẫu quốc tế có Việt Nam"],
  US: ["United States", "Hoa Kỳ"],
  BE: ["Belgium", "Bỉ"],
  CH: ["Switzerland", "Thụy Sĩ"],
  DE: ["Germany", "Đức"],
  FR: ["France", "Pháp"],
  CN: ["China", "Trung Quốc"],
  BR: ["Brazil", "Brazil"],
  IN: ["India", "Ấn Độ"],
  BD: ["Bangladesh", "Bangladesh"],
  KE: ["Kenya", "Kenya"],
  GH: ["Ghana", "Ghana"],
  Denmark: ["Denmark", "Đan Mạch"],
  China: ["China", "Trung Quốc"],
  India: ["India", "Ấn Độ"],
  "East Asia and Latin America": ["East Asia and Latin America", "Đông Á và Mỹ Latinh"],
  International: ["International benchmark", "Tham khảo quốc tế"],
  "Multiple countries": ["Multiple countries", "Nhiều quốc gia"],
  Theory: ["Theoretical benchmark", "Nghiên cứu lý thuyết tham khảo"],
} as const satisfies Record<string, LocalText>;

type StudySetting = keyof typeof studySettings;
export type RankedPaper = {
  doi: string;
  title: string;
  authors: string[];
  year: number;
  onlineYear?: number;
  journal: string;
  issn: string;
  rank: "A" | "A*";
  setting: StudySetting;
  direction: LocalText;
  vietnamPrompt: LocalText;
  evidence?: LocalText;
};

export type PaperGroup = { label: LocalText; papers: RankedPaper[] };
export const rankedPapersHref = (field: ResearchField) =>
  `/use-cases/${field}/papers`;

export function isVietnamPaper(paper: RankedPaper) {
  return paper.setting === "VN" || paper.setting === "VN policy" ||
    paper.setting === "VN+TH" || paper.setting === "VN+World";
}
