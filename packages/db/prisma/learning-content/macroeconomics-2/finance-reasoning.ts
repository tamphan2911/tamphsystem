import type { ReasoningPair } from "../macroeconomics/spending-fiscal-bank";

export const macroTwoFinanceEvidence = {
  "macroeconomics-2-banking": [
    [
      [
        "A bank approves a new loan, credits the borrower's deposit, and has yet to pay another bank.",
        "Ngân hàng duyệt khoản vay mới, ghi có tiền gửi của người vay và chưa phát sinh thanh toán sang ngân hàng khác.",
      ],
      [
        "It books a loan asset and a deposit liability; no transfer of reserves is required at this stage.",
        "Ngân hàng ghi tăng tài sản cho vay và nợ tiền gửi; đến bước này chưa cần chuyển dự trữ.",
      ],
    ],
    [
      [
        "A deposit is paid to a client of another bank through the central bank; consider only settlement.",
        "Tiền gửi được chuyển cho khách của ngân hàng khác qua ngân hàng trung ương; chỉ xét bước quyết toán.",
      ],
      [
        "Reserve ownership changes, but total reserves and total deposits across both banks do not change in this step.",
        "Dự trữ đổi nơi nắm giữ, nhưng tổng dự trữ và tổng tiền gửi của hai ngân hàng không đổi ở bước này.",
      ],
    ],
    [
      [
        "The central bank buys a bond at book value directly from a commercial bank, not from a customer.",
        "Ngân hàng trung ương mua trái phiếu theo giá trị sổ sách trực tiếp từ ngân hàng thương mại, không mua từ khách hàng.",
      ],
      [
        "The bank trades a security for reserves; it does not need to create a new customer deposit.",
        "Ngân hàng đổi chứng khoán lấy dự trữ; không phải tạo tiền gửi mới cho khách hàng.",
      ],
    ],
    [
      [
        "A bank holds enough reserves for expected payments, but has insufficient capital to add the proposed risky assets.",
        "Ngân hàng đủ dự trữ để đáp ứng các khoản phải trả dự kiến, nhưng không đủ vốn để tăng tài sản rủi ro như đề xuất.",
      ],
      [
        "Liquidity is not the binding issue in this comparison. Capital relative to the assets' risk limits expansion.",
        "Ràng buộc trong trường hợp này không nằm ở thanh khoản. Mức vốn so với rủi ro của tài sản đã giới hạn khả năng mở rộng.",
      ],
    ],
    [
      [
        "A bank can fund loans, but there are no borrowers willing to pay enough to cover expected default and operating costs.",
        "Ngân hàng có nguồn để cho vay, nhưng không có người vay chấp nhận mức lãi đủ bù tổn thất tín dụng dự kiến và chi phí hoạt động.",
      ],
      [
        "Credit demand at viable terms is the missing condition; more reserves do not by themselves create lending opportunities.",
        "Điều kiện còn thiếu là nhu cầu vay với mức giá đủ bù chi phí. Có thêm dự trữ không tự tạo ra khoản vay phù hợp.",
      ],
    ],
    [
      [
        "One report divides liabilities by assets; another divides assets by positive equity using the same balance sheet.",
        "Một báo cáo lấy nợ phải trả chia tài sản; báo cáo khác lấy tài sản chia vốn chủ dương trên cùng bảng cân đối.",
      ],
      [
        "They use different leverage conventions. State the denominator before interpreting the values.",
        "Hai báo cáo đo đòn bẩy theo hai cách. Cần nêu rõ mẫu số trước khi diễn giải các giá trị.",
      ],
    ],
    [
      [
        "A bank writes down a loan without changing its liabilities or settling any payment.",
        "Ngân hàng ghi giảm giá trị khoản vay mà không đổi nợ phải trả và không thực hiện khoản thanh toán nào.",
      ],
      [
        "The loss lowers equity even though reserves do not change on impact.",
        "Tổn thất làm vốn chủ giảm dù dự trữ không đổi ngay tại thời điểm ghi nhận.",
      ],
    ],
    [
      [
        "A bank with negative equity receives a collateralized reserve loan at par.",
        "Ngân hàng có vốn chủ âm nhận khoản vay dự trữ có bảo đảm, ghi theo đúng số tiền vay.",
      ],
      [
        "The loan can improve capacity to pay today but adds equal assets and liabilities; it does not restore equity.",
        "Khoản vay có thể giúp chi trả hôm nay, nhưng làm tài sản và nợ phải trả tăng bằng nhau nên không khôi phục vốn chủ.",
      ],
    ],
  ],
  "macroeconomics-2-open-economy": [
    [
      [
        "The VND per dollar quote falls. A contract fixes the dollar invoice and the importer has no hedge.",
        "Số VND đổi một USD giảm. Hợp đồng cố định giá trị hóa đơn bằng USD và nhà nhập khẩu không phòng ngừa tỷ giá.",
      ],
      [
        "The invoice costs fewer VND; this one conversion does not determine the national CPI response.",
        "Cần ít VND hơn để trả hóa đơn; riêng phép quy đổi này không xác định mức thay đổi của chỉ số giá tiêu dùng cả nước.",
      ],
    ],
    [
      [
        "A nominal appreciation occurs, but home and foreign price levels also change.",
        "Nội tệ lên giá danh nghĩa, nhưng mặt bằng giá trong và ngoài nước cũng thay đổi.",
      ],
      [
        "Compare EP*/P before and after rather than inferring the change in price competitiveness from E alone.",
        "Cần so EP*/P trước và sau, không suy ra mức thay đổi sức cạnh tranh về giá chỉ từ E.",
      ],
    ],
    [
      [
        "Under a float, the home rate rises. Foreign rates, the expected future spot, and risk premiums are fixed in the benchmark.",
        "Khi thả nổi, lãi suất trong nước tăng. Trong mô hình đối chiếu, lãi suất nước ngoài, tỷ giá giao ngay kỳ vọng và phần bù rủi ro không đổi.",
      ],
      [
        "The home currency appreciates on impact in the benchmark; the result can change if the conditions do not hold.",
        "Trong mô hình, nội tệ lên giá ngay. Nếu các điều kiện trên không giữ, chiều phản ứng có thể khác.",
      ],
    ],
    [
      [
        "An exporter faces a stronger home currency, but orders and invoice prices are fixed for the quarter.",
        "Nội tệ lên giá, nhưng đơn hàng và giá ghi hóa đơn của nhà xuất khẩu đã cố định trong quý.",
      ],
      [
        "The quantity response need not be immediate; spot appreciation alone cannot give the short-run trade-balance change.",
        "Lượng bán không nhất thiết đổi ngay; chỉ thấy tỷ giá giao ngay giảm chưa đủ để xác định cán cân thương mại biến động thế nào trong ngắn hạn.",
      ],
    ],
    [
      [
        "A peg stays fixed today, but investors anticipate a possible devaluation over their bond's maturity.",
        "Mức neo hôm nay không đổi, nhưng nhà đầu tư dự tính nội tệ có thể bị phá giá trước khi trái phiếu đáo hạn.",
      ],
      [
        "An unchanged spot can coexist with positive expected depreciation and a higher benchmark for the domestic yield.",
        "Tỷ giá giao ngay không đổi vẫn có thể đi cùng mức mất giá kỳ vọng dương và mức lợi suất đối chiếu trong nước cao hơn.",
      ],
    ],
    [
      [
        "Holding the current spot and foreign interest rate fixed, a student uses a forecast of the future spot to value a foreign deposit.",
        "Giữ tỷ giá hiện tại và lãi suất nước ngoài không đổi, sinh viên dùng tỷ giá giao ngay dự báo ở ngày đáo hạn để định giá khoản gửi ngoại tệ.",
      ],
      [
        "The home-currency return is expected, not locked; realized conversion uses the actual future rate.",
        "Lợi tức quy ra nội tệ là mức kỳ vọng, chưa được khóa. Khi quy đổi thực tế phải dùng tỷ giá tại ngày đáo hạn.",
      ],
    ],
    [
      [
        "At the current peg the model points to excess demand for foreign currency, but no quantity schedule is given.",
        "Tại mức neo hiện tại, mô hình cho thấy cầu ngoại tệ vượt cung nhưng không cho hàm xác định lượng cầu dư.",
      ],
      [
        "The authorities may have to sell reserves to meet demand. The information does not tell us how much has to be sold.",
        "Cơ quan điều hành có thể phải bán dự trữ để đáp ứng cầu, nhưng dữ kiện không cho biết phải bán bao nhiêu.",
      ],
    ],
    [
      [
        "The authorities occasionally intervene but make no commitment to defend a rate or band.",
        "Cơ quan điều hành thỉnh thoảng can thiệp nhưng không cam kết bảo vệ một mức tỷ giá hay biên độ cụ thể.",
      ],
      [
        "Intervention can be consistent with a managed float. It does not establish that a peg exists.",
        "Can thiệp có thể phù hợp với thả nổi có quản lý; nó không chứng minh đang áp dụng chế độ neo.",
      ],
    ],
  ],
} satisfies Record<string, ReasoningPair[]>;
