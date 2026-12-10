import { fintechLesson, source, t } from "./model";

export const competition = [
  fintechLesson({
    key: "draw-market-boundary-before-five-forces",
    title: t(
      "Define the market before applying Five Forces",
      "Xác định thị trường trước khi phân tích năm áp lực cạnh tranh",
    ),
    concept: t(
      "Five Forces asks how the structure of an industry affects its ability to earn and retain profits. It distinguishes rivalry among current firms, the threat of new entrants, the threat of substitutes, buyer bargaining power, and supplier bargaining power. A direct rival sells a comparable product in the defined market. A substitute helps the customer do the job in a different way. A powerful buyer negotiates terms; a substitute gives the buyer another way to get the result. The forces can interact without becoming the same force.",
      "Mô hình năm áp lực cạnh tranh dùng để xem cấu trúc ngành ảnh hưởng thế nào đến khả năng tạo và giữ lợi nhuận. Năm áp lực gồm cạnh tranh giữa các doanh nghiệp hiện có, đối thủ mới, giải pháp thay thế, sức ép từ bên mua và sức ép từ nhà cung cấp. Đối thủ trực tiếp bán sản phẩm tương tự trong thị trường đang xét. Giải pháp thay thế giúp khách đạt cùng kết quả bằng cách khác. Bên mua có thể ép điều khoản; giải pháp thay thế cho họ một cách khác để làm việc. Hai áp lực có thể liên quan nhưng không phải một.",
    ),
    method: t(
      "State the job, the customer segment and the product category before classifying examples. For each piece of evidence, name the actor, the decision it can change, and the route by which it affects price, cost or retention. Do not assign a high or low score just because an actor exists; look for switching cost, alternatives and real bargaining behavior.",
      "Nêu công việc khách cần làm, nhóm khách và loại sản phẩm trước khi phân loại. Với mỗi bằng chứng, ghi ai tạo ra sức ép, họ có thể làm đổi quyết định gì, và vì sao giá, chi phí hoặc khả năng giữ khách bị ảnh hưởng. Đừng chấm áp lực cao hay thấp chỉ vì có một tác nhân; hãy xem chi phí chuyển đổi, lựa chọn khác và hành vi thương lượng thực tế.",
    ),
    worked: t(
      "Focus on paid reconciliation software for independent food shops, not all payments. A vendor already selling matching software to those shops is a rival. A paper ledger plus an evening phone call to the owner is a substitute. A provider that sells the only usable payout export to every developer in this segment is a supplier. A merchant association negotiating a discount for its members would be exercising buyer power, even though the members might also use paper.",
      "Xét phần mềm đối soát có thu phí cho quầy ăn độc lập, không xét tất cả dịch vụ thanh toán. Đơn vị đang bán phần mềm so khớp cho nhóm quầy này là đối thủ trực tiếp. Ghi sổ giấy rồi gọi chủ quầy cuối buổi là cách thay thế. Đơn vị bán tệp bảng kê duy nhất mà các nhóm phát triển trong phân khúc dùng được là nhà cung cấp. Hiệp hội chủ quầy đòi giảm giá cho hội viên đang dùng sức ép bên mua, dù từng hội viên cũng có thể dùng sổ giấy.",
    ),
    variation: t(
      "An accounting vendor that has announced but not launched a paid matching product may be a prospective entrant. If it launches and buyers can switch today, reclassify it as a rival for this market and date. Treat the announcement as evidence of intention, not proof of entry.",
      "Một hãng kế toán đã công bố nhưng chưa bán phần mềm so khớp có thể là đối thủ sắp gia nhập. Khi sản phẩm đã bán và khách có thể đổi ngay, hãy xếp hãng vào nhóm đối thủ hiện có ở thời điểm đó. Thông báo cho thấy ý định, chưa chứng minh đã gia nhập.",
    ),
    practice: [
      t(
        "For the same market, classify three events: a checkout-software firm starts selling a matching product; a volunteer spreadsheet template replaces the matching subscription at some shops; two providers agree to demand a higher fee for payout history. For each, name one fact you would verify before deciding it materially threatens the pilot.",
        "Giữ nguyên thị trường trên và phân loại ba việc: hãng phần mềm tính tiền bắt đầu bán công cụ so khớp; một mẫu bảng tính miễn phí thay gói đối soát tại vài quầy; hai nhà cung cấp cùng yêu cầu phí cao hơn để lấy lịch sử tiền về. Với mỗi việc, nêu một thông tin cần xác minh trước khi kết luận đợt thử bị ảnh hưởng đáng kể.",
      ),
      t(
        "A launched product is rivalry; compare observed switching or overlap. A template is a substitute; check how many shops can finish the same task with it, including accuracy. Higher input fees are supplier pressure; verify availability, cost and time to switch sources. None of the three is a forecast by itself.",
        "Sản phẩm đã bán tạo cạnh tranh trực tiếp; kiểm số khách chuyển thật hoặc mức trùng khách. Mẫu bảng tính là cách thay thế; xem bao nhiêu quầy hoàn thành được cùng việc và có đúng số không. Phí đầu vào tăng là sức ép từ nhà cung cấp; kiểm có nguồn khác không, đổi mất bao lâu và tốn bao nhiêu. Cả ba chưa đủ để dự báo kết quả.",
      ),
    ],
    reading: source(
      "https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx",
      "Harvard Institute for Strategy and Competitiveness: Five Forces",
      t(
        "Compare buyer bargaining power with the threat from substitutes. Explain how both could affect the same merchant subscription.",
        "Đối chiếu sức ép bên mua với nguy cơ từ giải pháp thay thế. Giải thích vì sao cả hai có thể tác động đến giá gói đối soát.",
      ),
    ),
    check: [
      t(
        "A single recognized merchant group says all 45 members will renew only if the venture discounts its subscription. The software options have not changed. Which force does the new evidence chiefly illustrate?",
        "Một nhóm đại diện 45 chủ quầy cho biết cả nhóm chỉ gia hạn nếu được giảm giá. Các lựa chọn phần mềm không đổi. Bằng chứng mới chủ yếu cho thấy áp lực nào?",
      ),
      t("Buyer bargaining power.", "Sức ép thương lượng của bên mua."),
      t("Threat of a new entrant.", "Nguy cơ từ đối thủ mới."),
      t("Supplier bargaining power.", "Sức ép thương lượng của nhà cung cấp."),
    ],
    explanation: t(
      "The merchant group is aggregating customer demand to influence the seller's price. There is no new seller or input supplier in the evidence.",
      "Nhóm chủ quầy dùng sức mua chung để tác động đến giá bên bán. Tình huống không có người bán mới hay thay đổi nhà cung cấp đầu vào.",
    ),
    minutes: 20,
  }),
  fintechLesson({
    key: "test-the-fallback-not-the-service-promise",
    title: t(
      "Test a partner fallback before relying on it",
      "Thử phương án dự phòng trước khi phụ thuộc đối tác",
    ),
    concept: t(
      "A partner dependency is a step the venture cannot complete on its own. A critical dependency is one whose loss would prevent a service from remaining within its agreed disruption tolerance. A service commitment describes what the partner promises. A fallback describes what the venture can actually do when the promise is not met; a penalty clause does not restore an export or clear a backlog.",
      "Phụ thuộc đối tác là tình huống dự án không tự hoàn thành được một bước. Nếu thiếu bước đó làm gián đoạn dịch vụ quá mức chịu đựng đã thống nhất, đây là phụ thuộc trọng yếu. Cam kết dịch vụ nêu điều đối tác hứa làm. Phương án dự phòng nêu điều dự án thật sự làm được khi cam kết không được đáp ứng. Khoản phạt không thể thay tệp bị thiếu hay xử lý hết việc tồn.",
    ),
    method: t(
      "Draw the service from source to accepted output. At each handoff, record one owner, the last successful checkpoint, and the records needed to restart. Test an outage using a fixed queue and a fixed deadline. Compare arrivals, recovery throughput and remaining work. Count only records checked and accepted, not downloaded but unverified rows.",
      "Vẽ đường đi của dịch vụ từ dữ liệu nguồn tới kết quả được chấp nhận. Mỗi lần bàn giao cần có người phụ trách, mốc cuối đã xử lý tốt và hồ sơ cần để chạy lại. Thử giả lập mất nguồn với số việc tồn và hạn rõ ràng. So số việc mới, khả năng xử lý bù và số còn lại. Chỉ tính hồ sơ đã kiểm và chấp nhận, không tính dòng mới tải xuống chưa được xác minh.",
    ),
    worked: t(
      "A payout provider misses its 16:00 export, leaving 90 unmatched items. A read-only fallback supplies source records for 55 items; staff verify only 40 by the 18:00 deadline. No new items arrive in the exercise. The unresolved queue is 90 − 40 = 50 items, not 35. A pilot ceiling of 45 unresolved items is breached. Open an incident and notify merchants that pending amounts are not confirmed.",
      "Nhà cung cấp không gửi bảng kê lúc 16 giờ, còn 90 khoản chưa đối chiếu. Nguồn dự phòng chỉ đọc cung cấp hồ sơ cho 55 khoản, nhưng đến hạn 18 giờ nhân viên mới xác minh được 40 khoản. Trong bài không có khoản mới. Số tồn là 90 − 40 = 50, không phải 35. Đợt thử đã vượt giới hạn 45 khoản chưa xử lý. Hãy mở hồ sơ sự cố và báo cho chủ quầy rằng các khoản chờ chưa được xác nhận.",
    ),
    variation: t(
      "The backup vendor imports from the same unavailable processor. This may reduce support workload in normal operation but provides little protection against a shared upstream failure. An alternate vendor name is not evidence of an independent data path.",
      "Nhà cung cấp dự phòng cũng nhập dữ liệu từ đơn vị đang gián đoạn. Bình thường họ có thể giúp giảm việc hỗ trợ, nhưng ít tác dụng nếu cùng mất nguồn đầu vào. Hai tên nhà cung cấp khác nhau chưa chứng minh hai đường dữ liệu độc lập.",
    ),
    practice: [
      t(
        "A different drill opens with 72 unverified items. Another 18 arrive before closing. The fallback downloads 70 records and staff verify 50 of them by closing. Calculate the unresolved queue and decide whether a ceiling of 35 is breached. Name the evidence you need to test whether these 50 items were accepted only once.",
        "Ở bài thử khác, đầu buổi còn 72 khoản cần xác minh. Trước giờ chốt có thêm 18 khoản. Nguồn dự phòng tải được 70 hồ sơ và nhân viên xác minh 50 hồ sơ kịp giờ. Tính số tồn, rồi xem có vượt trần 35 khoản không. Nêu bằng chứng cần để kiểm tra mỗi khoản trong 50 khoản chỉ được chấp nhận một lần.",
      ),
      t(
        "Queue at closing is 72 + 18 − 50 = 40, five above the ceiling. Compare the accepted reference IDs in the primary and fallback processing logs, including retries. A duplicate completion record cannot count twice toward clearing the queue.",
        "Tồn lúc chốt là 72 + 18 − 50 = 40, cao hơn trần 5 khoản. So mã hồ sơ đã chấp nhận trong nhật ký xử lý chính và dự phòng, kể cả lượt chạy lại. Một hồ sơ hoàn tất bị ghi hai lần không được tính là hai khoản đã xử lý.",
      ),
    ],
    reading: source(
      "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/20",
      "Basel ORR20: mapping dependencies and third-party management",
      t(
        "Use the bank guidance as a comparison. Identify the handoff and a specific fallback test in the worked case; do not infer legal application to the fictional venture.",
        "Dùng hướng dẫn dành cho ngân hàng để đối chiếu. Chỉ ra điểm bàn giao và một phép thử dự phòng cụ thể trong bài; không suy ra nghĩa vụ pháp lý của dự án giả định.",
      ),
    ),
    check: [
      t(
        "A backup provider sends 65 records during an outage, but only 52 pass the agreed matching checks. Opening backlog is 80 with no arrivals. How many items are resolved?",
        "Khi gián đoạn, nhà cung cấp dự phòng gửi 65 hồ sơ nhưng chỉ 52 hồ sơ đạt quy tắc so khớp. Đầu buổi tồn 80 khoản và không có khoản mới. Đã xử lý xong bao nhiêu khoản?",
      ),
      t("52 verified items.", "52 khoản đã xác minh."),
      t("65 downloaded items.", "65 khoản đã tải."),
      t(
        "80 items, because the backup responded.",
        "80 khoản vì bên dự phòng đã phản hồi.",
      ),
    ],
    explanation: t(
      "The service is not restored for a record until the agreed acceptance checks pass. Downloaded but unverified records still belong in the work queue.",
      "Chỉ xem một khoản đã xử lý khi đạt các bước kiểm tra đã thống nhất. Hồ sơ mới tải nhưng chưa xác minh vẫn nằm trong danh sách tồn.",
    ),
    minutes: 21,
    workshop: true,
  }),
  fintechLesson({
    key: "separate-access-use-and-ownership-rights",
    title: t(
      "Separate access, permitted use, and ownership",
      "Tách quyền truy cập, phạm vi sử dụng và quyền sở hữu",
    ),
    concept: t(
      "Access describes what someone can see or use in practice. A license grants specified uses or permissions without necessarily transferring ownership. Confidentiality limits disclosure. A trade secret generally depends on the information's value from not being generally known and reasonable steps to keep it secret. A password, a payment, or a confidentiality promise alone is not a complete account of rights.",
      "Quyền truy cập cho biết một người có thể xem hoặc thao tác gì trên thực tế. Giấy phép cho dùng trong phạm vi nêu rõ nhưng không nhất thiết chuyển quyền sở hữu. Cam kết bảo mật giới hạn việc tiết lộ. Bí mật kinh doanh thường có giá trị vì chưa được biết rộng rãi và chủ thể thực hiện biện pháp hợp lý để giữ kín. Chỉ có mật khẩu, đã trả tiền hoặc có cam kết giữ kín chưa đủ để biết mọi quyền liên quan.",
    ),
    method: t(
      "Make an asset list before sharing a prototype: identify its origin, the person or organization that can authorize use, the intended recipient and purpose, and whether redistribution and later reuse are allowed. For a new cross-border recipient or hosted system, record where data would go and who could access it, then refer the actual approval to a qualified reviewer. Use synthetic examples while permissions are being checked.",
      "Trước khi chia sẻ nguyên mẫu, lập danh sách tài sản: lấy từ đâu, ai có quyền cho sử dụng, gửi cho ai để làm gì, và có được chia sẻ lại hay dùng mục đích khác không. Với bên nhận ở nước ngoài hoặc hệ thống lưu trữ mới, ghi nơi dữ liệu sẽ đến và ai có thể truy cập, rồi chuyển người có chuyên môn thẩm định. Trong lúc chưa rõ quyền, hãy dùng dữ liệu giả lập.",
    ),
    worked: t(
      "The team wants to demonstrate a payout matcher to a partner. A contractor gave them a functioning component for internal testing only, and a merchant supplied a transaction export. Internal testing permission does not establish the right to distribute the component, and access to the export does not establish the right to share it with the partner. Demonstrate the workflow with an original mock component and synthetic transactions unless review confirms both permissions.",
      "Nhóm muốn trình diễn bộ so khớp tiền về cho đối tác. Nhà thầu giao một thành phần chạy được nhưng chỉ cho thử nội bộ; một chủ quầy cũng đã gửi bảng kê giao dịch. Quyền thử nội bộ chưa cho phép phát hành thành phần. Quyền mở bảng kê chưa cho phép gửi đối tác. Hãy trình diễn quy trình bằng thành phần mô phỏng tự làm và giao dịch giả lập, trừ khi kết quả rà soát xác nhận cả hai quyền.",
    ),
    variation: t(
      "A signed confidentiality agreement may reduce exposure after a recipient gets access. It does not give the team title to a contractor's work or permit previously excluded data use. Keep the asset and data approvals separate from secrecy controls.",
      "Thỏa thuận bảo mật có thể giảm nguy cơ tiết lộ sau khi bên nhận đã truy cập. Nó không chuyển quyền sở hữu sản phẩm của nhà thầu hoặc cho phép mục đích dùng dữ liệu trước đây bị loại. Tách phê duyệt sử dụng tài sản và dữ liệu khỏi biện pháp giữ kín.",
    ),
    practice: [
      t(
        "An accelerator abroad asks for a prototype archive, a customer export and an investor slide. The archive includes a vendor library licensed for internal use. List what can be shared immediately if the investor slide contains only public aggregate claims and original graphics. State what to replace or approve first.",
        "Vườn ươm ở nước ngoài xin tệp nguyên mẫu, bảng kê khách và slide nhà đầu tư. Tệp nguyên mẫu có thư viện của nhà cung cấp chỉ cho dùng nội bộ. Giả sử slide chỉ có thông tin tổng hợp đã công khai và hình tự làm, hãy nêu tệp nào có thể gửi ngay và phần nào cần thay hoặc xin phép trước.",
      ),
      t(
        "The described original slide is the only candidate for immediate sharing, subject to the team's publication policy. Replace the library or obtain redistribution permission before sharing the archive. Replace the customer export with a synthetic file or obtain specific approval after mapping recipient, purpose, location and access. Record each decision separately.",
        "Chỉ slide tự làm như mô tả là có thể gửi ngay nếu phù hợp quy định công bố của nhóm. Thay thư viện hoặc xin quyền chia sẻ lại trước khi gửi tệp nguyên mẫu. Dùng bảng kê giả lập thay bản thật, hoặc xin duyệt riêng sau khi nêu bên nhận, mục đích, nơi lưu và quyền truy cập. Ghi lại từng quyết định.",
      ),
    ],
    reading: source(
      "https://www.wipo.int/en/web/trade-secrets/",
      "WIPO: Trade secrets",
      t(
        "Compare a measure that keeps information confidential with permission to use a contractor's code.",
        "Phân biệt biện pháp giữ kín thông tin với quyền sử dụng mã của nhà thầu.",
      ),
    ),
    check: [
      t(
        "A contractor's license covers internal tests only. The buyer offers to sign a confidentiality agreement before receiving the code. What do we know?",
        "Giấy phép của nhà thầu chỉ cho phép thử nội bộ. Bên mua đề nghị ký thỏa thuận giữ kín trước khi nhận mã. Có thể kết luận gì?",
      ),
      t(
        "The confidentiality agreement does not extend the contractor's license.",
        "Thỏa thuận giữ kín không mở rộng giấy phép của nhà thầu.",
      ),
      t(
        "The buyer's promise gives the venture redistribution rights.",
        "Lời hứa của bên mua cho dự án quyền phát hành lại.",
      ),
      t(
        "The venture owns the code because it can run the prototype.",
        "Dự án sở hữu mã vì có thể chạy nguyên mẫu.",
      ),
    ],
    explanation: t(
      "The contractor's grant and the recipient's confidentiality obligations answer different questions. Obtain permission from the relevant rights holder or supply a replacement.",
      "Quyền do nhà thầu cấp và nghĩa vụ giữ kín của bên nhận là hai việc khác nhau. Cần xin phép đúng chủ thể có quyền hoặc dùng thành phần thay thế.",
    ),
    minutes: 19,
    workshop: true,
  }),
];
