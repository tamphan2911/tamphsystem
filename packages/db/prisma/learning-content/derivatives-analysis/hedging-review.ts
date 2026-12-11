import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeHedgingId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const f = (x: number, digits = 2): Text =>
  p(x.toFixed(digits), x.toFixed(digits).replace(".", ","));
const label = (name: Text, value: Text): Text =>
  p(`${name[0]}: ${value[0]}`, `${name[1]}: ${value[1]}`);
const card = (
  en: string,
  vi: string,
  answer: string,
  answerVi: string,
): Pair => [p(en, vi), p(answer, answerVi)];

const principles = [
  one(
    p(
      "Which futures side usually offsets a floating-price future sale with positive price correlation?",
      "Vị thế tương lai nào thường bù rủi ro cho khoản bán theo giá biến động nếu hai giá tương quan dương?",
    ),
    p("Short the related futures", "Bán hợp đồng tương lai liên quan"),
    p("Buy the related futures", "Mua hợp đồng tương lai liên quan"),
    p("Double the physical purchase", "Mua gấp đôi hàng thật"),
    p(
      "Always add delivery obligations in a second crop",
      "Luôn giao thêm một loại nông sản khác",
    ),
  ),
  one(
    p(
      "Which exposure normally calls for a long futures hedge?",
      "Rủi ro nào thường phù hợp với vị thế mua tương lai để phòng hộ?",
    ),
    p(
      "Future purchase at an uncertain spot price",
      "Sắp mua theo giá giao ngay chưa biết",
    ),
    p(
      "Future sale at an uncertain spot price",
      "Sắp bán theo giá giao ngay chưa biết",
    ),
    p(
      "An already fixed purchase with no other price exposure",
      "Khoản mua đã cố định giá, không có rủi ro giá khác",
    ),
    p(
      "An unrelated asset with no price co-movement",
      "Tài sản không liên quan, giá không cùng biến động",
    ),
  ),
  one(
    p(
      "With basis defined as spot minus futures, when does it strengthen?",
      "Theo quy ước lấy giao ngay trừ tương lai, khi nào chênh lệch cơ sở tăng?",
    ),
    p(
      "When spot minus futures rises numerically",
      "Khi hiệu giao ngay trừ tương lai lớn lên",
    ),
    p("Whenever its value is negative", "Cứ khi hiệu mang dấu âm"),
    p(
      "Only when the futures price falls, whatever spot does",
      "Chỉ khi giá tương lai giảm, bất kể giao ngay",
    ),
    p("Whenever a new contract is opened", "Cứ khi mở hợp đồng mới"),
  ),
  one(
    p(
      "Which outcome does a minimum-variance hedge minimize under its assumptions?",
      "Theo các giả định, tỷ lệ phòng hộ phương sai tối thiểu làm nhỏ nhất đại lượng nào?",
    ),
    p(
      "The variance of the specified hedged price change",
      "Phương sai của thay đổi giá sau phòng hộ theo mô hình",
    ),
    p("Every possible loss", "Mọi mức lỗ có thể xảy ra"),
    p("The total amount of initial margin", "Tổng ký quỹ ban đầu"),
    p("The time before the physical sale", "Thời gian trước khi bán hàng thật"),
  ),
  one(
    p(
      "If paired price changes have zero correlation and futures variance is positive, what short ratio minimizes variance?",
      "Thay đổi hai giá có tương quan bằng không, phương sai giá tương lai dương. Tỷ lệ vị thế bán làm phương sai nhỏ nhất là bao nhiêu?",
    ),
    p("Zero", "Bằng không"),
    p("One", "Bằng một"),
    p("Always two", "Luôn bằng hai"),
    p("The entire portfolio beta", "Bằng beta cả danh mục"),
  ),
  one(
    p(
      "Can a later crop sale automatically fund a margin call today?",
      "Tiền bán nông sản về sau có tự dùng để nộp ký quỹ hôm nay được không?",
    ),
    p(
      "No; verify independent cash by the earlier deadline",
      "Không; cần xác minh nguồn riêng có đúng hạn sớm",
    ),
    p(
      "Yes whenever eventual crop value is positive",
      "Có nếu giá trị hàng cuối cùng dương",
    ),
    p(
      "Yes if the hedge looks effective at exit",
      "Có nếu phòng hộ có hiệu quả lúc đóng",
    ),
    p(
      "Yes if the projected gain is booked as available cash",
      "Có nếu ghi lãi dự tính thành tiền sẵn có",
    ),
  ),
  one(
    p(
      "What trades roll a short futures hedge forward?",
      "Để chuyển vị thế phòng hộ bán sang kỳ hạn xa hơn, đặt lệnh gì?",
    ),
    p(
      "Buy the old expiry and sell the new expiry",
      "Mua kỳ hạn cũ và bán kỳ hạn mới",
    ),
    p("Sell both expiries", "Bán cả hai kỳ hạn"),
    p("Buy both expiries", "Mua cả hai kỳ hạn"),
    p(
      "Sell the old expiry and buy the new expiry",
      "Bán kỳ hạn cũ và mua kỳ hạn mới",
    ),
  ),
  one(
    p(
      "Which number sizes an index futures hedge for a beta target?",
      "Khi chọn số hợp đồng chỉ số theo beta mục tiêu, mẫu số nào đổi phần rủi ro ra số hợp đồng?",
    ),
    p(
      "Futures index quote times multiplier per contract",
      "Giá tương lai chỉ số nhân hệ số của một hợp đồng",
    ),
    p(
      "Initial margin instead of contract notional",
      "Ký quỹ ban đầu thay cho quy mô danh nghĩa",
    ),
    p("Number of stocks in the portfolio", "Số mã cổ phiếu trong danh mục"),
    p("The portfolio's last dividend", "Cổ tức gần nhất của danh mục"),
  ),
  one(
    p(
      "What is left after an index futures trade that accurately sets target beta?",
      "Sau giao dịch tương lai chỉ số đưa beta về đúng mục tiêu, rủi ro nào còn?",
    ),
    p(
      "Issuer and sector exposures can remain",
      "Vẫn có thể còn rủi ro ngành và từng doanh nghiệp",
    ),
    p("No risk from any source", "Không còn rủi ro từ nguồn nào"),
    p("Only the sign of the benchmark quote", "Chỉ dấu của giá chuẩn"),
    p(
      "No need to fund any futures losses",
      "Không cần nộp tiền khi hợp đồng lỗ",
    ),
  ),
  one(
    p(
      "If a harvest falls below the tonnes already hedged, what should the producer recheck?",
      "Nếu sản lượng thấp hơn lượng đã phòng hộ, nhà sản xuất cần kiểm tra lại gì?",
    ),
    p(
      "Whether the position is now an overhedge",
      "Vị thế có thành phòng hộ vượt mức không",
    ),
    p(
      "Whether futures prices must now become zero",
      "Giá tương lai có buộc về không không",
    ),
    p(
      "Whether last year's achieved basis is guaranteed",
      "Chênh lệch thực tế năm trước có được bảo đảm không",
    ),
    p(
      "Whether the broker can ignore all margin requirements",
      "Môi giới có thể bỏ mọi yêu cầu ký quỹ không",
    ),
  ),
];

const basis = series((i) => {
  const spot = 180 + i,
    futures = 195 - i;
  const display = (n: number) => f(n / 10, 1);
  return one(
    p(
      `At close, local spot is ${display(spot)[0]} and futures is ${display(futures)[0]} million VND/t. Compute spot minus futures in million VND/t.`,
      `Lúc đóng, giá giao ngay ${display(spot)[1]} và giá tương lai ${display(futures)[1]} triệu đồng/tấn. Tính giao ngay trừ tương lai, theo triệu đồng/tấn.`,
    ),
    display(spot - futures),
    display(futures - spot),
    display(spot + futures),
    display(spot),
  );
});

const prices = series((i) => {
  const fut = 173 + 4 * i;
  const display = f(fut / 10, 1);
  const spot = 182;
  const b = spot - fut;
  const effective = 200 + b;
  const mark = p(
    "Closing basis (million VND/t)",
    "Chênh lệch lúc đóng (triệu đồng/tấn)",
  );
  const price = p(
    "Effective price (million VND/t)",
    "Giá thực nhận (triệu đồng/tấn)",
  );
  return both(
    p(
      `A producer has one-for-one short coverage initiated at 20.0 million VND/t. At exit spot is 18.2 and futures is ${display[0]}. Ignore costs. Choose closing basis (spot minus futures) and effective sale price.`,
      `Nhà sản xuất bán hợp đồng tương lai một đổi một từ giá 20,0 triệu đồng/tấn. Lúc đóng, giao ngay 18,2 và tương lai ${display[1]}. Bỏ qua phí. Chọn chênh lệch cơ sở (giao ngay trừ tương lai) và giá thực nhận.`,
    ),
    label(mark, f(b / 10, 1)),
    label(price, f(effective / 10, 1)),
    label(mark, f(-b / 10, 1)),
    label(price, f((200 - b) / 10, 1)),
  );
});

const ratio = series((i) => {
  const rho = (45 + 5 * i) / 100;
  const h = (rho * 2) / 1.25;
  const r = p("Hedge ratio", "Tỷ lệ phòng hộ");
  const count = p(
    "Theoretical contracts short",
    "Số hợp đồng bán theo lý thuyết",
  );
  return both(
    p(
      `Per-tonne price-change volatilities are 2.00 spot and 1.25 futures in the same units; correlation is ${f(rho)[0]}. Exposure is 110 t and one contract covers 10 t. Choose the minimum-variance ratio and theoretical short count before rounding.`,
      `Độ lệch chuẩn thay đổi giá cùng đơn vị mỗi tấn là 2,00 với giao ngay, 1,25 với tương lai; tương quan ${f(rho)[1]}. Hàng cần phòng hộ 110 tấn, mỗi hợp đồng 10 tấn. Chọn tỷ lệ làm phương sai nhỏ nhất và số hợp đồng bán theo lý thuyết chưa làm tròn.`,
    ),
    label(r, f(h, 3)),
    label(count, f(h * 11, 3)),
    label(r, f(rho, 3)),
    label(count, f(rho * 11, 3)),
  );
});

const funding = series((i) => {
  const cap = 112 + 8 * i;
  const max = Math.floor(cap / 16);
  const optimal = Math.min(10, max);
  const amount = p("Selected whole contracts", "Số hợp đồng nguyên đã chọn");
  const cash = p(
    "Total cash needed (million VND)",
    "Tổng tiền cần (triệu đồng)",
  );
  return both(
    p(
      `A positive-correlation producer has an unconstrained optimum of 10.2 short contracts; at most 12 are allowed. Initial posting is 11 million VND per contract. A stressed rise of 0.5 million VND/t for 10 t per contract requires separate same-day funds. Cash is ${cap} million. Which integer minimizes the stated convex variance under the cash cap, and how much cash does it need?`,
      `Với tương quan dương, nghiệm chưa giới hạn là bán 10,2 hợp đồng; tối đa được bán 12. Ký quỹ ban đầu 11 triệu đồng mỗi hợp đồng. Giá tăng 0,5 triệu đồng/tấn với 10 tấn mỗi hợp đồng đòi hỏi nộp riêng trong ngày. Có ${cap} triệu. Chọn số nguyên làm phương sai nhỏ nhất trong giới hạn tiền và tổng tiền cần.`,
    ),
    label(amount, f(optimal, 0)),
    label(cash, f(optimal * 16, 0)),
    label(amount, f(optimal + 1, 0)),
    label(cash, f(optimal * 11, 0)),
  );
});

const rolls = series((i) => {
  const nearExit = 188 + i;
  const farExit = 199 - 2 * i;
  const net = (200 - nearExit + 207 - farExit) * 5 - 2;
  const combined = p("Net P&L (million VND)", "Lãi lỗ ròng (triệu đồng)");
  const roll = p(
    "Later minus near at roll (million VND/t)",
    "Giá kỳ hạn xa trừ gần lúc chuyển (triệu đồng/tấn)",
  );
  return both(
    p(
      `Short five contracts of 10 t each at near price 20.0 million VND/t. At roll buy back near at ${f(nearExit / 10, 1)[0]} and sell later at 20.7. Then buy back later at ${f(farExit / 10, 1)[0]}. Total fees are 2 million VND. Find total net futures P&L and the roll-time quote spread (later minus near).`,
      `Bán 5 hợp đồng, mỗi hợp đồng 10 tấn, kỳ hạn gần ở 20,0 triệu đồng/tấn. Lúc chuyển, mua lại kỳ hạn gần ở ${f(nearExit / 10, 1)[1]} và bán kỳ hạn xa ở 20,7. Sau đó mua lại kỳ hạn xa ở ${f(farExit / 10, 1)[1]}. Tổng phí 2 triệu. Tìm lãi lỗ tương lai sau phí và chênh lệch lúc chuyển (xa trừ gần).`,
    ),
    label(combined, f(net, 0)),
    label(roll, f((207 - nearExit) / 10, 1)),
    label(combined, f((200 - farExit) * 5 - 2, 0)),
    label(roll, f((nearExit - 207) / 10, 1)),
  );
});

const meanings = [
  card(
    "Offsets a producer's risk of a falling cash sale price",
    "Bù cho rủi ro giá bán hàng giảm",
    "Short hedge",
    "Phòng hộ bằng vị thế bán",
  ),
  card(
    "Offsets a processor's risk of a rising purchase price",
    "Bù cho rủi ro giá mua nguyên liệu tăng",
    "Long hedge",
    "Phòng hộ bằng vị thế mua",
  ),
  card(
    "Local spot quote minus futures quote on comparable units",
    "Giá giao ngay địa phương trừ giá tương lai trên cùng đơn vị",
    "Basis",
    "Chênh lệch cơ sở",
  ),
  card(
    "Uses a related but different futures underlying",
    "Dùng hợp đồng có tài sản cơ sở liên quan nhưng không trùng",
    "Cross hedge",
    "Phòng hộ chéo",
  ),
  card(
    "Second-month quote minus first-month quote at the same time",
    "Giá tháng sau trừ giá tháng trước tại cùng thời điểm",
    "Calendar spread",
    "Chênh lệch giữa hai kỳ hạn",
  ),
  card(
    "Index quote times the multiplier per contract",
    "Điểm chỉ số nhân hệ số của một hợp đồng",
    "Index futures notional",
    "Quy mô danh nghĩa tương lai chỉ số",
  ),
];
const diagnose = [
  card(
    "A planned crop sale has already been priced in a binding contract",
    "Giá bán dự kiến đã được cố định bằng hợp đồng có hiệu lực",
    "Recheck whether any exposed quantity remains before adding futures",
    "Kiểm tra còn khối lượng nào chịu rủi ro giá trước khi mở vị thế",
  ),
  card(
    "One side uses annual returns and the other uses monthly price changes",
    "Một bên dùng tỷ suất năm, bên kia dùng thay đổi giá tháng",
    "Reestimate with matched horizon, scale and currency",
    "Ước lượng lại với cùng kỳ, thang đo và đồng tiền",
  ),
  card(
    "The nearest whole contract count would miss a funding cutoff",
    "Số hợp đồng nguyên gần nhất làm thiếu tiền trước hạn",
    "Compare only fundable sizes or verify another timely source",
    "Chỉ so số đủ tiền hoặc xác minh nguồn khác về kịp",
  ),
  card(
    "A seller treats the move between old and new expiry quotes as daily P&L",
    "Bên bán lấy chênh giá hai kỳ hạn làm lãi lỗ ngày",
    "Record each leg against its own entry price",
    "Đối chiếu từng hợp đồng với giá vào của chính nó",
  ),
  card(
    "A report declares an exact cash price although terminal basis is uncertain",
    "Báo cáo khẳng định đã khóa chính xác giá dù chưa biết chênh lệch cuối",
    "Stress closing basis and reconcile the combined receipts",
    "Thử chênh lệch lúc đóng và đối chiếu tổng tiền thu",
  ),
  card(
    "A cross-hedge ratio is assumed stable after co-movement changes",
    "Coi tỷ lệ phòng hộ chéo không đổi dù tương quan giá đã thay đổi",
    "Recheck matched data and run sensitivity before resizing",
    "Kiểm tra lại dữ liệu đã ghép và thử độ nhạy trước khi đổi quy mô",
  ),
];

export function derivativeHedgingReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "hedge-principles", cases: principles },
          { key: "basis-sign", cases: basis },
        ],
        medium: [
          { key: "effective-price", cases: prices },
          { key: "minimum-variance", cases: ratio },
        ],
        hard: [
          { key: "funded-size", cases: funding },
          { key: "roll-ledger", cases: rolls },
        ],
        match: meanings,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
