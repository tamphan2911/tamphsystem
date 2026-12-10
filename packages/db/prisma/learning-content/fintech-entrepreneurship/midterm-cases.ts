import {
  both,
  one,
  type Bank,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const midtermSections = [
  "ecosystem",
  "competition",
  "discovery",
  "canvas",
  "economics",
  "funding",
] as const;
export type MidtermSection = (typeof midtermSections)[number];

// Independent branches of a fictional equipment-repair payment pilot. Costs and
// monthly cash inputs are in million VND unless a question specifies otherwise.
export const midtermCases = [
  {
    code: "M21",
    contact: 24,
    demo: 18,
    matched: 9,
    paid: 6,
    volume: 200,
    receipts: 46,
    fixed: 28,
    variable: 50,
    price: 170,
    repaid: 16,
    early: 23,
    fees: 4,
  },
  {
    code: "M22",
    contact: 30,
    demo: 20,
    matched: 12,
    paid: 8,
    volume: 250,
    receipts: 52,
    fixed: 32,
    variable: 55,
    price: 185,
    repaid: 18,
    early: 25,
    fees: 5,
  },
  {
    code: "M23",
    contact: 36,
    demo: 27,
    matched: 15,
    paid: 9,
    volume: 300,
    receipts: 65,
    fixed: 40,
    variable: 65,
    price: 225,
    repaid: 23,
    early: 31,
    fees: 6,
  },
  {
    code: "M24",
    contact: 28,
    demo: 21,
    matched: 14,
    paid: 7,
    volume: 350,
    receipts: 51,
    fixed: 34,
    variable: 70,
    price: 240,
    repaid: 20,
    early: 26,
    fees: 4,
  },
  {
    code: "M25",
    contact: 42,
    demo: 30,
    matched: 18,
    paid: 10,
    volume: 400,
    receipts: 72,
    fixed: 44,
    variable: 80,
    price: 260,
    repaid: 24,
    early: 33,
    fees: 7,
  },
  {
    code: "M26",
    contact: 32,
    demo: 24,
    matched: 12,
    paid: 8,
    volume: 450,
    receipts: 55,
    fixed: 35,
    variable: 85,
    price: 275,
    repaid: 20,
    early: 29,
    fees: 5,
  },
  {
    code: "M27",
    contact: 38,
    demo: 26,
    matched: 13,
    paid: 7,
    volume: 500,
    receipts: 60,
    fixed: 41,
    variable: 90,
    price: 300,
    repaid: 22,
    early: 30,
    fees: 8,
  },
  {
    code: "M28",
    contact: 44,
    demo: 32,
    matched: 20,
    paid: 11,
    volume: 550,
    receipts: 79,
    fixed: 48,
    variable: 100,
    price: 320,
    repaid: 30,
    early: 38,
    fees: 9,
  },
  {
    code: "M29",
    contact: 34,
    demo: 25,
    matched: 16,
    paid: 8,
    volume: 600,
    receipts: 66,
    fixed: 43,
    variable: 110,
    price: 340,
    repaid: 27,
    early: 34,
    fees: 6,
  },
  {
    code: "M30",
    contact: 48,
    demo: 35,
    matched: 23,
    paid: 13,
    volume: 650,
    receipts: 90,
    fixed: 55,
    variable: 120,
    price: 360,
    repaid: 32,
    early: 41,
    fees: 10,
  },
] as const;

type Case = (typeof midtermCases)[number];
type Prompt = ReturnType<typeof t>;
type Easy = (row: Case) => ReturnType<typeof one>;
type Hard = (row: Case) => ReturnType<typeof both>;

const prompt = ({ code }: Case, en: string, vi: string): Prompt =>
  t(`Repair pilot ${code}: ${en}`, `Đợt thử dịch vụ sửa chữa ${code}: ${vi}`);
const million = (n: number) => t(`${n} million VND.`, `${n} triệu đồng.`);
const fraction = (n: number, d: number) => t(`${n}/${d}.`, `${n}/${d}.`);

export const midtermEasy: Record<MidtermSection, Easy> = {
  ecosystem: (row) =>
    one(
      prompt(
        row,
        `The portal shows ${row.demo} completed payment screens. A settlement file and bank record independently agree on ${row.matched} corresponding payouts. Which count is supported as money received by repair shops?`,
        `Cổng thanh toán ghi ${row.demo} lượt hoàn tất màn hình. Bảng đối soát và giao dịch ngân hàng cùng xác nhận ${row.matched} khoản chuyển tiền tương ứng. Đủ căn cứ nói có bao nhiêu khoản thực sự về tài khoản của các tiệm sửa chữa?`,
      ),
      t(
        `${row.matched} verified payouts.`,
        `${row.matched} khoản đã xác minh tiền về.`,
      ),
      t(
        `${row.demo} verified payouts.`,
        `${row.demo} khoản đã xác minh tiền về.`,
      ),
      t(
        `${row.contact} verified payouts.`,
        `${row.contact} khoản đã xác minh tiền về.`,
      ),
      t(
        "None, because only the portal may verify settlement.",
        "Không khoản nào, vì chỉ cổng thanh toán mới xác minh được tiền về.",
      ),
    ),
  competition: (row) =>
    one(
      prompt(
        row,
        `The existing route costs ${row.fixed} million VND monthly. An alternative costs ${row.receipts} million per month for the same pilot volume. Ignore switching costs for this comparison. What is the monthly cost increase if the team switches?`,
        `Cách hiện tại tốn ${row.fixed} triệu đồng mỗi tháng. Cách thay thế tốn ${row.receipts} triệu mỗi tháng với cùng khối lượng thử. Chưa tính chi phí chuyển đổi. Đổi sang cách mới làm chi phí tháng tăng bao nhiêu?`,
      ),
      million(row.receipts - row.fixed),
      million(row.receipts),
      million(row.fixed),
      million(row.receipts + row.fixed),
    ),
  discovery: (row) =>
    one(
      prompt(
        row,
        `Of ${row.contact} repair shops invited, ${row.demo} showed a recent receipt and ${row.matched} of those showed an actual mismatch. What fraction of shops that showed a receipt provided evidence of a mismatch?`,
        `Trong ${row.contact} tiệm được mời, ${row.demo} tiệm đưa biên nhận gần đây; ${row.matched} trong số đó chỉ ra một khoản thực sự không khớp. Trong các tiệm đã đưa biên nhận, tỷ lệ có bằng chứng lệch là bao nhiêu?`,
      ),
      fraction(row.matched, row.demo),
      fraction(row.matched, row.contact),
      fraction(row.demo, row.contact),
      fraction(row.demo, row.matched),
    ),
  canvas: (row) => {
    const passes = 5 * row.matched >= 3 * row.demo;
    const meets = t(
      "It passes: the measured rate is at least 60%.",
      "Đạt: tỷ lệ đo được ít nhất 60%.",
    );
    const misses = t(
      "It fails: the measured rate is below 60%.",
      "Không đạt: tỷ lệ đo được dưới 60%.",
    );
    return one(
      prompt(
        row,
        `The pilot hypothesis says at least 60% of ${row.demo} enrolled shops must complete a second reconciliation without staff. ${row.matched} did. Report whether the criterion passes, not whether the pilot should scale.`,
        `Giả định thử nghiệm yêu cầu ít nhất 60% trong ${row.demo} tiệm đăng ký tự đối soát được lần thứ hai, không nhờ nhân viên. Có ${row.matched} tiệm làm được. Chỉ kết luận có đạt tiêu chí này không, chưa quyết mở rộng.`,
      ),
      passes ? meets : misses,
      passes ? misses : meets,
      t(
        "It passes because every enrolled shop counts as a second reconciliation.",
        "Đạt vì mọi tiệm đăng ký đều tính là đã đối soát lần hai.",
      ),
      t(
        "It cannot be judged without annual retention data.",
        "Chưa kết luận được nếu chưa có dữ liệu giữ chân cả năm.",
      ),
    );
  },
  economics: (row) =>
    one(
      prompt(
        row,
        `Price per active shop is ${row.price} thousand VND per month. Direct servicing costs ${row.variable} thousand per active shop. What is the monthly contribution per shop before fixed costs?`,
        `Mỗi tiệm đang dùng trả ${row.price} nghìn đồng mỗi tháng. Chi phí phục vụ trực tiếp là ${row.variable} nghìn mỗi tiệm. Mỗi tiệm đóng góp bao nhiêu mỗi tháng trước chi phí cố định?`,
      ),
      t(
        `${row.price - row.variable} thousand VND.`,
        `${row.price - row.variable} nghìn đồng.`,
      ),
      t(`${row.price} thousand VND.`, `${row.price} nghìn đồng.`),
      t(`${row.variable} thousand VND.`, `${row.variable} nghìn đồng.`),
      t(
        `${row.price + row.variable} thousand VND.`,
        `${row.price + row.variable} nghìn đồng.`,
      ),
    ),
  funding: (row) =>
    one(
      prompt(
        row,
        `A primary equity round pays ${row.early} million VND to the company. A founder separately sells existing shares for ${row.repaid} million and keeps those proceeds. No fees apply. What inflow enters the company's cash forecast?`,
        `Đợt phát hành cổ phần mới chuyển ${row.early} triệu đồng vào doanh nghiệp. Một nhà sáng lập bán riêng cổ phần đang có với giá ${row.repaid} triệu và tự nhận khoản đó. Không mất phí. Dự báo tiền mặt của doanh nghiệp ghi thu bao nhiêu?`,
      ),
      million(row.early),
      million(row.early + row.repaid),
      million(row.repaid),
      million(row.early - row.repaid),
    ),
};

type QuantitativeHard = Exclude<MidtermSection, "discovery" | "funding">;
export const midtermHard: Record<QuantitativeHard, Hard> = {
  ecosystem: (row) =>
    both(
      prompt(
        row,
        `A processor handles ${row.volume} million VND of customer payments but earns only the separately stated ${row.fees} million in processing fees. A customer's payout is shown as initiated; the bank has not confirmed receipt. Which two statements can a reporting analyst sign?`,
        `Đơn vị xử lý ${row.volume} triệu đồng tiền khách thanh toán nhưng chỉ hưởng ${row.fees} triệu phí xử lý được ghi riêng. Một khoản chuyển cho tiệm mới có trạng thái đã gửi lệnh, ngân hàng chưa xác nhận tiền về. Hai câu nào nhân viên báo cáo có thể xác nhận?`,
      ),
      t(
        `The processor earned ${row.fees} million VND in fees, not the customer payment volume.`,
        `Đơn vị xử lý hưởng ${row.fees} triệu phí, không phải toàn bộ tiền khách thanh toán.`,
      ),
      t(
        "The initiated payout has not yet been verified as received.",
        "Khoản đã gửi lệnh chưa được xác minh là đã vào tài khoản tiệm.",
      ),
      t(
        `The processor earned ${row.volume} million VND in processing fees.`,
        `Đơn vị xử lý hưởng ${row.volume} triệu phí xử lý.`,
      ),
      t(
        "An initiated payout proves the shop has usable cash.",
        "Đã gửi lệnh là bằng chứng tiệm có tiền dùng được.",
      ),
    ),
  competition: (row) =>
    both(
      prompt(
        row,
        `Of ${row.demo} export tests, ${row.matched} rebuild the repair records correctly. Two of the failed cases are critical; policy requires every critical case to pass. A new recipient also lacks permission to receive real records. Which two blocking conditions must the team resolve?`,
        `Trong ${row.demo} lần thử xuất dữ liệu, ${row.matched} lần dựng lại đúng hồ sơ sửa chữa. Hai lần lỗi thuộc nhóm bắt buộc phải đạt hết. Bên nhận mới cũng chưa có quyền nhận hồ sơ thật. Hai vướng mắc nào cần xử lý trước?`,
      ),
      t(
        "Repair and retest the failed critical export cases.",
        "Sửa rồi thử lại các ca quan trọng đang lỗi.",
      ),
      t(
        "Obtain separate authorization for the proposed recipient and transfer.",
        "Xác nhận quyền chuyển hồ sơ cho bên nhận mới theo quy trình riêng.",
      ),
      t(
        "Average a failed critical case away using successful noncritical exports.",
        "Dùng số lượt thường thành công để bù một ca quan trọng đã lỗi.",
      ),
      t(
        "Allow the new recipient once it signs a price quote, even with no data permission.",
        "Cho bên nhận mới dùng hồ sơ ngay khi ký báo giá dù chưa có quyền.",
      ),
    ),
  canvas: (row) =>
    both(
      prompt(
        row,
        `Of ${row.demo} repair shops enrolled, ${row.matched} completed a second reconciliation and ${row.paid} paid a one-time setup fee. No recurring payment is due yet. The Canvas assumes shops both repeat the task and renew a subscription. Which two updates reflect what the pilot actually shows?`,
        `Trong ${row.demo} tiệm tham gia, ${row.matched} tiệm đối soát lần hai và ${row.paid} tiệm trả phí cài đặt một lần. Chưa đến kỳ thanh toán định kỳ. Canvas giả định tiệm dùng lại và gia hạn thuê bao. Hai cập nhật nào phản ánh đúng điều đợt thử cho thấy?`,
      ),
      t(
        `Record ${row.matched}/${row.demo} for repeat reconciliation.`,
        `Ghi ${row.matched}/${row.demo} là tỷ lệ đối soát lần hai.`,
      ),
      t(
        `Record ${row.paid} paid setup fees but plan a separate renewal measure.`,
        `Ghi ${row.paid} lượt trả phí cài đặt, rồi đo gia hạn riêng.`,
      ),
      t(
        `Count ${row.paid} verified subscription renewals.`,
        `Ghi ${row.paid} lượt gia hạn thuê bao đã xác minh.`,
      ),
      t(
        "Remove recurrence as an assumption because any payment proves it.",
        "Bỏ giả định về trả định kỳ vì có khoản thu là đã chứng minh xong.",
      ),
    ),
  economics: (row) =>
    both(
      prompt(
        row,
        `Opening spendable cash is ${row.early} million VND. The month records ${row.receipts} million in revenue; only ${row.repaid} million is collected this month and the rest next month. This month the venture pays ${row.fixed} million in cash expenses and no other flows occur. Select closing cash and receivables newly left to collect.`,
        `Đầu tháng có ${row.early} triệu đồng được dùng. Doanh thu tháng là ${row.receipts} triệu, trong đó chỉ thu ${row.repaid} triệu tháng này, phần còn lại tháng sau mới thu. Tháng này doanh nghiệp chi tiền ${row.fixed} triệu, không có dòng tiền khác. Chọn số dư cuối tháng và khoản phải thu mới còn lại.`,
      ),
      t(
        `Closing cash: ${row.early + row.repaid - row.fixed} million VND.`,
        `Tiền cuối tháng: ${row.early + row.repaid - row.fixed} triệu đồng.`,
      ),
      t(
        `Receivables to collect: ${row.receipts - row.repaid} million VND.`,
        `Khoản phải thu còn lại: ${row.receipts - row.repaid} triệu đồng.`,
      ),
      t(
        `Closing cash: ${row.early + row.receipts - row.fixed} million VND.`,
        `Tiền cuối tháng: ${row.early + row.receipts - row.fixed} triệu đồng.`,
      ),
      t(
        "Receivables to collect: zero, since revenue was recorded.",
        "Khoản phải thu còn lại: 0, vì đã ghi doanh thu.",
      ),
    ),
};

export const midtermHardTransfer: Record<QuantitativeHard, Hard> = {
  ecosystem: (row) =>
    both(
      prompt(
        row,
        `A repair shop receives a ${row.early} million VND payout. The bank statement and portal both report the same verified refund of ${row.fees} million under one reference. A separate dispute for ${row.repaid} million has not posted. With no other entries, what belongs in the cash reconciliation?`,
        `Tiệm nhận được ${row.early} triệu đồng. Sao kê ngân hàng và cổng thanh toán cùng ghi một khoản hoàn ${row.fees} triệu đã xác minh, trùng mã tham chiếu. Một khiếu nại riêng ${row.repaid} triệu chưa hạch toán. Không có giao dịch khác, ghi gì khi đối chiếu tiền?`,
      ),
      t(
        `Net verified cash is ${row.early - row.fees} million VND.`,
        `Tiền ròng đã xác minh là ${row.early - row.fees} triệu đồng.`,
      ),
      t(
        "Track the unresolved dispute separately without deducting it as posted cash.",
        "Theo dõi riêng khiếu nại chưa xử lý, không trừ như giao dịch đã hạch toán.",
      ),
      t(
        "Deduct the refund twice because there are two sources.",
        "Trừ khoản hoàn hai lần vì xuất hiện ở hai nguồn.",
      ),
      t(
        "Deduct the unresolved dispute from cash as if the bank had posted it.",
        "Trừ tiền khiếu nại như thể ngân hàng đã hạch toán.",
      ),
    ),
  competition: (row) =>
    both(
      prompt(
        row,
        `The current provider charges the larger of a ${row.repaid} million VND minimum or ${row.early} million in calculated volume charges, not both. Its replacement asks for ${row.receipts} million for the same month; migrating the records costs a separate one-time ${row.fees} million. Ignoring other effects, which comparisons are correct?`,
        `Bên hiện tại thu số lớn hơn giữa phí tối thiểu ${row.repaid} triệu đồng và phí tính theo khối lượng ${row.early} triệu, không cộng cả hai. Bên thay thế báo phí ${row.receipts} triệu cho cùng tháng; chuyển hồ sơ tốn riêng ${row.fees} triệu một lần. Bỏ qua yếu tố khác, hai cách so nào đúng?`,
      ),
      t(
        `The current monthly bill is ${row.early} million VND.`,
        `Hóa đơn tháng hiện tại là ${row.early} triệu đồng.`,
      ),
      t(
        `The first month after switching costs ${row.receipts + row.fees} million VND.`,
        `Tháng đầu sau khi chuyển tốn ${row.receipts + row.fees} triệu đồng.`,
      ),
      t(
        `The current bill is ${row.early + row.repaid} million because the minimum is added.`,
        `Hóa đơn hiện tại là ${row.early + row.repaid} triệu vì phải cộng phí tối thiểu.`,
      ),
      t(
        `Every later month also includes the one-time ${row.fees} million migration.`,
        `Tháng nào về sau cũng cộng ${row.fees} triệu tiền chuyển hồ sơ một lần.`,
      ),
    ),
  canvas: (row) =>
    both(
      prompt(
        row,
        `The repair-service venture promises fewer unresolved payout mismatches. With ${row.demo} repair shops enrolled, it proposes changing both its wording and its setup process on the same day. The test should identify whether the wording alone brings more repair shops to the first verified, unassisted reconciliation. Which two revisions help?`,
        `Dịch vụ dành cho tiệm sửa thiết bị hứa giảm số khoản thanh toán chưa đối soát. Đã có ${row.demo} tiệm tham gia; nhóm định đổi cả lời giới thiệu lẫn cách cài đặt trong cùng ngày. Phép thử cần xác định riêng lời giới thiệu mới có giúp thêm tiệm tự hoàn tất lượt đối soát đầu đã xác minh không. Hai điều chỉnh nào phù hợp?`,
      ),
      t(
        "Keep setup and the eligible audience comparable while varying the wording.",
        "Giữ cách cài đặt và nhóm tiệm đủ điều kiện có thể so được, chỉ thay lời giới thiệu.",
      ),
      t(
        "Use first verified independent reconciliation as the outcome, not sign-ups.",
        "Dùng lượt tự đối soát đầu đã xác minh làm kết quả, không dùng số đăng ký.",
      ),
      t(
        "Change both factors and attribute all differences to the wording.",
        "Đổi cả hai yếu tố rồi quy mọi chênh lệch cho lời giới thiệu.",
      ),
      t(
        "Use advertising impressions as proof of a verified reconciliation.",
        "Dùng số lượt thấy quảng cáo làm bằng chứng đã đối soát.",
      ),
    ),
  economics: (row) => {
    const contribution = row.price - row.variable;
    const beforeStep = Math.ceil((row.fixed * 1000) / contribution);
    const afterStep = Math.ceil(((row.fixed + row.fees) * 1000) / contribution);
    return both(
      prompt(
        row,
        `Each paying shop contributes ${contribution} thousand VND monthly. The business pays ${row.fixed} million in monthly fixed costs below a capacity step. After the step, monthly fixed costs rise by ${row.fees} million with the same unit contribution. When calculating each regime independently, which two integer shop counts would cover fixed costs? Check whether the regime applies before using its count as a forecast.`,
        `Mỗi tiệm trả phí đóng góp ${contribution} nghìn đồng mỗi tháng. Trước khi phải tăng công suất, chi phí cố định là ${row.fixed} triệu đồng mỗi tháng. Sau khi tăng, chi phí cố định thêm ${row.fees} triệu, còn mức đóng góp một tiệm không đổi. Tính riêng từng mức chi phí, hai số lượng tiệm nguyên tối thiểu để bù chi phí cố định là bao nhiêu? Khi dự báo thực tế, còn phải kiểm mức chi phí nào áp dụng.`,
      ),
      t(
        `Before the step: ${beforeStep} shops.`,
        `Trước khi tăng công suất: ${beforeStep} tiệm.`,
      ),
      t(
        `After the step: ${afterStep} shops.`,
        `Sau khi tăng công suất: ${afterStep} tiệm.`,
      ),
      t(
        `After the step: still ${beforeStep} shops, because contribution per shop is unchanged.`,
        `Sau khi tăng công suất: vẫn ${beforeStep} tiệm vì mức đóng góp mỗi tiệm không đổi.`,
      ),
      t(
        `Before the step: ${beforeStep - 1} shops.`,
        `Trước khi tăng công suất: ${beforeStep - 1} tiệm.`,
      ),
    );
  },
};

type Cards = Record<MidtermSection, readonly (readonly [Prompt, Prompt])[]>;
export const midtermMatch: Cards = {
  ecosystem: [
    [
      t(
        "The customer approves a repair charge at checkout",
        "Khách đồng ý khoản phí sửa chữa khi thanh toán",
      ),
      t("Permission to process the charge", "Cho phép xử lý khoản thanh toán"),
    ],
    [
      t("The bank credits the shop account", "Ngân hàng ghi có tài khoản tiệm"),
      t("Money received by the shop", "Tiền đã về tài khoản tiệm"),
    ],
    [
      t(
        "A repair shop returns part of the original charge",
        "Tiệm trả lại một phần khoản đã thu",
      ),
      t("Merchant refund to reconcile", "Khoản tiệm hoàn lại, cần đối chiếu"),
    ],
    [
      t(
        "The customer challenges a charge through the provider",
        "Khách khiếu nại giao dịch qua nhà cung cấp",
      ),
      t(
        "Dispute to track until resolved",
        "Khiếu nại cần theo dõi đến lúc có kết quả",
      ),
    ],
    [
      t(
        "The provider deducts an agreed processing charge",
        "Nhà cung cấp khấu trừ phí xử lý đã thỏa thuận",
      ),
      t(
        "Fee, not the total amount of customer payments",
        "Phí, không phải tổng tiền khách thanh toán",
      ),
    ],
  ],
  competition: [
    [
      t(
        "Repair shops have used three competing portals in the last month",
        "Trong tháng qua các tiệm đã dùng ba cổng cạnh tranh",
      ),
      t(
        "Evidence of alternatives available to buyers",
        "Bằng chứng bên mua đang có lựa chọn khác",
      ),
    ],
    [
      t(
        "Only one provider can supply a required settlement file",
        "Chỉ một nhà cung cấp gửi được bảng đối soát bắt buộc",
      ),
      t("Dependence on a supplier", "Phụ thuộc nhà cung cấp"),
    ],
    [
      t(
        "Moving the service requires rechecking two years of records",
        "Chuyển dịch vụ phải kiểm lại hai năm hồ sơ",
      ),
      t("Switching cost", "Chi phí chuyển đổi"),
    ],
    [
      t(
        "A signed clause prohibits using another provider in the same channel",
        "Điều khoản đã ký cấm dùng bên khác trong cùng kênh",
      ),
      t("Contractual exclusivity", "Ràng buộc độc quyền"),
    ],
    [
      t(
        "The replacement completes a restore from an exported file",
        "Dịch vụ thay thế khôi phục được hồ sơ từ tệp đã xuất",
      ),
      t(
        "Evidence of technical portability",
        "Bằng chứng chuyển dữ liệu được về mặt kỹ thuật",
      ),
    ],
  ],
  discovery: [
    [
      t(
        "A cashier compares receipts at closing",
        "Thu ngân so biên nhận lúc đóng cửa",
      ),
      t("Workflow operator", "Người thực hiện thao tác"),
    ],
    [
      t(
        "A shop owner commits the monthly budget",
        "Chủ tiệm quyết khoản chi hằng tháng",
      ),
      t("Economic buyer", "Người quyết chi tiền mua"),
    ],
    [
      t(
        "Head office decides whether an external service may see the ledger",
        "Trụ sở quyết dịch vụ bên ngoài có được xem sổ không",
      ),
      t("Access approver", "Người có quyền duyệt truy cập"),
    ],
    [
      t(
        "Someone says they would subscribe to any future version",
        "Một người nói bản sau ra sao cũng sẽ đăng ký",
      ),
      t(
        "Stated intention, not a purchase",
        "Dự định đã nói ra, chưa phải giao dịch mua",
      ),
    ],
    [
      t(
        "A recent receipt and the corresponding bank entry disagree",
        "Biên nhận gần đây lệch với giao dịch ngân hàng tương ứng",
      ),
      t(
        "Evidence of a concrete past problem",
        "Bằng chứng về lỗi cụ thể đã xảy ra",
      ),
    ],
  ],
  canvas: [
    [
      t(
        "Independent repair shops with repeat payout mismatches",
        "Tiệm sửa chữa độc lập nhiều lần bị lệch số tiền về",
      ),
      t("Priority customer segment", "Nhóm khách hàng được ưu tiên"),
    ],
    [
      t(
        "A spare-parts distributor introduces shop owners to the trial",
        "Nhà phân phối phụ tùng giới thiệu chủ tiệm đến đợt thử",
      ),
      t("Customer acquisition channel", "Kênh tiếp cận khách hàng"),
    ],
    [
      t(
        "An agreed charge each month for the paid plan",
        "Mức phí hằng tháng đã thống nhất của gói trả tiền",
      ),
      t("Recurring revenue stream", "Nguồn thu định kỳ"),
    ],
    [
      t(
        "The share of shops completing a second verified match",
        "Tỷ lệ tiệm đối soát thành công lần thứ hai có xác minh",
      ),
      t("Metric for repeated use", "Chỉ số đo việc dùng lại"),
    ],
    [
      t(
        "A staff workflow that compares payout rows with bank entries",
        "Quy trình cho nhân viên so từng khoản chuyển với giao dịch ngân hàng",
      ),
      t("Proposed solution", "Giải pháp đề xuất"),
    ],
  ],
  economics: [
    [
      t(
        "The service pays for manual review per repair shop served",
        "Dịch vụ trả tiền kiểm thủ công theo từng tiệm đã phục vụ",
      ),
      t("Variable cost per shop", "Chi phí biến đổi theo tiệm"),
    ],
    [
      t(
        "A flat monthly platform bill has the same price over the pilot range",
        "Hóa đơn nền tảng hằng tháng không đổi trong phạm vi đợt thử",
      ),
      t(
        "Fixed cost in the stated range",
        "Chi phí cố định trong phạm vi đã nêu",
      ),
    ],
    [
      t(
        "Another employee is required once capacity is reached",
        "Phải thêm một nhân viên khi đã dùng hết công suất",
      ),
      t("Step cost", "Chi phí tăng theo nấc"),
    ],
    [
      t(
        "An earned subscription amount will be collected next month",
        "Phí thuê bao đã ghi nhận nhưng tháng sau mới thu",
      ),
      t(
        "Receivable, not current cash",
        "Khoản phải thu, chưa phải tiền hiện có",
      ),
    ],
    [
      t(
        "Price minus variable servicing cost per active shop",
        "Giá trừ chi phí phục vụ biến đổi trên mỗi tiệm đang dùng",
      ),
      t("Unit contribution", "Mức đóng góp trên một đơn vị"),
    ],
  ],
  funding: [
    [
      t(
        "The company receives cash for newly issued shares",
        "Doanh nghiệp nhận tiền khi phát hành cổ phần mới",
      ),
      t("Primary equity proceeds", "Tiền từ phát hành cổ phần mới"),
    ],
    [
      t(
        "The investor receives a separate right to approve a future debt issue",
        "Nhà đầu tư có quyền chấp thuận riêng khi doanh nghiệp vay thêm",
      ),
      t("Consent right", "Quyền chấp thuận"),
    ],
    [
      t(
        "The team uses early customer payments to pay for the next trial",
        "Nhóm dùng tiền thực thu từ khách đầu tiên để làm đợt thử sau",
      ),
      t("Bootstrapping", "Tự xoay vốn"),
    ],
    [
      t(
        "A portion of the loan is withheld as a fee at disbursement",
        "Một phần tiền vay bị trừ phí lúc giải ngân",
      ),
      t(
        "Deduction from net cash received",
        "Khoản khấu trừ làm giảm tiền thực nhận",
      ),
    ],
    [
      t(
        "The second installment is released only after a report is accepted",
        "Đợt hai chỉ được giải ngân sau khi báo cáo được nghiệm thu",
      ),
      t("Conditional funding tranche", "Đợt giải ngân có điều kiện"),
    ],
  ],
};

export const midtermDiagnose: Pick<Cards, "discovery" | "funding"> = {
  discovery: [
    [
      t(
        "The pilot recruited only from a workshop of existing fans",
        "Đợt thử chỉ tuyển những người vốn đã thích dịch vụ trong một buổi hội thảo",
      ),
      t(
        "Recruit from a separate source before generalizing",
        "Tuyển thêm từ nguồn khác trước khi suy rộng",
      ),
    ],
    [
      t(
        "Buyers say errors are common but recall no particular date",
        "Bên mua nói thường xảy ra lỗi nhưng không nhớ lần cụ thể",
      ),
      t(
        "Ask for a recent dated mismatch and its evidence",
        "Hỏi về một lần lệch gần đây có ngày và chứng từ",
      ),
    ],
    [
      t(
        "Cashiers praise the tool but cannot commit budget",
        "Thu ngân khen công cụ nhưng không quyết được ngân sách",
      ),
      t(
        "Verify willingness to pay with the budget owner",
        "Kiểm mức sẵn lòng trả với người có quyền quyết chi",
      ),
    ],
    [
      t(
        "Staff completed most of the reported successful tasks",
        "Nhân viên hỗ trợ thực hiện phần lớn lượt được báo là thành công",
      ),
      t(
        "Separate assisted from independent attempts",
        "Tách lượt có hỗ trợ khỏi lượt khách tự làm",
      ),
    ],
    [
      t(
        "The field team replaced nonresponses with zeros in a timing study",
        "Nhóm khảo sát điền 0 phút cho những người không có kết quả đo",
      ),
      t(
        "Keep missing durations distinct from measured durations",
        "Tách trường hợp chưa đo được khỏi thời lượng đã đo",
      ),
    ],
  ],
  funding: [
    [
      t(
        "The salary reserve includes cash limited to equipment",
        "Dự phòng trả lương gộp cả tiền chỉ được mua thiết bị",
      ),
      t(
        "Exclude restricted receipts from general spendable cash",
        "Loại tiền bị giới hạn mục đích khỏi số dư dùng chung",
      ),
    ],
    [
      t(
        "The planned payment is earlier than the accepted tranche's settlement",
        "Khoản phải chi đến hạn trước khi tiền đợt giải ngân đã duyệt về",
      ),
      t(
        "Check and cover the shortfall on the earlier due date",
        "Kiểm và bù thiếu ngay tại ngày đến hạn sớm hơn",
      ),
    ],
    [
      t(
        "The exit model pays the preference and a conversion share to the same non-participating investor",
        "Bảng thoái vốn trả cả ưu tiên lẫn phần chuyển đổi cho cùng nhà đầu tư không được chia thêm",
      ),
      t(
        "Apply the better of the two stated exit alternatives, not both",
        "Chọn cách trả cao hơn theo hai phương án đã nêu, không cộng cả hai",
      ),
    ],
    [
      t(
        "An option pool is quoted on a different share-count basis from the offer",
        "Tỷ lệ quỹ quyền chọn dùng mẫu số cổ phần khác đề nghị đầu tư",
      ),
      t(
        "Put both percentages on the same stated dilution basis",
        "Đưa hai tỷ lệ về cùng cách tính pha loãng đã nêu",
      ),
    ],
    [
      t(
        "A pitch calls a first paid installation a renewal",
        "Bài gọi vốn gọi phí cài đặt lần đầu là tiền gia hạn",
      ),
      t(
        "Describe the paid event and look for later renewal evidence separately",
        "Ghi đúng khoản đã trả rồi tìm bằng chứng gia hạn sau đó",
      ),
    ],
  ],
};

export function midtermBank(section: MidtermSection): Bank {
  const usesDiagnosis = section === "discovery" || section === "funding";
  return {
    easy: [
      {
        key: `${section}-payment-pilot`,
        cases: midtermCases.map(midtermEasy[section]),
      },
    ],
    medium: [],
    hard: usesDiagnosis
      ? []
      : [
          {
            key: `${section}-payment-pilot`,
            cases: midtermCases.slice(0, 5).map(midtermHard[section]),
          },
          {
            key: `${section}-decision-transfer`,
            cases: midtermCases.slice(5).map(midtermHardTransfer[section]),
          },
        ],
    match: midtermMatch[section],
    diagnose: usesDiagnosis ? midtermDiagnose[section] : [],
  };
}
