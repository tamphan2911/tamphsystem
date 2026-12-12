import { conceptOpening as lesson, source, term as t } from "./notes";

const ref = (chapter: string) =>
  source(
    `OpenStax, Principles of Finance, ${chapter}`,
    "https://openstax.org/details/books/principles-finance",
  );
export const corporateOpenings = {
  foundations: lesson(
    t(
      "Corporate finance decisions and operating cash",
      "Quyết định tài chính doanh nghiệp và tiền từ hoạt động",
    ),
    t(
      "Separate investment, financing, and payout decisions and distinguish profit from cash available for valuation.",
      "Tách đầu tư, tài trợ và phân phối, đồng thời phân biệt lợi nhuận với dòng tiền dùng để định giá.",
    ),
    [
      [
        t("Three different decisions", "Ba quyết định khác nhau"),
        t(
          "Investment chooses which assets or projects to acquire. Financing chooses how to fund those uses through internal funds, debt or equity. Payout decides what cash to distribute versus retain. A profitable operating opportunity can still require financing because its expenditures come before customer collections.",
          "Đầu tư chọn tài sản hoặc dự án nên thực hiện. Tài trợ chọn dùng tiền nội bộ, nợ hay vốn chủ để đáp ứng nhu cầu đó. Phân phối quyết định giữ lại hay trả tiền cho chủ sở hữu. Cơ hội kinh doanh có lãi vẫn có thể cần tài trợ vì phải chi trước khi thu được tiền khách.",
        ),
        t(
          "Separate where the money goes from how it is raised.",
          "Tách mục đích dùng vốn khỏi cách huy động vốn.",
        ),
      ],
      [
        t(
          "Trace cash rather than substituting net income",
          "Theo dõi tiền thay vì lấy lợi nhuận thay dòng tiền",
        ),
        t(
          "Accrual profit recognizes revenues and expenses in accounting periods. Valuation cash flow tracks operating cash generation, investment outlays and operating working-capital changes on a consistent basis. A rise in inventory or receivables can tie up cash. When using free cash flow to the firm, financing flows are handled through the discount rate or valuation bridge, not subtracted again as operating uses.",
          "Lợi nhuận dồn tích ghi doanh thu và chi phí đúng kỳ kế toán. Dòng tiền định giá theo dõi tiền do hoạt động tạo ra, khoản chi đầu tư và thay đổi vốn lưu động hoạt động trên cùng cơ sở. Tồn kho hay phải thu tăng có thể giữ lại tiền trong hoạt động. Khi dùng dòng tiền tự do cho toàn doanh nghiệp, dòng tài trợ được xử lý qua tỷ lệ chiết khấu hoặc bước chuyển giá trị, không trừ lần nữa như chi hoạt động.",
        ),
        t(
          "Use matching cash-flow scope and financing treatment.",
          "Giữ nhất quán phạm vi dòng tiền và cách xử lý tài trợ.",
        ),
      ],
    ],
    t(
      "Profit is 30. With 5 of noncash depreciation and a rise of 10 in receivables, cash from operations would be 25 if there are no other adjustments. Cash paid to buy a new machine is then a distinct investment outlay.",
      "Lợi nhuận là 30. Nếu khấu hao phi tiền tệ 5, phải thu tăng 10 và không có điều chỉnh khác, tiền từ kinh doanh là 25. Tiền mua máy mới còn là một khoản chi đầu tư riêng.",
    ),
    [
      t(
        "A company reports positive profit but has collected none of its new credit sales. Does it necessarily have cash to distribute?",
        "Doanh nghiệp có lãi nhưng chưa thu tiền các khoản bán chịu mới. Có chắc còn tiền để phân phối không?",
      ),
      t(
        "No. Check collections, obligations, and investment needs rather than inferring cash from profit.",
        "Không. Phải kiểm tra thu tiền, nghĩa vụ và nhu cầu đầu tư, không suy tiền từ lợi nhuận.",
      ),
    ],
    t(
      "Start with financial decision types, then distinguish the reported cash statement from cash flows used in valuation.",
      "Học các loại quyết định tài chính trước, rồi phân biệt báo cáo lưu chuyển tiền với dòng tiền dùng định giá.",
    ),
    ref("Chapters 1, 5 and 19"),
  ),
  "time-value": lesson(
    t(
      "Time value of money: put every cash flow on a date",
      "Giá trị thời gian của tiền: gắn từng dòng tiền với một ngày",
    ),
    t(
      "Build a cash-flow timeline and match the rate to the length of a period.",
      "Dựng trục thời gian dòng tiền và chọn lãi suất cùng độ dài kỳ.",
    ),
    [
      [
        t(
          "One valuation date and matching periods",
          "Một ngày định giá và kỳ tính phù hợp",
        ),
        t(
          "Compounding moves a payment forward by multiplying by one plus the effective rate each period; discounting reverses that operation. Dated payments must be moved to the same valuation date before they are added. If cash flows are monthly, use a rate effective over a month, not an unconverted annual effective rate.",
          "Ghép lãi chuyển khoản tiền về tương lai bằng cách nhân với một cộng lãi suất hiệu dụng mỗi kỳ; chiết khấu làm ngược lại. Các khoản ở ngày khác nhau phải quy về cùng ngày định giá trước khi cộng. Nếu dòng tiền theo tháng, cần lãi suất hiệu dụng tháng chứ không dùng thẳng lãi suất hiệu dụng năm.",
        ),
        t(
          "Align date, compounding period, and units.",
          "Đối chiếu ngày, kỳ ghép lãi và đơn vị.",
        ),
      ],
      [
        t(
          "Regular streams are dated patterns",
          "Dòng tiền đều là mẫu có thời điểm cụ thể",
        ),
        t(
          "An ordinary annuity pays at the ends of periods; an annuity due pays at their beginnings. Shifting each payment by one period changes present value. A perpetuity formula requires an indefinitely repeated pattern and rate assumptions. If the actual stream has irregular amounts or dates, discount individual cash flows rather than forcing them into a formula.",
          "Niên kim thông thường trả cuối kỳ; niên kim đầu kỳ trả ở đầu mỗi kỳ. Dời mỗi khoản một kỳ sẽ đổi giá trị hiện tại. Công thức vĩnh niên cần giả định dòng lặp vô hạn và lãi suất thích hợp. Nếu số tiền hay thời điểm không đều, chiết khấu từng khoản thay vì ép vào công thức.",
        ),
        t(
          "Identify the first payment before applying a shortcut.",
          "Xác định khoản trả đầu tiên trước khi dùng công thức rút gọn.",
        ),
      ],
    ],
    t(
      "At 10% per year, 110 received at the end of year 1 has present value 100. The same 110 paid immediately is worth 110 today. Equal amounts on different dates are not equivalent.",
      "Với lãi suất 10% mỗi năm, nhận 110 cuối năm 1 có giá trị hiện tại 100. Nếu nhận ngay 110 thì giá trị hôm nay là 110. Cùng số tiền vào hai ngày khác nhau không tương đương.",
    ),
    [
      t(
        "At a positive rate, which has greater present value: identical regular payments at the beginning or end of each period?",
        "Ở lãi suất dương, cùng chuỗi khoản trả đều thì nhận đầu mỗi kỳ hay cuối mỗi kỳ có giá trị hiện tại lớn hơn?",
      ),
      t(
        "Beginning-of-period payments. Each is received one period earlier and discounted less.",
        "Nhận đầu kỳ. Mỗi khoản đến sớm một kỳ nên bị chiết khấu ít hơn.",
      ),
    ],
    t(
      "Start by discounting one amount, lay out a timeline, then study annuities, perpetuities and rate conventions.",
      "Bắt đầu với chiết khấu một khoản, dựng trục thời gian, rồi học niên kim, vĩnh niên và quy ước lãi suất.",
    ),
    ref("Chapters 7–8"),
  ),
  "capital-budgeting": lesson(
    t(
      "Capital budgeting and incremental project cash flow",
      "Thẩm định đầu tư và dòng tiền tăng thêm của dự án",
    ),
    t(
      "Build an incremental cash-flow comparison and explain why NPV is the decision benchmark.",
      "Dựng phép so dòng tiền tăng thêm và giải thích vì sao NPV là mốc ra quyết định.",
    ),
    [
      [
        t(
          "Compare with and without the project",
          "So hai phương án có và không có dự án",
        ),
        t(
          "Include cash flows that change because the project is taken: foregone use of existing resources, operating side effects, tax implications, working-capital needs and terminal proceeds when relevant. Exclude unrecoverable sums already paid. Match the valuation perspective so interest is not subtracted twice when it is accounted for in the discount rate.",
          "Tính các dòng tiền thay đổi khi thực hiện dự án: phương án dùng nguồn lực cũ phải bỏ, tác động lên hoạt động khác, thuế, vốn lưu động và khoản thu cuối kỳ nếu phù hợp. Không tính khoản đã chi và không thu lại được. Giữ nhất quán góc nhìn định giá để không trừ lãi vay hai lần nếu đã tính trong tỷ lệ chiết khấu.",
        ),
        t(
          "A cash flow matters because the decision changes it.",
          "Khoản tiền có liên quan vì quyết định làm nó thay đổi.",
        ),
      ],
      [
        t("Why NPV compares value added", "Vì sao NPV đo giá trị tăng thêm?"),
        t(
          "NPV discounts incremental flows at a rate matched to risk and subtracts the investment outlay. A positive NPV adds value relative to the benchmark under the assumptions. Payback emphasizes speed of recovery and can ignore later flows. IRR can misrank mutually exclusive projects or have multiple roots when signs change more than once. Use consistent lives and constraints when comparing alternatives.",
          "NPV chiết khấu dòng tăng thêm theo tỷ lệ phù hợp rủi ro rồi trừ vốn đầu tư. NPV dương nghĩa là tạo thêm giá trị so với mốc theo các giả định. Hoàn vốn nhấn mạnh tốc độ thu hồi và có thể bỏ dòng tiền về sau. IRR có thể xếp sai dự án loại trừ nhau hoặc có nhiều nghiệm khi dòng tiền đổi dấu nhiều lần. Khi so phương án, cần xét nhất quán thời hạn và ràng buộc.",
        ),
        t(
          "Use NPV for value; use payback as a separate liquidity indicator.",
          "Dùng NPV để xét giá trị, dùng hoàn vốn như chỉ báo thanh khoản riêng.",
        ),
      ],
    ],
    t(
      "A project costs 100 now and returns 121 in one year. With a matched rate of 10%, its NPV is 10 because 121/1.10 − 100 = 10. A nonrefundable study fee already paid does not enter that comparison.",
      "Dự án tốn 100 hôm nay và thu 121 sau một năm. Nếu tỷ lệ phù hợp là 10%, NPV bằng 10 vì 121/1,10 − 100 = 10. Phí khảo sát đã trả và không hoàn lại không thuộc phép so đó.",
    ),
    [
      t(
        "The project uses land the firm could lease out. Should forgone rent be ignored because the firm owns the land?",
        "Dự án dùng đất doanh nghiệp có thể cho thuê. Có bỏ qua tiền thuê bị mất vì đất đã thuộc doanh nghiệp không?",
      ),
      t(
        "No. It is an incremental opportunity cost if leasing is feasible and would otherwise occur.",
        "Không. Đó là chi phí cơ hội tăng thêm nếu có thể cho thuê và phương án kia thực sự sẽ cho thuê.",
      ),
    ],
    t(
      "Learn NPV and its alternatives, then build operating, investment and terminal cash flows.",
      "Học NPV và chỉ tiêu thay thế, rồi dựng các dòng tiền hoạt động, đầu tư và cuối kỳ.",
    ),
    ref("Chapter 16"),
  ),
  "project-risk": lesson(
    t(
      "Project uncertainty and risk-adjusted decisions",
      "Bất định dự án và quyết định có xét rủi ro",
    ),
    t(
      "Distinguish sensitivity, scenarios, and systematic risk before selecting a required return.",
      "Phân biệt độ nhạy, kịch bản và rủi ro hệ thống trước khi chọn tỷ suất yêu cầu.",
    ),
    [
      [
        t(
          "Sensitivity versus coherent scenarios",
          "Phân tích độ nhạy và kịch bản đồng bộ",
        ),
        t(
          "Sensitivity changes one input while holding others fixed to show which assumptions matter most. A scenario changes several inputs together under a consistent story. Neither automatically supplies probabilities. Cash, accounting and financial break-even differ: covering cash operating costs is not the same as covering noncash expenses or earning the investment's opportunity cost.",
          "Độ nhạy đổi một đầu vào và giữ các yếu tố khác để biết giả định nào quan trọng. Kịch bản đổi nhiều đầu vào cùng lúc theo một bối cảnh nhất quán. Cả hai không tự cung cấp xác suất. Hòa vốn tiền mặt, kế toán và tài chính khác nhau: đủ bù chi tiền vận hành chưa phải đủ bù chi phí phi tiền hay đạt chi phí cơ hội của vốn.",
        ),
        t(
          "Choose the break-even target before solving.",
          "Chọn đích hòa vốn trước khi tính.",
        ),
      ],
      [
        t(
          "Diversifiable risk versus market exposure",
          "Rủi ro có thể đa dạng hóa và mức nhạy với thị trường",
        ),
        t(
          "Investors can diversify some project-specific outcomes while economy-wide exposure remains. A required return used in valuation should match the relevant risk of the project, not simply the volatility of standalone outcomes. High fixed operating costs can amplify the effect of a sales shock on operating profit. Avoid counting the same assumed risk twice without an explicit framework.",
          "Nhà đầu tư có thể đa dạng hóa một phần rủi ro riêng của dự án, nhưng vẫn chịu ảnh hưởng chung của kinh tế. Tỷ suất dùng định giá phải phù hợp rủi ro có liên quan của dự án, không chỉ dựa vào độ biến động của kết quả riêng. Chi phí vận hành cố định cao có thể khuếch đại tác động của cú sốc doanh số lên lợi nhuận. Không tính cùng một rủi ro hai lần nếu chưa có khung lập luận rõ.",
        ),
        t(
          "Examine dependence on the market as well as the project's range of outcomes.",
          "Xét mức phụ thuộc thị trường cùng với khoảng kết quả riêng của dự án.",
        ),
      ],
    ],
    t(
      "Lowering only volume by 10% is a sensitivity test. A downturn that lowers units and selling price while tightening collection terms is a scenario; its inputs should agree economically.",
      "Chỉ giảm lượng bán 10% là thử độ nhạy. Suy thoái làm giảm lượng, giảm giá bán và khiến khách trả chậm là kịch bản; các thay đổi cần nhất quán về kinh tế.",
    ),
    [
      t(
        "If cash break-even holds, is the project's NPV necessarily zero?",
        "Dự án vừa hòa vốn tiền mặt có chắc NPV bằng 0 không?",
      ),
      t(
        "No. Covering operating cash costs does not guarantee recovery of investment or its opportunity cost.",
        "Không. Đủ bù chi tiền hoạt động không bảo đảm thu hồi vốn đầu tư hay chi phí cơ hội.",
      ),
    ],
    t(
      "Stress inputs, compare break-even definitions, then connect diversification and required return to valuation.",
      "Thử sức chịu của đầu vào, so các kiểu hòa vốn, rồi nối đa dạng hóa và tỷ suất yêu cầu với định giá.",
    ),
    ref("Chapters 13 and 15"),
  ),
  valuation: lesson(
    t(
      "Cost of capital and consistent valuation",
      "Chi phí vốn và định giá nhất quán",
    ),
    t(
      "Match the claim, risk, and currency of the cash flow to the discount rate.",
      "Ghép đúng quyền hưởng, rủi ro và đồng tiền của dòng tiền với tỷ lệ chiết khấu.",
    ),
    [
      [
        t(
          "The rate is a current opportunity cost",
          "Tỷ lệ chiết khấu là chi phí cơ hội hiện tại",
        ),
        t(
          "Cost of debt is the current return lenders demand for comparable risk, not just an old coupon. Cost of equity reflects the return required by shareholders. WACC combines relevant market-value financing weights and component costs, with an after-tax debt cost when the assumed interest deduction is available. A firm-wide WACC is not a default rate for any project regardless of risk or leverage.",
          "Chi phí nợ là tỷ suất bên cho vay hiện đòi hỏi với rủi ro tương đương, không chỉ là lãi coupon cũ. Chi phí vốn chủ phản ánh tỷ suất cổ đông yêu cầu. WACC kết hợp trọng số theo giá trị thị trường và chi phí từng nguồn, dùng chi phí nợ sau thuế khi giả định được khấu trừ lãi. WACC toàn công ty không tự phù hợp với mọi dự án bất kể rủi ro và đòn bẩy.",
        ),
        t(
          "Use current opportunity costs and a relevant capital structure.",
          "Dùng chi phí cơ hội hiện tại và cơ cấu vốn phù hợp.",
        ),
      ],
      [
        t("Match cash-flow claims", "Ghép đúng quyền hưởng dòng tiền"),
        t(
          "Free cash flow to the firm is available to debt and equity providers and is discounted at a matched WACC. Cash flow to equity is discounted at cost of equity. Keep nominal with nominal, real with real, and rates in the same currency as flows. Build a separate bridge from enterprise to equity value using debt and non-operating assets as appropriate.",
          "Dòng tiền tự do cho doanh nghiệp dành cho cả chủ nợ lẫn cổ đông, nên dùng WACC phù hợp. Dòng tiền cho vốn chủ dùng chi phí vốn chủ. Ghép danh nghĩa với danh nghĩa, thực với thực và cùng đồng tiền. Từ giá trị doanh nghiệp sang giá trị vốn chủ cần bước điều chỉnh riêng cho nợ và tài sản ngoài hoạt động khi thích hợp.",
        ),
        t(
          "Firm cash flow goes with WACC; equity cash flow with equity cost.",
          "Dòng tiền toàn doanh nghiệp đi với WACC; dòng tiền vốn chủ đi với chi phí vốn chủ.",
        ),
      ],
    ],
    t(
      "With 60% equity at 12% and 40% debt at a 5% after-tax cost, WACC is 9.2% for the assumed capital structure and risk. It does not automatically apply to a project with a materially different risk profile.",
      "Nếu vốn chủ chiếm 60% với chi phí 12%, nợ chiếm 40% với chi phí sau thuế 5%, WACC bằng 9,2% theo cơ cấu vốn và rủi ro giả định. Không tự áp dụng tỷ lệ này cho dự án có rủi ro khác hẳn.",
    ),
    [
      t(
        "Would discounting dividends at WACC normally match the claim being valued?",
        "Chiết khấu cổ tức bằng WACC có thường phù hợp với quyền hưởng đang định giá không?",
      ),
      t(
        "No. Dividends go to shareholders; use an equity required return consistent with those flows.",
        "Không. Cổ tức trả cho cổ đông; cần tỷ suất yêu cầu của vốn chủ phù hợp dòng tiền đó.",
      ),
    ],
    t(
      "Estimate debt and equity costs, build market weights, then check flow/rate alignment and the valuation bridge.",
      "Ước lượng chi phí nợ và vốn chủ, dựng trọng số thị trường, rồi kiểm tra việc ghép dòng tiền với tỷ lệ và bước chuyển giá trị.",
    ),
    ref("Chapters 10, 11 and 17"),
  ),
  "financing-structure": lesson(
    t(
      "Capital structure, leverage, and payout",
      "Cơ cấu vốn, đòn bẩy và phân phối lợi nhuận",
    ),
    t(
      "Compare financing sources using ownership, obligations and exposure rather than their labels.",
      "So nguồn vốn theo quyền sở hữu, nghĩa vụ và mức độ chịu rủi ro thay vì chỉ theo tên.",
    ),
    [
      [
        t(
          "Debt and equity create different claims",
          "Nợ và vốn chủ tạo quyền khác nhau",
        ),
        t(
          "Debt promises payments under stated terms and typically ranks ahead of equity, while equity receives the residual. Issuing new shares can change ownership shares; trading existing shares usually does not fund the issuer. Retained cash can finance projects, but it has an opportunity cost because shareholders could have received it instead.",
          "Nợ cam kết thanh toán theo điều khoản và thường được ưu tiên trước cổ đông; vốn chủ hưởng phần còn lại. Phát hành cổ phiếu mới có thể đổi tỷ lệ sở hữu; giao dịch cổ phiếu đang lưu hành thường không cấp tiền cho doanh nghiệp. Tiền giữ lại có thể tài trợ dự án nhưng vẫn có chi phí cơ hội vì lẽ ra có thể trả cho cổ đông.",
        ),
        t(
          "Distinguish who receives the sale proceeds and who bears losses.",
          "Phân biệt ai nhận tiền bán và ai chịu lỗ.",
        ),
      ],
      [
        t(
          "Leverage changes risk and payout changes timing",
          "Đòn bẩy đổi rủi ro, phân phối đổi thời điểm nhận tiền",
        ),
        t(
          "Fixed debt service leaves equity with more variable residual cash. Interest tax shields can be valuable under the assumed tax rules, but debt can raise expected distress and constraint costs. A payout moves cash outside the firm, reducing funds available internally. Compare dividends and repurchases in light of ownership, taxes, investment needs, and the exercise's assumptions.",
          "Nghĩa vụ nợ cố định làm phần tiền còn lại cho vốn chủ biến động hơn. Lá chắn thuế từ lãi có thể có giá trị dưới quy định giả định, nhưng nợ cũng có thể tăng chi phí kiệt quệ và ràng buộc tài chính. Phân phối chuyển tiền ra khỏi doanh nghiệp, làm nguồn nội bộ giảm. So cổ tức và mua lại theo quyền sở hữu, thuế, nhu cầu đầu tư và giả định bài tập.",
        ),
        t(
          "Compare benefits and costs at the same project and operating risk.",
          "So lợi ích và chi phí với cùng dự án và rủi ro hoạt động.",
        ),
      ],
    ],
    t(
      "Operating cash before debt service is 60 or 20 in two states. With promised debt service of 15, the residual is 45 or 5. The operating outcomes have not changed; debt has changed the distribution available to equity.",
      "Tiền hoạt động trước trả nợ là 60 hoặc 20 ở hai trạng thái. Nếu phải trả nợ 15, phần còn lại bằng 45 hoặc 5. Kết quả hoạt động không đổi; nợ làm thay đổi phần phân phối còn lại cho cổ đông.",
    ),
    [
      t(
        "If an investor sells existing shares to another investor, must the issuing firm receive the proceeds?",
        "Nếu nhà đầu tư bán cổ phiếu đang có cho nhà đầu tư khác, doanh nghiệp phát hành có nhận tiền bán không?",
      ),
      t(
        "No. In a normal secondary trade the selling investor receives the cash, not the issuer.",
        "Không. Trong giao dịch thứ cấp thông thường, tiền vào tay người bán, không vào doanh nghiệp phát hành.",
      ),
    ],
    t(
      "Compare issuance and borrowing first, then trace leverage, distress, and the cash impact of payout.",
      "So phát hành và đi vay trước, rồi theo dõi đòn bẩy, kiệt quệ và tác động tiền khi phân phối.",
    ),
    ref("Chapter 17"),
  ),
  liquidity: lesson(
    t(
      "Financial planning, working capital, and liquidity",
      "Hoạch định tài chính, vốn lưu động và thanh khoản",
    ),
    t(
      "Trace how growth changes cash needs and place actual collections and payments in the cash budget.",
      "Theo dõi tăng trưởng làm nhu cầu tiền đổi ra sao và xếp đúng kỳ thu chi vào ngân sách tiền.",
    ),
    [
      [
        t(
          "Growth can absorb working capital",
          "Tăng trưởng có thể hút vốn lưu động",
        ),
        t(
          "Operating working capital commonly includes inventory and operating receivables less operating payables. Higher sales may require more stock and more credit to customers before cash arrives. Supplier credit can partly offset that need. The cash conversion cycle combines inventory days and collection days, less payment days; changes in its parts can explain a funding gap.",
          "Vốn lưu động hoạt động thường gồm tồn kho và phải thu hoạt động trừ phải trả hoạt động. Doanh số cao hơn có thể đòi hỏi trữ hàng nhiều và cấp tín dụng cho khách trước khi thu được tiền. Mua chịu nhà cung cấp có thể bù một phần. Chu kỳ chuyển đổi tiền bằng số ngày tồn kho cộng ngày thu tiền trừ ngày trả tiền; thay đổi từng phần giúp giải thích khoảng thiếu vốn.",
        ),
        t(
          "More sales do not always provide cash on the same schedule.",
          "Doanh số tăng không luôn tạo tiền theo cùng lịch.",
        ),
      ],
      [
        t(
          "A budget follows cash dates",
          "Ngân sách đi theo ngày thu và chi tiền",
        ),
        t(
          "A cash budget starts with opening cash, adds actual collections, subtracts payments, and compares ending cash with the desired minimum. Revenue projections are not cash receipts; incorporate customer delays, supplier terms and scheduled debt service. A temporary gap may call for short-term finance; a recurring gap may reveal operating or funding problems that one borrowing draw cannot solve.",
          "Ngân sách tiền bắt đầu bằng số dư đầu kỳ, cộng tiền thực thu, trừ tiền thực chi và so cuối kỳ với số tối thiểu mong muốn. Doanh thu dự báo không bằng tiền thu; cần tính độ trễ khách trả, kỳ hạn nhà cung cấp và lịch nợ. Thiếu hụt tạm thời có thể cần vốn ngắn hạn; thiếu thường xuyên có thể bộc lộ vấn đề vận hành hoặc nguồn vốn mà một lần vay không xử lý được.",
        ),
        t(
          "Use opening cash plus receipts minus payments before financing.",
          "Lấy tiền đầu kỳ cộng thực thu trừ thực chi trước khi tính tài trợ.",
        ),
      ],
    ],
    t(
      "With opening cash 15, collections 45 and payments 55, closing cash before financing is 5. A minimum balance of 10 implies a gap of 5 for the period, even if recorded sales were 70.",
      "Tiền đầu kỳ 15, thực thu 45 và thực chi 55, nên tiền cuối kỳ trước tài trợ là 5. Nếu cần duy trì tối thiểu 10 thì thiếu 5 trong kỳ, dù doanh thu ghi nhận là 70.",
    ),
    [
      t(
        "If customers take longer to pay while everything else stays fixed, what happens to the cash conversion cycle?",
        "Nếu khách trả chậm hơn còn mọi thứ khác giữ nguyên, chu kỳ chuyển đổi tiền đổi thế nào?",
      ),
      t(
        "It lengthens; more operating cash is generally tied up in receivables.",
        "Chu kỳ dài hơn; nói chung nhiều tiền hoạt động bị giữ ở khoản phải thu hơn.",
      ),
    ],
    t(
      "Link planned growth to working capital, then model receipts, payments and short-term financing on the cash timeline.",
      "Nối tăng trưởng dự kiến với vốn lưu động, rồi lập lịch thu, chi và tài trợ ngắn hạn trên trục tiền.",
    ),
    ref("Chapters 18–19"),
  ),
};
