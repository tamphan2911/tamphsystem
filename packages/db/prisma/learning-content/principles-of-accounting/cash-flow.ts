import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { cashFlowWorkshop } from "./cash-flow-workshop";
import { accountingCashFlowReadings as book, accountingId } from "./textbook";

export const cashFlowId = `${accountingId}-cash-flow`;
const title = p(
  "Cash-flow statements and financial analysis",
  "Báo cáo lưu chuyển tiền tệ và phân tích tài chính",
);
const section: TextbookSection = {
  moduleId: cashFlowId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "OpenStax, Chapter 16 and Appendix A: Cash-flow statements and financial statement analysis.",
    "OpenStax, Chương 16 và Phụ lục A: Báo cáo lưu chuyển tiền tệ và phân tích báo cáo tài chính.",
  ),
  map: p(
    "Recall the difference between an accrual and a cash receipt. Classify transactions first, then reconcile operating cash flow by the indirect and direct methods. Finally, compare liquidity and gross margin alongside the cash statement. Prior lessons on receivables, equipment disposals and borrowing are prerequisites.",
    "Ôn lại sự khác nhau giữa khoản ghi nhận dồn tích và khoản thực thu. Sau đó phân loại dòng tiền, đối chiếu tiền từ hoạt động kinh doanh theo hai phương pháp gián tiếp và trực tiếp, rồi đọc tỷ số thanh khoản và lãi gộp cùng với báo cáo lưu chuyển tiền tệ. Bạn cần nắm các phần về phải thu, bán tài sản và đi vay.",
  ),
  concepts: [
    {
      key: "purpose",
      after: "introduction",
      title: p(
        "What the cash-flow statement explains",
        "Báo cáo lưu chuyển tiền tệ giải thích điều gì?",
      ),
      passage: book.purpose,
      focus: p(
        "Trace the change from opening cash to closing cash and distinguish it from net income.",
        "Lần theo chênh lệch giữa tiền đầu và cuối kỳ rồi phân biệt với lợi nhuận.",
      ),
      theory: [
        [
          p(
            "Reconcile a balance with changes during the period",
            "Dùng biến động trong kỳ để đối chiếu số dư",
          ),
          p(
            "The statement of cash flows explains the net change in cash and cash equivalents from the opening reporting date to the closing date. These exercises use just Cash and do not introduce cash-equivalent classification. Opening cash plus operating, investing, and financing net cash flows equals ending cash. The answer should match the balance sheet, but equality alone cannot prove the categories are right.",
            "Báo cáo lưu chuyển tiền tệ giải thích vì sao tiền và tương đương tiền thay đổi từ đầu đến cuối kỳ. Bài này chỉ dùng tài khoản Tiền, chưa xét phân loại tương đương tiền. Tiền đầu kỳ cộng dòng tiền thuần từ kinh doanh, đầu tư và tài chính bằng tiền cuối kỳ. Số cuối kỳ phải khớp bảng cân đối kế toán, nhưng khớp tổng chưa chứng minh từng dòng đã phân đúng nhóm.",
          ),
        ],
        [
          p(
            "Profit and cash answer different questions",
            "Lợi nhuận và tiền trả lời hai câu hỏi khác nhau",
          ),
          p(
            "Revenue can be earned before collection, and expenses can be recognized before payment or without a current cash payment. Conversely, a loan raises cash without creating revenue. A profitable company may be short of cash in a period, and cash can rise even when operations use cash if the company borrows enough. Look at the sources and uses rather than reading the change as a performance score.",
            "Doanh thu có thể phát sinh trước khi thu tiền, chi phí có thể ghi trước khi trả hoặc không kèm khoản chi trong kỳ. Ngược lại, nhận tiền vay làm tăng Tiền nhưng không tạo doanh thu. Có lãi vẫn có thể thiếu tiền; tiền cũng có thể tăng dù kinh doanh chi ròng nếu cơ sở vay đủ nhiều. Cần xem nguồn thu và mục đích chi, không coi tiền tăng hay giảm là thước đo duy nhất về kết quả kinh doanh.",
          ),
        ],
      ],
    },
    {
      key: "cash-classification",
      after: "introduction",
      title: p(
        "Separate operating, investing and financing flows",
        "Phân biệt dòng tiền kinh doanh, đầu tư và tài chính",
      ),
      passage: book.categories,
      focus: p(
        "Compare cash transactions with noncash investing and financing activities that are disclosed separately.",
        "So các giao dịch có thu, chi tiền với nghiệp vụ đầu tư và tài chính không dùng tiền được trình bày riêng.",
      ),
      theory: [
        [
          p(
            "Classify by the nature of what moved cash",
            "Phân loại theo bản chất của khoản thu, chi",
          ),
          p(
            "In the course cases, operating cash flows include customer collections and cash paid for merchandise or wages. Investing includes cash spent on long-lived operating assets and proceeds from selling them. Financing includes borrowing cash, repaying loan principal, issuing shares for cash, and paying dividends. The course examples avoid interest and income tax classification questions; these can depend on the applicable reporting framework.",
            "Trong các bài, dòng tiền kinh doanh gồm thu tiền khách và chi mua hàng hoặc trả lương. Dòng tiền đầu tư gồm chi mua tài sản sử dụng lâu dài và tiền thu bán các tài sản đó. Dòng tiền tài chính gồm nhận tiền vay, trả gốc, thu tiền phát hành cổ phần và chi trả cổ tức. Các ví dụ không yêu cầu phân loại lãi vay hay thuế thu nhập; cách phân loại những khoản đó có thể phụ thuộc khuôn khổ báo cáo áp dụng.",
          ),
        ],
        [
          p(
            "Recognize a noncash event without inventing a cash movement",
            "Ghi nhận nghiệp vụ không dùng tiền mà không tự tạo dòng tiền",
          ),
          p(
            "Buying equipment by signing a note directly with the seller increases both equipment and debt but does not move cash. Disclose the transaction separately if material; do not add an investing outflow and an equal fictional financing inflow just because they would cancel. If the company instead receives loan cash and pays the supplier separately, there are two actual movements, both reported in their categories.",
            "Mua máy bằng cách ký giấy nhận nợ trực tiếp với bên bán làm tăng máy móc và nợ vay, không làm đổi Tiền. Nếu trọng yếu, trình bày nghiệp vụ riêng; không tự thêm một dòng chi đầu tư và một dòng thu tài chính cùng số tiền chỉ vì hai dòng triệt tiêu nhau. Nếu doanh nghiệp thực nhận tiền vay rồi dùng số tiền đó trả bên bán, có hai luồng tiền thực và cần trình bày đúng nhóm cho từng luồng.",
          ),
        ],
      ],
    },
    {
      key: "indirect-method",
      after: "introduction",
      title: p(
        "The indirect method: reconcile income to operating cash",
        "Phương pháp gián tiếp: đối chiếu lợi nhuận với tiền từ kinh doanh",
      ),
      passage: book.indirect,
      focus: p(
        "Trace a noncash expense, an equipment gain, and separate increases in operating assets and liabilities.",
        "Theo dõi một chi phí không chi tiền, một khoản lãi bán máy và phần tăng riêng của tài sản, nợ phải trả từ hoạt động kinh doanh.",
      ),
      theory: [
        [
          p(
            "Remove effects that are not operating cash movements",
            "Loại ảnh hưởng không phải thu, chi kinh doanh",
          ),
          p(
            "Start from net income for the simplified cases. Add back depreciation because it reduced income without a cash payment. Subtract an equipment disposal gain, or add back a disposal loss, so the profit effect of the sale is removed from operations. The actual cash proceeds belong in investing. Adding back depreciation does not mean the business received money from depreciation.",
            "Với các bài giản lược, bắt đầu từ lợi nhuận. Cộng lại khấu hao vì khoản này làm giảm lợi nhuận mà không chi tiền. Trừ lãi thanh lý hoặc cộng lại lỗ thanh lý để loại ảnh hưởng của bán máy khỏi dòng tiền kinh doanh. Tiền thực thu từ bán máy thuộc đầu tư. Cộng lại khấu hao không có nghĩa là doanh nghiệp nhận tiền do khấu hao.",
          ),
        ],
        [
          p(
            "Use operating working-capital changes and check exceptions",
            "Dùng thay đổi vốn lưu động từ kinh doanh và kiểm tra ngoại lệ",
          ),
          p(
            "An increase in receivables usually means more revenue than cash collected; subtract it under the unit's assumptions. More inventory can tie up cash; subtract the increase. An increase in operating payables means some recognized purchases or expenses remain unpaid; add the increase. Use opposite signs for decreases. Do not apply this rule to every current account: classify loan principal separately, and remove write-offs or noncash balance changes before treating differences as cash adjustments.",
            "Nếu phải thu tăng, theo giả định của bài doanh thu lớn hơn tiền đã thu, nên trừ phần tăng. Tồn kho tăng có thể làm tiền bị giữ lại trong hàng; trừ phần tăng. Nợ phải trả từ hoạt động tăng nghĩa là còn khoản mua hoặc chi phí chưa thanh toán; cộng phần tăng. Nếu số dư giảm thì đổi dấu. Không áp dụng cho mọi tài khoản ngắn hạn: tách nợ gốc và kiểm tra khoản xóa nợ hay biến động không dùng tiền trước khi điều chỉnh dòng tiền.",
          ),
        ],
      ],
    },
    {
      key: "direct-method",
      after: "introduction",
      title: p(
        "The direct method: derive receipts and payments",
        "Phương pháp trực tiếp: tính từng khoản tiền thu, chi",
      ),
      passage: book.direct,
      focus: p(
        "Compare cash collected from customers and cash paid to suppliers with the operating total under the indirect method.",
        "So tiền thu từ khách, tiền trả nhà cung cấp với tổng dòng tiền kinh doanh theo phương pháp gián tiếp.",
      ),
      theory: [
        [
          p(
            "Follow each operating account separately",
            "Tách từng khoản mục phát sinh từ kinh doanh",
          ),
          p(
            "With only credit sales and collections, receipts equal sales minus the increase in receivables. With no inventory losses or returns, purchases equal cost of sales plus the increase in inventory. With all purchases on account, cash paid to suppliers equals purchases minus the increase in trade payables. With wages expense and cash payments as the only movements in wages payable, cash wages paid equal expense minus the increase in that payable. If account movements are more complex, begin with actual cash records or reconciliations rather than using these short formulas blindly.",
            "Nếu chỉ có bán chịu và thu tiền, tiền thu bằng doanh thu trừ phần tăng phải thu. Nếu không có hao hụt hay hàng trả lại, hàng mua bằng giá vốn hàng bán cộng phần tăng tồn kho. Nếu mọi khoản mua đều qua phải trả, tiền trả nhà cung cấp bằng giá trị hàng mua trừ phần tăng phải trả người bán. Nếu nợ lương chỉ thay đổi vì ghi chi phí và trả lương thì tiền lương đã trả bằng chi phí lương trừ phần tăng nợ lương. Nếu có thêm nghiệp vụ, nên dùng sổ tiền hoặc lập bảng đối chiếu chi tiết thay vì áp công thức này máy móc.",
          ),
        ],
        [
          p(
            "Two presentations should reach the same operating total",
            "Hai cách trình bày phải ra cùng tổng dòng tiền kinh doanh",
          ),
          p(
            "The direct method shows cash received and cash paid by category. The indirect method explains the difference between reported profit and the same net operating cash. The choice does not change investing and financing flows in these exercises. If the two totals differ, recheck the cash records and account movements, and confirm that noncash items were not treated as receipts or payments.",
            "Phương pháp trực tiếp cho biết nhóm nào thu và chi bao nhiêu tiền. Phương pháp gián tiếp giải thích vì sao lợi nhuận khác với dòng tiền kinh doanh thuần. Trong bài, chọn cách nào cũng không đổi dòng tiền đầu tư và tài chính. Nếu hai tổng khác nhau, kiểm tra sổ tiền, biến động các tài khoản liên quan và xem có đưa nhầm nghiệp vụ không dùng tiền vào thu, chi không.",
          ),
        ],
      ],
    },
    {
      key: "ratios",
      after: "introduction",
      title: p(
        "Read liquidity and profitability ratios with context",
        "Đọc tỷ số thanh khoản và lợi nhuận trong bối cảnh",
      ),
      passage: book.ratios,
      focus: p(
        "Focus on current ratio, quick ratio, gross margin, and the importance of a basis of comparison.",
        "Tập trung vào hệ số thanh toán hiện hành, hệ số nhanh, tỷ suất lợi nhuận gộp và cơ sở so sánh.",
      ),
      theory: [
        [
          p(
            "Distinguish reporting-date ratios from period ratios",
            "Phân biệt tỷ số tại ngày báo cáo và tỷ số trong kỳ",
          ),
          p(
            "Current ratio divides current assets by current liabilities. For these exercises, the quick numerator is cash plus net trade receivables, excluding inventory and prepayments; there are no short-term investments. Divide by the same current liabilities. Both ratios are snapshots. Gross margin uses (net sales − cost of sales) ÷ net sales for a period, assuming positive net sales. Do not interpret a ratio with a zero denominator as a finite number.",
            "Hệ số thanh toán hiện hành lấy tài sản ngắn hạn chia nợ ngắn hạn. Trong bài, tử số hệ số nhanh gồm Tiền và Phải thu khách hàng thuần, không gồm hàng tồn và khoản trả trước; không có đầu tư ngắn hạn. Mẫu số vẫn là nợ ngắn hạn. Hai hệ số phản ánh tình hình tại một ngày. Tỷ suất lợi nhuận gộp tính cho cả kỳ bằng (doanh thu thuần − giá vốn) ÷ doanh thu thuần, với doanh thu thuần dương. Nếu mẫu số bằng 0 thì không diễn giải tỷ số như một số hữu hạn.",
          ),
        ],
        [
          p(
            "Ask what moved the numerator and denominator",
            "Xem tử số và mẫu số thay đổi vì đâu",
          ),
          p(
            "A high current ratio does not guarantee bills can be paid tomorrow if inventory is slow or receivables are overdue. Compare consistent definitions across dates or peers and read the maturity schedule, inventory turnover context, and the statement of cash flows. A higher margin may reflect a product mix change, not better collections. A ratio is a prompt for investigation, not a universal grade or investment recommendation.",
            "Hệ số hiện hành cao không bảo đảm ngày mai trả được nợ nếu hàng bán chậm hoặc khách quá hạn. Khi so với kỳ trước hay đơn vị khác, dùng cùng cách tính và xem lịch nợ đến hạn, tình hình luân chuyển hàng và báo cáo lưu chuyển tiền tệ. Tỷ suất gộp cao hơn có thể do bán nhiều mặt hàng có lãi cao, không có nghĩa thu tiền tốt hơn. Tỷ số giúp đặt câu hỏi kiểm tra, không phải thang điểm chung hay khuyến nghị đầu tư.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Cash rose after a bank loan. Did the increase prove that the business made a profit?",
        "Tiền tăng sau khi vay ngân hàng. Điều đó có chứng minh cơ sở có lãi không?",
      ),
      p(
        "No. The receipt is a financing inflow and creates a liability. Profit refers to revenues and expenses, not all cash receipts.",
        "Không. Nhận tiền vay là dòng tiền tài chính và làm tăng nợ. Lợi nhuận dựa trên doanh thu, chi phí, không phải mọi khoản thu tiền.",
      ),
    ],
    [
      p(
        "Why can a cash equipment sale have two different amounts in the cash-flow analysis?",
        "Vì sao bán máy thu tiền có thể xuất hiện với hai số khác nhau khi phân tích dòng tiền?",
      ),
      p(
        "Cash proceeds are shown under investing. The gain or loss included in net income is removed from the indirect operating reconciliation. They are not two cash receipts.",
        "Tiền thực thu trình bày ở đầu tư. Lãi hoặc lỗ đã nằm trong lợi nhuận được loại khi đối chiếu dòng tiền kinh doanh gián tiếp. Đây không phải hai khoản thu tiền.",
      ),
    ],
    [
      p(
        "Can buying equipment with a note change debt without increasing financing cash?",
        "Mua máy bằng giấy nhận nợ có thể làm tăng nợ mà không tăng dòng tiền tài chính không?",
      ),
      p(
        "Yes. If no cash changes hands, the asset and liability increase, but the transaction is disclosed separately rather than included in cash totals.",
        "Có. Nếu không trao đổi tiền, tài sản và nợ cùng tăng. Trình bày riêng nghiệp vụ, không cộng vào dòng tiền.",
      ),
    ],
    [
      p(
        "Why subtract an increase in receivables from sales in the direct calculation?",
        "Vì sao khi tính trực tiếp phải lấy doanh thu trừ phần tăng phải thu?",
      ),
      p(
        "With only credit sales and collections, that part of recorded revenue has not been collected by the cut-off. The rule needs separate checks if other entries changed receivables.",
        "Nếu chỉ có bán chịu và thu tiền, phần doanh thu đó chưa thu đến ngày chốt. Nếu có bút toán khác làm thay đổi phải thu thì phải kiểm tra riêng.",
      ),
    ],
    [
      p(
        "What evidence would you seek if the current ratio increased but operating cash decreased?",
        "Nếu hệ số hiện hành tăng nhưng dòng tiền kinh doanh giảm, cần xem thêm gì?",
      ),
      p(
        "Compare the assets supporting the ratio and their conversion to cash, for example customer aging and inventory movement. Check when liabilities fall due. The snapshot and the cash flow describe different things.",
        "Xem khoản tài sản nào làm hệ số tăng và khả năng đổi thành tiền, chẳng hạn tuổi nợ khách hàng và biến động tồn kho. Kiểm tra ngày đến hạn của nợ. Tỷ số tại một ngày và dòng tiền trong kỳ phản ánh hai việc khác nhau.",
      ),
    ],
  ],
  reviewLinks: [book.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Classify three types of cash flows and identify a noncash transaction.\n- Reconcile operating cash by two methods and match ending cash to the balance sheet.\n- Calculate and interpret liquidity ratios and gross margin with stated limits.",
        "- Phân loại ba nhóm dòng tiền và nhận diện nghiệp vụ không dùng tiền.\n- Tính dòng tiền kinh doanh theo hai phương pháp và đối chiếu tiền cuối kỳ với bảng cân đối kế toán.\n- Tính, diễn giải tỷ số thanh khoản và tỷ suất lợi nhuận gộp, đồng thời nêu giới hạn.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const accountingCashFlow = {
  id: cashFlowId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 6,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "cash-flow-workshop",
      title: "Workshop: Reconcile a wholesaler's cash and ratios",
      titleVi: "Thực hành: Đối chiếu dòng tiền và tỷ số của cơ sở bán buôn",
      content: cashFlowWorkshop(0),
      contentVi: cashFlowWorkshop(1),
      estimatedMinutes: 35,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
