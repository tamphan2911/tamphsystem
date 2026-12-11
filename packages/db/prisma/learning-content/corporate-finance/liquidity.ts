import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  corporateFinanceId,
  financeLiquidityReadings as open,
} from "./textbook";
import { budgetWorkshop, growthWorkshop } from "./liquidity-workshops";

export const financeLiquidityId = `${corporateFinanceId}-liquidity`;
const title = p(
  "Financial planning and operating liquidity",
  "Hoạch định tài chính và thanh khoản hoạt động",
);

const section: TextbookSection = {
  moduleId: financeLiquidityId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapters 4 and 18–20: long-term planning and growth, short-term planning, cash and liquidity, then receivables and inventory.",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 4 và 18–20: hoạch định dài hạn và tăng trưởng, kế hoạch ngắn hạn, tiền và thanh khoản, sau đó là khoản phải thu và tồn kho.",
  ),
  map: p(
    "Connect the financing and payout decisions to a projected balance sheet and a dated cash budget. Practice first with forecast assumptions, then with the operating cycle and its funding, and only then recommend a borrowing or collection change. The data are in the workshop tables; a spreadsheet is useful but not required.",
    "Liên hệ quyết định tài trợ và chi trả với bảng cân đối dự báo và ngân sách tiền theo từng mốc. Trước hết, lập giả định dự báo; sau đó, theo dõi chu kỳ hoạt động và nguồn vốn cho chu kỳ; cuối cùng mới đề xuất thay đổi cách vay hoặc thu tiền. Số liệu có trong bảng thực hành; dùng bảng tính sẽ thuận tiện nhưng không bắt buộc.",
  ),
  concepts: [
    {
      key: "forecast",
      after: "introduction",
      title: p(
        "Translate growth into a balance-sheet funding need",
        "Từ tăng trưởng đến nhu cầu vốn trên bảng cân đối",
      ),
      passage: open.forecast,
      focus: p(
        "Track how forecast earnings change retained earnings and which asset assumptions are linked to sales. Identify the provisional balancing item.",
        "Theo dõi lợi nhuận dự báo làm đổi lợi nhuận giữ lại thế nào và tài sản nào được dự báo theo doanh thu. Xác định khoản dùng tạm để cân bảng.",
      ),
      theory: [
        [
          p(
            "Forecast related amounts, not a uniform growth rate",
            "Dự báo theo mối liên hệ, không tăng mọi khoản cùng tỷ lệ",
          ),
          p(
            "A pro forma statement is a projection conditional on assumptions. A percent-of-sales model links selected assets, costs or spontaneous liabilities to sales. Trade payables may rise as planned purchases grow; a long-term loan normally does not automatically rise with sales. If plant has unused capacity, fixed assets may stay unchanged up to a limit. Forecast net income and planned dividends separately: the addition to retained earnings is net income less dividends, not net income itself and not the same as cash collected.",
            "Báo cáo tài chính dự báo là kết quả theo những giả định đã nêu. Phương pháp tỷ lệ theo doanh thu chỉ gắn một số tài sản, chi phí hoặc khoản nợ phát sinh theo hoạt động với doanh thu. Phải trả nhà cung cấp có thể tăng khi mua nhiều hơn; dư nợ dài hạn thường không tự tăng cùng doanh thu. Nếu nhà xưởng còn công suất dư, tài sản cố định có thể chưa cần tăng cho đến một mức sản lượng nhất định. Tính riêng lợi nhuận ròng và cổ tức dự kiến: lợi nhuận giữ lại tăng bằng lợi nhuận ròng trừ cổ tức, không phải toàn bộ lợi nhuận và cũng không phải tiền thực thu.",
          ),
        ],
        [
          p(
            "Compute the gap before picking a financing source",
            "Tính phần thiếu trước khi chọn nguồn tài trợ",
          ),
          p(
            "External financing needed equals forecast assets minus forecast liabilities and equity before adding discretionary borrowing or new equity. A positive gap says the assumptions require funds by that balance-sheet date; a negative gap suggests unused financing capacity under the model, not cash guaranteed in the bank. Adding debt can change interest, net income and retained earnings, so a revised forecast may be needed. Internal growth uses retained earnings without new external financing, while sustainable growth under a fixed leverage policy can also use incremental debt. Both are conditional on margins, asset needs and payout, not targets that automatically maximize value.",
            "Nhu cầu vốn bên ngoài bằng tài sản dự báo trừ nợ và vốn chủ sở hữu dự báo trước khi thêm khoản vay hay đợt phát hành mới. Chênh lệch dương cho biết cần thêm vốn tại ngày lập bảng; chênh lệch âm cho thấy mô hình còn dư nguồn tài trợ, không bảo đảm đã có tiền trong ngân hàng. Vay thêm có thể làm đổi lãi vay, lợi nhuận ròng và lợi nhuận giữ lại, nên có thể phải dự báo lại. Tăng trưởng nội bộ dùng lợi nhuận giữ lại mà không huy động mới; tăng trưởng bền vững với tỷ lệ đòn bẩy không đổi có thể dùng thêm nợ. Các mức này phụ thuộc biên lợi nhuận, nhu cầu tài sản và mức chia cổ tức, không phải mục tiêu đương nhiên tối đa hóa giá trị.",
          ),
        ],
      ],
    },
    {
      key: "cycle",
      after: "introduction",
      title: p(
        "Measure the operating cycle and cash conversion cycle",
        "Đo chu kỳ hoạt động và chu kỳ chuyển đổi tiền",
      ),
      passage: open.cycle,
      focus: p(
        "Trace inventory, sale, collection and supplier payment in Figure 19.3. The text uses cost of goods sold as a payables proxy; use credit purchases when available.",
        "Theo dõi các mốc nhập hàng, bán, thu tiền và trả nhà cung cấp trong Hình 19.3. Tài liệu dùng giá vốn để xấp xỉ kỳ trả tiền; nếu có số mua chịu thì ưu tiên dùng số đó.",
      ),
      theory: [
        [
          p(
            "Follow the goods and follow the money",
            "Theo dõi hàng và tiền theo hai lịch khác nhau",
          ),
          p(
            "The operating cycle runs from obtaining inventory to collecting customer cash, approximately days inventory outstanding (DIO) plus days sales outstanding (DSO). The cash conversion cycle (CCC) subtracts days payable outstanding (DPO), because suppliers may be paid after inventory arrives. A negative CCC can occur when the firm collects before it pays; it is not proof of profitability or of cash availability on a particular date.",
            "Chu kỳ hoạt động kéo dài từ lúc nhận hàng đến khi thu tiền khách, xấp xỉ số ngày tồn kho (DIO) cộng số ngày thu tiền (DSO). Chu kỳ chuyển đổi tiền (CCC) trừ thêm số ngày trả nhà cung cấp (DPO), vì tiền mua hàng có thể trả sau ngày nhập. CCC có thể âm khi doanh nghiệp thu trước khi trả; điều đó không chứng minh doanh nghiệp có lãi hay có đủ tiền tại một ngày cụ thể.",
          ),
        ],
        [
          p(
            "Use consistent balances and activity measures",
            "Dùng số dư và luồng phát sinh cùng kỳ",
          ),
          p(
            "For a 365-day year, divide average inventory by annual cost of goods sold and multiply by 365; divide average receivables by annual credit sales for DSO; divide average trade payables by annual credit purchases for DPO if available. A proxy must be labeled. Use comparable periods and averages; year-end balances can be misleading in seasonal businesses. Track the components separately: a longer payable period achieved by renegotiation differs from one caused by late payments.",
            "Với năm 365 ngày, lấy tồn kho bình quân chia giá vốn cả năm rồi nhân 365. Với DSO, dùng phải thu bình quân và doanh thu bán chịu cả năm. Với DPO, dùng phải trả người bán bình quân và giá trị mua chịu cả năm nếu có. Nếu dùng số thay thế, ghi rõ. So sánh các kỳ tương đương và dùng số dư bình quân; số cuối năm có thể gây hiểu nhầm với doanh nghiệp mùa vụ. Xem từng thành phần riêng: kéo dài thời hạn nhờ đàm phán khác với trả quá hạn.",
          ),
        ],
      ],
    },
    {
      key: "budget",
      after: "introduction",
      title: p(
        "Build a cash budget from actual payment timing",
        "Lập ngân sách tiền theo thời điểm thu chi thực tế",
      ),
      passage: open.budget,
      focus: p(
        "Compare the collections schedule with the sales forecast, then find the row that calculates the preliminary cash balance before borrowing.",
        "So lịch thu tiền với dự báo bán hàng, rồi tìm dòng tính số dư tiền dự kiến trước khi vay.",
      ),
      theory: [
        [
          p(
            "Put cash in the period in which it moves",
            "Ghi vào kỳ tiền thật sự thu hoặc chi",
          ),
          p(
            "A cash budget starts with usable opening cash, adds receipts at expected payment dates and subtracts cash payments. Use collection patterns for each sales group and include opening receivables only once. Build supplier payments from purchases and payment terms, not from the cost of goods sold. Include taxes, payroll, capital spending and commitments by date. Depreciation is not itself a cash payment. A short budget period must still be long enough to see a later repayment or collection.",
            "Ngân sách tiền bắt đầu từ số dư đầu kỳ sử dụng được, cộng tiền thu vào ngày dự kiến và trừ tiền chi. Dùng tỷ lệ thu tiền theo từng nhóm bán hàng và chỉ tính một lần các khoản phải thu đầu kỳ. Lập lịch trả nhà cung cấp từ số mua hàng và điều khoản trả, không lấy giá vốn thay cho tiền trả. Tính thuế, lương, chi đầu tư và các cam kết theo ngày; khấu hao không phải khoản chi tiền. Dù theo dõi từng kỳ ngắn, dự báo vẫn phải kéo đủ xa để thấy khi nào thu được tiền hay trả được nợ.",
          ),
        ],
        [
          p(
            "Bridge preliminary cash to the funded ending balance",
            "Từ số dư trước tài trợ đến số dư cuối kỳ",
          ),
          p(
            "Compare the preliminary balance with a justified minimum. If it falls short, a draw can cover only what is available under the facility and its conditions. If there is surplus, repay no more than the outstanding balance and preserve the required minimum. Include fees and interest on the basis stated in the contract. Carry funded ending cash and outstanding debt to the next period. A monthly surplus can hide a shortfall before payday; where dates matter, use weeks or actual payment dates.",
            "So số dư trước tài trợ với mức tối thiểu có căn cứ. Nếu thiếu, chỉ được rút trong phần hạn mức còn dùng được và theo đúng điều kiện vay. Nếu dư, chỉ trả tối đa bằng dư nợ và vẫn giữ đủ mức tiền tối thiểu. Tính lãi và phí theo điều khoản nêu rõ. Chuyển số dư tiền sau tài trợ và dư nợ cuối kỳ sang kỳ sau. Cả tháng có thể dư nhưng vẫn thiếu trước ngày trả lương; khi ngày cụ thể quan trọng, lập lịch theo tuần hoặc theo ngày trả.",
          ),
        ],
      ],
    },
    {
      key: "trade-credit",
      after: "introduction",
      title: p(
        "Compare trade credit and bank credit over the same period",
        "So tín dụng nhà cung cấp và vốn vay trên cùng số ngày",
      ),
      passage: open.credit,
      focus: p(
        "Trace the two amounts and two dates in the early-payment example. Compare the rate on the amount whose payment is deferred.",
        "Xác định hai số tiền và hai ngày trong ví dụ chiết khấu trả sớm. Tính tỷ suất trên số tiền được giữ lại nhờ trả chậm.",
      ),
      theory: [
        [
          p(
            "Treat the discount as a financing choice",
            "Xem chiết khấu trả sớm như một lựa chọn tài trợ",
          ),
          p(
            "Terms 2/10, net 30 mean the buyer pays 98% by day 10 or 100% by day 30. Forgoing the discount effectively keeps the discounted payment amount for 20 more days and costs the difference. With discount fraction d, the financing rate for those extra days is d/(1 − d), not d. For repeated equivalent terms, an effective annual comparison is (1 + period rate)^(365/extra days) − 1. The annualized number describes a repeated-cost equivalent, not a charge billed on one invoice.",
            "Điều khoản 2/10, hạn 30 ngày nghĩa là trả 98% nếu trả chậm nhất ngày 10, hoặc trả đủ 100% vào ngày 30. Bỏ chiết khấu giúp giữ lại số tiền lẽ ra trả ngày 10 thêm 20 ngày, đổi lại mất phần chênh. Nếu tỷ lệ chiết khấu là d, chi phí vốn trong số ngày được kéo dài là d/(1 − d), không phải d. Nếu giả định lặp lại cùng điều khoản, tỷ suất hiệu dụng năm là (1 + tỷ suất kỳ)^(365/số ngày kéo dài) − 1. Đây là số quy đổi để so sánh, không phải số tiền bị tính trên một hóa đơn.",
          ),
        ],
        [
          p(
            "Check whether the cheaper alternative is usable",
            "Kiểm tra phương án rẻ hơn có thực hiện được không",
          ),
          p(
            "To compare a 20-day loan with forgoing a discount, use the bank's all-in cost over those same 20 days, including fees, and the same financed amount. Verify the lender can deliver by the discount date and repayment is affordable. Paying after the contractual final date is not a free extension: it can trigger fees, delivery holds or worse supplier terms. Renegotiating the date is a different choice from paying late without agreement.",
            "Để so khoản vay 20 ngày với bỏ chiết khấu, dùng chi phí vay gồm cả phí trong đúng 20 ngày đó và trên cùng số vốn. Kiểm tra ngân hàng giải ngân kịp ngày hưởng chiết khấu và doanh nghiệp trả được khi đến hạn. Trả sau hạn hợp đồng không phải kéo dài miễn phí: có thể bị phạt, ngừng giao hàng hoặc bị siết điều khoản. Đàm phán lại ngày trả khác với tự ý trả quá hạn.",
          ),
        ],
      ],
    },
    {
      key: "credit-and-stock",
      after: "introduction",
      title: p(
        "Manage receivables and inventory without squeezing operations",
        "Quản lý phải thu và tồn kho mà không làm gián đoạn hoạt động",
      ),
      passage: open.receivables,
      focus: p(
        "Identify what credit screening and an aging schedule can reveal. Distinguish the customer's willingness to pay from its actual payment capacity.",
        "Xem sàng lọc tín dụng và bảng tuổi nợ cho biết gì. Phân biệt thiện chí trả nợ với khả năng trả thực tế của khách hàng.",
      ),
      companion: {
        passage: open.inventory,
        focus: p(
          "Compare carrying costs with ordering cost and stockout risk.",
          "Cân nhắc chi phí tồn kho với chi phí đặt hàng và nguy cơ hết hàng.",
        ),
      },
      theory: [
        [
          p(
            "Weigh additional sales against the cost of credit",
            "Cân doanh số tăng thêm với chi phí bán chịu",
          ),
          p(
            "Credit standards, terms and collections determine who can buy on credit, how long they can wait and what happens after the due date. A looser policy may increase contribution through extra volume but also ties up more cash and can increase bad debts or collection costs. Evaluate the incremental effect, not gross sales alone. An aging schedule groups invoices by time past due; a faster average can conceal a large slow-paying customer.",
            "Tiêu chuẩn xét bán chịu, điều khoản và cách thu hồi nợ quyết định ai được mua chịu, được chờ bao lâu và xử lý thế nào khi quá hạn. Nới bán chịu có thể tăng phần doanh thu trừ biến phí nhờ bán được nhiều hàng, nhưng cũng làm tiền bị giữ lâu hơn, có thể tăng nợ khó đòi và phí thu hồi. Xét phần thay đổi thực sự, không chỉ nhìn tổng doanh thu. Bảng tuổi nợ nhóm hóa đơn theo thời gian quá hạn; số ngày thu bình quân giảm vẫn có thể che một khoản nợ lớn chậm trả.",
          ),
        ],
        [
          p(
            "Avoid cutting buffers without checking service",
            "Không cắt dự trữ khi chưa kiểm tra khả năng giao hàng",
          ),
          p(
            "Inventory absorbs cash and creates storage, deterioration and obsolescence costs. Smaller orders can reduce holding costs but increase order frequency and raise exposure to shortages if deliveries are unreliable. A reorder point responds to expected demand during lead time plus a justified safety buffer. Simple order-size models assume stable demand and costs; use a range of lead times and stockout effects when those assumptions fail. Lower working capital is not a goal if it destroys more value than it releases.",
            "Tồn kho giữ lại vốn và phát sinh chi phí lưu kho, hư hỏng, lỗi thời. Đặt ít mỗi lần có thể giảm chi phí giữ hàng nhưng tăng số lần đặt và dễ hết hàng nếu giao không đều. Điểm đặt hàng lại dựa trên nhu cầu dự kiến trong thời gian chờ giao cộng mức dự trữ an toàn có căn cứ. Mô hình lượng đặt đơn giản giả định nhu cầu và chi phí ổn định; nếu không phù hợp, thử nhiều thời gian giao và hậu quả khi hết hàng. Giảm vốn lưu động không có lợi nếu làm mất nhiều giá trị hơn số vốn giải phóng được.",
          ),
        ],
      ],
    },
    {
      key: "liquidity-policy",
      after: "introduction",
      title: p(
        "Match financing maturity to the need for cash",
        "Chọn kỳ hạn vốn phù hợp với nhu cầu tiền",
      ),
      passage: open.financing,
      focus: p(
        "Compare motives for keeping cash and conditions under which a temporary surplus can be invested. Prioritize the next payment date over quoted yield alone.",
        "So lý do giữ tiền và điều kiện có thể đầu tư phần dư tạm thời. Ưu tiên ngày phải trả tiếp theo thay vì chỉ nhìn lợi suất được báo.",
      ),
      theory: [
        [
          p(
            "Separate a recurring need from a seasonal peak",
            "Tách nhu cầu thường xuyên khỏi cao điểm mùa vụ",
          ),
          p(
            "Permanent working capital is the level of operating assets that remains necessary even at a low point in the cycle. A temporary peak can decline as collections arrive or inventory clears. Funding a permanent need with very short borrowing exposes the firm to repeated renewal and rate risk. A committed line can be useful for temporary needs only within its limit, expiry, collateral and covenants. Factoring accelerates some receipts for a fee; check who retains credit risk and whether the customer will still pay on time.",
            "Vốn lưu động thường xuyên là mức vốn vẫn cần cho tài sản hoạt động ngay cả vào lúc thấp điểm. Nhu cầu tăng tạm thời có thể giảm khi thu được công nợ hoặc bán hết hàng. Dùng nợ rất ngắn để tài trợ nhu cầu thường xuyên khiến doanh nghiệp liên tục phải gia hạn và chịu rủi ro lãi suất. Hạn mức đã cam kết có thể phù hợp với nhu cầu tạm thời, nhưng còn phụ thuộc trần vay, ngày hết hạn, tài sản bảo đảm và các điều kiện hợp đồng. Bao thanh toán giúp nhận sớm một phần tiền phải thu và có phí; xem bên nào chịu rủi ro không thu được nợ và khách có trả đúng hạn không.",
          ),
        ],
        [
          p(
            "Protect cash needed soon",
            "Bảo vệ tiền cần dùng trong thời gian tới",
          ),
          p(
            "Set minimum cash from known payments and plausible delays, not an arbitrary fraction of sales. Compare cost of idle funds with cost of missed payments and emergency funding. Invest a genuine temporary surplus only in forms that preserve necessary access to the cash, with maturity before the planned use and acceptable risk. Stress the credit-line headroom and show both the unfunded cash deficit and any gap to the cash reserve; they are not always the same amount.",
            "Xác định số dư tiền tối thiểu từ các khoản phải trả và khả năng thu chậm, không chọn tùy ý theo tỷ lệ doanh thu. So chi phí giữ tiền nhàn rỗi với hậu quả trả chậm và chi phí vay khẩn cấp. Chỉ đầu tư phần dư thực sự tạm thời vào công cụ có thể chuyển về tiền khi cần, đáo hạn trước ngày dùng và có rủi ro chấp nhận được. Thử trường hợp hạn mức còn ít và báo riêng thiếu tiền để trả với thiếu so với mức dự trữ; hai con số có thể khác nhau.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Forecast assets are 520 and funding before new borrowing is 500. Does that mean the firm has no cash today?",
        "Tài sản dự báo là 520, nguồn vốn trước khi vay thêm là 500. Có thể kết luận hôm nay không còn tiền không?",
      ),
      p(
        "No. The forecast balance-sheet gap is 20 at its date. A dated cash budget is needed to know when and how much cash runs short.",
        "Không. Bảng cân đối thiếu 20 tại ngày dự báo. Cần ngân sách tiền theo từng mốc để biết thiếu lúc nào và bao nhiêu.",
      ),
    ],
    [
      p(
        "Inventory days are 24, collection days 30, and agreed payable days 35. What are the two cycles?",
        "Tồn kho 24 ngày, thu tiền 30 ngày và kỳ trả nhà cung cấp theo thỏa thuận 35 ngày. Hai chu kỳ bằng bao nhiêu?",
      ),
      p(
        "Operating cycle: 54 days. Cash conversion cycle: 54 − 35 = 19 days. The payable period finances part of the operating cycle.",
        "Chu kỳ hoạt động: 54 ngày. Chu kỳ chuyển đổi tiền: 54 − 35 = 19 ngày. Thời gian được trả sau tài trợ một phần chu kỳ hoạt động.",
      ),
    ],
    [
      p(
        "A customer moves a payment from February to March. Is February's sales forecast necessarily lower?",
        "Khách chuyển ngày thanh toán từ tháng 2 sang tháng 3. Doanh thu dự báo tháng 2 có bắt buộc giảm không?",
      ),
      p(
        "No. If the sale and amount are unchanged, move the receipt only; check the February funding gap and March debt repayment again.",
        "Không. Nếu giao dịch và số tiền không đổi, chỉ dời khoản thu; tính lại nhu cầu vốn tháng 2 và khả năng trả nợ tháng 3.",
      ),
    ],
    [
      p(
        "An invoice of 100 gives a 2% discount for paying 20 days earlier. What is the period cost of waiting?",
        "Hóa đơn 100 giảm 2% nếu trả sớm 20 ngày. Chi phí trả chậm tính trong 20 ngày là bao nhiêu?",
      ),
      p(
        "The buyer keeps 98 for 20 more days and pays an extra 2, so the period cost is 2/98 ≈ 2.04%. Compare with the all-in cost of feasible 20-day borrowing.",
        "Người mua giữ lại 98 thêm 20 ngày và trả thêm 2, nên chi phí kỳ bằng 2/98 ≈ 2,04%. So với chi phí gồm mọi khoản phí của một khoản vay 20 ngày có thể dùng.",
      ),
    ],
    [
      p(
        "A firm shortens inventory days but starts missing confirmed orders. Did value necessarily rise?",
        "Doanh nghiệp giảm số ngày tồn kho nhưng không giao được một số đơn đã xác nhận. Giá trị có chắc tăng không?",
      ),
      p(
        "No. Compare released capital and lower storage costs with lost contribution, service penalties and future customer impact.",
        "Không. So vốn được giải phóng và chi phí lưu kho giảm với phần đóng góp bị mất, tiền phạt giao hàng và ảnh hưởng đến khách hàng sau này.",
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
        "- Estimate the effect of capacity and payout assumptions on forecast funding.\n- Build a dated cash budget and explain changes in available credit.\n- Evaluate a change in collections, inventory or supplier terms without ignoring costs and timing.",
        "- Ước tính nhu cầu vốn thay đổi thế nào theo công suất và cổ tức.\n- Lập ngân sách tiền theo thời điểm và giải thích phần hạn mức còn sử dụng được.\n- Đánh giá thay đổi cách thu tiền, giữ tồn kho hoặc trả nhà cung cấp mà vẫn xét chi phí và kỳ hạn.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}
export const corporateFinanceLiquidity = {
  id: financeLiquidityId,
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
      key: "growth-workshop",
      title: "Workshop: Forecast the funding needed for growth",
      titleVi: "Thực hành: Dự báo nhu cầu vốn khi tăng doanh thu",
      content: growthWorkshop(0),
      contentVi: growthWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "cash-budget-workshop",
      title: "Workshop: Build a cash budget and stress the credit line",
      titleVi: "Thực hành: Lập ngân sách tiền và kiểm tra hạn mức vay",
      content: budgetWorkshop(0),
      contentVi: budgetWorkshop(1),
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
