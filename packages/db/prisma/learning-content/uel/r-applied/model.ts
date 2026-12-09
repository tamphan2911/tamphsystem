import { bilingual } from "../../economics-sessions";
import { readingBody, readingSection } from "../../reading-structure";
import { codingInstructions, type RCheck } from "../r-foundations-coding";
import { rExample } from "../r-foundations-format";
import type { Text } from "../types";
import outputs from "./outcomes.json";
import { formatResultChoice, localizeResultPrompt } from "../../../../../../apps/web/sites/learn/lib/resultChoices";

export const practicePath = "/course-materials/practice/r-finance";
export const figuresPath = "/course-materials/code-output/r-finance";

export type Recipe = {
  concept: Text;
  method: Text;
  limits: Text;
  read: Text;
  code: string;
  source: readonly [title: string, url: string];
};
export const stats = (page: string, title: string) =>
  [
    title,
    `https://stat.ethz.ch/R-manual/R-devel/library/stats/html/${page}.html`,
  ] as const;

export type Work = {
  recipe: string;
  title: Text;
  setup: string;
  change: string;
  context: Text;
  interpret: Text;
  minutes?: number;
};

export function work(
  recipe: string,
  title: Text,
  setup: string,
  change: string,
  context: Text,
  interpret: Text,
  minutes?: number,
): Work {
  return { recipe, title, setup, change, context, interpret, minutes };
}

export type AppliedSection = {
  key: string;
  file: string;
  fields: Text;
  brief: Text;
  recipes: Readonly<Record<string, Recipe>>;
  lessons: Readonly<Record<string, Work>>;
  check: RCheck & { solution: string };
  figure: {
    lesson: string;
    description: Text;
    code: string;
  };
};

const reporter = `show <- function(label, value) {
  if (is.numeric(value)) value <- round(value, 4)
  cat(paste0(label, ": "), paste(value, collapse = " "), "\\n", sep = "")
}`;

export function runsFor(section: AppliedSection, slug: string) {
  const item = section.lessons[slug];
  if (!item) throw new Error(`No applied R lesson: ${section.key}/${slug}`);
  const recipe = section.recipes[item.recipe]!;
  const chart = section.figure.lesson === slug ? section.figure.code : "";
  const common = `d <- read.csv("${section.file}", stringsAsFactors = FALSE)
${reporter}`;
  return {
    worked: [common, item.setup, recipe.code, chart]
      .filter(Boolean)
      .join("\n\n"),
    transfer: [common, item.change, recipe.code].join("\n\n"),
  };
}

function result(
  section: AppliedSection,
  slug: string,
  mode: "worked" | "transfer",
) {
  const id = `${section.key}/${slug}/${mode}`;
  return (outputs as Record<string, string>)[id] ?? "";
}

function download(section: AppliedSection, lang: 0 | 1) {
  return [
    `[${lang ? "Tải tệp thực hành" : "Download the practice file"} \`${section.file}\`](${practicePath}/${section.file}). ${section.fields[lang]}`,
    lang
      ? "Đây là dữ liệu giảng dạy giả lập, không phải báo giá hay khuyến nghị thật. Đặt tệp vào thư mục làm việc của R (kiểm tra bằng `getwd()`), giữ tên gốc và chạy mã bằng R cơ bản."
      : "These are synthetic teaching observations, not market quotes or recommendations. Put the file in R's working directory (check with `getwd()`), keep the filename, and run the script in base R.",
  ].join("\n\n");
}

function worked(section: AppliedSection, slug: string, lang: 0 | 1) {
  return [
    download(section, lang),
    rExample(runsFor(section, slug).worked, result(section, slug, "worked")),
    section.recipes[section.lessons[slug]!.recipe]!.read[lang],
  ].join("\n\n");
}

export function appliedSlug(section: AppliedSection, key: string) {
  const prefix = `uel-finance-r-${section.key}-`;
  if (key.startsWith(prefix)) return key.slice(prefix.length);
  if (key.startsWith(`${section.key}-`))
    return key.slice(section.key.length + 1);
  return key.startsWith("watch-") ? "video" : key;
}

export function appliedBody(
  section: AppliedSection,
  slug: string,
  lang: 0 | 1,
) {
  const item = section.lessons[slug];
  if (!item) throw new Error(`No applied R lesson: ${section.key}/${slug}`);
  const recipe = section.recipes[item.recipe]!;
  return readingBody(
    {
      concept: [
        slug === "brief" ? section.brief[lang] : item.context[lang],
        slug === "brief"
          ? readingSection(
              ["Learning outcomes", "Kết quả học tập"],
              Object.keys(section.recipes)
                .map(
                  (key) =>
                    `- ${section.lessons[`${key}-concept`]!.title[lang]}`,
                )
                .join("\n"),
              lang,
            )
          : "",
        recipe.concept[lang],
        slug === "lab" ? `::study-lab uel-finance-r-${section.key}` : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      method: recipe.method[lang],
      worked: worked(section, slug, lang),
      visual:
        section.figure.lesson === slug
          ? `![${section.figure.description[lang]}](${figuresPath}/${section.key}.png)\n\n*${section.figure.description[lang]}*`
          : undefined,
      variation: recipe.limits[lang],
      practice: [
        bilingual((locale) =>
          [
            locale
              ? "Giữ nguyên tệp và phần tính toán. Thay các dòng thiết lập của ví dụ bằng các giá trị sau, dự đoán thay đổi rồi chạy lại và giải thích bằng đơn vị đã ghi."
              : "Keep the file and calculation unchanged. Replace the worked example's settings with these values, predict the direction or result, then rerun and explain it in the stated units.",
            ...item.change.split("\n").map((line) => `- \`${line}\``),
          ].join("\n"),
        ),
        bilingual((locale) =>
          [
            item.interpret[locale],
            "\x60\x60\x60console",
            result(section, slug, "transfer"),
            "\x60\x60\x60",
          ].join("\n"),
        ),
      ],
      further: readingSection(
        ["Further reading", "Đọc thêm"],
        `${recipe.source[0]} (${lang ? "tiếng Anh" : "English"}). [Source](${recipe.source[1]})`,
        lang,
      ),
    },
    lang,
  );
}

export function appliedSupplement(
  section: AppliedSection,
  key: string,
  lang: 0 | 1,
) {
  const slug = appliedSlug(section, key);
  const item = section.lessons[slug]!;
  return readingSection(
    [
      "Additional worked example and practice file",
      "Ví dụ có lời giải và tệp thực hành bổ sung",
    ],
    [
      section.recipes[item.recipe]!.concept[lang],
      worked(section, slug, lang),
    ].join("\n\n"),
    lang,
  );
}

export function appliedReview(section: AppliedSection) {
  return bilingual((lang) =>
    [
      lang
        ? "Bài ôn có giới hạn thời gian, rút câu hỏi mới từ ngân hàng. Trước khi làm, luyện với tệp dưới đây và giải thích đơn vị, phép tính và giới hạn của kết quả. Dữ liệu kiểm tra sẽ khác."
        : "This timed review draws fresh questions from the bank. Before starting, practice with the file below and explain the units, calculation, and limits of the result. The assessment inputs will differ.",
      readingSection(
        ["Coverage", "Phạm vi"],
        Object.keys(section.recipes)
          .map((key) => `- ${section.lessons[`${key}-concept`]!.title[lang]}`)
          .join("\n"),
        lang,
      ),
      appliedSupplement(section, `${section.key}-decision-memo`, lang),
    ].join("\n\n"),
  );
}

export function appliedCompletion(section: AppliedSection, slug: string) {
  const worked = result(section, slug, "worked").split("\n");
  const transfer = result(section, slug, "transfer").split("\n");
  const contrast = transfer.find((line) => {
    const end = line.indexOf(": ");
    return (
      end >= 0 &&
      worked.some(
        (other) => other.startsWith(line.slice(0, end + 2)) && other !== line,
      )
    );
  });
  const answer = slug.length % 2;
  const explanation = section.lessons[slug]!.interpret;
  if (!contrast) {
    const options: Text[] = [
      [
        "The reported quantities do not change in this comparison.",
        "Các đại lượng in ra không đổi trong phép so này.",
      ],
      [
        "At least one shared result must change whenever the settings change.",
        "Mỗi lần đổi thiết lập thì ít nhất một kết quả chung bắt buộc đổi.",
      ],
    ];
    return {
      prompt:
        "Compare matching output lines in the worked and transfer runs. What did changing the settings do to them?",
      promptVi:
        "So các dòng kết quả cùng nhãn ở ví dụ và bài vận dụng. Đổi thiết lập ảnh hưởng thế nào?",
      options: options.map((item) => item[0]),
      optionsVi: options.map((item) => item[1]),
      correct: 0,
      explanation: explanation[0],
      explanationVi: explanation[1],
    };
  }
  const i = contrast.indexOf(": ");
  const label = contrast.slice(0, i);
  const value = contrast.slice(i + 2);
  const earlier = worked
    .find((line) => line.startsWith(label + ": "))!
    .slice(i + 2);
  const choices = answer === 0 ? [value, earlier] : [earlier, value];
  const prompt = `After applying the transfer settings, what does R print for “${label}”?`;
  const options = choices.map((choice) => formatResultChoice(choice, prompt));
  return {
    prompt,
    promptVi: localizeResultPrompt(`Sau khi dùng thiết lập vận dụng, R in gì cho “${label}”?`),
    options,
    optionsVi: options,
    correct: answer,
    explanation: explanation[0],
    explanationVi: explanation[1],
  };
}

export function appliedCoding(section: AppliedSection) {
  return codingInstructions(
    bilingual((lang) => appliedBody(section, "r-code", lang)),
    section.check,
  );
}
