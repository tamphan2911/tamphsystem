import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { inflationPath } from "./inflation-path";
import { t } from "./model";
import type { Card, Case } from "./review";

const single = (prompt: Bilingual, n: number, ...wrong: number[]) => ({
  prompt,
  correct: [number(n)],
  wrong: wrong.map(number),
});
const combo = (
  prompt: Bilingual,
  label: Bilingual,
  n: number,
  wrongValue: number,
  reason: Bilingual,
  wrongReason: Bilingual,
) => ({
  prompt,
  correct: [value(label, n), reason],
  wrong: [value(label, wrongValue), wrongReason],
});
const number = (n: number) =>
  t(
    new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(n),
    new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 3 }).format(n),
  );
const value = (label: Bilingual, n: number) =>
  t(`${label[0]}: ${number(n)[0]}`, `${label[1]}: ${number(n)[1]}`);
const pi = t("Inflation (%)", "Lạm phát (%)");
const output = t("New output gap (%)", "Chênh lệch sản lượng mới (%)");
const two = " Select two correct statements.";
const twoVi = " Chọn hai nhận định đúng.";

const easy: Case[] = [
  (i) => {
    const expected = 2 + i;
    return single(
      t(
        `Expected inflation is ${expected}%, the output gap is +2%, and new cost pressure is zero. With π = e + 0.5x + s, find inflation (%).`,
        `Kỳ vọng lạm phát là ${expected}%, chênh lệch sản lượng là +2%, không có áp lực chi phí mới. Theo π = e + 0,5x + s, tính lạm phát (%).`,
      ),
      expected + 1,
      expected,
      expected + 2,
      expected - 1,
    );
  },
  (i) => {
    const gap = -2 - i;
    return single(
      t(
        `The output gap is ${gap}%. If the Phillips coefficient is 0.5, what is the contribution from activity, in percentage points?`,
        `Chênh lệch sản lượng bằng ${gap}%. Với hệ số Phillips 0,5, hoạt động sản xuất đóng góp bao nhiêu điểm phần trăm vào lạm phát?`,
      ),
      gap / 2,
      gap,
      -gap / 2,
      0,
    );
  },
  (i) => {
    const initial = 3 + i;
    return single(
      t(
        `Last quarter's inflation was ${initial}%. Use e = 2 + 0.5 × (last inflation − 2). Find expected inflation this quarter (%).`,
        `Lạm phát quý trước là ${initial}%. Dùng e = 2 + 0,5 × (lạm phát quý trước − 2). Tính lạm phát kỳ vọng quý này (%).`,
      ),
      2 + 0.5 * (initial - 2),
      initial,
      initial + 2,
      0.5 * initial,
    );
  },
  (i) => {
    const potential = 100 * (i + 2);
    return single(
      t(
        `Potential output is ${potential} and actual output is ${98 * (i + 2)}. What is the output gap as a percentage of potential?`,
        `Sản lượng tiềm năng là ${potential}, thực tế là ${98 * (i + 2)}. Chênh lệch sản lượng bằng bao nhiêu phần trăm tiềm năng?`,
      ),
      -2,
      2,
      -0.02,
      98,
    );
  },
];

const medium: Case[] = [
  (i) => {
    const actual = 4 + i;
    const s = actual - 2 - 0.5 * -2;
    return combo(
      t(
        `Inflation is ${actual}% with expectations at 2%, the gap at −2%, and coefficient 0.5.${two}`,
        `Lạm phát là ${actual}%, kỳ vọng 2%, chênh lệch sản lượng −2% và hệ số 0,5.${twoVi}`,
      ),
      t(
        "Implied cost pressure (percentage points)",
        "Áp lực chi phí suy ra (điểm phần trăm)",
      ),
      s,
      actual - 2,
      t(
        "This residual alone does not establish a source for the cost pressure.",
        "Chỉ phần dư này chưa đủ để xác định áp lực chi phí đến từ đâu.",
      ),
      t(
        "Negative activity pressure means the aggregate price level is necessarily falling.",
        "Áp lực từ hoạt động sản xuất âm nghĩa là mặt bằng giá nhất thiết đang giảm.",
      ),
    );
  },
  (i) => {
    const added = 1 + i;
    return combo(
      t(
        `Expectations rise from 2% to ${2 + added}% with the same output gap and no change in costs.${two}`,
        `Lạm phát kỳ vọng tăng từ 2% lên ${2 + added}%, còn chênh lệch sản lượng và áp lực chi phí không đổi.${twoVi}`,
      ),
      t(
        "Inflation increase (percentage points)",
        "Mức tăng lạm phát (điểm phần trăm)",
      ),
      added,
      0.5 * added,
      t(
        "The short-run Phillips curve shifts up.",
        "Đường Phillips ngắn hạn dịch lên.",
      ),
      t(
        "The economy moves along the unchanged curve because expected inflation is on the horizontal axis.",
        "Nền kinh tế di chuyển dọc đường cũ vì lạm phát kỳ vọng nằm trên trục ngang.",
      ),
    );
  },
  (i) => {
    const initial = 4 + i;
    return combo(
      t(
        `Inflation was ${initial}% last quarter. The cost shock has ended, the gap is zero, and e = 2 + 0.25 × (last inflation − 2).${two}`,
        `Lạm phát quý trước là ${initial}%. Cú sốc chi phí đã hết, chênh lệch sản lượng bằng 0 và e = 2 + 0,25 × (lạm phát quý trước − 2).${twoVi}`,
      ),
      pi,
      2 + 0.25 * (initial - 2),
      2,
      t(
        "The remaining miss is explained by expectations in this exercise.",
        "Trong bài này, kỳ vọng giải thích phần lạm phát còn vượt mục tiêu.",
      ),
      t(
        "A fresh direct cost increase is required for inflation to exceed the target.",
        "Phải có thêm chi phí tăng trực tiếp thì lạm phát mới vượt mục tiêu.",
      ),
    );
  },
  (i) => {
    const gap = 2 + i;
    return combo(
      t(
        `Expected inflation is 2%; output is ${gap}% above potential and its Phillips coefficient is 0.5. There is no additional cost shock.${two}`,
        `Kỳ vọng lạm phát là 2%; sản lượng cao hơn tiềm năng ${gap}%, hệ số Phillips là 0,5. Không có cú sốc chi phí mới.${twoVi}`,
      ),
      pi,
      2 + 0.5 * gap,
      2 + gap,
      t(
        "A lower gap at fixed expectations and cost changes the point on the same curve.",
        "Nếu chênh lệch sản lượng giảm còn kỳ vọng và chi phí giữ nguyên, điểm di chuyển dọc đường cũ.",
      ),
      t(
        "The current positive gap proves that GDP growth accelerated from the previous quarter.",
        "Chênh lệch dương hiện nay chứng minh GDP tăng nhanh hơn quý trước.",
      ),
    );
  },
];

const hard: Case[] = [
  (i) => {
    const initial = 3 + i;
    const [q] = inflationPath(
      [{ demandGap: 0, costPressure: 0 }],
      0.8,
      0.8,
      initial,
    );
    return combo(
      t(
        `Previous inflation was ${initial}%, target is 2%, ρ = γ = 0.8, and d = s = 0. Use π = e + 0.5x + s, where e and x reflect the previous miss.${two}`,
        `Lạm phát quý trước là ${initial}%, mục tiêu 2%, ρ = γ = 0,8 và d = s = 0. Dùng π = e + 0,5x + s; e và x đều tính từ độ lệch quý trước.${twoVi}`,
      ),
      pi,
      q!.inflation,
      q!.expected,
      t(
        "The stronger response lowers inflation partly by making the gap negative.",
        "Phản ứng mạnh làm lạm phát giảm một phần vì chênh lệch sản lượng âm.",
      ),
      t(
        "The rule lowers the direct cost term, not the output gap.",
        "Quy tắc làm giảm cú sốc chi phí trực tiếp, không làm đổi chênh lệch sản lượng.",
      ),
    );
  },
  (i) => {
    const s = i + 1;
    return combo(
      t(
        `Case A has d = 0 and s = ${s} in quarter 1. Case B has d = ${2 * s} and s = 0. Initially π = 2% in both, and x = d − γ(previous miss); the Phillips coefficient is 0.5.${two}`,
        `Quý 1, trường hợp A có d = 0 và s = ${s}; trường hợp B có d = ${2 * s} và s = 0. Lạm phát trước đó đều là 2%, x = d − γ × độ lệch quý trước; hệ số Phillips bằng 0,5.${twoVi}`,
      ),
      t(
        "First-quarter inflation in both cases (%)",
        "Lạm phát quý 1 của cả hai (%)",
      ),
      2 + s,
      2 + 2 * s,
      t(
        "First-quarter activity is stronger in B even though first-quarter inflation is the same.",
        "Hoạt động kinh tế quý 1 mạnh hơn ở B dù lạm phát quý 1 giống nhau.",
      ),
      t(
        "The policy response has already narrowed the gap in B because current inflation overshoots.",
        "Phản ứng chính sách đã thu hẹp chênh lệch ở B vì lạm phát hiện tại vượt mục tiêu.",
      ),
    );
  },
  (i) => {
    const previous = 4 + i;
    const [q] = inflationPath(
      [{ demandGap: -1, costPressure: 0 }],
      0.6,
      0.5,
      previous,
    );
    return combo(
      t(
        `The inflation target is 2% and previous inflation was ${previous}%. Use ρ = 0.6, γ = 0.5, and d = −1, with no new cost pressure. The policy rule is x = d − γ(previous miss).${two}`,
        `Mục tiêu lạm phát là 2%, lạm phát quý trước ${previous}%. Dùng ρ = 0,6, γ = 0,5 và d = −1, không có áp lực chi phí mới. Quy tắc là x = d − γ × độ lệch quý trước.${twoVi}`,
      ),
      output,
      q!.gap,
      -0.5 * (previous - 2),
      t(
        "Both prior weak demand and the response contribute to the shortfall.",
        "Cầu yếu sẵn và phản ứng chính sách đều góp phần làm hụt sản lượng.",
      ),
      t(
        "All activity weakness is due to policy; the starting demand gap is zero.",
        "Toàn bộ phần hụt do chính sách; chênh lệch ban đầu do cầu bằng 0.",
      ),
    );
  },
  (i) => {
    const previous = 3 + i;
    return combo(
      t(
        `After a one-quarter shock, previous inflation was ${previous}%. With ρ = 0.2, γ = 0.4, target 2%, d = s = 0, and Phillips coefficient 0.5, compare the first full quarter after the shock with no policy reaction.${two}`,
        `Sau cú sốc một quý, lạm phát quý trước là ${previous}%. Với ρ = 0,2, γ = 0,4, mục tiêu 2%, d = s = 0 và hệ số Phillips 0,5, so quý đầu sau cú sốc với trường hợp không phản ứng chính sách.${twoVi}`,
      ),
      pi,
      2,
      2 + 0.2 * (previous - 2),
      t(
        "In this parameterization, returning to target immediately costs a negative output gap.",
        "Với bộ hệ số này, đưa lạm phát về mục tiêu ngay phải đánh đổi bằng chênh lệch sản lượng âm.",
      ),
      t(
        "A return to 2% reverses the price-level increase during the shock.",
        "Trở lại 2% đảo ngược mức tăng mặt bằng giá trong thời gian xảy ra cú sốc.",
      ),
    );
  },
];

const cards = (rows: [Bilingual, Bilingual][]): Card[] =>
  rows.map(([term, meaning]) => ({ term, meaning }));

export const inflationReview = {
  easy,
  medium,
  hard,
  cards: cards([
    [
      t(
        "Activity expands at fixed expectations and costs",
        "Sản xuất mở rộng, kỳ vọng và chi phí giữ nguyên",
      ),
      t(
        "Move along the current short-run Phillips curve.",
        "Di chuyển dọc đường Phillips ngắn hạn hiện tại.",
      ),
    ],
    [
      t(
        "Expected inflation increases at every output gap",
        "Lạm phát kỳ vọng tăng tại mọi mức chênh lệch sản lượng",
      ),
      t(
        "Shift the short-run Phillips curve up even without a change in demand.",
        "Đường Phillips ngắn hạn dịch lên dù cầu không đổi.",
      ),
    ],
    [
      t(
        "Actual output is less than potential but above the previous quarter",
        "Sản lượng thực tế thấp hơn tiềm năng nhưng cao hơn quý trước",
      ),
      t(
        "The output gap is negative while quarterly growth is positive.",
        "Chênh lệch sản lượng âm nhưng tăng trưởng theo quý dương.",
      ),
    ],
    [
      t("Inflation falls from 5% to 3%", "Lạm phát giảm từ 5% xuống 3%"),
      t(
        "Prices rise more slowly; the overall index still increases.",
        "Giá tăng chậm lại; chỉ số giá chung vẫn tăng.",
      ),
    ],
    [
      t(
        "Fuel contributes 1 point while other terms stay fixed",
        "Nhiên liệu đóng góp một điểm phần trăm, các phần khác không đổi",
      ),
      t(
        "The direct cost component raises total inflation by one point in that period.",
        "Trong kỳ đó, phần chi phí trực tiếp làm lạm phát chung tăng một điểm phần trăm.",
      ),
    ],
    [
      t(
        "ρ is small in the lesson's expectations rule",
        "ρ nhỏ trong quy tắc kỳ vọng của bài",
      ),
      t(
        "People's forecasts stay relatively close to target after a miss.",
        "Dự báo vẫn khá sát mục tiêu sau một kỳ lạm phát đi chệch.",
      ),
    ],
    [
      t(
        "γ is measured in gap points per previous inflation point",
        "Đơn vị của γ là điểm chênh lệch sản lượng trên mỗi điểm lạm phát lệch mục tiêu kỳ trước",
      ),
      t(
        "Do not read the coefficient as a policy interest-rate change.",
        "Không đọc hệ số này như mức thay đổi lãi suất điều hành.",
      ),
    ],
  ]),
  transfer: cards([
    [
      t(
        "Two scenarios share a 3% headline, but only one shows a positive gap",
        "Hai kịch bản đều có lạm phát 3%, nhưng chỉ một kịch bản có chênh lệch sản lượng dương",
      ),
      t(
        "The headline is insufficient to distinguish the demand and cost stories.",
        "Lạm phát chung không đủ để tách nguyên nhân từ cầu và chi phí.",
      ),
    ],
    [
      t(
        "Inflation was at target last quarter but fuel costs jump this quarter",
        "Lạm phát quý trước đúng mục tiêu, nhưng chi phí nhiên liệu tăng mạnh quý này",
      ),
      t(
        "The lagged rule does not change this quarter's gap on account of the new miss alone.",
        "Theo quy tắc có độ trễ, riêng độ lệch mới chưa làm chênh lệch sản lượng quý này đổi.",
      ),
    ],
    [
      t(
        "A temporary input shock stops but broad expectations stay above target",
        "Cú sốc đầu vào tạm thời đã qua nhưng kỳ vọng lạm phát vẫn cao hơn mục tiêu",
      ),
      t(
        "Subsequent inflation can remain high even without a fresh input contribution.",
        "Lạm phát về sau vẫn có thể cao dù đầu vào không đóng góp thêm.",
      ),
    ],
    [
      t(
        "A strong response hits target sooner while deepening shortfalls",
        "Phản ứng mạnh đưa lạm phát về mục tiêu sớm hơn nhưng sản lượng hụt sâu hơn",
      ),
      t(
        "Ranking the paths requires comparing both objectives, not inflation alone.",
        "Muốn xếp hạng các lộ trình, phải so cả hai mục tiêu chứ không chỉ lạm phát.",
      ),
    ],
    [
      t(
        "Revising potential output lowers the estimated output gap while inflation and expectations are unchanged",
        "Ước lại sản lượng tiềm năng làm chênh lệch ước tính giảm, còn lạm phát và kỳ vọng không đổi",
      ),
      t(
        "The implied residual cost term rises if the slope remains positive and fixed.",
        "Phần dư quy cho chi phí tăng nếu độ dốc dương và giữ nguyên.",
      ),
    ],
    [
      t(
        "The cost term is zero, the gap is −2%, and coefficient 0.5",
        "Cú sốc chi phí bằng 0, chênh lệch sản lượng −2%, hệ số 0,5",
      ),
      t(
        "Actual inflation is one point below expected inflation.",
        "Lạm phát thực tế thấp hơn kỳ vọng một điểm phần trăm.",
      ),
    ],
    [
      t(
        "Both paths share the same demand and cost inputs, but only the expectations rule differs",
        "Hai lộ trình dùng cùng đầu vào về cầu và chi phí, chỉ khác quy tắc kỳ vọng",
      ),
      t(
        "Within the model, any later divergence can be traced to expectations and their feedback, not different shocks.",
        "Trong mô hình, khác biệt về sau xuất phát từ kỳ vọng và phản hồi của nó, không phải cú sốc khác nhau.",
      ),
    ],
  ]),
};
