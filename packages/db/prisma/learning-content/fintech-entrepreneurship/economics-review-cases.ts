import { both, one } from "../large-scale-data-analytics/review-builder";
import { t } from "./model";

const en = new Intl.NumberFormat("en-US");
const vi = new Intl.NumberFormat("vi-VN");
const amount = (n: number) =>
  t(`${en.format(n)} VND.`, `${vi.format(n)} đồng.`);

export const economicsEasyCases = [
  {
    key: "find-unit-contribution",
    cases: [
      [195_000, 83_000],
      [280_000, 121_000],
      [145_000, 44_000],
      [232_000, 136_000],
      [167_000, 115_000],
    ].map(([price = 0, variable = 0]) =>
      one(
        t(
          `A monthly plan earns ${en.format(price)} VND per paying shop before variable service cost of ${en.format(variable)} VND. What is contribution per paying shop-month before fixed costs?`,
          `Gói tháng ghi nhận ${vi.format(price)} đồng trên mỗi quầy trả phí, trước chi phí phục vụ biến đổi ${vi.format(variable)} đồng. Biên đóng góp mỗi quầy mỗi tháng trước chi phí cố định là bao nhiêu?`,
        ),
        amount(price - variable),
        amount(price),
        amount(variable),
        amount(price + variable),
      ),
    ),
  },
  {
    key: "calculate-churn-from-the-original-cohort",
    cases: [
      [40, 5, 9],
      [25, 4, 5],
      [50, 6, 14],
      [32, 3, 8],
      [80, 15, 20],
    ].map(([eligible = 0, left = 0, arrivals = 0]) =>
      one(
        t(
          `Of ${eligible} shops eligible to renew this month, ${left} leave. Another ${arrivals} shops pay for the first time. Which calculation gives churn in the original group?`,
          `Trong ${eligible} quầy đến kỳ gia hạn tháng này, có ${left} quầy rời đi. Có thêm ${arrivals} quầy khác trả tiền lần đầu. Phép tính nào cho tỷ lệ rời đi của nhóm ban đầu?`,
        ),
        t(`${left}/${eligible}`, `${left}/${eligible}`),
        t(
          `${left}/${eligible + arrivals - left}`,
          `${left}/${eligible + arrivals - left}`,
        ),
        t(`${arrivals}/${eligible}`, `${arrivals}/${eligible}`),
        t(`${eligible - left}/${eligible}`, `${eligible - left}/${eligible}`),
      ),
    ),
  },
  {
    key: "read-a-dated-cash-balance",
    cases: [
      [16_000_000, 11_000_000, 8_000_000],
      [34_000_000, 30_000_000, 16_000_000],
      [27_000_000, 14_000_000, 11_000_000],
      [19_000_000, 15_000_000, 6_000_000],
      [52_000_000, 36_000_000, 25_000_000],
    ].map(([opening = 0, bill = 0, receipt = 0]) =>
      one(
        t(
          `The venture starts Monday with ${en.format(opening)} VND available. It pays a bill of ${en.format(bill)} VND on Tuesday and receives ${en.format(receipt)} VND on Friday. What can it spend just after the Tuesday bill, assuming no other flows?`,
          `Đầu thứ Hai dự án có ${vi.format(opening)} đồng được dùng. Thứ Ba trả hóa đơn ${vi.format(bill)} đồng, thứ Sáu thu ${vi.format(receipt)} đồng. Không có dòng tiền khác, ngay sau khi trả hóa đơn thứ Ba còn bao nhiêu tiền dùng được?`,
        ),
        amount(opening - bill),
        amount(opening - bill + receipt),
        amount(opening + receipt),
        amount(opening),
      ),
    ),
  },
];

export const economicsMediumCases = [
  {
    key: "reconcile-earned-fees-and-attempt-costs",
    cases: [
      [200_000_000, 20_000_000, 10, 6, 120, 1200],
      [300_000_000, 45_000_000, 8, 4, 150, 1000],
      [450_000_000, 70_000_000, 9, 6, 130, 1500],
      [250_000_000, 35_000_000, 12, 7, 90, 1600],
    ].map(
      ([
        volume = 0,
        reversed = 0,
        seller = 0,
        provider = 0,
        fails = 0,
        flat = 0,
      ]) => {
        const fee = (volume / 1000) * seller;
        const variable = (volume / 1000) * provider + fails * flat;
        return both(
          t(
            `Completed payments total ${en.format(volume)} VND; ${en.format(reversed)} VND reversed before fees were earned. Fees are ${seller / 10}% of completed value. Provider charges are ${provider / 10}% of the same value and ${en.format(flat)} VND per failed attempt. There were ${fails} failures. Which two amounts are correct?`,
            `Giá trị thanh toán hoàn tất là ${vi.format(volume)} đồng; ${vi.format(reversed)} đồng bị đảo trước khi có doanh thu phí. Dự án hưởng ${vi.format(seller / 10)}% của giá trị hoàn tất. Nhà cung cấp thu ${vi.format(provider / 10)}% trên cùng số đó và ${vi.format(flat)} đồng mỗi lượt thất bại. Có ${fails} lượt thất bại. Hai số nào đúng?`,
          ),
          t(
            `Earned fee revenue: ${en.format(fee)} VND.`,
            `Doanh thu phí: ${vi.format(fee)} đồng.`,
          ),
          t(
            `Contribution before fixed costs: ${en.format(fee - variable)} VND.`,
            `Biên đóng góp trước chi phí cố định: ${vi.format(fee - variable)} đồng.`,
          ),
          t(
            `Earned fee revenue: ${en.format(((volume + reversed) / 1000) * seller)} VND.`,
            `Doanh thu phí: ${vi.format(((volume + reversed) / 1000) * seller)} đồng.`,
          ),
          t(
            `Contribution before fixed costs: ${en.format(fee - (volume / 1000) * provider)} VND.`,
            `Biên đóng góp trước chi phí cố định: ${vi.format(fee - (volume / 1000) * provider)} đồng.`,
          ),
        );
      },
    ),
  },
  {
    key: "bridge-account-growth-and-reach",
    cases: [
      [70, 12, 3, 76, 5],
      [115, 14, 6, 138, 4],
      [82, 9, 2, 90, 6],
      [124, 22, 5, 145, 8],
    ].map(([begin = 0, lost = 0, back = 0, target = 0, reachPerBuyer = 0]) => {
      const newPaid = target - (begin - lost + back);
      return both(
        t(
          `A paid base starts at ${begin}, loses ${lost}, and regains ${back} previously lapsed accounts. The target is ${target}. Suppose one new buyer is expected per ${reachPerBuyer} comparable eligible prospects reached. Which pair describes the target?`,
          `Đầu kỳ có ${begin} tài khoản trả phí, mất ${lost} và có ${back} tài khoản ngừng từ trước quay lại. Mục tiêu là ${target}. Giả sử cứ tiếp cận ${reachPerBuyer} khách tiềm năng đủ điều kiện tương đương thì có một khách mới trả tiền. Cặp thông tin nào mô tả đúng mục tiêu?`,
        ),
        t(
          `Need ${newPaid} new first-time buyers.`,
          `Cần ${newPaid} khách mới trả lần đầu.`,
        ),
        t(
          `Reach approximately ${newPaid * reachPerBuyer} eligible prospects if conversion holds.`,
          `Cần tiếp cận khoảng ${newPaid * reachPerBuyer} khách đủ điều kiện nếu tỷ lệ chuyển đổi giữ nguyên.`,
        ),
        t(
          `Need only ${target - begin} new first-time buyers.`,
          `Chỉ cần ${target - begin} khách mới trả lần đầu.`,
        ),
        t(
          `Reach ${(target - begin) * reachPerBuyer} eligible prospects, regardless of churn.`,
          `Chỉ cần tiếp cận ${(target - begin) * reachPerBuyer} khách đủ điều kiện, bất kể số rời đi.`,
        ),
      );
    }),
  },
  {
    key: "compare-composition-at-fixed-count",
    cases: [
      [40, 20, 5, 60_000, 95_000],
      [72, 18, 8, 52_000, 113_000],
      [36, 64, 12, 100_000, 171_000],
      [29, 54, 15, 81_000, 129_000],
    ].map(
      ([low = 0, high = 0, switchers = 0, lowMargin = 0, highMargin = 0]) => {
        const original = low * lowMargin + high * highMargin;
        const change = switchers * (highMargin - lowMargin);
        return both(
          t(
            `There are ${low} Basic and ${high} Plus accounts. Their monthly contributions are ${en.format(lowMargin)} and ${en.format(highMargin)} VND respectively. Then ${switchers} Plus accounts downgrade to Basic with no other change. Which two amounts are correct?`,
            `Có ${low} tài khoản Cơ bản và ${high} Nâng cao, đóng góp tháng mỗi tài khoản lần lượt ${vi.format(lowMargin)} và ${vi.format(highMargin)} đồng. Sau đó ${switchers} tài khoản Nâng cao xuống Cơ bản, không có thay đổi khác. Hai số nào đúng?`,
          ),
          t(
            `Original contribution: ${en.format(original)} VND.`,
            `Đóng góp ban đầu: ${vi.format(original)} đồng.`,
          ),
          t(
            `New contribution is lower by ${en.format(change)} VND.`,
            `Đóng góp mới thấp hơn ${vi.format(change)} đồng.`,
          ),
          t(
            `New contribution is lower by ${en.format(switchers * highMargin)} VND.`,
            `Đóng góp mới thấp hơn ${vi.format(switchers * highMargin)} đồng.`,
          ),
          t(
            "New contribution is unchanged because subscriber count is unchanged.",
            "Đóng góp mới giữ nguyên vì số khách không đổi.",
          ),
        );
      },
    ),
  },
  {
    key: "compare-reserve-with-the-due-date",
    cases: [
      [18, 14, 6, 9],
      [38, 31, 12, 16],
      [24, 19, 10, 12],
      [45, 39, 9, 13],
    ].map(([opening = 0, payroll = 0, reserve = 0, receipt = 0]) =>
      both(
        t(
          `Figures are million VND. Start with ${opening}, pay ${payroll} on Tuesday, and receive ${receipt} on Thursday, with a reserve of ${reserve} required throughout. Which two calculations matter?`,
          `Đơn vị triệu đồng. Đầu kỳ có ${opening}, thứ Ba chi ${payroll}, thứ Năm thu ${receipt}, phải giữ dự phòng ${reserve} suốt kỳ. Hai phép tính nào đúng?`,
        ),
        t(
          `Tuesday leaves ${opening - payroll} million, breaching the reserve by ${reserve - opening + payroll} million.`,
          `Thứ Ba còn ${opening - payroll} triệu, thiếu ${reserve - opening + payroll} triệu so với dự phòng.`,
        ),
        t(
          `Thursday would close at ${opening - payroll + receipt} million if the receipt arrives.`,
          `Cuối thứ Năm sẽ còn ${opening - payroll + receipt} triệu nếu tiền về đúng hẹn.`,
        ),
        t(
          "The Thursday receipt covers payroll at the Tuesday cutoff.",
          "Khoản thu thứ Năm bù tiền chi tại mốc thứ Ba.",
        ),
        t(
          "There is no breach because the Tuesday balance remains positive.",
          "Không vi phạm vì thứ Ba số dư vẫn dương.",
        ),
      ),
    ),
  },
];

export const economicsHardCases = [
  {
    key: "price-a-discount-against-a-baseline-with-capacity",
    cases: [
      [60, 210_000, 180_000, 85_000, 330_000, 78],
      [70, 190_000, 155_000, 72_000, 240_000, 99],
      [84, 205_000, 190_000, 105_000, 360_000, 100],
      [55, 240_000, 205_000, 125_000, 320_000, 79],
    ].map(
      ([
        prior = 0,
        normal = 0,
        reduced = 0,
        cost = 0,
        campaign = 0,
        capacity = 0,
      ]) => {
        const baseline = prior * (normal - cost);
        const needed = Math.ceil((baseline + campaign) / (reduced - cost));
        const atCap = capacity * (reduced - cost) - campaign;
        return both(
          t(
            `Baseline sells ${prior} units at ${en.format(normal)} VND. The promotion would price every sale at ${en.format(reduced)} VND, with ${en.format(cost)} VND variable cost in either case and ${en.format(campaign)} VND extra campaign expense. Current capacity is ${capacity} units. What two facts should the decision record?`,
            `Cơ sở bán ${prior} đơn vị giá ${vi.format(normal)} đồng. Khuyến mãi áp giá ${vi.format(reduced)} đồng cho mọi đơn; cả hai trường hợp tốn chi phí biến đổi ${vi.format(cost)} đồng và chiến dịch tốn thêm ${vi.format(campaign)} đồng. Công suất hiện là ${capacity} đơn vị. Hai thông tin nào nên ghi khi quyết định?`,
          ),
          t(
            `Matching the baseline takes ${needed} units before considering a new capacity band.`,
            `Để bằng cơ sở cần ${needed} đơn vị trước khi xét công suất mới.`,
          ),
          t(
            `At the current capacity, the result is short of baseline by ${en.format(baseline - atCap)} VND.`,
            `Ở công suất hiện tại, kết quả còn thiếu ${vi.format(baseline - atCap)} đồng so với cơ sở.`,
          ),
          t(
            `Subtract the campaign expense from the baseline target before dividing by the new unit margin.`,
            `Trừ chi chiến dịch khỏi mục tiêu cơ sở trước khi chia cho biên mỗi đơn vị mới.`,
          ),
          t(
            "Reaching the capacity ceiling is enough to match the baseline under this proposal.",
            "Bán đến trần công suất đã đủ để bằng kết quả cơ sở trong đề nghị này.",
          ),
        );
      },
    ),
  },
  {
    key: "choose-between-mix-and-headline-growth",
    cases: [
      [2, 1, 48_000, 132_000, 9_500_000, 115],
      [3, 1, 40_000, 99_000, 8_960_000, 150],
      [1, 1, 63_000, 126_000, 11_200_000, 100],
      [4, 1, 59_000, 156_000, 11_700_000, 140],
    ].map(([low = 0, high = 0, cLow = 0, cHigh = 0, fixed = 0, cap = 0]) => {
      const group = low + high;
      const groupContribution = low * cLow + high * cHigh;
      const target = Math.ceil(fixed / groupContribution) * group;
      const atCapacity = Math.floor(cap / group) * group;
      return both(
        t(
          `An exact ${low} Basic to ${high} Plus mix is maintained in complete groups. Monthly contributions are ${en.format(cLow)} and ${en.format(cHigh)} VND, fixed costs are ${en.format(fixed)} VND, and capacity is ${cap} accounts. Which two conclusions follow?`,
          `Giữ đúng cơ cấu ${low} Cơ bản và ${high} Nâng cao theo từng nhóm đủ. Đóng góp tháng là ${vi.format(cLow)} và ${vi.format(cHigh)} đồng, chi phí cố định ${vi.format(fixed)} đồng, công suất ${cap} tài khoản. Hai kết luận nào đúng?`,
        ),
        t(
          `The exact-mix break-even target is ${target} accounts.`,
          `Hòa vốn theo đúng cơ cấu cần ${target} tài khoản.`,
        ),
        t(
          `Only ${atCapacity} accounts fit in complete groups within current capacity, so this plan cannot break even there.`,
          `Trong công suất hiện tại chỉ ghép được nhóm đủ cho ${atCapacity} tài khoản, nên không đạt hòa vốn theo phương án này.`,
        ),
        t(
          "Round the required number of groups down to avoid raising capacity.",
          "Làm tròn xuống số nhóm cần có để khỏi tăng công suất.",
        ),
        t(
          "Use the Plus contribution for every account because it is the larger amount.",
          "Dùng biên gói Nâng cao cho mọi tài khoản vì đó là số lớn hơn.",
        ),
      );
    }),
  },
  {
    key: "recheck-two-support-bands",
    cases: [
      [80, 125, 96_000, 7_200_000, 11_700_000],
      [110, 170, 105_000, 10_920_000, 15_100_000],
      [95, 150, 87_000, 7_600_000, 12_800_000],
      [145, 210, 120_000, 16_900_000, 23_800_000],
    ].map(
      ([threshold = 0, ceiling = 0, margin = 0, fixedA = 0, fixedB = 0]) => {
        const operating = (threshold + 1) * margin - fixedB;
        const breakEven = Math.ceil(fixedB / margin);
        return both(
          t(
            `The lower support band runs through ${threshold} accounts and costs ${en.format(fixedA)} VND. Above it, through ${ceiling}, full fixed cost is ${en.format(fixedB)} VND. Contribution is ${en.format(margin)} VND per account. Which two results apply just after the capacity jump?`,
            `Dải hỗ trợ thấp đến ${threshold} tài khoản, chi ${vi.format(fixedA)} đồng. Cao hơn đến ${ceiling} tài khoản, tổng cố định ${vi.format(fixedB)} đồng. Đóng góp mỗi tài khoản ${vi.format(margin)} đồng. Hai kết quả nào đúng ngay khi sang dải cao?`,
          ),
          t(
            `At ${threshold + 1} accounts the operating result is ${en.format(operating)} VND.`,
            `Ở ${threshold + 1} tài khoản, kết quả là ${vi.format(operating)} đồng.`,
          ),
          t(
            `The earliest break-even in this higher band is ${breakEven} accounts.`,
            `Hòa vốn sớm nhất trong dải cao là ${breakEven} tài khoản.`,
          ),
          t(
            `At ${threshold + 1}, fixed costs remain ${en.format(fixedA)} VND.`,
            `Ở ${threshold + 1}, chi phí cố định vẫn là ${vi.format(fixedA)} đồng.`,
          ),
          t(
            "The two full fixed costs should be added to determine the new band total.",
            "Cộng hai mức cố định đầy đủ để ra tổng của dải mới.",
          ),
        );
      },
    ),
  },
  {
    key: "update-payback-with-observed-retention",
    cases: [
      [12, 8, 5, 70_000, 1_850_000],
      [16, 9, 7, 90_000, 2_800_000],
      [9, 7, 5, 80_000, 1_610_000],
      [14, 6, 5, 105_000, 2_400_000],
    ].map(([first = 0, second = 0, third = 0, margin = 0, spend = 0]) => {
      const cumulative = (first + second + third) * margin;
      return both(
        t(
          `One cohort costs ${en.format(spend)} VND to acquire. The original group has ${first}, ${second}, then ${third} active customers at three successive monthly cutoffs; assume these counts are the billable units for the respective months, at ${en.format(margin)} VND contribution each. Which two observations follow?`,
          `Chi ${vi.format(spend)} đồng để tìm một nhóm khách. Tại ba mốc tháng liên tiếp, nhóm gốc còn ${first}, ${second}, rồi ${third} khách đang dùng; giả sử đó là số đơn vị tính phí ở từng tháng, mỗi đơn vị đóng góp ${vi.format(margin)} đồng. Hai nhận định nào đúng?`,
        ),
        t(
          `Cumulative contribution through month three is ${en.format(cumulative)} VND.`,
          `Đóng góp lũy kế đến tháng ba là ${vi.format(cumulative)} đồng.`,
        ),
        cumulative >= spend
          ? t(
              "Acquisition spend is recovered on a contribution basis in month three, not proof of dated cash collection.",
              "Thu hồi chi phí tìm khách theo biên đóng góp ở tháng ba, chưa chứng minh tiền đã về đúng ngày.",
            )
          : t(
              `Acquisition cost is not yet recovered; ${en.format(spend - cumulative)} VND remains uncovered.`,
              `Chưa thu hồi đủ chi phí tìm khách; còn thiếu ${vi.format(spend - cumulative)} đồng.`,
            ),
        t(
          `Cumulative contribution is ${en.format(first * 3 * margin)} VND because the starting count remains billable for all periods.`,
          `Đóng góp lũy kế là ${vi.format(first * 3 * margin)} đồng vì số đầu kỳ luôn được tính phí cả ba tháng.`,
        ),
        t(
          "Replace customers who left with an unrelated cohort to infer this cohort's payback.",
          "Thay khách rời đi bằng nhóm khác để suy thời gian thu hồi của nhóm này.",
        ),
      );
    }),
  },
];
