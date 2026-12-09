import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment, conceptual } from "../assessment-banks";
import { macroTwoId, t } from "./model";
import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { inflationReview } from "./inflation-review";
import { fiscalReview } from "./fiscal-review";
import { bankingReview } from "./banking-review";
import { openEconomyReview } from "./open-economy-review";
import { crisisReview } from "./crisis-review";
import { growthReview } from "./growth-review";

export type Card = { term: Bilingual; meaning: Bilingual };
type Choice = { prompt: Bilingual; correct: Bilingual[]; wrong: Bilingual[] };
export type Case = (seed: number) => Choice;

const card = (term: Bilingual, meaning: Bilingual): Card => ({ term, meaning });
const choose = (
  prompt: Bilingual,
  correct: Bilingual[],
  ...wrong: Bilingual[]
): Choice => ({ prompt, correct, wrong });
const num = (n: number) =>
  t(
    new Intl.NumberFormat("en", {
      maximumFractionDigits: 2,
      useGrouping: false,
    }).format(n),
    new Intl.NumberFormat("vi-VN", {
      maximumFractionDigits: 2,
      useGrouping: false,
    }).format(n),
  );
const withValue = (label: Bilingual, n: number) =>
  t(`${label[0]}: ${num(n)[0]}`, `${label[1]}: ${num(n)[1]}`);
const optionNumbers = (ns: number[]) => ns.map(num);

function choices(cases: Case[], difficulty: "EASY" | "MEDIUM" | "HARD") {
  return cases.flatMap((make, family) =>
    Array.from({ length: 6 }, (_, seed): BankQuestion => {
      const { prompt, correct, wrong } = make(seed);
      const layout =
        correct.length === 1
          ? [[0], [1], [2], [3]]
          : [
              [0, 1],
              [0, 2],
              [0, 3],
              [1, 2],
              [1, 3],
              [2, 3],
            ];
      const indices = layout[(seed + family * 5) % layout.length]!;
      const right = [...correct];
      const distractors = [...wrong];
      const answers = Array.from(
        { length: right.length + distractors.length },
        (_, i) => (indices.includes(i) ? right.shift() : distractors.shift())!,
      );
      return {
        id: `choice-${difficulty}-${family}-${seed}`,
        kind: difficulty === "EASY" ? "SINGLE_CHOICE" : "MULTIPLE_CHOICE",
        difficulty,
        prompt: prompt[0],
        promptVi: prompt[1],
        definition: { options: answers.map((a) => a[0]), correct: indices },
        definitionVi: { options: answers.map((a) => a[1]), correct: indices },
      };
    }),
  );
}

function matching(cards: Card[], difficulty: "MEDIUM" | "HARD") {
  return conceptual(cards).map((item): BankQuestion => ({
    ...item,
    id: `${difficulty}-${item.id}`,
    difficulty,
    prompt: "Match each case to the result or explanation that best fits it.",
    promptVi:
      "Ghép từng tình huống với kết quả hoặc cách giải thích phù hợp nhất.",
  }));
}

const laborCards = [
  card(
    t(
      "Jobs become easier to find at higher employment",
      "Nền kinh tế có nhiều người đi làm hơn nên dễ tìm việc hơn",
    ),
    t(
      "Move up the existing wage-setting curve if other conditions are fixed.",
      "Di chuyển lên dọc đường xác lập lương nếu các yếu tố khác giữ nguyên.",
    ),
  ),
  card(
    t(
      "Layoffs are less costly to workers at every employment level",
      "Mất việc bớt thiệt hại hơn ở mọi mức việc làm",
    ),
    t(
      "A higher wage is needed to sustain effort at a given employment level.",
      "Doanh nghiệp phải trả lương cao hơn để duy trì nỗ lực tại cùng mức việc làm.",
    ),
  ),
  card(
    t(
      "Price is 9 and unit labor cost is 6",
      "Giá bán là 9 và chi phí lao động mỗi đơn vị là 6",
    ),
    t(
      "The markup on cost is 50%, while the margin on price is one third.",
      "Phần cộng trên chi phí là 50%, còn tỷ lệ trên giá bán là một phần ba.",
    ),
  ),
  card(
    t(
      "Firms can produce more per worker but keep their markup",
      "Mỗi lao động làm ra nhiều sản phẩm hơn, tỷ lệ cộng giá không đổi",
    ),
    t(
      "A higher real wage becomes consistent with price setting.",
      "Doanh nghiệp có thể trả lương thực cao hơn mà vẫn giữ cách định giá cũ.",
    ),
  ),
  card(
    t(
      "Market power allows a higher markup at unchanged productivity",
      "Doanh nghiệp có thể cộng giá nhiều hơn dù năng suất không đổi",
    ),
    t(
      "The price-setting real wage falls.",
      "Lương thực theo đường định giá giảm.",
    ),
  ),
  card(
    t(
      "Employment is 75 and the labor force is 90",
      "Có 75 người đi làm trong lực lượng lao động 90 người",
    ),
    t(
      "Unemployment is 15 people, or about 16.67% of the labor force.",
      "Có 15 người thất nghiệp, tức khoảng 16,67% lực lượng lao động.",
    ),
  ),
  card(
    t(
      "Employment equals the labor force",
      "Số người đi làm bằng quy mô lực lượng lao động",
    ),
    t(
      "No one in that labor force is counted as unemployed.",
      "Không có ai trong lực lượng lao động đó được tính là thất nghiệp.",
    ),
  ),
];
const laborTransfer = [
  card(
    t(
      "The equilibrium real wage is unchanged; employment fell after a wage-setting shift",
      "Lương thực cân bằng không đổi, việc làm giảm sau khi đường xác lập lương dịch",
    ),
    t(
      "A flat price-setting curve can pin the equilibrium wage while employment absorbs the change.",
      "Đường định giá nằm ngang có thể giữ nguyên lương cân bằng; thay đổi thể hiện ở việc làm.",
    ),
  ),
  card(
    t(
      "Employment moves from 60 to 50 while the real wage rises from 7 to 8",
      "Việc làm giảm từ 60 xuống 50, lương thực tăng từ 7 lên 8",
    ),
    t(
      "The wage bill falls from 420 to 400; the headcount decline outweighs the wage increase.",
      "Quỹ lương giảm từ 420 xuống 400: số người đi làm giảm mạnh hơn mức lương tăng.",
    ),
  ),
  card(
    t(
      "Productivity rises from 8 to 10 and the cost markup from 25% to 50%",
      "Năng suất tăng từ 8 lên 10 và tỷ lệ cộng trên chi phí tăng từ 25% lên 50%",
    ),
    t(
      "The net price-setting wage increases; 10/1.5 exceeds 8/1.25.",
      "Lương thực theo định giá tăng: 10/1,5 lớn hơn 8/1,25.",
    ),
  ),
  card(
    t(
      "The wage bill is the same but workers and households are not identified",
      "Quỹ lương không đổi nhưng không biết cụ thể ai đi làm hay thuộc hộ nào",
    ),
    t(
      "The change in household income inequality cannot be inferred.",
      "Không thể suy ra bất bình đẳng thu nhập hộ đã thay đổi thế nào.",
    ),
  ),
  card(
    t(
      "The wage-setting line crosses a constant price-setting wage beyond the labor force",
      "Giao điểm đường xác lập lương và đường định giá nằm ngoài quy mô lực lượng lao động",
    ),
    t(
      "The intersection is infeasible; revisit the model or its boundary conditions.",
      "Giao điểm không khả thi; cần xem lại mô hình hoặc điều kiện biên.",
    ),
  ),
  card(
    t(
      "Productivity and 1 plus the cost markup both double",
      "Năng suất và hệ số 1 cộng tỷ lệ cộng giá đều tăng gấp đôi",
    ),
    t(
      "The price-setting wage is unchanged because its numerator and denominator grow proportionally.",
      "Lương thực theo định giá không đổi vì tử và mẫu tăng cùng tỷ lệ.",
    ),
  ),
  card(
    t(
      "A wage-setting line rotates and passes through the old equilibrium",
      "Đường xác lập lương đổi độ dốc nhưng vẫn đi qua điểm cân bằng cũ",
    ),
    t(
      "If the price-setting line and unique crossing are preserved, the old point remains an equilibrium.",
      "Nếu đường định giá không đổi và vẫn chỉ có một giao điểm, điểm cũ vẫn là cân bằng.",
    ),
  ),
];

const laborEasy: Case[] = [
  (i) => {
    const cost = 8 + 4 * i;
    return choose(
      t(
        `Unit labor cost is ${cost} and price is ${1.25 * cost}. What is the markup on cost?`,
        `Chi phí lao động mỗi đơn vị là ${cost} và giá bán là ${1.25 * cost}. Phần cộng trên chi phí bằng bao nhiêu?`,
      ),
      [t("25%", "25%")],
      t("20%", "20%"),
      t("125%", "125%"),
      t("80%", "80%"),
    );
  },
  (i) => {
    const force = 50 + 10 * i;
    const employed = 38 + 8 * i;
    return choose(
      t(
        `The labor force is ${force} people and ${employed} are employed. How many are unemployed?`,
        `Lực lượng lao động có ${force} người, trong đó ${employed} người có việc. Có bao nhiêu người thất nghiệp?`,
      ),
      [num(force - employed)],
      ...optionNumbers([employed, force, force + employed]),
    );
  },
  (i) => {
    const prod = 9 + 3 * i;
    return choose(
      t(
        `A worker produces ${prod} real units per hour. The cost markup is 50%. What hourly real wage is consistent with price setting?`,
        `Mỗi giờ một lao động làm ra ${prod} đơn vị sản phẩm. Phần cộng trên chi phí là 50%. Theo đường định giá, lương thực mỗi giờ bằng bao nhiêu?`,
      ),
      [num(prod / 1.5)],
      ...optionNumbers([prod / 2, prod, prod * 1.5]),
    );
  },
  (i) => {
    const n = 50 + 5 * i;
    const wage = 6 + i;
    return choose(
      t(
        `In a toy economy ${n} people work one hour each and receive ${wage} real units each. What is the total wage bill?`,
        `Trong mô hình, ${n} người mỗi người làm một giờ và nhận ${wage} đơn vị lương thực. Tổng quỹ lương là bao nhiêu?`,
      ),
      [num(n * wage)],
      ...optionNumbers([n + wage, n, wage]),
    );
  },
];

const laborMedium: Case[] = [
  (i) => {
    const w = 6 + i;
    const a = 2 + i;
    return choose(
      t(
        `Wage setting is w = ${a} + 0.1N; price setting is w = ${w}. Select the equilibrium and the condition that determines it.`,
        `Đường xác lập lương là w = ${a} + 0,1N; đường định giá là w = ${w}. Chọn điểm cân bằng và điều kiện xác định điểm đó.`,
      ),
      [
        withValue(t("Employment", "Việc làm"), 40),
        t(
          "Worker effort and price setting are consistent at the same real wage.",
          "Điều kiện để người lao động duy trì nỗ lực và điều kiện định giá cho cùng một mức lương thực.",
        ),
      ],
      withValue(t("Employment", "Việc làm"), 10 * w),
      t(
        "Set wage setting to zero before reading employment.",
        "Đặt lương trên đường xác lập lương bằng 0 rồi đọc việc làm.",
      ),
    );
  },
  (i) => {
    const y = 15 + 3 * i;
    return choose(
      t(
        `Output per worker is ${y}. A higher cost markup of 50% replaces 25%. Productivity and the upward-sloping wage-setting curve are unchanged. Select the new wage and what happens to employment at an interior equilibrium.`,
        `Sản lượng mỗi lao động là ${y}. Tỷ lệ cộng trên chi phí tăng từ 25% lên 50%. Năng suất và đường xác lập lương dốc lên đều giữ nguyên. Chọn lương mới và chiều thay đổi của việc làm khi giao điểm nằm trong miền khả thi.`,
      ),
      [
        withValue(t("New real wage", "Lương thực mới"), y / 1.5),
        t("Employment falls.", "Việc làm giảm."),
      ],
      withValue(t("New real wage", "Lương thực mới"), y * 0.5),
      t(
        "The markup changes the wage-setting curve directly.",
        "Tỷ lệ cộng giá làm đường xác lập lương dịch trực tiếp.",
      ),
    );
  },
  (i) => {
    const a = 3 + i;
    const w = 9 + i;
    return choose(
      t(
        `Price setting stays at w = ${w}. The intercept of w = ${a} + 0.1N rises by one and its slope is unchanged. Choose the change in employment and the source of the change.`,
        `Đường định giá giữ tại w = ${w}. Hệ số chặn của w = ${a} + 0,1N tăng một đơn vị, độ dốc giữ nguyên. Chọn mức thay đổi việc làm và nguồn gốc thay đổi.`,
      ),
      [
        t("Employment falls by 10.", "Việc làm giảm 10."),
        t(
          "The wage-setting curve shifts up at any given employment.",
          "Đường xác lập lương dịch lên tại mọi mức việc làm.",
        ),
      ],
      t("Employment falls by 1.", "Việc làm giảm 1."),
      t(
        "The change comes from lower productivity.",
        "Thay đổi bắt nguồn từ năng suất giảm.",
      ),
    );
  },
  (i) => {
    const n = 55 + i * 5;
    const l = n + 25;
    return choose(
      t(
        `The labor force is ${l} and ${n} people work. Five unemployed workers stop looking and leave the labor force. No one is hired. Choose the new unemployment count and interpretation.`,
        `Lực lượng lao động có ${l} người, ${n} người đang làm. Năm người thất nghiệp thôi tìm việc và rời lực lượng lao động. Không ai mới được tuyển. Chọn số người thất nghiệp mới và cách diễn giải.`,
      ),
      [
        t("20 people", "20 người"),
        t(
          "A lower unemployment rate does not indicate more jobs here.",
          "Tỷ lệ thất nghiệp thấp hơn không có nghĩa là số việc làm tăng trong trường hợp này.",
        ),
      ],
      t(
        "25 people, since there were no hires",
        "25 người, vì không ai mới được tuyển",
      ),
      t("Employment increased by five.", "Việc làm tăng thêm năm."),
    );
  },
];

const laborHard: Case[] = [
  (i) => {
    const n = 50 + 5 * i;
    return choose(
      t(
        `Employment goes from ${n} to ${n - 10}, and the real wage rises from 6 to 8. Everybody works one hour. Select the change in the wage bill and a conclusion that follows.`,
        `Số người đi làm giảm từ ${n} xuống ${n - 10}, còn lương thực tăng từ 6 lên 8. Mỗi người làm một giờ. Chọn mức thay đổi quỹ lương và kết luận có thể rút ra.`,
      ),
      [
        withValue(
          t("Change in real wage bill", "Thay đổi quỹ lương thực"),
          2 * n - 80,
        ),
        t(
          "The wage bill can rise despite the job loss; the household income distribution is still unknown.",
          "Quỹ lương có thể tăng dù việc làm giảm; vẫn chưa biết thu nhập phân bổ giữa các hộ ra sao.",
        ),
      ],
      withValue(
        t("Change in real wage bill", "Thay đổi quỹ lương thực"),
        2 * n,
      ),
      t(
        "All previously employed households are better off.",
        "Tất cả các hộ có người đi làm trước đây đều khá hơn.",
      ),
    );
  },
  (i) => {
    const old = 15 + 3 * i;
    const next = old + 3;
    return choose(
      t(
        `Productivity rises from ${old} to ${next}, while the markup rises from 25% to 50%. Which two statements describe new price setting versus old?`,
        `Năng suất tăng từ ${old} lên ${next}, còn phần cộng trên chi phí tăng từ 25% lên 50%. Chọn hai nhận định đúng khi so đường định giá mới với đường cũ.`,
      ),
      [
        withValue(t("New real wage", "Lương thực mới"), next / 1.5),
        i === 0
          ? t(
              "The offsetting changes leave the price-setting wage exactly unchanged.",
              "Hai thay đổi bù nhau đúng mức nên lương thực theo định giá giữ nguyên.",
            )
          : t(
              "The higher markup more than offsets the productivity increase.",
              "Tỷ lệ cộng giá tăng đã lấn át tác động của năng suất tăng.",
            ),
      ],
      withValue(t("New real wage", "Lương thực mới"), next / 1.25),
      t(
        "Real wage growth must equal productivity growth.",
        "Lương thực nhất thiết tăng cùng tỷ lệ với năng suất.",
      ),
    );
  },
  (i) => {
    const productivity = 10 + 2.5 * i;
    const a = 4 + 2 * i;
    return choose(
      t(
        `Productivity is ${num(productivity)[0]} with a 25% cost markup. Wage setting is w = ${a} + 0.1N. If better outside options raise the intercept by 1, what is the new N and what happens to w?`,
        `Năng suất là ${num(productivity)[1]}, phần cộng trên chi phí là 25%. Đường xác lập lương là w = ${a} + 0,1N. Nếu lựa chọn bên ngoài tốt hơn làm hệ số chặn tăng 1, N mới bằng bao nhiêu và w thay đổi thế nào?`,
      ),
      [
        withValue(t("New employment", "Việc làm mới"), 30),
        t(
          "The equilibrium real wage is unchanged because price setting is unchanged.",
          "Lương thực cân bằng không đổi vì đường định giá giữ nguyên.",
        ),
      ],
      withValue(t("New employment", "Việc làm mới"), 40),
      t(
        "The equilibrium real wage must rise by 1 at the new crossing.",
        "Lương thực tại giao điểm mới nhất thiết tăng 1.",
      ),
    );
  },
  (i) => {
    const n = 56 + 4 * i;
    const l = 90 + 6 * i;
    return choose(
      t(
        `Employment remains ${n}; the labor force rises from ${l} to ${l + 8}. The real wage rises from 5 to 6, one hour each. Select the correct change in the unemployment count and in the wage bill.`,
        `Việc làm giữ ở ${n} người; lực lượng lao động tăng từ ${l} lên ${l + 8}. Lương thực tăng từ 5 lên 6, mỗi người làm một giờ. Chọn thay đổi đúng về số người thất nghiệp và quỹ lương.`,
      ),
      [
        t(
          "The unemployment count increases by 8.",
          "Số người thất nghiệp tăng 8.",
        ),
        withValue(
          t("Increase in the real wage bill", "Mức tăng quỹ lương thực"),
          n,
        ),
      ],
      t(
        "The unemployment count is unchanged.",
        "Số người thất nghiệp không đổi.",
      ),
      withValue(
        t("Increase in the real wage bill", "Mức tăng quỹ lương thực"),
        l + 8,
      ),
    );
  },
];

const demandCards = [
  card(
    t(
      "A household saves part of this year's one-time bonus",
      "Hộ để dành một phần khoản thưởng chỉ có năm nay",
    ),
    t(
      "The household shifts purchasing power to a later period.",
      "Hộ chuyển một phần sức mua sang kỳ sau.",
    ),
  ),
  card(
    t(
      "A raise of 20 in each of two years",
      "Lương tăng 20 trong mỗi năm, kéo dài hai năm",
    ),
    t(
      "Two-period resources rise by 40 before discounting.",
      "Tổng nguồn lực hai kỳ tăng 40 trước khi chiết khấu.",
    ),
  ),
  card(
    t(
      "A student cannot get a larger loan even at zero interest",
      "Một sinh viên không vay thêm được dù lãi suất bằng 0",
    ),
    t(
      "The amount available is a binding constraint, independent of the stated rate.",
      "Khoản được phép vay thực sự giới hạn lựa chọn, tách biệt với mức lãi suất đã nêu.",
    ),
  ),
  card(
    t(
      "A firm discounts real future receipts at a quoted nominal rate",
      "Doanh nghiệp chiết khấu khoản thu thực theo lãi suất danh nghĩa được niêm yết",
    ),
    t(
      "The cash flow and discount rate are not in compatible units.",
      "Dòng tiền và lãi suất chiết khấu không cùng quy ước về giá.",
    ),
  ),
  card(
    t(
      "A one-period project costs 100 and will pay 110; real discount rate is 10%",
      "Dự án một kỳ tốn 100 và sẽ thu 110; lãi suất chiết khấu thực là 10%",
    ),
    t(
      "The net present value is zero before other costs and constraints.",
      "Giá trị hiện tại ròng bằng 0 trước khi xét chi phí và ràng buộc khác.",
    ),
  ),
  card(
    t(
      "A new customer commits to extra orders at the same discount rate",
      "Khách hàng mới cam kết đặt thêm đơn, lãi suất chiết khấu giữ nguyên",
    ),
    t(
      "Higher expected receipts can make investment greater at the original rate.",
      "Khoản thu kỳ vọng cao hơn có thể làm đầu tư tăng tại mức lãi suất cũ.",
    ),
  ),
  card(
    t(
      "The government makes a cash payment that recipients need not repay",
      "Chính phủ chi tiền cho người nhận, không yêu cầu hoàn trả",
    ),
    t(
      "Record a transfer, not a direct government purchase of goods and services.",
      "Ghi nhận là trợ cấp, không phải chính phủ trực tiếp mua hàng hóa và dịch vụ.",
    ),
  ),
];
const demandTransfer = [
  card(
    t(
      "Future income rises from 80 to 100; the household already uses its full loan and cannot raise it",
      "Thu nhập kỳ sau tăng từ 80 lên 100; hộ đã vay sát trần và không được vay thêm",
    ),
    t(
      "Lifetime resources rise, but constrained current consumption can stay unchanged.",
      "Tổng nguồn lực tăng, nhưng tiêu dùng kỳ này có thể giữ nguyên vì trần vay.",
    ),
  ),
  card(
    t(
      "Each household receives 8; the capped household stays capped while the other smooths freely",
      "Mỗi hộ nhận 8; một hộ vẫn chạm trần vay, hộ kia tự do chia đều tiêu dùng hai kỳ",
    ),
    t(
      "With zero interest and equality as the unconstrained goal, total spending rises by 12 today.",
      "Với lãi suất 0 và mục tiêu chi đều khi không vướng trần, tổng chi tiêu hôm nay tăng 12.",
    ),
  ),
  card(
    t(
      "A positive NPV at a fixed rate follows only from a revised cash-flow forecast",
      "NPV chuyển sang dương dù lãi suất giữ nguyên vì dự báo dòng tiền thay đổi",
    ),
    t(
      "The project may now go ahead without a decline in the cost of funds.",
      "Dự án có thể được thực hiện mà không cần chi phí vốn giảm.",
    ),
  ),
  card(
    t(
      "The borrowing limit rises above the loan amount a household wants at unchanged income",
      "Trần vay tăng lên trên khoản hộ muốn vay, trong khi thu nhập giữ nguyên",
    ),
    t(
      "A further relaxation from the now-slack cap need not change chosen spending.",
      "Nới thêm từ mức trần nay không còn ràng buộc chưa chắc làm hộ đổi mức chi.",
    ),
  ),
  card(
    t(
      "A workshop measures only spending by the households who receive a transfer",
      "Bài thực hành chỉ đo chi tiêu của những hộ nhận trợ cấp",
    ),
    t(
      "Later income rounds and supply responses are missing; a full fiscal multiplier is not identified.",
      "Chưa có các vòng thu nhập sau và phản ứng của phía cung, nên chưa xác định được số nhân tài khóa đầy đủ.",
    ),
  ),
  card(
    t(
      "The project cost rises from 100 to 105 while the 8% discount rate is fixed",
      "Chi phí đầu tư tăng từ 100 lên 105, lãi suất chiết khấu giữ 8%",
    ),
    t(
      "The one-period break-even receipt rises from 108 to 113.4.",
      "Khoản thu hòa vốn kỳ sau tăng từ 108 lên 113,4.",
    ),
  ),
  card(
    t(
      "A current transfer raises a free-smoothing household's consumption by less than the cash it receives",
      "Hộ chi đều qua hai kỳ, nên trợ cấp kỳ này làm chi tiêu hiện tại tăng ít hơn tiền nhận",
    ),
    t(
      "It saves some of the transfer, or borrows less if it would otherwise have needed a loan.",
      "Hộ để dành một phần trợ cấp hoặc vay ít đi nếu trước đó định vay.",
    ),
  ),
];
const demandReview = {
  cards: demandCards,
  transfer: demandTransfer,
  easy: [
    (i) => {
      const base = 40 + 5 * i;
      const bonus = 12 + 2 * i;
      return choose(
        t(
          `A household earns ${base} in each period plus a one-off bonus of ${bonus} today. At zero interest with free borrowing and a preference for equal spending, by how much does today's spending rise?`,
          `Hộ kiếm ${base} mỗi kỳ và nhận thưởng một lần ${bonus} hôm nay. Với lãi suất 0, được vay tự do và muốn chi đều, chi tiêu kỳ này tăng bao nhiêu?`,
        ),
        [num(bonus / 2)],
        ...optionNumbers([bonus, 2 * bonus, base]),
      );
    },
    (i) => {
      const income = 22 + 3 * i;
      const cap = 6 + i;
      return choose(
        t(
          `Current income is ${income} and a household can borrow at most ${cap} this period. With no beginning assets, what is the most it can spend now?`,
          `Thu nhập kỳ này là ${income}, hộ vay được tối đa ${cap} và không có tài sản ban đầu. Hộ có thể chi tối đa bao nhiêu kỳ này?`,
        ),
        [num(income + cap)],
        ...optionNumbers([income - cap, cap, income]),
      );
    },
    (i) => {
      const cost = 40 + 20 * i;
      return choose(
        t(
          `A one-period project costs ${cost}; the real discount rate is 5%. What real receipt next period gives a net present value of zero?`,
          `Dự án một kỳ tốn ${cost}; lãi suất chiết khấu thực là 5%. Khoản thu thực kỳ sau bằng bao nhiêu để NPV bằng 0?`,
        ),
        [num(cost * 1.05)],
        ...optionNumbers([cost, cost * 0.95, cost / 1.05]),
      );
    },
    (i) => {
      const cap = 40 + 2 * i;
      const wanted = 20 + i;
      return choose(
        t(
          `A household wants to borrow ${wanted} at the quoted terms. It can borrow up to ${cap}. How much does it borrow if nothing else changes?`,
          `Hộ muốn vay ${wanted} theo điều kiện đang được chào. Hộ được vay tối đa ${cap}. Nếu các yếu tố khác không đổi, hộ vay bao nhiêu?`,
        ),
        [num(wanted)],
        ...optionNumbers([cap, 0, cap + wanted]),
      );
    },
  ],
  medium: [
    (i) => {
      const now = 30 + i;
      const later = 80 + 3 * i;
      const cap = 12;
      return choose(
        t(
          `Income is ${now} now and ${later} later. The household wants equal consumption, has no starting assets, pays no interest and can borrow at most ${cap}. Select today's spending and the reason.`,
          `Thu nhập kỳ này là ${now}, kỳ sau là ${later}. Hộ muốn chi đều, không có tài sản ban đầu, không trả lãi vay và chỉ được vay tối đa ${cap}. Chọn mức chi kỳ này và lý do.`,
        ),
        [
          withValue(t("Current spending", "Chi tiêu kỳ này"), now + cap),
          t(
            "The limit is below the amount needed to equalize spending.",
            "Trần vay thấp hơn khoản cần vay để chi đều.",
          ),
        ],
        withValue(t("Current spending", "Chi tiêu kỳ này"), (now + later) / 2),
        t(
          "A zero interest rate rules out credit rationing.",
          "Lãi suất bằng 0 thì không thể có giới hạn vay.",
        ),
      );
    },
    (i) => {
      const cost = 100 + 10 * i;
      const flow = cost + 15;
      return choose(
        t(
          `A project costs ${cost} today and is expected to produce ${flow} next period. All amounts and the 10% discount rate are real. Which two statements are correct? Round NPV to two decimals.`,
          `Dự án tốn ${cost} hiện nay và dự kiến thu ${flow} kỳ sau. Các khoản tiền và lãi suất chiết khấu 10% đều tính theo giá thực. Chọn hai nhận định đúng. Làm tròn NPV đến hai chữ số thập phân.`,
        ),
        [
          withValue(t("NPV", "NPV"), (10 * flow - 11 * cost) / 11),
          i === 5
            ? t(
                "NPV is exactly zero before other costs.",
                "NPV đúng bằng 0 trước chi phí khác.",
              )
            : t(
                "The project is profitable under the stated rule before other costs.",
                "Theo tiêu chí đã nêu, dự án có lãi trước khi tính các chi phí khác.",
              ),
        ],
        withValue(t("NPV", "NPV"), flow - cost),
        t(
          "Use the future receipt without discounting because there is only one period.",
          "Không cần chiết khấu khoản thu vì chỉ có một kỳ.",
        ),
      );
    },
    (i) => {
      const now = 42 + 3 * i;
      const future = now + 24;
      return choose(
        t(
          `Today's income stays at ${now}; new information raises expected future income from ${now} to ${future}. At zero interest and without a cap, the household wants equal spending. What changes today?`,
          `Thu nhập kỳ này giữ ở ${now}; thông tin mới làm thu nhập kỳ sau kỳ vọng tăng từ ${now} lên ${future}. Lãi suất bằng 0, không có trần vay và hộ muốn chi đều. Điều gì thay đổi hôm nay?`,
        ),
        [
          withValue(t("Current consumption", "Tiêu dùng kỳ này"), now + 12),
          t(
            "Current cash income stays fixed; the household borrows to spend more.",
            "Tiền thực nhận hôm nay không đổi; hộ vay để chi thêm.",
          ),
        ],
        withValue(t("Current consumption", "Tiêu dùng kỳ này"), future),
        t(
          "Cash income already rises by 24 today.",
          "Thu nhập thực nhận đã tăng 24 hôm nay.",
        ),
      );
    },
    (i) => {
      const payment = 10 + 2 * i;
      return choose(
        t(
          `A household with free saving and borrowing and equal spending over two periods receives a one-time transfer of ${payment} today. With zero interest, choose the immediate change and its accounting classification.`,
          `Hộ được vay và tiết kiệm tự do, muốn chi đều hai kỳ và nhận trợ cấp một lần ${payment} hôm nay. Với lãi suất 0, chọn thay đổi tức thời và cách phân loại khoản chi ngân sách.`,
        ),
        [
          withValue(
            t("Increase in current consumption", "Mức tăng tiêu dùng kỳ này"),
            payment / 2,
          ),
          t(
            "The payment itself is a transfer, not a government purchase.",
            "Khoản chi ngân sách là trợ cấp, không phải mua hàng hóa hay dịch vụ.",
          ),
        ],
        withValue(
          t("Increase in current consumption", "Mức tăng tiêu dùng kỳ này"),
          payment,
        ),
        t(
          "The grant enters government purchases because the government funds it.",
          "Khoản trợ cấp được tính vào mua sắm công vì ngân sách tài trợ.",
        ),
      );
    },
  ],
  hard: [
    (i) => {
      const transfer = 6 + 2 * i;
      const label = t(
        "Difference in initial consumption",
        "Chênh lệch tiêu dùng vòng đầu",
      );
      return choose(
        t(
          `Two households have income 30 now and 90 later, zero interest, and prefer equal spending. Loan caps are 10 and 50. Compare paying a transfer of ${transfer} only to the first vs. only to the second. How much bigger is total current spending in the first allocation, and why?`,
          `Hai hộ có thu nhập 30 kỳ này và 90 kỳ sau, lãi suất 0, muốn chi đều. Trần vay lần lượt là 10 và 50. So trợ cấp ${transfer} cho riêng hộ thứ nhất với cho riêng hộ thứ hai. Tổng chi kỳ này ở cách thứ nhất cao hơn bao nhiêu và vì sao?`,
        ),
        [
          withValue(label, transfer / 2),
          t(
            "The first recipient still hits its cap, while the second can smooth its consumption.",
            "Hộ nhận ở cách thứ nhất vẫn chạm trần, còn hộ thứ hai có thể chia đều tiêu dùng.",
          ),
        ],
        withValue(label, transfer),
        t(
          "The first allocation costs the government more.",
          "Cách thứ nhất tốn ngân sách hơn.",
        ),
      );
    },
    (i) => {
      const cost = 100 + 10 * i;
      return choose(
        t(
          `A project costs ${cost} now and initially breaks even at a 5% real discount rate. Expected receipts then rise by ${num(cost * 0.02)[0]}, but the rate rises to 8%. Select the new break-even receipt and whether the project clears it.`,
          `Dự án tốn ${cost} hôm nay và ban đầu vừa hòa vốn ở lãi suất thực 5%. Khoản thu kỳ vọng tăng thêm ${num(cost * 0.02)[1]}, nhưng lãi suất tăng lên 8%. Chọn khoản thu hòa vốn mới và xác định dự án có vượt ngưỡng không.`,
        ),
        [
          withValue(
            t("New break-even receipt", "Khoản thu hòa vốn mới"),
            1.08 * cost,
          ),
          t(
            "The project falls short: the cash-flow revision does not meet the higher threshold.",
            "Dự án không đạt: phần thu tăng thêm không đủ bù ngưỡng đã cao hơn.",
          ),
        ],
        withValue(
          t("New break-even receipt", "Khoản thu hòa vốn mới"),
          1.05 * cost,
        ),
        t(
          "The revision in sales ensures a positive NPV even after the rate increase.",
          "Dự báo bán hàng cao hơn bảo đảm NPV dương dù lãi suất tăng.",
        ),
      );
    },
    (i) => {
      const now = 20 + 2 * i;
      const later = now + 50;
      const cap = 15 + i;
      return choose(
        t(
          `A household gets ${now} now and ${later} next period, with no assets and zero interest. It wants equal spending but the cap is ${cap}. Only future income rises by 20. Select the change in current and future spending.`,
          `Hộ nhận ${now} kỳ này, ${later} kỳ sau; không có tài sản đầu kỳ, lãi suất 0. Hộ muốn chi đều nhưng trần vay là ${cap}. Chỉ thu nhập kỳ sau tăng thêm 20. Chọn thay đổi của chi tiêu kỳ này và kỳ sau.`,
        ),
        [
          t("Current spending is unchanged.", "Chi tiêu kỳ này không đổi."),
          t("Next-period spending rises by 20.", "Chi tiêu kỳ sau tăng 20."),
        ],
        t("Each period's spending rises by 10.", "Mỗi kỳ chi thêm 10."),
        t(
          "Next-period spending is unchanged while the household raises its current borrowing.",
          "Chi tiêu kỳ sau không đổi, còn hộ vay thêm kỳ này.",
        ),
      );
    },
    (i) => {
      const households = 10 + i;
      const capped = 4 + i;
      return choose(
        t(
          `Among ${households} recipients, ${capped} remain borrowing constrained after receiving 8 each; the rest smooth freely across two periods at zero interest. Each constrained household spends the full amount today. Select the initial spending increase and what it can establish.`,
          `Trong ${households} hộ nhận trợ cấp, ${capped} hộ vẫn chạm trần vay sau khi mỗi hộ nhận 8; các hộ còn lại tự do chia đều chi tiêu hai kỳ ở lãi suất 0. Mỗi hộ chạm trần chi ngay toàn bộ trợ cấp. Chọn mức tăng chi tiêu vòng đầu và điều có thể kết luận.`,
        ),
        [
          withValue(
            t("Initial increase", "Mức tăng ban đầu"),
            8 * capped + 4 * (households - capped),
          ),
          t(
            "This is a first-round consumption response; it does not include feedback into output and income.",
            "Đây là phản ứng tiêu dùng ở vòng đầu, chưa tính tác động qua lại với sản lượng và thu nhập.",
          ),
        ],
        withValue(t("Initial increase", "Mức tăng ban đầu"), 8 * households),
        t(
          "Dividing that spending increase by the transfer budget identifies the full fiscal multiplier.",
          "Chia mức chi tăng cho ngân sách trợ cấp là xác định được toàn bộ số nhân tài khóa.",
        ),
      );
    },
  ],
} satisfies {
  cards: Card[];
  transfer: Card[];
  easy: Case[];
  medium: Case[];
  hard: Case[];
};

const reviews = {
  labor: {
    easy: laborEasy,
    medium: laborMedium,
    hard: laborHard,
    cards: laborCards,
    transfer: laborTransfer,
  },
  demand: demandReview,
  inflation: inflationReview,
  fiscal: fiscalReview,
  banking: bankingReview,
  "open-economy": openEconomyReview,
  crisis: crisisReview,
  growth: growthReview,
};

export type MacroTwoKey = keyof typeof reviews;

function macroTwoBank(module: MacroTwoKey) {
  const id = `${macroTwoId}-${module}`;
  const bank = reviews[module];
  return {
    id,
    hardKind: "MULTIPLE_CHOICE" as const,
    questions: [
      ...choices(bank.easy, "EASY"),
      ...choices(bank.medium, "MEDIUM"),
      ...choices(bank.hard, "HARD"),
      ...matching(bank.cards, "MEDIUM"),
      ...matching(bank.transfer, "HARD"),
    ],
  };
}

export function macroTwoReview(module: MacroTwoKey) {
  const bank = macroTwoBank(module);
  return composeAssessment(`${bank.id}-review`, [bank], "SECTION_REVIEW");
}

export function macroTwoExam(
  kind: "MIDTERM" | "FINAL",
  scope: readonly MacroTwoKey[],
) {
  return composeAssessment(
    `${macroTwoId}-${kind.toLowerCase()}`,
    scope.map(macroTwoBank),
    kind,
  );
}
