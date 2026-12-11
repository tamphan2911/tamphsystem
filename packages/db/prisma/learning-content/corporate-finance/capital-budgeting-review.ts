import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Bank,
  type Pair,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { financeBudgetId } from "./capital-budgeting";

const contexts = [
  [p("a bakery", "một tiệm bánh"), 100, 40, 24, 8, 10],
  [p("a printing shop", "một xưởng in"), 130, 48, 30, 12, 12],
  [p("a repair depot", "một trạm sửa chữa"), 150, 60, 40, 15, 9],
  [p("a packaging supplier", "một cơ sở cung cấp bao bì"), 160, 56, 35, 16, 11],
  [
    p("a cold-storage operator", "một đơn vị vận hành kho lạnh"),
    180,
    70,
    45,
    20,
    8,
  ],
] as const;
const money = (n: number) => p(n.toFixed(2), n.toFixed(2).replace(".", ","));

const match: Pair[] = [
  [
    p(
      "The project has an NPV of +12 million VND",
      "Dự án có NPV +12 triệu đồng",
    ),
    p(
      "The forecast adds that much value at the comparison date and stated rate",
      "Dự báo tạo thêm bấy nhiêu giá trị tại ngày so sánh theo lãi suất đã nêu",
    ),
  ],
  [
    p(
      "Cumulative undiscounted cash first covers the initial outlay at year 3",
      "Dòng tiền lũy kế chưa chiết khấu lần đầu bù đủ khoản chi ban đầu ở năm 3",
    ),
    p("Year 3 is the simple payback date", "Năm 3 là mốc hoàn vốn đơn giản"),
  ],
  [
    p(
      "The discount rate makes a project's NPV zero",
      "Tỷ lệ chiết khấu làm NPV của dự án bằng 0",
    ),
    p(
      "This is a root of the project's IRR equation",
      "Đây là một nghiệm của phương trình IRR",
    ),
  ],
  [
    p(
      "An independent analyst was paid last year and cannot refund the fee",
      "Đã trả phí phân tích năm trước, không thể lấy lại",
    ),
    p(
      "The amount is the same with and without approval",
      "Khoản này không đổi dù có duyệt dự án hay không",
    ),
  ],
  [
    p(
      "A potential tenant would pay rent if the project did not occupy the site",
      "Có bên sẽ trả tiền thuê nếu dự án không dùng mặt bằng",
    ),
    p(
      "The lost rental benefit is an opportunity cost",
      "Lợi ích từ tiền thuê bị mất là chi phí cơ hội",
    ),
  ],
  [
    p(
      "A project collects receivables and sells remaining operating stock at closing",
      "Khi kết thúc, dự án thu tiền phải thu và bán tồn kho còn lại",
    ),
    p(
      "Net amounts realized and not counted elsewhere can be terminal working capital recovery",
      "Tiền ròng thu được, nếu chưa tính nơi khác, có thể ghi là vốn lưu động thu hồi cuối kỳ",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "The manager subtracts the installation cost today and includes it as the first value inside NPV()",
      "Quản lý trừ tiền lắp đặt hôm nay rồi đưa khoản đó làm giá trị đầu tiên trong hàm NPV()",
    ),
    p(
      "Put time zero outside the ordinary NPV function exactly once",
      "Đưa dòng tiền kỳ 0 ra ngoài hàm NPV thông thường và chỉ tính một lần",
    ),
  ],
  [
    p(
      "Two mutually exclusive proposals are ranked by percentage return only",
      "Xếp hạng hai dự án loại trừ nhau chỉ theo tỷ suất sinh lời",
    ),
    p(
      "Choose by comparable NPV among feasible alternatives",
      "Chọn theo NPV tính trên cùng cơ sở trong các phương án khả thi",
    ),
  ],
  [
    p(
      "A year-four cleanup charge follows three years of receipts and the solver displays one IRR",
      "Phải chi xử lý ở năm 4 sau ba năm thu tiền và phần mềm báo một IRR",
    ),
    p(
      "Check the NPV profile and evaluate NPV at the required rate",
      "Kiểm tra đồ thị NPV theo lãi suất và tính NPV tại tỷ suất yêu cầu",
    ),
  ],
  [
    p(
      "The keep-old case has a year-three sale, but the forecast shows only the new asset's terminal sale",
      "Phương án giữ máy cũ bán máy ở năm 3 nhưng dự báo chỉ có khoản bán máy mới cuối kỳ",
    ),
    p(
      "Subtract the old asset's after-tax terminal proceeds in the incremental comparison",
      "Trừ tiền bán máy cũ sau thuế cuối kỳ khi lập phần chênh lệch",
    ),
  ],
  [
    p(
      "Inventory of 16 is needed at launch and then held constant, but the model subtracts 16 in every year",
      "Cần tồn kho 16 lúc bắt đầu và giữ nguyên, nhưng mô hình trừ 16 mỗi năm",
    ),
    p(
      "Subtract changes rather than repeated levels of working capital",
      "Trừ mức thay đổi vốn lưu động, không trừ lặp lại cùng một số dư",
    ),
  ],
  [
    p(
      "Interest is deducted from operating cash, then discounted at a project rate that reflects funding cost",
      "Đã trừ lãi vay khỏi dòng tiền hoạt động rồi dùng tỷ lệ dự án đã phản ánh chi phí vốn",
    ),
    p(
      "Use pre-financing project flows for that discount rate and check funding separately",
      "Dùng dòng tiền dự án trước tài trợ với tỷ lệ đó, xét nguồn vốn riêng",
    ),
  ],
];

const bank: Bank = {
  match,
  diagnose,
  easy: [
    {
      key: "npv",
      cases: contexts.map(([site, cost, , , , r]) => {
        const inflow = cost + 24;
        return one(
          p(
            `At ${site[0]}, a project pays ${cost} million VND today and receives ${inflow} at the end of year 1. What is its NPV at ${r}%? Round to two decimals.`,
            `Tại ${site[1]}, dự án chi ${cost} triệu đồng hôm nay và thu ${inflow} cuối năm 1. NPV tại ${r}% là bao nhiêu? Làm tròn hai chữ số thập phân.`,
          ),
          money(inflow / (1 + r / 100) - cost),
          money(inflow - cost),
          money((inflow - cost) / (1 + r / 100)),
          money(inflow / (1 + r / 100)),
        );
      }),
    },
    {
      key: "sunk-or-avoidable",
      cases: contexts.map(([site, , cash, dep]) =>
        one(
          p(
            `At ${site[0]}, an old design fee of ${dep} million VND is nonrefundable whether or not new equipment is bought. Signing today would require a new fee of ${cash}. Which belongs in the initial project flow?`,
            `Tại ${site[1]}, phí thiết kế cũ ${dep} triệu đồng không hoàn lại dù có mua thiết bị mới hay không. Nếu ký hôm nay thì trả thêm ${cash}. Khoản nào thuộc dòng tiền ban đầu của dự án?`,
          ),
          p(`Subtract ${cash} only`, `Chỉ trừ ${cash}`),
          p(`Subtract ${dep} only`, `Chỉ trừ ${dep}`),
          p(`Subtract ${cash + dep}`, `Trừ ${cash + dep}`),
          p("Subtract neither amount", "Không trừ khoản nào"),
        ),
      ),
    },
    {
      key: "simple-payback",
      cases: contexts.map(([site, cost, cash]) => {
        const recovery = Math.ceil(cost / cash);
        return one(
          p(
            `At ${site[0]}, a project costs ${cost} million VND and pays ${cash} at each of five year-ends. When is the first date simple payback is reached?`,
            `Tại ${site[1]}, dự án chi ${cost} triệu đồng lúc đầu và thu ${cash} vào cuối mỗi năm trong năm năm. Lần đầu hoàn vốn đơn giản là cuối năm nào?`,
          ),
          ...([recovery, recovery - 1, recovery + 1, 5].map((y) =>
            p(`End of year ${y}`, `Cuối năm ${y}`),
          ) as [Pair[0], Pair[0], Pair[0], Pair[0]]),
        );
      }),
    },
    {
      key: "capital-timing",
      cases: contexts.map(([site, , , wc, recovered]) =>
        one(
          p(
            `At ${site[0]}, a project needs ${wc} million VND in operating working capital at signing and realizes only ${recovered} at closing. There are no other changes. What amounts enter the timeline?`,
            `Tại ${site[1]}, dự án cần ${wc} triệu đồng vốn lưu động hoạt động lúc ký và chỉ thu hồi được ${recovered} lúc kết thúc. Không có thay đổi khác. Ghi số nào trên trục thời gian?`,
          ),
          p(
            `−${wc} initially; +${recovered} at exit`,
            `−${wc} ban đầu; +${recovered} cuối kỳ`,
          ),
          p(
            `−${wc} initially; +${wc} at exit`,
            `−${wc} ban đầu; +${wc} cuối kỳ`,
          ),
          p(
            `−${recovered} initially; +${wc} at exit`,
            `−${recovered} ban đầu; +${wc} cuối kỳ`,
          ),
          p(`−${wc} in every operating period`, `−${wc} ở mỗi kỳ vận hành`),
        ),
      ),
    },
  ],
  medium: [
    {
      key: "foregone-rent",
      cases: contexts.map(([site, , cash, cost, rent]) =>
        both(
          p(
            `At ${site[0]}, the project has a pre-tax contribution of ${cash} from sales after variable costs, gives up ${rent} of pre-tax rent, and is allocated ${cost} of unchanged building overhead. Which two entries are incremental, before tax?`,
            `Tại ${site[1]}, dự án đem lại ${cash} doanh thu trừ biến phí trước thuế, mất ${rent} tiền thuê trước thuế và được phân bổ ${cost} chi phí chung của tòa nhà dù tổng chi phí không đổi. Hai khoản nào làm dòng tiền trước thuế thay đổi?`,
          ),
          p(
            `Add ${cash} from the sales contribution`,
            `Cộng ${cash} từ phần doanh thu trừ biến phí`,
          ),
          p(`Subtract ${rent} in forgone rent`, `Trừ ${rent} tiền thuê bị mất`),
          p(
            `Subtract ${cost} of existing overhead`,
            `Trừ ${cost} chi phí chung hiện có`,
          ),
          p(
            `Add ${rent} as rent earned by the project`,
            `Cộng ${rent} như tiền thuê do dự án tạo ra`,
          ),
        ),
      ),
    },
    {
      key: "payback-gap",
      cases: contexts.map(([site, cost, cash]) =>
        both(
          p(
            `At ${site[0]}, the initial outlay is ${cost}, and ${cash} arrives at each year-end until year 4. A large cleanup charge is due in year 5, after first recovery. Which two statements about the methods are right?`,
            `Tại ${site[1]}, dự án chi ${cost} ban đầu rồi thu ${cash} mỗi cuối năm đến năm 4. Một khoản chi xử lý lớn đến hạn ở năm 5, sau ngày hoàn vốn đơn giản. Hai nhận định nào đúng?`,
          ),
          p(
            "Simple payback stops at the first recovery",
            "Hoàn vốn đơn giản dừng ở lần đầu bù đủ khoản chi ban đầu",
          ),
          p(
            "NPV subtracts the present value of the cleanup charge",
            "NPV trừ giá trị hiện tại của chi phí xử lý",
          ),
          p(
            "The cleanup charge must be sunk because it comes later",
            "Chi phí xử lý là chi phí chìm vì phát sinh sau",
          ),
          p(
            "The payback date is an internal rate of return",
            "Ngày hoàn vốn là một tỷ suất hoàn vốn nội bộ",
          ),
        ),
      ),
    },
    {
      key: "funding-limit",
      cases: contexts.map(([site, cost, cash]) =>
        both(
          p(
            `At ${site[0]}, a forecast gives positive NPV, but the ${cost} million VND initial commitment exceeds the ${cash} available and no other funding is obtainable. Which two statements fit?`,
            `Tại ${site[1]}, dự án có NPV dương nhưng khoản chi ngay ${cost} triệu đồng vượt ${cash} đang có và không vay thêm được. Hai nhận định nào phù hợp?`,
          ),
          p(
            "The project is presently infeasible",
            "Hiện tại chưa đủ vốn để làm dự án",
          ),
          p(
            "The positive NPV does not measure cash on hand",
            "NPV dương không phải số dư tiền đang có",
          ),
          p(
            "The cash shortfall turns into a positive year-zero receipt",
            "Khoản thiếu vốn trở thành dòng tiền thu ở kỳ 0",
          ),
          p(
            "The firm can approve the project solely because NPV is positive",
            "Doanh nghiệp có thể duyệt chỉ vì NPV dương",
          ),
        ),
      ),
    },
    {
      key: "comparability",
      cases: contexts.map(([site, , , , , r]) =>
        both(
          p(
            `At ${site[0]}, two choices of comparable risk deliver the same ongoing service but have different lives. At ${r}%, what two facts support the use of equivalent annual cost?`,
            `Tại ${site[1]}, hai phương án có rủi ro tương đương, cung cấp cùng dịch vụ liên tục nhưng tuổi thọ khác nhau. Khi dùng lãi suất ${r}%, hai điều nào ủng hộ việc so chi phí tương đương hằng năm?`,
          ),
          p(
            "The service is needed beyond the end of one cycle",
            "Vẫn cần dịch vụ sau khi hết một vòng đời",
          ),
          p(
            "Each alternative can be repeated on comparable terms",
            "Mỗi phương án có thể lặp lại với điều kiện tương đương",
          ),
          p(
            "The service ends permanently at the first retirement",
            "Dịch vụ dừng hẳn khi thiết bị đầu tiên hết tuổi thọ",
          ),
          p(
            "Replacement terms are unknown, so assume repeats are identical without checking",
            "Chưa rõ điều kiện thay mới nên cứ coi mọi lần thay giống hệt nhau",
          ),
        ),
      ),
    },
  ],
  hard: [
    {
      key: "sale-tax",
      cases: contexts.map(([site, , price, basis, oldFinal]) => {
        const afterTax = price - 0.2 * (price - basis);
        return both(
          p(
            `At ${site[0]}, replacing a machine realizes ${price} today at a tax basis of ${basis}; keeping it gives a known after-tax sale of ${oldFinal} in year 3. Use a 20% tax on any gain today. Which two entries belong in the replace-minus-keep timeline?`,
            `Tại ${site[1]}, nếu thay máy thì bán máy cũ hôm nay được ${price}, giá trị còn lại để tính thuế là ${basis}. Nếu giữ máy thì thu sau thuế ${oldFinal} vào năm 3. Thuế suất đối với phần lãi khi bán hôm nay là 20%. Khi lấy dòng tiền của phương án thay máy trừ dòng tiền của phương án giữ máy, cần ghi hai khoản nào?`,
          ),
          p(
            `Add ${money(afterTax)[0]} today`,
            `Cộng ${money(afterTax)[1]} hôm nay`,
          ),
          p(`Subtract ${oldFinal} at year 3`, `Trừ ${oldFinal} tại năm 3`),
          p(
            `Add the full pretax ${price} today`,
            `Cộng đủ giá trước thuế ${price} hôm nay`,
          ),
          p(`Add ${oldFinal} at year 3`, `Cộng ${oldFinal} tại năm 3`),
        );
      }),
    },
    {
      key: "tax-cash-bridge",
      cases: contexts.map(([site, , saving, dep]) => {
        const ebit = saving - dep;
        const cash = ebit * 0.8 + dep;
        return both(
          p(
            `At ${site[0]}, equipment reduces annual cash costs by ${saving} and raises tax depreciation by ${dep}. The tax rate is 20%; ignore working capital and use annual figures. Which two calculations are right?`,
            `Tại ${site[1]}, thiết bị giảm chi phí bằng tiền ${saving} mỗi năm và làm khấu hao tính thuế tăng ${dep}. Thuế suất 20%, bỏ qua vốn lưu động. Hai phép tính theo năm nào đúng?`,
          ),
          p(`EBIT rises ${ebit}`, `EBIT tăng ${ebit}`),
          p(
            `Operating cash rises ${money(cash)[0]}`,
            `Dòng tiền hoạt động tăng ${money(cash)[1]}`,
          ),
          p(
            `Operating cash rises only ${money(ebit * 0.8)[0]}`,
            `Dòng tiền hoạt động chỉ tăng ${money(ebit * 0.8)[1]}`,
          ),
          p(`EBIT rises ${saving + dep}`, `EBIT tăng ${saving + dep}`),
        );
      }),
    },
    {
      key: "odd-irr",
      cases: contexts.map(([site, scale]) =>
        both(
          p(
            `At ${site[0]}, net cash at dates 0, 1, 2 is −${scale}, +${money(2.3 * scale)[0]}, −${money(1.32 * scale)[0]}. The spreadsheet reports an IRR of 20%; the required return is 15%. Which two follow?`,
            `Tại ${site[1]}, dòng tiền ròng ở các kỳ 0, 1, 2 là −${scale}, +${money(2.3 * scale)[1]}, −${money(1.32 * scale)[1]}. Bảng tính báo IRR 20%; tỷ suất yêu cầu 15%. Hai kết luận nào đúng?`,
          ),
          p(
            "The series also has a root at 10%",
            "Dãy dòng tiền cũng có nghiệm tại 10%",
          ),
          p(
            "Use NPV at 15% rather than the reported root alone",
            "Dùng NPV tại 15% thay vì chỉ nhìn nghiệm được báo",
          ),
          p(
            "The series is conventional and NPV must decline at every rate",
            "Dòng tiền có dạng thông thường, NPV phải giảm ở mọi mức lãi suất",
          ),
          p(
            "An IRR above 15% proves there are no other roots",
            "IRR trên 15% chứng minh không còn nghiệm khác",
          ),
        ),
      ),
    },
    {
      key: "exclusive-ranking",
      cases: contexts.map(([site, , smaller, , increment]) =>
        both(
          p(
            `At ${site[0]}, two equally risky feasible alternatives use the same site and neither can be repeated. A has higher IRR and NPV ${smaller}; B has NPV ${smaller + increment} at the common discount rate. Which two inferences are valid?`,
            `Tại ${site[1]}, hai phương án khả thi có cùng rủi ro, dùng chung địa điểm và không lặp lại được. A có IRR cao hơn và NPV ${smaller}; B có NPV ${smaller + increment} tại cùng tỷ lệ chiết khấu. Hai suy luận nào đúng?`,
          ),
          p(
            "B adds more value at the applicable rate",
            "B tạo thêm nhiều giá trị hơn tại tỷ lệ phù hợp",
          ),
          p(
            `The NPV of B minus A is +${increment}`,
            `NPV của phần B trừ A là +${increment}`,
          ),
          p(
            "Pick A solely because its IRR is higher",
            "Chọn A chỉ vì có IRR cao hơn",
          ),
          p(
            "Approve both projects to add the two NPVs",
            "Duyệt cả hai dự án để cộng hai NPV",
          ),
        ),
      ),
    },
  ],
};

export const financeBudgetPool = () => analyticsPool(financeBudgetId, bank);
export const financeBudgetReview = () =>
  composeAssessment(
    `${financeBudgetId}-review`,
    [financeBudgetPool()],
    "SECTION_REVIEW",
  );
