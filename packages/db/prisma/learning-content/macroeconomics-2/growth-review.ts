import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { accountingResidual, growthStep, steadyCapital } from "./growth-model";
import { t } from "./model";
import type { Card, Case } from "./review";

const en = new Intl.NumberFormat("en", {
  maximumFractionDigits: 2,
  useGrouping: false,
});
const vi = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 2,
  useGrouping: false,
});
const n = (x: number) => t(en.format(x || 0), vi.format(x || 0));
const v = (name: Bilingual, x: number) =>
  t(`${name[0]}: ${n(x)[0]}`, `${name[1]}: ${n(x)[1]}`);
const single = (prompt: Bilingual, answer: number, ...wrong: number[]) => ({
  prompt,
  correct: [n(answer)],
  wrong: wrong.map(n),
});
const double = (
  prompt: Bilingual,
  name: Bilingual,
  answer: number,
  alternative: number,
  reason: Bilingual,
  wrong: Bilingual,
) => ({
  prompt: t(
    prompt[0] + " Select two statements.",
    prompt[1] + " Chọn hai nhận định đúng.",
  ),
  correct: [v(name, answer), reason],
  wrong: [v(name, alternative), wrong],
});
const c = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const residual = t(
  "Growth accounting residual (log points)",
  "Phần dư hạch toán tăng trưởng (điểm log)",
);
const next = t("Next-period capital per worker", "Vốn trên lao động kỳ sau");
const steady = t("Steady output per worker", "Sản lượng dừng trên lao động");
const inputs = { saving: 0.25, depreciation: 0.05, productivity: 1 };

const easy: Case[] = [
  (i) => {
    const output = 4 + i;
    return single(
      t(
        `Log output growth is ${output} and log labor-hour growth is 2. What is log output growth per hour?`,
        `Tăng trưởng log sản lượng là ${output}, tăng trưởng log số giờ làm là 2. Tăng trưởng log sản lượng mỗi giờ bằng bao nhiêu?`,
      ),
      output - 2,
      output + 2,
      output,
      output - 1,
    );
  },
  (i) => {
    const capital = 16 + 4 * i;
    return single(
      t(
        `Capital per worker starts at ${capital}. Gross investment is 2 per worker and depreciation is 1.5. What is next-period capital per worker with the labor force fixed?`,
        `Vốn trên lao động ban đầu là ${capital}, đầu tư gộp trên lao động bằng 2 và khấu hao 1,5. Vốn mỗi lao động kỳ sau bằng bao nhiêu nếu số lao động không đổi?`,
      ),
      capital + 0.5,
      capital - 0.5,
      capital + 2,
      capital - 1.5,
    );
  },
  (i) => {
    const k = (4 + i) ** 2;
    return single(
      t(
        `With y = √k and opening k = ${k}, what is current output per worker?`,
        `Với y = √k và vốn đầu kỳ k = ${k}, sản lượng hiện tại trên lao động bằng bao nhiêu?`,
      ),
      4 + i,
      k,
      2 * (4 + i),
      k - (4 + i),
    );
  },
  (i) => {
    const y = 16 + 4 * i;
    return single(
      t(
        `Current output per worker is ${y} and the saving rate is 25%. How much output per worker is consumed now?`,
        `Sản lượng hiện tại trên lao động là ${y}, tỷ lệ tiết kiệm 25%. Mỗi lao động tiêu dùng bao nhiêu sản lượng kỳ này?`,
      ),
      0.75 * y,
      0.25 * y,
      y,
      1.25 * y,
    );
  },
];

const medium: Case[] = [
  (i) => {
    const y = 4 + i;
    return double(
      t(
        `Output log growth is ${y}, capital log growth is 5, and labor-hour log growth is 2. The capital share is 0.4.`,
        `Tăng trưởng log sản lượng là ${y}, vốn là 5, số giờ làm là 2. Tỷ trọng vốn là 0,4.`,
      ),
      residual,
      accountingResidual(y, 5, 2, 0.4),
      y - 2,
      t(
        "The residual differs from the growth of output per hour.",
        "Phần dư khác tăng trưởng sản lượng mỗi giờ.",
      ),
      t(
        "The residual proves the exact amount of new technology invented.",
        "Phần dư chứng minh chính xác lượng công nghệ mới đã được phát minh.",
      ),
    );
  },
  (i) => {
    const k = (4 + i) ** 2;
    const row = growthStep(k, { ...inputs, depreciation: 0.08 });
    return double(
      t(
        `Start with k = ${k}, y = √k, a saving rate of 25%, depreciation of 8%, and no labor growth. Calculate k next period.`,
        `Bắt đầu với k = ${k}, y = √k, tỷ lệ tiết kiệm 25%, khấu hao 8%, số lao động không tăng. Tính k kỳ sau.`,
      ),
      next,
      row.nextCapital,
      k + row.investment,
      t(
        "Positive gross investment does not ensure the stock rises if replacement costs exceed it.",
        "Đầu tư gộp dương không bảo đảm vốn tăng nếu phần bù hao mòn lớn hơn.",
      ),
      t(
        "Depreciation affects only consumption and should be excluded from the capital update.",
        "Khấu hao chỉ ảnh hưởng tiêu dùng nên không đưa vào phép tính vốn kỳ sau.",
      ),
    );
  },
  (i) => {
    const saving = 0.2 + 0.05 * i;
    const k = steadyCapital({ ...inputs, saving });
    return double(
      t(
        `For y = √k, no labor growth and depreciation of 5%, find the positive steady output per worker at saving of ${n(saving * 100)[0]}%.`,
        `Với y = √k, số lao động không tăng, khấu hao 5%, tìm sản lượng dừng dương trên lao động khi tỷ lệ tiết kiệm là ${n(saving * 100)[1]}%.`,
      ),
      steady,
      Math.sqrt(k),
      k,
      t(
        "Investment equals depreciation in the steady state.",
        "Đầu tư bằng khấu hao ở trạng thái dừng.",
      ),
      t(
        "A positive steady output requires a positive net increase in capital each period.",
        "Sản lượng dừng dương đòi vốn tăng ròng dương mỗi kỳ.",
      ),
    );
  },
  (i) => {
    const opening = (4 + i) ** 2;
    return double(
      t(
        `A saving-rate increase from 25% to 30% takes effect when opening k is already set at ${opening}. Productivity is 1 and y = √k. Which result describes this period?`,
        `Tỷ lệ tiết kiệm tăng từ 25% lên 30% khi vốn đầu kỳ đã được xác định ở ${opening}. Năng suất bằng 1 và y = √k. Kết quả nào đúng cho kỳ này?`,
      ),
      t("Current consumption per worker", "Tiêu dùng hiện tại trên lao động"),
      0.7 * Math.sqrt(opening),
      0.75 * Math.sqrt(opening),
      t(
        "Current output is unchanged; the saving change affects next period's capital.",
        "Sản lượng kỳ này không đổi; tiết kiệm thay đổi làm đổi vốn kỳ sau.",
      ),
      t(
        "Current output immediately rises by the full increase in investment.",
        "Sản lượng hiện tại tăng ngay bằng phần đầu tư tăng thêm.",
      ),
    );
  },
];

const hard: Case[] = [
  (i) => {
    const g = 5 + i;
    const found = accountingResidual(g, 6, 3, 0.4);
    return double(
      t(
        `Log output grows ${g} and capital 6, with share 0.4. The hours estimate is revised from 2 to 3; nothing else is revised. What is the new residual and what can be inferred?`,
        `Tăng trưởng log sản lượng là ${g}, vốn là 6 với tỷ trọng 0,4. Ước lượng số giờ được sửa từ 2 thành 3, không sửa các số khác. Phần dư mới bằng bao nhiêu và có thể suy ra gì?`,
      ),
      residual,
      found,
      accountingResidual(g, 6, 2, 0.4),
      t(
        "The residual changes mechanically with measurement; it is not proof of a technology event.",
        "Phần dư thay đổi do cập nhật số đo; không chứng minh công nghệ thực sự đổi.",
      ),
      t(
        "Revising hours cannot affect the residual because the output observation was unchanged.",
        "Sửa số giờ không thể đổi phần dư vì số sản lượng không đổi.",
      ),
    );
  },
  (i) => {
    const saving = 0.55 + i * 0.025;
    const high = { ...inputs, saving };
    const c0 = growthStep(steadyCapital({ ...inputs, saving: 0.5 }), {
      ...inputs,
      saving: 0.5,
    }).consumption;
    const c1 = growthStep(steadyCapital(high), high).consumption;
    return double(
      t(
        `Raise saving from 50% to ${n(100 * saving)[0]}% in y = √k with depreciation of 5% and no labor growth. Compare old and new steady states; round consumption to two decimals.`,
        `Tăng tỷ lệ tiết kiệm từ 50% lên ${n(100 * saving)[1]}% trong y = √k, khấu hao 5%, số lao động không tăng. So hai trạng thái dừng, làm tròn tiêu dùng đến hai chữ số.`,
      ),
      t(
        "New steady consumption per worker",
        "Tiêu dùng dừng mới trên lao động",
      ),
      c1,
      c0,
      t(
        "Output rises but consumption falls because the higher steady capital requires more replacement.",
        "Sản lượng tăng nhưng tiêu dùng giảm vì mức vốn cao hơn cần đầu tư bù hao mòn nhiều hơn.",
      ),
      t(
        "Increasing the steady capital stock necessarily raises steady consumption.",
        "Tăng vốn ở trạng thái dừng nhất thiết làm tiêu dùng dừng tăng.",
      ),
    );
  },
  (i) => {
    const a = 0.6 + 0.05 * i;
    const lower = { ...inputs, productivity: a };
    const output = a * Math.sqrt(steadyCapital(lower));
    return double(
      t(
        `Two economies have the same s = 0.25 and δ = 0.05 and fixed labor. One has A = 1 and one has A = ${n(a)[0]}. Both use y = A√k. Find steady output of the lower-productivity economy.`,
        `Hai nền kinh tế có cùng s = 0,25, δ = 0,05 và số lao động cố định. Một bên có A = 1, bên kia A = ${n(a)[1]}. Cả hai dùng y = A√k. Tính sản lượng dừng của bên năng suất thấp.`,
      ),
      steady,
      output,
      5 * a,
      t(
        "Productivity affects both output at a given capital stock and the capital accumulated in steady state.",
        "Năng suất ảnh hưởng cả sản lượng tại cùng mức vốn lẫn lượng vốn tích lũy ở trạng thái dừng.",
      ),
      t(
        "The two economies must reach equal levels because their saving rates match.",
        "Hai bên nhất thiết đạt cùng mức vì tỷ lệ tiết kiệm bằng nhau.",
      ),
    );
  },
  (i) => {
    const low = (2 + i / 4) ** 2;
    const high = (6 + i / 4) ** 2;
    const after =
      growthStep(high, inputs).nextCapital -
      growthStep(low, inputs).nextCapital;
    return double(
      t(
        `Two economies share y = √k, s = 0.25 and δ = 0.05 with fixed labor. Their initial k values are ${n(low)[0]} and ${n(high)[0]}. What is the capital gap after one update, rounded to two decimals?`,
        `Hai nền kinh tế cùng dùng y = √k, s = 0,25, δ = 0,05 và giữ số lao động cố định. Vốn ban đầu lần lượt là ${n(low)[1]} và ${n(high)[1]}. Chênh lệch vốn sau một lần cập nhật bằng bao nhiêu, làm tròn đến hai chữ số?`,
      ),
      t("New capital gap", "Chênh lệch vốn mới"),
      after,
      high - low,
      t(
        "The gap narrows because lower capital rises and higher capital falls toward their common positive steady level.",
        "Khoảng cách thu hẹp vì bên ít vốn tăng và bên nhiều vốn giảm về cùng mức dừng dương.",
      ),
      t(
        "The model implies every pair of economies has the same target regardless of productivity.",
        "Mô hình nói mọi cặp nền kinh tế đều có cùng đích bất kể năng suất.",
      ),
    );
  },
];

export const growthReview = {
  easy,
  medium,
  hard,
  cards: [
    c(
      t(
        "Gross investment just covers depreciation",
        "Đầu tư gộp vừa đủ bù khấu hao",
      ),
      t(
        "Capital per worker is unchanged under the fixed-labor assumption.",
        "Vốn trên lao động không đổi nếu giữ số lao động cố định.",
      ),
    ),
    c(
      t(
        "Capital per hour rises at unchanged productivity",
        "Vốn trên giờ làm tăng trong khi năng suất chung không đổi",
      ),
      t(
        "Output per hour can rise without a positive growth accounting residual.",
        "Sản lượng mỗi giờ có thể tăng dù phần dư hạch toán tăng trưởng không dương.",
      ),
    ),
    c(
      t(
        "Labor hours are revised up at the same output and capital",
        "Số giờ được sửa tăng khi sản lượng và vốn không đổi",
      ),
      t(
        "The calculated residual falls at a positive labor share.",
        "Phần dư tính được giảm khi tỷ trọng lao động dương.",
      ),
    ),
    c(
      t(
        "The saving rate rises after this period's capital is already set",
        "Tỷ lệ tiết kiệm tăng khi vốn kỳ này đã xác định",
      ),
      t(
        "More current output is invested rather than consumed, with current output fixed.",
        "Nhiều sản lượng hiện tại hơn được đầu tư thay vì tiêu dùng; sản lượng kỳ này chưa đổi.",
      ),
    ),
    c(
      t(
        "Initial capital is above the positive steady state",
        "Vốn ban đầu cao hơn trạng thái dừng dương",
      ),
      t(
        "Replacement exceeds investment in the specified Solow model.",
        "Trong mô hình Solow đã nêu, phần bù hao mòn vượt đầu tư.",
      ),
    ),
    c(
      t(
        "A growth rate falls but remains above zero",
        "Tốc độ tăng trưởng giảm nhưng vẫn dương",
      ),
      t(
        "The level still rises, just more slowly than before.",
        "Mức sản lượng vẫn tăng, chỉ chậm hơn trước.",
      ),
    ),
    c(
      t(
        "A government compares the efficiency of two capital stocks",
        "Cơ quan điều hành so hiệu quả của hai lượng vốn",
      ),
      t(
        "Separate measured input contributions from the rest of output growth.",
        "Tách đóng góp của đầu vào đo được khỏi phần tăng sản lượng còn lại.",
      ),
    ),
  ],
  transfer: [
    c(
      t(
        "Saving increases permanently while technology and population are fixed",
        "Tiết kiệm tăng lâu dài, công nghệ và dân số cố định",
      ),
      t(
        "The long-run output level can rise without a lasting increase in per-worker growth.",
        "Mức sản lượng dài hạn có thể cao hơn mà tốc độ tăng trên lao động không tăng mãi.",
      ),
    ),
    c(
      t(
        "Two economies only differ in initial capital and start on opposite sides of k*",
        "Hai nền kinh tế chỉ khác vốn ban đầu và nằm hai phía của k*",
      ),
      t(
        "One can rise and the other fall toward the same steady level.",
        "Một bên có thể tăng, bên kia giảm dần về cùng mức dừng.",
      ),
    ),
    c(
      t(
        "The economies have the same k today but different A",
        "Hai nền kinh tế cùng k hôm nay nhưng khác A",
      ),
      t(
        "They can differ in current output as well as in positive steady capital.",
        "Hai bên có thể khác cả sản lượng hiện tại lẫn vốn dương ở trạng thái dừng.",
      ),
    ),
    c(
      t(
        "The output residual rises as idle factories restart",
        "Phần dư sản lượng tăng khi nhà máy nhàn rỗi hoạt động lại",
      ),
      t(
        "Capacity utilization can explain part of the measured residual without a new invention.",
        "Công suất được dùng nhiều hơn có thể giải thích một phần phần dư dù không có phát minh mới.",
      ),
    ),
    c(
      t(
        "The saving rate rises well past the point that maximizes steady consumption",
        "Tiết kiệm tăng cao hơn nhiều so với mức tối đa hóa tiêu dùng dừng",
      ),
      t(
        "A higher steady output can be accompanied by lower steady consumption.",
        "Sản lượng dừng cao hơn có thể đi cùng tiêu dùng dừng thấp hơn.",
      ),
    ),
    c(
      t(
        "Higher-income economies tend to have stronger contract enforcement in a scatterplot",
        "Đồ thị cho thấy các nền kinh tế thu nhập cao thường thực thi hợp đồng tốt hơn",
      ),
      t(
        "Check reverse causality and omitted differences before treating the association as causal.",
        "Kiểm tra nhân quả ngược và các khác biệt bỏ sót trước khi coi tương quan là quan hệ nhân quả.",
      ),
    ),
    c(
      t(
        "The model is adjusted to let the number of workers rise",
        "Mô hình thay đổi để số lao động tăng",
      ),
      t(
        "Replacement alone is no longer enough to keep capital per worker fixed.",
        "Chỉ bù hao mòn thôi không đủ để giữ vốn trên lao động không đổi.",
      ),
    ),
  ],
};
