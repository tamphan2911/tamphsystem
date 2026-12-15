import { companionLink } from "./coding-companions";
import { example, type PracticeUnit } from "./applied-practice";
import { dataSciencePractice } from "./data-science-practice-units";
import { labData, pair as p, studioNumber, type Studio } from "./studios/model";
import { scienceStudios } from "./studios/data-science";
import { independentPractice, type Locale as L } from "./reading-structure";
import { scienceTheory } from "./data-science-audit-topics";
import { scienceChapter, scienceLink, scienceOpening, sciencePdf, scienceSectionText, welcomeCase } from "./data-science-audit-openings";
import { legacyScienceIds, masterclassId, masterclassSections, scienceTopicSources, type ScienceSection } from "./data-science-audit-readings";
import { scienceLibraryLabs, scienceLibraryPlan, type ScienceLibraryKey } from "./data-science-library-labs";
import { originalScienceWelcome } from "./structured-readings";

const lines = (...parts: (string | undefined)[]) => parts.filter(Boolean).join("\n\n");
const add = (body: string, extra: string) => body.includes(extra) ? body : lines(body, extra);
const before = (body: string, extra: string) => body.includes(extra) ? body : lines(extra, body);
const heading = (l: L) => l ? "## Tài liệu đọc đúng chủ đề" : "## Related reading";
const codeHeading = (l: L) => l ? "## Từ đầu vào đến kết quả" : "## From input to output";
const labPlan = (stem: string) => ({ course: "python-data-science", stem, base: "ipynb" });
const solution = (text: string) => lines("::reading-answer", text, "::end-reading-answer");
const toolLink = (id: string, link: string) => `[${link}](${scienceLink(id)})`;

function libraryPractice(key: ScienceLibraryKey, l: L) {
  const lab = scienceLibraryLabs[key];
  const plan = scienceLibraryPlan(key);
  return independentPractice([
    p(`${lab.task[0]}\n\n${companionLink(plan, 0)}`, `${lab.task[1]}\n\n${companionLink(plan, 1)}`),
    p(`${lab.answer[0]}\n\n${companionLink(plan, 0, true)}`, `${lab.answer[1]}\n\n${companionLink(plan, 1, true)}`),
  ], l, p("Jupyter Notebook: apply the method", "Jupyter Notebook: vận dụng phương pháp"));
}

function guideTopic(studio: Studio, role: string, l: L) {
  const topic = studio.id.slice(3);
  const theory = scienceTheory[topic]![l];
  const [baseline, alternate, transfer] = labData(studio).scenarios;
  const inputs = (at: typeof baseline) => at!.inputs.map(([name, value]) => `${name[l]} = ${studioNumber(value, l)}`).join("; ");
  const amount = (at: typeof baseline) => studioNumber(at!.value, l);
  const plan = labPlan(studio.id);
  const [chapter, download] = scienceTopicSources[topic]!;
  const reading = lines(heading(l), scienceChapter(chapter, l), download && sciencePdf(download, l));
  const compare = l
    ? `Từ **${baseline!.label[l]}** sang **${alternate!.label[l]}**, kết quả đổi từ ${amount(baseline)} thành ${amount(alternate)}. Quy tắc: ${studio.rule[l]} ${studio.interpretation[l]}`
    : `From **${baseline!.label[l]}** to **${alternate!.label[l]}**, the result goes from ${amount(baseline)} to ${amount(alternate)}. Rule: ${studio.rule[l]} ${studio.interpretation[l]}`;
  const explainTransfer = l
    ? `${studio.rule[l]} Với đầu vào ${inputs(transfer)}, kết quả **${studio.result[l]}** là **${amount(transfer)}**. ${studio.interpretation[l]}`
    : `${studio.rule[l]} With ${inputs(transfer)}, the result for **${studio.result[l]}** is **${amount(transfer)}**. ${studio.interpretation[l]}`;
  const runnable = l
    ? "Mở notebook trong Jupyter. Ô đầu chọn dữ liệu, ô thứ hai tính `answer`, ô cuối in kết quả. Giữ nguyên thứ tự đầu vào và dùng tên biến thay vì gõ lại các số mẫu."
    : "Open the notebook in Jupyter. The first cell selects inputs, the second computes `answer`, and the last prints it. Keep the declared input order and use variable names rather than hard-coding the sample values.";
  const task = l
    ? `Chọn **ca 3** trong ô dữ liệu: ${inputs(transfer)}. Chạy mã rồi ghi kết quả, đơn vị nếu có và một giới hạn khi diễn giải.`
    : `Select **case 3** in the input cell: ${inputs(transfer)}. Run the code and record the result, its units if applicable, and one limit on interpretation.`;
  switch (role) {
    case "reading":
      return (body: string) => add(before(body, lines(l ? "## Khái niệm, điều kiện và giới hạn" : "## Definition, assumptions and limits", theory, topic === "event-grain" ? "::reading-figure masterclass-event-unit" : undefined)), lines(reading, l ? "Muốn chạy lại phép tính, dùng notebook của buổi thực hành cùng chủ đề." : "Use this topic's guided-practice notebook to rerun the calculation.", companionLink(plan, l)));
    case "trace":
      return (body: string) => add(before(body, lines(codeHeading(l), theory, runnable, l ? `Mã giữ ba giá trị theo đúng thứ tự đã ghi. Bước quyết định kết quả: ${studio.rule[l]}` : `The three values retain the stated input order. The result is determined by this step: ${studio.rule[l]}`)), lines(task, companionLink(plan, l), solution(lines(explainTransfer, companionLink(plan, l, true)))));
    case "lab":
      return (body: string) => add(before(body, lines(l ? "## Cách đọc phép đối chiếu" : "## Reading the comparison", theory)), lines(l ? "### Sau khi thử các trường hợp" : "### After testing the cases", solution(compare), task, companionLink(plan, l), solution(lines(explainTransfer, companionLink(plan, l, true)))));
    case "practice":
      return (body: string) => add(before(body, lines(codeHeading(l), theory, runnable)), lines(task, companionLink(plan, l), solution(lines(explainTransfer, companionLink(plan, l, true)))));
    case "code":
      return (body: string) => before(body, lines(l ? "### Quy tắc và giới hạn của bài" : "### Rule and assumptions", theory));
    default:
      throw new Error(`Unreviewed Masterclass role: ${role}`);
  }
}

function corePractice(unit: PracticeUnit, l: L) {
  const input = unit.cases(18);
  const result = example(unit, 2, input);
  const plan = labPlan(`${unit.key}-lab`);
  return lines(codeHeading(l), unit.context[l], unit.stages[2].explain[l],
    l ? "Trình chấm dùng mã Python chuẩn. Trong notebook, ô dữ liệu thay cho `input()`. Chạy dữ liệu trước, sau đó tính và kiểm tra kết quả. Khi chuyển mã sang trình chấm, giữ dòng đọc ba số nguyên và không in nhãn." : "The grader uses standard Python. In Jupyter, the data cell replaces `input()`. Run the inputs first, then compute and check the output. In the grader, retain its line that reads three integers and do not print a label.",
    independentPractice([
      p(`Use the practice notebook and try a new input, \`${input.join(" ")}\`, in order ${unit.vars.join(", ")}. Before running, predict which rule or branch decides the output.`, `Mở notebook thực hành rồi thử dữ liệu mới \`${input.join(" ")}\` theo thứ tự ${unit.vars.join(", ")}. Trước khi chạy, dự đoán quy tắc hoặc nhánh quyết định kết quả.`),
      p(`The program prints \`${result.answer}\`. ${unit.stages[2].explain[0]} To test this input in the notebook, replace the values in its input cell.\n\n${companionLink(plan, 0, true)}`, `Chương trình in \`${result.answer}\`. ${unit.stages[2].explain[1]} Muốn chạy đúng ca này, thay các giá trị trong ô đầu vào của notebook.\n\n${companionLink(plan, 1, true)}`),
    ], l), companionLink(plan, l),
  );
}

const videoExercises = {
  variables: [p("Predict and then run: `orders = 2; previous = orders; orders = orders + 1`. What do the names hold now?", "Dự đoán rồi chạy: `orders = 2; previous = orders; orders = orders + 1`. Hai tên đang trỏ tới giá trị nào?"), p("`orders` is 3 and `previous` is 2. The final assignment rebinds only `orders`; it does not edit the integer assigned to `previous`.", "`orders` bằng 3 và `previous` bằng 2. Phép gán cuối chỉ gán lại `orders`, không đổi số nguyên đã gán cho `previous`." )],
  python: [p("Run `print(2 + 3)` in a code cell, then evaluate `2 + 3` on the last line of another cell. Which one explicitly sends text to output?", "Chạy `print(2 + 3)` trong một ô mã rồi đặt `2 + 3` ở dòng cuối ô khác. Cách nào chủ động ghi ra đầu ra văn bản?"), p("`print` sends `5` to standard output. The bare expression is displayed by the notebook frontend as the cell result; it does not print in an ordinary script.", "`print` gửi `5` ra đầu ra chuẩn. Notebook hiển thị kết quả biểu thức đứng riêng ở cuối ô; một tệp Python thông thường không tự in biểu thức đó." )],
  grouping: [p("In Jupyter, group three amounts by branch: `A: 5`, `A: None`, `B: 0`. Predict branch A's row count and valid-amount count before running `size` and `count`.", "Trong Jupyter, nhóm ba số tiền theo chi nhánh: `A: 5`, `A: None`, `B: 0`. Dự đoán số dòng và số giá trị có dữ liệu của nhánh A trước khi chạy `size` và `count`."), p("A has two rows and one known amount. B has one known amount (the observed zero), not zero known amounts.", "Nhánh A có hai dòng nhưng chỉ một số tiền đã biết. Nhánh B có một số tiền đã biết, là giá trị 0." )],
  audit: [p("In a code cell, compare `sum([4, 8, 30]) / 3` with `(4 + 8) / 2`. Does the resulting change prove that 30 is an error?", "Trong một ô mã, so `sum([4, 8, 30]) / 3` với `(4 + 8) / 2`. Kết quả thay đổi có chứng minh 30 là số đo sai không?"), p("The means are 14 and 6. The gap shows sensitivity to one observation, not an error; check the source and units of 30.", "Hai trung bình là 14 và 6. Chênh lệch cho thấy ảnh hưởng của một quan sát, không chứng minh có lỗi; cần kiểm tra nguồn và đơn vị của 30." )],
} as const satisfies Record<string, Parameters<typeof independentPractice>[0]>;

export type ScienceEdit = { moduleId: string; render: (body: string, l: L) => string; feedback?: (l: L) => string };
export function scienceAuditEdits() {
  const result = new Map<string, ScienceEdit>();
  function set(moduleId: string, id: string, render: ScienceEdit["render"], feedback?: ScienceEdit["feedback"]) {
    if (result.has(id)) throw new Error(`Duplicate Masterclass session ${id}`);
    result.set(id, { moduleId, render, feedback });
  }
  const assess = (scope: readonly ScienceSection[], body: string, l: L) => add(body, lines(
    l ? "## Ôn tập không tính điểm trước khi làm bài" : "## Ungraded preparation before starting",
    l ? "Hãy chạy mã, xem bảng hoặc biểu đồ và giải thích kết quả bằng dữ kiện trước khi làm bài tính giờ." : "Run the code, inspect the table or plot and explain the outcome from the inputs before starting the timed exercise.",
    scope.map((key) => {
      const unit = masterclassSections.find((entry) => entry.key === key)!;
      return `- ${toolLink(unit.opening, l ? "Mở lộ trình và bài luyện của phần" : "Open this section's roadmap and practice")}: ${scienceSectionText[key].route[l]}`;
    }).join("\n"),
  ));
  for (const [i, section] of masterclassSections.entries()) {
    const unit = dataSciencePractice[i]!;
    const base = `python-data-science-${section.key}`;
    const studioPrefix = `${section.id}-study-studios-v1-`;
    for (const studio of scienceStudios[i]!) {
      for (const role of ["reading", "trace", "lab", "practice", "code"]) {
        const feedback = role === "lab" ? (l: L) => {
          const [a, b] = labData(studio).scenarios;
          return `${a!.label[l]}: ${studioNumber(a!.value, l)}; ${b!.label[l]}: ${studioNumber(b!.value, l)}. ${studio.rule[l]}`;
        } : (l: L) => studio.rule[l] + " " + studio.interpretation[l];
        set(section.id, studioPrefix + studio.id + "-" + role, (body, l) => guideTopic(studio, role, l)(body), feedback);
      }
    }
    if (section.video) {
      const exercise = i === 0 ? videoExercises.variables : i === 2 ? videoExercises.grouping : videoExercises.audit;
      set(section.id, studioPrefix + "watch-" + section.video, (body, l) => add(body, independentPractice(exercise, l)));
    }
    set(section.id, base + "-guided-trace", (body, l) => add(before(body, section.key === "profile" ? lines(codeHeading(l), unit.context[l], unit.stages[0].explain[l]) : scienceOpening(section.key, l)), lines(corePractice(unit, l), section.key !== "profile" ? libraryPractice(section.key, l) : undefined)), (l) => unit.stages[1].explain[l]);
    set(section.id, base + "-boundary-review", (body, l) => add(before(body, lines(codeHeading(l), unit.context[l], unit.review[l])), corePractice(unit, l)), (l) => unit.stages[2].explain[l]);
    set(section.id, base + "-applied-lab", (body, l) => before(body, lines(l ? "### Đầu vào, thuật toán và trường hợp biên" : "### Inputs, algorithm and boundary cases", unit.context[l], unit.review[l])));
    set(section.id, base + "-focused-exercise", (body, l) => assess([section.key], body, l));
    set(section.id, section.id + "-section-review-v1", (body, l) => assess([section.key], body, l));
  }
  const intro = masterclassSections[0].id;
  set(intro, legacyScienceIds.welcome, (body, l) => {
    return before(body === originalScienceWelcome[l] ? "" : body, lines(scienceOpening("profile", l), welcomeCase(l)));
  });
  set(intro, legacyScienceIds.video, (body, l) => add(body, lines(l ? "## Chạy mã và hiển thị kết quả" : "## Executing code and displaying results", sciencePdf("program", l), independentPractice(videoExercises.python, l))));
  // The original first-program lesson deliberately has no stored prose. Its renderer checks the live starter contract.
  set(intro, legacyScienceIds.hello, (body) => body);
  set(masterclassSections[2].id, masterclassId + "-midterm-v1", (body, l) => assess(["profile", "numpy", "pandas"], body, l));
  set(masterclassSections[3].id, masterclassId + "-final-v1", (body, l) => assess(["profile", "numpy", "pandas", "audit"], body, l));
  return result;
}
