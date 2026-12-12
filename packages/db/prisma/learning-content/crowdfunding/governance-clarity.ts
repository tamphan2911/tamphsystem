import { t } from "./model";
import type { PracticeRevision } from "./practice-revision";

export const governanceClarity: readonly PracticeRevision[] = [
  {
    key: "calculate-authority-across-all-payments-on-one-obligation",
    before: t(
      "An obligation has an authorized amount of 72. It shows 35 paid, 11 awaiting transfer and a 9 instruction already canceled. A new 28 request also relates to the same obligation. How much headroom is there and what must be escalated?",
      "Một nghĩa vụ được duyệt chi 72. Sổ có 35 đã trả, 11 đang chờ chuyển và một lệnh 9 đã hủy. Yêu cầu mới 28 cũng thuộc nghĩa vụ đó. Còn hạn mức bao nhiêu và điều gì cần đưa lên cấp duyệt?",
    ),
    after: t(
      "The platform authorized up to 72 million VND on one obligation. It has already paid 35 million and approved another 11 million that is still awaiting transfer. A separate 9-million instruction was canceled before payment. A new 28-million request arrives for the same obligation. How much of the authorization remains before the new request, and can the full request be approved under that limit?",
      "Nền tảng duyệt chi tối đa 72 triệu đồng cho một nghĩa vụ. Đã trả 35 triệu và đã duyệt thêm 11 triệu đang chờ chuyển. Một lệnh khác trị giá 9 triệu đã hủy trước khi trả. Nay có đề nghị chi thêm 28 triệu cho cùng nghĩa vụ. Trước đề nghị mới, hạn mức còn bao nhiêu? Hạn mức đó có đủ để duyệt toàn bộ đề nghị không?",
    ),
  },
  {
    key: "keep-original-and-appeal-outcomes-in-a-dispute-register",
    before: t(
      "For 60 first decisions, 12 are appealed. Nine have a result, of which three overturn the first decision. Report the rates and the number that remain pending.",
      "Trong 60 quyết định lần đầu, 12 vụ có đề nghị xem lại. Chín vụ đã có kết quả, trong đó ba vụ đổi quyết định ban đầu. Báo hai tỷ lệ và số còn chờ.",
    ),
    after: t(
      "The platform made 60 initial decisions, one per dispute. Twelve were appealed; nine appeals have been decided. Three of those nine reversed the initial decision. Calculate the share of initial decisions appealed, the share of decided appeals that reversed the original decision, and the number of appeals still pending.",
      "Nền tảng có 60 quyết định ban đầu, mỗi tranh chấp một quyết định. Có 12 quyết định được đề nghị xem xét lại, trong đó 9 đã có kết quả và 3 trong số 9 làm thay đổi quyết định ban đầu. Tính tỷ lệ quyết định được đề nghị xem lại, tỷ lệ thay đổi trong số đã có kết quả và số đề nghị còn chờ.",
    ),
  },
  {
    key: "link-overlapping-claims-before-reserving-campaign-cash",
    before: t(
      "A campaign holds 96. Unposted refunds total 16 and open disputes total 18. A file identifies 6 as the same required payment across the lists. Find the combined reserve and the cash ceiling. What would happen if no overlap was proven?",
      "Chiến dịch còn 96. Khoản hoàn chưa ghi giảm là 16, tranh chấp chưa xử lý là 18. Hồ sơ xác nhận có 6 cùng chỉ một khoản phải chi ở cả hai danh sách. Tính số cần giữ và mức tiền tối đa có thể xét chi. Nếu chưa chứng minh trùng đồng nào thì sao?",
    ),
    after: t(
      "A campaign has 96 million VND in cash. One list shows 16 million in refunds not yet paid; a second shows 18 million in unresolved claims. The records prove that 6 million in both lists is the same unpaid obligation. Calculate the cash to reserve and the balance left after that reserve. Repeat assuming there is no evidence of overlap. In neither case does the balance itself authorize payment.",
      "Chiến dịch có 96 triệu đồng tiền mặt. Danh sách hoàn tiền chưa trả có tổng 16 triệu; danh sách yêu cầu đang tranh chấp có tổng 18 triệu. Chứng từ xác nhận 6 triệu trong cả hai danh sách là cùng một nghĩa vụ chưa trả. Tính số cần giữ lại và số tiền còn lại sau khi giữ. Tính lại nếu không có chứng từ xác nhận phần trùng. Số tiền còn lại không phải là quyết định duyệt chi.",
    ),
  },
  {
    key: "budget-independent-review-time-before-a-payout-cutoff",
    before: t(
      "Two new files arrive at 14:30. Primary review takes eight minutes per file and independent confirmation takes 12. At what times do both files finish? If a third arrives with them, does it fit?",
      "Hai hồ sơ mới tới lúc 14:30. Bước đầu mất tám phút mỗi hồ sơ; xác nhận độc lập mất 12. Từng hồ sơ xong cả hai bước lúc mấy giờ? Nếu có hồ sơ thứ ba tới cùng lúc thì có kịp không?",
    ),
    after: t(
      "Two files arrive at 14:30. Both reviewers are free. The first reviewer needs 8 minutes per file, and an independent reviewer needs 12 minutes per file after the first review is complete. Each handles one file at a time, but they can work on different files at the same time. What time does each file finish both reviews? If a third file joins the end of the queue at 14:30, can it finish by 15:00?",
      "Hai hồ sơ đến lúc 14:30 và cả hai người duyệt đều đang rảnh. Người duyệt bước đầu cần 8 phút mỗi hồ sơ. Người xác nhận độc lập cần 12 phút và chỉ bắt đầu khi hồ sơ đã xong bước đầu. Mỗi người chỉ xử lý một hồ sơ một lúc, nhưng hai người có thể làm hai hồ sơ khác nhau cùng lúc. Mỗi hồ sơ hoàn tất cả hai bước lúc mấy giờ? Nếu hồ sơ thứ ba xếp cuối hàng lúc 14:30, hồ sơ đó có xong trước hoặc đúng 15:00 không?",
    ),
  },
  {
    key: "reproduce-then-correct-a-close-with-late-records",
    before: t(
      "On another copy, change only when C002 is recorded from hour 17 to hour 14. Submit the new originally available hour-15 balance, corrected hour-15 balance, and the smaller correction bridge. State which decision records should remain unchanged.",
      "Trên bản sao khác, chỉ sửa giờ ghi nhận C002 từ 17 thành 14. Nộp số dư có thể biết lúc 15 sau thay đổi, số dư giờ 15 đã sửa và phần chênh nhỏ hơn giữa hai bản. Nêu hồ sơ quyết định nào phải giữ nguyên.",
    ),
    after: t(
      "Make a new copy of the CSV. For C002, change only recorded_hour from 17 to 14; leave event_hour unchanged. Recompute (1) the balance for events through hour 15 using only records available by hour 15, then (2) the corrected balance for the same events using records available by hour 18. Calculate (2) minus (1) and name the event that explains the difference. Which original report and decisions must remain unchanged?",
      "Tạo bản sao mới của tệp CSV. Với C002, chỉ đổi recorded_hour (giờ ghi nhận) từ 17 thành 14; giữ nguyên event_hour (giờ phát sinh). Tính lại (1) số dư cho các giao dịch phát sinh đến giờ 15, chỉ dùng chứng từ có trước hoặc đúng giờ 15, rồi (2) số dư đã sửa cho cùng kỳ đó khi dùng chứng từ có đến giờ 18. Lấy (2) trừ (1) và nêu giao dịch tạo ra chênh lệch. Báo cáo và quyết định ban đầu nào phải giữ nguyên?",
    ),
  },
];
