import { p } from "./model";
import type { Text } from "../coding-companions";

type Lab = {
  title: Text; instructions: Text; task: Text; explain: Text;
  starter: string; solution: string; tests: { input: string; expectedOutput: string }[];
};
const lab = (title: Text, task: Text, explain: Text, sample: string, starter: string, solution: string, tests: Lab["tests"]): Lab => ({
  title, task, explain, tests,
  instructions: p(`Use Jupyter Notebook or the Learn editor. The sample line is \`${sample}\`. Read one JSON line; print only the requested numeric answer. The cases are fictional and include edge cases different from the sample.`, `Dùng Jupyter Notebook hoặc trình soạn Learn. Dòng mẫu là \`${sample}\`. Đọc một dòng JSON và chỉ in đúng kết quả số. Hồ sơ giả định; ca kiểm có trường hợp khác mẫu.`),
  starter: `import json\npayload = json.loads(input())\n# TODO: compute result from payload.\n${starter}\nprint(result)`,
  solution: `import json\npayload = json.loads(input())\n${solution}\nprint(result)`,
});
export const commerceLabs: Record<string, Lab> = {
  grain: lab(p("Code lab: count valid purchases per assigned shopper", "Bài code: đếm người đã phân nhóm có mua hợp lệ"),
    p("Input [assigned IDs, event rows]. Each row is [ID, event, in_window]. Count distinct assigned IDs with a purchase inside the window. Print an integer.", "Đầu vào [mã đã phân nhóm, các dòng sự kiện]. Mỗi dòng [mã, sự kiện, trong_kỳ]. Đếm mã khác nhau đã phân có mua trong kỳ. In số nguyên."),
    p("Intersect event IDs with assignment and keep only qualifying purchases in a set. The repeated event and unassigned user do not change the count.", "Giao mã sự kiện với nhóm đã phân và đưa lượt mua hợp lệ vào tập hợp. Tin lặp và người ngoài nhóm không đổi số đếm."),
    '[["a","b"],[["a","purchase",true],["a","purchase",true],["b","purchase",false]]]',
    "assigned, events = payload\nresult = 0",
    'assigned, events = payload\neligible = set(assigned)\nresult = len({user for user, event, inside in events if user in eligible and event == "purchase" and inside})',
    [{input:'[["a","b"],[["a","purchase",true],["a","purchase",true],["b","purchase",false]]]',expectedOutput:"1"},{input:'[["a","b","c"],[["a","purchase",true],["b","purchase",true],["c","view",true],["x","purchase",true]]]',expectedOutput:"2"},{input:'[["x"],[["x","view",true],["z","purchase",true]]]',expectedOutput:"0"}]),
  cohorts: lab(p("Code lab: eligible repeat-purchase rate", "Bài code: tỷ lệ mua lại trong nhóm đủ kỳ"),
    p("Input [window_days, rows], where each row is [observed_days, days_to_repeat_or_null] for one new buyer. Print the eligible repeat rate as a percent with one decimal; if nobody is eligible print NA.", "Đầu vào [số_ngày_cửa_sổ, các_dòng]; mỗi dòng [số_ngày_theo_dõi, ngày_mua_lại_hoặc_null] cho một khách mới. In tỷ lệ phần trăm của nhóm đủ kỳ với một số thập phân; nếu không ai đủ in NA."),
    p("Filter on observed days first. An eligible buyer counts as a repeat only if a repeat happened within the window. Always retain eligible nonbuyers in the denominator.", "Lọc theo số ngày theo dõi trước. Khách đủ kỳ chỉ được tính mua lại nếu lần mua nằm trong cửa sổ. Giữ người không mua lại trong mẫu số."),
    '[30,[[40,12],[33,35],[14,5],[31,null]]]',
    'window, rows = payload\nresult = "NA"',
    'window, rows = payload\neligible = [repeat for days, repeat in rows if days >= window]\ncount = sum(repeat is not None and 0 <= repeat <= window for repeat in eligible)\nresult = f"{100 * count / len(eligible):.1f}" if eligible else "NA"',
    [{input:'[30,[[40,12],[33,35],[14,5],[31,null]]]',expectedOutput:"33.3"},{input:'[14,[[14,14],[15,15],[22,3],[15,null]]]',expectedOutput:"50.0"},{input:'[30,[[20,5]]]',expectedOutput:"NA"}]),
  assignment: lab(p("Code lab: audit experimental assignment", "Bài code: rà bảng phân nhóm thử nghiệm"),
    p("Input [group labels, assignment rows]. Rows are [user, group]; the two labels give output order. Print unique count per group separated by a comma. If any user is assigned to both groups, print CONFLICT; identical duplicate rows count once.", "Đầu vào [nhãn nhóm, các dòng phân]; mỗi dòng [mã, nhóm], hai nhãn cho thứ tự in. In số người khác nhau mỗi nhóm, cách dấu phẩy. Nếu có người thuộc cả hai in CONFLICT; dòng trùng hệt chỉ tính một."),
    p("Build one set for each group. Check their intersection before calculating group sizes; identical duplicate rows disappear during set construction.", "Tạo mỗi nhóm một tập. Kiểm giao hai tập trước khi tính cỡ; dòng trùng hệt tự gộp khi lập tập."),
    '[["C","T"],[["a","C"],["a","C"],["b","T"]]]',
    'labels, rows = payload\nresult = ""',
    'labels, rows = payload\nleft, right = [{user for user, value in rows if value == label} for label in labels]\nresult = "CONFLICT" if left & right else f"{len(left)},{len(right)}"',
    [{input:'[["C","T"],[["a","C"],["a","C"],["b","T"]]]',expectedOutput:"1,1"},{input:'[["C","T"],[["a","C"],["a","T"]]]',expectedOutput:"CONFLICT"},{input:'[["C","T"],[["x","T"],["b","T"]]]',expectedOutput:"0,2"}]),
  lift: lab(p("Code lab: lift and an approximate confidence interval", "Bài code: mức tăng và khoảng tin cậy xấp xỉ"),
    p("Input [control buyers, control size, treatment buyers, treatment size]. If any arm has fewer than ten buyers or ten nonbuyers, print SMALL. Otherwise print treatment minus control and the two 95% bounds, in percentage points to two decimals, separated by commas. Use the unpooled standard error.", "Đầu vào [khách mua đối chứng, cỡ đối chứng, khách mua thử, cỡ thử]. Nếu nhóm nào có dưới mười người mua hoặc mười không mua, in SMALL. Nếu đủ, in tỷ lệ thử trừ đối chứng và hai cận 95%, theo điểm phần trăm với hai số thập phân, cách dấu phẩy. Dùng sai số chuẩn không gộp."),
    p("Calculate each proportion using its own denominator. The variance of the difference is the sum of the two estimated proportion variances. Multiply the difference and bounds by 100 only after calculation.", "Tính mỗi tỷ lệ với mẫu số riêng. Phương sai chênh lệch bằng tổng hai phương sai tỷ lệ ước lượng. Chỉ nhân 100 cho chênh và cận sau khi tính."),
    '[100,500,125,500]',
    'c, nc, t, nt = payload\nresult = "SMALL"',
    'from math import sqrt\nc, nc, t, nt = payload\nif min(c, nc-c, t, nt-t) < 10:\n    result = "SMALL"\nelse:\n    pc, pt = c/nc, t/nt\n    delta = pt-pc\n    margin = 1.96 * sqrt(pc*(1-pc)/nc + pt*(1-pt)/nt)\n    result = ",".join(f"{100*x:.2f}" for x in (delta, delta-margin, delta+margin))',
    [{input:'[100,500,125,500]',expectedOutput:"5.00,-0.17,10.17"},{input:'[8,45,12,50]',expectedOutput:"SMALL"},{input:'[50,200,30,200]',expectedOutput:"-10.00,-17.78,-2.22"}]),
};

export const commerceNotebook = (key: string, lang: 0 | 1, solved: boolean) =>
  `/course-materials/practice/ecommerce-analytics-and-experimentation/${key}-${solved ? "solution" : "starter"}-${lang ? "vi" : "en"}.ipynb`;
