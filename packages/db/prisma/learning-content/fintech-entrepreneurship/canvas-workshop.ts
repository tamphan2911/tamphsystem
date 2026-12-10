import { fintechLesson, fintechPractice, source, sources, t } from "./model";

export const canvasWorkshop = fintechLesson({
  key: "revise-a-canvas-from-mixed-pilot-evidence",
  title: t(
    "Workshop: Revise the canvas using mixed pilot evidence",
    "Thực hành: Sửa Lean Canvas khi kết quả thử có cả tốt lẫn xấu",
  ),
  concept: t(
    "A canvas is a record of linked assumptions. An evidence log is a dated record of what was actually observed. Link the two without replacing claims the trial did not test. A passed completion metric is not evidence of payment, nor can it override an error limit or a permission check. Evidence from a demonstration with synthetic records does not grant access to live data.",
    "Lean Canvas ghi các giả định có liên quan với nhau. Sổ bằng chứng ghi điều đã quan sát được và thời điểm ghi nhận. Nối hai thứ đó nhưng không sửa những nhận định mà đợt thử chưa kiểm. Đạt tỷ lệ hoàn thành không chứng minh khách đã trả tiền, cũng không bù cho việc vượt giới hạn lỗi hay chưa có quyền dùng dữ liệu. Kết quả trình diễn với dữ liệu giả lập không cấp quyền dùng hồ sơ thật.",
  ),
  method: t(
    "Read the roster before calculating: one row represents one shop. Count independent shops and co-op shops separately. For each, distinguish invited shops, starters, unassisted completions, and first payments. A blank completion denotes a non-starter, not a failed attempt; a zero under errors for a non-starter does not establish accuracy. Put the sources and dates beside each update. Mark prices, renewal and durable advantage as unknown unless the particular claim has enough evidence.",
    "Đọc danh sách trước khi tính: mỗi dòng là một quầy. Đếm riêng quầy độc lập và quầy thuộc hợp tác xã. Trong mỗi nhóm, tách số được mời, số bắt đầu, số tự hoàn thành và số trả tiền lần đầu. Ô hoàn thành trống nghĩa là chưa bắt đầu, không phải đã thử rồi trượt; số lỗi bằng 0 của quầy chưa thử không chứng minh thao tác chính xác. Kèm nguồn và ngày cho từng cập nhật. Giá bán, gia hạn và lợi thế khó sao chép vẫn là điều chưa biết nếu chưa có đủ bằng chứng.",
  ),
  worked: t(
    "An earlier trial invited four market shops. Three started, two completed unaided, one bought the next session, and one completion had a false flag. Report 3/4 started, 2/3 completed unassisted and one paying shop. If the agreed rule was at least 2/3 unassisted plus zero false flags, do not advance: speed passed but the guardrail failed. On the canvas, note 'observed initially with four invited shops' under Key Metrics; do not replace the revenue assumption with an annual forecast based on one payment.",
    "Một đợt trước mời bốn quầy trong chợ. Ba quầy bắt đầu, hai quầy tự hoàn thành, một quầy mua buổi tiếp theo và có một lượt hoàn thành bị cảnh báo sai. Báo 3/4 bắt đầu, 2/3 tự hoàn thành và một quầy trả tiền. Nếu quy tắc là ít nhất 2/3 tự hoàn thành và không có cảnh báo sai, chưa được sang bước tiếp theo: tỷ lệ đạt nhưng giới hạn lỗi bị vi phạm. Trong ô chỉ số chính, ghi ‘quan sát ban đầu với bốn quầy được mời’; đừng lấy một lần trả tiền làm dự báo doanh thu năm.",
  ),
  variation: t(
    "A co-op accountant could approve central access after the trial. That would change what can be tested next, not which shops started or paid in this trial. Record the approval date and the covered uses in a separate entry.",
    "Kế toán hợp tác xã có thể duyệt quyền truy cập tập trung sau đợt thử. Việc đó làm đổi điều có thể thử tiếp, không làm đổi quầy nào đã tham gia hoặc trả tiền ở đợt này. Ghi ngày duyệt và phạm vi được phép trong một mục riêng.",
  ),
  practice: [
    t(
      `Open the [pilot roster](${fintechPractice}/canvas-pilot.csv) in a spreadsheet. All ten shops were invited to a demonstration with synthetic records. ` +
        "`approved_file_held`" +
        ` means the team already has an approved source file for a possible later live trial; it is not required for this demonstration. The only values in the payment field are first payments or zero; one payment is not recurring revenue. Independent owners close their books themselves and currently check two exports by hand. A co-op uses an accountant to approve its weekly review and buys centrally. The invitation came through a non-exclusive directory. The assumed fee is 150,000 VND per shop-month and staff estimate 70,000 VND support plus 40,000 VND processing per active shop-month before fixed costs. Produce a nine-box canvas for independent shops, marking observed facts versus assumptions. In a separate evidence note, report starters/invited, unassisted/starters, false flags and distinct shops that paid for both segments. Decide whether to advance the independent workflow to a live trial under these preset rules: at least 75% unassisted, zero false flags, and approved files for every proposed live participant. Name the first change you would test. State whether the co-op result can be pooled with independent results.`,
      `Mở [danh sách thử nghiệm](${fintechPractice}/canvas-pilot.csv) bằng bảng tính. Cả mười quầy được mời xem bản trình diễn dùng hồ sơ giả lập. Cột ` +
        "`approved_file_held`" +
        ` cho biết nhóm đã có tệp nguồn được duyệt để có thể dùng ở đợt thử hồ sơ thật sau này; không cần tệp đó cho buổi trình diễn. Cột thanh toán chỉ ghi tiền trả lần đầu hoặc 0; có một lần trả chưa phải doanh thu định kỳ. Chủ quầy độc lập tự chốt sổ và hiện so hai tệp bằng tay. Hợp tác xã nhờ kế toán duyệt đợt rà soát hằng tuần và mua tập trung. Lời mời đi qua danh mục không độc quyền. Giá giả định là 150.000 đồng mỗi quầy mỗi tháng, nhóm ước tính hỗ trợ 70.000 đồng và xử lý 40.000 đồng mỗi quầy đang dùng mỗi tháng, chưa tính chi phí cố định. Lập Lean Canvas đủ chín ô cho quầy độc lập và đánh dấu đâu là điều đã quan sát, đâu là giả định. Trong ghi chú riêng, với từng nhóm hãy báo số bắt đầu trên số được mời, số tự xong trên số bắt đầu, số cảnh báo sai và số quầy khác nhau đã trả tiền. Quyết định có chuyển quy trình của quầy độc lập sang hồ sơ thật không, theo điều kiện đã đặt: ít nhất 75% tự xong, không có cảnh báo sai và mọi quầy định thử thật đều có tệp được duyệt. Nêu việc đầu tiên nên sửa rồi thử lại. Có gộp kết quả hợp tác xã vào kết quả quầy độc lập được không?`,
    ),
    t(
      "Independent shops: 5/6 started, 4/5 (80%) finished unassisted, there was one false flag and two shops paid a total of 300,000 VND. Co-op: 1/4 started, 1/1 completed unassisted, no false flags were observed in that one trial, and no shop paid. Its one starter lacks an approved file. Keep the groups separate because purchase, permission and workflow differ. For the independent group do not move to a live trial: the guardrail failed. All five starters have approved files, but the sixth invited shop does not, so check any expanded roster. Investigate the false flag using synthetic examples, then retest. Example canvas: (1) independent owner-operated shops; (2) manual two-export closing check; (3) identify payouts needing follow-up before closing without more false flags, not yet proven; (4) match exports and show unresolved amounts; (5) directory, observed but not exclusive; (6) 150,000 VND per shop-month, assumed, with two first payments observed but no renewal evidence; (7) estimated 110,000 VND variable cost per active shop-month, leaving a modeled 40,000 VND contribution at the assumed price before fixed costs; (8) unassisted completion among starters and false flags, with first payments recorded separately; (9) no durable advantage established. Another plausible promise is acceptable if it matches the user's task and is clearly labeled as unverified.",
      "Quầy độc lập: 5/6 bắt đầu, 4/5 (80%) tự xong, có một cảnh báo sai và hai quầy trả tổng cộng 300.000 đồng. Hợp tác xã: 1/4 bắt đầu, 1/1 tự xong, chưa thấy cảnh báo sai trong đúng một lượt thử và không quầy nào trả tiền. Quầy duy nhất đã bắt đầu chưa có tệp được duyệt. Không gộp vì cách mua, quyền dùng dữ liệu và quy trình khác nhau. Chưa chuyển nhóm quầy độc lập sang hồ sơ thật vì vượt giới hạn lỗi. Cả năm quầy đã bắt đầu đều có tệp được duyệt, nhưng quầy thứ sáu được mời thì chưa; nếu mở rộng danh sách phải kiểm lại. Tìm nguyên nhân cảnh báo sai bằng dữ liệu giả lập, rồi thử lại. Một bản mẫu: (1) quầy độc lập do chủ tự quản; (2) cuối buổi phải tự so hai tệp; (3) thấy khoản cần kiểm tra tiếp trước khi chốt sổ mà không tăng cảnh báo sai, chưa chứng minh; (4) ghép tệp rồi hiện khoản chưa rõ; (5) danh mục ứng dụng, đã dùng nhưng không độc quyền; (6) giả định 150.000 đồng/quầy/tháng, đã có hai lần trả đầu nhưng chưa có bằng chứng gia hạn; (7) ước tính chi phí biến đổi 110.000 đồng/quầy đang dùng/tháng, còn 40.000 đồng đóng góp theo giá giả định, trước chi phí cố định; (8) tỷ lệ tự xong trong số bắt đầu và số cảnh báo sai, ghi riêng lần trả đầu; (9) chưa xác lập lợi thế khó sao chép. Có thể dùng lời hứa khác nếu bám công việc của khách và ghi rõ chưa xác minh.",
    ),
  ],
  reading: source(
    sources.canvas,
    "Running Lean, chapter 1: Refining Your Lean Canvas",
    t(
      "Use the section to revisit which of your nine boxes belong to a different buyer and would need a separate canvas.",
      "Dựa vào mục này để kiểm ô nào đang nói về bên mua khác và cần tách sang một bản riêng.",
    ),
  ),
  check: [
    t(
      "The invited co-op group has one successful demonstration, but no shop has paid or provided an approved live file. What is safe to write in its canvas?",
      "Nhóm hợp tác xã có một lượt trình diễn thành công, nhưng chưa quầy nào trả tiền hoặc có tệp thật được duyệt. Có thể ghi gì vào Lean Canvas?",
    ),
    t(
      "One synthetic demonstration finished; purchase and live access are still unverified.",
      "Có một lượt chạy xong trên hồ sơ giả lập; quyết định mua và quyền dùng tệp thật vẫn chưa xác minh.",
    ),
    t(
      "The co-op's annual renewal rate is 100%.",
      "Tỷ lệ gia hạn năm của hợp tác xã là 100%.",
    ),
    t(
      "The demonstration gives all invited co-op shops permission to upload financial records.",
      "Buổi trình diễn đã cấp quyền tải hồ sơ tài chính cho mọi quầy hợp tác xã được mời.",
    ),
  ],
  explanation: t(
    "A completed demonstration shows the task can be done in that trial. Payment and live access are separate events and cannot be inferred from a demonstration.",
    "Làm xong buổi trình diễn chỉ cho thấy thao tác thực hiện được trong lần đó. Trả tiền và quyền dùng hồ sơ thật là hai việc riêng, không thể suy từ buổi trình diễn.",
  ),
  minutes: 30,
  workshop: true,
});
