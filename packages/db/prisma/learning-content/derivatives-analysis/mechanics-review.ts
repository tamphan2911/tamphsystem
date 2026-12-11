import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeMechanicsId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const amount = ([en, vi]: Text, value: number): Text => {
  const n = value.toFixed(2);
  return p(`${en}: ${n}`, `${vi}: ${n.replace(".", ",")}`);
};
const card = (
  en: string,
  vi: string,
  meaning: string,
  meaningVi: string,
): Pair => [p(en, vi), p(meaning, meaningVi)];

const principles = [
  one(
    p(
      "What does a long physical forward require in this unit?",
      "Bên mua kỳ hạn giao tài sản thật phải làm gì?",
    ),
    p(
      "Pay the contracted price and take the asset",
      "Trả giá đã thỏa thuận và nhận tài sản",
    ),
    p(
      "Choose freely whether to perform like an option buyer",
      "Tùy ý có thực hiện hay không như bên mua quyền chọn",
    ),
    p(
      "Pay both the full spot price and the separately quoted notional",
      "Trả cả giá giao ngay và quy mô danh nghĩa",
    ),
    p("Accept only an upfront premium", "Chỉ nhận phí trả trước"),
  ),
  one(
    p("What is a paid option premium?", "Phí quyền chọn đã trả là gì?"),
    p(
      "The price of acquiring the contractual right",
      "Giá để mua quyền theo hợp đồng",
    ),
    p("Refundable initial margin", "Ký quỹ ban đầu sẽ hoàn lại"),
    p("The quoted size of the underlying", "Quy mô danh nghĩa tài sản cơ sở"),
    p("Always the final cash settlement", "Luôn là khoản thanh toán cuối kỳ"),
  ),
  one(
    p(
      "What does one tick measure before using the multiplier?",
      "Trước khi nhân hệ số, một bước giá đo điều gì?",
    ),
    p("The minimum price increment", "Mức thay đổi giá nhỏ nhất"),
    p("The cash available for a margin call", "Tiền có sẵn để nộp ký quỹ"),
    p("Total trade notional", "Tổng quy mô danh nghĩa"),
    p("The number of days to settlement", "Số ngày đến thanh toán"),
  ),
  one(
    p(
      "Who typically faces the CCP directly for a cleared client trade?",
      "Trong giao dịch khách hàng được bù trừ, thường ai đứng trực tiếp đối diện CCP?",
    ),
    p("The clearing member", "Thành viên bù trừ"),
    p("The client's physical supplier", "Nhà cung cấp hàng của khách hàng"),
    p(
      "Every unrelated futures trader",
      "Mọi người giao dịch tương lai không liên quan",
    ),
    p("The underlying benchmark index", "Chỉ số tham chiếu"),
  ),
  one(
    p(
      "What risk can remain despite central clearing?",
      "Rủi ro nào vẫn còn dù bù trừ tập trung?",
    ),
    p(
      "Market loss and funding a cash call",
      "Lỗ thị trường và thiếu tiền khi bị gọi ký quỹ",
    ),
    p("No risk of any kind", "Không còn rủi ro nào"),
    p("Only the rounding of units", "Chỉ sai số làm tròn đơn vị"),
    p(
      "Only whether the broker offers research",
      "Chỉ việc môi giới có cung cấp phân tích không",
    ),
  ),
  one(
    p(
      "What is a margin top-up in the simplified ledger?",
      "Nộp thêm tiền ký quỹ được ghi thế nào trong sổ đơn giản?",
    ),
    p(
      "Transfer from free cash into margin",
      "Chuyển từ tiền tự do vào tài khoản ký quỹ",
    ),
    p(
      "A second deduction for the already recognized loss",
      "Trừ thêm lần nữa khoản lỗ đã ghi",
    ),
    p("A guaranteed profit", "Khoản lãi chắc chắn"),
    p("A change in contract quantity", "Thay đổi số hợp đồng"),
  ),
  one(
    p(
      "Which price bases the first daily variation calculation for a new position?",
      "Lần ghi lãi lỗ đầu tiên của vị thế mới lấy giá nào làm mốc?",
    ),
    p(
      "The entry trade price compared with the first settlement mark",
      "Giá khớp lúc vào so với giá thanh toán đầu tiên",
    ),
    p("Two identical expiry prices", "Hai giá đáo hạn giống nhau"),
    p("Only the previous month's settlement", "Chỉ giá thanh toán tháng trước"),
    p("The initial cash deposit in VND", "Số tiền ký quỹ ban đầu"),
  ),
  one(
    p(
      "What does a VND cash-settled USD hedge deliver?",
      "Hợp đồng phòng hộ USD thanh toán chênh lệch bằng đồng giao gì?",
    ),
    p(
      "The specified net VND payment or receipt, not the USD itself",
      "Khoản đồng thu hoặc trả theo điều khoản, không giao USD",
    ),
    p(
      "The entire USD invoice in every scenario",
      "Toàn bộ USD trả hóa đơn trong mọi kịch bản",
    ),
    p(
      "A guaranteed free conversion before any deadline",
      "Đổi miễn phí và chắc chắn trước mọi hạn",
    ),
    p("A new physical shipment", "Một chuyến hàng vật chất mới"),
  ),
  one(
    p(
      "Which trade ordinarily offsets a long futures position before cutoff?",
      "Giao dịch nào thường dùng để đóng vị thế mua tương lai trước hạn?",
    ),
    p(
      "Sell matching quantity of the same contract and expiry",
      "Bán cùng loại hợp đồng, cùng kỳ hạn và số lượng",
    ),
    p("Buy more of the same contract", "Mua thêm chính hợp đồng đó"),
    p(
      "Sell a different expiry and assume the first disappears",
      "Bán kỳ hạn khác rồi coi vị thế đầu tự mất",
    ),
    p(
      "Buy the underlying without touching the futures",
      "Mua tài sản cơ sở nhưng giữ nguyên hợp đồng tương lai",
    ),
  ),
  one(
    p(
      "What does a same-day profitable mark not prove?",
      "Giá ghi nhận có lãi trong một ngày chưa chứng minh được điều gì?",
    ),
    p(
      "That there was sufficient funding at every earlier cutoff",
      "Đã có đủ nguồn tiền ở mọi hạn trước đó",
    ),
    p(
      "That the official mark is available for the ledger",
      "Có giá thanh toán chính thức để ghi sổ",
    ),
    p("That P&L uses a contract multiplier", "Tính lãi lỗ có dùng hệ số nhân"),
    p(
      "That the position has either a long or short side",
      "Vị thế có bên mua hoặc bán",
    ),
  ),
];

const ticks = series((i) => {
  const count = i + 2;
  return one(
    p(
      `A futures tick is 0.5 point and pays 200,000 VND per point per contract. What is one tick across ${count} contracts (million VND)?`,
      `Bước giá là 0,5 điểm, mỗi điểm 200.000 đồng trên một hợp đồng. Một bước giá của ${count} hợp đồng bằng bao nhiêu triệu đồng?`,
    ),
    p((count / 10).toFixed(2), (count / 10).toFixed(2).replace(".", ",")),
    ...[count / 5, count / 20, count].map((n) =>
      p(n.toFixed(2), n.toFixed(2).replace(".", ",")),
    ),
  );
});

const positions = series((i) => {
  const points = i + 4;
  const long = p("Long P&L (million VND)", "Lãi lỗ bên mua (triệu đồng)");
  const short = p("Short P&L (million VND)", "Lãi lỗ bên bán (triệu đồng)");
  return both(
    p(
      `Three contracts trade at 1,300 points and settle on the first day ${points} points lower. The multiplier is 100,000 VND per point per contract. Choose the first mark's long and short P&L.`,
      `Ba hợp đồng khớp tại 1.300 điểm, giá thanh toán ngày đầu thấp hơn ${points} điểm. Hệ số 100.000 đồng mỗi điểm trên mỗi hợp đồng. Chọn lãi lỗ lần đầu cho bên mua và bên bán.`,
    ),
    amount(long, -0.3 * points),
    amount(short, 0.3 * points),
    amount(long, 0.3 * points),
    amount(short, -0.3 * points),
  );
});

const forwards = series((i) => {
  const spot = 24575 + i * 100;
  const covered = (spot - 25000) * 0.08;
  const pay = 2000 + spot * 0.04;
  const pnl = p(
    "Long advantage versus spot (million VND)",
    "Phần lợi bên mua so với giao ngay (triệu đồng)",
  );
  const cost = p("Total VND paid (million VND)", "Tổng tiền trả (triệu đồng)");
  return both(
    p(
      `A firm buys USD 80,000 forward with physical delivery at 25,000 VND/USD to cover part of a USD 120,000 invoice. It buys the balance at ${spot} VND/USD. Choose the forward advantage versus spot and total combined VND paid.`,
      `Doanh nghiệp mua kỳ hạn giao thật 80.000 USD theo 25.000 đồng/USD để trả một phần hóa đơn 120.000 USD. Phần còn lại mua theo ${spot} đồng/USD. Chọn phần lợi so với giao ngay và tổng tiền đồng phải trả.`,
    ),
    amount(pnl, covered),
    amount(cost, pay),
    amount(pnl, -covered),
    amount(cost, spot * 0.12),
  );
});

const calls = series((i) => {
  const fall = 11 + 2 * i;
  const closing = 12 - fall * 0.2;
  const call = fall > 15 ? fall * 0.2 : 0;
  const balance = p(
    "Balance before top-up (million VND)",
    "Số dư trước nộp (triệu đồng)",
  );
  const deposit = p(
    "Required top-up (million VND)",
    "Tiền phải nộp (triệu đồng)",
  );
  return both(
    p(
      `Two long contracts lose ${fall} points in the first settlement, at 100,000 VND per point each. Initial margin totals 12 million, maintenance 9 million. Restore to 12 only if the balance is strictly below 9. Choose the first balance before top-up and the required top-up.`,
      `Hai hợp đồng mua giảm ${fall} điểm trong lần thanh toán đầu, hệ số 100.000 đồng mỗi điểm mỗi hợp đồng. Tổng ký quỹ ban đầu 12 triệu, duy trì 9 triệu. Chỉ nộp đủ lên 12 nếu số dư thấp hơn 9. Chọn số dư trước nộp và số phải nộp.`,
    ),
    amount(balance, closing),
    amount(deposit, call),
    amount(balance, 12 + fall * 0.2),
    amount(deposit, fall > 15 ? fall * 0.2 - 3 : fall * 0.2),
  );
});

const exit = series((i) => {
  const drop = 20 + i;
  const pnl = p("Realized P&L (million VND)", "Lãi lỗ thực hiện (triệu đồng)");
  const attempted = p(
    "P&L if held to planned exit (million VND)",
    "Lãi lỗ nếu giữ tới lúc đóng dự kiến (triệu đồng)",
  );
  return both(
    p(
      `Two long contracts enter at 1,000. Funding fails and the broker closes at ${1000 - drop} points. The planned final mark would have been 1,008. One point per contract is 100,000 VND, with no costs. Choose realized and hypothetical held-to-exit P&L.`,
      `Hai hợp đồng mua vào ở 1.000 điểm. Không đủ tiền, môi giới đóng tại ${1000 - drop} điểm. Nếu giữ đúng kế hoạch, giá cuối là 1.008 điểm. Mỗi điểm của mỗi hợp đồng bằng 100.000 đồng, không tính phí. Chọn lãi lỗ thực hiện và lãi lỗ giả định nếu giữ tới cuối.`,
    ),
    amount(pnl, -0.2 * drop),
    amount(attempted, 1.6),
    amount(pnl, 1.6),
    amount(attempted, -0.2 * drop),
  );
});

const meanings = [
  card(
    "An obligation to buy at agreed terms",
    "Nghĩa vụ mua theo giá và ngày đã thỏa thuận",
    "Long forward",
    "Mua kỳ hạn",
  ),
  card(
    "Minimum permitted quote increment",
    "Mức tăng giảm nhỏ nhất được phép yết",
    "Tick",
    "Bước giá",
  ),
  card(
    "Converts quote movement on one contract to cash",
    "Đổi biến động giá của một hợp đồng ra tiền",
    "Multiplier",
    "Hệ số nhân",
  ),
  card(
    "Interposes itself between the clearing members",
    "Đứng giữa các thành viên bù trừ",
    "Central counterparty",
    "Đối tác bù trừ trung tâm",
  ),
  card(
    "Adjustment based on the official revaluation",
    "Khoản ghi nhận theo thay đổi giá thanh toán chính thức",
    "Variation cash",
    "Tiền thanh toán biến đổi",
  ),
  card(
    "Net payment based on the contract's specified reference instead of asset delivery",
    "Thu hoặc trả chênh lệch theo mốc trong hợp đồng, không giao tài sản",
    "Cash settlement",
    "Thanh toán bằng tiền",
  ),
];
const corrections = [
  card(
    "Someone adds the terminal payoff to the already contracted physical cash flow",
    "Cộng khoản chênh cuối kỳ vào khoản tiền giao nhận đã theo giá hợp đồng",
    "Use either physical cash flows or a consistent spot-plus-payoff bridge",
    "Dùng dòng tiền giao nhận hoặc cách đối chiếu giao ngay với khoản chênh, không dùng trùng",
  ),
  card(
    "A variation loss is counted twice when a top-up is paid",
    "Lỗ đã ghi nhưng nộp ký quỹ lại tính lỗ lần nữa",
    "Separate the mark from the transfer",
    "Tách lãi lỗ theo giá khỏi khoản chuyển tiền",
  ),
  card(
    "A cash credit at 15:00 is used to cover a 10:00 call",
    "Lấy tiền về lúc 15 giờ làm nguồn nộp lúc 10 giờ",
    "Verify separate free cash at the earlier cutoff",
    "Xác minh nguồn tiền tự do riêng trước hạn sớm",
  ),
  card(
    "A different expiry is sold to close the original position",
    "Bán hợp đồng tháng khác để đóng vị thế cũ",
    "Use the matching expiry or record two positions",
    "Dùng cùng kỳ hạn hoặc ghi rõ hai vị thế còn mở",
  ),
  card(
    "A cash-settled USD hedge is expected to deliver invoice currency",
    "Mong hợp đồng chênh lệch tự giao USD để trả hóa đơn",
    "Arrange delivery of USD separately",
    "Thu xếp nhận USD riêng",
  ),
  card(
    "A low margin amount is treated as the maximum trading loss",
    "Coi mức ký quỹ thấp là mức lỗ tối đa",
    "Stress the marked cash P&L and funding independently",
    "Thử lãi lỗ theo giá và nhu cầu tiền một cách riêng biệt",
  ),
];

export function derivativeMechanicsReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "contract-principles", cases: principles },
          { key: "tick-value", cases: ticks },
        ],
        medium: [
          { key: "signed-pnl", cases: positions },
          { key: "physical-forward", cases: forwards },
        ],
        hard: [
          { key: "maintenance-boundary", cases: calls },
          { key: "early-exit", cases: exit },
        ],
        match: meanings,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
