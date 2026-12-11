import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  projectChoiceWorkshop,
  replacementWorkshop,
} from "./capital-budgeting-workshops";
import {
  corporateFinanceId,
  financeBudgetReadings as open,
  financeFoundationsReadings,
} from "./textbook";

export const financeBudgetId = `${corporateFinanceId}-capital-budgeting`;
const title = p(
  "Capital budgeting and project cash flows",
  "Thẩm định dự án và dòng tiền đầu tư",
);

const section: TextbookSection = {
  moduleId: financeBudgetId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapters 9–10: net present value and other investment criteria, then capital investment decisions.",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 9–10: giá trị hiện tại ròng và các tiêu chí khác, sau đó là quyết định đầu tư vốn.",
  ),
  map: p(
    "Use the time-value unit to discount a dated series. Learn what each decision rule measures and what it leaves out. Then construct the cash flows for a specific decision by comparing the firm with and without that project. A spreadsheet or calculator is enough; funding and project risk will receive their own lessons later.",
    "Vận dụng cách chiết khấu dòng tiền theo từng mốc thời gian đã học ở phần trước. Trước hết, tìm hiểu mỗi tiêu chí đo điều gì và bỏ sót điều gì. Sau đó, lập dòng tiền cho một quyết định cụ thể bằng cách so sánh doanh nghiệp khi thực hiện và khi không thực hiện dự án. Có thể dùng bảng tính hoặc máy tính; rủi ro và nguồn vốn sẽ được học riêng ở các phần sau.",
  ),
  concepts: [
    {
      key: "npv",
      after: "introduction",
      title: p(
        "Net present value measures added value",
        "Giá trị hiện tại ròng đo phần giá trị tăng thêm",
      ),
      passage: open.npv,
      focus: p(
        "Follow the dated timeline and find where the initial outlay enters exactly once. Compare the NPV profile with the calculation at a single rate.",
        "Theo dõi trục thời gian và xác định khoản đầu tư ban đầu được tính ở đâu đúng một lần. Đối chiếu đồ thị NPV theo lãi suất với phép tính tại một mức lãi suất cụ thể.",
      ),
      theory: [
        [
          p("What a positive NPV means", "NPV dương có ý nghĩa gì?"),
          p(
            "Capital budgeting is the evaluation of commitments that affect the firm over multiple periods. Net present value (NPV) is the sum of the present values of a project's signed, incremental cash flows. In a constant-rate annual model, NPV = CF₀ + CF₁/(1 + r) + … + CFₙ/(1 + r)ⁿ. Use a rate appropriate for the risk and units of the cash flows. When the project is independent and feasible, positive NPV means it adds value relative to not doing it. At zero it earns just the required return on the stated assumptions; negative NPV means it falls short.",
            "Thẩm định dự án đầu tư là đánh giá các quyết định có ảnh hưởng đến doanh nghiệp trong nhiều kỳ. Giá trị hiện tại ròng (NPV) là tổng giá trị hiện tại của các dòng tiền phát sinh do dự án, ghi thu dương và chi âm. Nếu dùng lãi suất năm r không đổi, NPV = CF₀ + CF₁/(1 + r) + … + CFₙ/(1 + r)ⁿ. Chọn lãi suất phù hợp với rủi ro và đơn vị thời gian của dòng tiền. Với dự án độc lập và khả thi, NPV dương nghĩa là làm dự án có lợi hơn không làm. NPV bằng 0 nghĩa là vừa đủ đạt mức sinh lời yêu cầu theo giả định đã nêu; NPV âm nghĩa là không đạt.",
          ),
        ],
        [
          p(
            "Separate value from funding",
            "Tách giá trị dự án khỏi khả năng thu xếp tiền",
          ),
          p(
            "NPV is expressed in money at the valuation date, not as a percentage or a cash balance. A project can add value while requiring more money at signing than the firm can raise. Under scarce capital, offers that interact, or a choice of just one project, test actual feasible combinations rather than approving every positive number. In a workbook, the ordinary NPV function treats its first listed value as one period away; add CF₀ separately if it occurs today.",
            "NPV tính bằng tiền tại ngày định giá, không phải tỷ lệ phần trăm hay số tiền hiện có. Dự án có thể tạo giá trị nhưng cần vốn lúc ký vượt khả năng huy động. Khi vốn có hạn, các dự án ảnh hưởng lẫn nhau hoặc chỉ được chọn một, hãy xét các phương án thật sự khả thi thay vì duyệt mọi NPV dương. Trong bảng tính, hàm NPV thông thường coi số đầu tiên trong dãy là dòng tiền sau một kỳ; nếu CF₀ phát sinh hôm nay thì cộng riêng bên ngoài hàm.",
          ),
        ],
      ],
    },
    {
      key: "payback",
      after: "introduction",
      title: p(
        "Payback, discounted payback and accounting return",
        "Thời gian hoàn vốn, hoàn vốn có chiết khấu và tỷ suất kế toán",
      ),
      passage: open.payback,
      focus: p(
        "Trace the running total and check which cash flows the method ignores after recovery.",
        "Theo dõi dòng tiền lũy kế và xác định các khoản sau ngày hoàn vốn mà phương pháp không xét đến.",
      ),
      theory: [
        [
          p(
            "Recovery is not value creation",
            "Thu hồi vốn không đồng nghĩa với tạo giá trị",
          ),
          p(
            "Simple payback is the time until cumulative undiscounted cash flows recover the initial outlay. It is commonly reported as the first recovery date. It is easy to explain as a liquidity screen but ignores the time value of money and all cash flows after recovery. If flows arrive only at year-end, do not claim recovery halfway through a year just because a division produces a fraction. Interpolation assumes the relevant year's flow arrives evenly.",
            "Thời gian hoàn vốn đơn giản cho biết đến khi nào dòng tiền lũy kế chưa chiết khấu bù đủ khoản chi ban đầu. Thông thường, ta báo mốc đầu tiên thu hồi đủ vốn. Cách này dễ dùng để sàng lọc theo tốc độ thu hồi tiền, nhưng bỏ qua giá trị thời gian của tiền và mọi dòng tiền sau mốc hoàn vốn. Nếu chỉ nhận tiền vào cuối năm thì không thể nói thu hồi vốn giữa năm chỉ vì phép chia cho ra số lẻ. Chỉ nội suy khi giả định tiền về đều trong năm đó.",
          ),
        ],
        [
          p(
            "What the two alternative screens change",
            "Hai tiêu chí khác thay đổi cách đo ra sao?",
          ),
          p(
            "Discounted payback accumulates present values and compares them with the initial cost. This fixes the timing problem, but it still ignores everything after the first recovery, including a closure bill that could reverse the result. Average accounting return (AAR) usually divides average accounting profit by average book investment under the stated convention. Its inputs depend on accounting choices; it is not a rate on dated cash flows. State the denominator you are using before comparing AAR across projects.",
            "Thời gian hoàn vốn có chiết khấu cộng dồn dòng tiền đã quy về hiện tại rồi so với khoản chi ban đầu. Cách này xét được yếu tố thời gian nhưng vẫn bỏ qua mọi khoản sau lần đầu hoàn vốn, kể cả chi phí đóng cửa có thể làm thay đổi kết luận. Tỷ suất sinh lời kế toán bình quân (AAR) thường lấy lợi nhuận kế toán bình quân chia cho giá trị đầu tư ghi sổ bình quân theo quy ước đã nêu. Số liệu phụ thuộc cách hạch toán; đây không phải tỷ suất tính từ dòng tiền theo từng ngày. Cần nói rõ mẫu số trước khi so AAR giữa các dự án.",
          ),
        ],
      ],
    },
    {
      key: "irr",
      after: "introduction",
      title: p(
        "Use IRR only where its decision rule holds",
        "Dùng IRR khi điều kiện áp dụng được đáp ứng",
      ),
      passage: open.irr,
      focus: p(
        "Find how an NPV profile shows more than one zero. Distinguish finding a root from recommending a project.",
        "Xem cách đồ thị NPV thể hiện nhiều điểm cắt trục. Phân biệt tìm nghiệm với đưa ra khuyến nghị đầu tư.",
      ),
      theory: [
        [
          p(
            "IRR is a break-even discount rate",
            "IRR là tỷ lệ chiết khấu làm NPV hòa vốn",
          ),
          p(
            "An internal rate of return is a discount rate at which NPV is zero. For a conventional independent investment with an initial outflow, followed by nonnegative cash flows and at least one positive receipt, NPV strictly decreases with the discount rate. In this case, if a valid IRR exists, comparing it with the required rate gives the same accept/reject result as NPV. IRR is a percentage implied by projected cash flows, not a guaranteed realized return.",
            "Tỷ suất hoàn vốn nội bộ (IRR) là tỷ lệ chiết khấu làm NPV bằng 0. Với dự án độc lập có dạng thông thường, chi ở kỳ đầu rồi chỉ có dòng tiền không âm và ít nhất một khoản thu dương, NPV giảm khi tăng tỷ lệ chiết khấu. Khi đó, nếu tồn tại IRR hợp lệ, so IRR với tỷ suất yêu cầu cho cùng kết luận chấp nhận hay từ chối như NPV. IRR suy ra từ dòng tiền dự báo, không phải mức sinh lời chắc chắn đạt được.",
          ),
        ],
        [
          p(
            "Where the shortcut breaks",
            "Khi nào không thể dùng quy tắc so sánh tắt?",
          ),
          p(
            "An end-of-life cleanup bill can turn the timeline negative again after years of inflows. The NPV curve need not decrease throughout; it can have multiple zeroes or none. A financing-like timeline that starts with a receipt has a different interpretation even if it has one root. Compute NPV directly at the rate appropriate to the project's risk. Even if both projects have conventional cash flows, IRR can rank exclusive alternatives incorrectly because it does not measure dollars added and higher percentages can apply to smaller amounts.",
            "Chi phí xử lý khi kết thúc có thể làm dòng tiền âm trở lại sau nhiều năm thu tiền. NPV không nhất thiết giảm đều theo lãi suất; đồ thị có thể cắt trục nhiều lần hoặc không cắt. Dòng tiền mang tính đi vay, bắt đầu bằng khoản thu, cũng phải diễn giải khác dù chỉ có một nghiệm. Hãy tính NPV trực tiếp tại tỷ lệ phù hợp với rủi ro. Ngay cả khi hai dự án có dòng tiền thông thường, IRR vẫn có thể xếp hạng sai nếu chỉ được chọn một: tỷ lệ cao hơn có thể áp dụng cho số vốn nhỏ hơn và tạo ra ít giá trị hơn.",
          ),
        ],
      ],
    },
    {
      key: "alternatives",
      after: "introduction",
      title: p(
        "Compare exclusive projects on a common basis",
        "So sánh các dự án loại trừ nhau trên cùng cơ sở",
      ),
      passage: open.choices,
      focus: p(
        "Separate same-service projects with different lives from one-time alternatives. Identify what must be true before assuming a replacement chain.",
        "Phân biệt hai phương án cung cấp cùng dịch vụ nhưng có tuổi thọ khác nhau với hai dự án chỉ làm một lần. Xác định điều kiện trước khi giả định có thể lặp lại dự án.",
      ),
      theory: [
        [
          p(
            "Compare total added value and respect constraints",
            "So tổng giá trị tăng thêm và xét các ràng buộc",
          ),
          p(
            "Mutually exclusive projects solve the same decision: selecting one rules out the other. If both are feasible, use comparable NPVs and select the largest positive one. With the same applicable rate, discounting the difference in cash flows gives exactly the difference in their NPVs. The rate where that difference is zero is a crossover rate, not necessarily either standalone IRR. A profitability index can screen value per unit of upfront capital under a single budget, but indivisible projects can leave unused capacity; compare feasible portfolios by total NPV.",
            "Các dự án loại trừ nhau là các phương án mà chọn một thì không thể làm phương án kia. Nếu đều khả thi và được định giá trên cùng cơ sở, chọn NPV dương lớn nhất. Khi dùng cùng một tỷ lệ chiết khấu, NPV của phần chênh lệch dòng tiền đúng bằng chênh lệch NPV. Tỷ lệ làm phần chênh lệch này bằng 0 là tỷ lệ giao nhau, không nhất thiết trùng IRR của phương án nào. Chỉ số sinh lời có thể giúp sàng lọc giá trị trên mỗi đồng vốn ban đầu, nhưng dự án không chia nhỏ được có thể làm dư ngân sách; nên so tổng NPV của các tổ hợp khả thi.",
          ),
        ],
        [
          p(
            "Different lives require an explicit service plan",
            "Tuổi thọ khác nhau cần giả định rõ về thời gian sử dụng",
          ),
          p(
            "For equipment that delivers the same ongoing service and can be replaced on unchanged terms, compare equivalent annual costs or use a common replacement horizon. An equivalent annual cost is the constant year-end cost with the same PV as one cycle. This does not justify pretending a one-time contract can be repeated. If replacements will be different or future service is not required, map the actual alternatives and their terminal cash flows instead.",
            "Với thiết bị cung cấp cùng một dịch vụ liên tục và có thể thay mới theo điều kiện không đổi, có thể so chi phí tương đương hằng năm hoặc lập lịch thay thế trên cùng thời hạn. Chi phí tương đương hằng năm là khoản chi đều cuối năm có PV bằng PV chi phí của một vòng đời. Không vì thế mà giả định một hợp đồng chỉ ký một lần có thể lặp lại. Nếu lần thay sau khác lần đầu hoặc không còn cần dịch vụ, hãy lập đúng lịch của từng phương án và ghi các khoản cuối kỳ tương ứng.",
          ),
        ],
      ],
    },
    {
      key: "incremental",
      after: "introduction",
      title: p(
        "Forecast cash flow with and without the decision",
        "Lập dòng tiền khi thực hiện và khi không thực hiện dự án",
      ),
      passage: open.incremental,
      passageHeading: p(
        "Read about incremental cash flows",
        "Đọc thêm về dòng tiền tăng thêm",
      ),
      focus: p(
        "Read the start of the incremental cash flow discussion, especially the definition and the sunk-cost distinction. Then explain why an unused asset may still have an opportunity cost.",
        "Đọc phần đầu mục về dòng tiền tăng thêm, chú ý định nghĩa và cách nhận diện chi phí chìm. Sau đó giải thích vì sao tài sản đang bỏ trống vẫn có thể có chi phí cơ hội.",
      ),
      theory: [
        [
          p("Choose a realistic baseline", "Chọn phương án đối chiếu thực tế"),
          p(
            "An incremental cash flow is the cash flow with the decision minus the cash flow without it, at the same date. Without the project does not necessarily mean doing nothing: the firm might keep a machine, lease space, or hire an outside supplier. A past, nonrefundable payment is sunk because it is the same under both alternatives. An opportunity cost is a benefit given up, such as rent forgone by using owned space. The original price of the space is not the forgone rent.",
            "Dòng tiền tăng thêm bằng dòng tiền khi làm dự án trừ dòng tiền nếu không làm, tại cùng một thời điểm. Không làm dự án không nhất thiết là không làm gì: doanh nghiệp có thể giữ máy cũ, cho thuê mặt bằng hoặc thuê ngoài. Khoản đã chi, không thể lấy lại là chi phí chìm vì giống nhau ở cả hai phương án. Chi phí cơ hội là lợi ích phải từ bỏ, chẳng hạn tiền thuê không thu được vì dùng mặt bằng của mình. Giá mua mặt bằng trước đây không phải số tiền thuê bị mất.",
          ),
        ],
        [
          p(
            "Measure effects across the business",
            "Tính cả ảnh hưởng đến các bộ phận khác",
          ),
          p(
            "Include cash changes in other products, such as lost contribution after variable costs when a new product displaces existing sales. Include additional overhead actually paid; a different internal allocation of an unchanged bill is not a cash change. Start from effects before financing if the project's discount rate already reflects financing costs. Borrowing, principal and interest belong to a separate funding analysis in this setup.",
            "Tính cả dòng tiền thay đổi ở sản phẩm khác, chẳng hạn phần doanh thu trừ chi phí biến đổi bị mất khi sản phẩm mới thay thế doanh số cũ. Tính chi phí chung nếu doanh nghiệp thật sự phải trả thêm; đổi cách phân bổ một hóa đơn có số tiền không đổi không làm dòng tiền thay đổi. Nếu tỷ lệ chiết khấu đã phản ánh chi phí vốn, hãy lập dòng tiền dự án trước tài trợ. Khoản vay, trả gốc và trả lãi thuộc phần phân tích nguồn vốn riêng trong cách làm này.",
          ),
        ],
      ],
    },
    {
      key: "lifecycle",
      after: "introduction",
      title: p(
        "Build initial, operating and terminal cash flows",
        "Lập dòng tiền ban đầu, vận hành và kết thúc",
      ),
      passage: financeFoundationsReadings.firmCash,
      passageHeading: p(
        "Review the free cash flow bridge",
        "Ôn cách chuyển từ lợi nhuận sang dòng tiền tự do",
      ),
      focus: p(
        "Review the adjustments for depreciation, capital spending and working capital. Apply the same categories to differences between two alternatives, not to the firm's accounts in total.",
        "Ôn các điều chỉnh về khấu hao, chi đầu tư và vốn lưu động. Áp dụng từng khoản cho phần chênh lệch giữa hai phương án, không dùng tổng số của doanh nghiệp.",
      ),
      theory: [
        [
          p(
            "At the decision date and during operation",
            "Tại ngày ra quyết định và trong thời gian vận hành",
          ),
          p(
            "At time zero include incremental installed cost, proceeds from any disposal after tax, and operating working capital committed now. During operation, a simplified model gives incremental operating cash = incremental EBIT × (1 − tax rate) + incremental depreciation. This assumes the tax effects can be realized when shown. Equivalently, start from incremental revenue less cash operating costs, tax that margin, and add the tax benefit of incremental depreciation. Subtract new capital purchases and increases in operating working capital once. If the operating inputs already are cash collections and cash payments, do not also adjust them for the same receivable and payable changes.",
            "Ở kỳ 0, ghi thêm chi phí mua và lắp đặt, tiền bán tài sản sau thuế nếu có, và vốn lưu động hoạt động phải bỏ ra ngay. Trong thời gian vận hành, mô hình đơn giản tính dòng tiền hoạt động tăng thêm = EBIT tăng thêm × (1 − thuế suất) + khấu hao tăng thêm. Giả định tác động thuế phát sinh đúng kỳ đã ghi. Cũng có thể lấy doanh thu trừ chi phí hoạt động bằng tiền, tính phần còn lại sau thuế, rồi cộng khoản thuế giảm nhờ khấu hao tăng thêm. Chỉ trừ một lần chi mua thêm tài sản và vốn lưu động hoạt động tăng. Nếu đầu vào đã là tiền thực thu, thực chi, không điều chỉnh lần nữa cho cùng thay đổi phải thu, phải trả.",
          ),
        ],
        [
          p(
            "At exit, count only what can actually be recovered",
            "Khi kết thúc, chỉ ghi phần thực sự thu hồi được",
          ),
          p(
            "In the simplified tax model, after-tax sale proceeds equal sale price minus the tax rate times sale price less remaining tax basis. A loss adds a tax benefit only if it can be used under the stated assumptions. Add realizable working capital recovery and subtract net closure costs. The operating cash flow of the final year still belongs in that year. For replacement, use the differences in operating cash and depreciation, include the sale of the old asset if it follows from replacing it now, and compare terminal proceeds under both alternatives. Avoid counting the same sale both now and later.",
            "Trong mô hình thuế đơn giản, tiền bán sau thuế bằng giá bán trừ thuế suất nhân với phần chênh giữa giá bán và giá trị còn lại dùng để tính thuế. Bán lỗ chỉ làm giảm thuế nếu được bù trừ theo giả định đã nêu. Cộng phần vốn lưu động thu hồi được và trừ chi phí kết thúc ròng. Dòng tiền hoạt động năm cuối vẫn phải ghi ở năm đó. Khi thay máy, tính chênh lệch dòng tiền vận hành và khấu hao; ghi tiền bán máy cũ nếu quyết định thay ngay làm phát sinh khoản bán; cuối dự án, so tiền thanh lý của cả hai phương án. Không tính cùng một lần bán ở cả hiện tại và tương lai.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Would positive NPV prove that an independent project can be funded today?",
        "NPV dương có chứng minh rằng hôm nay đủ tiền làm dự án độc lập không?",
      ),
      p(
        "No. NPV compares discounted value at one date; check the initial outlay against funds available and check later cash needs separately.",
        "Không. NPV so giá trị đã quy về một ngày; vẫn phải đối chiếu khoản chi đầu tư với vốn có thể huy động lúc đầu và kiểm tra nhu cầu tiền các kỳ sau.",
      ),
    ],
    [
      p(
        "A project pays back by year two and needs a large cleanup payment in year four. Which decision rule must reflect this?",
        "Một dự án hoàn vốn ở năm hai nhưng phải chi lớn để xử lý khi kết thúc năm tư. Tiêu chí nào phải tính khoản này?",
      ),
      p(
        "NPV includes the signed year-four cash flow. Neither simple nor discounted first-recovery payback considers cash flows after that first recovery.",
        "NPV tính cả dòng tiền âm ở năm tư. Thời gian hoàn vốn tính đến lần đầu thu hồi đủ vốn, dù có hay không chiết khấu, đều bỏ qua khoản sau mốc đó.",
      ),
    ],
    [
      p(
        "A spreadsheet displays an IRR of 20% for cash flows −100, +230, −132 at dates 0, 1 and 2. Is that the only break-even rate?",
        "Bảng tính báo IRR 20% cho dòng tiền −100, +230, −132 ở các kỳ 0, 1 và 2. Đây có phải nghiệm duy nhất không?",
      ),
      p(
        "No. NPV is also zero at 10%: multiplying the NPV equation by (1 + r)² gives −100(1 + r)² + 230(1 + r) − 132, which has roots at both values. Evaluate NPV at the applicable required rate rather than relying on which root a spreadsheet returns.",
        "Không. NPV cũng bằng 0 tại 10%. Nhân phương trình NPV với (1 + r)² được −100(1 + r)² + 230(1 + r) − 132; phương trình bằng 0 tại cả hai mức. Tính NPV tại tỷ lệ chiết khấu phù hợp, không dựa vào nghiệm mà bảng tính tình cờ trả về.",
      ),
    ],
    [
      p(
        "An old study cost 12 million VND; creating the project now would displace an offer to lease firm-owned space for 8 million VND after tax. How do the two amounts enter?",
        "Nghiên cứu cũ đã chi 12 triệu đồng, còn nếu làm dự án bây giờ thì mất cơ hội cho thuê mặt bằng với tiền thuê sau thuế 8 triệu đồng. Xử lý hai khoản thế nào?",
      ),
      p(
        "If the 12 cannot be recovered in either case it is sunk. The 8 is a loss of a dated benefit and counts as a project outflow at the date it would have been received.",
        "Nếu cả hai phương án đều không lấy lại được 12 triệu thì đó là chi phí chìm. Khoản 8 triệu là lợi ích bị mất và ghi như dòng tiền âm vào ngày lẽ ra thu được tiền thuê.",
      ),
    ],
    [
      p(
        "Operating working capital rises by 18 at launch, does not change during operation, and only 13 can be collected at closing. What enters the timeline?",
        "Vốn lưu động hoạt động tăng 18 lúc bắt đầu, không đổi khi vận hành và chỉ thu hồi được 13 lúc kết thúc. Ghi gì trên trục thời gian?",
      ),
      p(
        "Subtract 18 at launch and add 13 at closing; do not subtract 18 every year. The closing 13 assumes it is the net cash realized and excludes amounts already reflected in operating cash.",
        "Trừ 18 lúc bắt đầu và cộng 13 lúc kết thúc, không trừ 18 hằng năm. Khoản 13 là tiền thu hồi ròng, giả định chưa được tính trong dòng tiền hoạt động.",
      ),
    ],
  ],
  reviewLinks: [open.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Explain when NPV, IRR and payback produce different recommendations.\n- Compare alternatives that compete for the same decision or budget.\n- Construct an after-tax replacement timeline against a realistic baseline and check terminal assumptions.",
        "- Giải thích khi nào NPV, IRR và thời gian hoàn vốn cho nhận định khác nhau.\n- So sánh các phương án cùng phục vụ một mục đích hoặc dùng chung một ngân sách.\n- Lập dòng tiền sau thuế khi thay tài sản, đối chiếu với phương án giữ tài sản cũ và kiểm tra giả định cuối kỳ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceBudget = {
  id: financeBudgetId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 7,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "project-choice-workshop",
      title: "Workshop: Choose between two exclusive projects",
      titleVi: "Thực hành: Chọn giữa hai dự án loại trừ nhau",
      content: projectChoiceWorkshop(0),
      contentVi: projectChoiceWorkshop(1),
      estimatedMinutes: 26,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "replacement-workshop",
      title: "Workshop: Replace equipment or keep it?",
      titleVi: "Thực hành: Thay máy hay tiếp tục dùng máy cũ?",
      content: replacementWorkshop(0),
      contentVi: replacementWorkshop(1),
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
