import { originationLesson as lesson } from "./origination-foundation";
import { t } from "./model";

const capacity = [
  "§10.25(3)",
  t(
    "Track the distinction between past performance and projected cash flow under different assumptions.",
    "Phân biệt kết quả trả nợ trước đây với dòng tiền dự kiến theo từng giả định.",
  ),
] as const;
export const originationCash = [
  lesson(
    "reconcile-cash-evidence-before-underwriting",
    t(
      "Reliability of receipts and cash-flow evidence",
      "Độ tin cậy của chứng từ thu tiền và dòng tiền",
    ),
    [
      t(
        "Credit evidence supports a specific claim about repayment. An order shows intent, an invoice shows an amount claimed, and a receipt or posted deposit can show collection. Reconciliation connects records that describe the same event so it is not counted twice.",
        "Chứng từ thẩm định phải làm căn cứ cho một nhận định cụ thể về khả năng trả nợ. Đơn hàng cho thấy ý định mua, hóa đơn ghi khoản phải thu, còn phiếu thu hoặc tiền đã vào tài khoản cho thấy đã thu. Đối chiếu giúp nối các bản ghi của cùng một giao dịch để không cộng trùng.",
      ),
      t(
        "Set a cutoff and match invoice, channel, amount and settlement reference. Check duplicates and fees. Keep unmatched items in a separate list with proposed evidence needed. A known nonpayment and a missing document are different states.",
        "Chọn mốc báo cáo và ghép theo hóa đơn, kênh, số tiền và mã quyết toán. Kiểm tra giao dịch trùng và khoản phí. Tách các dòng chưa khớp sang danh sách riêng, nêu chứng từ cần bổ sung. Đã xác nhận chưa trả khác với chưa có đủ chứng từ.",
      ),
      t(
        "A matched deposit can still include nonoperating receipts such as owner transfers or borrowing. It proves receipt, not that the cash recurs. Do not attribute an unmatched deposit to sales simply because the amounts are close.",
        "Tiền vào tài khoản dù đối chiếu được vẫn có thể là khoản ngoài hoạt động, như chủ góp tiền hay tiền đi vay. Số đó chứng minh đã nhận nhưng không cho thấy sẽ lặp lại. Không gán một khoản chưa khớp cho doanh thu chỉ vì hai số tiền gần bằng nhau.",
      ),
    ],
    [
      t(
        "Orders show 18 million VND. The provider reports 12 million settled before the cutoff, including a 2 million sale also listed as deposited by the bank. Verified gross receipts are 12 million, not 14 or 18. The remaining 6 million needs collection evidence.",
        "Đơn hàng ghi 18 triệu đồng. Nhà cung cấp báo đã quyết toán 12 triệu trước mốc, trong đó có giao dịch 2 triệu cũng xuất hiện trên sao kê. Tiền thu gộp đã xác minh là 12 triệu, không phải 14 hay 18. Phần 6 triệu còn lại cần bằng chứng thu tiền.",
      ),
      t(
        "If the 2 million bank deposit is an unrelated owner contribution, do not match it to the provider settlement; excluding it from operating cash still requires a reason.",
        "Nếu khoản ngân hàng 2 triệu là tiền chủ góp không liên quan, không ghép vào quyết toán của nhà cung cấp; cần ghi rõ lý do loại khỏi dòng tiền hoạt động.",
      ),
    ],
    [
      t(
        "Invoices total 21 million VND. Verified collections are 10 million by bank transfer and 4 million from the till, including a distinct 1 million till receipt missing an invoice number. Separately, an owner adds 3 million. State documented operational collection, what must be matched before claiming all collections link to invoices, and the amount of owner funding.",
        "Hóa đơn tổng 21 triệu đồng. Đã xác minh thu 10 triệu qua ngân hàng và 4 triệu tại quầy; trong đó có phiếu thu riêng 1 triệu còn thiếu số hóa đơn. Ngoài ra chủ quầy góp 3 triệu. Nêu tổng tiền thu hoạt động đã có chứng từ, phần cần ghép để khẳng định mọi khoản thu đều nối được với hóa đơn, và số vốn chủ góp.",
      ),
      t(
        "Collections are 14 million; precisely 1 million remains unlinked to an invoice even though it is recorded as an operational receipt. The owner adds 3 million separately, not sales cash. Full invoice collection cannot be inferred.",
        "Có chứng từ thu 14 triệu. Trong đó 1 triệu là tiền thu hoạt động nhưng chưa ghép được với hóa đơn. Chủ góp riêng 3 triệu, không phải tiền bán hàng. Chưa thể kết luận mọi hóa đơn đã được thu.",
      ),
    ],
    [
      t(
        "A provider payout and bank credit share a verified settlement identifier. How many collections do they support?",
        "Tiền quyết toán và khoản ghi có ngân hàng cùng mã quyết toán đã kiểm. Hai bản ghi chứng minh bao nhiêu lần thu?",
      ),
      t(
        "One collection with two supporting records.",
        "Một lần thu có hai chứng từ.",
      ),
      t("Two separate collections.", "Hai lần thu riêng."),
      t("No collection can be recorded.", "Không ghi nhận được lần thu nào."),
    ],
    t(
      "The deposit is the bank-side record of the same payout; keep both records but count the event once.",
      "Khoản ghi có là bản ghi phía ngân hàng của cùng một lần quyết toán; giữ cả hai chứng từ nhưng chỉ cộng một lần.",
    ),
    capacity,
  ),
  lesson(
    "distinguish-operating-cash-from-financing-inflows",
    t(
      "Recurring cash versus one-off funding",
      "Dòng tiền lặp lại và khoản tài trợ một lần",
    ),
    [
      t(
        "Available cash and recurring repayment capacity answer different questions. A capital injection raises the current cash balance but may not happen next month. Borrowing adds cash today and creates future payment obligations. One-off asset sales or rebates are also different from recurring trading revenue.",
        "Tiền hiện có và khả năng trả nợ từ dòng tiền thường xuyên trả lời hai câu hỏi khác nhau. Chủ góp vốn làm số dư hôm nay tăng nhưng tháng sau có thể không góp tiếp. Vay làm tăng tiền hiện tại và tạo nghĩa vụ trả sau. Bán tài sản hay nhận hoàn phí một lần cũng khác với tiền thu bán hàng thường xuyên.",
      ),
      t(
        "Start with dated operating collections, subtract necessary operating outflows, then identify any existing scheduled debt commitments. Record opening reserves and one-off inflows in a cash bridge, but do not repeat them in the recurring base. If a contractual source really recurs, document its amount, timing and conditions.",
        "Bắt đầu từ tiền thu hoạt động có ngày, trừ khoản chi cần thiết rồi xác định lịch nợ hiện có. Ghi tiền dự trữ đầu kỳ và khoản thu một lần vào bảng đối chiếu tiền, nhưng không lặp lại chúng trong phần dòng tiền thường xuyên. Nếu một khoản theo hợp đồng thực sự lặp lại, ghi rõ số tiền, thời điểm và điều kiện.",
      ),
      t(
        "A seasonal business may have recurring cash flows that differ substantially by month. Do not normalize a peak month across the year; use a comparable season or explicitly model each due period.",
        "Cơ sở kinh doanh theo mùa có thể có dòng tiền thường xuyên rất khác nhau giữa các tháng. Không lấy tháng cao điểm làm chuẩn cho cả năm; dùng kỳ cùng mùa hoặc lập dự báo riêng cho từng kỳ đến hạn.",
      ),
    ],
    [
      t(
        "This month verified sales bring 19 million VND, necessary operating expenses cost 13 million, and an owner adds 5 million once. Ignoring other movements, cash increases by 11 million; recurring operating cash before debt payments is 6 million.",
        "Tháng này đã xác minh thu bán hàng 19 triệu đồng, chi hoạt động cần thiết 13 triệu và chủ góp thêm một lần 5 triệu. Không có biến động khác, tiền tăng 11 triệu; dòng tiền hoạt động thường xuyên trước trả nợ là 6 triệu.",
      ),
      t(
        "If the owner contribution arrived after the scheduled payment, it cannot cover that earlier due date unless another verified source bridges it.",
        "Nếu vốn chủ về sau ngày đến hạn, khoản đó không dùng để trả kỳ trước, trừ khi có nguồn khác đã xác minh bù vào khoảng trống.",
      ),
    ],
    [
      t(
        "Collections are 27 million VND, necessary costs 18 million, and a one-off asset sale adds 4 million. Existing debt service is 3 million and a proposed loan adds 5 million this period. Give cash left after both debts with and without the asset sale.",
        "Tiền thu là 27 triệu đồng, chi cần thiết 18 triệu, bán tài sản một lần thu thêm 4 triệu. Nợ cũ đến hạn 3 triệu, khoản mới thêm 5 triệu trong kỳ. Tính tiền còn sau cả hai khoản nợ, có và không có tiền bán tài sản.",
      ),
      t(
        "Without the sale: 27 − 18 − 3 − 5 = 1 million. With it: 5 million. The difference is a one-off buffer, not a recurring increase in capacity.",
        "Không bán: 27 − 18 − 3 − 5 = 1 triệu. Có bán: 5 triệu. Chênh lệch là khoản đệm một lần, không phải khả năng trả nợ thường xuyên tăng thêm.",
      ),
    ],
    [
      t(
        "Which item belongs outside recurring operating cash?",
        "Khoản nào phải tách khỏi dòng tiền hoạt động thường xuyên?",
      ),
      t(
        "A one-off cash injection from the owner.",
        "Khoản chủ góp tiền một lần.",
      ),
      t(
        "Ordinary customer payments for fulfilled orders.",
        "Tiền khách trả cho các đơn đã hoàn thành.",
      ),
      t(
        "Recurring wages for staff working in the store.",
        "Tiền lương thường xuyên của nhân viên cửa hàng.",
      ),
    ],
    t(
      "Owner financing raises the cash balance but is not operating receipt from serving customers.",
      "Vốn chủ làm số dư tiền tăng nhưng không phải khoản thu hoạt động từ khách hàng.",
    ),
    capacity,
  ),
  lesson(
    "check-payment-date-coverage-not-just-period-total",
    t(
      "Debt service coverage versus cash on the due date",
      "Hệ số trả nợ theo kỳ và số tiền có đúng ngày đến hạn",
    ),
    [
      t(
        "The debt service coverage ratio (DSCR) compares qualifying cash available for debt service with total debt service over the same period. A cash bridge compares running cash balances by date. A high coverage ratio can coexist with a cash shortfall before a payment if receipts arrive later.",
        "Hệ số khả năng trả nợ (DSCR) lấy số tiền đủ điều kiện dùng trả nợ chia cho tổng nghĩa vụ cùng kỳ. Bảng dòng tiền theo ngày theo dõi số dư sau từng khoản thu, chi. Hệ số cả kỳ cao vẫn có thể đi cùng thiếu tiền vào ngày đến hạn nếu khách trả tiền muộn.",
      ),
      t(
        "List the opening unrestricted balance and verified dates of inflows, operating costs and debt. Roll the balance after each event. Count existing and proposed scheduled service in the DSCR denominator; do not also deduct existing service from its numerator. Check any required buffer at each date.",
        "Liệt kê số dư đầu kỳ được sử dụng và ngày của từng khoản thu, chi hoạt động và trả nợ. Cập nhật số dư sau mỗi phát sinh. Tính cả nghĩa vụ cũ lẫn mới trong mẫu số DSCR; không trừ nghĩa vụ cũ thêm lần nữa ở tử số. Kiểm tra mức dự trữ tối thiểu tại từng ngày.",
      ),
      t(
        "When scheduled service is zero, DSCR is not defined, rather than automatically a pass. A projected late inflow is not part of today's balance. Do not add restricted cash to the available buffer.",
        "Khi kỳ đó không có nghĩa vụ trả nợ, DSCR không xác định, không phải tự động đạt. Khoản thu dự kiến về sau không nằm trong số dư hôm nay. Không cộng tiền bị hạn chế sử dụng vào khoản đệm có thể dùng.",
      ),
    ],
    [
      t(
        "Opening available cash is 2 million VND. Debt service of 5 million is due day 10; qualifying operating cash of 8 million arrives day 18, with no other movements. The period ratio is 8/5 = 1.60, but day 10 is short by 3 million.",
        "Tiền đầu kỳ có thể dùng là 2 triệu đồng. Ngày 10 trả nợ 5 triệu; ngày 18 mới thu 8 triệu tiền hoạt động đủ điều kiện, không có phát sinh khác. Hệ số cả kỳ là 8/5 = 1,60 nhưng ngày 10 thiếu 3 triệu.",
      ),
      t(
        "Move the 8 million receipt to day 8 and the ratio stays 1.60; the shortfall disappears. The issue was timing rather than monthly volume.",
        "Nếu tiền 8 triệu về ngày 8, hệ số vẫn 1,60 nhưng không còn thiếu. Vấn đề nằm ở thời điểm, không phải tổng thu trong kỳ.",
      ),
    ],
    [
      t(
        "Opening free cash is 3 million VND; day 5 brings 2 million qualifying cash, day 7 debt service is 6 million, day 12 brings 7 million qualifying cash, and day 18 service is 2 million. No other events or carryover financing. Calculate DSCR and the first day's funding gap.",
        "Đầu kỳ có 3 triệu đồng tiền dùng được; ngày 5 thu 2 triệu đủ điều kiện, ngày 7 trả nợ 6 triệu, ngày 12 thu 7 triệu đủ điều kiện và ngày 18 trả 2 triệu. Không còn phát sinh hay nguồn bù khác. Tính DSCR và khoản thiếu tại ngày đầu tiên không đủ tiền.",
      ),
      t(
        "DSCR is (2 + 7)/(6 + 2) = 1.125. Day 7 balance would be 3 + 2 − 6 = −1 million, so it needs a verified bridge of 1 million by that day despite positive later cash.",
        "DSCR là (2 + 7)/(6 + 2) = 1,125. Ngày 7 số dư dự tính 3 + 2 − 6 = −1 triệu, nên cần nguồn bù đã xác minh 1 triệu chậm nhất ngày đó, dù sau này tiền về đủ.",
      ),
    ],
    [
      t(
        "Which calculation changes if a receipt moves later within the same month but the amount stays fixed?",
        "Nếu khoản thu dời muộn hơn trong cùng tháng mà số tiền không đổi, phép tính nào thay đổi?",
      ),
      t(
        "The dated cash balance before the receipt.",
        "Số dư tiền theo ngày trước khi nhận khoản thu.",
      ),
      t("Always the monthly DSCR denominator.", "Luôn là mẫu số DSCR tháng."),
      t(
        "Always the contracted principal amount.",
        "Luôn là số tiền gốc trong hợp đồng.",
      ),
    ],
    t(
      "Changing receipt timing can produce a shortfall even when total monthly cash and debt service are fixed.",
      "Đổi thời điểm thu có thể gây thiếu tiền dù tổng thu và tổng nghĩa vụ trong tháng giữ nguyên.",
    ),
    capacity,
  ),
];
