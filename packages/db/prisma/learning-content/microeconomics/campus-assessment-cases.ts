import type { LocalText } from "./types";
import type { CampusSection } from "./campus-cases";

const p = (en: string, vi: string): LocalText => [en, vi];
const n = (value: number, lang: 0 | 1) =>
  value.toLocaleString(lang ? "vi-VN" : "en-US", {
    maximumFractionDigits: 2,
    useGrouping: false,
  });
const make = (render: (lang: 0 | 1) => string): LocalText => [
  render(0),
  render(1),
];

export type AppliedCase = {
  inputs: LocalText;
  ask: LocalText;
  unit: LocalText;
  value: number;
  distractors: readonly [number, number];
  reasonAsk: LocalText;
  reason: LocalText;
  trap: LocalText;
};
type Model = (i: number) => AppliedCase;
const money = p("thousand VND", "nghìn đồng");
const meal = p("meals", "suất");

const opportunity: Model = (i) => {
  const pay = 95 + 3 * i,
    commute = 14 + (i % 7),
    tutor = pay - commute - 8;
  return {
    inputs: p(
      `Mai has one two-hour block and can take a stall shift for ${pay} with a ${commute} travel cost, tutor for ${tutor} with no extra cost, or attend a workshop. Money is in thousand VND; she cannot combine the options.`,
      `Mai có hai giờ rảnh. Cô có thể làm ca ở quầy, được trả ${pay} và tốn ${commute} tiền đi lại; dạy kèm, được ${tutor} và không tốn thêm chi phí; hoặc đi học một buổi. Mọi khoản tiền tính bằng nghìn đồng. Ba việc trùng giờ.`,
    ),
    ask: p(
      "What net earnings does Mai give up by attending the workshop?",
      "Nếu đi học, Mai bỏ qua khoản thu nhập ròng bao nhiêu?",
    ),
    unit: money,
    value: pay - commute,
    distractors: [pay, pay - commute + tutor],
    reasonAsk: p(
      "Which comparison gives that opportunity cost?",
      "Phải so sánh thế nào để tìm chi phí cơ hội đó?",
    ),
    reason: p(
      "Use the highest net earnings from one feasible alternative.",
      "Lấy thu nhập ròng cao nhất trong các phương án còn lại có thể thực hiện.",
    ),
    trap: p(
      "Add the earnings from both alternatives, even though the time overlaps.",
      "Cộng thu nhập của cả hai việc dù chúng trùng giờ.",
    ),
  };
};

const frontier: Model = (i) => {
  const rice = 8 + i,
    soup = 36 + 2 * i,
    cut = 4 + (i % 5);
  return {
    inputs: p(
      `The kitchen's production frontier includes two points. At ${rice} rice boxes it can serve ${soup} bowls of soup; at ${rice + 2} boxes it can serve ${soup - cut} bowls. The shift length and inputs are unchanged.`,
      `Đường giới hạn sản xuất của bếp có hai điểm. Khi làm ${rice} hộp cơm, bếp nấu được ${soup} tô canh. Nếu tăng lên ${rice + 2} hộp, bếp chỉ nấu được ${soup - cut} tô. Nguồn lực và độ dài ca không đổi.`,
    ),
    ask: p(
      "How many bowls of soup does the kitchen give up per extra rice box, on average?",
      "Bình quân mỗi hộp cơm làm thêm phải bớt bao nhiêu tô canh?",
    ),
    unit: p("bowls per extra box", "tô canh mỗi hộp cơm tăng thêm"),
    value: cut / 2,
    distractors: [cut, soup - cut],
    reasonAsk: p(
      "How should this average trade-off be interpreted?",
      "Nên hiểu tỷ lệ đánh đổi bình quân này thế nào?",
    ),
    reason: p(
      "It compares two feasible frontier points; it does not establish the cost of every further box.",
      "Đây là mức đánh đổi giữa hai điểm trên đường giới hạn; không cho biết mọi hộp cơm làm thêm sau đó đều có cùng chi phí.",
    ),
    trap: p(
      "It must be the same for any pair of points because inputs did not change.",
      "Hai điểm bất kỳ cũng phải có mức đánh đổi này vì nguồn lực không đổi.",
    ),
  };
};

const ceiling: Model = (i) => {
  const eq = 27 + i,
    cut = 2 + (i % 5),
    d = 3 * eq + 25;
  return {
    inputs: p(
      `For one lunch period, demand is Qd = ${d} − 2P and supply is Qs = P + 25. P is thousand VND per meal and quantities are meals. The campus caps the price at ${eq - cut} thousand VND. Assume no rationing by resale or changes to either curve.`,
      `Trong một buổi trưa, lượng cầu Qd = ${d} − 2P và lượng cung Qs = P + 25. P tính bằng nghìn đồng mỗi suất; lượng tính bằng số suất. Trường áp giá trần ${eq - cut} nghìn đồng. Giả sử không có mua đi bán lại và hai đường không dịch chuyển.`,
    ),
    ask: p(
      "How many meals are demanded but not supplied at the cap?",
      "Ở mức giá trần, lượng cầu vượt lượng cung bao nhiêu suất?",
    ),
    unit: meal,
    value: 3 * cut,
    distractors: [2 * cut, eq - cut + 25],
    reasonAsk: p(
      "What does this result imply about meals sold?",
      "Kết quả này cho biết gì về số suất thực sự bán được?",
    ),
    reason: p(
      "The seller's quantity at the cap is an upper bound on trades; the buyer's quantity is not sales.",
      "Lượng cung ở giá trần là số suất tối đa có thể bán; không lấy lượng cầu làm số suất bán được.",
    ),
    trap: p(
      "Count the quantity demanded at the cap as sales because all buyers see the lower price.",
      "Lấy lượng cầu ở giá trần làm số suất bán vì người mua đều thấy giá đã giảm.",
    ),
  };
};

const elasticity: Model = (i) => {
  const oldP = 20 + i,
    newP = oldP * 2,
    oldQ = 90 - i,
    newQ = (oldQ * 2) / 3;
  const q = Math.round(newQ);
  const value = Math.abs(
    (q - oldQ) / ((q + oldQ) / 2) / ((newP - oldP) / ((newP + oldP) / 2)),
  );
  return {
    inputs: p(
      `Holding other demand conditions fixed, the stall sells ${oldQ} meals at ${oldP} thousand VND and ${q} meals at ${newP} thousand VND per meal. To find midpoint elasticity, divide each change by the average of its two levels, then divide the quantity percentage change by the price percentage change.`,
      `Giữ nguyên các yếu tố khác ảnh hưởng đến cầu. Quầy bán ${oldQ} suất ở giá ${oldP} nghìn và ${q} suất ở giá ${newP} nghìn đồng mỗi suất. Theo phương pháp trung điểm, chia mỗi mức thay đổi cho trung bình của hai mức tương ứng, rồi lấy phần trăm thay đổi lượng chia phần trăm thay đổi giá.`,
    ),
    ask: p(
      "What is the magnitude of midpoint price elasticity, rounded to two decimals?",
      "Độ lớn của độ co giãn theo giá tính bằng phương pháp trung điểm là bao nhiêu? Làm tròn đến hai chữ số thập phân.",
    ),
    unit: p("unitless", "không có đơn vị"),
    value,
    distractors: [value + 0.25, 1 / value],
    reasonAsk: p(
      "How did total revenue change between these two observations?",
      "Doanh thu thay đổi thế nào giữa hai mức giá này?",
    ),
    reason: p(
      "It rose: price doubled, while quantity remained above half of its initial level.",
      "Doanh thu tăng: giá gấp đôi, còn lượng bán vẫn trên một nửa mức ban đầu.",
    ),
    trap: p(
      "It fell because any decrease in sales volume reduces total revenue.",
      "Doanh thu giảm, vì hễ bán ít suất hơn thì doanh thu giảm.",
    ),
  };
};

const budget: Model = (i) => {
  const px = 16 + i,
    py = 8 + (i % 5),
    m = px * 3 + py * 5,
    y = 5 + (i % 2);
  return {
    inputs: p(
      `Lunch boxes cost ${px} thousand VND each, drinks cost ${py}, and Lan has ${m} thousand VND. She buys ${y} drinks first. Boxes and drinks must be whole units; no credit is available.`,
      `Hộp cơm giá ${px} nghìn đồng, ly nước giá ${py} nghìn. Lan có ${m} nghìn và mua trước ${y} ly. Chỉ mua nguyên hộp, nguyên ly và không được mua chịu.`,
    ),
    ask: p(
      "How many boxes can Lan still buy at most?",
      "Lan còn mua được tối đa bao nhiêu hộp cơm?",
    ),
    unit: p("boxes", "hộp cơm"),
    value: Math.floor((m - py * y) / px),
    distractors: [1, Math.floor(m / px) + 1],
    reasonAsk: p(
      "How do you find the largest feasible integer number of boxes?",
      "Làm sao tìm được số hộp nguyên lớn nhất mà Lan đủ tiền mua?",
    ),
    reason: p(
      "Subtract the cost of the drinks first, then divide by the box price and round down.",
      "Trừ tiền nước trước, chia số còn lại cho giá cơm rồi làm tròn xuống.",
    ),
    trap: p(
      "Round to the nearest integer even if that bundle costs more than the budget.",
      "Làm tròn đến số nguyên gần nhất dù tổng tiền có thể vượt ngân sách.",
    ),
  };
};

const corner: Model = (i) => {
  const px = 10 + i,
    py = 5,
    m = 10 * px,
    ux = px * 2,
    uy = i % 2 ? 5 : 15;
  const useX = ux / px > uy / py;
  return {
    inputs: p(
      `Lan has ${m} thousand VND. A meal X costs ${px} and a snack Y costs 5 thousand VND. In this exercise fractional units are allowed and her score is U = ${ux}X + ${uy}Y.`,
      `Lan có ${m} nghìn đồng. Một suất ăn X giá ${px} nghìn và một phần ăn nhẹ Y giá 5 nghìn. Bài này cho phép mua lẻ; Lan xếp hạng giỏ theo điểm U = ${ux}X + ${uy}Y.`,
    ),
    ask: p(
      "At the best affordable bundle, how many units of Y does she buy?",
      "Trong giỏ tốt nhất có thể mua, Lan chọn mấy phần Y?",
    ),
    unit: p("snacks", "phần ăn nhẹ"),
    value: useX ? 0 : m / py,
    distractors: [useX ? m / py : 0, m / (2 * py)],
    reasonAsk: p(
      "How should she compare the two goods in this linear utility model?",
      "Với hàm thỏa dụng tuyến tính này, Lan nên so sánh hai món thế nào?",
    ),
    reason: p(
      "Compare the extra utility for each thousand VND spent on the two goods.",
      "So điểm thỏa dụng tăng thêm trên mỗi nghìn đồng chi cho từng món.",
    ),
    trap: p(
      "Compare the utility coefficients without considering prices.",
      "Chỉ so hai hệ số thỏa dụng, không xét giá.",
    ),
  };
};

const output: Model = (i) => {
  const q2 = 44 + 3 * i,
    mp = 13 + (i % 6),
    q3 = q2 + mp;
  return {
    inputs: p(
      `With an unchanged oven and recipe, two workers make ${q2} meals per hour and three make ${q3}. The length of the shift does not change.`,
      `Với cùng chiếc lò và công thức, hai người làm được ${q2} suất mỗi giờ, ba người làm được ${q3} suất. Độ dài ca không đổi.`,
    ),
    ask: p(
      "What is the marginal product of the third worker?",
      "Thêm người thứ ba làm sản lượng tăng bao nhiêu suất mỗi giờ?",
    ),
    unit: p("extra meals per hour", "suất tăng thêm mỗi giờ"),
    value: mp,
    distractors: [q3 / 3, q2],
    reasonAsk: p(
      "Which comparison isolates the marginal product?",
      "Phép so sánh nào tách được phần sản lượng do thêm người thứ ba?",
    ),
    reason: p(
      "Hold other inputs fixed and subtract output with two workers from output with three.",
      "Giữ các đầu vào khác không đổi, lấy sản lượng khi có ba người trừ sản lượng khi có hai người.",
    ),
    trap: p(
      "Divide output by three; average product equals marginal product.",
      "Chia sản lượng cho ba vì năng suất bình quân bằng sản phẩm cận biên.",
    ),
  };
};

const inputs: Model = (i) => {
  const wage = 45 + i,
    small = 30 + i,
    difference = 10 + (i % 7),
    large = small + wage - difference;
  return {
    inputs: p(
      `Two plans serve 90 meals per hour at the same quality. Plan S uses four workers and a small oven; L uses three workers and a large oven. Labor costs ${wage} thousand VND per worker-hour; the ovens rent for ${small} (small) and ${large} (large) thousand VND per hour.`,
      `Hai cách cùng làm 90 suất mỗi giờ, chất lượng như nhau. Phương án S dùng bốn người và lò nhỏ; L dùng ba người và lò lớn. Công lao động là ${wage} nghìn đồng mỗi người mỗi giờ. Lò nhỏ thuê ${small} nghìn đồng/giờ, lò lớn thuê ${large} nghìn đồng/giờ.`,
    ),
    ask: p(
      "How much does the lower-cost plan save per hour?",
      "Phương án rẻ hơn tiết kiệm bao nhiêu mỗi giờ?",
    ),
    unit: p("thousand VND per hour", "nghìn đồng mỗi giờ"),
    value: difference,
    distractors: [wage, large - small],
    reasonAsk: p(
      "What can you conclude from comparing these two input mixes?",
      "Có thể kết luận gì khi so hai cách phối hợp đầu vào?",
    ),
    reason: p(
      "Compare cost at a fixed output and quality; this is not a test of returns to scale.",
      "So chi phí khi sản lượng và chất lượng như nhau; đây không phải phép kiểm tra hiệu suất theo quy mô.",
    ),
    trap: p(
      "Increasing returns to scale follows whenever a larger machine is less costly overall.",
      "Hễ dùng máy lớn mà tổng chi phí thấp hơn thì có hiệu suất tăng theo quy mô.",
    ),
  };
};

const extraOrder: Model = (i) => {
  const rent = 180 + 4 * i,
    v = 360 + 5 * i,
    add = 10 + i,
    price = 13 + (i % 5),
    gain = 18 + i;
  const newV = v + add * price - gain;
  return {
    inputs: p(
      `A stall already paid a nonrefundable fee of ${rent} thousand VND. Variable costs are ${v} for the current batch and ${newV} for that batch plus ${add} extra meals. A group offers ${price} thousand VND per extra meal. The original sales and prices do not change.`,
      `Quầy đã trả ${rent} nghìn đồng tiền thuê, không được hoàn lại. Chi phí biến đổi của mẻ hiện tại là ${v} nghìn; nếu làm thêm ${add} suất thì chi phí biến đổi tổng cộng là ${newV} nghìn. Một nhóm trả ${price} nghìn đồng cho mỗi suất thêm. Giá và lượng bán ban đầu giữ nguyên.`,
    ),
    ask: p(
      "By how much does accepting the extra order change profit?",
      "Nhận đơn làm thêm khiến lợi nhuận thay đổi bao nhiêu?",
    ),
    unit: money,
    value: gain,
    distractors: [add * price, gain - rent],
    reasonAsk: p(
      "Why does the prepaid fee not affect this particular choice?",
      "Vì sao tiền thuê đã trả không ảnh hưởng quyết định này?",
    ),
    reason: p(
      "It is paid in both cases; only costs and revenue that change affect the comparison.",
      "Dù nhận hay từ chối cũng mất khoản đó; chỉ so doanh thu và chi phí thay đổi giữa hai phương án.",
    ),
    trap: p(
      "Subtract the whole prepaid fee again because making more meals raises fixed cost.",
      "Trừ toàn bộ phí thuê lần nữa vì làm thêm suất sẽ làm tăng chi phí cố định.",
    ),
  };
};

const operate: Model = (i) => {
  const q = 24 + i,
    price = 16 + (i % 5),
    vc = q * (price - 2),
    rent = 2 * q + 45 + i;
  return {
    inputs: p(
      `A price-taking stall can either close or sell its best batch of ${q} meals at ${price} thousand VND each. Variable cost for the batch is ${vc} thousand and prepaid rent is ${rent} thousand. No rent is refunded when it closes.`,
      `Quầy chấp nhận giá thị trường có thể nghỉ bán hoặc làm mẻ tốt nhất gồm ${q} suất, giá ${price} nghìn đồng/suất. Chi phí biến đổi của mẻ là ${vc} nghìn. Tiền thuê ${rent} nghìn đã trả và không được hoàn lại nếu nghỉ bán.`,
    ),
    ask: p(
      "How much better off is the stall by opening rather than closing today?",
      "Bán hôm nay có lợi hơn nghỉ bán bao nhiêu tiền?",
    ),
    unit: money,
    value: 2 * q,
    distractors: [q * price - vc - rent, q * price],
    reasonAsk: p(
      "What is the appropriate short-run rule for this batch?",
      "Nên dùng quy tắc nào để quyết định có bán mẻ này hôm nay không?",
    ),
    reason: p(
      "Open if sales cover the avoidable costs of this batch, even if total profit remains negative.",
      "Nên bán nếu doanh thu bù được các chi phí có thể tránh khi không làm mẻ, kể cả khi tổng lợi nhuận vẫn âm.",
    ),
    trap: p(
      "Close whenever sales do not cover the prepaid fee and variable cost together.",
      "Cứ nghỉ bán nếu doanh thu chưa bù được cả tiền thuê đã trả lẫn chi phí biến đổi.",
    ),
  };
};

const monopoly: Model = (i) => {
  const mc = 8 + (i % 4),
    q = 16 + i,
    a = mc + 2 * q;
  return {
    inputs: p(
      `One seller posts a uniform price for meal vouchers. Inverse demand is P = ${a} − Q, where P is thousand VND per voucher and Q is vouchers per lunch period. Marginal cost is constant at ${mc} thousand VND. For this linear demand MR = ${a} − 2Q. Assume there is no capacity constraint and it is profitable to operate.`,
      `Một người bán áp cùng một giá cho phiếu ăn. Đường cầu ngược là P = ${a} − Q; P tính bằng nghìn đồng mỗi phiếu, Q là số phiếu mỗi buổi. Chi phí cận biên không đổi ở ${mc} nghìn đồng. Với đường cầu này, doanh thu cận biên MR = ${a} − 2Q. Giả sử có lãi khi bán và không bị giới hạn công suất.`,
    ),
    ask: p("What price maximizes profit?", "Mức giá nào tối đa hóa lợi nhuận?"),
    unit: p("thousand VND per voucher", "nghìn đồng mỗi phiếu"),
    value: a - q,
    distractors: [mc, a - q / 2],
    reasonAsk: p(
      "What identifies the seller's price after it finds the optimal quantity?",
      "Sau khi tìm được sản lượng tối ưu, người bán tìm giá bằng cách nào?",
    ),
    reason: p(
      "Use demand at the quantity where marginal revenue equals marginal cost.",
      "Thay sản lượng tại điểm doanh thu cận biên bằng chi phí cận biên vào phương trình cầu.",
    ),
    trap: p(
      "Set the posted price equal to marginal revenue at that quantity.",
      "Lấy doanh thu cận biên tại sản lượng đó làm giá bán.",
    ),
  };
};

const rivalry: Model = (i) => {
  const keep = 65 + i,
    undercut = keep + 14 + i,
    low = keep - 30,
    both = low + 12;
  return {
    inputs: p(
      `Each of two rivals chooses Keep or Discount. Profits in thousand VND (A, B) are: Keep/Keep (${keep}, ${keep}); Discount/Keep (${undercut}, ${low}); Keep/Discount (${low}, ${undercut}); Discount/Discount (${both}, ${both}). Choices are simultaneous and made once.`,
      `Hai quầy cùng lúc chọn Giữ giá hoặc Giảm giá một lần. Lợi nhuận (A, B) tính bằng nghìn đồng: Giữ/Giữ (${keep}, ${keep}); Giảm/Giữ (${undercut}, ${low}); Giữ/Giảm (${low}, ${undercut}); Giảm/Giảm (${both}, ${both}).`,
    ),
    ask: p(
      "Given that B keeps its price, how much more can A earn by discounting rather than keeping?",
      "Nếu B giữ giá, A giảm giá thì lãi nhiều hơn giữ giá bao nhiêu?",
    ),
    unit: money,
    value: undercut - keep,
    distractors: [keep, undercut - low],
    reasonAsk: p(
      "What are the best responses in this one-period game?",
      "Phản ứng tốt nhất của mỗi quầy trong cuộc chơi một lượt này là gì?",
    ),
    reason: p(
      "Each chooses Discount whether or not the rival discounts; the equilibrium is mutual discounting.",
      "Mỗi quầy đều muốn giảm giá dù bên kia chọn gì; cân bằng là cả hai cùng giảm.",
    ),
    trap: p(
      "Each keeps the price because mutual keeping generates more profit than mutual discounting.",
      "Mỗi quầy giữ giá vì nếu cả hai cùng giữ thì lợi nhuận cao hơn cả hai cùng giảm.",
    ),
  };
};

const hiring: Model = (i) => {
  const extra = 4 + i,
    mr = 12 + (i % 6),
    posted = mr + 8,
    wage = extra * mr - (9 + i);
  return {
    inputs: p(
      `Hiring one extra hour lets a price-setting stall sell ${extra} more meals. In the relevant range, marginal revenue is constant at ${mr} thousand VND per meal. The current posted price is ${posted} thousand and the extra hour costs ${wage} thousand. Other costs do not change.`,
      `Thuê thêm một giờ giúp quầy tự định giá bán thêm ${extra} suất. Trong khoảng đang xét, doanh thu cận biên không đổi ở ${mr} nghìn đồng mỗi suất. Giá niêm yết là ${posted} nghìn và tiền công giờ thêm là ${wage} nghìn. Các chi phí khác giữ nguyên.`,
    ),
    ask: p(
      "How much extra profit does the stall earn from this hour?",
      "Giờ làm thêm giúp quầy tăng lợi nhuận bao nhiêu?",
    ),
    unit: money,
    value: extra * mr - wage,
    distractors: [extra * posted - wage, extra * mr],
    reasonAsk: p(
      "Which valuation applies to extra output from the hour?",
      "Nên dùng mức nào để tính giá trị phần sản lượng tăng thêm trong giờ đó?",
    ),
    reason: p(
      "Multiply extra meals by marginal revenue; compare with the wage for this hour.",
      "Nhân số suất tăng thêm với doanh thu cận biên rồi so với tiền công của giờ đó.",
    ),
    trap: p(
      "Multiply the extra meals by the posted price regardless of how much total revenue changes.",
      "Nhân số suất tăng thêm với giá niêm yết, không xét tổng doanh thu thực sự tăng bao nhiêu.",
    ),
  };
};

const subsidy: Model = (i) => {
  const target = 12 + i,
    gap = 3 + (i % 5),
    demand = 4 * target + 2 * gap + 8;
  const q = demand - 2 * target;
  return {
    inputs: p(
      `For a competitive lunch market Qd = ${demand} − 2Pb and Qs = 8 + 2Ps; quantities are meals per lunch period. Pb is what buyers pay and Ps is what sellers receive, both in thousand VND per meal. The campus wants Pb = ${target}. With a seller subsidy, Ps = Pb + subsidy.`,
      `Thị trường suất ăn cạnh tranh có lượng cầu Qd = ${demand} − 2Pb và lượng cung Qs = 8 + 2Ps; lượng tính bằng số suất mỗi buổi. Pb là giá người mua trả và Ps là giá người bán nhận, đều tính bằng nghìn đồng mỗi suất. Trường muốn Pb = ${target}. Nếu trợ cấp cho người bán, Ps = Pb + trợ cấp mỗi suất.`,
    ),
    ask: p(
      "What total subsidy outlay achieves that target buyer price?",
      "Tổng chi trợ cấp là bao nhiêu để đạt mức giá mong muốn cho người mua?",
    ),
    unit: money,
    value: gap * q,
    distractors: [gap, gap * (8 + 2 * target)],
    reasonAsk: p(
      "What must determine the per-meal subsidy?",
      "Phải dựa vào đâu để tính mức trợ cấp trên mỗi suất?",
    ),
    reason: p(
      "At the target buyer price, find buyer demand and solve for the seller price that supplies that amount.",
      "Tại giá mục tiêu, tính lượng cầu rồi tìm giá người bán phải nhận để cung đúng lượng đó.",
    ),
    trap: p(
      "Multiply the desired buyer price by the supply at the old price.",
      "Lấy giá mục tiêu nhân với lượng cung ở giá cũ.",
    ),
  };
};

export const campusModels = {
  foundations: [opportunity, frontier],
  markets: [ceiling, elasticity, subsidy],
  consumer: [budget, corner],
  production: [output, inputs],
  costs: [extraOrder, inputs],
  competition: [operate, extraOrder],
  monopoly: [monopoly],
  imperfect: [rivalry],
  factors: [hiring, inputs],
  review: [subsidy, ceiling, operate, hiring],
} satisfies Record<CampusSection, readonly Model[]>;

export const appliedResult = (item: AppliedCase, value: number) =>
  make((lang) => n(value, lang) + " " + item.unit[lang]);
