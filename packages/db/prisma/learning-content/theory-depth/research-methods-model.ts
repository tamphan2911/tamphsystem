import { p, type FigureText } from "../lesson-figures/model";
import { modelNote, sectionDepth } from "./model";

export const r = modelNote;
export const creswell = (chapter: string) => [
  `Creswell and Creswell, Research Design, 5e, ${chapter}`,
  "https://www.sagepub.com/shop/buy-a-book/research-design-5-255675",
] as const;

type Note = ReturnType<typeof r>;
const Course = "research-methods-finance-banking";
const workshop = { type: "LESSON_WORKSHOP" } as const;
const interactive = { type: "LESSON_INTERACTIVE" } as const;
const video = { type: "LESSON_VIDEO" } as const;
type Item = readonly [string, Note, ("workshop" | "video" | "interactive" | { figure: string })?];
type Studio = readonly [string, Note, FigureText, FigureText];

export function researchSection(
  key: string,
  opening: readonly [id: string, note: Note, example: FigureText, check: FigureText, reference: readonly [string, string]],
  items: readonly Item[],
  studios: readonly Studio[],
) {
  const [id, note, example, check, reference] = opening;
  return sectionDepth(Course, key, [
    [id, note, { openingReading: { title: note[0], example, check, reference } }],
    ...items.map(([name, lesson, kind]) => [name, lesson,
      kind === "workshop" ? workshop : kind === "video" ? video : kind === "interactive" ? interactive : kind,
    ] as const),
    ...studios.flatMap(([name, lesson, predict, task]) => {
      const prefix = `study-studios-v1-research-${name}`;
      return [
        [`${prefix}-reading`, lesson] as const,
        [`${prefix}-lab`, [p("Predict before changing the input", "Dự đoán trước khi đổi đầu vào"), predict, lesson[2]], interactive] as const,
        [`${prefix}-practice`, [p("Use the result to defend a decision", "Dùng kết quả để bảo vệ quyết định"), task, lesson[2]], workshop] as const,
      ];
    }),
  ]);
}
