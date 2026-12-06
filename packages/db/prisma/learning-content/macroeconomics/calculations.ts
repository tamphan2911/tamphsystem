import type { Bilingual } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import type { Calculation } from "../microeconomics/calculations";
import { bilingual } from "../economics-sessions";

const step = (ask: Bilingual, answer: number, expression: string) => ({
  ask,
  answer,
  work: [`Use ${expression}.`, `Tính theo ${expression}.`] as const,
});
const calc = (
  key: string,
  title: Bilingual,
  caseAt: Calculation["caseAt"],
): Calculation => ({ key, title, caseAt });

export const macroCalculations = {
  overview: [
    calc(
      "output-gap",
      ["From actual to potential output", "Từ sản lượng thực tế đến tiềm năng"],
      (n) => {
        const potential = 200 + 4 * n,
          gap = 10 + n,
          actual = potential - gap,
          level = 105 + n;
        return {
          given: [
            `Real output is ${actual}, potential output is ${potential}, and the GDP deflator is ${level}. Amounts are in billion VND.`,
            `Sản lượng thực là ${actual}, sản lượng tiềm năng là ${potential}, chỉ số giảm phát GDP là ${level}. Đơn vị tiền: tỷ đồng.`,
          ],
          steps: [
            step(
              [
                "What is the shortfall in billion VND?",
                "Thiếu hụt bao nhiêu tỷ đồng?",
              ],
              gap,
              `${potential} − ${actual}`,
            ),
            step(
              [
                "What is the signed output gap (% of potential)?",
                "Chênh lệch sản lượng có dấu (% tiềm năng) là bao nhiêu?",
              ],
              (-100 * gap) / potential,
              `100 × (${actual} − ${potential}) / ${potential}`,
            ),
            step(
              ["What is nominal GDP?", "GDP danh nghĩa là bao nhiêu?"],
              (actual * level) / 100,
              `${actual} × ${level} / 100`,
            ),
          ],
        };
      },
    ),
    calc(
      "ad-as-equilibrium",
      ["Solve a linear AD–AS model", "Giải mô hình AD–AS tuyến tính"],
      (n) => {
        const ad = 135 + 3 * n,
          sras = 35 + n,
          shift = 8 + n,
          y = (ad - sras) / 2;
        return {
          given: [
            `Let P = ${ad} − Y on AD and P = ${sras} + Y on SRAS. A demand shock raises the AD intercept by ${shift}, leaving both slopes and SRAS unchanged.`,
            `Gọi P = ${ad} − Y trên AD và P = ${sras} + Y trên SRAS. Cú sốc cầu làm tung độ gốc AD tăng ${shift}; hai độ dốc và SRAS không đổi.`,
          ],
          steps: [
            step(
              ["Find initial real output Y.", "Tìm sản lượng thực Y ban đầu."],
              y,
              `(${ad} − ${sras}) / 2`,
            ),
            step(
              ["Find the initial price level P.", "Tìm mức giá P ban đầu."],
              sras + y,
              `${sras} + ${y}`,
            ),
            step(
              ["Find Y after the shock.", "Tìm Y sau cú sốc."],
              y + shift / 2,
              `(${ad} + ${shift} − ${sras}) / 2`,
            ),
          ],
        };
      },
    ),
  ],
  measurement: [
    calc(
      "national-accounts",
      ["Reconcile GDP, GNI, and investment", "Đối chiếu GDP, GNI và đầu tư"],
      (n) => {
        const c = 180 + 6 * n,
          i = 60 + n,
          g = 75 + 2 * n,
          x = 50 + n,
          m = 37 + 4 * n,
          f = n - 12,
          d = 10 + n;
        const gdp = c + i + g + x - m;
        return {
          given: [
            `In billion VND: household consumption ${c}, gross investment ${i}, government purchases ${g}, exports ${x}, imports ${m}, net primary income from abroad ${f}, and depreciation ${d}.`,
            `Đơn vị tỷ đồng: tiêu dùng hộ ${c}, đầu tư gộp ${i}, chi mua chính phủ ${g}, xuất khẩu ${x}, nhập khẩu ${m}, thu nhập sơ cấp ròng từ nước ngoài ${f}, và khấu hao ${d}.`,
          ],
          steps: [
            step(
              ["Find GDP by expenditure.", "Tính GDP theo chi tiêu."],
              gdp,
              `${c} + ${i} + ${g} + ${x} − ${m}`,
            ),
            step(
              ["Find gross national income.", "Tính tổng thu nhập quốc dân."],
              gdp + f,
              `${gdp} + (${f})`,
            ),
            step(
              ["Find net domestic product.", "Tính sản phẩm trong nước ròng."],
              gdp - d,
              `${gdp} − ${d}`,
            ),
          ],
        };
      },
    ),
    calc(
      "prices-and-jobs",
      [
        "Diagnose prices, output, and unemployment",
        "Phân tích giá, sản lượng và thất nghiệp",
      ],
      (n) => {
        const prev = 110 + n,
          current = prev + 4 + (n % 9),
          real = 300 + 3 * n,
          nominal = (real * current) / 100;
        const natural = 4,
          potential = real + 9 + n;
        return {
          given: [
            `Last year's GDP deflator was ${prev}; this year's is ${current}. Nominal GDP is ${nominal.toFixed(2)} and potential GDP is ${potential}. For this illustration use Okun's rule: the signed output gap in percent equals −2 times the unemployment gap in percentage points. The natural rate is ${natural}%.`,
            `Chỉ số giảm phát GDP năm trước là ${prev}, năm nay ${current}. GDP danh nghĩa ${nominal.toFixed(2)}, GDP tiềm năng ${potential}. Ví dụ dùng quy tắc Okun: chênh lệch sản lượng có dấu (%) bằng −2 lần chênh lệch tỷ lệ thất nghiệp (điểm phần trăm). Tỷ lệ tự nhiên là ${natural}%.`,
          ],
          steps: [
            step(
              [
                "Find deflator inflation (%).",
                "Tính lạm phát theo giảm phát GDP (%).",
              ],
              (100 * (current - prev)) / prev,
              `100 × (${current} − ${prev}) / ${prev}`,
            ),
            step(
              ["Find real GDP.", "Tính GDP thực."],
              real,
              `${nominal.toFixed(2)} × 100 / ${current}`,
            ),
            step(
              [
                "Estimate actual unemployment (%).",
                "Ước tính thất nghiệp thực tế (%).",
              ],
              natural + (50 * (potential - real)) / potential,
              `${natural} − [100 × (${real} − ${potential}) / ${potential}] / 2`,
            ),
          ],
        };
      },
    ),
  ],
  expenditure: [
    calc(
      "cross",
      ["Use the expenditure model", "Áp dụng mô hình chi tiêu"],
      (n) => {
        const c = 50 + 2 * n,
          i = 40 + n,
          investment = 12 + n,
          y = (c + i) * 4;
        return {
          given: [
            `In a closed economy without government, C = ${c} + 0.75Y and I = ${i}. Assume fixed prices and spare capacity. Then planned investment rises by ${investment}.`,
            `Trong nền kinh tế đóng không có chính phủ, C = ${c} + 0,75Y và I = ${i}. Giá cố định và còn công suất dư. Sau đó đầu tư dự kiến tăng ${investment}.`,
          ],
          steps: [
            step(
              ["Find autonomous expenditure.", "Tìm chi tiêu tự định."],
              c + i,
              `${c} + ${i}`,
            ),
            step(
              [
                "Find initial equilibrium output.",
                "Tìm sản lượng cân bằng ban đầu.",
              ],
              y,
              `(${c} + ${i}) / (1 − 0.75)`,
            ),
            step(
              ["Find new equilibrium output.", "Tìm sản lượng cân bằng mới."],
              y + 4 * investment,
              `${y} + 4 × ${investment}`,
            ),
          ],
        };
      },
    ),
    calc(
      "thrift",
      ["Predict the paradox of thrift", "Dự đoán nghịch lý tiết kiệm"],
      (n) => {
        const c = 70 + 3 * n,
          i = 45 + n,
          cut = 10 + n,
          y = 5 * (c + i),
          newY = y - 5 * cut;
        return {
          given: [
            `C = ${c} + 0.8Y and planned investment stays at ${i}. There are no taxes or imports. Households reduce autonomous consumption by ${cut}. Assume fixed prices.`,
            `C = ${c} + 0,8Y và đầu tư dự kiến giữ ở ${i}. Không có thuế hoặc nhập khẩu. Các hộ giảm tiêu dùng tự định ${cut}. Giá được giữ cố định.`,
          ],
          steps: [
            step(
              [
                "Find initial equilibrium output.",
                "Tìm sản lượng cân bằng ban đầu.",
              ],
              y,
              `(${c} + ${i}) / (1 − 0.8)`,
            ),
            step(
              ["By how much does output fall?", "Sản lượng giảm bao nhiêu?"],
              5 * cut,
              `${cut} / (1 − 0.8)`,
            ),
            step(
              [
                "Find new equilibrium consumption.",
                "Tìm tiêu dùng tại cân bằng mới.",
              ],
              newY - i,
              `${newY} − ${i}, since Y = C + I`,
            ),
          ],
        };
      },
    ),
  ],
  fiscal: [
    calc(
      "fiscal-gap",
      ["Choose a budget instrument", "Chọn công cụ ngân sách"],
      (n) => {
        const a = 90 + 2 * n,
          y = 4 * a,
          gap = 40 + 4 * n;
        return {
          given: [
            `Planned expenditure is E = ${a} + 0.75Y. All amounts are in billion VND. Potential output is ${y + gap}. Prices, investment, and marginal propensity to consume remain fixed. Consider purchases and lump-sum taxes separately.`,
            `Chi tiêu dự kiến E = ${a} + 0,75Y. Đơn vị tỷ đồng. Sản lượng tiềm năng là ${y + gap}. Giá, đầu tư và xu hướng tiêu dùng biên không đổi. Xét chi mua và thuế khoán riêng biệt.`,
          ],
          steps: [
            step(
              [
                "Find equilibrium output before policy.",
                "Tìm sản lượng cân bằng trước chính sách.",
              ],
              y,
              `${a} / 0.25`,
            ),
            step(
              [
                "How much should government purchases rise?",
                "Chi mua chính phủ cần tăng bao nhiêu?",
              ],
              gap / 4,
              `${gap} / 4`,
            ),
            step(
              [
                "By how much would lump-sum taxes need to fall instead?",
                "Nếu dùng thuế khoán thì cần giảm bao nhiêu?",
              ],
              gap / 3,
              `${gap} / 3`,
            ),
          ],
        };
      },
    ),
    calc(
      "open-budget",
      [
        "Audit a budget in an open economy",
        "Kiểm tra ngân sách trong nền kinh tế mở",
      ],
      (n) => {
        const a = 80 + 2 * n,
          g = 32 + n,
          tr = 9 + n,
          exports = 60 + 2 * n,
          imports = 10 + n,
          y = 2 * a;
        return {
          given: [
            `The economy has E = ${a} + 0.5Y, government purchases G = ${g}, transfers TR = ${tr}, taxes T = 0.25Y, exports X = ${exports}, and imports M = ${imports} + 0.15Y. Use the stated expenditure equation, which already includes all components.`,
            `Nền kinh tế có E = ${a} + 0,5Y, chi mua G = ${g}, chuyển giao TR = ${tr}, thuế T = 0,25Y, xuất khẩu X = ${exports}, nhập khẩu M = ${imports} + 0,15Y. Dùng phương trình chi tiêu đã cho, vốn đã bao gồm mọi thành phần.`,
          ],
          steps: [
            step(
              ["Find equilibrium income.", "Tìm thu nhập cân bằng."],
              y,
              `${a} / 0.5`,
            ),
            step(
              [
                "Find the signed budget balance T − G − TR.",
                "Tìm số dư ngân sách có dấu T − G − TR.",
              ],
              0.25 * y - g - tr,
              `0.25 × ${y} − ${g} − ${tr}`,
            ),
            step(
              [
                "Find net exports at equilibrium.",
                "Tìm xuất khẩu ròng tại cân bằng.",
              ],
              exports - imports - 0.15 * y,
              `${exports} − (${imports} + 0.15 × ${y})`,
            ),
          ],
        };
      },
    ),
  ],
  money: [
    calc(
      "bank-balance",
      ["Trace the deposit multiplier", "Theo dõi số nhân tiền gửi"],
      (n) => {
        const base = 50 + 3 * n,
          leak = 10 + n,
          second = base + leak;
        return {
          given: [
            `The central bank adds ${base} in reserves; banks keep 20% of deposits and the public holds no additional cash. Assume all remaining funds are lent and redeposited, with no capital constraint. Repeat with a reserve injection of ${second} and a 25% reserve ratio.`,
            `Ngân hàng trung ương bơm ${base} dự trữ; ngân hàng giữ 20% tiền gửi và công chúng không giữ thêm tiền mặt. Giả sử phần còn lại được cho vay và gửi lại toàn bộ, không có ràng buộc vốn. Tính lại với dự trữ tăng ${second} và tỷ lệ dự trữ 25%.`,
          ],
          steps: [
            step(
              [
                "Find the first-round loan after a deposit equal to the first injection.",
                "Tính khoản vay vòng đầu sau khi gửi tiền bằng mức bơm lần đầu.",
              ],
              0.8 * base,
              `0.8 × ${base}`,
            ),
            step(
              [
                "Find the textbook upper bound on added total deposits in the first scenario.",
                "Tính mức tăng tiền gửi tối đa theo mô hình trong kịch bản đầu.",
              ],
              5 * base,
              `${base} / 0.20`,
            ),
            step(
              [
                "Find that upper bound in the second scenario.",
                "Tính mức tối đa trong kịch bản thứ hai.",
              ],
              4 * second,
              `${second} / 0.25`,
            ),
          ],
        };
      },
    ),
    calc(
      "money-demand",
      ["Clear the money market", "Cân bằng thị trường tiền tệ"],
      (n) => {
        const a = 150 + 3 * n,
          supply = 76 + n,
          change = 8 + n;
        return {
          given: [
            `Real money demand L = ${a} − 10i, where i is measured in percentage points. The initial real money supply is ${supply}. Income and prices are fixed for this exercise. The central bank adds ${change} in real balances.`,
            `Cầu tiền thực L = ${a} − 10i, i tính theo điểm phần trăm. Cung tiền thực ban đầu ${supply}. Thu nhập và giá không đổi trong bài này. NHTW tăng số dư tiền thực thêm ${change}.`,
          ],
          steps: [
            step(
              [
                "Find initial equilibrium i (%).",
                "Tìm i cân bằng ban đầu (%).",
              ],
              (a - supply) / 10,
              `(${a} − ${supply}) / 10`,
            ),
            step(
              ["Find the new real money supply.", "Tìm cung tiền thực mới."],
              supply + change,
              `${supply} + ${change}`,
            ),
            step(
              ["Find new equilibrium i (%).", "Tìm i cân bằng mới (%)."],
              (a - supply - change) / 10,
              `(${a} − ${supply} − ${change}) / 10`,
            ),
          ],
        };
      },
    ),
  ],
  islm: [
    calc(
      "solve-islm",
      ["Solve IS and LM simultaneously", "Giải đồng thời IS và LM"],
      (n) => {
        const a = 280 + 4 * n,
          b = 100 + n,
          spending = 20 + 2 * n,
          i = (a - b) / 40,
          y = b + 20 * i;
        return {
          given: [
            `Goods equilibrium: Y = ${a} − 20i. Money equilibrium: Y = ${b} + 20i. The interest rate i is in percentage points. A fiscal change raises the IS intercept by ${spending}, leaving LM unchanged.`,
            `Cân bằng hàng hóa: Y = ${a} − 20i. Cân bằng tiền tệ: Y = ${b} + 20i. Lãi suất i tính theo điểm phần trăm. Thay đổi tài khóa làm hệ số chặn IS tăng ${spending}, LM không đổi.`,
          ],
          steps: [
            step(
              ["Find initial i (%).", "Tìm i ban đầu (%)."],
              i,
              `(${a} − ${b}) / 40`,
            ),
            step(["Find initial Y.", "Tìm Y ban đầu."], y, `${b} + 20 × ${i}`),
            step(
              [
                "Find Y after the fiscal change.",
                "Tìm Y sau thay đổi tài khóa.",
              ],
              y + spending / 2,
              `${b} + (${a} + ${spending} − ${b}) / 2`,
            ),
          ],
        };
      },
    ),
    calc(
      "policy-mix",
      ["Compare monetary accommodation", "So sánh trường hợp tiền tệ hỗ trợ"],
      (n) => {
        const a = 210 + 4 * n,
          b = 90 + n,
          delta = 35 + 3 * n,
          i = (a - b) / 30;
        return {
          given: [
            `Initially IS: Y = ${a} − 10i and LM: Y = ${b} + 20i. A policy package lifts the IS intercept by ${delta} and changes the LM intercept by exactly the amount needed to keep i unchanged. i is measured in percentage points.`,
            `Ban đầu IS: Y = ${a} − 10i và LM: Y = ${b} + 20i. Gói chính sách tăng hệ số chặn IS thêm ${delta}, đồng thời điều chỉnh hệ số chặn LM vừa đủ để giữ i không đổi. i tính theo điểm phần trăm.`,
          ],
          steps: [
            step(
              ["Find initial i (%).", "Tìm i ban đầu (%)."],
              i,
              `(${a} − ${b}) / 30`,
            ),
            step(
              ["Find initial Y.", "Tìm Y ban đầu."],
              b + 20 * i,
              `${b} + 20 × (${a} − ${b}) / 30`,
            ),
            step(
              ["Find Y under the package.", "Tìm Y sau gói chính sách."],
              b + 20 * i + delta,
              `${a} + ${delta} − 10 × (${a} − ${b}) / 30`,
            ),
          ],
        };
      },
    ),
  ],
  inflation: [
    calc(
      "phillips-gap",
      [
        "Separate expectations and supply shocks",
        "Tách kỳ vọng và cú sốc cung",
      ],
      (n) => {
        const expectation = 3 + n / 20,
          u = 6 + n / 18,
          natural = 5,
          shock = 1 + n / 32;
        return {
          given: [
            `Use π = πᵉ − 0.5(u − uₙ) + s. Expected inflation is exactly (3 + ${n}/20)%, unemployment (6 + ${n}/18)%, natural unemployment ${natural}%, and the shock s = (1 + ${n}/32) percentage points. Keep fractions until the last line.`,
            `Dùng π = πᵉ − 0,5(u − uₙ) + s. Lạm phát kỳ vọng đúng bằng (3 + ${n}/20)%, thất nghiệp (6 + ${n}/18)%, thất nghiệp tự nhiên ${natural}%, cú sốc s = (1 + ${n}/32) điểm phần trăm. Giữ phân số đến bước cuối.`,
          ],
          steps: [
            step(
              [
                "Find the unemployment gap in percentage points.",
                "Tìm chênh lệch thất nghiệp theo điểm phần trăm.",
              ],
              u - natural,
              `6 + ${n}/18 − ${natural}`,
            ),
            step(
              [
                "Find inflation without the supply shock (%).",
                "Tìm lạm phát khi không có cú sốc cung (%).",
              ],
              expectation - 0.5 * (u - natural),
              `3 + ${n}/20 − 0.5 × (6 + ${n}/18 − ${natural})`,
            ),
            step(
              [
                "Find inflation with the shock (%).",
                "Tìm lạm phát khi có cú sốc (%).",
              ],
              expectation - 0.5 * (u - natural) + shock,
              `3 + ${n}/20 − 0.5 × (6 + ${n}/18 − ${natural}) + 1 + ${n}/32`,
            ),
          ],
        };
      },
    ),
    calc(
      "labor-flows",
      ["Track labor force changes", "Theo dõi thay đổi lực lượng lao động"],
      (n) => {
        const employed = 480 + 3 * n,
          idle = 40 + n,
          discouraged = 9 + n;
        return {
          given: [
            `A survey counts ${employed} employed and ${idle} actively searching people. Then ${discouraged} of the active job seekers stop looking. Employment does not change.`,
            `Khảo sát ghi nhận ${employed} người có việc và ${idle} người đang chủ động tìm việc. Sau đó ${discouraged} người trong nhóm tìm việc ngừng tìm. Số người có việc không đổi.`,
          ],
          steps: [
            step(
              [
                "Find the initial labor force.",
                "Tìm lực lượng lao động ban đầu.",
              ],
              employed + idle,
              `${employed} + ${idle}`,
            ),
            step(
              [
                "Find initial unemployment (%).",
                "Tìm tỷ lệ thất nghiệp ban đầu (%).",
              ],
              (100 * idle) / (employed + idle),
              `100 × ${idle} / (${employed} + ${idle})`,
            ),
            step(
              [
                "Find measured unemployment after people stop searching (%).",
                "Tìm thất nghiệp đo được sau khi có người ngừng tìm (%).",
              ],
              (100 * (idle - discouraged)) / (employed + idle - discouraged),
              `100 × (${idle} − ${discouraged}) / (${employed} + ${idle} − ${discouraged})`,
            ),
          ],
        };
      },
    ),
  ],
  open: [
    calc(
      "exchange-rate",
      [
        "Price an import under depreciation",
        "Tính giá nhập khẩu khi nội tệ mất giá",
      ],
      (n) => {
        const e = 20 + n / 5,
          delta = 1 + n / 10,
          invoice = 60 + n,
          retail = 1800 + 80 * n;
        return {
          given: [
            `The exchange rate is (20 + ${n}/5) thousand VND/USD. It rises by (1 + ${n}/10) thousand VND/USD. An imported component costs ${invoice} USD and the final product sells for ${retail} thousand VND. Ignore other costs and hold the USD invoice and selling price fixed.`,
            `Tỷ giá là (20 + ${n}/5) nghìn VND/USD; tăng thêm (1 + ${n}/10) nghìn VND/USD. Linh kiện giá ${invoice} USD, thành phẩm bán ${retail} nghìn VND. Bỏ qua chi phí khác; giữ giá USD và giá bán không đổi.`,
          ],
          steps: [
            step(
              [
                "Find the original cost in thousand VND.",
                "Tìm chi phí ban đầu theo nghìn VND.",
              ],
              e * invoice,
              `(20 + ${n}/5) × ${invoice}`,
            ),
            step(
              [
                "Find the new cost in thousand VND.",
                "Tìm chi phí mới theo nghìn VND.",
              ],
              (e + delta) * invoice,
              `(21 + ${n}/5 + ${n}/10) × ${invoice}`,
            ),
            step(
              [
                "Find new revenue minus the component cost in thousand VND.",
                "Tìm doanh thu trừ giá linh kiện mới theo nghìn VND.",
              ],
              retail - (e + delta) * invoice,
              `${retail} − (21 + ${n}/5 + ${n}/10) × ${invoice}`,
            ),
          ],
        };
      },
    ),
    calc(
      "external-balance",
      ["Read the external accounts", "Đọc các tài khoản đối ngoại"],
      (n) => {
        const x = 130 + 5 * n,
          m = 148 + 3 * n,
          income = -33 - n,
          transfer = 9 + n;
        return {
          given: [
            `Exports are ${x}, imports ${m}, net primary income ${income}, and net current transfers ${transfer}. Use the convention current account + net financial inflows + reserve financing = 0; the capital account and statistical discrepancy are zero. Net financial inflows are ${14 + n}.`,
            `Xuất khẩu ${x}, nhập khẩu ${m}, thu nhập sơ cấp ròng ${income}, chuyển giao vãng lai ròng ${transfer}. Quy ước tài khoản vãng lai + vốn tài chính vào ròng + tài trợ từ dự trữ = 0; tài khoản vốn và sai số bằng không. Vốn tài chính vào ròng ${14 + n}.`,
          ],
          steps: [
            step(
              ["Find net exports.", "Tìm xuất khẩu ròng."],
              x - m,
              `${x} − ${m}`,
            ),
            step(
              [
                "Find the current account balance.",
                "Tìm cán cân tài khoản vãng lai.",
              ],
              x - m + income + transfer,
              `${x} − ${m} + (${income}) + ${transfer}`,
            ),
            step(
              [
                "Find signed reserve financing under this convention.",
                "Tìm tài trợ từ dự trữ có dấu theo quy ước này.",
              ],
              -(x - m + income + transfer + 14 + n),
              `−[(${x} − ${m}) + (${income}) + ${transfer} + ${14 + n}]`,
            ),
          ],
        };
      },
    ),
  ],
} satisfies Record<string, Calculation[]>;

export type MacroChapterKey = keyof typeof macroCalculations;
