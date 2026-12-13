import { labData, studioNumber, type Studio } from "../../studios/model";
import { dataMiningModules } from "../../uel/data-mining";
import { continuityFigures } from "./figures";
import { lateTheory } from "./theory";
import { practiceExtensions } from "./practice";
import { sectionCases, type SectionCase } from "./cases";
import { sections, type Session } from "../revision/rewrite";
import { t, type Pair } from "../revision/types";

type Lang = 0 | 1;
const join = (...parts: (string | undefined | false)[]) =>
  parts
    .filter((part): part is string => typeof part === "string" && !!part.trim())
    .join("\n\n");
const hd = (en: string, vi: string, lang: Lang, level = 2) =>
  "#".repeat(level) + " " + t(en, vi)[lang];
const unit = (id: string) => id.slice("data-mining-".length);
const references = (
  rows: readonly Session[],
  id: string,
  lang: Lang,
  label?: string,
) => {
  const row = rows.find((item) => item.id === id);
  if (!row) return;
  return (
    "[" +
    (label ?? (lang ? row.titleVi : row.title)) +
    "](/courses/data-mining/sessions/" +
    row.id +
    ")"
  );
};
const answer = (s: string) =>
  "::reading-answer\n\n" + s + "\n\n::end-reading-answer";
const figure = (id: string) => {
  const entry = Object.entries(continuityFigures).find(
    ([, item]) => "id" in item.target && item.target.id === id,
  );
  return entry ? "::reading-figure " + entry[0] : undefined;
};

function insertBefore(body: string, pattern: RegExp, part: string) {
  const location = body.search(pattern);
  return location < 0
    ? join(body, part)
    : join(body.slice(0, location).trimEnd(), part, body.slice(location));
}

export function studyCase(item: SectionCase, lang: Lang, visual?: string) {
  return join(
    hd("Case study: " + item.title[0], "Tình huống: " + item.title[1], lang),
    item.setup[lang],
    visual,
    item.method[lang],
    item.interpretation[lang],
    hd("Apply the same reasoning", "Vận dụng cách phân tích", lang, 3),
    item.task[lang],
    answer(item.solution[lang]),
    item.source?.[lang],
  );
}

const labHints: Record<string, Pair> = {
  workflow: t(
    "Compare reviews at the same capacity first. When capacity differs, report both the count of confirmations and confirmations per 100 reviews before deciding whether the ranking improved.",
    "Trước hết so ở cùng số lượt rà soát. Nếu giới hạn khác nhau, báo cả số ca xác nhận và số ca trên 100 lượt để biết cách xếp hạng có cải thiện không.",
  ),
  preparation: t(
    "Keep the January reference fixed while comparing new measurements. Values outside the old range may be genuine; if an input is not observed, leave the transformed cell blank and account for it separately.",
    "Giữ mốc tháng 1 cố định khi so số đo mới. Giá trị vượt khoảng cũ có thể thật; nếu chưa đo đầu vào, để ô đã biến đổi trống và theo dõi riêng.",
  ),
  visualization: t(
    "Record both bar height and bar area. Compare the first two cases before touching the third. A proportional area can remain constant while a narrower interval makes the display taller.",
    "Ghi cả chiều cao và diện tích cột. So hai tình huống đầu trước khi xem tình huống ba. Diện tích theo tỷ trọng có thể giữ nguyên trong khi khoảng hẹp làm cột cao hơn.",
  ),
  features: t(
    "Treat the fee as part of the policy cost, not as a forecast error. Compare error reduction before fees with savings after fees; if a feature arrives after checkout, even a positive saving is not ready for this workflow.",
    "Tính phí như một phần chi phí quy tắc, không phải sai số dự báo. So mức giảm lỗi trước phí với mức tiết kiệm sau phí; nếu đặc trưng chỉ đến sau thanh toán thì tiết kiệm dương vẫn chưa dùng được.",
  ),
  similarity: t(
    "Compare the effect of a feature weight with the effect of changing a recorded feature. In a fair audit the coordinates stay fixed while the weight changes. A new owner of the ‘nearest’ label does not make the source records different.",
    "Phân biệt tác động của trọng số với tác động của đổi giá trị đo. Khi kiểm tra trọng số, giữ tọa độ cố định. Hồ sơ được xếp gần nhất có thể đổi dù dữ liệu gốc không đổi.",
  ),
  generalization: t(
    "Hold the evaluation sample fixed when contrasting models, so differences reflect the settings rather than a different route mix. A change in average validation loss is not proof that every group improved.",
    "Giữ cùng mẫu xác thực khi so hai mô hình để khác biệt phản ánh thiết lập chứ không phải cơ cấu đơn. Lỗi xác thực trung bình thay đổi không chứng minh mọi nhóm đều tốt hơn.",
  ),
  evaluation: t(
    "Compare error costs at a fixed workload constraint. The model returns a cost for the two kinds of mistakes, not the number of review slots. To check staffing, you also need the number of true alerts.",
    "So chi phí lỗi dưới cùng giới hạn nhân lực. Mô hình tính chi phí của hai loại sai sót chứ không tính đủ lượt phải xem. Muốn kiểm tra tải, cần thêm số cảnh báo đúng.",
  ),
  web: t(
    "Inspect the register of eligible visits before changing the duplicate count. Recovering another record can change the numerator or coverage; it does not justify applying the observed rates to an unlogged partner.",
    "Xem danh sách lượt đủ điều kiện trước khi đổi số bản ghi trùng. Khôi phục dòng có thể làm đổi tử số hoặc độ bao phủ, không có nghĩa được dùng tỷ lệ đã quan sát để suy cho đối tác chưa có log.",
  ),
  text: t(
    "Write which quantity belongs to the query and which two were learned from training. Change one at a time. A larger weight reflects this convention and corpus; it does not prove the word is the best signal for a label.",
    "Ghi đại lượng nào thuộc truy vấn và hai đại lượng nào đã học từ tập huấn luyện. Thay từng đại lượng một. Trọng số lớn theo quy ước và kho ngữ liệu này không chứng minh từ là tín hiệu tốt nhất cho nhãn.",
  ),
};

function labDirections(section: string, lang: Lang) {
  const studio = sectionStudio(section);
  const { scenarios, metric, rule } = labData(studio);
  const line = (cells: string[]) => "| " + cells.join(" | ") + " |";
  const display = [
    line([
      lang ? "Tình huống" : "Scenario",
      ...studio.variables.map((v) => v[lang]),
    ]),
    line(["---", "---:", "---:", "---:"]),
    ...scenarios.map(({ label, inputs }) =>
      line([
        label[lang],
        ...inputs.map(([, value]) => studioNumber(value, lang)),
      ]),
    ),
  ].join("\n");
  return join(
    hd(
      "Predict and explain before opening the result",
      "Dự đoán và giải thích trước khi xem kết quả",
      lang,
    ),
    labHints[section]?.[lang],
    (lang ? "Thước đo: **" : "Metric: **") +
      metric[lang] +
      "**. " +
      (lang ? "Quy tắc tính: " : "Calculation rule: ") +
      rule[lang],
    display,
    lang
      ? "Dùng bảng để dự đoán thứ tự ba kết quả. Ghi lại một bước tính với đơn vị, rồi đổi tình huống trong công cụ và kiểm tra. Kết thúc bằng một nhận định dùng được trong bối cảnh và một điều các số mô phỏng này chưa chứng minh."
      : "Use the table to predict the order of the three results. Keep one intermediate calculation with its unit, then change the scenario in the tool and compare. End with one operational interpretation and one claim these simulated values cannot establish.",
  );
}

function sectionStudio(section: string): Studio {
  const mod = dataMiningModules.find((module) => module.key === section);
  if (!mod) throw new Error("Missing Data Mining studio: " + section);
  return mod.studio;
}

function labSolution(section: string, lang: Lang) {
  const { scenarios, metric } = labData(sectionStudio(section));
  const rows = scenarios.map(
    ({ label, value }) => "- " + label[lang] + ": " + studioNumber(value, lang),
  );
  return join(
    (lang ? "Đối chiếu đủ ba kết quả: " : "Check all three results for ") +
      metric[lang] +
      ".",
    rows.join("\n"),
    labHints[section]?.[lang],
  );
}

export function continuityBody(
  row: Session,
  rows: readonly Session[],
  lang: Lang,
) {
  let body = (lang ? row.contentVi : row.content)?.trim();
  if (!body) throw new Error("Missing Data Mining content: " + row.id);
  const key = unit(row.id);
  const section = unit(row.moduleId);
  const topic = sections.find((s) => s.key === section);
  const example = sectionCases.find((entry) => entry.key === section);
  if (!topic || !example)
    throw new Error("Missing Data Mining chapter: " + section);
  if (row.assessmentKind) {
    const content = lang
      ? "Các câu vận dụng yêu cầu đọc bảng hoặc biểu đồ ngay trong đề. Hãy nêu rõ trong đầu đơn vị, mẫu số và điều kiện so sánh trước khi chọn. Kết quả quan sát không nhất thiết đủ để kết luận nguyên nhân hay triển khai."
      : "Applied questions require you to read the table or chart supplied in the prompt. Identify the unit, denominator and comparison conditions before choosing. An observed result does not necessarily establish causation or justify deployment.";
    return join(body, content);
  }

  const suffix = row.id.slice(row.moduleId.length + 1);
  const reviewId = row.moduleId + "-textbook-chapter-practice-v1";
  const practiceKey = key.replace(/-practice$/, "");
  const extension =
    suffix.endsWith("-practice") && practiceExtensions[practiceKey];
  const reading = suffix.endsWith("-concept")
    ? lateTheory[key.replace(/-concept$/, "")]
    : undefined;
  const addedFigure = figure(row.id);
  if (extension) {
    const firstSolution = /(?=^::reading-answer$)/m;
    const task = hd("Extend the comparison", "Mở rộng phép phân tích", lang, 3);
    body = insertBefore(body, firstSolution, join(task, extension[0][lang]));
    const end = body.lastIndexOf("::end-reading-answer");
    if (end < 0) throw new Error("No expandable solution: " + row.id);
    body =
      body.slice(0, end).trimEnd() +
      "\n\n" +
      extension[1][lang] +
      "\n\n" +
      body.slice(end);
    if (addedFigure) body = insertBefore(body, firstSolution, addedFigure);
    return body;
  }

  if (reading) {
    const theoryBody = join(
      "### " + reading[0][lang],
      reading[1][lang],
      reading[2][lang],
      addedFigure,
    );
    return insertBefore(
      body,
      /^## (?:Worked examples and checks|Ví dụ và bài kiểm tra nhanh)/m,
      theoryBody,
    );
  }

  if (row.id === reviewId) {
    return insertBefore(
      body,
      /^## (?:Further practice and review|Bài tập và tài liệu ôn thêm)/m,
      studyCase(example, lang, addedFigure),
    );
  }
  if (row.type === "LESSON_INTRODUCTION") {
    const caseLink = references(rows, reviewId, lang, example.title[lang]);
    return insertBefore(
      body,
      /^## (?:Readings and sources|Tài liệu đọc và nguồn)/m,
      join(
        hd(
          "Follow this case across the section",
          "Theo dõi tình huống xuyên suốt phần",
          lang,
        ),
        example.setup[lang],
        (lang
          ? "Đến buổi tự luyện, dùng tình huống "
          : "For a complete application, use ") +
          caseLink +
          (lang
            ? " để nối kiến thức với một quyết định có thể kiểm tra."
            : " to connect the concepts to a verifiable decision."),
      ),
    );
  }
  if (row.type === "LESSON_INTERACTIVE") {
    const bodyWithGuide = insertBefore(
      body,
      /^::study-lab /m,
      labDirections(section, lang),
    );
    return insertBefore(
      bodyWithGuide,
      /^::end-reading-answer$/m,
      labSolution(section, lang),
    );
  }

  if (
    /-uel-mining-.+-(?:trace|practice|code)$/.test(row.id) ||
    suffix.endsWith("-decision-memo") ||
    suffix === "text-notebook" ||
    suffix === "release-a-return-review-rule" ||
    row.type === "LESSON_VIDEO"
  ) {
    const bridge = references(rows, reviewId, lang, example.title[lang]);
    const illustration = labHints[section]?.[lang];
    const deliverable = lang
      ? "Khi đối chiếu, ghi nguồn đầu vào, kết quả cùng đơn vị hoặc mẫu số, và một điều kiện có thể làm kết luận đổi."
      : "When checking your work, record the input source, the result with its unit or denominator, and a condition that could reverse the conclusion.";
    return insertBefore(
      body,
      /^## (?:Your task|Nhiệm vụ của bạn|Try it yourself|Tự luyện tập|Workshop steps|Các bước thực hành|Watch for|Khi xem|Case file|Hồ sơ tình huống)/m,
      join(
        hd(
          "What the result should explain",
          "Kết quả cần giải thích điều gì",
          lang,
        ),
        illustration,
        deliverable,
        (lang
          ? "Đối chiếu thêm bằng tình huống "
          : "Then compare your reasoning in ") +
          bridge +
          ".",
      ),
    );
  }
  if (suffix.endsWith("-worked")) {
    const practice = references(
      rows,
      row.id.replace(/-worked$/, "-practice"),
      lang,
    );
    return join(
      body,
      hd("Transfer to a new case", "Áp dụng cho tình huống mới", lang),
      labHints[section]?.[lang],
      practice &&
        (lang
          ? "Kiểm tra nhận định này trong "
          : "Test this interpretation in ") +
          practice +
          ".",
    );
  }
  if (suffix.endsWith("-concept")) {
    const concept = topic.topics.find(
      (entry) => suffix === entry.key + "-concept",
    );
    const sample = references(
      rows,
      row.id.replace(/-concept$/, "-worked"),
      lang,
    );
    return insertBefore(
      body,
      /^## (?:Readings and sources|Tài liệu đọc và nguồn)/m,
      join(
        hd(
          "Connect the concept to the section case",
          "Liên hệ khái niệm với tình huống của phần",
          lang,
        ),
        concept && concept.check[lang],
        sample &&
          (lang ? "Xem từng bước ở " : "Follow the calculation in ") +
            sample +
            ".",
        (lang
          ? "Trong tình huống tổng hợp, hãy kiểm tra thêm điểm sau: "
          : "When you reach the section case, also check this limitation: ") +
          example.interpretation[lang],
      ),
    );
  }
  const next = references(rows, reviewId, lang, example.title[lang]);
  return join(
    body,
    hd("Where this reading leads", "Bài đọc này dẫn đến đâu", lang),
    labHints[section]?.[lang],
    (lang
      ? "Dùng nội dung vừa đọc để giải thích lựa chọn trong tình huống "
      : "Use the reading to explain the analytical choice in ") +
      next +
      ".",
  );
}
