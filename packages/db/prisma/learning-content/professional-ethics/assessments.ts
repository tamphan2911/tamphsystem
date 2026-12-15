import { createHash } from "node:crypto";
import type { LearnAssessmentKind } from "@prisma/client";
import { hasRotationCapacity, isProgressive, slotKey, type BankQuestion, type Definition, type Rule } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import type { Text } from "../coding-companions";
import { ethicsDecisions } from "./assessment-data";
import { ethicsModuleId, p } from "./model";

const dimensions = ["principle", "action", "evidence", "limit"] as const;
const alternatives = [["principle", "action"], ["action", "evidence"], ["evidence", "limit"], ["principle", "limit"], ["action", "limit"], ["principle", "evidence"]] as const;
type Dimension = (typeof dimensions)[number];
const singular: Record<Dimension, Text> = {
  principle: p("Which principle best frames the issue?", "Nguyên tắc nào xác định đúng vấn đề?"),
  action: p("Which next step is most defensible?", "Bước tiếp theo nào có căn cứ nhất?"),
  evidence: p("Which record should the reviewer request first?", "Người rà nên yêu cầu hồ sơ nào trước?"),
  limit: p("Which limitation belongs in the conclusion?", "Kết luận cần nêu giới hạn nào?"),
};
const mediumPrompts = [
  p("Select two statements: the principle and the action that together address the issue.", "Chọn hai nhận định: nguyên tắc và hành động phù hợp với nhau để xử lý vấn đề."),
  p("Select two statements: the immediate action and the evidence needed to check it.", "Chọn hai nhận định: việc cần làm ngay và bằng chứng dùng để kiểm tra."),
  p("Select two statements: the evidence to retain and the conclusion's main limitation.", "Chọn hai nhận định: bằng chứng cần lưu và giới hạn chính của kết luận."),
  p("Select two statements: the governing principle and the limitation it does not remove.", "Chọn hai nhận định: nguyên tắc áp dụng và giới hạn nguyên tắc đó không xóa bỏ."),
  p("Select two statements: an appropriate response and a limit on what it establishes.", "Chọn hai nhận định: biện pháp phù hợp và giới hạn của điều có thể xác lập."),
  p("Select two statements: the principle and the record that would allow review.", "Chọn hai nhận định: nguyên tắc và hồ sơ cho phép người khác rà lại."),
];
const essays = [
  p("Write a decision note (120–200 words): state the issue, recommend an action and identify evidence an independent reviewer should check. State what the facts do not establish.", "Viết phiếu quyết định (120–200 từ): nêu vấn đề, đề xuất hành động và chỉ rõ bằng chứng để người độc lập kiểm tra. Nêu điều dữ kiện chưa chứng minh."),
  p("An interested manager asks to close the matter today. Write a reasoned response: name the professional obligation, what can be paused, who should review and what would change your recommendation.", "Quản lý có lợi ích liên quan muốn đóng việc hôm nay. Viết phản hồi có lập luận: nêu nghĩa vụ nghề, việc có thể dừng, người nên rà và điều kiện làm đổi đề xuất."),
  p("Draft the control entry that would prevent a recurrence. Describe the relevant duty, an owner and trigger, retained evidence, and a follow-up test that could falsify your claim that it works.", "Soạn mục kiểm soát để giảm tái diễn. Mô tả trách nhiệm, người phụ trách và điều kiện kích hoạt, bằng chứng lưu cùng phép kiểm tiếp theo có thể bác bỏ nhận định kiểm soát hoạt động."),
];

function pick(options: Text[], correct: number[], shiftBy: number) {
  const shift = shiftBy % options.length;
  const ordered = [...options.slice(shift), ...options.slice(0, shift)];
  return ([0, 1] as const).map((l): Definition => ({
    options: ordered.map((option) => option[l]),
    correct: correct.map((answer) => (answer - shift + options.length) % options.length).sort((a, b) => a - b),
  })) as [Definition, Definition];
}

const questionId = (sessionId: string, rule: Rule, variant: string) => createHash("sha256").update(JSON.stringify([sessionId, slotKey(rule), variant])).digest("hex").slice(0, 32);
const variants = (key: string, sessionId: string, rule: Rule): BankQuestion[] => {
  return ethicsDecisions[key]!.flatMap((caseData, caseIndex) => {
    const out: BankQuestion[] = [];
    function add(suffix: string, task: Text, definitions: [Definition, Definition]) {
      out.push({ id: questionId(sessionId, rule, `${key}:${caseIndex}:${suffix}`), kind: rule.kind, difficulty: rule.difficulty, poolKey: rule.poolKey, prompt: `${caseData.context[0]}\n\n${task[0]}`, promptVi: `${caseData.context[1]}\n\n${task[1]}`, definition: definitions[0], definitionVi: definitions[1] });
    }
    if (rule.kind === "ESSAY") {
      essays.forEach((task, i) => add(`essay-${i}`, task, ([0, 1] as const).map((l) => ({
        rubric: dimensions.map((dimension) => [caseData[dimension][0][l]]),
      })) as [Definition, Definition]));
    } else if (rule.kind === "SINGLE_CHOICE") {
      // Easy items test one distinction. Medium items evaluate a proposed response with context.
      for (const [i, dimension] of dimensions.entries()) {
        const [good, weak] = caseData[dimension];
        const other = caseData[dimensions[(i + 1) % dimensions.length]!][1];
        const alternative = caseData[dimensions[(i + 2) % dimensions.length]!][1];
        add(`single-${dimension}`, singular[dimension], pick([good, weak, other, alternative], [0], caseIndex + i));
      }
      const [good, weak] = caseData.action;
      const limitation = caseData.limit[0];
      add("reopen", p("A provisional action was recorded. Which follow-up should the reviewer accept?", "Đã ghi biện pháp tạm. Người rà nên chấp nhận cách theo dõi nào?"), pick([
        p(`${good[0]}. ${limitation[0]}.`, `${good[1]}. ${limitation[1]}.`),
        p(`${weak[0]}. Do not reopen the case.`, `${weak[1]}. Không xem lại vụ việc.`),
        p("Treat the uncertainty as resolved without checking the source", "Coi điều chưa rõ đã xong mà không đối chiếu nguồn"),
      ], [0], caseIndex + 2));
    } else {
      alternatives.forEach(([a, b], i) => {
        const [goodA, weakA] = caseData[a];
        const [goodB, weakB] = caseData[b];
        const focus = mediumPrompts[i]!;
        const task = rule.difficulty === "HARD" ? p(`An independent reviewer will approve the decision only if both parts are sound. ${focus[0]}`, `Người rà độc lập chỉ duyệt khi cả hai phần có căn cứ. ${focus[1]}`) : focus;
        add(`multi-${a}-${b}`, task, pick([goodA, weakB, weakA, goodB], [0, 3], caseIndex + i));
      });
    }
    return out;
  });
};

export function ethicsAssessment(sessionId: string, kind: LearnAssessmentKind, keys: readonly string[]) {
  const pools = keys.map(ethicsModuleId);
  const rule = (i: number, kind: Rule["kind"], difficulty: Rule["difficulty"], count: number, points: number): Rule => ({ poolKey: pools[i]!, kind, difficulty, count, points });
  const blueprint = kind === "SECTION_REVIEW"
    ? [rule(0, "SINGLE_CHOICE", "EASY", 2, 1), rule(0, "SINGLE_CHOICE", "MEDIUM", 2, 1), rule(0, "MULTIPLE_CHOICE", "MEDIUM", 2, 2), rule(0, "MULTIPLE_CHOICE", "HARD", 2, 3)]
    : kind === "MIDTERM"
      ? [rule(0, "SINGLE_CHOICE", "EASY", 1, 1), ...keys.map((_, i) => rule(i, "ESSAY", i < 2 ? "MEDIUM" : "HARD", 1, 4))]
      : [rule(0, "SINGLE_CHOICE", "EASY", 1, 1), ...keys.slice(1, -2).map((_, i) => rule(i + 1, "MULTIPLE_CHOICE", "MEDIUM", 1, 2)), rule(keys.length - 2, "ESSAY", "HARD", 1, 5), rule(keys.length - 1, "ESSAY", "HARD", 1, 5)];
  const questions = blueprint.flatMap((r) => variants(keys[pools.indexOf(r.poolKey!)]!, sessionId, r));
  if (!isProgressive(blueprint) || !hasRotationCapacity(blueprint, questions)) throw new Error(`Incomplete BFFH066 bank: ${sessionId}`);
  return { seconds: kind === "SECTION_REVIEW" ? 18 * 60 : 60 * 60, blueprint, questions };
}
