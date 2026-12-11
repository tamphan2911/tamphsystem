import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { financeFoundationsWorkshop } from "./foundations-workshop";
import {
  corporateFinanceId,
  financeFoundationsReadings as open,
} from "./textbook";

export const corporateFinanceFoundationsId = `${corporateFinanceId}-foundations`;
const title = p(
  "Financial decisions and cash from the business",
  "Quyết định tài chính và dòng tiền của doanh nghiệp",
);
const section: TextbookSection = {
  moduleId: corporateFinanceFoundationsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, §§1.1, 1.3–1.4 (pp. 2–17), §§2.1–2.3 (pp. 31–44), and §3.1 (pp. 70–73). Use the assigned open readings if you do not have the book.",
    "Ross và cộng sự, ấn bản Canada thứ 10, mục 1.1, 1.3–1.4 (trang 2–17), mục 2.1–2.3 (trang 31–44) và mục 3.1 (trang 70–73). Nếu không có sách, dùng các phần đọc mở được giao.",
  ),
  map: p(
    "Recall how financial statements link from Principles of Accounting. Then classify the decisions, separate profit from cash, measure operating reinvestment, and reconcile cash for investors. Use simple arithmetic or a spreadsheet. No programming is required.",
    "Ôn lại cách ba báo cáo tài chính liên kết ở Nguyên lý kế toán. Sau đó phân loại quyết định tài chính, tách lợi nhuận khỏi tiền, tính phần tái đầu tư vào hoạt động và đối chiếu dòng tiền dành cho nhà đầu tư. Có thể dùng phép tính tay hoặc bảng tính, không cần lập trình.",
  ),
  concepts: [
    {
      key: "decisions",
      after: "introduction",
      title: p(
        "Investing, financing and payout decisions",
        "Quyết định đầu tư, tài trợ và phân phối lợi nhuận",
      ),
      passage: open.decisions,
      focus: p(
        "Compare the financial manager's roles. Identify a decision that changes operating assets and a separate decision about who provides funding.",
        "So sánh vai trò của người quản lý tài chính. Tìm một quyết định làm thay đổi tài sản hoạt động và một quyết định riêng về nguồn vốn.",
      ),
      theory: [
        [
          p(
            "Separate what the firm does from how it pays for it",
            "Tách phương án kinh doanh khỏi cách huy động vốn",
          ),
          p(
            "Investment decisions use resources to obtain future benefits, such as choosing whether to add a production line. Working-capital management keeps ordinary operations funded while stock is held and invoices are collected. Financing decisions determine how to fund assets, for example through borrowing or new equity. Payout decisions concern how much to distribute or retain. A cash dividend uses existing cash; it does not make the operations more profitable by itself.",
            "Quyết định đầu tư dùng nguồn lực hôm nay để tạo lợi ích sau này, chẳng hạn xét có nên lắp thêm dây chuyền hay không. Quản trị vốn lưu động bảo đảm hoạt động thường ngày có tiền trong lúc giữ hàng và chờ khách thanh toán. Quyết định tài trợ chọn nguồn vốn, như vay hoặc phát hành cổ phần. Quyết định phân phối chọn giữ lại hay chi trả lợi nhuận. Chia cổ tức dùng tiền đã có, không tự làm hoạt động kinh doanh sinh lợi hơn.",
          ),
        ],
        [
          p(
            "Value is not simply this year's profit",
            "Giá trị không chỉ là lợi nhuận năm nay",
          ),
          p(
            "A decision can lower near-term accounting profit yet create value if it improves well-supported future cash flows enough for their timing and risk. A manager's own incentive may not match the owners' objective; explain the decision with transparent forecasts, accountable review, and attention to obligations rather than choosing the result that improves one metric. Firm-value analysis does not remove legal or ethical constraints.",
            "Một quyết định có thể làm giảm lợi nhuận trước mắt nhưng vẫn tạo giá trị nếu dòng tiền tương lai tăng đủ để bù thời gian chờ và rủi ro. Lợi ích riêng của người quản lý có thể khác mục tiêu của chủ sở hữu. Vì vậy, cần nêu rõ giả định dự báo, người chịu trách nhiệm kiểm tra và những nghĩa vụ phải thực hiện, thay vì chọn phương án chỉ làm đẹp một chỉ tiêu. Phân tích giá trị không thay thế nghĩa vụ pháp lý hay chuẩn mực đạo đức.",
          ),
        ],
      ],
    },
    {
      key: "profit-and-cash",
      after: "introduction",
      title: p(
        "Do not confuse profit, reported cash, and valuation cash flow",
        "Phân biệt lợi nhuận, dòng tiền báo cáo và dòng tiền định giá",
      ),
      passage: open.cashStatement,
      focus: p(
        "Find the bridge from net income to reported operating cash. Pay attention to which balance-sheet changes explain the difference.",
        "Tìm phần đối chiếu lợi nhuận sau thuế với dòng tiền kinh doanh trên báo cáo. Chú ý khoản mục nào trên bảng cân đối kế toán giải thích chênh lệch.",
      ),
      theory: [
        [
          p(
            "Net income includes financing and accrual effects",
            "Lợi nhuận sau thuế chịu ảnh hưởng của tài trợ và ghi nhận dồn tích",
          ),
          p(
            "EBIT is earnings before interest and tax. In the examples it is after expenses such as depreciation but before paying lenders for the use of their money. Net income subtracts interest expense and actual tax in the simplified case, whether cash collections match revenue or not. Neither profit measure is a record of all cash received and paid.",
            "EBIT là lợi nhuận trước lãi vay và thuế. Trong các ví dụ, EBIT đã trừ chi phí như khấu hao nhưng chưa trừ chi phí sử dụng vốn vay. Từ EBIT trừ lãi vay và thuế thực tế sẽ ra lợi nhuận sau thuế trong bài giản lược, dù tiền thu có bằng doanh thu hay không. Cả hai chỉ tiêu lợi nhuận đều không phải bảng tổng hợp mọi khoản thu và chi.",
          ),
        ],
        [
          p(
            "Reported operating cash depends on what the statement includes",
            "Dòng tiền kinh doanh trên báo cáo phụ thuộc khoản nào được đưa vào",
          ),
          p(
            "In this unit's fictional cash statement, interest paid sits in operating cash. In valuation, the aim is to estimate cash generated by operations before debt and equity funding decisions. Start from the same operating economics but use an explicitly defined cash measure. Do not assume 'cash from operations minus capital spending' is always unlevered free cash if reported operations already deduct interest or tax differs from the unlevered assumption.",
            "Trên báo cáo giả định của bài, lãi vay đã trả nằm trong dòng tiền kinh doanh. Khi định giá, mục tiêu là tính tiền do hoạt động tạo ra trước quyết định tài trợ bằng nợ hay vốn góp. Phải nêu rõ đang dùng chỉ tiêu dòng tiền nào. Không mặc định lấy dòng tiền kinh doanh trên báo cáo trừ chi đầu tư là ra dòng tiền trước tài trợ, nhất là khi đã trừ lãi vay hoặc thuế thực tế khác thuế giả định trên hoạt động.",
          ),
        ],
      ],
    },
    {
      key: "working-capital",
      after: "introduction",
      title: p(
        "Measure operating working capital and explain its sign",
        "Tính vốn lưu động hoạt động và giải thích dấu tăng, giảm",
      ),
      passage: open.workingCapital,
      focus: p(
        "Read the broad working-capital definition first, then compare it with the narrower operating accounts used in this course's cash schedules.",
        "Đọc định nghĩa vốn lưu động theo nghĩa rộng, rồi so với nhóm tài khoản hoạt động hẹp hơn dùng trong các bảng dòng tiền của khóa học.",
      ),
      theory: [
        [
          p(
            "State the definition before taking a change",
            "Nêu cách tính trước khi lấy chênh lệch",
          ),
          p(
            "A broad accounting view uses current assets minus current liabilities. For this valuation unit use operating working capital = trade receivables + inventory − trade payables. We exclude cash and interest-bearing debt because cash is tracked separately and borrowing is financing. Other operating accruals could be relevant in a fuller model; state what was included. Use closing minus opening working capital, not the closing balance alone.",
            "Theo cách nhìn kế toán rộng, vốn lưu động ròng bằng tài sản ngắn hạn trừ nợ ngắn hạn. Bài định giá này dùng vốn lưu động hoạt động = phải thu khách hàng + hàng tồn kho − phải trả nhà cung cấp. Loại Tiền và nợ vay có lãi vì theo dõi tiền riêng, còn vay thuộc tài trợ. Mô hình đầy đủ có thể xét thêm khoản dồn tích hoạt động khác; cần ghi rõ đã tính những khoản nào. Lấy số cuối kỳ trừ đầu kỳ, không dùng riêng số cuối kỳ.",
          ),
        ],
        [
          p(
            "Link each sign to the business event",
            "Giải thích dấu theo nghiệp vụ thực tế",
          ),
          p(
            "Growing receivables delay collections relative to reported sales. More stock uses cash or creates a supplier obligation. More trade payables mean the firm can hold off paying some of the purchase cost. When the operating balance increases overall, subtract the change from free cash. When it decreases, the business has released cash, though one-time releases do not automatically recur.",
            "Phải thu tăng nghĩa là thu tiền chậm hơn số đã ghi doanh thu. Tồn kho tăng cần tiền hoặc phát sinh khoản phải trả. Phải trả người bán tăng nghĩa là cơ sở chưa phải thanh toán một phần tiền hàng. Nếu vốn lưu động hoạt động tăng ròng, trừ phần tăng khỏi dòng tiền tự do. Nếu giảm thì có tiền được giải phóng, nhưng khoản thu hồi một lần không mặc định lặp lại.",
          ),
        ],
      ],
    },
    {
      key: "firm-cash",
      after: "introduction",
      title: p(
        "Bridge operating cash, reinvestment and cash to investors",
        "Nối dòng tiền hoạt động, tái đầu tư và tiền dành cho nhà đầu tư",
      ),
      passage: open.firmCash,
      focus: p(
        "Compare the text's starting point with our EBIT-based bridge. Explain why you must align interest and taxes before comparing the results.",
        "So điểm xuất phát trong tài liệu với cách tính từ EBIT của bài. Giải thích vì sao phải xử lý thống nhất lãi vay và thuế trước khi so kết quả.",
      ),
      theory: [
        [
          p(
            "Calculate cash generated before funding decisions",
            "Tính tiền tạo ra trước quyết định huy động vốn",
          ),
          p(
            "Under the unit's assumptions, FCFF = EBIT after hypothetical operating tax + depreciation − net cash capital spending − increase in operating working capital. Add depreciation because it was deducted from EBIT but did not use current cash. Equipment cash purchases still consume cash; if there are equipment sales, use the given net spending and do not count a gain in operating EBIT. The tax assumption is for teaching, not a rule for Canadian or Vietnamese filings.",
            "Theo giả định của bài, FCFF = EBIT sau thuế hoạt động giả định + khấu hao − chi đầu tư ròng bằng tiền − phần tăng vốn lưu động hoạt động. Cộng lại khấu hao vì đã trừ khi tính EBIT nhưng không chi tiền kỳ này. Chi mua thiết bị vẫn làm giảm tiền; nếu có bán thiết bị, dùng chi ròng đã cho và không tính lãi bán vào EBIT hoạt động. Thuế chỉ là giả định học tập, không phải quy định kê khai ở Canada hay Việt Nam.",
          ),
        ],
        [
          p(
            "Use a consistent bridge to lenders, owners and closing cash",
            "Dùng cùng quy ước khi đối chiếu với bên cho vay, cổ đông và tiền cuối kỳ",
          ),
          p(
            "Net cash paid to lenders is interest and principal paid minus new borrowing. Net cash paid to owners is cash distributions and share repurchases minus proceeds from new shares. A negative net payment means that group supplied cash. In a matched case where operating tax equals actual tax, with no extra reconciling items, firm free cash minus cash paid to both groups is the increase in cash. It equals net payouts only if cash does not accumulate or run down in that case.",
            "Tiền chi ròng cho bên cho vay bằng lãi và gốc đã trả trừ tiền vay mới. Tiền chi ròng cho chủ sở hữu bằng tiền phân phối và mua lại cổ phần trừ tiền thu phát hành. Số âm nghĩa là nhóm đó cấp tiền ròng cho doanh nghiệp. Nếu thuế hoạt động bằng thuế thực tế và không có khoản đối chiếu khác, lấy dòng tiền tự do trừ tiền chi ròng cho cả hai nhóm sẽ ra mức tăng Tiền. Chỉ khi Tiền không đổi thì dòng tiền tự do mới bằng tổng chi ròng cho hai nhóm trong mô hình này.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Does choosing to buy a machine automatically determine how to fund it?",
        "Quyết định mua máy có tự quyết định nguồn tiền mua không?",
      ),
      p(
        "No. Buying the machine is an investment. Borrowing or issuing equity to pay for it is a separate funding choice, with different cash payments and risks.",
        "Không. Mua máy là quyết định đầu tư. Vay hoặc phát hành cổ phần để trả tiền là quyết định tài trợ riêng, với nghĩa vụ chi trả và rủi ro khác nhau.",
      ),
    ],
    [
      p(
        "Can a rise in receivables lower free cash even if EBIT is unchanged?",
        "Phải thu tăng có làm giảm dòng tiền tự do dù EBIT không đổi không?",
      ),
      p(
        "Yes. If the increase comes from delayed collections, the cash is tied up in operating working capital. Do not treat it as lower revenue without evidence.",
        "Có. Nếu tăng do thu tiền chậm, tiền nằm thêm trong vốn lưu động hoạt động. Không coi đó là doanh thu giảm nếu không có căn cứ.",
      ),
    ],
    [
      p(
        "Why exclude borrowing from operating working capital?",
        "Vì sao loại nợ vay khỏi vốn lưu động hoạt động?",
      ),
      p(
        "The course definition isolates cash tied up in ordinary sales and purchasing. Borrowing is a source of financing, so it is analyzed separately even if due soon.",
        "Cách tính của bài tách phần tiền nằm trong hoạt động mua bán thường ngày. Vay là nguồn tài trợ nên theo dõi riêng, kể cả khi sắp đến hạn.",
      ),
    ],
    [
      p(
        "Does interest paid belong in the FCFF deduction before financing?",
        "Khi tính FCFF trước tài trợ, có trừ lãi vay đã trả không?",
      ),
      p(
        "Not in the EBIT-based schedule. Interest paid is cash to lenders. The accounting operating cash line may already include it, so definitions must be reconciled.",
        "Không, nếu tính từ EBIT theo cách trong bài. Lãi đã trả là tiền chi cho bên cho vay. Dòng tiền kinh doanh trên báo cáo có thể đã trừ khoản đó, nên cần đối chiếu cách tính.",
      ),
    ],
    [
      p(
        "What does negative cash paid to lenders mean?",
        "Tiền chi ròng cho bên cho vay mang dấu âm nghĩa là gì?",
      ),
      p(
        "On the stated definitions, net borrowing exceeds interest and principal paid. The firm received cash from lenders on net; it did not pay negative interest.",
        "Theo quy ước của bài, tiền vay mới lớn hơn tổng gốc và lãi đã trả. Cơ sở nhận tiền ròng từ bên cho vay, không phải trả lãi âm.",
      ),
    ],
  ],
  reviewLinks: [open.practice],
  practiceSource: p(
    "Use the open summary to check definitions. The original checks above can be completed without the paid textbook.",
    "Dùng phần tóm tắt mở để đối chiếu định nghĩa. Có thể làm các câu tự kiểm ở trên mà không cần sách có phí.",
  ),
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Separate investment, funding and payout decisions.\n- Calculate operating working-capital changes and free cash available to investors.\n- Reconcile reported cash to operating, investing and financing decisions.",
        "- Phân biệt quyết định đầu tư, tài trợ và phân phối lợi nhuận.\n- Tính biến động vốn lưu động hoạt động và dòng tiền tự do dành cho nhà đầu tư.\n- Đối chiếu tiền trên báo cáo với quyết định kinh doanh, đầu tư và tài trợ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceFoundations = {
  id: corporateFinanceFoundationsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "annual-cash-workshop",
      title: "Workshop: Reconcile a packaging supplier's annual cash",
      titleVi: "Thực hành: Đối chiếu dòng tiền năm của doanh nghiệp bao bì",
      content: financeFoundationsWorkshop(0),
      contentVi: financeFoundationsWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
