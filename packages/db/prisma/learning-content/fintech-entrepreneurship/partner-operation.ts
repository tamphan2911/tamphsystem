import { fintechLesson, source, t } from "./model";

const resilience =
  "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/20";

export const partnerOperation = [
  fintechLesson({
    key: "distinguish-provider-uptime-from-customer-deadlines",
    title: t(
      "Define what a provider service promise measures",
      "Đọc đúng chỉ số trong cam kết dịch vụ của đối tác",
    ),
    concept: t(
      "A service-level indicator is an observed measure; a target says what result is acceptable. A contractual commitment may add reporting duties and a remedy. System uptime, statement delivery, and completion of reconciliation by a merchant's deadline are different indicators. A provider can meet one while failing another.",
      "Chỉ số dịch vụ là đại lượng đo được; mục tiêu nêu mức được chấp nhận. Cam kết hợp đồng có thể bổ sung nghĩa vụ báo cáo và cách xử lý. Tỷ lệ hệ thống hoạt động, tỷ lệ giao bảng kê và tỷ lệ quầy đối soát xong đúng hạn là ba chỉ số khác nhau. Đối tác có thể đạt chỉ số này nhưng trượt chỉ số khác.",
    ),
    method: t(
      "For each indicator specify what must happen, whose cases count, the cutoff, evidence, and exclusions. Keep the excluded observations visible. Compute the customer's outcome separately from the contract figure. Document which party owns follow-up when either measure drops below its floor.",
      "Với mỗi chỉ số, nêu sự kiện phải xảy ra, lượt nào được tính, mốc chốt, chứng từ và trường hợp loại trừ. Vẫn ghi riêng các lượt bị loại. Tính kết quả khách hàng riêng với số theo hợp đồng. Ghi ai phụ trách xử lý nếu một trong hai chỉ số xuống dưới ngưỡng.",
    ),
    worked: t(
      "Of 40 scheduled statements, 38 arrive on time. A contract excludes an announced maintenance window covering two of the late cases, so contractual delivery is 38/38. Only 35 shop reports finish by their cutoff, giving 35/40 customer completion. Both numbers can be correct. The excluded window still matters if shops needed statements during it.",
      "Trong 40 bảng kê theo lịch, 38 đến đúng hạn. Hợp đồng loại kỳ bảo trì đã báo trước, gồm hai lượt đến trễ, nên tỷ lệ giao theo hợp đồng là 38/38. Tuy nhiên chỉ 35 báo cáo của quầy xong đúng mốc, tức 35/40. Hai số đều có thể đúng. Kỳ bảo trì vẫn đáng xem nếu quầy cần bảng kê trong thời gian đó.",
    ),
    variation: t(
      "If a service credit is due after a miss, record it as a commercial remedy. It does not establish which files are correct or make an unfinished report complete. Keep the recovery plan open until the output is verified.",
      "Nếu trượt cam kết và được giảm tiền dịch vụ, ghi đó là cách xử lý về thương mại. Khoản giảm không xác nhận tệp nào đúng và không làm báo cáo chưa xong thành đã xong. Chỉ đóng kế hoạch khôi phục sau khi kiểm được kết quả.",
    ),
    practice: [
      t(
        "There are 50 planned deliveries. Of five late files, three occur in an excluded window. By close, 42 shops complete verified reports. Find contractual on-time delivery and customer completion. If both targets are 95%, which passes?",
        "Có 50 lượt giao theo lịch. Trong năm tệp trễ, ba lượt thuộc kỳ bị loại khỏi hợp đồng. Đến giờ chốt, 42 quầy có báo cáo đã kiểm. Tính tỷ lệ giao đúng hạn theo hợp đồng và tỷ lệ khách hoàn tất. Nếu hai ngưỡng đều là 95%, chỉ số nào đạt?",
      ),
      t(
        "Contract delivery is 45/47 ≈ 95.7%, so it passes. Customer completion is 42/50 = 84%, so it fails. Record the excluded period and investigate the eight unfinished customer reports.",
        "Giao theo hợp đồng là 45/47 ≈ 95,7%, đạt. Khách hoàn tất là 42/50 = 84%, không đạt. Ghi kỳ bị loại và kiểm nguyên nhân tám báo cáo khách chưa xong.",
      ),
    ],
    check: [
      t(
        "A provider meets its statement-delivery target. Which other evidence is needed before saying shops completed reconciliation on time?",
        "Đối tác đạt chỉ tiêu giao bảng kê. Cần thêm chứng từ gì trước khi nói các quầy đối soát xong đúng giờ?",
      ),
      t(
        "Verified completed reports at the shops' agreed cutoffs.",
        "Báo cáo đã hoàn tất và kiểm tại mốc thống nhất của từng quầy.",
      ),
      t(
        "Only the vendor's invoice for that month.",
        "Chỉ cần hóa đơn của bên cung cấp trong tháng.",
      ),
      t(
        "Only a count of pages that responded.",
        "Chỉ cần số trang phản hồi được.",
      ),
    ],
    explanation: t(
      "Delivery is an input stage; the customer's completed and verified result is a separate event.",
      "Giao bảng kê là bước đầu vào; kết quả khách đã làm xong và được kiểm là sự kiện riêng.",
    ),
    minutes: 21,
  }),
  fintechLesson({
    key: "test-recovery-time-and-missing-history-separately",
    title: t(
      "Recover the service and account for missing history",
      "Khôi phục dịch vụ và kiểm phần lịch sử bị thiếu",
    ),
    concept: t(
      "A recovery time objective is the target time to restore an accepted service. A recovery point objective limits how far back usable restored records may fall relative to the disruption. The first is about time to recover; the second is about the amount of recent history potentially missing, measured as time. They must be checked independently.",
      "Mục tiêu thời gian khôi phục là khoảng thời gian để dịch vụ trở lại mức được chấp nhận. Mục tiêu điểm khôi phục giới hạn dữ liệu dùng được có thể lùi bao lâu so với lúc xảy ra gián đoạn. Mục thứ nhất nói mất bao lâu để khôi phục; mục thứ hai nói có thể thiếu bao nhiêu lịch sử gần nhất, đo theo thời gian. Phải kiểm riêng hai mục.",
    ),
    method: t(
      "Write the disruption time, the newest verified record available after restoration, and the first time the output again passes its checks. Compare those two gaps with the targets. An interface restart is not the recovery endpoint if it cannot produce accepted work. Record how missing entries will be recovered from allowed sources.",
      "Ghi giờ gián đoạn, thời điểm của bản ghi mới nhất đã kiểm sau khôi phục, và giờ đầu tiên kết quả lại đạt tiêu chí. So hai khoảng thời gian với hai mục tiêu. Mở lại giao diện chưa phải mốc khôi phục nếu chưa tạo được kết quả đạt chuẩn. Ghi cách bổ sung giao dịch thiếu bằng các nguồn đã được phép.",
    ),
    worked: t(
      "An outage starts at 10:00. The latest coherent restored statement is at 09:40. The app responds at 10:25, but its first verified reconciliation finishes at 10:55. Under targets of 60 minutes to recover and 15 minutes of missing history, time passes at 55 minutes but history fails at 20. Do not substitute the app's response at 10:25 for either metric.",
      "Gián đoạn bắt đầu lúc 10:00. Bảng kê khôi phục được và đã kiểm chỉ đến 09:40. Ứng dụng phản hồi lúc 10:25, nhưng đến 10:55 mới đối soát đúng lần đầu. Nếu mục tiêu là khôi phục trong 60 phút và thiếu lịch sử không quá 15 phút, thời gian đạt với 55 phút nhưng lịch sử trượt vì thiếu 20 phút. Không lấy giờ ứng dụng phản hồi để thay một trong hai số.",
    ),
    variation: t(
      "When a retry fills the missing window, verify references and totals to ensure no prior successful entries were duplicated. Preserve both the initial restoration result and the result after replay so the incident can be explained.",
      "Khi chạy lại để bù phần thiếu, kiểm mã và tổng để không lặp giao dịch đã ghi thành công. Lưu cả kết quả lúc vừa khôi phục và kết quả sau khi chạy bổ sung để giải thích được sự cố.",
    ),
    practice: [
      t(
        "The cutover drill starts with a disruption at 14:10. The most recent usable record ends at 14:04 and the first accepted report is at 15:15. Test a 60-minute time limit and a 10-minute history limit. Name one action for each measured gap.",
        "Diễn tập bắt đầu gián đoạn lúc 14:10. Bản dùng được gần nhất chốt 14:04; báo cáo đạt yêu cầu đầu tiên lúc 15:15. So giới hạn 60 phút khôi phục và tối đa 10 phút thiếu lịch sử. Với mỗi khoảng đo được, nêu một việc phải làm.",
      ),
      t(
        "Time is 65 minutes and fails by five. History is six minutes and meets the 10-minute limit. Investigate what took the extra five minutes to reach accepted output, and verify that any outstanding entries in the six-minute window are recovered and counted only once.",
        "Khôi phục mất 65 phút, trượt năm phút. Lịch sử thiếu sáu phút, trong giới hạn 10. Tìm bước nào làm chậm thêm năm phút trước khi có báo cáo đạt; kiểm bổ sung các giao dịch còn thiếu trong sáu phút và chỉ tính mỗi giao dịch một lần.",
      ),
    ],
    reading: source(
      resilience,
      "Basel ORR20, paragraphs 20.20–20.24: business continuity testing",
      t(
        "Find the emphasis on exercising critical operations through a disruption. The recovery limits here are fictional.",
        "Đọc phần yêu cầu diễn tập công việc quan trọng qua gián đoạn. Các giới hạn khôi phục trong bài là giả định.",
      ),
    ),
    check: [
      t(
        "A service returns within its time target but restores records from too far back. Is the whole drill a pass?",
        "Dịch vụ chạy lại đúng mục tiêu thời gian nhưng dữ liệu khôi phục lùi quá xa. Cả buổi diễn tập có đạt không?",
      ),
      t(
        "No; the missing-history limit is an independent check.",
        "Không; giới hạn thiếu lịch sử được kiểm riêng.",
      ),
      t(
        "Yes; a time pass cancels a gap in the records.",
        "Có; đạt thời gian sẽ bù phần hồ sơ thiếu.",
      ),
      t(
        "Yes; the missing period is always treated as zero activity.",
        "Có; luôn coi thời gian thiếu hồ sơ là không có giao dịch.",
      ),
    ],
    explanation: t(
      "Fast recovery and reconstruction of recent activity solve different problems. Report both results.",
      "Khôi phục nhanh và giữ được giao dịch gần nhất giải quyết hai việc khác nhau. Cần báo cả hai kết quả.",
    ),
    minutes: 26,
  }),
  fintechLesson({
    key: "write-an-incident-handoff-with-a-decision-owner",
    title: t(
      "Assign ownership at a failed handoff",
      "Phân trách nhiệm khi một khâu bàn giao bị lỗi",
    ),
    concept: t(
      "An incident is a disruption or error that affects a service. Assigning an owner identifies the party responsible for the next action; it is not a finding of fault. The party that supplies a corrected file, the person who verifies it, and the person who updates customers can be different. Clear separation prevents an unanswered alert from looking like an accepted fix.",
      "Sự cố là lỗi hoặc gián đoạn ảnh hưởng dịch vụ. Chỉ định người phụ trách là giao việc tiếp theo, không phải kết luận ai có lỗi. Bên gửi tệp đã sửa, người kiểm tệp và người cập nhật cho khách có thể khác nhau. Phân rõ để cảnh báo chưa xử lý không bị nhầm là đã khắc phục.",
    ),
    method: t(
      "At detection, record the first verified impact and affected group. Assign the evidence owner, service verifier, and communicator with a next-update time. Keep claims narrow: say 'not yet verified' until there is proof. Close only when output is checked and remaining exceptions have an explicit owner and next step.",
      "Khi phát hiện, ghi ảnh hưởng đầu tiên đã xác minh và nhóm bị ảnh hưởng. Giao người lấy chứng từ, người kiểm kết quả và người thông báo, kèm giờ cập nhật tiếp theo. Nói vừa đủ: nếu chưa có bằng chứng thì ghi ‘chưa xác minh’. Chỉ đóng khi đã kiểm kết quả và giao rõ người xử lý các khoản còn vướng.",
    ),
    worked: t(
      "At 16:20 the provider feed contains an incomplete set. Staff confirm 18 shop reports are missing at the cutoff; bank receipts have not been checked. The provider supplies a dated replacement file. An analyst checks row IDs and verified bank receipts, while the support owner tells shops their reports are delayed and promises a 17:30 update. Nobody says 18 payouts failed. The service lead clears the incident only after all critical reports pass verification.",
      "Lúc 16:20 tệp của đối tác thiếu dữ liệu. Nhân viên xác nhận thiếu 18 báo cáo của quầy tại mốc chốt; chưa kiểm tiền vào ngân hàng. Đối tác cung cấp tệp thay thế có ngày. Nhân viên phân tích kiểm mã dòng và giao dịch ngân hàng, còn phụ trách hỗ trợ báo chậm báo cáo và hẹn cập nhật 17:30. Không ai khẳng định 18 khoản chi trả bị lỗi. Trưởng dịch vụ chỉ đóng sự cố khi mọi báo cáo trọng yếu đã qua kiểm tra.",
    ),
    variation: t(
      "A correction handles most cases but leaves one time-sensitive report unresolved. Keep that exception visible, assign an escalation, and state whether it prevents returning to the normal operating mode. A percentage alone does not answer that policy question.",
      "Tệp sửa giải quyết phần lớn nhưng còn một báo cáo gấp chưa rõ. Giữ ngoại lệ hiển thị, chỉ định người chuyển cấp và ghi lỗi đó có chặn quay lại cách vận hành bình thường không. Chỉ nhìn một tỷ lệ không trả lời được câu hỏi này.",
    ),
    practice: [
      t(
        "At 11:00 a provider reports 'all fixed'. Six ledgers have replacement exports, but one critical ledger still cannot be matched by the venture. Draft a short incident handoff naming a verifier, customer wording and closure evidence. Assume the fictional policy requires all critical ledgers to match.",
        "Lúc 11:00 đối tác báo ‘đã sửa hết’. Sáu sổ có tệp thay, nhưng dự án vẫn chưa ghép được một sổ trọng yếu. Viết bàn giao ngắn, ghi ai xác minh, nói thế nào với khách và chứng từ để đóng. Quy tắc giả định yêu cầu khớp mọi sổ trọng yếu.",
      ),
      t(
        "Keep the incident open. The reconciliation lead checks the critical ledger against the replacement and source references and gives a next-update time. Tell affected customers that some reports remain under verification. Close only when the critical ledger passes. If the lead activates an approved contingency in the meantime, document the unresolved exception and keep the incident open.",
        "Chưa đóng sự cố. Phụ trách đối soát kiểm sổ trọng yếu với tệp thay và mã tham chiếu từ nguồn, rồi hẹn giờ cập nhật. Báo khách bị ảnh hưởng rằng một số báo cáo còn đang xác minh. Chỉ đóng khi sổ trọng yếu đạt. Nếu dùng phương án dự phòng đã duyệt trong lúc chờ, ghi rõ trường hợp còn vướng và vẫn để sự cố mở.",
      ),
    ],
    reading: source(
      resilience,
      "Basel ORR20, paragraphs 20.32–20.37: incident management",
      t(
        "Identify what belongs in recovery, what belongs in communication, and what demonstrates closure. Use the guidance as a banking comparison.",
        "Tìm nội dung nào thuộc khôi phục, nội dung nào thuộc thông báo và bằng chứng nào đủ để đóng. Dùng hướng dẫn ngân hàng để đối chiếu.",
      ),
    ),
    check: [
      t(
        "A partner says it has fixed the source. The venture still cannot verify the required report. Which status is supported?",
        "Đối tác nói đã sửa nguồn. Dự án vẫn chưa kiểm được báo cáo bắt buộc. Trạng thái nào có căn cứ?",
      ),
      t(
        "Source fix reported; service recovery remains unverified.",
        "Đã có thông báo sửa nguồn; khôi phục dịch vụ vẫn chưa được xác minh.",
      ),
      t(
        "Incident closed because the vendor said so.",
        "Sự cố đã đóng vì đối tác nói đã sửa.",
      ),
      t(
        "All merchants necessarily lost money.",
        "Mọi quầy chắc chắn bị mất tiền.",
      ),
    ],
    explanation: t(
      "A supplier update and a confirmed customer output are different records. Use the recovery check to justify the closure.",
      "Thông báo của đối tác khác kết quả khách hàng đã kiểm. Dùng tiêu chí khôi phục để chứng minh đủ căn cứ đóng.",
    ),
    minutes: 23,
  }),
];
