import { createHash } from "node:crypto";
import { slotKey, type BankQuestion, type Definition, type Rule } from "../../../../apps/web/sites/learn/lib/exerciseRules";
import { scienceStudios } from "./studios/data-science";
import { pair as p, studioNumber, type Studio } from "./studios/model";

type Case = Studio["examples"][number][1];
// Different inputs from the three ungraded notebook scenarios. Each case respects its exercise's domain.
const auditCases: Record<string, readonly Case[]> = {
  grain: [[471, 471, 471], [314, 221, 314], [444, 222, 333]],
  parse: [[-999, -999, 0], [5, -999, 0], [0, 8, 2]],
  constraints: [[1, 2, 5], [1, 5, 7], [0, 5, 7]],
  "signed-gap": [[9, 5, 14], [9, 5, 18], [19, 7, 23]],
  coverage: [[60, 39, 3], [96, 90, 18], [40, 35, 1]],
  quantiles: [[16, 16, 2], [13, 100, 17], [999, 120, 42]],
  shape: [[3, 8, 6], [5, 5, 2], [2, 12, 3]],
  axis: [[15, 11, 9], [14, 3, 0], [0, 0, 0]],
  "mask-boundary": [[7, 7, 13], [13, 7, 13], [6, 7, 13]],
  broadcast: [[21, 25, 3], [9, 11, -2], [45, 30, 0]],
  clipping: [[0, 2, 4], [-2, 13, 8], [5, 8, 6]],
  "nan-mean": [[-99, -99, 0], [4, -99, 2], [0, 3, 12]],
  "group-count": [[18, 2, 12], [18, 4, 0], [18, 18, 3]],
  "join-fanout": [[4, 4, 8], [7, 0, 9], [6, 1, 2]],
  "weighted-groups": [[3, 4, 13], [6, 4, 0], [8, 2, 5]],
  pivot: [[245, 30, 90], [24, 37, 27], [64, 64, 10]],
  "unique-keys": [[1, 1, 0], [4, 0, 0], [2, 6, 1]],
  "derived-margin": [[5, 10, 5], [5, 20, 8], [5, 8, 10]],
  drift: [[18, 60, 28], [40, 80, 52], [10, 20, 50]],
  "event-grain": [[7, 80, 560], [17, 100, 272], [0, 75, 160]],
  flows: [[100, 59, 23], [80, 80, 0], [20, 16, 7]],
  resolution: [[400, 2, 9], [50, 2, 2], [125, 6, 9]],
  "missing-envelope": [[10, 10, 20], [15, 5, 5], [4, 33, 0]],
  "outlier-impact": [[4, 80, 20], [5, 330, 250], [7, 75, 15]],
  "version-delta": [[95, 9, 8], [85, 0, 13], [16, 0, 0]],
  "relative-magnitude": [[120, 108, 10], [120, 107, 10], [120, 110, 10]],
  "privacy-cells": [[60, 27, 30], [50, 29, 16], [70, 39, 30]],
};

const formatted = (studio: Studio, input: Case) => Number(studio.calculate(...input).toFixed(4));
const code = (studio: Studio, input?: Case) => ["```python", ...(input ? [`a, b, c = ${input.join(", ")}`] : []), studio.python, 'print(format(round(answer, 4), ".12g"))', "```"].join("\n");
const insert = (values: number[], correct: number, position: number) => {
  values.splice(position, 0, correct);
  return values;
};
const layout = (studio: Studio, lang: 0 | 1) => studio.variables.map((label, i) => `${String.fromCharCode(97 + i)}: ${label[lang]}`).join("; ");
const interpretations = [
  [
    [p("An extract has 120 valid order IDs and 83 distinct known buyer IDs. Three orders lack a buyer ID. What can the analyst report?", "Tệp có 120 mã đơn hợp lệ và 83 mã khách khác nhau đã biết. Ba đơn thiếu mã khách. Có thể báo cáo gì?"), p("120 orders and at least 83 known distinct buyers", "120 đơn và ít nhất 83 khách khác nhau đã xác định"), p("Exactly 86 buyers", "Chính xác 86 khách"), p("117 orders, because missing buyer IDs remove orders", "117 đơn vì phải bỏ đơn thiếu mã khách")],
    [p("A summary shows spread 0 for two stores. One has four equal usable readings; the other has no usable readings and a legacy display default. What should change in the report?", "Báo cáo ghi khoảng biến thiên bằng 0 ở hai cửa hàng. Một nơi có bốn số đo bằng nhau; nơi kia không có số đo dùng được và màn hình dùng số mặc định. Nên sửa báo cáo thế nào?"), p("Show usable count and mark the empty store's spread as undefined", "Ghi số quan sát dùng được và đánh dấu khoảng biến thiên của nơi thiếu dữ liệu là không xác định"), p("Conclude both stores had constant measurements", "Kết luận cả hai nơi có số đo không đổi"), p("Replace all missing inputs with observed zeros", "Thay mọi dữ liệu thiếu bằng số 0 đã quan sát")],
  ],
  [
    [p("A matrix has 4 rows (stores) and 7 columns (days). The report needs one total for each day. What output validates the selected reduction?", "Ma trận có 4 hàng là cửa hàng và 7 cột là ngày. Báo cáo cần một tổng cho mỗi ngày. Kết quả nào xác nhận cách tổng hợp đúng?"), p("`axis=0` yields 7 values, one for each day", "`axis=0` cho 7 giá trị, mỗi ngày một tổng"), p("`axis=1` yields 7 values, one for each day", "`axis=1` cho 7 giá trị, mỗi ngày một tổng"), p("A single scalar verifies all 7 daily totals", "Một số duy nhất xác nhận cả 7 tổng theo ngày")],
    [p("Two adjacent categories use `[5, 12)` and `[12, 20)`. An observed value is exactly 12. Which fitted mask interpretation is correct?", "Hai nhóm liền nhau dùng khoảng `[5, 12)` và `[12, 20)`. Giá trị đo đúng bằng 12. Cách hiểu mặt nạ nào đúng?"), p("The second category only", "Chỉ thuộc nhóm thứ hai"), p("Both categories", "Thuộc cả hai nhóm"), p("Neither category", "Không thuộc nhóm nào")],
  ],
  [
    [p("A branch lookup join changes 40 transaction rows into 43, while no transaction ID disappears. The lookup was intended to be unique by branch. Which check comes first?", "Ghép bảng tra chi nhánh làm 40 dòng giao dịch thành 43, không mất mã giao dịch nào. Bảng tra lẽ ra chỉ có một dòng mỗi chi nhánh. Cần kiểm tra gì trước?"), p("Investigate repeated lookup keys and reconcile the totals before reporting", "Kiểm tra khóa lặp ở bảng tra rồi đối chiếu lại tổng trước khi báo cáo"), p("Accept the new total because the join did not drop a transaction ID", "Chấp nhận tổng mới vì không mất mã giao dịch"), p("Drop any repeated currency amounts", "Xóa mọi dòng có số tiền trùng nhau")],
    [p("A small group has mean 90 based on 2 usable rows. A large group has mean 30 based on 18 usable rows. Which estimate describes the pooled observations?", "Nhóm nhỏ có trung bình 90 từ 2 dòng dùng được. Nhóm lớn có trung bình 30 từ 18 dòng. Chỉ tiêu nào mô tả toàn bộ quan sát gộp?"), p("36, because each usable observation gets equal weight", "36, vì mỗi quan sát dùng được có cùng trọng số"), p("60, because each group must always get equal weight", "60, vì mọi nhóm luôn phải có cùng trọng số"), p("30, because smaller groups must be discarded", "30, vì phải bỏ nhóm nhỏ")],
  ],
  [
    [p("A chart moves from 15% to 25%; its notes show 15 successes in both periods. Which finding is supported?", "Biểu đồ tăng từ 15% lên 25%; chú thích ghi cả hai kỳ đều có 15 lượt thành công. Kết luận nào có căn cứ?"), p("The eligible denominator got smaller; the chart does not prove improved performance", "Mẫu số đủ điều kiện giảm; biểu đồ không chứng minh hiệu quả tăng"), p("The numerator grew by 10 successes", "Tử số tăng 10 lượt thành công"), p("A larger sample explains the rise", "Mẫu lớn hơn làm tỷ lệ tăng")],
    [p("An outcome report gives 45 confirmed successes, 35 confirmed failures, and 20 missing in a known cohort of 100. What does the interval from 45% to 65% mean?", "Trong nhóm 100 người, báo cáo có 45 thành công, 35 thất bại đã xác nhận và 20 kết quả thiếu. Khoảng từ 45% đến 65% có nghĩa gì?"), p("It bounds the possible cohort rate under the two extreme assignments of the missing outcomes", "Đó là hai cận của tỷ lệ trong nhóm khi gán các kết quả thiếu theo hai trường hợp cực đoan"), p("It is a 95% confidence interval", "Đó là khoảng tin cậy 95%"), p("It assumes that all missing subjects had the same outcome as the observed average", "Khoảng giả định mọi người thiếu dữ liệu có kết quả bằng trung bình đã quan sát")],
  ],
] as const;

export function masterclassQuestionAdditions(sessionId: string, blueprint: Rule[], sectionIds: readonly string[], defaultSection: string) {
  const result: BankQuestion[] = [];
  const signatures = new Set<string>();
  for (const rule of blueprint) {
    const index = sectionIds.indexOf(rule.poolKey ?? defaultSection);
    if (index < 0) continue;
    if (rule.kind === "SINGLE_CHOICE") {
      for (const [i, [stem, correct, wrongA, wrongB]] of interpretations[index]!.entries()) {
        const position = (index + i) % 3;
        const labels = [wrongA, wrongB];
        labels.splice(position, 0, correct);
        const signature = JSON.stringify([slotKey(rule), stem[0]]);
        if (signatures.has(signature)) continue;
        signatures.add(signature);
        result.push({
          id: createHash("sha256").update(JSON.stringify([sessionId, slotKey(rule), "interpretation", i])).digest("hex").slice(0, 32),
          kind: rule.kind, difficulty: rule.difficulty, poolKey: rule.poolKey ?? null,
          prompt: stem[0], promptVi: stem[1],
          definition: { options: labels.map((label) => label[0]), correct: [position] },
          definitionVi: { options: labels.map((label) => label[1]), correct: [position] },
        });
      }
    }
    for (const studio of scienceStudios[index]!) {
      const cases = auditCases[studio.id.slice(3)]!;
      const outputs = cases.map((input) => formatted(studio, input));
      const question = (variant: number, prompt: ReturnType<typeof p>, build: (lang: 0 | 1) => Definition) => {
        const first = build(0);
        const signature = JSON.stringify([slotKey(rule), prompt[0], first]);
        if (signatures.has(signature)) return;
        signatures.add(signature);
        result.push({
          id: createHash("sha256").update(JSON.stringify([sessionId, slotKey(rule), studio.id, variant])).digest("hex").slice(0, 32),
          kind: rule.kind, difficulty: rule.difficulty, poolKey: rule.poolKey ?? null,
          prompt: prompt[0], definition: first, promptVi: prompt[1], definitionVi: build(1),
        });
      };
      const topic = studio.title;
      if (rule.kind === "MATCHING") {
        // Every result must appear once for unambiguous matching.
        if (new Set(outputs).size !== outputs.length) continue;
        question(0, p(`${topic[0]}: match each input row to the result printed by the code. Assign a, b, c afresh for each row. ${layout(studio, 0)}.\n\n${code(studio)}`, `${topic[1]}: ghép từng dòng đầu vào với kết quả mã in ra. Gán lại a, b, c cho mỗi dòng. ${layout(studio, 1)}.\n\n${code(studio)}`), (l) => ({
          pairs: cases.map((row, i) => ({ left: `a=${row[0]}, b=${row[1]}, c=${row[2]}`, right: studioNumber(outputs[i]!, l) })),
        }));
        continue;
      }
      for (const [i, input] of cases.entries()) {
        const answer = outputs[i]!;
        const decimals = Math.abs(answer) > 1 ? 1 : 0.5;
        const wrong = [answer - decimals, answer + decimals];
        if (rule.kind === "SINGLE_CHOICE") {
          const position = (studio.id.length + i) % 3;
          const values = insert(wrong, answer, position);
          question(i, p(`${topic[0]}: run or trace the code. What does it print?\n\n${code(studio, input)}`, `${topic[1]}: chạy hoặc đọc từng bước đoạn mã. Mã in ra gì?\n\n${code(studio, input)}`), (l) => ({ options: values.map((value) => studioNumber(value, l)), correct: [position] }));
        } else if (rule.kind === "MULTIPLE_CHOICE") {
          const next = (i + 1) % cases.length;
          const a = outputs[i]!, b = outputs[next]!;
          question(i, p(`${topic[0]}: choose the two true statements after executing the calculation for both inputs. ${layout(studio, 0)}.\n\n${code(studio, input)}\n\n${code(studio, cases[next])}`, `${topic[1]}: chọn hai nhận định đúng sau khi chạy phép tính với cả hai đầu vào. ${layout(studio, 1)}.\n\n${code(studio, input)}\n\n${code(studio, cases[next])}`), (l) => {
            const line = (n: number, value: number) => `(${cases[n]!.join(", ")}) ${l ? "in" : "prints"} ${studioNumber(value, l)}`;
            const options = [line(i, a), line(next, b + 1), line(i, a === 0 ? 1 : 0), line(next, b)];
            const offset = i % options.length;
            return { options: [...options.slice(offset), ...options.slice(0, offset)], correct: [0, 3].map((x) => (x - offset + 4) % 4).sort((x, y) => x - y) };
          });
        } else if (rule.kind === "SHORT_ANSWER") {
          const alternate = cases[(i + 1) % cases.length]!;
          const diff = Number((outputs[(i + 1) % cases.length]! - answer).toFixed(4));
          const compare = `${code(studio, input)}\n\n${code(studio, alternate)}`;
          question(i, p(`${topic[0]}: run both cells. Enter the second printed result minus the first, to four decimal places if needed.\n\n${compare}`, `${topic[1]}: chạy cả hai ô mã. Nhập kết quả in ở ô sau trừ ô trước, làm tròn đến bốn chữ số thập phân nếu cần.\n\n${compare}`), (l) => ({ accepted: [...new Set([String(diff), diff.toFixed(4), studioNumber(diff, l)])], grading: "exact" }));
        }
      }
    }
  }
  return result;
}
