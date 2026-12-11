import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeBinomialId as id } from "./textbook";

const cases = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const fmt = (x: number, n = 4): Text => {
  const value = x.toFixed(n);
  return p(value, value.replace(".", ","));
};
const tag = (label: Text, x: number, n = 4): Text => {
  const [en, vi] = fmt(x, n);
  return p(label[0] + ": " + en, label[1] + ": " + vi);
};

const basics = [
  one(
    p(
      "What does B<0 mean if B is the bank amount today?",
      "B<0 có nghĩa gì nếu B là số tiền hôm nay?",
    ),
    p("Borrow now", "Vay tiền hôm nay"),
    p("Receive an option dividend", "Nhận cổ tức của quyền chọn"),
    p("Deposit cash now", "Gửi tiền hôm nay"),
    p("The stock delta is necessarily negative", "Delta cổ phiếu chắc chắn âm"),
  ),
  one(
    p(
      "What must d<R<u hold for in this market?",
      "Điều kiện d<R<u cần để làm gì trong thị trường này?",
    ),
    p(
      "Exclude stock-bank arbitrage with both states possible and reversible trades",
      "Loại cơ hội chênh lệch giữa cổ phiếu và tiền khi hai nhánh có thể xảy ra, giao dịch được hai chiều",
    ),
    p("Force q to be a historical probability", "Buộc q bằng xác suất lịch sử"),
    p(
      "Allow any positive volatility input without checking dates",
      "Dùng mọi độ biến động dương mà không cần kiểm tra ngày",
    ),
    p(
      "Make every option payoff constant",
      "Làm mọi dòng tiền quyền chọn thành hằng số",
    ),
  ),
  one(
    p(
      "Does changing the claim's strike alone change its pricing weight?",
      "Chỉ đổi giá thực hiện có làm đổi trọng số định giá không?",
    ),
    p(
      "No, the stock and bank determine q",
      "Không, cổ phiếu và tài khoản tiền quyết định q",
    ),
    p(
      "Yes, q rises by the strike increase",
      "Có, q tăng đúng mức tăng giá thực hiện",
    ),
    p("Yes, q must equal the new strike", "Có, q phải bằng giá thực hiện mới"),
    p(
      "Only if the strike is quoted in cash",
      "Chỉ khi giá thực hiện yết bằng tiền",
    ),
  ),
  one(
    p(
      "What determines the value at an eligible American node?",
      "Đại lượng nào xác định giá trị tại nút được thực hiện quyền kiểu Mỹ?",
    ),
    p(
      "The larger of immediate exercise and continuation",
      "Số lớn hơn giữa thực hiện ngay và giá trị chờ",
    ),
    p(
      "The smaller of exercise and continuation",
      "Số nhỏ hơn giữa thực hiện ngay và chờ",
    ),
    p(
      "The probability of the previously realized state",
      "Xác suất của trạng thái đã xảy ra",
    ),
    p(
      "The original terminal payoff at every node",
      "Dòng tiền đáo hạn ban đầu ở mọi nút",
    ),
  ),
  one(
    p(
      "What starts a European backward valuation?",
      "Bắt đầu tính lùi quyền châu Âu từ đâu?",
    ),
    p(
      "Terminal payoff at the final stock nodes",
      "Dòng tiền cuối kỳ ở các nút giá cuối",
    ),
    p(
      "The mean of all intermediate stock prices",
      "Giá trung bình của mọi nút giữa kỳ",
    ),
    p(
      "A discretionary early-exercise premium",
      "Phần bù thực hiện sớm tùy chọn",
    ),
    p(
      "A rate chosen separately for each strike",
      "Một lãi suất chọn riêng theo giá thực hiện",
    ),
  ),
  one(
    p(
      "Why can a tree not automatically merge all equal stock nodes for a barrier payoff?",
      "Vì sao không thể tự gộp mọi nút cùng giá cho quyền có điều kiện chạm ngưỡng?",
    ),
    p(
      "Whether the barrier was previously hit may still differ",
      "Hai đường đi có thể khác việc từng chạm ngưỡng hay chưa",
    ),
    p(
      "Equal stock prices force distinct dates",
      "Giá bằng nhau bắt buộc khác ngày",
    ),
    p(
      "Every recombining model pays a dividend",
      "Mọi cây hội tụ đều trả cổ tức",
    ),
    p(
      "Barrier options do not have payoffs",
      "Quyền có ngưỡng không có dòng tiền",
    ),
  ),
  one(
    p(
      "Which sign of stock holding replicates a negative-delta claim for its writer?",
      "Bên bán tái tạo quyền có delta âm thì vế cổ phiếu mang dấu nào?",
    ),
    p("Negative stock holding", "Lượng cổ phiếu âm"),
    p("Positive stock holding in every case", "Luôn nắm giữ lượng dương"),
    p("Zero regardless of delta", "Luôn bằng không"),
    p("The sign of the paid premium only", "Chỉ theo dấu của phí quyền"),
  ),
  one(
    p(
      "What must remain fixed when testing a finer CRR grid?",
      "Khi thử lưới CRR mịn hơn, cần giữ gì cố định?",
    ),
    p("Maturity and annual model inputs", "Kỳ hạn và thông số năm"),
    p("The old one-step growth and moves", "Các hệ số tăng giảm của bước cũ"),
    p("The number of steps", "Số bước"),
    p("A terminal price at every path", "Giá cuối kỳ trên từng đường đi"),
  ),
  one(
    p(
      "If an American put is exercised now, what is rolled to the previous node?",
      "Nếu quyền bán kiểu Mỹ được thực hiện ngay, dùng giá trị nào để tính lùi?",
    ),
    p("Its immediate exercise value", "Giá trị khi thực hiện ngay"),
    p(
      "Its no-longer-reachable continuation value",
      "Giá trị chờ của quyền đã kết thúc",
    ),
    p(
      "The sum of exercise and continuation",
      "Tổng số nhận ngay và giá trị chờ",
    ),
    p(
      "Zero irrespective of the settlement",
      "Luôn bằng không, bất kể khoản nhận",
    ),
  ),
  one(
    p(
      "What does agreement between replication and weighted valuation establish?",
      "Hai cách tái tạo và định giá theo trọng số trùng nhau chứng tỏ gì?",
    ),
    p(
      "Internal consistency under the stated model",
      "Hai phép tính nhất quán theo mô hình đã nêu",
    ),
    p(
      "That the model forecasts the next stock move",
      "Mô hình dự báo đúng biến động tới",
    ),
    p(
      "That the quoted price is executable at any size",
      "Giao dịch được giá đó với mọi khối lượng",
    ),
    p(
      "That market volatility has no effect",
      "Độ biến động thị trường không có tác động",
    ),
  ),
];

const weights = cases((i) => {
  const r = 104 + i;
  return one(
    p(
      "Stock multipliers are u=1.25 and d=0.85. Gross bank return R=" +
        fmt(r / 100, 2)[0] +
        ". What is the risk-neutral up weight?",
      "Hệ số cổ phiếu u=1,25 và d=0,85. Hệ số tiền R=" +
        fmt(r / 100, 2)[1] +
        ". Trọng số tăng trung lập rủi ro là bao nhiêu?",
    ),
    fmt((r - 85) / 40),
    fmt((r - 80) / 40),
    fmt((r - 85) / 100),
    fmt((r - 85) / 125),
  );
});

const replicate = cases((i) => {
  const s = 100 + 10 * i,
    k = s + 5;
  const high = s * 1.2,
    low = s * 0.8;
  const call = high - k;
  const delta = call / (high - low),
    bank = (-delta * low) / 1.05;
  const d = p("Delta in shares", "Delta theo số cổ phiếu");
  const b = p("Bank today", "Vế tiền hôm nay");
  return both(
    p(
      "One-step call: stock " +
        s +
        " now, tomorrow " +
        Math.round(high) +
        " or " +
        Math.round(low) +
        ", strike " +
        k +
        ", R=1.05. Select delta and the signed bank holding today.",
      "Quyền mua một bước: cổ phiếu " +
        s +
        " hôm nay, kỳ tới " +
        Math.round(high) +
        " hoặc " +
        Math.round(low) +
        ", giá thực hiện " +
        k +
        ", R=1,05. Chọn delta và vế tiền có dấu hôm nay.",
    ),
    tag(d, delta),
    tag(b, bank),
    tag(d, -delta),
    tag(b, bank * 1.05),
  );
});

const roll = cases((i) => {
  const up = 144 + 14.4 * i,
    mid = 96 + 9.6 * i,
    down = 64 + 6.4 * i,
    k = 101 + 10 * i;
  const highNode = (3 * Math.max(k - mid, 0)) / 8 / 1.05;
  const lowNode =
    (5 * Math.max(k - mid, 0) + 3 * Math.max(k - down, 0)) / 8 / 1.05;
  const upper = p("Date-1 up node", "Nút tăng ngày 1");
  const lower = p("Date-1 down node", "Nút giảm ngày 1");
  return both(
    p(
      "Two-step European put: terminal stock " +
        fmt(up, 1)[0] +
        ", " +
        fmt(mid, 1)[0] +
        ", " +
        fmt(down, 1)[0] +
        "; K=" +
        k +
        ", up weight 0.625 in each branch and R=1.05. Select both date-1 continuation values.",
      "Quyền bán châu Âu hai bước: giá cuối " +
        fmt(up, 1)[1] +
        ", " +
        fmt(mid, 1)[1] +
        ", " +
        fmt(down, 1)[1] +
        "; K=" +
        k +
        ", trọng số tăng mỗi nhánh 0,625 và R=1,05. Chọn hai giá trị chờ ngày 1.",
    ),
    tag(upper, highNode),
    tag(lower, lowNode),
    tag(upper, highNode * 1.05),
    tag(lower, lowNode * 1.05),
  );
});

const exercise = cases((i) => {
  const k = 100 + i;
  const next = (x: number) => Math.max(k - x, 0);
  const discount = (a: number, b: number) => (0.625 * a + 0.375 * b) / 1.05;
  const upperNode = discount(next(144), next(96)),
    lowerNode = discount(next(96), next(64));
  const amerUp = Math.max(next(120), upperNode),
    amerDown = Math.max(next(80), lowerNode);
  const amer = Math.max(next(100), discount(amerUp, amerDown));
  const euro = discount(upperNode, lowerNode);
  const value = p("American value today", "Giá trị kiểu Mỹ hôm nay");
  const down = p(
    "Date-1 American down node",
    "Giá trị kiểu Mỹ tại nút giảm ngày 1",
  );
  return both(
    p(
      "American put on a two-step tree: S=100, u=1.20, d=0.80, R=1.05, K=" +
        k +
        ". Exercise is possible at every date. Select the American root price and the American value at the date-1 down node.",
      "Quyền bán kiểu Mỹ trên cây hai bước: S=100, u=1,20, d=0,80, R=1,05, K=" +
        k +
        ". Được thực hiện ở mọi ngày của cây. Chọn giá trị kiểu Mỹ ở gốc và ở nút giảm ngày 1.",
    ),
    tag(value, amer),
    tag(down, amerDown),
    tag(value, euro),
    tag(down, lowerNode),
  );
});

const validation = cases((i) => {
  const s = 90 + 5 * i,
    high = s + 20 + i,
    low = s - 15 - i,
    r = 130 + i,
    returned = (s * r) / 100;
  const up = p("Up net at expiry", "Ròng cuối kỳ nhánh tăng");
  const down = p("Down net at expiry", "Ròng cuối kỳ nhánh giảm");
  return both(
    p(
      "Invalid one-step tree: S=" +
        s +
        ", next prices " +
        high +
        " and " +
        low +
        ", R=" +
        fmt(r / 100, 2)[0] +
        ". You may short one share and deposit the proceeds today. Select signed cash left after repurchasing the share in each state.",
      "Cây một bước không hợp lệ: S=" +
        s +
        ", giá kỳ tới " +
        high +
        " và " +
        low +
        ", R=" +
        fmt(r / 100, 2)[1] +
        ". Có thể bán khống một cổ phiếu rồi gửi tiền thu hôm nay. Chọn số tiền ròng sau khi mua lại cổ phiếu ở mỗi trạng thái.",
    ),
    tag(up, returned - high),
    tag(down, returned - low),
    tag(up, high - returned),
    tag(down, low - returned),
  );
});

const match: Pair[] = [
  [
    p("Stock delta", "Delta cổ phiếu"),
    p(
      "Difference of child claim values divided by difference of child stock prices",
      "Chênh giá trị hai nút quyền chia chênh giá cổ phiếu ở hai nút",
    ),
  ],
  [
    p("Signed bank holding today", "Vế tiền có dấu hôm nay"),
    p(
      "Amount that grows to the residual next-period cash flow",
      "Số tiền tăng thành phần dòng tiền còn thiếu ở kỳ tới",
    ),
  ],
  [
    p("Risk-neutral up weight", "Trọng số tăng trung lập rủi ro"),
    p(
      "Chosen so discounted weighted stock price matches spot",
      "Chọn để giá cổ phiếu có trọng số sau chiết khấu bằng giá hiện tại",
    ),
  ],
  [
    p(
      "Middle European node at expiry",
      "Nút giữa của quyền châu Âu lúc hết hạn",
    ),
    p(
      "Reached by either ordering of one up and one down move",
      "Tới được bằng tăng rồi giảm hoặc giảm rồi tăng",
    ),
  ],
  [
    p("Eligible American node", "Nút được thực hiện quyền kiểu Mỹ"),
    p(
      "Compare immediate exercise with continuation",
      "So khoản thực hiện ngay với giá trị chờ",
    ),
  ],
  [
    p("A finer numerical grid", "Lưới tính mịn hơn"),
    p(
      "Keep annual inputs and maturity while increasing step count",
      "Giữ thông số năm và kỳ hạn, tăng số bước",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "Observed up frequency is used as q",
      "Dùng tần suất tăng quan sát được làm q",
    ),
    p(
      "Recover the weight from the modeled bank growth and stock multipliers",
      "Suy lại trọng số từ hệ số tiền và hệ số giá cổ phiếu",
    ),
  ],
  [
    p(
      "q is negative and silently set to zero",
      "q âm rồi bị âm thầm đổi thành không",
    ),
    p(
      "Check whether R is strictly inside the two stock multipliers",
      "Kiểm tra R có nằm hẳn giữa hai hệ số giá không",
    ),
  ],
  [
    p(
      "A single date-0 stock holding is copied into every hedge node",
      "Chép lượng cổ phiếu ngày 0 vào mọi nút phòng hộ",
    ),
    p(
      "Solve the hedge again at the node actually reached",
      "Tính lại danh mục ở nút thực sự đến",
    ),
  ],
  [
    p(
      "American value uses European children after exercise is optimal at a deeper node",
      "Tính giá kiểu Mỹ bằng các nút châu Âu dù ở lớp sâu hơn nên thực hiện sớm",
    ),
    p(
      "Use child American node values after the exercise test",
      "Dùng giá trị nút kiểu Mỹ sau khi đã so thực hiện và chờ",
    ),
  ],
  [
    p(
      "The annual continuous rate is used directly as a quarterly growth factor",
      "Dùng thẳng lãi suất năm ghép liên tục làm hệ số tăng quý",
    ),
    p(
      "Convert to a gross return over the actual step",
      "Quy đổi thành hệ số tăng đúng thời gian mỗi bước",
    ),
  ],
  [
    p(
      "A barrier tree merges paths that have different hit histories",
      "Cây quyền có ngưỡng gộp các đường đi khác nhau về lần chạm ngưỡng",
    ),
    p(
      "Retain the barrier state as well as the stock price",
      "Giữ trạng thái đã chạm ngưỡng cùng với giá cổ phiếu",
    ),
  ],
];

export function derivativeBinomialReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "binomial-foundations", cases: basics },
          { key: "stock-growth-weight", cases: weights },
        ],
        medium: [
          { key: "one-period-hedge", cases: replicate },
          { key: "european-node-rollback", cases: roll },
        ],
        hard: [
          { key: "american-early-exercise", cases: exercise },
          { key: "invalid-tree-cash", cases: validation },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
