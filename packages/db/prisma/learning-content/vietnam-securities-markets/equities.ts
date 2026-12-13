import { p } from "../textbook-path/model";
import { figure, type MarketChapter } from "./model";
import { vietnamMarketSources as s } from "./reference";

export const marketEquities = [
  {
    key: "scale",
    title: p(
      "Read market size, liquidity and indices",
      "Đọc quy mô, thanh khoản và chỉ số",
    ),
    reading: "scale",
    focus: p(
      "Compare the date, coverage and denominator for each chart before comparing numbers.",
      "Xem ngày, phạm vi và mẫu số của từng biểu đồ trước khi so số.",
    ),
    objective: p(
      "Calculate market capitalization and traded value, then explain why an index gain is not proof that most stocks rose.",
      "Tính vốn hóa và giá trị giao dịch, rồi giải thích vì sao chỉ số tăng không chứng minh đa số cổ phiếu tăng.",
    ),
    concepts: [
      [
        "capitalization",
        p(
          "Capitalization is a stock, not a cash inflow",
          "Vốn hóa là giá trị tại một thời điểm, không phải tiền mới vào",
        ),
        p(
          "Market capitalization multiplies an observed price by the number of shares outstanding. The sum for a stated universe measures equity value at a date. If price rises on modest trading, the quoted value of all shares can rise far more than the amount of cash exchanged. Free-float market capitalization instead adjusts the share count for shares considered available for public trading.",
          "Vốn hóa lấy giá quan sát nhân với số cổ phiếu đang lưu hành. Cộng các mã thuộc phạm vi đã định cho giá trị vốn cổ phần tại một ngày. Nếu giá tăng dù ít giao dịch, giá trị suy ra cho toàn bộ cổ phần có thể tăng nhiều hơn số tiền trao tay. Vốn hóa điều chỉnh theo tỷ lệ tự do chuyển nhượng chỉ dùng phần cổ phiếu được coi là có thể giao dịch công khai.",
        ),
        p(
          "HNX’s 2025 annual report puts total equity capitalization at about 9,975.36 trillion VND at year-end, around 77.9% of GDP in its comparison; average trading value during 2025 was about 29.5 trillion VND per session. These are a dated stock, a ratio that uses annual output as a denominator, and a daily flow. Do not add or directly rank them as if all three measure the same thing.",
          "Báo cáo thường niên HNX năm 2025 ghi tổng vốn hóa cổ phiếu cuối năm khoảng 9.975,36 nghìn tỷ đồng, tương đương khoảng 77,9% GDP theo cách so của báo cáo; giá trị giao dịch bình quân khoảng 29,5 nghìn tỷ đồng mỗi phiên trong năm. Ba số lần lượt là giá trị tại một thời điểm, tỷ lệ lấy sản lượng năm làm mẫu số và dòng giao dịch mỗi phiên. Không cộng hay xếp hạng trực tiếp như thể chúng đo cùng một đại lượng.",
        ),
      ],
      [
        "liquidity",
        p(
          "Volume, value, spread and depth",
          "Khối lượng, giá trị, chênh lệch giá và độ sâu",
        ),
        p(
          "Volume counts the units exchanged; traded value sums the price times quantity for each transaction. The bid–ask spread is the gap between the best quotes; depth is the quantity at and beyond those quotes. High turnover over a day does not guarantee a large order can be executed immediately near the last trade.",
          "Khối lượng đếm số đơn vị đã giao dịch; giá trị giao dịch cộng tích giá và lượng của từng giao dịch. Chênh lệch mua–bán là khoảng cách giữa hai mức giá tốt nhất; độ sâu là lượng có thể giao dịch ở từng mức. Cả ngày giao dịch nhiều không bảo đảm một lệnh lớn khớp ngay gần giá giao dịch cuối.",
        ),
        figure("vn-market-size-metrics"),
      ],
      [
        "index",
        p(
          "What market indices summarize",
          "Chỉ số thị trường tổng hợp điều gì",
        ),
        p(
          "VN-Index and HNX-Index summarize their respective equity universes, while VN30 is a selected basket under a separate methodology. Find the universe, weights, base and review dates before using an index. The number in index points is not a currency amount and does not measure the volume of securities.",
          "VN-Index và HNX-Index tổng hợp biến động của các nhóm cổ phiếu tương ứng; VN30 là rổ chọn theo phương pháp riêng. Trước khi dùng, xem phạm vi, trọng số, mốc gốc và lịch xem xét. Số điểm chỉ số không phải số tiền và không đo số lượng chứng khoán.",
        ),
        p(
          "A large-weight stock can move a weighted index even if more names decline than advance. A price index does not represent distributions in the same way as a total-return series. When comparing a portfolio with a benchmark, check the period, currency and dividend treatment.",
          "Một mã có trọng số lớn có thể kéo chỉ số dù số mã giảm nhiều hơn số mã tăng. Chỉ số giá không phản ánh khoản phân phối giống chuỗi tỷ suất toàn phần. Khi so danh mục với chuẩn, kiểm tra kỳ đo, đồng tiền và cách xử lý cổ tức.",
        ),
      ],
    ],
    application: [
      p(
        "Compare a firm’s value and its trading",
        "So giá trị doanh nghiệp với giá trị giao dịch",
      ),
      p(
        "An illustrative stock has 10 million shares outstanding. Closing prices are 20,000 then 21,000 VND, and exactly 5,000 shares changed hands on the second day at 21,000 VND.",
        "Một cổ phiếu giả định có 10 triệu cổ phiếu đang lưu hành. Giá đóng cửa lần lượt 20.000 và 21.000 đồng, ngày thứ hai có đúng 5.000 cổ phiếu giao dịch ở 21.000 đồng.",
      ),
      p(
        "Calculate the change in capitalization and day-two traded value. Explain why the difference is possible.",
        "Tính mức tăng vốn hóa và giá trị giao dịch ngày hai. Giải thích vì sao hai số khác nhau.",
      ),
      p(
        "Capitalization rises from 200 to 210 billion VND, an increase of 10 billion. The observed trade exchanged only 105 million VND. The new price marks the outstanding shares; it does not mean they all traded.",
        "Vốn hóa tăng từ 200 lên 210 tỷ đồng, tức tăng 10 tỷ. Giao dịch chỉ trao tay 105 triệu đồng. Giá mới được dùng để tính giá trị các cổ phiếu đang lưu hành, không có nghĩa toàn bộ đã giao dịch.",
      ),
    ],
    sources: [
      ["HNX: 2025 annual report", s.scale],
      ["OECD: methodology", s.oecd],
    ],
  },
  {
    key: "issuance",
    title: p(
      "Public offerings, listing and issuer disclosures",
      "Chào bán, niêm yết và công bố của tổ chức phát hành",
    ),
    reading: "issuance",
    focus: p(
      "Trace public offering and admission to trading as distinct regulatory decisions.",
      "Theo dõi chào bán ra công chúng và chấp thuận giao dịch như hai quyết định riêng.",
    ),
    objective: p(
      "Distinguish public offering, listing and trade registration, and use an official disclosure to identify an event and its date.",
      "Phân biệt chào bán ra công chúng, niêm yết và đăng ký giao dịch; dùng công bố chính thức để xác định sự kiện và ngày.",
    ),
    concepts: [
      [
        "ipo",
        p(
          "Public offering, private placement and listing",
          "Chào bán công khai, phát hành riêng lẻ và niêm yết",
        ),
        p(
          "A public offering addresses the public under applicable conditions and disclosure. A private placement targets eligible investors under a different set of rules; eligible buyers and transfer restrictions can depend on the security and the legal regime. Listing is a separate admission decision. An IPO is an initial public offering, not a synonym for the first transaction on the exchange.",
          "Chào bán ra công chúng hướng tới công chúng theo điều kiện và yêu cầu công bố tương ứng. Phát hành riêng lẻ hướng tới nhà đầu tư đủ điều kiện theo quy định riêng; đối tượng tham gia và hạn chế chuyển nhượng tùy loại chứng khoán và từng chế độ pháp lý. Niêm yết là quyết định chấp thuận riêng. IPO là lần chào bán ra công chúng đầu tiên, không đồng nghĩa phiên giao dịch đầu tiên trên sở.",
        ),
        p(
          "Vietnam’s rules include specific pathways and requirements; some steps can be coordinated, but the investor still needs to distinguish offering documents, the issue outcome, and the notice admitting the instrument to trading. An issue price and the first trade price can differ.",
          "Việt Nam có thủ tục và điều kiện cho từng trường hợp. Một số bước có thể được xử lý phối hợp, nhưng nhà đầu tư vẫn phải tách hồ sơ chào bán, kết quả phát hành và thông báo đưa chứng khoán vào giao dịch. Giá phát hành và giá giao dịch đầu tiên có thể khác.",
        ),
      ],
      [
        "disclosure",
        p(
          "Periodic and event-driven disclosures",
          "Công bố định kỳ và khi có sự kiện",
        ),
        p(
          "Periodic disclosures describe a reporting interval, such as financial statements for a year. Event disclosures concern a particular change, such as a board decision or a payment entitlement. When investigating past decisions, use publication timestamps, not only fiscal dates. A corrected filing can change what you know now without being available to an earlier investor.",
          "Công bố định kỳ nói về một kỳ báo cáo, như báo cáo tài chính năm. Công bố theo sự kiện thông tin một thay đổi cụ thể, như quyết định hội đồng quản trị hay quyền nhận tiền. Khi xem lại quyết định quá khứ, dùng ngày công bố chứ không chỉ ngày chốt báo cáo. Bản sửa làm đổi dữ liệu hiện có nhưng không phải thông tin nhà đầu tư đã biết trước đó.",
        ),
        p(
          "Verify the issuer, security class or bond code, notice version, language and date. Begin with official disclosures rather than a social-media screenshot. The issuer’s original documents and consolidated accounts may answer different questions from the reference price shown by a broker.",
          "Kiểm tra tổ chức phát hành, loại cổ phần hoặc mã trái phiếu, phiên bản, ngôn ngữ và ngày. Bắt đầu từ công bố chính thức thay vì ảnh chụp trên mạng xã hội. Hồ sơ gốc và báo cáo hợp nhất trả lời các câu hỏi khác với mức giá tham chiếu trên ứng dụng.",
        ),
      ],
      [
        "corporate-actions",
        p(
          "Dates and rights in corporate actions",
          "Ngày và quyền trong sự kiện doanh nghiệp",
        ),
        p(
          "A notice can specify an ex-rights date, a record date and a payment date. The record date determines who is entitled under the rules; the ex-rights date identifies when the security starts trading without the pending entitlement. The payment date is when the distribution is scheduled. Do not substitute one date for another or infer eligibility from when an investor first saw the announcement.",
          "Thông báo có thể nêu ngày giao dịch không hưởng quyền, ngày đăng ký cuối cùng và ngày thanh toán. Ngày đăng ký cuối cùng xác định ai có quyền theo quy định; từ ngày không hưởng quyền, chứng khoán giao dịch không kèm quyền đang chờ; ngày thanh toán là ngày dự kiến chi trả. Không lấy ngày này thay ngày khác hay suy quyền từ ngày nhà đầu tư nhìn thấy thông báo.",
        ),
        p(
          "A price can change mechanically when an entitlement separates. On a chart, distinguish raw transaction prices from adjusted data. An adjusted series may help compare returns through the event but is not the price at which someone actually traded.",
          "Giá có thể điều chỉnh về mặt kỹ thuật khi tách quyền. Trên đồ thị, phân biệt giá giao dịch gốc với dữ liệu đã điều chỉnh. Chuỗi điều chỉnh hữu ích khi so tỷ suất qua sự kiện nhưng không phải giá nhà đầu tư đã khớp lệnh.",
        ),
      ],
    ],
    application: [
      p("Read a payment notice correctly", "Đọc đúng thông báo trả tiền"),
      p(
        "VSDC’s notice for ACB12501 states a record date of 18 March 2026 and a scheduled first interest payment on 26 March 2026, 56 million VND per bond. [Source](" +
          s.acb +
          ")",
        "Thông báo của VSDC về ACB12501 ghi ngày đăng ký cuối cùng 18/3/2026, dự kiến trả lãi kỳ đầu 26/3/2026 và 56 triệu đồng mỗi trái phiếu. [Source](" +
          s.acb +
          ")",
      ),
      p(
        "Which date identifies the entitlement record, which date is for payment, and what does 56 million not tell you?",
        "Ngày nào xác định danh sách hưởng quyền, ngày nào trả tiền, và 56 triệu đồng không cho biết điều gì?",
      ),
      p(
        "18 March is the record date; 26 March is the announced payment date. 56 million VND is the scheduled coupon per bond, not a market price, a trade yield, or proof that an investor’s individual transfer cleared.",
        "18/3 là ngày đăng ký cuối cùng; 26/3 là ngày dự kiến chi trả. 56 triệu đồng là tiền lãi theo lịch của một trái phiếu, không phải thị giá, lợi suất giao dịch hay bằng chứng tiền đã về tài khoản cụ thể.",
      ),
    ],
    sources: [
      ["SSC: consolidated implementing decree", s.decree],
      ["VNX: listing and listed trading rules", s.trading],
      ["VSDC: notice for ACB12501", s.acb],
    ],
  },
] as const satisfies readonly MarketChapter[];
