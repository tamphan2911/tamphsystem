import {
  both,
  one,
  type Bank,
  type Choice,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

export const finalSections = [
  "ecosystem",
  "competition",
  "discovery",
  "canvas",
  "economics",
  "funding",
  "underwriting",
  "risk",
] as const;
export type FinalSection = (typeof finalSections)[number];
type Scenario = {
  code: string;
  invited: number;
  started: number;
  independent: number;
  prepaid: number;
  expected: number;
  received: number;
  platformFee: number;
  monthlyPrice: number;
  unitCost: number;
  unitSupport: number;
  fixed: number;
  cashBeforeDebt: number;
  scheduledDebt: number;
  laterTranche: number;
  linked: number;
  outstanding: number;
  elsewhereRepayment: number;
};

// Currency figures are million VND except the three per-site inputs, which are thousand VND.
const fromRows = (
  rows: readonly (readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ])[],
): Scenario[] =>
  rows.map(
    (
      [
        invited,
        started,
        independent,
        prepaid,
        expected,
        received,
        platformFee,
        monthlyPrice,
        unitCost,
        unitSupport,
        fixed,
        cashBeforeDebt,
        scheduledDebt,
        laterTranche,
        linked,
        outstanding,
        elsewhereRepayment,
      ],
      i,
    ) => ({
      code: `F${51 + i}`,
      invited,
      started,
      independent,
      prepaid,
      expected,
      received,
      platformFee,
      monthlyPrice,
      unitCost,
      unitSupport,
      fixed,
      cashBeforeDebt,
      scheduledDebt,
      laterTranche,
      linked,
      outstanding,
      elsewhereRepayment,
    }),
  );

export const finalCases = fromRows([
  [28, 20, 12, 4, 64, 54, 3, 280, 105, 30, 28, 18, 15, 42, 29, 100, 20],
  [35, 24, 13, 5, 76, 62, 4, 300, 115, 25, 32, 19, 17, 55, 36, 120, 25],
  [41, 27, 17, 6, 85, 70, 5, 320, 120, 40, 36, 24, 19, 61, 45, 150, 30],
  [29, 21, 14, 5, 68, 52, 3, 270, 110, 20, 30, 15, 14, 50, 32, 110, 25],
  [48, 34, 20, 7, 104, 83, 6, 340, 130, 45, 42, 27, 21, 68, 52, 170, 35],
  [33, 23, 15, 6, 71, 58, 4, 310, 120, 30, 35, 21, 18, 57, 35, 115, 25],
  [39, 29, 17, 7, 90, 74, 5, 360, 145, 35, 44, 30, 25, 74, 57, 190, 40],
  [45, 33, 22, 8, 110, 86, 7, 385, 150, 45, 48, 33, 26, 80, 63, 210, 50],
  [37, 25, 16, 7, 86, 69, 4, 330, 125, 35, 40, 22, 19, 64, 46, 155, 35],
  [51, 37, 24, 9, 120, 94, 8, 400, 155, 45, 52, 31, 24, 90, 71, 235, 55],
]);

const p = ({ code }: Scenario, en: string, vi: string) =>
  t(
    `Cold-storage cooperative ${code}: ${en}`,
    `Hợp tác xã kho lạnh ${code}: ${vi}`,
  );
const money = (n: number) => t(`${n} million VND.`, `${n} triệu đồng.`);
const unit = (n: number) => t(`${n} thousand VND.`, `${n} nghìn đồng.`);
const fraction = (n: number, d: number) => t(`${n}/${d}.`, `${n}/${d}.`);
const pair = (
  left: string,
  leftVi: string,
  right: string,
  rightVi: string,
): Pair => [t(left, leftVi), t(right, rightVi)];
type Build = (row: Scenario, index: number) => Choice;

export const finalEasy: Record<FinalSection, Build> = {
  ecosystem: (row) =>
    one(
      p(
        row,
        `The platform's payout schedule shows ${row.expected} million VND expected, but the cooperative bank records confirm ${row.received} million for the same invoices. How much is confirmed received at the cutoff?`,
        `Lịch chuyển tiền ghi dự kiến ${row.expected} triệu đồng, nhưng giao dịch ngân hàng của hợp tác xã xác nhận ${row.received} triệu cho cùng lô hóa đơn. Đến mốc chốt, đã xác minh thực nhận bao nhiêu?`,
      ),
      money(row.received),
      money(row.expected),
      money(row.expected - row.received),
      money(row.received + row.expected),
    ),
  competition: (row) =>
    one(
      p(
        row,
        `A feed vendor offers a price valid only if all ${row.started} cold-storage sites use it exclusively for twelve months. Which term should the cooperative isolate before comparing the fee with a non-exclusive offer?`,
        `Nhà cung cấp nguồn dữ liệu áp dụng giá này nếu cả ${row.started} kho chỉ dùng dịch vụ của họ trong 12 tháng. Trước khi so phí với đề nghị không độc quyền, cần tách ràng buộc nào?`,
      ),
      t(
        "The restriction on using an alternative provider for those sites and dates.",
        "Giới hạn việc dùng nhà cung cấp khác ở các kho và thời gian đó.",
      ),
      t(
        "The number of clicks on the vendor's dashboard.",
        "Số lượt nhấp trên bảng điều khiển của nhà cung cấp.",
      ),
      t(
        "The yearly rate at which unrelated investors renew subscriptions.",
        "Tỷ lệ gia hạn theo năm của các nhà đầu tư không liên quan.",
      ),
      t(
        "An assumption that every fallback test automatically passes.",
        "Giả định mọi phép thử phương án dự phòng đều tự đạt.",
      ),
    ),
  discovery: (row) =>
    one(
      p(
        row,
        `Of ${row.invited} storage sites invited, ${row.started} start a guided reconciliation. ${row.independent} of those complete the subsequent task unassisted. Management asks for the independent completion rate among starters. Which fraction should you give?`,
        `Mời ${row.invited} kho; ${row.started} kho bắt đầu đối soát có hướng dẫn. Sau đó ${row.independent} kho trong số đã bắt đầu tự hoàn tất tác vụ. Ban quản lý hỏi tỷ lệ tự hoàn tất trong số đã bắt đầu. Dùng phân số nào?`,
      ),
      fraction(row.independent, row.started),
      fraction(row.independent, row.invited),
      fraction(row.started, row.invited),
      fraction(row.prepaid, row.started),
    ),
  canvas: (row) =>
    one(
      p(
        row,
        `The team claims that ${row.prepaid} sites paying for one setup are proof of renewal. No site has reached its second invoice. Which item remains an assumption in the Canvas?`,
        `Nhóm nói ${row.prepaid} kho đã trả phí cài đặt một lần là bằng chứng gia hạn. Chưa kho nào đến hóa đơn kỳ hai. Mục nào vẫn chỉ là giả định trong Canvas?`,
      ),
      t(
        "That eligible sites will renew a recurring subscription.",
        "Các kho đến hạn sẽ gia hạn thuê bao định kỳ.",
      ),
      t(
        "That a payment was collected for the initial setup.",
        "Đã thu một khoản phí cài đặt ban đầu.",
      ),
      t(
        "That no site has reached the second invoice yet.",
        "Chưa kho nào đến lúc nhận hóa đơn kỳ hai.",
      ),
      t(
        "That the reported event is a one-time fee by definition.",
        "Giao dịch được ghi là phí một lần theo mô tả.",
      ),
    ),
  economics: (row) =>
    one(
      p(
        row,
        `A paid site brings in ${row.monthlyPrice} thousand VND per month. Direct platform cost is ${row.unitCost} thousand and support is another ${row.unitSupport} thousand per site. What is the monthly contribution per site before fixed costs?`,
        `Mỗi kho trả ${row.monthlyPrice} nghìn đồng mỗi tháng. Chi phí nền tảng trực tiếp là ${row.unitCost} nghìn, hỗ trợ thêm ${row.unitSupport} nghìn mỗi kho. Mỗi kho đóng góp bao nhiêu một tháng trước chi phí cố định?`,
      ),
      unit(row.monthlyPrice - row.unitCost - row.unitSupport),
      unit(row.monthlyPrice - row.unitCost),
      unit(row.monthlyPrice - row.unitSupport),
      unit(row.monthlyPrice),
    ),
  funding: (row) =>
    one(
      p(
        row,
        `A ${row.laterTranche} million VND loan has a ${row.platformFee} million fee withheld at settlement. There are no other current cash flows. What receipt do you enter for settlement day?`,
        `Khoản vay ${row.laterTranche} triệu đồng bị trừ ${row.platformFee} triệu phí khi giải ngân. Không có dòng tiền nào khác trong ngày. Ghi bao nhiêu tiền thực nhận ngày giải ngân?`,
      ),
      money(row.laterTranche - row.platformFee),
      money(row.laterTranche),
      money(row.laterTranche + row.platformFee),
      money(row.laterTranche - 2 * row.platformFee),
    ),
  underwriting: (row) =>
    one(
      p(
        row,
        `A proposal lists ${row.scheduledDebt} million VND of scheduled payments outside the stated stress month, but no dates or positive installments for that month are verified. The screening policy requires a verified positive schedule for that month. What is the appropriate route?`,
        `Hồ sơ ghi ${row.scheduledDebt} triệu đồng phải trả ngoài tháng bất lợi đang xét, nhưng chưa xác minh ngày và số dương phải trả trong tháng đó. Quy tắc sàng lọc cần lịch tháng này đã xác minh và có số dương. Cần chuyển hồ sơ theo hướng nào?`,
      ),
      t(
        "Verify the schedule before computing the stress-month ratio or advancing the file.",
        "Xác minh lịch trước khi tính hệ số tháng bất lợi hoặc chuyển tiếp.",
      ),
      t(
        "Advance the file because an unverified zero guarantees capacity.",
        "Chuyển tiếp vì số 0 chưa xác minh bảo đảm có khả năng trả.",
      ),
      t(
        "Treat another month's value as certainly due this month.",
        "Mặc định số của tháng khác chắc chắn đến hạn trong tháng này.",
      ),
      t(
        "Approve based only on the applicant's requested amount.",
        "Duyệt chỉ dựa vào số tiền khách xin.",
      ),
    ),
  risk: (row) =>
    one(
      p(
        row,
        `The monitoring team has ${row.independent} verified day-30 outcomes, ${row.prepaid} of them late, on a fixed eligible roster of ${row.started} loans. Which numerator and denominator measure observed lateness?`,
        `Nhóm theo dõi đã xác minh ${row.independent} trạng thái ở ngày thứ 30, gồm ${row.prepaid} khoản chậm, trên danh sách cố định ${row.started} khoản đủ tuổi. Tử số và mẫu số nào cho tỷ lệ chậm trong số đã rõ?`,
      ),
      fraction(row.prepaid, row.independent),
      fraction(row.prepaid, row.started),
      fraction(row.independent, row.started),
      fraction(row.prepaid, row.invited),
    ),
};

type AppliedSection = Exclude<FinalSection, "discovery" | "funding" | "risk">;
export const finalHard: Record<AppliedSection, Build> = {
  ecosystem: (row, i) =>
    i < 5
      ? both(
          p(
            row,
            `The ${row.expected} million VND scheduled payout is compared with ${row.received} million verified in the bank. The processor additionally shows the same ${row.platformFee} million fee twice under one reference; no entry explains the remaining gap. Which two statements belong in the reconciliation note?`,
            `Đối chiếu lịch chuyển ${row.expected} triệu đồng với ${row.received} triệu đã xác minh ở ngân hàng. Báo cáo của đơn vị xử lý còn ghi trùng cùng một khoản phí ${row.platformFee} triệu dưới một mã; không có dòng nào giải thích phần thiếu còn lại. Hai câu nào nên ghi vào biên bản đối soát?`,
          ),
          t(
            `Scheduled less received is ${row.expected - row.received} million VND.`,
            `Số theo lịch cao hơn thực nhận ${row.expected - row.received} triệu đồng.`,
          ),
          t(
            "Use the fee reference once, and leave any remaining difference unresolved until verified.",
            "Tính khoản phí theo mã đúng một lần và để phần chênh còn lại ở trạng thái chưa rõ tới khi xác minh.",
          ),
          t(
            "Treat every scheduled payout as cash in the bank.",
            "Coi mọi khoản trong lịch là tiền đã về ngân hàng.",
          ),
          t(
            "Apply both displays of the same fee to close the difference faster.",
            "Tính cả hai dòng phí trùng để khép chênh nhanh hơn.",
          ),
        )
      : both(
          p(
            row,
            `A third-party payment processor settles storage fees into a cooperative account. The app shows ${row.started} paid flags but independently verifies bank receipts for ${row.independent} transactions. A manager wants the app reported as the party holding customer funds. Which two points belong in the briefing?`,
            `Đơn vị xử lý bên ngoài chuyển tiền phí kho vào tài khoản hợp tác xã. Ứng dụng gắn cờ đã trả cho ${row.started} giao dịch nhưng chỉ xác minh được ${row.independent} khoản vào ngân hàng. Quản lý muốn ghi ứng dụng là bên giữ tiền khách. Hai ý nào nên đưa vào báo cáo?`,
          ),
          t(
            `Report ${row.independent} verified receipts, not all app flags.`,
            `Báo ${row.independent} khoản vào ngân hàng đã xác minh, không dùng hết số cờ trên ứng dụng.`,
          ),
          t(
            "Establish who controls funds from the actual roles and agreements, not the app screen.",
            "Dựa vào vai trò và thỏa thuận thực tế để xác định ai kiểm soát tiền, không dựa vào màn hình.",
          ),
          t(
            "Every flag is equivalent to a verified deposit.",
            "Mỗi cờ tương đương một khoản tiền vào đã xác minh.",
          ),
          t(
            "The app necessarily holds the money because it displays the flag.",
            "Ứng dụng chắc chắn giữ tiền vì hiển thị cờ.",
          ),
        ),
  competition: (row, i) =>
    i < 5
      ? both(
          p(
            row,
            `The current feed costs ${row.platformFee} million VND monthly. An alternative charges ${row.platformFee + 1} million plus ${row.prepaid} million once to migrate. It is the only tested fallback. Ignoring other costs, what are the incremental costs in the first and later months?`,
            `Nguồn dữ liệu hiện tại tốn ${row.platformFee} triệu đồng/tháng. Phương án thay báo giá ${row.platformFee + 1} triệu/tháng, thêm ${row.prepaid} triệu chuyển dữ liệu một lần. Đây là phương án dự phòng duy nhất đã thử. Bỏ qua khoản khác, chi phí tăng thêm ở tháng đầu và các tháng sau là bao nhiêu?`,
          ),
          t(
            `First month: ${row.prepaid + 1} million VND more.`,
            `Tháng đầu: tăng ${row.prepaid + 1} triệu đồng.`,
          ),
          t(
            "Later months: 1 million VND more per month.",
            "Các tháng sau: tăng 1 triệu đồng mỗi tháng.",
          ),
          t(
            "First month: 1 million VND more because moving records has no cash cost.",
            "Tháng đầu: tăng 1 triệu vì chuyển dữ liệu không tốn tiền.",
          ),
          t(
            `Later months: ${row.prepaid + 1} million VND more each month.`,
            `Các tháng sau: tháng nào cũng tăng ${row.prepaid + 1} triệu đồng.`,
          ),
        )
      : both(
          p(
            row,
            `A replacement partner restores ${row.independent} of ${row.started} sample ledgers. One failed ledger blocks payroll reconciliation. The existing data permission covers the incumbent only. The pilot requires every payroll-critical ledger to restore before a real transfer. Which two actions are necessary?`,
            `Bên thay thế khôi phục được ${row.independent}/${row.started} sổ mẫu. Một sổ lỗi làm không đối chiếu được lương. Quyền dùng dữ liệu hiện chỉ áp dụng cho bên cũ. Đợt thử yêu cầu khôi phục đủ sổ thiết yếu cho trả lương trước khi chuyển hồ sơ thật. Hai việc nào cần làm?`,
          ),
          t(
            "Repair and retest the payroll-critical restoration.",
            "Sửa rồi thử lại việc khôi phục sổ thiết yếu cho trả lương.",
          ),
          t(
            "Verify separate authority to transfer the real ledger to the replacement.",
            "Xác minh quyền chuyển sổ thật cho bên thay thế theo quy trình riêng.",
          ),
          t(
            "Treat the overall restore count as a pass for the failed critical ledger.",
            "Dùng tổng số đã khôi phục để coi sổ thiết yếu bị lỗi là đã đạt.",
          ),
          t(
            "Reuse the old permission because the new partner has the same product category.",
            "Dùng quyền cũ vì bên mới cung cấp cùng loại dịch vụ.",
          ),
        ),
  canvas: (row, i) =>
    i < 5
      ? both(
          p(
            row,
            `A storage association brings in ${row.started} sites, ${row.independent} complete a second unassisted reconciliation, and the introduction agreement is non-exclusive. The team claims the association is its durable advantage and all enrolled sites are repeat users. Which two Canvas revisions fit the evidence?`,
            `Hội ngành kho giới thiệu ${row.started} kho; ${row.independent} kho tự đối soát lần hai. Thỏa thuận giới thiệu không độc quyền. Nhóm gọi hội ngành là lợi thế khó bắt chước và coi mọi kho tham gia đều dùng lại. Hai chỉnh sửa nào phù hợp với bằng chứng?`,
          ),
          t(
            "Record the association as an acquisition channel, with durable advantage unproven.",
            "Ghi hội ngành là kênh tiếp cận, chưa chứng minh lợi thế bền vững.",
          ),
          t(
            `Record ${row.independent}/${row.started} as measured repeat completion.`,
            `Ghi ${row.independent}/${row.started} là tỷ lệ hoàn tất lần hai đã đo.`,
          ),
          t(
            "Record every enrolled site as a repeat user.",
            "Tính mọi kho đã tham gia là đã dùng lại.",
          ),
          t(
            "Promise durable preferential access based on a non-exclusive introduction alone.",
            "Khẳng định có quyền tiếp cận ưu tiên lâu dài chỉ dựa vào giới thiệu không độc quyền.",
          ),
        )
      : both(
          p(
            row,
            `The venture wants to test a shorter close-out workflow at ${row.started} sites. It must learn whether faster close-out preserves accounting accuracy. Which two measures should be chosen before the trial?`,
            `Doanh nghiệp muốn thử quy trình chốt sổ ngắn hơn tại ${row.started} kho. Cần biết làm nhanh hơn có giữ được độ chính xác không. Trước khi thử, nên chọn hai chỉ số nào?`,
          ),
          t(
            "Time to complete a comparable reconciliation.",
            "Thời gian hoàn tất một lượt đối soát có thể so sánh.",
          ),
          t(
            "The share of checked balances with a verified discrepancy as a guardrail.",
            "Tỷ lệ số dư có sai lệch đã xác minh làm ngưỡng bảo vệ chất lượng.",
          ),
          t(
            "Only positive reactions during the launch meeting.",
            "Chỉ đếm phản ứng tích cực trong buổi giới thiệu.",
          ),
          t(
            "The number of pages on the sales site, regardless of balances.",
            "Số trang trên website bán hàng, không cần xét số dư.",
          ),
        ),
  economics: (row, i) => {
    const contribution = row.monthlyPrice - row.unitCost - row.unitSupport;
    if (i < 5) {
      const breakEven = Math.ceil((row.fixed * 1000) / contribution);
      return both(
        p(
          row,
          `Monthly price is ${row.monthlyPrice} thousand VND per site, serving it costs ${row.unitCost} thousand, and support costs ${row.unitSupport} thousand. Fixed costs total ${row.fixed} million VND. Under these constant cost assumptions, which two results follow?`,
          `Giá tháng là ${row.monthlyPrice} nghìn đồng mỗi kho, chi phí phục vụ ${row.unitCost} nghìn, hỗ trợ ${row.unitSupport} nghìn. Tổng chi phí cố định là ${row.fixed} triệu đồng. Nếu chi phí giữ nguyên theo giả định này, hai kết quả nào đúng?`,
        ),
        t(
          `Contribution is ${contribution} thousand VND per site.`,
          `Mức đóng góp là ${contribution} nghìn đồng mỗi kho.`,
        ),
        t(
          `At least ${breakEven} paying sites cover fixed costs.`,
          `Cần ít nhất ${breakEven} kho trả tiền để bù chi cố định.`,
        ),
        t(
          `Contribution is ${row.monthlyPrice - row.unitCost} thousand VND per site because support is excluded.`,
          `Mức đóng góp là ${row.monthlyPrice - row.unitCost} nghìn mỗi kho vì bỏ chi hỗ trợ.`,
        ),
        t(
          `${breakEven - 1} paying sites already cover fixed costs.`,
          `${breakEven - 1} kho trả tiền đã bù được chi cố định.`,
        ),
      );
    }
    const minimum = 12;
    const current = row.cashBeforeDebt - row.scheduledDebt;
    return both(
      p(
        row,
        `After operations but before a scheduled payment this week, spendable cash is ${row.cashBeforeDebt} million VND. The payment of ${row.scheduledDebt} million clears this week. A collected invoice will add ${row.laterTranche} million next week. No other cash moves; the floor is ${minimum} million. Which two results should appear in the weekly cash table?`,
        `Sau thu chi vận hành nhưng trước kỳ trả tuần này, còn ${row.cashBeforeDebt} triệu đồng dùng được. Khoản phải trả ${row.scheduledDebt} triệu được trừ trong tuần này. Tuần sau mới thu thêm ${row.laterTranche} triệu từ hóa đơn. Không có thu chi khác, cần giữ tối thiểu ${minimum} triệu. Hai kết quả nào cần ghi vào bảng tiền mặt theo tuần?`,
      ),
      t(
        `This week's floor is missed by ${minimum - current} million VND.`,
        `Tuần này thiếu ${minimum - current} triệu đồng so với dự phòng.`,
      ),
      t(
        `With no bridge, next week's closing balance is ${current + row.laterTranche} million VND.`,
        `Nếu không có khoản bù tạm, cuối tuần sau còn ${current + row.laterTranche} triệu đồng.`,
      ),
      t(
        "Count next week's collection in this week's close.",
        "Tính tiền thu tuần sau vào số dư cuối tuần này.",
      ),
      t(
        "Report no early shortage when next week's total exceeds the floor.",
        "Ghi tuần này không thiếu nếu số cuối tuần sau cao hơn dự phòng.",
      ),
    );
  },
  underwriting: (row, i) => {
    const passes = 5 * row.cashBeforeDebt >= 6 * row.scheduledDebt;
    const pass = t(
      "Forward to independent review; this is not approval or disbursement.",
      "Chuyển rà soát độc lập; chưa phải duyệt hoặc giải ngân.",
    );
    const hold = t(
      "Do not advance: the unrounded capacity measure is below 1.20.",
      "Không chuyển tiếp: hệ số chưa làm tròn dưới 1,20.",
    );
    if (i < 5)
      return both(
        p(
          row,
          `Authorized records are complete; stressed available cash before debt service is ${row.cashBeforeDebt} million VND across the month and total scheduled payments are ${row.scheduledDebt} million for that same month. Policy requires at least 1.20 and all other screens pass. Which two lines belong in the decision log?`,
          `Hồ sơ được phép dùng và đã đủ. Trong tháng bất lợi, tiền dùng được trước trả nợ là ${row.cashBeforeDebt} triệu đồng, tổng phải trả cùng tháng là ${row.scheduledDebt} triệu. Quy tắc cần hệ số ít nhất 1,20 và mọi bước khác đều đạt. Hai dòng nào nên ghi vào sổ quyết định?`,
        ),
        t(
          `The capacity ratio uses ${row.cashBeforeDebt}/${row.scheduledDebt}.`,
          `Hệ số trả nợ tính theo ${row.cashBeforeDebt}/${row.scheduledDebt}.`,
        ),
        passes ? pass : hold,
        t(
          `The capacity ratio uses ${row.scheduledDebt}/${row.cashBeforeDebt}.`,
          `Hệ số trả nợ tính theo ${row.scheduledDebt}/${row.cashBeforeDebt}.`,
        ),
        passes ? hold : pass,
      );
    const newTotal = row.outstanding - row.elsewhereRepayment;
    return both(
      p(
        row,
        `The connected exposure cap is 33%. Outstanding credit is ${row.outstanding} million VND, of which ${row.linked} million is connected to one shared buyer. Before an otherwise eligible request can advance, another borrower outside that group repays ${row.elsewhereRepayment} million principal. Linked balances are unchanged. Assess the current snapshot before adding any new exposure. Which two conclusions follow?`,
        `Trần dư nợ liên quan là 33%. Tổng dư nợ ${row.outstanding} triệu đồng, gồm ${row.linked} triệu gắn với cùng một bên mua. Trước khi chuyển hồ sơ vốn đã qua các bước khác, nhóm không liên quan trả ${row.elsewhereRepayment} triệu tiền gốc. Dư nợ nhóm liên quan không đổi. Xét danh mục hiện tại trước khi cộng khoản mới. Hai kết luận nào đúng?`,
      ),
      t(
        `Current concentration is ${row.linked}/${newTotal}.`,
        `Tỷ trọng hiện tại là ${row.linked}/${newTotal}.`,
      ),
      t(
        "The updated share already exceeds the cap; flag it before advancing new commitments.",
        "Tỷ trọng mới đã vượt trần; báo vi phạm trước khi chuyển cam kết mới.",
      ),
      t(
        `Current concentration uses the previous total: ${row.linked}/${row.outstanding}.`,
        `Tỷ trọng hiện tại dùng tổng cũ: ${row.linked}/${row.outstanding}.`,
      ),
      t(
        "No check is needed because repayments always reduce concentration.",
        "Không cần kiểm vì cứ trả nợ là tỷ trọng tập trung giảm.",
      ),
    );
  },
};

export function finalBank(
  section: FinalSection,
  match: readonly Pair[],
  diagnose: readonly Pair[],
): Bank {
  const usesDiagnosis =
    section === "discovery" || section === "funding" || section === "risk";
  return {
    easy: [
      {
        key: `${section}-cooperative`,
        cases: finalCases.map(finalEasy[section]),
      },
    ],
    medium: [],
    hard: usesDiagnosis
      ? []
      : [
          {
            key: `${section}-decisions`,
            cases: finalCases.map(finalHard[section]),
          },
        ],
    match,
    diagnose,
  };
}

export { pair };
