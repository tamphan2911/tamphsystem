import { fintechLesson, source, t } from "./model";

export const ecosystemServiceEvidence = [
  fintechLesson({
    key: "explain-insurance-eligibility-and-net-claim-payment",
    title: t(
      "What an insurance limit does and does not promise",
      "Hạn mức bảo hiểm cam kết đến đâu?",
    ),
    concept: t(
      "A premium buys the protection described in the contract. An exclusion removes some events from that protection. A deductible is the portion of an eligible loss the customer bears under the stated calculation. A payment limit caps what the insurer pays. Eligibility must be checked before applying any arithmetic; a limit is not the amount every customer will receive.",
      "Phí bảo hiểm mua quyền được bảo vệ theo hợp đồng. Điều khoản loại trừ đưa một số sự kiện ra ngoài phạm vi bảo hiểm. Mức khấu trừ là phần thiệt hại đủ điều kiện mà khách tự chịu theo cách tính đã nêu. Hạn mức giới hạn số tiền bên bảo hiểm chi. Phải xét có thuộc phạm vi trước khi tính tiền; không phải khách nào cũng nhận bằng hạn mức.",
    ),
    method: t(
      "Read the period, covered event, exclusions and evidence requirements. In this fictional policy only, subtract the deductible from eligible loss, floor it at zero, then cap the payout. Show the possible amount separately from claim status. The recorded user action (quote, issued policy, claim filed, or payment) is a different field from the estimate.",
      "Xem thời hạn, sự kiện được bảo hiểm, điều khoản loại trừ và chứng từ phải có. Riêng hợp đồng giả định trong bài: lấy thiệt hại đủ điều kiện trừ mức khấu trừ, không lấy số âm, rồi áp hạn mức chi. Ghi số ước tính riêng với trạng thái hồ sơ. Việc khách đã làm (xem báo giá, có hợp đồng, nộp yêu cầu, hay đã nhận tiền) là thông tin khác với số ước tính.",
    ),
    worked: t(
      "A stall's fictional policy covers motor failure and excludes damage from floods. An eligible motor failure causes 6 million VND of loss. With a 1 million deductible and a 4 million limit, the modeled payment is 4 million: subtracting gives 5, then the limit applies. A flood loss of the same size is excluded. Uploading a photo does not establish that either claim has been paid.",
      "Hợp đồng giả định cho quầy bảo hiểm hỏng động cơ, loại trừ ngập lụt. Hỏng động cơ đủ điều kiện gây thiệt hại 6 triệu đồng. Với mức khấu trừ 1 triệu và hạn mức 4 triệu, số chi theo bài là 4 triệu: trừ xong còn 5 rồi áp hạn mức. Thiệt hại ngập lụt cùng số tiền bị loại trừ. Việc tải ảnh không chứng minh yêu cầu nào đã được chi trả.",
    ),
    variation: t(
      "If a qualifying loss falls below the deductible, the event can still be covered in scope even though the payout is zero in this simplified calculation. Record the reason: an exclusion and a deductible lead to the same number here for different reasons.",
      "Nếu thiệt hại đủ điều kiện thấp hơn mức khấu trừ, sự kiện vẫn có thể nằm trong phạm vi nhưng phép tính trong bài cho số chi bằng 0. Ghi đúng lý do: bị loại trừ và không vượt mức khấu trừ có thể cùng ra 0, nhưng không giống nhau.",
    ),
    practice: [
      t(
        "Assume a 2 million VND deductible and a 5 million payment limit, with the method above. The insurer verifies two otherwise eligible motor losses of 1.5 million and 9 million. A third loss of 9 million results from an excluded flood. Calculate the three modeled payments and write one separate line about what a submitted photo proves.",
        "Giả sử khấu trừ 2 triệu đồng và hạn mức chi 5 triệu, tính như trên. Bên bảo hiểm xác minh hai ca hỏng động cơ đủ điều kiện, thiệt hại 1,5 triệu và 9 triệu. Ca thứ ba thiệt hại 9 triệu do ngập lụt bị loại trừ. Tính số chi theo bài cho ba ca, rồi ghi riêng ảnh đã nộp chứng minh được điều gì.",
      ),
      t(
        "The small covered loss pays 0 after the deductible. The 9 million covered loss gives min(9 − 2, 5) = 5 million VND. The flood pays 0 because it is excluded. The submitted photo is evidence received for review, not approval or confirmation of payment.",
        "Ca nhỏ đủ điều kiện có số chi bằng 0 sau khấu trừ. Ca đủ điều kiện 9 triệu cho min(9 − 2, 5) = 5 triệu đồng. Ca ngập lụt bằng 0 vì bị loại trừ. Ảnh đã nộp là chứng từ gửi để xem xét, không phải chấp thuận hay xác nhận đã trả.",
      ),
    ],
    check: [
      t(
        "A screen shows an insurance limit of 8 million VND, but the reported event is expressly excluded under the fictional terms. What should the offer summary report?",
        "Màn hình ghi hạn mức 8 triệu đồng, nhưng sự kiện được báo bị loại trừ rõ theo điều khoản giả định. Bản tóm tắt nên ghi gì?",
      ),
      t(
        "The limit does not make an excluded event eligible.",
        "Hạn mức không làm sự kiện bị loại trừ trở thành đủ điều kiện.",
      ),
      t(
        "The insurer must pay the full 8 million for every report.",
        "Bên bảo hiểm phải trả đủ 8 triệu cho mọi báo cáo.",
      ),
      t(
        "A file upload means the insurer has already paid.",
        "Đã tải hồ sơ nghĩa là bên bảo hiểm đã trả tiền.",
      ),
    ],
    explanation: t(
      "Coverage scope comes first. Only an eligible claim is evaluated against the amount terms.",
      "Xét phạm vi bảo hiểm trước. Chỉ yêu cầu đủ điều kiện mới chuyển sang tính số tiền theo điều khoản.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "measure-end-to-end-availability-not-just-screen-uptime",
    title: t(
      "A working screen does not mean the service works",
      "Màn hình mở được chưa chắc dịch vụ dùng được",
    ),
    concept: t(
      "An infrastructure dependency is an outside component a service needs to complete a task, such as a settlement feed. Screen availability measures whether the interface responds, while end-to-end completion measures whether someone finishes the task with verified output. A fallback is a distinct way to complete the task; a second interface that uses the same failing source is not independent.",
      "Hạ tầng phụ thuộc là thành phần bên ngoài mà dịch vụ cần để hoàn tất việc, chẳng hạn nguồn dữ liệu chi trả. Màn hình sẵn sàng chỉ cho biết giao diện phản hồi; tỷ lệ hoàn tất từ đầu đến cuối cần có kết quả đã xác minh. Phương án dự phòng là cách khác để hoàn thành việc; giao diện thứ hai vẫn dùng cùng nguồn đang lỗi thì không độc lập.",
    ),
    method: t(
      "Keep one row per eligible attempt and track the last verified stage: screen available, file retrieved, or task complete. Count attempts, not interface requests. Record what component failed and whether the fallback produced the same approved output without duplicating a payment or using stale data as current.",
      "Mỗi lượt đủ điều kiện ghi một dòng và theo dõi bước cuối đã xác minh: mở được màn hình, lấy được tệp, hay hoàn tất việc. Đếm lượt làm, không đếm số yêu cầu gửi lên giao diện. Ghi mắt xích bị lỗi và phương án dự phòng có tạo đúng kết quả đã duyệt, không phát sinh giao dịch trùng hay lấy dữ liệu cũ làm số hiện tại hay không.",
    ),
    worked: t(
      "Twenty-five stalls attempt reconciliation. The screen opens for 24, a current file arrives for 21, and 18 finish against verified entries. Screen availability among attempts is 24/25 = 96%; completion is 18/25 = 72%. One attempt stops at the screen, three more at file retrieval, and three more before completing verification. Investigate each failure at its own stage.",
      "Có 25 quầy thử đối soát. 24 quầy mở được màn hình, 21 lấy được tệp hiện tại và 18 làm xong với giao dịch đã xác minh. Tỷ lệ mở được màn hình trong số thử là 24/25 = 96%, còn hoàn tất là 18/25 = 72%. Một lượt không mở được màn hình, ba lượt mở được nhưng không lấy được tệp và ba lượt có tệp nhưng chưa xác minh xong. Xem nguyên nhân ở đúng bước bị vướng.",
    ),
    variation: t(
      "A manual download may be useful if its source is independent of the connector outage and its file has the correct date and scope. If it is just a download of yesterday's cache, label what it can and cannot establish before using it.",
      "Tải tay có thể hữu ích nếu nguồn không phụ thuộc bộ kết nối đang lỗi và tệp đúng ngày, đúng phạm vi. Nếu chỉ tải lại bộ nhớ đệm hôm qua, ghi rõ dùng được đến đâu trước khi dựa vào tệp.",
    ),
    practice: [
      t(
        "Of 40 attempts, 38 open the screen, 33 retrieve a current file, and 30 complete reconciliation. The team verifies three additional completions using approved independent bank records without repeating any earlier successful attempt. Report original screen access, original verified completion and the revised result with fallback, all on the same denominator.",
        "Trong 40 lượt thử, 38 mở được màn hình, 33 lấy được tệp hiện tại, 30 đối soát xong. Nhóm xác minh thêm ba lượt hoàn tất nhờ hồ sơ ngân hàng độc lập đã được phép, không trùng lượt thành công trước đó. Báo tỷ lệ mở màn hình, tỷ lệ hoàn tất đã xác minh ban đầu và kết quả sau khi dùng dự phòng, cùng một mẫu số.",
      ),
      t(
        "Access remains 38/40 = 95%. Original completion is 30/40 = 75%; including verified fallback, completion is 33/40 = 82.5%. The fallback improves completion by 7.5 percentage points, not screen access. Record separately which records came from the fallback.",
        "Tỷ lệ mở vẫn 38/40 = 95%. Hoàn tất ban đầu là 30/40 = 75%; tính thêm dự phòng đã xác minh thì được 33/40 = 82,5%. Phương án dự phòng tăng tỷ lệ hoàn tất 7,5 điểm phần trăm, không đổi tỷ lệ mở màn hình. Ghi riêng lượt nào dùng chứng từ dự phòng.",
      ),
    ],
    check: [
      t(
        "Two interfaces load normally but rely on the same unavailable current statement feed. What can you conclude?",
        "Hai giao diện đều mở được nhưng cùng dùng nguồn bảng kê hiện tại đang lỗi. Có thể kết luận gì?",
      ),
      t(
        "A second screen is not a verified independent fallback for this feed.",
        "Giao diện thứ hai chưa phải dự phòng độc lập đã kiểm cho nguồn này.",
      ),
      t(
        "Completion is assured because there are two visible choices.",
        "Chắc chắn hoàn tất vì có hai lựa chọn nhìn thấy được.",
      ),
      t(
        "Count every page load as a verified reconciliation.",
        "Tính mọi lượt mở trang là một lần đối soát đã xác minh.",
      ),
    ],
    explanation: t(
      "The shared failure still blocks the task. Compare paths by their operational dependencies and verified output.",
      "Lỗi chung vẫn chặn công việc. Hãy so đường xử lý theo mắt xích phụ thuộc và kết quả đã xác minh.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "read-national-finance-adoption-without-claiming-local-demand",
    title: t(
      "Measure reach without mistaking it for local adoption",
      "Đo độ tiếp cận mà không suy thành mức sử dụng tại địa phương",
    ),
    concept: t(
      "A population survey can estimate how common access or use is for a clearly defined group and period. It is not a sales funnel for a particular pilot. The denominator may be adults, households, merchants, or active accounts. A comparison is meaningful only if the question, group, time window and units support it.",
      "Khảo sát dân số có thể ước lượng mức tiếp cận hoặc sử dụng của một nhóm trong thời gian đã xác định. Nó không phải dữ liệu chuyển đổi của một đợt thử cụ thể. Mẫu số có thể là người trưởng thành, hộ gia đình, cơ sở kinh doanh hoặc tài khoản hoạt động. Chỉ so khi câu hỏi, đối tượng, thời gian và đơn vị đo phù hợp.",
    ),
    method: t(
      "Write the indicator exactly enough to reproduce its numerator and denominator, then identify the population and period. Treat national adoption as context for an opportunity hypothesis. Design a local sample or pilot using a relevant merchant roster to verify device access, permitted records, task use and payment separately.",
      "Ghi chỉ số đủ rõ để người khác tính lại tử số và mẫu số, rồi nêu đối tượng và kỳ đo. Dùng mức sử dụng cả nước làm bối cảnh cho giả định cơ hội. Muốn kiểm tại chỗ, lập mẫu hoặc đợt thử với danh sách quầy phù hợp, đo riêng có thiết bị, có hồ sơ được phép, có thực hiện tác vụ và có trả tiền.",
    ),
    worked: t(
      "In a fictional national survey, 700 of 1,000 adults use a mobile payment service in the reference period. In a small local test, 16 of 20 enrolled market stalls can retrieve a daily payout file; 9 independently match it and 3 pay a fee once. The 70% national figure refers to adults. The local verified match rate is 9/20 = 45% of enrolled stalls. Neither figure proves that 70% of all local stalls will buy the tool.",
      "Khảo sát cả nước giả định có 700/1.000 người trưởng thành dùng thanh toán qua di động trong kỳ. Ở đợt thử nhỏ tại chợ, 16/20 quầy đăng ký lấy được tệp chi trả hằng ngày, 9 quầy tự đối soát và 3 quầy trả phí một lần. Mức 70% ở khảo sát nói về người trưởng thành. Tỷ lệ tự đối soát tại chợ là 9/20 = 45% quầy đăng ký. Không số nào chứng minh 70% mọi quầy tại địa phương sẽ mua công cụ.",
    ),
    variation: t(
      "If the local team recruits only shops already using the provider, describe the result for those shops. Do not say it estimates adoption among every merchant. Include a separate recruitment route if the business decision involves merchants outside that provider.",
      "Nếu nhóm chỉ tuyển quầy đang dùng nhà cung cấp đó, hãy nói kết quả trong phạm vi các quầy ấy. Đừng gọi đó là ước lượng cho mọi quầy. Nếu quyết định còn liên quan quầy dùng bên khác, tuyển thêm qua một nguồn riêng.",
    ),
    practice: [
      t(
        "A fictional report gives 72% of adults owning an account last year and 58% of adults making a digital payment in the last three months this year. A trainee says account access has fallen by 14 percentage points. Explain why that subtraction cannot measure a decline, and identify a comparable series and a separate merchant-level measure that would be useful for the venture.",
        "Một báo cáo giả định ghi năm ngoái 72% người trưởng thành có tài khoản; năm nay 58% người trưởng thành đã thanh toán số trong ba tháng gần đây. Một bạn kết luận tỷ lệ có tài khoản giảm 14 điểm phần trăm. Giải thích vì sao phép trừ này không đo được mức giảm, rồi đề xuất một chuỗi chỉ số so được và một chỉ số riêng ở cấp quầy hữu ích cho dự án.",
      ),
      t(
        "Ownership and recent use are different events, even if both percentages use adults as the denominator. Compare adult account ownership across years with comparable definitions and populations. Separately measure the share of eligible stalls that can independently reconcile a permitted statement in a defined period. Label the national series as context, not a trial result.",
        "Có tài khoản và đã thanh toán gần đây là hai sự kiện khác nhau, dù cả hai đều tính trên người trưởng thành. Muốn so theo năm, dùng tỷ lệ có tài khoản của người trưởng thành với định nghĩa và đối tượng tương đương. Đo riêng tỷ lệ quầy đủ điều kiện tự đối soát được bảng kê được phép dùng trong kỳ xác định. Số quốc gia dùng làm bối cảnh, không phải kết quả đợt thử.",
      ),
    ],
    reading: source(
      "https://www.worldbank.org/en/publication/globalfindex",
      "World Bank Global Findex: survey population and financial access indicators",
      t(
        "Identify whose responses the database measures. Do not substitute that denominator for the merchant roster.",
        "Xác định cơ sở dữ liệu đo phản hồi của ai. Không thay mẫu số danh sách quầy bằng mẫu số của khảo sát.",
      ),
    ),
    check: [
      t(
        "A national adult indicator rises while your trial still has no eligible recurring invoice. What does the new indicator establish for the product?",
        "Chỉ số người trưởng thành cả nước tăng, nhưng đợt thử của bạn chưa có hóa đơn định kỳ nào đến hạn. Số mới xác nhận gì cho sản phẩm?",
      ),
      t(
        "It informs the opportunity context, not verified product renewals.",
        "Nó bổ sung bối cảnh cơ hội, không xác nhận lượt gia hạn sản phẩm.",
      ),
      t(
        "It proves the local product has an equal renewal rate.",
        "Nó chứng minh sản phẩm ở địa phương có cùng tỷ lệ gia hạn.",
      ),
      t(
        "It converts each setup fee into recurring cash.",
        "Nó biến mỗi phí cài đặt thành tiền định kỳ.",
      ),
    ],
    explanation: t(
      "The groups and events differ. The trial needs its own evidence for a recurring outcome.",
      "Khác nhóm được đo và khác sự kiện. Đợt thử cần bằng chứng riêng cho kết quả định kỳ.",
    ),
    minutes: 20,
  }),
];
