import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { bilingual, calculationClinic, note } from "../economics-sessions";
import type { SolutionStyle } from "../worked-solutions";
import { buildEconomicsQuiz } from "../microeconomics";
import { economicsReadingForSession } from "../economics-assigned-readings";
import { macroLabs, macroVideos } from "./activities";
import { macroCalculations, type MacroChapterKey } from "./calculations";
import { macroFoundations } from "./foundations";
import { macroOverviewBody, overviewReadings } from "./overview-readings";
import { macroOutcomes } from "./outcomes";
import { macroPolicy } from "./policy";
import { macroWorkshops } from "./workshops";

export const macroCaseFirstDescription = {
  description:
    "A first-year course based on UEL’s Macroeconomics syllabus. Measure output, prices, and employment, then analyze fiscal policy, money and banking, IS–LM, inflation, and the open economy. Start with numerical examples and test your reasoning in interactive diagrams. Introductory microeconomics and basic algebra are recommended; no programming is required.",
  descriptionVi:
    "Khóa học năm nhất theo đề cương Kinh tế vĩ mô của Trường Đại học Kinh tế - Luật. Đo sản lượng, giá và việc làm, sau đó phân tích tài khóa, tiền tệ và ngân hàng, IS–LM, lạm phát và kinh tế mở. Bắt đầu bằng ví dụ số rồi kiểm tra lập luận với đồ thị tương tác. Nên học vi mô nhập môn và biết đại số cơ bản; không cần lập trình.",
};

export const macroeconomics = {
  id: "macroeconomics-1",
  title: "Macroeconomics I",
  titleVi: "Kinh tế vĩ mô 1",
  level: "BASIC" as const,
  learnIcon: "macroeconomics",
  description:
    "Study the foundations of macroeconomics with OpenStax's Principles of Macroeconomics 3e. Learn to measure output, prices, and employment, then explain spending, fiscal and monetary policy, inflation, and the open economy. Each section teaches definitions and mechanisms before examples, with ungraded chapter practice before the timed review. No programming is required.",
  descriptionVi:
    "Học các nền tảng kinh tế vĩ mô dựa trên giáo trình Principles of Macroeconomics 3e của OpenStax. Bắt đầu từ cách đo sản lượng, giá cả và việc làm, sau đó tìm hiểu chi tiêu, chính sách tài khóa và tiền tệ, lạm phát và kinh tế mở. Mỗi phần giải thích khái niệm và cơ chế trước ví dụ, có bài luyện tập không tính điểm trước bài ôn tập có giới hạn thời gian. Không cần lập trình.",
};

const chapters = [...macroFoundations, ...macroPolicy, ...macroOutcomes];

export function buildMacroeconomics(style: SolutionStyle = "worked") {
  return chapters.map((chapter, i) => {
    const { key, title } = chapter;
    const models = macroCalculations[key];
    const lessons = chapter.chapters.map(
      ([id, title, explanation, example, check, right, a, b], position) => {
        const choices = [right, a, b];
        const correct = (2 * i + position) % choices.length;
        const overview =
          key === "overview" && (id === "indicators" || id === "shocks")
            ? id
            : undefined;
        [choices[0], choices[correct]] = [choices[correct]!, choices[0]!];
        return note(
          id,
          title,
          bilingual((lang) =>
            overview
              ? macroOverviewBody(overview, lang)
              : [
                  explanation[lang],
                  lang ? "## Ví dụ từng bước" : "## Worked example",
                  example[lang],
                  economicsReadingForSession("macro", key, id, lang),
                ]
                  .filter(Boolean)
                  .join("\n\n"),
          ),
          check,
          choices,
          {
            correct,
            explanation: overview
              ? overviewReadings[overview].explanation
              : undefined,
          },
        );
      },
    );
    const [firstLab, ...extraLabs] = macroLabs[key];
    const watch = macroVideos[key];
    const [orientation, caseStudy] = macroWorkshops[key];
    // The short quiz rehearses one model before the broader practice and section review.
    const checkpoint = buildEconomicsQuiz(
      `macroeconomics-1-${key}`,
      "checkpoint",
      ["Calculation checkpoint", "Bài kiểm tra phép tính"],
      [models[0]!],
      13,
      i + 19,
    );
    const sequence = [
      lessons[0]!,
      orientation!,
      lessons[1]!,
      ...(watch && key !== "islm" && key !== "inflation" ? [watch] : []),
      calculationClinic(models[0]!, "guided-calculation-a", 2 + i, style),
      lessons[2]!,
      ...(watch && (key === "islm" || key === "inflation") ? [watch] : []),
      ...(key === "inflation"
        ? [lessons[3]!, firstLab!]
        : [firstLab!, lessons[3]!]),
      ...extraLabs,
      calculationClinic(models[1]!, "guided-calculation-b", 11 + i, style),
    ];
    const quiz = buildEconomicsQuiz(
      `macroeconomics-1-${key}`,
      "practice",
      ["Practice: " + title[0], "Luyện tập: " + title[1]],
      models,
      18,
      i + 3,
    );
    return { key, title, sequence, checkpoint, caseStudy: caseStudy!, quiz };
  });
}

const extraTerms: Record<
  MacroChapterKey,
  readonly (readonly [Bilingual, Bilingual])[]
> = {
  overview: [
    [
      ["Recessionary gap", "Chênh lệch suy thoái"],
      [
        "Actual real output is below sustainable potential output.",
        "Sản lượng thực tế thấp hơn sản lượng tiềm năng bền vững.",
      ],
    ],
    [
      ["Long-run aggregate supply", "Tổng cung dài hạn"],
      [
        "In the textbook AD–AS model it is vertical at potential output.",
        "Trong AD–AS giáo trình, đường này thẳng đứng tại sản lượng tiềm năng.",
      ],
    ],
  ],
  measurement: [
    [
      ["GNI", "GNI"],
      [
        "GDP plus net primary income from abroad.",
        "GDP cộng thu nhập sơ cấp ròng từ nước ngoài.",
      ],
    ],
    [
      ["Participation rate", "Tỷ lệ tham gia"],
      [
        "Labor force as a share of the relevant working-age population.",
        "Lực lượng lao động tính theo tỷ lệ dân số trong độ tuổi xét.",
      ],
    ],
  ],
  expenditure: [
    [
      ["MPC", "MPC"],
      [
        "The extra consumption per additional unit of disposable income.",
        "Tiêu dùng tăng thêm trên mỗi đơn vị thu nhập khả dụng tăng.",
      ],
    ],
    [
      ["Equilibrium expenditure", "Chi tiêu cân bằng"],
      [
        "Planned purchases equal output, without an unplanned inventory change.",
        "Chi tiêu dự kiến bằng sản lượng, tồn kho không biến động ngoài dự kiến.",
      ],
    ],
  ],
  fiscal: [
    [
      ["Lump-sum tax", "Thuế khoán"],
      [
        "A tax amount that does not vary with the current level of income in the model.",
        "Khoản thuế không đổi theo mức thu nhập hiện tại trong mô hình.",
      ],
    ],
    [
      ["Public debt", "Nợ công"],
      [
        "The stock of liabilities owed at a point in time, rather than a period deficit.",
        "Tồn lượng nợ phải trả tại một thời điểm, khác thâm hụt trong kỳ.",
      ],
    ],
  ],
  money: [
    [
      ["Excess reserves", "Dự trữ vượt mức"],
      [
        "A bank's reserves above the level it is required to hold.",
        "Dự trữ của ngân hàng cao hơn mức bắt buộc.",
      ],
    ],
    [
      ["Real balances", "Số dư tiền thực"],
      [
        "Nominal money divided by the price level in the model.",
        "Lượng tiền danh nghĩa chia cho mức giá trong mô hình.",
      ],
    ],
  ],
  islm: [
    [
      ["Money-market equilibrium", "Cân bằng thị trường tiền tệ"],
      [
        "Demand for real money balances equals their supply.",
        "Cầu số dư tiền thực bằng cung.",
      ],
    ],
    [
      ["Crowding out", "Lấn át"],
      [
        "Part of a fiscal expansion is offset by a rise in interest and reduced investment.",
        "Một phần tác động tài khóa mở rộng bị bù trừ bởi lãi suất tăng và đầu tư giảm.",
      ],
    ],
  ],
  inflation: [
    [
      ["Disinflation", "Giảm tốc lạm phát"],
      [
        "Prices still increase when the positive inflation rate declines.",
        "Giá vẫn tăng khi tỷ lệ lạm phát dương giảm.",
      ],
    ],
    [
      ["Stagflation", "Đình lạm"],
      [
        "Weak activity and high inflation occur at the same time.",
        "Hoạt động kinh tế yếu cùng lúc với lạm phát cao.",
      ],
    ],
  ],
  open: [
    [
      ["Peg", "Neo tỷ giá"],
      [
        "The monetary authority commits to defend a stated exchange rate or a band.",
        "Cơ quan tiền tệ cam kết bảo vệ một tỷ giá hoặc biên độ đã nêu.",
      ],
    ],
    [
      ["Devaluation", "Phá giá"],
      [
        "An official reduction in the domestic currency's value under a fixed-rate regime.",
        "Hạ giá chính thức đồng nội tệ dưới cơ chế tỷ giá cố định.",
      ],
    ],
  ],
};

export function macroAssessmentData(key: MacroChapterKey, index: number) {
  const chapter = chapters.find((row) => row.key === key);
  if (!chapter) throw new Error(`Unknown Macroeconomics chapter: ${key}`);
  const terms = [
    ...extraTerms[key].slice(0, 1),
    ...chapter.chapters.map(
      ([, title, explanation]) =>
        [
          title,
          bilingual((lang) => explanation[lang].split(/(?<=[.?!])\s/u)[0]!),
        ] as const,
    ),
    ...extraTerms[key].slice(1),
  ];
  const applied = [2 * index + 24, 2 * index + 43].flatMap(
    (batch) =>
      buildEconomicsQuiz(
        `macroeconomics-1-${key}`,
        `exam-${batch}`,
        ["", ""],
        macroCalculations[key],
        0,
        batch,
      ).questions,
  );
  return { terms, applied };
}
