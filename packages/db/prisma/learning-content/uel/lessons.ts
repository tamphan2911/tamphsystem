import { bilingual, note, video } from "../economics-sessions";
import { studioNumber, studioReading, studioSessions } from "../studios/model";
import {
  readingBody,
  readingLimitsHeading,
  type Locale,
} from "../reading-structure";
import type { ModuleMaterial, Outline, Text, Topic } from "./types";

export function conceptReading(
  topic: Topic,
  lang: Locale,
  further?: string,
  visual?: string,
) {
  return readingBody(
    {
      concept: topic.definition[lang],
      method: topic.mechanism[lang],
      worked: topic.example[lang],
      visual,
      variation: topic.boundary[lang],
      variationHeading: topic.boundaryHeading ?? readingLimitsHeading,
      practice: [
        bilingual((locale) =>
          [
            topic.transfer[locale],
            locale
              ? "Đề xuất một phép kiểm tra bằng dữ liệu hoặc tài liệu. Nêu kết quả nào sẽ khiến bạn xem lại kết luận."
              : "Propose one check using data or documentation. Say what result would make you reconsider the conclusion.",
          ].join("\n\n"),
        ),
        topic.evidence,
      ],
      further,
    },
    lang,
  );
}

export function orientationReading(
  outline: Outline,
  material: ModuleMaterial,
  index: number,
  lang: Locale,
  further?: string,
) {
  const topic = material.topics[0]!;
  const [scenario, deliverable] = material.case;
  const scope = outline.chapters[index]![2];
  return readingBody(
    {
      concept: [
        scope[lang],
        topic.definition[lang],
        index === 0
          ? `**${lang ? "Kiến thức chuẩn bị" : "Prerequisites"}:** ${outline.prerequisite[lang]}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      method: topic.mechanism[lang],
      worked: topic.example[lang],
      variation: topic.boundary[lang],
      variationHeading: topic.boundaryHeading ?? readingLimitsHeading,
      practice: [
        bilingual((locale) =>
          [scenario[locale], deliverable[locale]].join("\n\n"),
        ),
        bilingual((locale) =>
          [
            locale
              ? "Một hồ sơ đạt yêu cầu cần có cả quyết định lẫn căn cứ. Dùng câu hỏi kiểm chứng sau để rà soát trước khi nộp:"
              : "A defensible brief needs both a decision and a reason. Audit your draft against this standard before submitting:",
            material.case[2][locale],
          ].join("\n\n"),
        ),
      ],
      further,
    },
    lang,
  );
}

function problemOptions(topic: Topic, other: Topic, correct: number) {
  const options = [topic.distractor, other.decision];
  options.splice(correct, 0, topic.decision);
  return options;
}

function topicLessons(
  topic: Topic,
  other: Topic,
  index: number,
  structured?: boolean,
) {
  const correct = index % 3;
  const options = problemOptions(topic, other, correct);
  const decision = bilingual((lang) =>
    lang
      ? `Với tình huống sau, nên làm gì? ${topic.transfer[1]}`
      : `What should the analyst do in this case? ${topic.transfer[0]}`,
  );
  return [
    note(
      `${topic.key}-concept`,
      topic.title,
      bilingual((lang) =>
        structured
          ? conceptReading(topic, lang)
          : [
              `## ${lang ? "Khái niệm và phạm vi" : "Definition and scope"}\n\n${topic.definition[lang]}`,
              `## ${lang ? "Cơ chế" : "How it works"}\n\n${topic.mechanism[lang]}`,
              topic.evidence[lang] === topic.mechanism[lang]
                ? ""
                : `## ${lang ? "Dấu hiệu để kiểm tra" : "Evidence to look for"}\n\n${topic.evidence[lang]}`,
            ]
              .filter(Boolean)
              .join("\n\n"),
      ),
      decision,
      options,
      { correct, minutes: 7 + (index % 3) },
    ),
    note(
      `${topic.key}-worked`,
      bilingual(
        (lang) =>
          `${lang ? "Phân tích ví dụ" : "Worked example"}: ${topic.title[lang]}`,
      ),
      bilingual((lang) =>
        [
          `## ${lang ? "Đọc tình huống" : "Read the case"}\n\n${topic.example[lang]}`,
          `## ${lang ? "Khi nào cách này không phù hợp?" : "When does the method break?"}\n\n${topic.boundary[lang]}`,
          lang
            ? "Chỉ ra một điều kiện đã được đáp ứng trong ví dụ và một điều kiện cần kiểm tra trước khi dùng kết quả."
            : "Identify one condition the case satisfies and one to verify before relying on the result.",
        ].join("\n\n"),
      ),
      bilingual((lang) =>
        lang
          ? `Cần tránh quyết định nào trong tình huống sau? ${topic.transfer[1]}`
          : `Which response would be a mistake in this case? ${topic.transfer[0]}`,
      ),
      [topic.decision, topic.distractor, topic.evidence],
      { correct: 1, workshop: true, minutes: 10 },
    ),
    note(
      `${topic.key}-practice`,
      bilingual(
        (lang) => `${lang ? "Thực hành" : "Apply"}: ${topic.title[lang]}`,
      ),
      bilingual((lang) =>
        [
          `## ${lang ? "Tình huống mới" : "New scenario"}\n\n${topic.transfer[lang]}`,
          lang
            ? "Viết quyết định của bạn và nêu bằng chứng cần kiểm tra. Sau đó đối chiếu với cách lập luận bên dưới."
            : "Write a decision and name the evidence you would check. Then compare your reasoning with the approach below.",
          `## ${lang ? "Hướng giải quyết" : "Reasoned response"}\n\n${topic.resolution[lang]}`,
        ].join("\n\n"),
      ),
      decision,
      options,
      { correct, workshop: true, minutes: 12 + (index % 2) * 2 },
    ),
  ];
}

export function moduleLessons(
  outline: Outline,
  material: ModuleMaterial,
  index: number,
) {
  const [key, title, topics] = outline.chapters[index]!;
  const vocab = material.topics.map((topic, i) =>
    topicLessons(
      topic,
      material.topics[(i + 1) % material.topics.length]!,
      i,
      material.structuredReadings,
    ),
  );
  const lab = studioSessions(material.studio);
  if (material.structuredReadings) {
    lab[0]!.content = studioReading(material.studio, 0);
    lab[0]!.contentVi = studioReading(material.studio, 1);
  }
  const [scenario, decision, evidence] = material.case;
  const caseCheck: Text[] = [
    evidence,
    material.topics[0]!.distractor,
    material.topics[1]!.distractor,
  ];
  const capstone = note(
    `${key}-decision-memo`,
    bilingual(
      (lang) =>
        `${lang ? "Hồ sơ tình huống" : "Decision memo"}: ${title[lang]}`,
    ),
    bilingual((lang) =>
      [
        `## ${lang ? "Tóm tắt tình huống" : "Case brief"}\n\n${scenario[lang]}`,
        `## ${lang ? "Nhiệm vụ" : "Deliverable"}\n\n${decision[lang]}`,
        `## ${lang ? "Tiêu chí đối chiếu" : "Review criteria"}\n\n${evidence[lang]}`,
      ].join("\n\n"),
    ),
    bilingual((lang) =>
      lang
        ? `Cách nào kiểm tra được kết luận cho tình huống sau? ${scenario[1]}`
        : `Which evidence would support the recommendation in this case? ${scenario[0]}`,
    ),
    caseCheck,
    { workshop: true, minutes: 20 },
  );
  const source = material.reading;
  const introduction = note(
    `${key}-brief`,
    bilingual((lang) => `${lang ? "Mở đầu" : "Orientation"}: ${title[lang]}`),
    bilingual((lang) =>
      material.structuredReadings
        ? orientationReading(
            outline,
            material,
            index,
            lang,
            source
              ? `[${source[0]}](${source[1]}). ${source[2][lang]}`
              : undefined,
          )
        : [
            index === 0
              ? `**${lang ? "Kiến thức chuẩn bị" : "Prerequisites"}:** ${outline.prerequisite[lang]}`
              : "",
            `## ${lang ? "Trọng tâm" : "Scope"}\n\n${topics[lang]}`,
            `## ${lang ? "Bài toán của chương" : "Section investigation"}\n\n${scenario[lang]}\n\n${decision[lang]}`,
            source
              ? `## ${lang ? "Đọc thêm (tiếng Anh)" : "Further reading (English)"}\n\n[${source[0]}](${source[1]}). ${source[2][lang]}`
              : "",
          ]
            .filter(Boolean)
            .join("\n\n"),
    ),
    bilingual((lang) =>
      lang
        ? `Kết luận phải dựa trên bằng chứng nào? ${scenario[1]}`
        : `What must the recommendation be based on? ${scenario[0]}`,
    ),
    caseCheck,
    { minutes: 8 },
  );
  const notebooks = [
    ...(material.localLab ? [{ ...material.localLab, key: "notebook" }] : []),
    ...(material.localLabs ?? []),
  ].map((local) =>
    note(
      `${key}-${local.key}`,
      local.title,
      bilingual((lang) =>
        [
          `## ${lang ? "Môi trường chạy trên máy" : "Run in a local environment"}\n\n${local.setup[lang]}`,
          `## ${lang ? "Yêu cầu" : "Task"}\n\n${local.task[lang]}`,
          `\`\`\`${local.language}\n${local.code}\n\`\`\``,
          `## ${lang ? "Kiểm tra kết quả" : "Expected result"}\n\n${local.expected[lang]}`,
        ].join("\n\n"),
      ),
      bilingual((lang) =>
        lang
          ? `Khi nào có thể chấp nhận kết quả? ${local.task[1]}`
          : `When can you accept the output? ${local.task[0]}`,
      ),
      [
        local.expected,
        material.topics[0]!.distractor,
        material.topics[1]!.distractor,
      ],
      { workshop: true, minutes: 22 },
    ),
  );
  const film = material.video ? [video(material.video)] : [];
  const r = material.r;
  const rExercise = r
    ? (() => {
        const { studio } = material;
        const [, inputs] = studio.examples[2];
        const expectedOutput = studioNumber(studio.calculate(...inputs), 0);
        const challenge = bilingual((lang) =>
          [
            `## ${lang ? "Bài toán" : "Task"}\n\n${studio.definition[lang]}\n\n${studio.rule[lang]}`,
            ...studio.variables.map(
              (label, i) =>
                `- \`${["a", "b", "c"][i]}\`: ${label[lang]} = ${studioNumber(inputs[i]!, lang)}`,
            ),
            lang
              ? "Hoàn thành phép tính bằng R cơ bản, gán vào `answer` và giữ dòng in kết quả. Không nhập dữ liệu bên ngoài."
              : "Use base R to calculate `answer` and keep the output line. No external input is needed.",
          ].join("\n\n"),
        );
        const startingValues = inputs
          .map((value, i) => `${["a", "b", "c"][i]} <- ${value}`)
          .join("\n");
        const printer =
          'cat(format(round(answer, 4), scientific = FALSE, trim = TRUE, decimal.mark = "."), "\\n", sep = "")';
        const solvedInputs = studio.examples[0][1];
        const solvedValues = solvedInputs
          .map((value, i) => `${["a", "b", "c"][i]} <- ${value}`)
          .join("\n");
        return [
          note(
            `${key}-r-trace`,
            bilingual(
              (lang) =>
                `${lang ? "Đọc mã R" : "Trace the R example"}: ${studio.title[lang]}`,
            ),
            bilingual((lang) =>
              [
                studio.rule[lang],
                `\`\`\`r\n${solvedValues}\n${r}\n${printer}\n\`\`\``,
                `**${lang ? "Kết quả" : "Expected output"}:** \`${studioNumber(studio.calculate(...solvedInputs), 0)}\`.\n\n${studio.interpretation[lang]}`,
              ].join("\n\n"),
            ),
            bilingual((lang) =>
              lang
                ? "Chạy ví dụ chuẩn cho kết quả nào?"
                : "What does the reference example print?",
            ),
            [
              bilingual((lang) =>
                studioNumber(studio.calculate(...solvedInputs), lang),
              ),
              bilingual((lang) =>
                studioNumber(studio.calculate(...inputs), lang),
              ),
            ],
            { minutes: 9 },
          ),
          {
            key: `${key}-r-code`,
            type: "EXERCISE_CODING" as const,
            estimatedMinutes: 16,
            title: `R practice: ${studio.title[0]}`,
            titleVi: `Thực hành R: ${studio.title[1]}`,
            content: challenge[0],
            contentVi: challenge[1],
            codingLanguage: "r" as const,
            initialCode: `${startingValues}\n\n# Calculate answer here.\n\n${printer}\n`,
            expectedOutput,
          },
        ];
      })()
    : [];
  return [
    introduction,
    ...vocab[0]!,
    ...film,
    ...lab.slice(0, 2),
    ...vocab.slice(1, 3).flat(),
    ...lab.slice(2),
    ...(material.workshops ?? []),
    ...rExercise,
    ...notebooks,
    ...vocab.slice(3).flat(),
    capstone,
  ];
}
