import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeOptionsId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const n = (x: number): Text => p(x.toFixed(2), x.toFixed(2).replace(".", ","));
const tagged = (name: Text, value: number): Text => {
  const [en, vi] = n(value);
  return p(name[0] + ": " + en, name[1] + ": " + vi);
};

const ideas = [
  one(
    p(
      "Who can choose whether to exercise?",
      "Ai được chọn có thực hiện quyền không?",
    ),
    p(
      "The option holder, within the contract's terms",
      "Người giữ quyền, theo điều khoản hợp đồng",
    ),
    p(
      "The writer once the premium is collected",
      "Bên bán quyền sau khi thu phí",
    ),
    p(
      "The issuer of the underlying shares",
      "Doanh nghiệp phát hành cổ phiếu cơ sở",
    ),
    p(
      "Only the clearing house sets that choice",
      "Chỉ trung tâm bù trừ quyết định",
    ),
  ),
  one(
    p(
      "What can a short put require if assigned and physically settled?",
      "Khi bị phân bổ nghĩa vụ ở vị thế bán quyền bán giao tài sản, bên bán phải làm gì?",
    ),
    p("Buy the asset at the strike", "Mua tài sản ở giá thực hiện"),
    p("Sell the asset at the strike", "Bán tài sản ở giá thực hiện"),
    p("Pay the original premium again", "Trả lại phí lần nữa"),
    p("Refuse to perform", "Từ chối thực hiện"),
  ),
  one(
    p(
      "Does in-the-money necessarily mean the buyer earned a profit?",
      "Có lợi khi thực hiện quyền có nhất thiết là người mua đã lãi không?",
    ),
    p(
      "No: gross payoff may be lower than the paid premium",
      "Không: khoản nhận có thể thấp hơn phí đã trả",
    ),
    p("Yes, by the definition of strike", "Có, theo định nghĩa giá thực hiện"),
    p(
      "Yes, if the option was written at a gain",
      "Có nếu người bán quyền thu phí",
    ),
    p(
      "Only if the price equals the strike",
      "Chỉ khi giá tài sản bằng giá thực hiện",
    ),
  ),
  one(
    p(
      "What does European exercise generally specify?",
      "Quyền chọn kiểu châu Âu thường quy định thực hiện khi nào?",
    ),
    p(
      "On its specified expiry exercise date",
      "Vào ngày thực hiện khi hết hạn đã quy định",
    ),
    p("Any eligible day before expiry", "Bất kỳ ngày hợp lệ nào trước hạn"),
    p(
      "Only where the share trades in the EU",
      "Chỉ khi cổ phiếu giao dịch tại EU",
    ),
    p("Only when the writer wants to close", "Chỉ khi bên bán muốn đóng"),
  ),
  one(
    p(
      "Can the textbook European parity equality generally be imposed on American options?",
      "Có thể mặc định dùng đẳng thức ngang giá châu Âu cho quyền kiểu Mỹ không?",
    ),
    p(
      "No; early exercise can change timings and cash flows",
      "Không; thực hiện sớm có thể đổi thời điểm và dòng tiền",
    ),
    p("Yes if both premiums are positive", "Có nếu hai phí đều dương"),
    p("Yes whenever the stock trades", "Có nếu cổ phiếu giao dịch"),
    p("Yes whenever the lot size is the same", "Có nếu cỡ hợp đồng bằng nhau"),
  ),
  one(
    p(
      "What does a non-dividend-paying European call's upper bound equal under the lesson assumptions?",
      "Theo giả định trong bài, giá quyền mua châu Âu với cổ phiếu không cổ tức không vượt mức nào?",
    ),
    p("Spot price per share", "Giá giao ngay mỗi cổ phiếu"),
    p("The strike in every case", "Luôn là giá thực hiện"),
    p("The previously paid premium", "Phí đã trả lúc mở"),
    p("The put strike times two", "Hai lần giá thực hiện của quyền bán"),
  ),
  one(
    p(
      "If the stock pays a known dividend before expiry, what replaces S in matched European parity?",
      "Nếu cổ phiếu có cổ tức biết trước trước hạn, thay S bằng gì trong ngang giá cặp quyền châu Âu?",
    ),
    p(
      "Spot less present value of the dividend",
      "Giá giao ngay trừ hiện giá cổ tức",
    ),
    p("Spot plus twice the dividend", "Giá giao ngay cộng hai lần cổ tức"),
    p(
      "The option writer's account equity",
      "Vốn trong tài khoản bên bán quyền",
    ),
    p("The future strike without discounting", "Giá thực hiện chưa chiết khấu"),
  ),
  one(
    p(
      "Which position supplies the floor of a normal protective put?",
      "Vị thế nào tạo sàn khi dùng quyền chọn bảo vệ cổ phiếu?",
    ),
    p("The purchased put", "Quyền bán mua vào"),
    p("The written call", "Quyền mua bán ra"),
    p("The initial stock premium", "Phí ban đầu của cổ phiếu"),
    p("The stock's bid–ask spread", "Chênh mua bán của cổ phiếu"),
  ),
  one(
    p(
      "Why can selling a held option be better than immediate exercise?",
      "Vì sao bán lại quyền đang giữ có thể tốt hơn thực hiện ngay?",
    ),
    p(
      "An executable bid can exceed the value obtained by exercise",
      "Giá bán được có thể cao hơn giá trị nhận khi thực hiện",
    ),
    p(
      "Exercise never generates any cash or asset",
      "Thực hiện không bao giờ mang lại tiền hay tài sản",
    ),
    p(
      "Only because the expiry changes automatically",
      "Chỉ vì ngày hết hạn tự đổi",
    ),
    p(
      "Because the original premium is always refunded",
      "Vì phí ban đầu luôn được hoàn",
    ),
  ),
  one(
    p(
      "What does a conventional covered call not provide?",
      "Bán quyền mua có cổ phiếu bảo đảm không cho điều gì?",
    ),
    p(
      "A true floor against a drop in the share price",
      "Một mức sàn thật sự khi giá cổ phiếu giảm",
    ),
    p("A premium collected on entry", "Khoản phí thu lúc mở"),
    p(
      "A share available for delivery if fully matched",
      "Cổ phiếu có sẵn để giao nếu đúng lượng",
    ),
    p("A cap on terminal upside", "Giới hạn phần tăng cuối kỳ"),
  ),
];

const contractProfit = series((i) => {
  const k = 85 + 3 * i,
    move = i % 2 === 0 ? 3 + i : -(2 + i),
    c = 5 + i / 2,
    count = 2 + (i % 3),
    units = 20 + 5 * i;
  return one(
    p(
      "A long call has K=" +
        k +
        ", expiry share price " +
        (k + move) +
        ", per-share premium " +
        n(c)[0] +
        ". You own " +
        count +
        " contracts of " +
        units +
        " shares each. Ignoring fees and financing, find total profit in the same currency units.",
      "Vị thế mua quyền chọn mua có K=" +
        k +
        ", giá lúc hết hạn " +
        (k + move) +
        ", phí mỗi cổ phiếu " +
        n(c)[1] +
        ". Bạn giữ " +
        count +
        " hợp đồng, mỗi hợp đồng " +
        units +
        " cổ phiếu. Bỏ qua phí giao dịch và lãi vốn. Tổng lãi lỗ là bao nhiêu đơn vị tiền?",
    ),
    n((Math.max(0, move) - c) * count * units),
    n(Math.max(0, move) * count * units),
    n(Math.max(0, move) * count * units - c),
    n((Math.max(0, move) - 2 * c) * count * units),
  );
});

const bounds = series((i) => {
  const s = 84 + 4 * i,
    k = 98 + 2 * i;
  const c = p("Call lower bound", "Cận dưới giá quyền mua");
  const u = p("Put upper bound", "Cận trên giá quyền bán");
  return both(
    p(
      "Non-dividend stock spot S=" +
        s +
        ", matched European strike K=" +
        k +
        ", D=0.96. In the frictionless model, select the call lower bound and put upper bound.",
      "Cổ phiếu không cổ tức có giá S=" +
        s +
        ", quyền kiểu châu Âu cùng K=" +
        k +
        ", D=0,96. Theo mô hình không ma sát, chọn cận dưới quyền mua và cận trên quyền bán.",
    ),
    tagged(c, Math.max(0, s - k * 0.96)),
    tagged(u, k * 0.96),
    tagged(c, Math.max(0, s - k * 0.96) + 3),
    tagged(u, k),
  );
});

const protections = series((i) => {
  const entry = 97 + i,
    k = 92 + i,
    c = 5 + i / 2;
  const st = i % 2 === 0 ? k - 8 - i : k + 8 + i;
  const val = p("Terminal portfolio value", "Giá trị danh mục cuối kỳ");
  const pnl = p("Nominal profit", "Lãi lỗ danh nghĩa");
  const y = Math.max(st, k);
  return both(
    p(
      "Buy one share at " +
        entry +
        " and a put with K=" +
        k +
        " for " +
        n(c)[0] +
        ". Expiry share price " +
        st +
        ". Ignore financing and fees. Select the protective put portfolio terminal value and nominal profit.",
      "Mua một cổ phiếu giá " +
        entry +
        " và một quyền bán K=" +
        k +
        " với phí " +
        n(c)[1] +
        ". Cuối kỳ cổ phiếu có giá " +
        st +
        ". Không tính lãi vốn hay phí giao dịch. Chọn giá trị cuối kỳ và lãi lỗ danh nghĩa của cả danh mục.",
    ),
    tagged(val, y),
    tagged(pnl, y - entry - c),
    tagged(val, Math.min(st, k)),
    tagged(pnl, y - entry + c),
  );
});

const carryParity = series((i) => {
  const s = 95 + 3 * i,
    k = 92 + 3 * i,
    c = 13 + i;
  const d = 96,
    income = 1 + i / 2;
  const diff = s - income - (k * d) / 100;
  const fairPut = c - diff;
  const spread = p("Call minus put", "Giá quyền mua trừ giá quyền bán");
  const put = p("Parity put value", "Giá quyền bán theo ngang giá");
  return both(
    p(
      "European matched options under the frictionless model: S=" +
        s +
        ", K=" +
        k +
        ", D=0.96, known dividends with PV " +
        n(income)[0] +
        ", and C=" +
        c +
        ". Select C−P and the parity-implied put price.",
      "Cặp quyền châu Âu khớp điều khoản trong mô hình không ma sát: S=" +
        s +
        ", K=" +
        k +
        ", D=0,96, cổ tức đã biết có hiện giá " +
        n(income)[1] +
        ", C=" +
        c +
        ". Chọn C−P và giá quyền bán suy ra từ ngang giá.",
    ),
    tagged(spread, diff),
    tagged(put, fairPut),
    tagged(spread, s - (k * d) / 100),
    tagged(put, c - (s + income - (k * d) / 100)),
  );
});

const quote = series((i) => {
  const sb = 9850 + 300 * i,
    sa = sb + 42,
    pb = 380 + 3 * i,
    pa = pb + 27,
    bond = 9600 + 300 * i;
  const cb = sa + pa - bond + (i % 2 ? 33 : -13),
    ca = cb + 54;
  const [en, vi] = [[sb, sa], [pb, pa], [cb, ca], [bond]].reduce(
    ([a, b], values) => {
      const formatted = values.map((v) => n(v / 100));
      return [
        [...a, formatted.map((x) => x[0]).join("/")],
        [...b, formatted.map((x) => x[1]).join("/")],
      ];
    },
    [[], []] as [string[], string[]],
  );
  const first = p(
    "Buy stock/put, sell call/borrow",
    "Mua cổ phiếu/quyền bán, bán quyền mua/vay",
  );
  const second = p(
    "Sell stock/put, buy call/bond",
    "Bán cổ phiếu/quyền bán, mua quyền mua/trái phiếu",
  );
  return both(
    p(
      "Matched European options, no dividends and no extra costs. Bid/ask: stock " +
        en[0] +
        ", put " +
        en[1] +
        ", call " +
        en[2] +
        ". Borrow or invest " +
        en[3] +
        " today against exactly the strike at expiry. Select signed initial cash for each direction.",
      "Cặp quyền châu Âu khớp nhau, không cổ tức hay phí khác. Giá bạn bán/mua: cổ phiếu " +
        vi[0] +
        ", quyền bán " +
        vi[1] +
        ", quyền mua " +
        vi[2] +
        ". Vay hoặc gửi " +
        vi[3] +
        " hôm nay, khi hết hạn trả hoặc nhận đúng giá thực hiện. Chọn tiền ròng có dấu hôm nay cho hai chiều giao dịch.",
    ),
    tagged(first, (cb + bond - sa - pa) / 100),
    tagged(second, (sb + pb - ca - bond) / 100),
    tagged(first, (ca + bond - sa - pa) / 100),
    tagged(second, (sa + pa - cb - bond) / 100),
  );
});

const match: Pair[] = [
  [
    p("Exercise price", "Giá thực hiện"),
    p(
      "Price named in the contract for exchanging an underlying unit",
      "Giá ghi trong hợp đồng để đổi một đơn vị tài sản",
    ),
  ],
  [
    p("Option premium", "Phí quyền chọn"),
    p(
      "Price of the right, separate from the strike",
      "Giá của quyền, tách khỏi giá thực hiện",
    ),
  ],
  [
    p("Contract multiplier", "Số đơn vị mỗi hợp đồng"),
    p(
      "Scales the per-unit premium and settlement amounts",
      "Dùng nhân phí và tiền thanh toán mỗi đơn vị",
    ),
  ],
  [
    p("Assignment to a writer", "Phân bổ nghĩa vụ cho bên bán quyền"),
    p(
      "Triggers performance on the written option under its terms",
      "Phát sinh yêu cầu thực hiện nghĩa vụ đã bán",
    ),
  ],
  [
    p("Covered call", "Bán quyền mua có cổ phiếu bảo đảm"),
    p(
      "Uses owned stock for delivery and limits gains at expiry",
      "Dùng cổ phiếu đang giữ để giao và giới hạn phần lời cuối kỳ",
    ),
  ],
  [
    p("Protective put", "Mua quyền bán bảo vệ"),
    p(
      "Places a floor on the combined stock-and-option terminal value",
      "Đặt sàn cho giá trị gộp cổ phiếu và quyền chọn cuối kỳ",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "An analyst calls a call profitable because it is in the money",
      "Báo quyền mua có lãi vì thực hiện được với giá có lợi",
    ),
    p(
      "Subtract the original premium when measuring overall profit",
      "Trừ phí quyền khi tính lãi lỗ toàn vị thế",
    ),
  ],
  [
    p(
      "An expiry payoff for a written put is reported as positive",
      "Ghi dòng tiền cuối kỳ của bên bán quyền bán là dương",
    ),
    p(
      "Apply the opposite sign to the corresponding long payoff",
      "Đảo dấu so với dòng tiền bên mua quyền tương ứng",
    ),
  ],
  [
    p(
      "Parity compares a June call with a July put",
      "Dùng quyền mua tháng 6 và quyền bán tháng 7 để so ngang giá",
    ),
    p(
      "Match the dates, strikes, underlying, exercise style and settlement terms",
      "Khớp ngày, giá thực hiện, tài sản cơ sở, kiểu thực hiện và thanh toán",
    ),
  ],
  [
    p(
      "A dealer's midpoint gap is reported as executable cash",
      "Chênh giá giữa được báo là khoản thu thực",
    ),
    p(
      "Buy at asks and sell at bids; verify funding and fees",
      "Mua bằng giá bán, bán bằng giá mua của bên báo giá; kiểm tra vốn và phí",
    ),
  ],
  [
    p(
      "A known dividend is omitted from European parity",
      "Bỏ sót cổ tức đã biết khi tính ngang giá châu Âu",
    ),
    p(
      "Subtract the dividend present value from spot in the model",
      "Trừ hiện giá cổ tức khỏi giá giao ngay",
    ),
  ],
  [
    p(
      "A short call premium is assumed to fully insure the owned share",
      "Coi phí bán quyền mua là đủ bảo hiểm cổ phiếu đang giữ",
    ),
    p(
      "Check loss at low expiry prices and compare with a real floor",
      "Tính lỗ khi hết hạn ở giá thấp rồi so với phương án có sàn",
    ),
  ],
];

export function derivativeOptionsReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "option-principles", cases: ideas },
          { key: "contract-profit", cases: contractProfit },
        ],
        medium: [
          { key: "european-bounds", cases: bounds },
          { key: "protective-position", cases: protections },
        ],
        hard: [
          { key: "dividend-parity", cases: carryParity },
          { key: "quote-ledger", cases: quote },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
