import { p, type MiningMiniLab } from "./data-mining-inherited-types";

export const miningSources = {
  "web-permission": {
    method: p(
      "Record the permitted purpose, the approved source, the smallest necessary columns, and the retention limit before collection. Prefer an authorized aggregate if it answers the question. A publicly readable page is not itself permission for a different use.",
      "Trước khi thu thập, ghi mục đích được phép, nguồn đã được duyệt, số cột tối thiểu cần dùng và thời hạn lưu. Ưu tiên bảng tổng hợp được phép nếu đủ trả lời. Trang đọc được công khai không tự cho phép dùng vào mục đích khác.",
    ),
    inputs: p(
      "A platform offers an approved weekly listing-count table by category and region. A separate export contains profile names, contact details and individual listing times. Your assignment asks only which categories grew week over week.",
      "Nền tảng cho dùng bảng số tin theo tuần, nhóm hàng và khu vực. Một tệp khác có tên, liên hệ và giờ đăng từng tin. Bài tập chỉ hỏi nhóm hàng nào tăng so với tuần trước.",
    ),
    walkthrough: p(
      "Use week, category and listing count; keep region only if the comparison actually needs it. Do not copy names, contact details, or individual timestamps. Record whether changes in category definition or reporting coverage affect comparisons. The aggregate answers the question with less data.",
      "Dùng tuần, nhóm hàng và số tin; chỉ giữ khu vực nếu cần so theo khu vực. Không sao chép tên, liên hệ hay giờ đăng từng tin. Ghi xem thay đổi định nghĩa nhóm hay độ bao phủ có ảnh hưởng so sánh không. Bảng tổng hợp đủ trả lời mà cần ít dữ liệu hơn.",
    ),
    task: p(
      "The next assignment compares median listing ages by category, but the approved table has only counts. Write the request for the smallest additional authorized output that would answer it.",
      "Bài sau cần so trung vị tuổi tin theo nhóm, nhưng bảng đã duyệt chỉ có số tin. Viết yêu cầu xin thêm đầu ra tối thiểu để trả lời.",
    ),
    solution: p(
      "Ask the provider for median age plus the measurement date, unit, definition and counts per category. No need for personal profiles or a raw export just to compute one aggregate.",
      "Xin trung vị tuổi tin kèm ngày đo, đơn vị, định nghĩa và số tin mỗi nhóm. Không cần hồ sơ cá nhân hay tệp chi tiết chỉ để tính một số tổng hợp.",
    ),
  },
  "web-event": {
    method: p(
      "Deduplicate retries by stable event ID before aggregating. Decide separately whether the metric counts unique events, sessions or participants. Use a defined observation window and investigate conflicting duplicate IDs instead of silently discarding them.",
      "Loại bản ghi gửi lại bằng mã sự kiện ổn định trước khi tổng hợp. Xác định riêng chỉ số đếm sự kiện, phiên hay người. Quy định thời hạn theo dõi và kiểm tra khi cùng mã nhưng khác nội dung, không tự bỏ qua.",
    ),
    inputs: p(
      "A permitted export records four click rows: (C1,S1), (C1,S1), (C2,S1), (C3,S2). The eligibility register contains sessions S1, S2, S3, and S4.",
      "Tệp được phép có bốn dòng nhấp: (C1;S1), (C1;S1), (C2;S1), (C3;S2). Danh sách đủ điều kiện gồm S1, S2, S3, S4.",
    ),
    walkthrough: p(
      "After removing the retry there are three distinct clicks. They come from two sessions. The session-level click rate is 2/4=50%. Separately, mean clicks per eligible session is 3/4=0.75. The two outputs use the same denominator but different numerators.",
      "Sau khi loại dòng gửi lại, còn ba lượt nhấp khác nhau thuộc hai phiên. Tỷ lệ phiên có nhấp là 2/4=50%. Số lượt nhấp trung bình trên phiên đủ điều kiện là 3/4=0,75. Hai chỉ số cùng mẫu số nhưng khác tử số.",
    ),
    task: p(
      "Add (C4,S2) and (C5,S3). Refresh a table with distinct click events, sessions with clicks, eligible sessions, and the session-level click rate.",
      "Thêm (C4;S2) và (C5;S3). Cập nhật bảng gồm số lượt nhấp khác nhau, số phiên có nhấp, số phiên đủ điều kiện và tỷ lệ phiên có nhấp.",
    ),
    solution: p(
      "Five distinct clicks across three sessions; four eligible; rate 3/4=75%. Average click events per eligible session rises to 1.25, which is not a 125% session rate.",
      "Năm lượt nhấp khác nhau trên ba phiên; bốn phiên đủ điều kiện; tỷ lệ 3/4=75%. Trung bình lượt nhấp trên phiên là 1,25, không có nghĩa tỷ lệ phiên 125%.",
    ),
  },
  "web-provenance": {
    method: p(
      "Keep the export date, source, version, units and any transformations in a short manifest. Use a unit or schema check before appending weeks. Preserve original amounts so a later analyst can recompute converted values.",
      "Ghi ngày xuất, nguồn, phiên bản, đơn vị và các bước biến đổi trong một bảng ngắn. Kiểm tra đơn vị hoặc cấu trúc cột trước khi nối các tuần. Giữ số gốc để sau này tính lại được số quy đổi.",
    ),
    inputs: p(
      "A platform reports two prices as 12 and 18 in dollars in export v1. Export v2 reports 1,200 and 1,800 for the same items, with units now cents.",
      "Bản xuất v1 ghi hai giá là 12 và 18 đô la. Bản v2 ghi 1.200 và 1.800 cho cùng mặt hàng nhưng đổi sang xu.",
    ),
    walkthrough: p(
      "Dividing v2 by 100 yields 12 and 18: both averages are $15. A naïve merge implies a hundredfold jump from 15 to 1,500. A unit test with one known item and the source schema would detect that error before a chart is published.",
      "Chia số v2 cho 100 được 12 và 18: hai trung bình đều 15 đô la. Nếu ghép thẳng sẽ báo tăng một trăm lần từ 15 lên 1.500. Đối chiếu đơn vị nguồn và một mặt hàng đã biết giúp phát hiện trước khi công bố biểu đồ.",
    ),
    task: p(
      "A third file with the same prices contains 1,250 and 1,850 but omits its unit field. Add a manifest entry and decide whether to publish the apparent change.",
      "Tệp thứ ba của hai mặt hàng ghi 1.250 và 1.850 nhưng thiếu đơn vị. Viết dòng ghi chú nguồn và quyết định có nên công bố chênh lệch chưa.",
    ),
    solution: p(
      "Flag unit unknown and hold the comparison. If the provider confirms cents, the average is $15.50, but do not assume that conversion from number size alone.",
      "Ghi chưa biết đơn vị và tạm giữ kết quả. Nếu nguồn xác nhận là xu thì trung bình là 15,50 đô la, nhưng không tự suy từ độ lớn của số.",
    ),
  },
  "text-corpus": {
    method: p(
      "Specify document boundaries and who assigns labels. Store what was available at prediction time separately from later outcomes. Put related messages from one ticket in the same evaluation group to avoid near duplicate leakage.",
      "Xác định ranh giới tài liệu và người gán nhãn. Lưu phần nhìn thấy lúc dự báo tách khỏi kết quả đến sau. Để các tin nhắn trong cùng một phiếu ở cùng tập khi chia, tránh đưa nội dung gần trùng vào cả hai phía.",
    ),
    inputs: p(
      "Ticket R1 first says 'Unable to pay'; two hours later an agent notes 'card expired' and marks the resolution as 'billing'. R2 first says 'where is my parcel'; it later receives the label 'delivery'. The goal is initial routing.",
      "Phiếu R1 mở đầu 'không thanh toán được'; hai giờ sau nhân viên ghi 'thẻ hết hạn' và gán 'thanh toán'. R2 mở đầu 'đơn của tôi ở đâu', sau đó nhận nhãn 'giao hàng'. Mục tiêu là phân luồng lúc tiếp nhận.",
    ),
    walkthrough: p(
      "Make one row per ticket: initial message as input, reviewed routing label as target. Do not put the later agent sentence into R1's features, though you can inspect it when auditing labels. A label guide should say whether ambiguous cases need human review rather than forcing a category.",
      "Tạo mỗi phiếu một dòng: tin ban đầu là đầu vào, nhãn phân luồng đã kiểm tra là kết quả cần học. Không đưa ghi chú đến sau vào đầu vào R1, nhưng có thể dùng để rà lại nhãn. Quy tắc gán nhãn cần nói khi nào chuyển người xử lý thay vì ép chọn nhóm.",
    ),
    task: p(
      "R3 begins 'my order was charged twice'; the resolution also mentions a late delivery. Specify its possible input and what to do if reviewers disagree on the primary routing label.",
      "R3 mở đầu 'đơn của tôi bị trừ tiền hai lần'; phần giải quyết còn nhắc giao muộn. Ghi phần được dùng làm đầu vào và cách xử lý nếu người gán nhãn bất đồng.",
    ),
    solution: p(
      "Use only the initial text for the first-routing model. Resolve disagreement using a written priority rule or flag ambiguous labels; do not train on the later agent text to make the category look obvious.",
      "Chỉ dùng tin ban đầu cho mô hình phân luồng. Giải quyết bất đồng bằng quy tắc ưu tiên bằng văn bản hoặc đánh dấu ca mơ hồ; không đưa tin của nhân viên đến sau vào để nhãn trông rõ hơn.",
    ),
  },
  "text-tokens": {
    method: p(
      "Normalization removes variation such as case when it is irrelevant. Preserve negation and meaningful local phrases. Use token and adjacent-pair columns to inspect a simple representation before fitting a classifier.",
      "Chuẩn hóa bỏ khác biệt chữ hoa, chữ thường khi không có ý nghĩa. Giữ từ phủ định và cụm địa phương quan trọng. Dùng cột từ và cặp từ liền nhau để kiểm tra biểu diễn trước khi huấn luyện.",
    ),
    inputs: p(
      "Compare 'không thu phí' and 'thu phí'. Lowercase both and split only on whitespace for this exercise.",
      "So hai câu 'không thu phí' và 'thu phí'. Viết thường và chỉ tách theo khoảng trắng trong bài này.",
    ),
    walkthrough: p(
      "The single-word counts for thu and phí are identical, but the first row also contains không. The adjacent pairs are không thu and thu phí for the first phrase, and just thu phí for the second. A stop-word list that drops không makes the remaining input identical for both.",
      "Hai câu đều có một lần thu và một lần phí, nhưng câu đầu có thêm không. Hai cặp liền nhau của câu đầu là không thu và thu phí; câu sau chỉ có thu phí. Nếu danh sách từ bỏ qua xóa 'không' thì hai phần còn lại giống hệt nhau.",
    ),
    task: p(
      "Create counts and adjacent pairs for 'chưa nhận tiền' and 'đã nhận tiền'. Explain which tokens a normalization rule must retain for this task.",
      "Lập số đếm và cặp từ liền nhau cho 'chưa nhận tiền' và 'đã nhận tiền'. Nêu từ nào phải giữ nếu chuẩn hóa cho bài toán này.",
    ),
    solution: p(
      "Both share nhận tiền. The distinguishing pairs are chưa nhận and đã nhận, so keep chưa and đã. A production Vietnamese segmenter needs separate evaluation; whitespace tokens here are just a transparent classroom rule.",
      "Cả hai có nhận tiền. Cặp phân biệt là chưa nhận và đã nhận nên cần giữ chưa và đã. Khi triển khai thật phải kiểm tra cách tách từ tiếng Việt; tách theo khoảng trắng ở đây chỉ để nhìn rõ phép tính.",
    ),
  },
  "text-text-evaluation": {
    method: p(
      "Compare text systems on the same locked evaluation documents and report performance by relevant language or channel with denominators. Test new periods and avoid evaluating messages from ticket threads already in training.",
      "So các hệ thống văn bản trên cùng tập kiểm tra đã chốt và báo theo ngôn ngữ hoặc kênh, kèm mẫu số. Kiểm tra kỳ mới và tránh dùng tin nhắn thuộc phiếu đã xuất hiện trong tập huấn luyện.",
    ),
    inputs: p(
      "A pipeline routes 90 of 100 Vietnamese tickets and 5 of 10 multilingual tickets correctly. A simpler baseline gets 86/100 and 7/10 on the same tickets.",
      "Mô hình phân đúng 90/100 phiếu tiếng Việt và 5/10 phiếu đa ngôn ngữ. Đối chứng đơn giản đúng 86/100 và 7/10 trên cùng các phiếu.",
    ),
    walkthrough: p(
      "The new pipeline wins 95/110 versus 93/110 overall, about 86.4% versus 84.5%. For multilingual tickets it loses 50% to 70%. Report both views before choosing. A deployment requiring at least 60% in each group cannot select the new pipeline as-is.",
      "Mô hình mới đúng 95/110 so với 93/110 chung, khoảng 86,4% và 84,5%. Riêng phiếu đa ngôn ngữ kém hơn: 50% so với 70%. Báo cả hai góc nhìn. Nếu yêu cầu tối thiểu 60% ở từng nhóm thì chưa dùng nguyên mô hình mới.",
    ),
    task: p(
      "If review makes two multilingual outcomes correct without changing the others, recompute group and overall accuracy. Name a review-cost detail to check.",
      "Nếu người rà soát sửa đúng thêm hai phiếu đa ngôn ngữ và các phiếu khác không đổi, tính lại tỷ lệ đúng theo nhóm và toàn bộ. Nêu một chi tiết phải đo về chi phí rà soát.",
    ),
    solution: p(
      "Multilingual improves to 7/10=70%; overall becomes 97/110≈88.2%. Count all tickets sent to review, not just the two that improved, when estimating work.",
      "Đa ngôn ngữ tăng lên 7/10=70%; toàn bộ là 97/110≈88,2%. Khi tính công rà soát, đếm tất cả phiếu phải xem chứ không chỉ hai phiếu được sửa.",
    ),
  },
} satisfies Record<string, MiningMiniLab>;
